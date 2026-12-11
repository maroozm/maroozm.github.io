export type PhdFigure = {
	src: string;
	alt: string;
	caption: string;
	code?: string;
};

export type MotivationPoint = {
	id: string;
	lead: string;
	text: string;
};

export type MotivationReference = {
	id: string;
	authors: string;
	title: string;
	venue: string;
	href: string;
};

export type ResultEntry = {
	id: string;
	title: string;
	tags: string[];
	highlight?: boolean;
	highlightLabel?: string;
	summary: string;
	bullets: string[];
	figures: PhdFigure[];
};

export const phdMeta = {
	title: 'Event-by-Event Local Fluctuations in Multiparticle Production',
	subtitle: 'Pb–Pb collisions at √sNN = 5.02 TeV · ALICE Collaboration, CERN',
	dateIso: '2024-12',
	dateLabel: 'December 2024',
	institution: 'Department of Physics, University of Jammu',
	supervisor: 'Prof. Ramni Gupta',
	inspireUrl: 'https://inspirehep.net/authors/1928890',
	note: 'Note. This page is a condensed walkthrough of the main physics results from my PhD thesis with the ALICE Collaboration at CERN. Rather than reproducing every derivation, quality-assurance check, and systematic cut table, it focuses on the core intermittency scaling observables, official ALICE Preliminary measurements, and model comparisons.'
} as const;

export const motivationTldr =
	'Probing scale-invariant multiplicity fluctuations and remnants of QCD critical behavior in Pb–Pb collisions at the LHC.';

export const motivationPoints: MotivationPoint[] = [
	{
		id: 'qcd-phase-diagram',
		lead: 'Mapping the QCD phase diagram:',
		text: 'Lattice QCD predicts a smooth crossover from hadronic matter to Quark-Gluon Plasma (QGP) at high temperature and low baryon chemical potential, and a first-order phase transition ending at a critical point (CP) at higher baryon density.'
	},
	{
		id: 'critical-fluctuations',
		lead: 'Critical fluctuations and self-similarity:',
		text: 'Near a second-order phase transition or critical point, long-range correlations generate large, scale-invariant density fluctuations in multiparticle production across all spatial scales.'
	},
	{
		id: 'nfm-intermittency',
		lead: 'Intermittency with normalized factorial moments:',
		text: 'Partitioning two-dimensional pseudorapidity-azimuthal (η, φ) phase space into M × M bins and measuring normalized factorial moments Fq(M) suppresses trivial Poissonian statistical noise to isolate genuine dynamical fluctuations.'
	},
	{
		id: 'universal-scaling',
		lead: 'Universal scaling exponents:',
		text: 'Power-law growth with bin resolution (M-scaling) signals intermittency, while F-scaling (Fq vs. F2) extracts a dimensionless exponent ν that tests Ginzburg-Landau theory (ν = 1.304), the 2D Ising model (ν = 1.0), and the SCR critical model (ν = 1.41).'
	},
	{
		id: 'alice-run2-data',
		lead: 'High-statistics LHC Run II dataset:',
		text: 'ALICE Run II Pb–Pb collisions at √sNN = 5.02 TeV (LHC15o and LHC18q,r; ~338 million events) provide the high particle density and statistical precision needed to probe moments q = 2 to 5 across fine pT bins and centralities.'
	},
	{
		id: 'generator-tests',
		lead: 'Benchmarking heavy-ion models:',
		text: 'Comparing ALICE measurements of M-scaling, F-scaling, ν, and generalized fractal dimensions Dq directly against HIJING, EPOS-LHC, and PYTHIA8/Angantyr tests whether current event generators capture self-similar multiparticle dynamics.'
	}
];

export const motivationReferences: MotivationReference[] = [
	{
		id: 'hwa-2012',
		authors: 'R. C. Hwa and C. B. Yang',
		title: 'Local Multiplicity Fluctuations as a Signature of Critical Hadronization at LHC',
		venue: 'Phys. Rev. C 85, 044914 (2012)',
		href: 'https://doi.org/10.1103/PhysRevC.85.044914'
	},
	{
		id: 'hwa-2015',
		authors: 'R. C. Hwa',
		title: 'Recognizing Critical Behavior amidst Minijets at the Large Hadron Collider',
		venue: 'Adv. High Energy Phys. 2015, 526908 (2015)',
		href: 'https://doi.org/10.1155/2015/526908'
	},
	{
		id: 'hwa-pan-1992',
		authors: 'R. C. Hwa and J. Pan',
		title: 'Intermittency in the Ginzburg-Landau theory',
		venue: 'Phys. Lett. B 297, 35 (1992)',
		href: 'https://doi.org/10.1016/0370-2693(92)91065-H'
	},
	{
		id: 'bialas-peschanski-1988',
		authors: 'A. Bialas and R. B. Peschanski',
		title: 'Intermittency in Multiparticle Production at High-Energy',
		venue: 'Nucl. Phys. B 308, 857 (1988)',
		href: 'https://doi.org/10.1016/0550-3213(88)90131-9'
	}
];

export const resultsTldr =
	'Power-law M-scaling, robust F-scaling (ν = 1.44 ± 0.02), and weak multifractality in ALICE data, not reproduced by HIJING, EPOS-LHC, or PYTHIA8/Angantyr.';

export const resultEntries: ResultEntry[] = [
	{
		id: 'm-scaling-alice',
		title: 'M-scaling (ALICE Preliminary)',
		tags: ['ALICE Preliminary', 'ALI-PREL-549715', '0–5% Pb–Pb'],
		highlight: true,
		highlightLabel: '→ ALICE Preliminary',
		summary:
			'Normalized factorial moments Fq(M) measured in 2D (η, φ) phase space for charged particles in 0–5% most central Pb–Pb collisions at √sNN = 5.02 TeV (|η| ≤ 0.8, 0.4 ≤ pT ≤ 1.0 GeV/c).',
		bullets: [
			'Clear power-law growth of ln Fq(M) with ln M² across all orders q = 2, 3, 4, 5 confirms non-Poissonian, scale-invariant dynamical fluctuations.',
			'Multiple linear regimes appear with a smooth linear rise at high bin resolution (up to M = 62) and no saturation or oscillations.',
			'Intermittency indices φq rise monotonically with moment order q: from φ2 = 0.03 to φ5 = 0.23 in 0.4–1.0 GeV/c, and from φ2 = 0.07 to φ5 = 0.44 in 0.4–0.6 GeV/c.'
		],
		figures: [
			{
				src: '/phd/m-scaling-alice-prelim.webp',
				alt: 'ALICE Preliminary M-scaling plot showing ln Fq(M) versus ln M squared for q = 2, 3, 4, 5 in 0 to 5 percent central Pb-Pb collisions at 5.02 TeV',
				caption:
					'ln Fq(M) vs. ln M² for q = 2, 3, 4, 5 in 0–5% central Pb–Pb collisions at √sNN = 5.02 TeV (0.4 ≤ pT ≤ 1.0 GeV/c).',
				code: 'ALI-PREL-549715'
			}
		]
	},
	{
		id: 'm-scaling-data-vs-mc',
		title: 'Data vs. Monte Carlo M-scaling (ALICE Preliminary)',
		tags: ['ALICE Preliminary', 'ALI-PREL-559667', 'HIJING', 'EPOS-LHC'],
		highlight: true,
		highlightLabel: '→ ALICE Preliminary',
		summary:
			'Direct comparison of ALICE experimental M-scaling against full ALICE productions of HIJING and EPOS-LHC in 0–5% central Pb–Pb collisions at √sNN = 5.02 TeV.',
		bullets: [
			'Neither HIJING (hard scattering and string fragmentation) nor EPOS-LHC (core-corona hydrodynamics) reproduces the steep high-M rise seen in ALICE data.',
			'Both generators flatten out at fine phase-space binning across q = 2, 3, 4, 5, showing qualitative and quantitative disagreement with experiment.',
			'Indicates that self-similar spatial correlation dynamics present in LHC heavy-ion data are missing from standard event generators.'
		],
		figures: [
			{
				src: '/phd/m-scaling-data-vs-mc.webp',
				alt: 'Four-panel comparison of ln Fq(M) versus ln M squared for ALICE data, EPOS-LHC, and HIJING for q = 2, 3, 4, 5',
				caption:
					'Comparison of ln Fq(M) vs. ln M² between ALICE data, EPOS-LHC, and HIJING for q = 2, 3, 4, 5 in 0–5% central Pb–Pb collisions.',
				code: 'ALI-PREL-559667'
			}
		]
	},
	{
		id: 'f-scaling-nu',
		title: 'F-scaling and scaling exponent ν (ALICE Preliminary)',
		tags: ['ALICE Preliminary', 'ALI-PREL-549719', 'ALI-PREL-549727', 'ν = 1.44 ± 0.02'],
		highlight: true,
		highlightLabel: '→ ALICE Preliminary',
		summary:
			'Higher-order moments Fq (q = 3, 4, 5) plotted against F2(M) in the high-M region where HIJING MC closure exceeds 99%, yielding slopes βq and the universal scaling exponent ν.',
		bullets: [
			'Strong linear F-scaling (ln Fq vs. ln F2) is observed for q = 3, 4, 5 in central Pb–Pb collisions, isolating βq independent of specific critical parameters.',
			'Power-law fitting of ln βq vs. ln(q − 1) yields ν = 1.44 ± 0.02 in 0.4 ≤ pT ≤ 1.0 GeV/c for 0–5% central events.',
			'The measured ν closely matches the Successive Contraction and Randomization (SCR) critical-fluctuation model (ν = 1.41), lies near Ginzburg-Landau theory (ν = 1.304), and sits well below non-critical MC models (ν > 1.6).'
		],
		figures: [
			{
				src: '/phd/f-scaling-alice-prelim.webp',
				alt: 'ALICE Preliminary F-scaling plot of ln Fq(M) versus ln F2(M) with linear fits for q = 3, 4, 5',
				caption:
					'F-scaling (ln Fq vs. ln F2) with straight-line fits in the high-M closure window to extract βq for q = 3, 4, 5.',
				code: 'ALI-PREL-549719'
			},
			{
				src: '/phd/scaling-exponent-fit.webp',
				alt: 'ALICE Preliminary power-law fit of ln beta_q versus ln(q-1) extracting scaling exponent nu = 1.44 plus or minus 0.02',
				caption:
					'Extraction of the scaling exponent ν = 1.44 ± 0.02 from the linear fit of ln βq vs. ln(q − 1) in 0–5% central Pb–Pb collisions.',
				code: 'ALI-PREL-549727'
			}
		]
	},
	{
		id: 'pt-dependence',
		title: 'Transverse momentum (pT) dependence of ν (ALICE Preliminary)',
		tags: ['ALICE Preliminary', 'ALI-PREL-549735', 'ALI-PREL-549731', '2.76 vs. 5.02 TeV'],
		highlight: true,
		highlightLabel: '→ ALICE Preliminary',
		summary:
			'Systematic scan of scaling behavior across three wide/overlapping (0.4–1.0, 0.4–1.5, 0.4–2.0 GeV/c) and three narrow/non-overlapping (0.4–0.6, 0.6–0.8, 0.9–1.1 GeV/c) soft-pT intervals.',
		bullets: [
			'Power-law M-scaling persists in every soft-pT bin; wider bins lower the absolute Fq magnitude due to higher mean bin multiplicity without altering the scaling pattern.',
			'Within statistical and systematic uncertainties, ν remains stable around ~1.4 across both narrow and wide intervals, showing independence from pT and bin width.',
			'Results at √sNN = 5.02 TeV agree with ALICE Run I measurements at 2.76 TeV and align closely with SCR critical predictions at both LHC energies.'
		],
		figures: [
			{
				src: '/phd/nu-vs-pt-wide.webp',
				alt: 'ALICE Preliminary scaling exponent nu versus transverse momentum in wide overlapping pT bins comparing 2.76 TeV and 5.02 TeV',
				caption:
					'Scaling exponent ν across wide/overlapping pT bins compared with Pb–Pb 2.76 TeV, Ginzburg-Landau theory, and the SCR critical model.',
				code: 'ALI-PREL-549735'
			},
			{
				src: '/phd/nu-vs-pt-narrow.webp',
				alt: 'ALICE Preliminary scaling exponent nu versus transverse momentum in narrow non-overlapping pT bins comparing 2.76 TeV and 5.02 TeV',
				caption:
					'Scaling exponent ν across narrow/non-overlapping pT bins (δpT = 0.2 GeV/c) compared with 2.76 TeV and theoretical bands.',
				code: 'ALI-PREL-549731'
			}
		]
	},
	{
		id: 'centrality-dependence',
		title: 'Centrality dependence of ν (ALICE Preliminary)',
		tags: ['ALICE Preliminary', 'ALI-PREL-559623', '0–80% V0M'],
		highlight: true,
		highlightLabel: '→ ALICE Preliminary',
		summary:
			'Evolution of M-scaling, F-scaling, and scaling exponent ν across five V0M centrality classes (0–5%, 5–10%, 10–20%, 20–40%, and 40–80%) in two soft-pT windows.',
		bullets: [
			'Both M-scaling and F-scaling persist from most-central (0–5%) out to peripheral (40–80%) collisions, with larger statistical spread at high M in peripheral bins due to reduced multiplicity.',
			'Within combined statistical and systematic uncertainties, ν shows very weak or no dependence on collision centrality.',
			'Both 0.4–1.0 GeV/c and 0.4–0.6 GeV/c intervals remain consistent with the SCR critical line and Ginzburg-Landau band across the full centrality span.'
		],
		figures: [
			{
				src: '/phd/nu-vs-centrality.webp',
				alt: 'ALICE Preliminary scaling exponent nu as a function of V0M centrality from 0 to 80 percent for two pT intervals',
				caption:
					'Dependence of scaling exponent ν on V0M centrality (0–80%) in 0.4–1.0 GeV/c and 0.4–0.6 GeV/c compared with GL theory and SCR.',
				code: 'ALI-PREL-559623'
			}
		]
	},
	{
		id: 'fractal-dimension',
		title: 'Generalized fractal dimension Dq',
		tags: ['Thesis', 'Multifractality', 'Data vs. MC'],
		summary:
			'Generalized Rényi / fractal dimensions Dq derived from the intermittency indices φq across moment orders q = 2, 3, 4, 5, compared against HIJING, EPOS-LHC, and across pT bins.',
		bullets: [
			'In ALICE data, Dq decreases smoothly as moment order q increases, pointing to a weak multifractal structure in soft charged-particle production.',
			'Both HIJING and EPOS-LHC stay flat near Dq ≈ 2 independent of q, reflecting a monofractal baseline without multi-scale dynamical clustering.',
			'The decreasing multifractal trend in Dq holds consistently across all six narrow and wide soft-pT intervals.'
		],
		figures: [
			{
				src: '/phd/fractal-data-vs-mc.webp',
				alt: 'Generalized fractal dimension Dq versus moment order q comparing ALICE Pb-Pb 5.02 TeV data with HIJING and EPOS-LHC',
				caption:
					'Dq vs. q in 0.4 ≤ pT ≤ 1.0 GeV/c (0–5% centrality): ALICE data decreases with q while HIJING and EPOS-LHC stay flat at Dq ≈ 2.'
			},
			{
				src: '/phd/fractal-pt-comparison.webp',
				alt: 'Generalized fractal dimension Dq versus moment order q across six narrow and wide pT intervals in ALICE Pb-Pb 5.02 TeV data',
				caption:
					'Dq vs. q across all six soft-pT intervals in 0–5% central Pb–Pb collisions at √sNN = 5.02 TeV.'
			}
		]
	},
	{
		id: 'hijing-closure',
		title: 'HIJING Monte Carlo closure and shared TPC cluster cuts',
		tags: ['Validation', 'HIJING', '99–100% Closure'],
		summary:
			'Full GEANT reconstructed vs. generator-level HIJING closure tests establishing track quality cuts, suppressing split/merged close tracks, and fixing the valid binning limit at M = 62.',
		bullets: [
			'Standard Filterbit 768 hybrid tracks achieve ~98% closure; adding pT-dependent TPC shared-cluster fraction cuts (mean + 2.5% on shared clusters / crossed rows) improves Fq(reco)/Fq(gen) closure to 99–100% up to M = 62.',
			'Uniform tracking efficiency in the acceptance makes normalized factorial moments robust against single-track efficiency losses.',
			'HIJING shows flat M-scaling and non-critical ν values (1.89 ± 0.19 reconstructed, 2.10 ± 0.60 generated), confirming the experimental signal is not a detector artifact.'
		],
		figures: [
			{
				src: '/phd/hijing-closure-f2.webp',
				alt: 'HIJING Monte Carlo closure test showing reconstructed and generated F2 versus ln M squared and their ratio near 1.0',
				caption:
					'HIJING MC closure for F2(M) in 0.4 ≤ pT ≤ 1.0 GeV/c after event, Filterbit 768, and shared TPC cluster selection cuts.'
			},
			{
				src: '/phd/hijing-shared-clusters.webp',
				alt: 'HIJING reconstructed to generated F2 ratio versus ln M squared comparing different shared TPC cluster cut thresholds',
				caption:
					'Impact of shared TPC cluster fraction thresholds on F2(reco)/F2(gen) closure across ln M².'
			}
		]
	},
	{
		id: 'pythia8-angantyr',
		title: 'PYTHIA8/Angantyr heavy-ion baseline',
		tags: ['Phenomenology', 'PYTHIA8/Angantyr', '2.76 & 5.02 TeV'],
		summary:
			'Standalone intermittency study of 2M Pb–Pb events at √sNN = 2.76 TeV and ~1M events at 5.02 TeV generated with PYTHIA8/Angantyr (a heavy-ion superposition framework without a thermalized QGP).',
		bullets: [
			'Across 0–30% centralities and all soft-pT intervals, Fq(M) remains flat against M² with no M-scaling signal, matching HIJING and EPOS-LHC.',
			'Weak F-scaling fits yield ν ≈ 1.65–1.90 across centralities and energies, well above ALICE experimental measurements (~1.4) and theoretical critical predictions.',
			'Reinforces that superposed pp-like string fragmentation without QGP/critical dynamics cannot reproduce the experimental scaling patterns.'
		],
		figures: [
			{
				src: '/phd/pythia-angantyr-nu.webp',
				alt: 'Centrality dependence of scaling exponent nu in PYTHIA8/Angantyr at 2.76 TeV and 5.02 TeV compared with ALICE Pb-Pb measurements',
				caption:
					'Scaling exponent ν vs. centrality in PYTHIA8/Angantyr (2.76 and 5.02 TeV) compared with ALICE Pb–Pb data.'
			}
		]
	}
];
