<script lang="ts">
	import { afterNavigate, goto } from '$app/navigation';
	import { page } from '$app/state';
	import { fromPromise } from 'neverthrow';
	import { localizePath } from '#lib/i18n/index.ts';
	import {
		motivationPoints,
		motivationReferences,
		motivationTldr,
		phdMeta,
		resultEntries,
		resultsTldr,
		type PhdFigure
	} from '#lib/phd/data.ts';

	let query = $state('');
	let activeFigure = $state<PhdFigure | null>(null);

	const normalizedQuery = $derived(query.trim().toLowerCase());

	const visibleMotivation = $derived(
		motivationPoints.filter(
			(point) =>
				!normalizedQuery ||
				point.lead.toLowerCase().includes(normalizedQuery) ||
				point.text.toLowerCase().includes(normalizedQuery)
		)
	);

	const visibleReferences = $derived(
		motivationReferences.filter(
			(ref) =>
				!normalizedQuery ||
				`${ref.authors} ${ref.title} ${ref.venue}`.toLowerCase().includes(normalizedQuery)
		)
	);

	const visibleResults = $derived(
		resultEntries
			.map((entry, index) => ({ entry, rank: index + 1 }))
			.filter(({ entry }) => {
				if (!normalizedQuery) return true;
				const haystack = [
					entry.title,
					entry.summary,
					...entry.tags,
					...entry.bullets,
					...entry.figures.map((figure) => `${figure.caption} ${figure.code ?? ''}`)
				]
					.join(' ')
					.toLowerCase();
				return haystack.includes(normalizedQuery);
			})
	);

	const noResults = $derived(
		normalizedQuery !== '' &&
			visibleMotivation.length === 0 &&
			visibleReferences.length === 0 &&
			visibleResults.length === 0
	);

	afterNavigate(({ to, shallow, type }) => {
		if (shallow && type === 'goto') return;
		query = to?.url.searchParams.get('q') ?? '';
	});

	function syncSearch(value: string) {
		const url = new URL(page.url.href);
		if (value) url.searchParams.set('q', value);
		else url.searchParams.delete('q');
		void fromPromise(
			goto(url, {
				replace: true,
				reset: false,
				state: page.state
			}),
			(error) => error
		);
	}

	function handleSearch(event: Event) {
		query = (event.currentTarget as HTMLInputElement).value;
		syncSearch(query);
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && activeFigure) {
			activeFigure = null;
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<svelte:head>
	<title>PhD Work · Salman K Malik</title>
	<meta
		name="description"
		content="Main results from Salman Khurshid Malik's PhD thesis on event-by-event intermittency and local multiplicity fluctuations in Pb–Pb collisions at 5.02 TeV with ALICE."
	/>
</svelte:head>

<main class="dispatch">
	<header class="dispatch-head">
		<p class="meta">
			<a class="back-link" href={localizePath('/')}>Salman K Malik</a>
			<span aria-hidden="true">·</span>
			<span>PhD Thesis</span>
			<span aria-hidden="true">·</span>
			<time datetime={phdMeta.dateIso}>{phdMeta.dateLabel}</time>
		</p>

		<h1 class="hero">
			{phdMeta.title}
			<span class="hero-sub">{phdMeta.subtitle}</span>
		</h1>

		<p class="byline">
			By
			<a class="brand-link" href={phdMeta.inspireUrl} target="_blank" rel="noopener noreferrer">
				Salman Khurshid Malik
			</a>, {phdMeta.institution} (supervised by {phdMeta.supervisor}).
		</p>

		<p class="disclaimer">{phdMeta.note}</p>

		<p class="previous">
			<span class="previous-label">Jump to:</span>
			<a class="brand-link" href="#motivation">Motivation</a><span aria-hidden="true">,</span>
			<a class="brand-link" href="#results">Results</a><span aria-hidden="true">,</span>
			{#each resultEntries as entry, i (entry.id)}
				<a class="brand-link" href={`#${entry.id}`}>
					{String(i + 1).padStart(2, '0')}
				</a>{#if i < resultEntries.length - 1}<span aria-hidden="true">·</span>{/if}
			{/each}
		</p>
	</header>

	<div class="search">
		<input
			class="field-input search-input"
			type="search"
			placeholder="Search results, observables, models"
			aria-label="Search PhD thesis sections"
			autocomplete="off"
			spellcheck="false"
			bind:value={query}
			oninput={handleSearch}
		/>
	</div>

	{#if noResults}
		<p class="empty no-results">No matching thesis sections.</p>
	{:else}
		{#if !normalizedQuery || visibleMotivation.length > 0 || visibleReferences.length > 0}
			<section class="section" id="motivation">
				<h2 class="section-label">Motivation</h2>
				<p class="tldr">
					<span class="tldr-arrow">TL;DR →</span>
					{motivationTldr}
				</p>

				{#if visibleMotivation.length > 0}
					<ol class="motivation-list">
						{#each visibleMotivation as point, i (point.id)}
							<li class="motivation-item">
								<span class="motivation-index" aria-hidden="true">
									{String(i + 1).padStart(2, '0')}
								</span>
								<p class="motivation-text">
									<span class="motivation-lead">{point.lead}</span>
									{point.text}
								</p>
							</li>
						{/each}
					</ol>
				{/if}

				{#if visibleReferences.length > 0}
					<div class="motivation-refs" aria-labelledby="motivation-refs-heading">
						<h3 id="motivation-refs-heading" class="motivation-refs-label">Key references</h3>
						<ol class="motivation-refs-list">
							{#each visibleReferences as ref, i (ref.id)}
								<li class="motivation-ref-item">
									<span class="motivation-ref-index" aria-hidden="true">[{i + 1}]</span>
									<p class="motivation-ref-text">
										{ref.authors},
										<a class="brand-link" href={ref.href} target="_blank" rel="noopener noreferrer">
											{ref.title}
										</a>, {ref.venue}.
									</p>
								</li>
							{/each}
						</ol>
					</div>
				{/if}
			</section>
		{/if}

		{#if !normalizedQuery || visibleResults.length > 0}
			<section class="section" id="results">
				<h2 class="section-label">Results</h2>
				<p class="tldr">
					<span class="tldr-arrow">TL;DR →</span>
					{resultsTldr}
				</p>

				<ol class="items">
					{#each visibleResults as { entry, rank } (entry.id)}
						<li class="item" class:item-rec={entry.highlight} id={entry.id} value={rank}>
							<span class="item-rank" aria-hidden="true">{String(rank).padStart(2, '0')}</span>
							<div class="item-body">
								<p class="item-head">
									<span class="item-name">{entry.title}</span>
									{#if entry.tags.length}
										<span class="item-tags">
											{#each entry.tags as tag, t (tag)}
												<span class="item-tag">{tag}</span>{#if t < entry.tags.length - 1}<span
														aria-hidden="true"
													>
														·
													</span>{/if}
											{/each}
										</span>
									{/if}
									{#if entry.highlightLabel}
										<span class="item-rec-tail">{entry.highlightLabel}</span>
									{/if}
								</p>

								<div class="item-desc">
									<p>{entry.summary}</p>
								</div>

								<div class="item-notes">
									<ul class="item-list" aria-label={`Key findings for ${entry.title}`}>
										{#each entry.bullets as bullet (bullet)}
											<li><span class="glyph" aria-hidden="true">·</span> <span>{bullet}</span></li>
										{/each}
									</ul>
								</div>

								{#if entry.figures.length}
									<div class="figure-grid" class:figure-grid-pair={entry.figures.length > 1}>
										{#each entry.figures as figure (figure.src)}
											<figure class="figure-block">
												<button
													type="button"
													class="figure-trigger"
													onclick={() => (activeFigure = figure)}
													aria-label={`Expand figure: ${figure.caption}`}
												>
													<span class="figure-plate">
														<img src={figure.src} alt={figure.alt} loading="lazy" />
													</span>
												</button>
												<figcaption class="figure-caption">
													{#if figure.code}
														<span class="figure-code">{figure.code}</span>
														<span aria-hidden="true">·</span>
													{/if}
													{figure.caption}
												</figcaption>
											</figure>
										{/each}
									</div>
								{/if}
							</div>
						</li>
					{/each}
				</ol>
			</section>
		{/if}
	{/if}

	<footer class="dispatch-foot">
		<p>
			PhD Thesis Highlights · University of Jammu &amp; ALICE Collaboration (CERN) · December 2024
		</p>
	</footer>
</main>

{#if activeFigure}
	<div
		class="lightbox"
		role="dialog"
		aria-modal="true"
		aria-label={activeFigure.caption}
		tabindex="-1"
		onclick={(event) => {
			if (event.target === event.currentTarget) activeFigure = null;
		}}
		onkeydown={handleKeydown}
	>
		<div class="lightbox-dialog">
			<div class="lightbox-bar">
				<span class="lightbox-code">{activeFigure.code ?? 'Figure'}</span>
				<button type="button" class="button" onclick={() => (activeFigure = null)}>Close</button>
			</div>
			<div class="lightbox-plate">
				<img src={activeFigure.src} alt={activeFigure.alt} />
			</div>
			<p class="lightbox-caption">{activeFigure.caption}</p>
		</div>
	</div>
{/if}

<style>
	.dispatch {
		width: 100%;
		max-width: 56rem;
		margin: 0 auto;
		padding: 0 0 4rem;
		color: var(--color-text-muted);
		font-family: var(--font-family-geist);
		font-size: 1rem;
		line-height: 1.6;
	}

	.dispatch-head {
		padding-block: 1rem 2.5rem;
		border-bottom: 1px solid var(--color-border);
	}

	.meta {
		margin: 0 0 2rem;
		font-family: var(--font-family-geist-mono);
		font-size: 0.75rem;
		color: var(--color-text-subtle);
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		align-items: baseline;
	}

	.meta time {
		font-variant-numeric: tabular-nums;
	}

	.hero {
		margin: 0;
		font-size: clamp(1.6rem, 4.4vw, 2.4rem);
		font-weight: 700;
		line-height: 1.12;
		letter-spacing: -0.02em;
		color: var(--color-text);
	}

	.hero-sub {
		display: block;
		margin-top: 0.45rem;
		font-family: var(--font-family-geist-mono);
		font-size: 0.875rem;
		font-weight: 400;
		letter-spacing: 0;
		color: var(--color-text-subtle);
	}

	.byline {
		margin: 1.25rem 0 0.75rem;
		font-size: 0.95rem;
	}

	.disclaimer {
		margin: 0 0 1.5rem;
		font-size: 0.95rem;
		color: var(--color-text-muted);
		max-width: 68ch;
	}

	.previous {
		margin: 0;
		font-family: var(--font-family-geist-mono);
		font-size: 0.75rem;
		color: var(--color-text-subtle);
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		align-items: baseline;
	}

	.previous-label {
		color: var(--color-text-subtle);
	}

	.search {
		padding-block: 1.5rem;
		border-bottom: 1px solid var(--color-border);
	}

	.search-input {
		width: min(22rem, 100%);
	}

	.section {
		padding-block: 2.5rem;
		border-bottom: 1px solid var(--color-border);
	}

	.section:last-of-type {
		border-bottom: none;
	}

	.section-label {
		margin: 0 0 0.75rem;
		font-size: 1rem;
		font-weight: 500;
		color: var(--color-text);
		letter-spacing: 0;
	}

	.tldr {
		margin: 0 0 2rem;
		font-family: var(--font-family-geist-mono);
		font-size: 0.8rem;
		color: var(--color-text-subtle);
		line-height: 1.6;
	}

	.tldr-arrow {
		color: var(--color-text-subtle);
		margin-right: 0.25rem;
	}

	.empty {
		margin: 0;
		font-family: var(--font-family-geist-mono);
		font-size: 0.8rem;
		color: var(--color-text-subtle);
	}

	.no-results {
		padding-block: 2.5rem;
	}

	.motivation-list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.motivation-item {
		display: grid;
		grid-template-columns: 2.25rem 1fr;
		gap: 0.75rem;
		align-items: baseline;
	}

	.motivation-index {
		font-family: var(--font-family-geist-mono);
		font-size: 0.75rem;
		font-weight: 500;
		color: var(--color-text-subtle);
		font-variant-numeric: tabular-nums;
	}

	.motivation-text {
		margin: 0;
		font-size: 0.95rem;
		line-height: 1.65;
		color: var(--color-text-muted);
		max-width: 65ch;
	}

	.motivation-lead {
		font-weight: 500;
		color: var(--color-text);
		margin-right: 0.25rem;
	}

	.motivation-refs {
		margin-top: 1.75rem;
		padding-top: 1.25rem;
		border-top: 1px solid var(--color-border);
	}

	.motivation-refs-label {
		margin: 0 0 0.75rem;
		font-family: var(--font-family-geist-mono);
		font-size: 0.75rem;
		font-weight: 500;
		color: var(--color-text-subtle);
	}

	.motivation-refs-list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.motivation-ref-item {
		display: grid;
		grid-template-columns: 2.25rem 1fr;
		gap: 0.75rem;
		align-items: baseline;
	}

	.motivation-ref-index {
		font-family: var(--font-family-geist-mono);
		font-size: 0.75rem;
		color: var(--color-text-subtle);
		font-variant-numeric: tabular-nums;
	}

	.motivation-ref-text {
		margin: 0;
		font-size: 0.875rem;
		line-height: 1.55;
		color: var(--color-text-subtle);
		max-width: 68ch;
	}

	.items {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
	}

	.item {
		position: relative;
		padding: 1.75rem 0 1.75rem 3rem;
		border-bottom: 1px solid var(--color-border);
	}

	.item:last-child {
		border-bottom: none;
	}

	.item-rank {
		position: absolute;
		left: 0;
		top: 1.8rem;
		width: 2.25rem;
		font-family: var(--font-family-geist-mono);
		font-size: 0.75rem;
		font-weight: 500;
		color: var(--color-text-subtle);
		font-variant-numeric: tabular-nums;
		line-height: 1;
	}

	.item-head {
		margin: 0 0 0.55rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.45rem 0.625rem;
		font-size: 1rem;
		line-height: 1.4;
	}

	.item-name {
		font-size: 1.05rem;
		font-weight: 500;
		color: var(--color-text);
		letter-spacing: -0.005em;
	}

	.item-rec .item-name {
		font-weight: 600;
	}

	.item-tags {
		font-family: var(--font-family-geist-mono);
		font-size: 0.7rem;
		color: var(--color-text-subtle);
		line-height: 1;
		display: inline-flex;
		flex-wrap: wrap;
		gap: 0.25rem;
		align-items: baseline;
	}

	.item-tag {
		display: inline;
	}

	.item-rec-tail {
		font-family: var(--font-family-geist-mono);
		font-size: 0.7rem;
		color: var(--color-text-subtle);
		letter-spacing: 0.02em;
	}

	.item-desc {
		font-size: 0.95rem;
		color: var(--color-text-muted);
		line-height: 1.65;
		max-width: 65ch;
	}

	.item-desc p {
		margin: 0;
	}

	.item-notes {
		margin-top: 0.85rem;
		font-family: var(--font-family-geist-mono);
		font-size: 0.78rem;
		line-height: 1.7;
		color: var(--color-text-muted);
		max-width: 72ch;
	}

	.item-list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.item-list li {
		display: grid;
		grid-template-columns: 1rem 1fr;
		align-items: baseline;
	}

	.item-list .glyph {
		color: var(--color-text-subtle);
		font-weight: 600;
	}

	.figure-grid {
		margin-top: 1.25rem;
		display: grid;
		grid-template-columns: minmax(0, 36rem);
		gap: 1.25rem;
	}

	.figure-grid-pair {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}

	.figure-block {
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.figure-trigger {
		display: block;
		width: 100%;
		padding: 0;
		border: 1px solid var(--color-border);
		background: transparent;
		cursor: zoom-in;
		text-align: left;
		transition:
			border-color 160ms ease,
			transform 160ms ease;
	}

	.figure-trigger:hover {
		border-color: var(--color-border-strong);
		transform: translateY(-1px);
	}

	.figure-trigger:focus-visible {
		outline: 1px solid var(--color-focus);
		outline-offset: 3px;
	}

	.figure-plate {
		display: block;
		background: #ffffff;
		padding: 0.5rem;
	}

	.figure-plate img {
		display: block;
		width: 100%;
		height: auto;
	}

	.figure-caption {
		font-family: var(--font-family-geist-mono);
		font-size: 0.72rem;
		line-height: 1.55;
		color: var(--color-text-subtle);
	}

	.figure-code {
		color: var(--color-text-muted);
		font-weight: 500;
	}

	.dispatch-foot {
		margin-top: 3.5rem;
		padding-top: 1.5rem;
		border-top: 1px solid var(--color-border);
		font-family: var(--font-family-geist-mono);
		font-size: 0.7rem;
		color: var(--color-text-subtle);
		text-align: center;
		letter-spacing: 0.02em;
	}

	.dispatch-foot p {
		margin: 0;
	}

	.lightbox {
		position: fixed;
		inset: 0;
		z-index: 60;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 1.5rem;
		background: var(--color-overlay);
	}

	.lightbox-dialog {
		width: min(64rem, 100%);
		max-height: 92vh;
		overflow: auto;
		background: var(--color-bg);
		border: 1px solid var(--color-border-strong);
		padding: 1rem;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.lightbox-bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.lightbox-code {
		font-family: var(--font-family-geist-mono);
		font-size: 0.75rem;
		color: var(--color-text-subtle);
	}

	.lightbox-plate {
		background: #ffffff;
		border: 1px solid var(--color-border);
		padding: 0.5rem;
	}

	.lightbox-plate img {
		display: block;
		width: 100%;
		max-height: 72vh;
		object-fit: contain;
	}

	.lightbox-caption {
		margin: 0;
		font-family: var(--font-family-geist-mono);
		font-size: 0.75rem;
		line-height: 1.55;
		color: var(--color-text-muted);
	}

	@media (max-width: 720px) {
		.figure-grid-pair {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 480px) {
		.item {
			padding-left: 2.25rem;
		}

		.item-rank {
			width: 1.75rem;
		}

		.motivation-item,
		.motivation-ref-item {
			grid-template-columns: 1.75rem 1fr;
			gap: 0.5rem;
		}

		.hero {
			letter-spacing: -0.015em;
		}
	}
</style>
