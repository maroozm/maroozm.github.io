<script lang="ts">
	import CommitActivityChart from '#lib/components/CommitActivityChart.svelte';
	import SocialLinks from '#lib/components/SocialLinks.svelte';
	import rawCommits from '#lib/activity/commits.json';
	import type { CommitActivityData } from '#lib/activity/types.ts';
	import { localizePath } from '#lib/i18n/index.ts';

	const activity = rawCommits as CommitActivityData;
</script>

<svelte:head>
	<title>Commit Activity · Salman K Malik</title>
	<meta
		name="description"
		content="Rolling 6-month GitHub commit activity for Salman K Malik across public and private repositories, automatically ranking the top 5 active repositories every 12 hours."
	/>
</svelte:head>

<main class="activity-page">
	<header class="activity-head">
		<p class="meta">
			<a class="back-link" href={localizePath('/')}>Salman K Malik</a>
			<span aria-hidden="true">·</span>
			<span>GitHub Activity</span>
			<span aria-hidden="true">·</span>
			<span>Rolling 6 Months</span>
		</p>

		<h1 class="hero">
			Commit Activity
			<span class="hero-sub">
				Aggregate commits and top 5 active repositories · Updated every 12 hours
			</span>
		</h1>

		<p class="intro">
			A live rolling 6-month view of commit activity across public and private repositories on
			<a
				class="brand-link"
				href={`https://github.com/${activity.username}`}
				target="_blank"
				rel="noopener noreferrer external"
			>
				github.com/{activity.username}
			</a>. The main curve tracks aggregate commits, while the five repository curves automatically
			follow whichever five repositories have the highest commit volume in the window.
		</p>
	</header>

	<CommitActivityChart data={activity} />

	<div class="activity-foot">
		<SocialLinks />
	</div>
</main>

<style>
	.activity-page {
		width: 100%;
		max-width: 58rem;
		margin: 0 auto;
		padding: 0 0 3rem;
		color: var(--color-text-muted);
		font-family: var(--font-family-geist);
	}

	.activity-head {
		padding-block: 1rem 2rem;
	}

	.meta {
		margin: 0 0 1.75rem;
		font-family: var(--font-family-geist-mono);
		font-size: 0.75rem;
		color: var(--color-text-subtle);
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		align-items: baseline;
	}

	.hero {
		margin: 0;
		font-size: clamp(1.6rem, 4.4vw, 2.35rem);
		font-weight: 700;
		line-height: 1.12;
		letter-spacing: -0.02em;
		color: var(--color-text);
	}

	.hero-sub {
		display: block;
		margin-top: 0.45rem;
		font-family: var(--font-family-geist-mono);
		font-size: 0.85rem;
		font-weight: 400;
		letter-spacing: 0;
		color: var(--color-text-subtle);
	}

	.intro {
		margin: 1.15rem 0 0;
		font-size: 0.95rem;
		line-height: 1.65;
		color: var(--color-text-muted);
		max-width: 68ch;
	}

	.activity-foot {
		margin-top: 3rem;
		padding-top: 1.5rem;
		border-top: 1px solid var(--color-border);
	}
</style>
