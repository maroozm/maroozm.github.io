<script lang="ts">
	import SocialLinks from '#lib/components/SocialLinks.svelte';
	import { localizePath } from '#lib/i18n/index.ts';
	import {
		qcPipelineComponents,
		trdCodeLinks,
		trdFigures,
		trdReferences,
		type TrdFigure
	} from '#lib/trd/data.ts';

	let activeFigure = $state<TrdFigure | null>(null);

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && activeFigure) {
			activeFigure = null;
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<svelte:head>
	<title>TRD Service Work · Salman K Malik</title>
	<meta
		name="description"
		content="Overview of the ALICE Transition Radiation Detector (TRD), the Run 3 O2 Quality Control framework, and Tracking/PulseHeight QC monitoring tasks developed during PhD service work."
	/>
</svelte:head>

<main class="z-10 px-3 text-center">
	<article class="content-sheet prose mb-8 pb-16 text-left">
		<a href={localizePath('/')} class="back-link mb-6">← Back</a>

		<p class="trd-eyebrow">
			<span>ALICE Collaboration, CERN</span>
			<span aria-hidden="true">·</span>
			<span>PhD Service Work</span>
			<span aria-hidden="true">·</span>
			<span>LHC Run 3 (O2 Quality Control)</span>
		</p>

		<h1 class="mb-6">TRD Tracking Quality Control</h1>

		<p>
			Within the ALICE Collaboration, every doctoral candidate completes at least six months of
			service work supporting detector operations, calibration, reconstruction, or data quality
			monitoring during LHC data taking. My service work was with the Transition Radiation Detector
			(TRD) group, developing Quality Control (QC) monitoring tasks inside the ALICE O2 software
			framework for Run 3.
		</p>

		<p>
			This page summarizes how the TRD operates, how Run 3 Quality Control is structured, and what
			the two QC tasks monitor during live Pb–Pb data taking, along with links to the C++ source
			code in the ALICE O2 repository.
		</p>

		<h2>The Transition Radiation Detector</h2>

		<p>
			The ALICE TRD sits radially outside the Time Projection Chamber (TPC), covering full azimuth
			across mid-rapidity (−0.84 &lt; η &lt; 0.84). Its primary role is electron identification
			above pT &gt; 1 GeV/c for measurements of light and heavy vector mesons, the dilepton
			continuum, and open heavy-flavor decays, alongside high-pT triggering (such as J/ψ, Υ, and
			jets) and barrel track reconstruction and calibration.
		</p>

		<p>
			The detector is organized into 18 azimuthal supermodules, each holding five longitudinal
			stacks of six readout layers. Three central stacks directly in front of the PHOS calorimeter
			are left uninstrumented to reduce material budget, giving 522 active readout chambers filled
			with an 85% Xe / 15% CO2 gas mixture.
		</p>

		<figure class="trd-figure trd-figure-compact">
			<button
				type="button"
				class="figure-trigger"
				onclick={() => (activeFigure = trdFigures.crossSection)}
				aria-label={`Expand figure: ${trdFigures.crossSection.caption}`}
			>
				<span class="figure-plate">
					<img src={trdFigures.crossSection.src} alt={trdFigures.crossSection.alt} loading="lazy" />
				</span>
			</button>
			<figcaption class="figure-caption">
				<span class="figure-code">{trdFigures.crossSection.code}</span>
				<span aria-hidden="true">·</span>
				{trdFigures.crossSection.caption}
			</figcaption>
		</figure>

		<p>
			Electron–pion separation relies on two processes inside each chamber: standard ionization
			energy loss (Bethe–Bloch) in the Xe/CO2 drift volume, and X-ray transition radiation (TR)
			emitted when ultra-relativistic electrons (Lorentz factor γ &gt; 1000) cross the many
			dielectric boundaries of the fiber/foam radiator. Because TR X-rays have an absorption length
			under a centimeter in xenon, they deposit extra charge right at the entrance of the 3.0 cm
			drift region. That charge drifts longest before reaching the 0.7 cm amplification wires,
			creating a characteristic late-time peak in the average pulse-height profile that pions in the
			same momentum range do not produce.
		</p>

		<div class="trd-figure-pair">
			{#each trdFigures.principlePair as figure (figure.src)}
				<figure class="trd-figure">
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
						<span class="figure-code">{figure.code}</span>
						<span aria-hidden="true">·</span>
						{figure.caption}
					</figcaption>
				</figure>
			{/each}
		</div>

		<h2>Quality Control in ALICE O2 (Run 3)</h2>

		<p>
			Beginning in 2022 for LHC Run 3, ALICE replaced the separate Run 1–2 Data Quality Monitoring
			(DQM) and offline Quality Assurance (QA) workflows with a unified, parallel Quality Control
			(QC) framework built into O2. The system operates alongside synchronous data taking and
			on-the-fly compression across a raw input stream of roughly 3.5 TB/s:
		</p>

		<ul>
			{#each qcPipelineComponents as item (item.name)}
				<li><strong>{item.name}:</strong> {item.detail}</li>
			{/each}
		</ul>

		<p>
			A practical constraint in Run 3 is that the TRD runs in triggered mode rather than continuous
			mode due to readout bandwidth limits. Instead of shipping raw clusters to build offline
			tracklets as in Runs 1 and 2, the detector reads out online tracklets computed directly inside
			the Front-End Electronics (FEE). Monitoring how reliably these FEE tracklets match to global
			ITS–TPC tracks, and checking the resulting chamber pulse heights, is therefore essential
			during data taking.
		</p>

		<h2>TRD Tracking QC (<code>TrackingTask</code>)</h2>

		<p>
			The <code>TrackingTask</code> QC module subscribes to reconstructed global tracks
			(configurable across <code>ITS-TPC</code>, <code>TPC-TRD</code>, and <code>ITS-TPC-TRD</code>
			sources, with optional minimum pT selection and detailed <code>o2::trd::TrackQC</code> diagnostics)
			and publishes monitoring histograms to the QC repository for live display in AliQCG. The example
			distributions below come from Run 3 Pb–Pb collisions at √sNN = 5.36 TeV (period LHC24ar, Run 559903).
		</p>

		<ul>
			<li>
				<strong>Matching multiplicity and layer coverage:</strong> tracks the number of matched TRD tracks
				and the distribution of attached tracklets per track (3 to 6 layers) to catch sudden drops in
				matching efficiency.
			</li>
			<li>
				<strong>Track kinematics:</strong> monitors pT, η, φ, and χ² distributions of matched ITS–TPC–TRD
				tracks for consistency across runs.
			</li>
			<li>
				<strong>Chamber-wise acceptance maps:</strong> fills (η, φ) maps for all matched tracks, layer-by-layer
				charge-separated views (positive and negative tracks across all 6 layers), and average tracklet
				counts per chamber so masked chambers, missing stacks, or sector faults show up immediately.
			</li>
		</ul>

		<div class="trd-figure-pair">
			{#each trdFigures.trackingCountPair as figure (figure.src)}
				<figure class="trd-figure">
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
						<span class="figure-code">{figure.code}</span>
						<span aria-hidden="true">·</span>
						{figure.caption}
					</figcaption>
				</figure>
			{/each}
		</div>

		<div class="trd-figure-pair">
			{#each trdFigures.trackingKinematicsPair as figure (figure.src)}
				<figure class="trd-figure">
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
						<span class="figure-code">{figure.code}</span>
						<span aria-hidden="true">·</span>
						{figure.caption}
					</figcaption>
				</figure>
			{/each}
		</div>

		<h2>Matched-Track Pulse Height QC (<code>PulseHeightTrackMatch</code>)</h2>

		<p>
			Alongside track kinematics, <code>PulseHeightTrackMatch</code> (co-authored with Vikash
			Sumberia) monitors the TRD drift-time signal specifically for ITS–TPC matched tracks. It
			publishes two <code>TProfile</code> objects across 30 drift timebins: an inclusive average pulse-height
			curve with configurable markers for the amplification peak (default timebins 1–5) and drift region
			(timebins 7–20), and a 2D chamber-by-chamber map across all 540 chamber indices. Watching both together
			separates global timing or gas-gain shifts from isolated chamber failures.
		</p>

		<div class="trd-figure-pair">
			{#each trdFigures.pulseHeightPair as figure (figure.src)}
				<figure class="trd-figure">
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
						<span class="figure-code">{figure.code}</span>
						<span aria-hidden="true">·</span>
						{figure.caption}
					</figcaption>
				</figure>
			{/each}
		</div>

		<h2>Source code &amp; tools</h2>

		<p>
			Both QC tasks are part of the open-source ALICE O2 QualityControl repository under
			<code>Modules/TRD</code>:
		</p>

		<ul class="code-link-list">
			{#each trdCodeLinks as link (link.href)}
				<li>
					<a href={link.href} target="_blank" rel="noopener noreferrer external">
						{link.label}
					</a>
					<code class="code-path">{link.path}</code>
					<span class="code-detail">{link.detail}</span>
				</li>
			{/each}
		</ul>

		<h2>References</h2>

		<ol class="ref-list">
			{#each trdReferences as ref (ref.href)}
				<li>
					{ref.authors},
					<a href={ref.href} target="_blank" rel="noopener noreferrer external">{ref.title}</a>,
					{ref.venue}.
				</li>
			{/each}
		</ol>

		<div class="trd-footer-links">
			<a href={localizePath('/')} class="back-link">← Back to home</a>
			<span class="trd-footer-related">
				<a href={localizePath('/phd')}>PhD Work →</a>
				<span aria-hidden="true">·</span>
				<a href={localizePath('/papers')}>Research Papers →</a>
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
				<span class="lightbox-code">{activeFigure.code}</span>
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
	.trd-eyebrow {
		margin: 0 0 0.85rem;
		font-family: var(--font-family-geist-mono);
		font-size: 0.75rem;
		color: var(--color-text-subtle);
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem 0.45rem;
		align-items: baseline;
	}

	.trd-figure {
		margin: 1.5rem 0;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.trd-figure-compact {
		max-width: 28rem;
	}

	.trd-figure-pair {
		margin: 1.5rem 0 2rem;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.25rem;
	}

	.trd-figure-pair .trd-figure {
		margin: 0;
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

	.code-link-list {
		list-style: none;
		padding-left: 0;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.code-link-list li {
		margin: 0;
		padding-left: 0;
	}

	.code-path {
		margin-left: 0.45rem;
		font-size: 0.78rem;
	}

	.code-detail {
		display: block;
		margin-top: 0.2rem;
		font-size: 0.88rem;
		color: var(--color-text-subtle);
		line-height: 1.55;
	}

	.ref-list {
		font-size: 0.88rem;
		color: var(--color-text-subtle);
	}

	.ref-list li {
		margin-bottom: 0.45rem;
	}

	.trd-footer-links {
		margin-top: 2.5rem;
		padding-top: 1.25rem;
		border-top: 1px solid var(--color-border);
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem 1rem;
	}

	.trd-footer-related {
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
		.trd-figure-pair {
			grid-template-columns: 1fr;
		}
	}
</style>
