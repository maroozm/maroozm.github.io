<script lang="ts">
	import SocialLinks from '#lib/components/SocialLinks.svelte';
	import {
		awardEntries,
		conferenceEntries,
		educationEntries,
		eventsOrganized,
		experienceEntries,
		schoolsParticipated
	} from '#lib/background/data.ts';
	import { localizePath } from '#lib/i18n/index.ts';
</script>

<svelte:head>
	<title>Background · Salman K Malik</title>
	<meta
		name="description"
		content="Academic background of Salman Khurshid Malik: education, experience, conferences, schools, events, and fellowships."
	/>
</svelte:head>

<main class="z-10 px-3 text-center">
	<article class="content-sheet prose mb-8 pb-16 text-left">
		<a href={localizePath('/')} class="back-link mb-6">← Back</a>

		<p class="bg-eyebrow">
			<span>Salman Khurshid Malik</span>
			<span aria-hidden="true">·</span>
			<span>University of Jammu &amp; ALICE Collaboration, CERN</span>
		</p>

		<h1 class="mb-4">Background</h1>

		<p class="bg-jump">
			<span class="bg-jump-label">Sections:</span>
			<a href="#education">Education</a><span aria-hidden="true">·</span>
			<a href="#conferences">Conferences</a><span aria-hidden="true">·</span>
			<a href="#schools-events">Schools &amp; Events</a><span aria-hidden="true">·</span>
			<a href="#awards">Awards &amp; Fellowships</a>
		</p>

		<section id="experience" class="record-section">
			<h2>Experience</h2>
			<ol class="record-list">
				{#each experienceEntries as entry (entry.period + entry.title)}
					<li class="record-row">
						<span class="record-date">{entry.period}</span>
						<div class="record-body">
							<p class="record-title">{entry.title}</p>
							<p class="record-place">{entry.place}</p>
							{#if entry.detail}
								<p class="record-detail">{entry.detail}</p>
							{/if}
						</div>
					</li>
				{/each}
			</ol>
		</section>

		<section id="education" class="record-section">
			<h2>Education</h2>
			<ol class="record-list">
				{#each educationEntries as entry (entry.period + entry.title)}
					<li class="record-row">
						<span class="record-date">{entry.period}</span>
						<div class="record-body">
							<p class="record-title">{entry.title}</p>
							<p class="record-place">{entry.place}</p>
							{#if entry.detail}
								<p class="record-detail">
									{entry.detail}
									{#if entry.linkHref && entry.linkLabel}
										{' '}
										<a href={entry.linkHref} target="_blank" rel="noopener noreferrer external">
											{entry.linkLabel}
										</a>
									{/if}
								</p>
							{/if}
						</div>
					</li>
				{/each}
			</ol>
		</section>

		<section id="conferences" class="record-section">
			<h2>Conferences</h2>
			<ol class="record-list">
				{#each conferenceEntries as entry (entry.year + entry.event)}
					<li class="record-row">
						<span class="record-date">{entry.year}</span>
						<div class="record-body">
							<p class="record-title">{entry.event}</p>
							<p class="record-place">
								{entry.location} <span aria-hidden="true">·</span>
								<span class="record-format">{entry.format}</span>
							</p>
							{#if entry.title}
								<p class="record-detail">{entry.title}</p>
							{/if}
						</div>
					</li>
				{/each}
			</ol>
		</section>

		<section id="schools-events" class="record-section">
			<h2>Schools &amp; Events</h2>

			<h3>Participated in</h3>
			<ul class="compact-list">
				{#each schoolsParticipated as school (school)}
					<li>{school}</li>
				{/each}
			</ul>

			<h3>Helped organize</h3>
			<ol class="record-list">
				{#each eventsOrganized as item (item.year + item.title)}
					<li class="record-row">
						<span class="record-date">{item.year}</span>
						<div class="record-body">
							<p class="record-title">{item.title}</p>
							<p class="record-detail">{item.detail}</p>
						</div>
					</li>
				{/each}
			</ol>
		</section>

		<section id="awards" class="record-section">
			<h2>Awards &amp; Fellowships</h2>
			<ol class="record-list">
				{#each awardEntries as entry (entry.period + entry.title)}
					<li class="record-row">
						<span class="record-date">{entry.period}</span>
						<div class="record-body">
							<p class="record-title">{entry.title}</p>
							<p class="record-place">{entry.place}</p>
							{#if entry.detail}
								<p class="record-detail">{entry.detail}</p>
							{/if}
						</div>
					</li>
				{/each}
			</ol>
		</section>

		<div class="bg-footer-links">
			<a href={localizePath('/')} class="back-link">← Back to home</a>
			<span class="bg-footer-related">
				<a href={localizePath('/phd')}>PhD Work →</a>
				<span aria-hidden="true">·</span>
				<a href={localizePath('/papers')}>Research Papers →</a>
				<span aria-hidden="true">·</span>
				<a href={localizePath('/trd')}>TRD Service Work →</a>
			</span>
		</div>
	</article>
	<SocialLinks />
</main>

<style>
	.bg-eyebrow {
		margin: 0 0 0.85rem;
		font-family: var(--font-family-geist-mono);
		font-size: 0.75rem;
		color: var(--color-text-subtle);
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem 0.45rem;
		align-items: baseline;
	}

	.bg-jump {
		margin: 0 0 2rem;
		padding-bottom: 1.25rem;
		border-bottom: 1px solid var(--color-border);
		font-family: var(--font-family-geist-mono);
		font-size: 0.76rem;
		color: var(--color-text-subtle);
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem 0.45rem;
		align-items: baseline;
	}

	.bg-jump-label {
		color: var(--color-text-subtle);
	}

	.record-section {
		padding-block: 0.5rem 1.25rem;
		border-bottom: 1px solid var(--color-border);
	}

	.record-section:last-of-type {
		border-bottom: none;
		padding-bottom: 0;
	}

	.record-section h2 {
		margin-top: 1rem;
		margin-bottom: 1rem;
	}

	.record-section h3 {
		margin-top: 1.25rem;
		margin-bottom: 0.65rem;
		font-family: var(--font-family-geist-mono);
		font-size: 0.78rem;
		font-weight: 500;
		color: var(--color-text-subtle);
	}

	.record-list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.record-row {
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: 9.5rem 1fr;
		gap: 0.35rem 1.25rem;
		align-items: baseline;
	}

	.record-date {
		font-family: var(--font-family-geist-mono);
		font-size: 0.76rem;
		color: var(--color-text-subtle);
		font-variant-numeric: tabular-nums;
	}

	.record-body {
		min-width: 0;
	}

	.record-title {
		margin: 0;
		font-size: 0.96rem;
		font-weight: 500;
		color: var(--color-text);
		line-height: 1.45;
	}

	.record-place {
		margin: 0.15rem 0 0;
		font-size: 0.88rem;
		color: var(--color-text-muted);
		line-height: 1.5;
	}

	.record-format {
		font-family: var(--font-family-geist-mono);
		font-size: 0.76rem;
		color: var(--color-text-subtle);
	}

	.record-detail {
		margin: 0.25rem 0 0;
		font-size: 0.88rem;
		color: var(--color-text-subtle);
		line-height: 1.55;
	}

	.compact-list {
		margin: 0 0 1.25rem;
		padding-left: 1.2rem;
	}

	.compact-list li {
		margin-bottom: 0.35rem;
		font-size: 0.92rem;
		color: var(--color-text-muted);
	}

	.bg-footer-links {
		margin-top: 2.5rem;
		padding-top: 1.25rem;
		border-top: 1px solid var(--color-border);
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem 1rem;
	}

	.bg-footer-related {
		font-family: var(--font-family-geist-mono);
		font-size: 0.78rem;
		color: var(--color-text-subtle);
		display: inline-flex;
		flex-wrap: wrap;
		gap: 0.45rem;
		align-items: baseline;
	}

	@media (max-width: 640px) {
		.record-row {
			grid-template-columns: 1fr;
			gap: 0.2rem;
		}
	}
</style>
