<script lang="ts">
	import { afterNavigate, goto } from '$app/navigation';
	import { page } from '$app/state';
	import { fromPromise } from 'neverthrow';
	import JournalLogo from '#lib/components/JournalLogo.svelte';
	import { localizePath } from '#lib/i18n/index.ts';
	import { paperSections, papersMeta, type PaperEntry } from '#lib/papers/data.ts';

	let query = $state('');

	const normalizedQuery = $derived(query.trim().toLowerCase());

	function matchesPaper(paper: PaperEntry, q: string) {
		if (!q) return true;
		const haystack = [
			paper.title,
			paper.journal,
			paper.year,
			paper.doi ?? '',
			paper.arxivId ?? '',
			paper.statusNote ?? '',
			paper.summary,
			...paper.authors.map((author) => author.name),
			...paper.bullets
		]
			.join(' ')
			.toLowerCase();
		return haystack.includes(q);
	}

	const visibleSections = $derived(
		paperSections
			.map((section) => ({
				...section,
				results: section.entries
					.map((paper, index) => ({ paper, rank: index + 1 }))
					.filter(({ paper }) => matchesPaper(paper, normalizedQuery))
			}))
			.filter((section) => !normalizedQuery || section.results.length > 0)
	);

	const noResults = $derived(normalizedQuery !== '' && visibleSections.length === 0);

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
</script>

<svelte:head>
	<title>Research Papers · Salman K Malik</title>
	<meta
		name="description"
		content="Journal articles, conference proceedings, and preprints by Salman Khurshid Malik on heavy-ion collisions, intermittency, soft QGP scaling, and topological data analysis."
	/>
</svelte:head>

<main class="dispatch">
	<header class="dispatch-head">
		<p class="meta">
			<a class="back-link" href={localizePath('/')}>Salman K Malik</a>
			<span aria-hidden="true">·</span>
			<span>Publications</span>
			<span aria-hidden="true">·</span>
			<time datetime={papersMeta.dateIso}>{papersMeta.dateLabel}</time>
		</p>

		<h1 class="hero">
			{papersMeta.title}
			<span class="hero-sub">{papersMeta.subtitle}</span>
		</h1>

		<p class="byline">
			Indexed on
			<a class="brand-link" href={papersMeta.inspireUrl} target="_blank" rel="noopener noreferrer">
				INSPIRE-HEP
			</a>
			and
			<a class="brand-link" href={papersMeta.orcidUrl} target="_blank" rel="noopener noreferrer">
				ORCID
			</a>.
		</p>

		<p class="disclaimer">{papersMeta.note}</p>

		<p class="previous">
			<span class="previous-label">Jump to:</span>
			{#each paperSections as section, i (section.id)}
				<a class="brand-link" href={`#${section.id}`}>
					{section.label} ({section.entries.length})
				</a>{#if i < paperSections.length - 1}<span aria-hidden="true">·</span>{/if}
			{/each}
		</p>
	</header>

	<div class="search">
		<input
			class="field-input search-input"
			type="search"
			placeholder="Search papers, journals, models, arXiv"
			aria-label="Search research papers"
			autocomplete="off"
			spellcheck="false"
			bind:value={query}
			oninput={handleSearch}
		/>
	</div>

	{#if noResults}
		<p class="empty no-results">No matching publications.</p>
	{:else}
		{#each visibleSections as section (section.id)}
			<section class="section" id={section.id}>
				<h2 class="section-label">{section.label}</h2>
				<p class="tldr">
					<span class="tldr-arrow">TL;DR →</span>
					{section.tldr}
				</p>

				<ol class="items">
					{#each section.results as { paper, rank } (paper.id)}
						<li
							class="item"
							class:item-featured={Boolean(paper.highlightSlug)}
							id={paper.id}
							value={rank}
						>
							<span class="item-rank" aria-hidden="true">{String(rank).padStart(2, '0')}</span>
							<div class="item-body">
								<div class="item-head">
									<JournalLogo journal={paper.journalLogo} />
									<div class="item-head-copy">
										<p class="item-title-line">
											<a
												class="brand-link item-name"
												href={paper.primaryUrl}
												target="_blank"
												rel="noopener noreferrer external"
											>
												{paper.title}
											</a>
											<span class="item-tags">
												<span class="item-tag">{paper.journal}</span>
												{#if paper.arxivId && paper.arxivUrl && !paper.journal.startsWith('arXiv:')}
													<span aria-hidden="true">·</span>
													<a
														class="item-meta-link"
														href={paper.arxivUrl}
														target="_blank"
														rel="noopener noreferrer external"
													>
														{paper.arxivId}
													</a>
												{/if}
												{#if paper.doi && paper.doiUrl}
													<span aria-hidden="true">·</span>
													<a
														class="item-meta-link"
														href={paper.doiUrl}
														target="_blank"
														rel="noopener noreferrer external"
													>
														doi:{paper.doi}
													</a>
												{/if}
												{#if paper.correspondingAuthor}
													<span aria-hidden="true">·</span>
													<span class="item-tag-accent">Corresponding author</span>
												{/if}
												{#if paper.underReview}
													<span aria-hidden="true">·</span>
													<span class="item-tag-accent">Under review</span>
												{/if}
											</span>
										</p>

										<p class="item-authors">
											{#each paper.authors as author, a (author.name)}
												<span class:author-self={author.self}>
													{author.name}{#if author.corresponding}*{/if}
												</span>{#if a < paper.authors.length - 1},{' '}{/if}
											{/each}
										</p>
									</div>
								</div>

								{#if paper.statusNote}
									<p class="status-banner" role="note">{paper.statusNote}</p>
								{/if}

								<div class="item-desc">
									<p>{paper.summary}</p>
								</div>

								{#if paper.bullets.length > 0}
									<div class="item-notes">
										<ul class="item-list" aria-label={`Key points for ${paper.title}`}>
											{#each paper.bullets as bullet (bullet)}
												<li>
													<span class="glyph" aria-hidden="true">·</span> <span>{bullet}</span>
												</li>
											{/each}
										</ul>
									</div>
								{/if}

								{#if paper.highlightSlug}
									<p class="item-deep-dive-row">
										<a
											class="brand-link item-deep-dive"
											href={localizePath('/papers/' + paper.highlightSlug)}
										>
											Highlights &amp; main plots →
										</a>
									</p>
								{/if}
							</div>
						</li>
					{/each}
				</ol>
			</section>
		{/each}
	{/if}

	<footer class="dispatch-foot">
		<p>
			Selected Research Publications · University of Jammu &amp; ALICE Collaboration (CERN) · *
			denotes corresponding author
		</p>
	</footer>
</main>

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
		gap: 0.4rem;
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
		width: min(24rem, 100%);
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

	.items {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
	}

	.item {
		position: relative;
		padding: 1.65rem 0 1.65rem 3rem;
		border-bottom: 1px solid var(--color-border);
	}

	.item:last-child {
		border-bottom: none;
	}

	.item-rank {
		position: absolute;
		left: 0;
		top: 1.9rem;
		width: 2.25rem;
		font-family: var(--font-family-geist-mono);
		font-size: 0.75rem;
		font-weight: 500;
		color: var(--color-text-subtle);
		font-variant-numeric: tabular-nums;
		line-height: 1;
	}

	.item-head {
		display: grid;
		grid-template-columns: 1.75rem 1fr;
		gap: 0.75rem;
		align-items: start;
		margin-bottom: 0.65rem;
	}

	.item-head-copy {
		min-width: 0;
	}

	.item-title-line {
		margin: 0;
		font-size: 1rem;
		line-height: 1.45;
	}

	.item-name {
		font-size: 1.03rem;
		font-weight: 500;
		color: var(--color-text);
		letter-spacing: -0.005em;
		margin-right: 0.55rem;
	}

	.item-featured .item-name {
		font-weight: 600;
	}

	.item-tags {
		font-family: var(--font-family-geist-mono);
		font-size: 0.72rem;
		color: var(--color-text-subtle);
		line-height: 1.5;
		display: inline-flex;
		flex-wrap: wrap;
		gap: 0.25rem 0.35rem;
		align-items: baseline;
		vertical-align: baseline;
	}

	.item-tag {
		display: inline;
	}

	.item-tag-accent {
		color: var(--color-text-muted);
	}

	.item-meta-link {
		color: var(--color-link);
		text-decoration: none;
		border-bottom: 1px solid var(--color-border-strong);
		transition:
			color 160ms ease,
			border-color 160ms ease;
	}

	.item-meta-link:hover {
		color: var(--color-link-hover);
		border-bottom-color: var(--color-link-hover);
	}

	.item-authors {
		margin: 0.3rem 0 0;
		font-size: 0.82rem;
		line-height: 1.5;
		color: var(--color-text-subtle);
	}

	.author-self {
		color: var(--color-text);
		font-weight: 500;
	}

	.status-banner {
		margin: 0.75rem 0 0.8rem 2.5rem;
		padding: 0.55rem 0.85rem;
		background: var(--color-surface);
		border: 1px solid var(--color-border-strong);
		border-left: 2px solid var(--color-text);
		font-family: var(--font-family-geist-mono);
		font-size: 0.75rem;
		line-height: 1.55;
		color: var(--color-text-muted);
		max-width: 68ch;
	}

	.item-desc {
		margin-left: 2.5rem;
		font-size: 0.94rem;
		color: var(--color-text-muted);
		line-height: 1.65;
		max-width: 66ch;
	}

	.item-desc p {
		margin: 0;
	}

	.item-notes {
		margin: 0.75rem 0 0 2.5rem;
		font-family: var(--font-family-geist-mono);
		font-size: 0.77rem;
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

	.item-deep-dive-row {
		margin: 0.9rem 0 0 2.5rem;
		font-family: var(--font-family-geist-mono);
		font-size: 0.8rem;
	}

	.item-deep-dive {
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

	@media (max-width: 560px) {
		.item {
			padding-left: 2.25rem;
		}

		.item-rank {
			width: 1.75rem;
		}

		.status-banner,
		.item-desc,
		.item-notes,
		.item-deep-dive-row {
			margin-left: 0;
		}

		.hero {
			letter-spacing: -0.015em;
		}
	}
</style>
