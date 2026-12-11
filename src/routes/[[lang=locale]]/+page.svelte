<script lang="ts">
	import { localizePath } from '#lib/i18n/index.ts';
	import PrimarySocialLinks from '#lib/components/PrimarySocialLinks.svelte';
	import SignatureLogo from '#lib/components/SignatureLogo.svelte';
	import SocialLinks from '#lib/components/SocialLinks.svelte';

	const researchAreas = [
		{
			title: 'Event-by-event fluctuations, intermittency, and scaling laws',
			detail:
				'Local multiplicity and spatial fluctuations, normalized factorial moments, and power-law scaling.'
		},
		{
			title: 'QCD phase transition and critical phenomena',
			detail:
				'Signatures of the quark-gluon plasma phase boundary and critical behavior in heavy-ion collisions.'
		},
		{
			title: 'Particle production, collective flow, and phenomenology',
			detail:
				'Charged and identified particle production, collective flow, hadronization, and comparison of experimental measurements with phenomenological models.'
		},
		{
			title: 'Topological data analysis and machine learning',
			detail:
				'Persistent homology and ML models for characterizing scale-invariant spatial fluctuations.'
		},
		{
			title: 'Experimental analysis and physics workflows',
			detail:
				'Reproducible software, statistical analysis pipelines, and computational tooling for high-energy physics.'
		}
	] as const;
</script>

<svelte:head>
	<title>Salman K Malik</title>
	<meta
		name="description"
		content="Experimental high-energy physicist (ALICE Collaboration, CERN) working on heavy-ion collisions, QGP fluctuations, and physics analysis workflows."
	/>
</svelte:head>

<main class="z-10 mx-auto max-w-3xl px-3 text-center">
	<div class="pb-16 text-left">
		<div class="mb-8 flex justify-start">
			<SignatureLogo class="w-24" />
		</div>
		<h1 class="headline-text mb-0 pb-0 text-4xl font-semibold tracking-tight">Salman K Malik</h1>
		<PrimarySocialLinks />

		<section class="research-section" aria-labelledby="research-heading">
			<h2 id="research-heading" class="headline-text text-lg font-medium tracking-tight">
				Research areas
			</h2>
			<p class="research-summary">
				Experimental high-energy physics (ALICE Collaboration, CERN), focusing on ultrarelativistic
				heavy-ion collisions and quark-gluon plasma observables.
			</p>
			<ul class="research-list">
				{#each researchAreas as area, index (area.title)}
					<li class="research-item">
						<span class="research-index" aria-hidden="true">0{index + 1}</span>
						<div class="research-body">
							<p class="research-title">{area.title}</p>
							<p class="research-detail">{area.detail}</p>
						</div>
					</li>
				{/each}
			</ul>
		</section>

		<div class="home-link-list space-y-1">
			<a href={localizePath('/phd')} class="resource-card">
				<span class="resource-title font-medium">My PhD Work</span>
				<span class="resource-subtitle mt-1 block text-sm">
					Event-by-event intermittency and local density fluctuations in Pb–Pb collisions at 5.02
					TeV with ALICE.
				</span>
			</a>

			<a href={localizePath('/papers')} class="resource-card">
				<span class="resource-title font-medium">Research Papers</span>
				<span class="resource-subtitle mt-1 block text-sm">
					Journal articles, conference proceedings, and preprints with highlights and main plots.
				</span>
			</a>

			<a href={localizePath('/trd')} class="resource-card">
				<span class="resource-title font-medium">TRD Service Work</span>
				<span class="resource-subtitle mt-1 block text-sm">
					ALICE Transition Radiation Detector tracking and pulse-height Quality Control in O2 for
					LHC Run 3.
				</span>
			</a>

			<a href={localizePath('/background')} class="resource-card">
				<span class="resource-title font-medium">Background</span>
				<span class="resource-subtitle mt-1 block text-sm">
					Education, conferences, schools, events, and fellowships.
				</span>
			</a>

			<a href={localizePath('/setup')} class="resource-card">
				<span class="resource-title font-medium">My Setup</span>
				<span class="resource-subtitle mt-1 block text-sm">
					Superlogical Rex terminal config, GitHub Dark theme, Ardia browser, and daily AI tools.
				</span>
			</a>

			<a href={localizePath('/activity')} class="resource-card">
				<span class="resource-title font-medium">Commit Activity</span>
				<span class="resource-subtitle mt-1 block text-sm">
					Rolling 6-month GitHub commit graph across aggregate and top 5 active repositories.
				</span>
			</a>
		</div>
	</div>
	<SocialLinks />
</main>

<style lang="postcss">
	@reference 'tailwindcss';

	.research-section {
		@apply mb-8 py-6;
		border-top: 1px solid var(--color-border);
		border-bottom: 1px solid var(--color-border);
	}

	.research-summary {
		@apply mt-2 max-w-[65ch] text-sm leading-relaxed;
		color: var(--color-text-muted);
	}

	.research-list {
		@apply m-0 mt-5 list-none space-y-3.5 p-0;
	}

	.research-item {
		@apply flex items-baseline gap-3.5;
	}

	.research-index {
		@apply shrink-0 font-mono text-xs tabular-nums;
		color: var(--color-text-subtle);
	}

	.research-body {
		@apply min-w-0 max-w-[65ch];
	}

	.research-title {
		@apply text-sm font-medium leading-snug;
		color: var(--color-text);
	}

	.research-detail {
		@apply mt-0.5 text-sm leading-relaxed;
		color: var(--color-text-subtle);
	}
</style>
