<script lang="ts">
	import SocialLinks from '#lib/components/SocialLinks.svelte';
	import { localizePath } from '#lib/i18n/index.ts';
	import type { PaperFigure } from '#lib/papers/data.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	let activeFigure = $state<PaperFigure | null>(null);

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && activeFigure) {
			activeFigure = null;
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<svelte:head>
	<title>{data.paper.shortTitle} · Salman K Malik</title>
	<meta name="description" content={data.paper.seoDescription} />
</svelte:head>

<main class="z-10 px-3 text-center">
	<article class="content-sheet prose mb-8 pb-16 text-left">
		<a href={localizePath('/papers')} class="back-link mb-6">← Research Papers</a>

		<p class="paper-eyebrow">
			<span>{data.paper.venueLine}</span>
			{#if data.paper.arxivId && data.paper.arxivUrl && !data.paper.venueLine.startsWith('arXiv:')}
				<span aria-hidden="true">·</span>
				<a href={data.paper.arxivUrl} target="_blank" rel="noopener noreferrer external">
					{data.paper.arxivId}
				</a>
			{/if}
			{#if data.paper.doi && data.paper.doiUrl}
				<span aria-hidden="true">·</span>
				<a href={data.paper.doiUrl} target="_blank" rel="noopener noreferrer external">
					doi:{data.paper.doi}
				</a>
			{/if}
			{#if data.paper.underReview}
				<span aria-hidden="true">·</span>
				<span class="paper-eyebrow-flag">Under review</span>
			{/if}
		</p>

		<h1 class="mb-3">{data.paper.title}</h1>

		<p class="paper-authors">{data.paper.authorsLine}</p>

		{#if data.paper.underReview && data.paper.underReviewNotice}
			<div class="paper-notice" role="note">
				<p>{data.paper.underReviewNotice}</p>
			</div>
		{/if}

		<p>{data.paper.overview}</p>

		<ul>
			{#each data.paper.setup as item (item)}
				<li>{item}</li>
			{/each}
		</ul>

		{#each data.paper.sections as section (section.heading)}
			<h2>{section.heading}</h2>
			<p>{section.summary}</p>
			<ul>
				{#each section.bullets as bullet (bullet)}
					<li>{bullet}</li>
				{/each}
			</ul>

			{#if section.figures?.length}
				{#if section.figureLayout === 'pair-first-two' && section.figures.length >= 2}
					<div class="paper-figure-pair">
						{#each section.figures.slice(0, 2) as figure (figure.src)}
							<figure class="paper-figure">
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

					{#each section.figures.slice(2) as figure (figure.src)}
						<figure
							class="paper-figure"
							class:paper-figure-wide={figure.size === 'wide'}
							class:paper-figure-compact={figure.size === 'compact'}
						>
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
				{:else}
					<div class="paper-figure-stack">
						{#each section.figures as figure (figure.src)}
							<figure
								class="paper-figure"
								class:paper-figure-wide={figure.size === 'wide'}
								class:paper-figure-compact={figure.size === 'compact'}
							>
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
			{/if}
		{/each}

		<h2>Main conclusions</h2>
		<ul>
			{#each data.paper.conclusions as point (point)}
				<li>{point}</li>
			{/each}
		</ul>

		<div class="paper-footer-links">
			<a href={localizePath('/papers')} class="back-link">← Back to all papers</a>
			<span class="paper-footer-external">
				{#if data.paper.doiUrl}
					<a href={data.paper.doiUrl} target="_blank" rel="noopener noreferrer external">
						Publisher DOI ↗
					</a>
				{/if}
				{#if data.paper.doiUrl && data.paper.arxivUrl}
					<span aria-hidden="true">·</span>
				{/if}
				{#if data.paper.arxivUrl}
					<a href={data.paper.arxivUrl} target="_blank" rel="noopener noreferrer external">
						arXiv Preprint ↗
					</a>
				{/if}
			</span>
		</div>
	</article>
	<SocialLinks />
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
	.paper-eyebrow {
		margin: 0 0 0.9rem;
		font-family: var(--font-family-geist-mono);
		font-size: 0.75rem;
		color: var(--color-text-subtle);
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem 0.45rem;
		align-items: baseline;
	}

	.paper-eyebrow-flag {
		color: var(--color-text);
		font-weight: 500;
	}

	.paper-authors {
		margin: 0 0 1.5rem;
		font-family: var(--font-family-geist-mono);
		font-size: 0.8rem;
		color: var(--color-text-subtle);
	}

	.paper-notice {
		margin: 0 0 1.75rem;
		padding: 0.75rem 1rem;
		background: var(--color-surface);
		border: 1px solid var(--color-border-strong);
		border-left: 2px solid var(--color-text);
	}

	.paper-notice p {
		margin: 0;
		font-family: var(--font-family-geist-mono);
		font-size: 0.78rem;
		line-height: 1.6;
		color: var(--color-text-muted);
	}

	.paper-figure-stack {
		margin: 1.5rem 0 2rem;
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.paper-figure-pair {
		margin: 1.5rem 0;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.25rem;
	}

	.paper-figure {
		margin: 0;
		max-width: 38rem;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.paper-figure-pair .paper-figure {
		max-width: none;
	}

	.paper-figure-wide {
		max-width: 100%;
		margin-top: 1.25rem;
	}

	.paper-figure-compact {
		max-width: 28rem;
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
		margin: 0;
	}

	.figure-caption {
		font-family: var(--font-family-geist-mono);
		font-size: 0.74rem;
		line-height: 1.55;
		color: var(--color-text-subtle);
	}

	.figure-code {
		color: var(--color-text-muted);
		font-weight: 500;
	}

	.paper-footer-links {
		margin-top: 2.5rem;
		padding-top: 1.25rem;
		border-top: 1px solid var(--color-border);
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem 1rem;
	}

	.paper-footer-external {
		font-family: var(--font-family-geist-mono);
		font-size: 0.78rem;
		color: var(--color-text-subtle);
		display: inline-flex;
		flex-wrap: wrap;
		gap: 0.45rem;
		align-items: baseline;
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
		text-align: left;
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

	@media (max-width: 680px) {
		.paper-figure-pair {
			grid-template-columns: 1fr;
		}
	}
</style>
