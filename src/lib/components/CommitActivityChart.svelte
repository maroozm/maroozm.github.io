<script lang="ts">
	import type { CommitActivityData } from '#lib/activity/types.ts';

	let { data }: { data: CommitActivityData } = $props();

	type RangeKey = '6m' | '90d' | '30d';
	type Granularity = 'weekly' | 'daily';

	let range = $state<RangeKey>('6m');
	let granularity = $state<Granularity>('weekly');
	let focusedSeriesId = $state<string | null>(null);
	let hoverIndex = $state<number | null>(null);

	const repoPalette = ['#d97757', '#4ea87b', '#d4a03a', '#3ca6b0', '#9e7bd6'] as const;

	const rangeDaysMap: Record<RangeKey, number> = {
		'6m': 180,
		'90d': 90,
		'30d': 30
	};

	function formatShortDate(iso: string) {
		const [y, m, d] = iso.split('-').map(Number);
		const date = new Date(Date.UTC(y, m - 1, d));
		return date.toLocaleDateString('en-US', {
			month: 'short',
			day: 'numeric',
			timeZone: 'UTC'
		});
	}

	function formatFullDate(iso: string) {
		const [y, m, d] = iso.split('-').map(Number);
		const date = new Date(Date.UTC(y, m - 1, d));
		return date.toLocaleDateString('en-US', {
			month: 'short',
			day: 'numeric',
			year: 'numeric',
			timeZone: 'UTC'
		});
	}

	function formatCompact(n: number) {
		if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
		if (n >= 10_000) return `${(n / 1_000).toFixed(1)}K`;
		if (n >= 1_000) return `${(n / 1_000).toFixed(2)}K`;
		return String(n);
	}

	const sliced = $derived.by(() => {
		const totalLen = data.days.length;
		const take = Math.min(rangeDaysMap[range], totalLen);
		const start = totalLen - take;
		const days = data.days.slice(start);
		const aggregate = data.aggregate.slice(start);

		// Rank repos by commits inside the currently selected timeframe (up to top 5).
		const rankedRepos = data.topRepos
			.map((repo) => {
				const daily = repo.daily.slice(start);
				const total = daily.reduce((sum, v) => sum + v, 0);
				const half = Math.floor(daily.length / 2);
				const prior = daily.slice(0, half).reduce((sum, v) => sum + v, 0);
				const recent = daily.slice(half).reduce((sum, v) => sum + v, 0);
				return {
					...repo,
					daily,
					total,
					prior,
					recent
				};
			})
			.sort((a, b) => b.total - a.total || a.name.localeCompare(b.name))
			.slice(0, 5)
			.map((repo, idx) => ({
				...repo,
				color: repoPalette[idx % repoPalette.length]
			}));

		const totalCommits = aggregate.reduce((sum, v) => sum + v, 0);
		const half = Math.floor(aggregate.length / 2);
		const priorHalf = aggregate.slice(0, half).reduce((sum, v) => sum + v, 0);
		const recentHalf = aggregate.slice(half).reduce((sum, v) => sum + v, 0);

		let activeDays = 0;
		let longestStreak = 0;
		let currentStreak = 0;
		for (const v of aggregate) {
			if (v > 0) {
				activeDays += 1;
				currentStreak += 1;
				if (currentStreak > longestStreak) longestStreak = currentStreak;
			} else {
				currentStreak = 0;
			}
		}

		return {
			days,
			aggregate,
			repos: rankedRepos,
			totalCommits,
			priorHalf,
			recentHalf,
			halfDays: aggregate.length - half,
			activeDays,
			longestStreak
		};
	});

	type Bucket = {
		label: string;
		rangeLabel: string;
		startDate: string;
		endDate: string;
		aggregate: number;
		repos: number[];
	};

	const buckets = $derived.by<Bucket[]>(() => {
		const { days, aggregate, repos } = sliced;
		if (days.length === 0) return [];

		if (granularity === 'daily') {
			return days.map((day, idx) => ({
				label: formatShortDate(day),
				rangeLabel: formatFullDate(day),
				startDate: day,
				endDate: day,
				aggregate: aggregate[idx] ?? 0,
				repos: repos.map((repo) => repo.daily[idx] ?? 0)
			}));
		}

		// Group into aligned 7-day buckets ending on the final day so the latest week is always full.
		const bucketSize = 7;
		const out: Bucket[] = [];
		const remainder = days.length % bucketSize;
		let cursor = 0;

		if (remainder > 0) {
			const end = remainder - 1;
			let agg = 0;
			const repoSums = repos.map(() => 0);
			for (let i = 0; i <= end; i += 1) {
				agg += aggregate[i] ?? 0;
				repos.forEach((repo, r) => {
					repoSums[r] += repo.daily[i] ?? 0;
				});
			}
			out.push({
				label: formatShortDate(days[end]),
				rangeLabel: `${formatShortDate(days[0])} – ${formatFullDate(days[end])}`,
				startDate: days[0],
				endDate: days[end],
				aggregate: agg,
				repos: repoSums
			});
			cursor = remainder;
		}

		while (cursor < days.length) {
			const end = Math.min(cursor + bucketSize - 1, days.length - 1);
			let agg = 0;
			const repoSums = repos.map(() => 0);
			for (let i = cursor; i <= end; i += 1) {
				agg += aggregate[i] ?? 0;
				repos.forEach((repo, r) => {
					repoSums[r] += repo.daily[i] ?? 0;
				});
			}
			out.push({
				label: formatShortDate(days[end]),
				rangeLabel: `${formatShortDate(days[cursor])} – ${formatFullDate(days[end])}`,
				startDate: days[cursor],
				endDate: days[end],
				aggregate: agg,
				repos: repoSums
			});
			cursor += bucketSize;
		}

		return out;
	});

	// SVG geometry
	const svgWidth = 880;
	const svgHeight = 360;
	const padLeft = 46;
	const padRight = 136;
	const padTop = 22;
	const padBottom = 34;
	const plotWidth = svgWidth - padLeft - padRight;
	const plotHeight = svgHeight - padTop - padBottom;

	const yScale = $derived.by(() => {
		let peak = 0;
		for (const bucket of buckets) {
			if (bucket.aggregate > peak) peak = bucket.aggregate;
		}
		if (peak <= 0) {
			return { max: 4, ticks: [0, 1, 2, 3, 4] };
		}
		// Compute a clean 4-step ceiling
		const rawStep = peak / 4;
		const mag = 10 ** Math.floor(Math.log10(rawStep));
		const norm = rawStep / mag;
		const niceNorm = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10;
		const step = Math.max(1, Math.ceil(niceNorm * mag));
		const max = step * 4;
		return {
			max,
			ticks: [0, step, step * 2, step * 3, max]
		};
	});

	function xAt(index: number) {
		if (buckets.length <= 1) return padLeft + plotWidth / 2;
		return padLeft + (index / (buckets.length - 1)) * plotWidth;
	}

	function yAt(value: number) {
		return padTop + plotHeight - (value / yScale.max) * plotHeight;
	}

	function linePath(values: number[]) {
		if (values.length === 0) return '';
		return values
			.map((v, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(2)},${yAt(v).toFixed(2)}`)
			.join(' ');
	}

	const aggregateValues = $derived(buckets.map((b) => b.aggregate));
	const aggregateLine = $derived(linePath(aggregateValues));
	const aggregateArea = $derived.by(() => {
		if (buckets.length === 0) return '';
		const base = padTop + plotHeight;
		return `${aggregateLine} L${xAt(buckets.length - 1).toFixed(2)},${base} L${xAt(0).toFixed(2)},${base} Z`;
	});

	const repoLines = $derived(
		sliced.repos.map((repo, rIdx) => {
			const values = buckets.map((b) => b.repos[rIdx] ?? 0);
			return {
				id: repo.id,
				name: repo.name,
				color: repo.color,
				isPrivate: repo.isPrivate,
				total: repo.total,
				values,
				path: linePath(values),
				lastValue: values[values.length - 1] ?? 0
			};
		})
	);

	// Right-edge end labels with collision relaxation so labels never overlap
	const endLabels = $derived.by(() => {
		const raw = [
			{
				id: 'aggregate',
				label: 'Aggregate',
				value: sliced.totalCommits,
				lastY: yAt(aggregateValues[aggregateValues.length - 1] ?? 0),
				color: 'var(--color-text)',
				isAggregate: true
			},
			...repoLines.map((repo) => ({
				id: repo.id,
				label: repo.name.length > 14 ? `${repo.name.slice(0, 13)}…` : repo.name,
				value: repo.total,
				lastY: yAt(repo.lastValue),
				color: repo.color,
				isAggregate: false
			}))
		].sort((a, b) => a.lastY - b.lastY);

		const minGap = 20;
		const placed = raw.map((item) => ({ ...item, y: item.lastY }));
		for (let i = 1; i < placed.length; i += 1) {
			if (placed[i].y - placed[i - 1].y < minGap) {
				placed[i].y = placed[i - 1].y + minGap;
			}
		}
		const maxBottom = padTop + plotHeight;
		if (placed.length > 0 && placed[placed.length - 1].y > maxBottom) {
			placed[placed.length - 1].y = maxBottom;
			for (let i = placed.length - 2; i >= 0; i -= 1) {
				if (placed[i + 1].y - placed[i].y < minGap) {
					placed[i].y = placed[i + 1].y - minGap;
				}
			}
		}
		return placed;
	});

	const xTickIndices = $derived.by(() => {
		const n = buckets.length;
		if (n === 0) return [];
		if (n <= 6) return buckets.map((_, i) => i);
		const target = 6;
		const out = new Set<number>([0, n - 1]);
		for (let k = 1; k < target - 1; k += 1) {
			out.add(Math.round((k / (target - 1)) * (n - 1)));
		}
		return [...out].sort((a, b) => a - b);
	});

	const trendInfo = $derived.by(() => {
		const { priorHalf, recentHalf, halfDays } = sliced;
		if (priorHalf === 0 && recentHalf === 0) {
			return { symbol: '·', text: `No commits in last ${sliced.days.length}d` };
		}
		if (priorHalf === 0) {
			return { symbol: '▲', text: `${recentHalf} in last ${halfDays}d (0 prior)` };
		}
		const pct = Math.round(((recentHalf - priorHalf) / priorHalf) * 100);
		if (pct === 0) return { symbol: '·', text: `Flat vs prior ${halfDays}d` };
		return {
			symbol: pct > 0 ? '▲' : '▼',
			text: `${Math.abs(pct)}% vs prior ${halfDays}d`
		};
	});

	const peakBucket = $derived.by(() => {
		let max = 0;
		for (const b of buckets) {
			if (b.aggregate > max) max = b.aggregate;
		}
		return max;
	});

	const activeBucket = $derived(
		hoverIndex !== null && hoverIndex >= 0 && hoverIndex < buckets.length
			? buckets[hoverIndex]
			: null
	);

	function seriesOpacity(id: string) {
		if (!focusedSeriesId) return 1;
		return focusedSeriesId === id ? 1 : 0.16;
	}

	function toggleSeries(id: string) {
		focusedSeriesId = focusedSeriesId === id ? null : id;
	}

	function handlePointerMove(event: PointerEvent) {
		const svg = event.currentTarget as SVGSVGElement;
		const rect = svg.getBoundingClientRect();
		if (rect.width <= 0 || buckets.length === 0) return;
		const xSvg = ((event.clientX - rect.left) / rect.width) * svgWidth;
		const clamped = Math.max(padLeft, Math.min(padLeft + plotWidth, xSvg));
		const ratio = (clamped - padLeft) / plotWidth;
		hoverIndex = Math.round(ratio * (buckets.length - 1));
	}

	function handlePointerLeave() {
		hoverIndex = null;
	}
</script>

<section class="telemetry-card" aria-label="GitHub commit activity graph">
	<div class="telemetry-top">
		<div class="telemetry-heading">
			<h2 class="telemetry-title">GitHub Commit Activity</h2>
			<p class="telemetry-window">
				{granularity === 'weekly' ? 'Commits per week' : 'Commits per day'},
				{formatShortDate(sliced.days[0] ?? data.from)} to
				{formatFullDate(sliced.days[sliced.days.length - 1] ?? data.to)} (UTC)
			</p>
		</div>

		<div class="telemetry-controls">
			<div class="segmented" role="group" aria-label="Time window">
				{#each ['6m', '90d', '30d'] as key (key)}
					<button
						type="button"
						class="seg-btn"
						class:seg-btn-active={range === key}
						onclick={() => {
							range = key as RangeKey;
							hoverIndex = null;
						}}
					>
						{key}
					</button>
				{/each}
			</div>

			<div class="segmented" role="group" aria-label="Bucket granularity">
				<button
					type="button"
					class="seg-btn"
					class:seg-btn-active={granularity === 'weekly'}
					onclick={() => {
						granularity = 'weekly';
						hoverIndex = null;
					}}
				>
					Weekly
				</button>
				<button
					type="button"
					class="seg-btn"
					class:seg-btn-active={granularity === 'daily'}
					onclick={() => {
						granularity = 'daily';
						hoverIndex = null;
					}}
				>
					Daily
				</button>
			</div>
		</div>
	</div>

	<div class="kpi-grid">
		<div class="kpi-cell">
			<p class="kpi-label">
				<span class="swatch swatch-aggregate" aria-hidden="true"></span>
				Aggregate commits ({range})
			</p>
			<p class="kpi-value">{formatCompact(sliced.totalCommits)}</p>
			<p class="kpi-sub">
				<span aria-hidden="true">{trendInfo.symbol}</span>
				{trendInfo.text}
			</p>
		</div>

		<div class="kpi-cell">
			<p class="kpi-label">
				{#if sliced.repos[0]}
					<span class="swatch" style:background={sliced.repos[0].color} aria-hidden="true"></span>
				{/if}
				Top repository ({range})
			</p>
			<p class="kpi-value">
				{sliced.repos[0] ? formatCompact(sliced.repos[0].total) : '0'}
			</p>
			<p class="kpi-sub">
				{#if sliced.repos[0]}
					{sliced.repos[0].name}
					{#if sliced.totalCommits > 0}
						· {Math.round((sliced.repos[0].total / sliced.totalCommits) * 100)}% of total
					{/if}
				{:else}
					No commits in window
				{/if}
			</p>
		</div>

		<div class="kpi-cell">
			<p class="kpi-label">Active days</p>
			<p class="kpi-value">
				{sliced.activeDays}<span class="kpi-denom">/{sliced.days.length}</span>
			</p>
			<p class="kpi-sub">
				Longest streak: {sliced.longestStreak}d · Peak {granularity === 'weekly' ? 'week' : 'day'}:
				{peakBucket}
			</p>
		</div>
	</div>

	<div class="chart-frame">
		<svg
			class="chart-svg"
			viewBox={`0 0 ${svgWidth} ${svgHeight}`}
			role="img"
			aria-label={`Line graph of aggregate commits and top ${sliced.repos.length} repositories over ${range}`}
			onpointermove={handlePointerMove}
			onpointerleave={handlePointerLeave}
		>
			<defs>
				<linearGradient id="agg-fill" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0%" stop-color="currentColor" stop-opacity="0.16" />
					<stop offset="100%" stop-color="currentColor" stop-opacity="0.01" />
				</linearGradient>
			</defs>

			<!-- Horizontal gridlines & Y labels -->
			{#each yScale.ticks as tick (tick)}
				<line
					x1={padLeft}
					y1={yAt(tick)}
					x2={padLeft + plotWidth}
					y2={yAt(tick)}
					class="grid-line"
				/>
				<text x={padLeft - 10} y={yAt(tick) + 4} text-anchor="end" class="axis-label">
					{formatCompact(tick)}
				</text>
			{/each}

			<!-- X-axis date ticks -->
			{#each xTickIndices as idx (idx)}
				<text x={xAt(idx)} y={svgHeight - 10} text-anchor="middle" class="axis-label">
					{buckets[idx].label}
				</text>
			{/each}

			<!-- Aggregate area fill -->
			{#if aggregateArea}
				<path
					d={aggregateArea}
					fill="url(#agg-fill)"
					opacity={seriesOpacity('aggregate')}
					class="series-layer"
				/>
			{/if}

			<!-- Top 5 repo curves -->
			{#each repoLines as repo (repo.id)}
				<g opacity={seriesOpacity(repo.id)} class="series-layer">
					<path
						d={repo.path}
						fill="none"
						stroke={repo.color}
						stroke-width={focusedSeriesId === repo.id ? 2.4 : 1.75}
						stroke-linejoin="miter"
					/>
					{#if granularity === 'weekly'}
						{#each repo.values as val, i (i)}
							<circle
								cx={xAt(i)}
								cy={yAt(val)}
								r={hoverIndex === i ? 3.8 : 2.3}
								fill={repo.color}
								stroke="var(--color-bg)"
								stroke-width="1"
							/>
						{/each}
					{:else if hoverIndex !== null}
						<circle
							cx={xAt(hoverIndex)}
							cy={yAt(repo.values[hoverIndex] ?? 0)}
							r="3.8"
							fill={repo.color}
							stroke="var(--color-bg)"
							stroke-width="1"
						/>
					{/if}
				</g>
			{/each}

			<!-- Main aggregate curve on top -->
			{#if aggregateLine}
				<g opacity={seriesOpacity('aggregate')} class="series-layer">
					<path
						d={aggregateLine}
						fill="none"
						stroke="var(--color-text)"
						stroke-width={focusedSeriesId === 'aggregate' ? 2.8 : 2.35}
						stroke-linejoin="miter"
					/>
					{#if granularity === 'weekly'}
						{#each aggregateValues as val, i (i)}
							<circle
								cx={xAt(i)}
								cy={yAt(val)}
								r={hoverIndex === i ? 4.4 : 2.8}
								fill="var(--color-text)"
								stroke="var(--color-bg)"
								stroke-width="1.2"
							/>
						{/each}
					{:else if hoverIndex !== null}
						<circle
							cx={xAt(hoverIndex)}
							cy={yAt(aggregateValues[hoverIndex] ?? 0)}
							r="4.4"
							fill="var(--color-text)"
							stroke="var(--color-bg)"
							stroke-width="1.2"
						/>
					{/if}
				</g>
			{/if}

			<!-- Hover crosshair -->
			{#if hoverIndex !== null}
				<line
					x1={xAt(hoverIndex)}
					y1={padTop}
					x2={xAt(hoverIndex)}
					y2={padTop + plotHeight}
					class="hover-line"
				/>
			{/if}

			<!-- Right-edge end labels (total over window) -->
			{#each endLabels as item (item.id)}
				<g opacity={seriesOpacity(item.id)} class="series-layer">
					<rect
						x={padLeft + plotWidth + 10}
						y={item.y - 4}
						width="7"
						height="7"
						fill={item.color}
					/>
					<text
						x={padLeft + plotWidth + 22}
						y={item.y + 3.5}
						class="end-label"
						class:end-label-agg={item.isAggregate}
					>
						{formatCompact(item.value)} · {item.label}
					</text>
				</g>
			{/each}
		</svg>
	</div>

	<!-- Live hover readout strip -->
	<div class="readout-strip" aria-live="polite">
		{#if activeBucket}
			<span class="readout-date">{activeBucket.rangeLabel}</span>
			<span class="readout-items">
				<span class="readout-item readout-item-agg">
					<span class="swatch swatch-aggregate" aria-hidden="true"></span>
					Aggregate: <strong>{activeBucket.aggregate}</strong>
				</span>
				{#each sliced.repos as repo, idx (repo.id)}
					<span class="readout-item">
						<span class="swatch" style:background={repo.color} aria-hidden="true"></span>
						{repo.name}: <strong>{activeBucket.repos[idx] ?? 0}</strong>
					</span>
				{/each}
			</span>
		{:else}
			<span class="readout-hint">
				Hover across the chart to inspect exact {granularity === 'weekly' ? 'weekly' : 'daily'}
				counts, or click any series below to isolate it.
			</span>
		{/if}
	</div>

	<!-- Interactive legend chips -->
	<div class="legend-row" role="group" aria-label="Highlight series">
		<button
			type="button"
			class="legend-chip"
			class:legend-chip-active={focusedSeriesId === 'aggregate'}
			class:legend-chip-dim={focusedSeriesId !== null && focusedSeriesId !== 'aggregate'}
			onclick={() => toggleSeries('aggregate')}
		>
			<span class="swatch swatch-aggregate" aria-hidden="true"></span>
			<span>Aggregate</span>
			<span class="legend-count">{sliced.totalCommits}</span>
		</button>

		{#each sliced.repos as repo (repo.id)}
			<button
				type="button"
				class="legend-chip"
				class:legend-chip-active={focusedSeriesId === repo.id}
				class:legend-chip-dim={focusedSeriesId !== null && focusedSeriesId !== repo.id}
				onclick={() => toggleSeries(repo.id)}
			>
				<span class="swatch" style:background={repo.color} aria-hidden="true"></span>
				<span>{repo.name}</span>
				<span class="legend-count">{repo.total}</span>
			</button>
		{/each}
	</div>

	<p class="telemetry-footnote">
		GitHub GraphQL activity for <code>@{data.username}</code> · Top 5 repositories ranked
		automatically within the rolling 6-month window · Refreshed every 12 hours via GitHub Actions ·
		Last synced
		<time datetime={data.generatedAt}>{formatFullDate(data.generatedAt.slice(0, 10))}</time>.
	</p>

	{#if !data.includesPrivate}
		<p class="private-note" role="note">
			Current snapshot reflects public repositories only. Private repository commits and dynamic
			top-5 rankings appear automatically once the <code>GH_ACTIVITY_TOKEN</code> secret is set in GitHub
			Actions.
		</p>
	{/if}
</section>

<!-- Top 5 breakdown table -->
<section class="repo-breakdown" aria-labelledby="top-repos-heading">
	<h2 id="top-repos-heading" class="breakdown-heading">
		Top repositories ({range} window)
	</h2>

	{#if sliced.repos.length === 0}
		<p class="breakdown-empty">No repository commits recorded in this window.</p>
	{:else}
		<ol class="repo-table">
			{#each sliced.repos as repo, idx (repo.id)}
				{@const share =
					sliced.totalCommits > 0 ? Math.round((repo.total / sliced.totalCommits) * 100) : 0}
				<li
					class="repo-row"
					class:repo-row-dim={focusedSeriesId !== null && focusedSeriesId !== repo.id}
				>
					<span class="repo-rank">{String(idx + 1).padStart(2, '0')}</span>
					<div class="repo-info">
						<div class="repo-name-row">
							<span class="swatch" style:background={repo.color} aria-hidden="true"></span>
							{#if repo.url && !repo.isPrivate}
								<a
									class="brand-link repo-name"
									href={repo.url}
									target="_blank"
									rel="noopener noreferrer external"
								>
									{repo.name}
								</a>
							{:else}
								<span class="repo-name">{repo.name}</span>
							{/if}
							<span class="repo-vis">{repo.isPrivate ? 'Private' : 'Public'}</span>
						</div>
						<div class="repo-bar-track" aria-hidden="true">
							<div
								class="repo-bar-fill"
								style:width={`${Math.max(share, 2)}%`}
								style:background={repo.color}
							></div>
						</div>
					</div>
					<div class="repo-metrics">
						<span class="repo-commits">{repo.total}</span>
						<span class="repo-share">{share}%</span>
					</div>
				</li>
			{/each}
		</ol>
	{/if}
</section>

<style>
	.telemetry-card {
		background: var(--color-surface);
		border: 1px solid var(--color-border);
		padding: clamp(1.1rem, 2.5vw, 1.75rem);
		color: var(--color-text);
	}

	.telemetry-top {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: flex-start;
		gap: 0.75rem 1.25rem;
		margin-bottom: 1.5rem;
	}

	.telemetry-title {
		margin: 0;
		font-size: 1.2rem;
		font-weight: 700;
		letter-spacing: -0.015em;
		color: var(--color-text);
	}

	.telemetry-window {
		margin: 0.25rem 0 0;
		font-family: var(--font-family-geist-mono);
		font-size: 0.75rem;
		color: var(--color-text-subtle);
	}

	.telemetry-controls {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.segmented {
		display: inline-flex;
		border: 1px solid var(--color-border-strong);
		background: var(--color-bg);
	}

	.seg-btn {
		appearance: none;
		border: none;
		border-right: 1px solid var(--color-border);
		background: transparent;
		color: var(--color-text-subtle);
		font-family: var(--font-family-geist-mono);
		font-size: 0.72rem;
		padding: 0.35rem 0.6rem;
		cursor: pointer;
		transition:
			background-color 140ms ease,
			color 140ms ease;
	}

	.seg-btn:last-child {
		border-right: none;
	}

	.seg-btn:hover {
		color: var(--color-text);
	}

	.seg-btn-active {
		background: var(--color-surface-elevated);
		color: var(--color-text);
		font-weight: 600;
	}

	.seg-btn:focus-visible {
		outline: 1px solid var(--color-focus);
		outline-offset: -1px;
	}

	.kpi-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1.25rem;
		padding-bottom: 1.5rem;
		margin-bottom: 1.25rem;
		border-bottom: 1px solid var(--color-border);
	}

	.kpi-label {
		margin: 0 0 0.35rem;
		font-family: var(--font-family-geist-mono);
		font-size: 0.74rem;
		color: var(--color-text-subtle);
		display: flex;
		align-items: center;
		gap: 0.45rem;
	}

	.kpi-value {
		margin: 0;
		font-size: clamp(1.75rem, 3.6vw, 2.35rem);
		font-weight: 700;
		line-height: 1.05;
		letter-spacing: -0.025em;
		font-variant-numeric: tabular-nums;
		color: var(--color-text);
	}

	.kpi-denom {
		font-size: 0.52em;
		font-weight: 400;
		color: var(--color-text-subtle);
	}

	.kpi-sub {
		margin: 0.4rem 0 0;
		font-family: var(--font-family-geist-mono);
		font-size: 0.72rem;
		color: var(--color-text-muted);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.swatch {
		display: inline-block;
		width: 0.55rem;
		height: 0.55rem;
		flex-shrink: 0;
	}

	.swatch-aggregate {
		background: var(--color-text);
	}

	.chart-frame {
		width: 100%;
		overflow-x: auto;
	}

	.chart-svg {
		display: block;
		width: 100%;
		min-width: 34rem;
		height: auto;
		color: var(--color-text);
		user-select: none;
		touch-action: pan-y;
	}

	.grid-line {
		stroke: var(--color-border);
		stroke-width: 1;
	}

	.hover-line {
		stroke: var(--color-border-strong);
		stroke-width: 1;
		stroke-dasharray: 3 3;
	}

	.axis-label {
		fill: var(--color-text-subtle);
		font-family: var(--font-family-geist-mono);
		font-size: 11px;
		font-variant-numeric: tabular-nums;
	}

	.end-label {
		fill: var(--color-text-muted);
		font-family: var(--font-family-geist-mono);
		font-size: 11px;
		font-variant-numeric: tabular-nums;
	}

	.end-label-agg {
		fill: var(--color-text);
		font-weight: 600;
	}

	.series-layer {
		transition: opacity 160ms ease;
	}

	.readout-strip {
		margin-top: 0.75rem;
		padding: 0.6rem 0.75rem;
		background: var(--color-bg);
		border: 1px solid var(--color-border);
		font-family: var(--font-family-geist-mono);
		font-size: 0.73rem;
		color: var(--color-text-muted);
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.4rem 1rem;
		min-height: 2.35rem;
	}

	.readout-date {
		color: var(--color-text);
		font-weight: 600;
		font-variant-numeric: tabular-nums;
	}

	.readout-items {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem 0.85rem;
		align-items: center;
	}

	.readout-item {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		font-variant-numeric: tabular-nums;
	}

	.readout-item strong {
		color: var(--color-text);
		font-weight: 600;
	}

	.readout-hint {
		color: var(--color-text-subtle);
	}

	.legend-row {
		margin-top: 0.9rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.legend-chip {
		appearance: none;
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.35rem 0.6rem;
		background: var(--color-bg);
		border: 1px solid var(--color-border);
		color: var(--color-text-muted);
		font-family: var(--font-family-geist-mono);
		font-size: 0.72rem;
		cursor: pointer;
		transition:
			border-color 140ms ease,
			color 140ms ease,
			opacity 140ms ease;
	}

	.legend-chip:hover {
		border-color: var(--color-border-strong);
		color: var(--color-text);
	}

	.legend-chip-active {
		border-color: var(--color-text);
		color: var(--color-text);
	}

	.legend-chip-dim {
		opacity: 0.45;
	}

	.legend-count {
		color: var(--color-text-subtle);
		font-variant-numeric: tabular-nums;
	}

	.telemetry-footnote {
		margin: 1rem 0 0;
		font-family: var(--font-family-geist-mono);
		font-size: 0.7rem;
		line-height: 1.6;
		color: var(--color-text-subtle);
	}

	.private-note {
		margin: 0.85rem 0 0;
		padding: 0.55rem 0.8rem;
		background: var(--color-bg);
		border: 1px solid var(--color-border-strong);
		border-left: 2px solid var(--color-text);
		font-family: var(--font-family-geist-mono);
		font-size: 0.72rem;
		line-height: 1.55;
		color: var(--color-text-muted);
	}

	.repo-breakdown {
		margin-top: 2.25rem;
	}

	.breakdown-heading {
		margin: 0 0 1rem;
		font-size: 1rem;
		font-weight: 500;
		color: var(--color-text);
	}

	.breakdown-empty {
		margin: 0;
		font-family: var(--font-family-geist-mono);
		font-size: 0.8rem;
		color: var(--color-text-subtle);
	}

	.repo-table {
		list-style: none;
		margin: 0;
		padding: 0;
		border-top: 1px solid var(--color-border);
	}

	.repo-row {
		display: grid;
		grid-template-columns: 2.25rem 1fr auto;
		gap: 0.75rem 1rem;
		align-items: center;
		padding: 0.9rem 0;
		border-bottom: 1px solid var(--color-border);
		transition: opacity 150ms ease;
	}

	.repo-row-dim {
		opacity: 0.35;
	}

	.repo-rank {
		font-family: var(--font-family-geist-mono);
		font-size: 0.74rem;
		color: var(--color-text-subtle);
		font-variant-numeric: tabular-nums;
	}

	.repo-info {
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.repo-name-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
	}

	.repo-name {
		font-size: 0.94rem;
		font-weight: 500;
		color: var(--color-text);
	}

	.repo-vis {
		font-family: var(--font-family-geist-mono);
		font-size: 0.68rem;
		color: var(--color-text-subtle);
		border: 1px solid var(--color-border);
		padding: 0.08rem 0.38rem;
	}

	.repo-bar-track {
		width: 100%;
		height: 4px;
		background: var(--color-surface-elevated);
	}

	.repo-bar-fill {
		height: 100%;
	}

	.repo-metrics {
		display: flex;
		align-items: baseline;
		gap: 0.65rem;
		font-family: var(--font-family-geist-mono);
		font-variant-numeric: tabular-nums;
	}

	.repo-commits {
		font-size: 0.92rem;
		font-weight: 600;
		color: var(--color-text);
	}

	.repo-share {
		font-size: 0.74rem;
		color: var(--color-text-subtle);
		min-width: 2.4rem;
		text-align: right;
	}

	@media (max-width: 720px) {
		.kpi-grid {
			grid-template-columns: 1fr;
			gap: 1rem;
		}
	}
</style>
