import type { JournalLogoId } from '#lib/components/JournalLogo.svelte';

export type PaperFigure = {
	src: string;
	alt: string;
	caption: string;
	code?: string;
	size?: 'wide' | 'compact';
};

export type PaperAuthor = {
	name: string;
	self?: boolean;
	corresponding?: boolean;
};

export type PaperEntry = {
	id: string;
	title: string;
	authors: PaperAuthor[];
	journal: string;
	year: string;
	journalLogo: JournalLogoId;
	primaryUrl: string;
	doi?: string;
	doiUrl?: string;
	arxivId?: string;
	arxivUrl?: string;
	correspondingAuthor?: boolean;
	underReview?: boolean;
	statusNote?: string;
	summary: string;
	bullets: string[];
	highlightSlug?: string;
};

export type PaperSection = {
	id: string;
	label: string;
	tldr: string;
	entries: PaperEntry[];
};

export type HighlightSection = {
	heading: string;
	summary: string;
	bullets: string[];
	figureLayout?: 'stack' | 'pair-first-two';
	figures?: PaperFigure[];
};

export type PaperHighlight = {
	slug: string;
	shortTitle: string;
	title: string;
	authorsLine: string;
	venueLine: string;
	year: string;
	doi?: string;
	doiUrl?: string;
	arxivId?: string;
	arxivUrl?: string;
	correspondingAuthor?: boolean;
	underReview?: boolean;
	underReviewNotice?: string;
	seoDescription: string;
	overview: string;
	setup: string[];
	sections: HighlightSection[];
	conclusions: string[];
};

export const papersMeta = {
	title: 'Research Papers',
	subtitle: 'Journal articles, conference proceedings, and preprints (2020–2026)',
	dateIso: '2026-08',
	dateLabel: 'Updated August 2026',
	inspireUrl: 'https://inspirehep.net/authors/1928890',
	orcidUrl: 'https://orcid.org/0000-0003-0311-9552',
	note: 'Note. This list collects my published journal articles, conference proceedings, and current preprints in heavy-ion phenomenology, intermittency analysis, and topological data analysis. For complete collaboration-wide ALICE authorship records, see INSPIRE-HEP or ORCID; titles below link directly to their DOI, proceedings record, or arXiv entry, and four recent studies include dedicated highlights and main plots.'
} as const;

export const paperSections: PaperSection[] = [
	{
		id: 'journal-articles',
		label: 'Journal Articles',
		tldr: 'Six peer-reviewed articles spanning EPOS4, PYTHIA8, AMPT, EPOS3, and toy-model studies of intermittency, identified hadron production, and soft QGP scaling.',
		entries: [
			{
				id: 'epos4-pythia8-intermittency',
				title:
					'Intermittency and fractal behaviour of charged particles in EPOS4 and PYTHIA8 generated events at LHC energies',
				authors: [
					{ name: 'Haider, F. U.' },
					{ name: 'Gupta, R.' },
					{ name: 'Malik, S. K.', self: true, corresponding: true },
					{ name: 'Singh, B.' },
					{ name: 'Banoo, Z.' },
					{ name: 'Choudhary, P.' }
				],
				journal: 'Eur. Phys. J. Plus 141.10 (2026), p. 1183',
				year: '2026',
				journalLogo: 'epjp',
				primaryUrl: 'https://doi.org/10.1140/epjp/s13360-026-08315-y',
				doi: '10.1140/epjp/s13360-026-08315-y',
				doiUrl: 'https://doi.org/10.1140/epjp/s13360-026-08315-y',
				arxivId: 'arXiv:2605.25675 [hep-ex]',
				arxivUrl: 'https://arxiv.org/abs/2605.25675',
				correspondingAuthor: true,
				summary:
					'Compares two-dimensional normalized factorial moments Fq(M) (q = 2–5), generalized Rényi dimensions Dq, and F-scaling exponents ν for charged particles in Pb–Pb collisions at √sNN = 5.02 TeV across PYTHIA8/Angantyr and EPOS4 (with and without UrQMD) within |η| ≤ 0.8 and soft pT intervals.',
				bullets: [
					'Both generators show only a mild initial rise in ln Fq(M) followed by saturation at fine partitions, confirming the absence of scale-invariant M-scaling.',
					'Generalized Rényi dimensions Dq stay nearly flat around DT = 2 across q = 2–5, pointing to predominantly monofractal particle production.',
					'Extracted F-scaling exponents lie in 1.6 ≲ ν ≲ 1.9 across centralities (0–5%, 5–10%, 10–20%) and pT bins, consistently above the Ginzburg–Landau (1.304) and SCR (1.41) second-order phase transition benchmarks.',
					'EPOS4 yields systematically larger factorial moments than PYTHIA8, showing that collective medium evolution and hadronic rescattering increase correlation magnitude without inducing self-similar scaling.'
				],
				highlightSlug: 'epos4-pythia8-intermittency'
			},
			{
				id: 'epos4-soft-qgp-scaling',
				title:
					'Scaling of soft QGP signatures in relativistic lead, xenon, and oxygen collisions in EPOS4',
				authors: [
					{ name: 'Malik, S. K.', self: true, corresponding: true },
					{ name: 'Haider, F. U.' },
					{ name: 'Bhagat, P.' },
					{ name: 'Bhasin, A.' },
					{ name: 'Gupta, R.' }
				],
				journal: 'Phys. Rev. C 114.2 (2026), p. 025203',
				year: '2026',
				journalLogo: 'prc',
				primaryUrl: 'https://doi.org/10.1103/gqr8-vjxy',
				doi: '10.1103/gqr8-vjxy',
				doiUrl: 'https://doi.org/10.1103/gqr8-vjxy',
				arxivId: 'arXiv:2608.10578 [hep-ph]',
				arxivUrl: 'https://arxiv.org/abs/2608.10578',
				correspondingAuthor: true,
				summary:
					'Unified system-size study of bulk soft-QGP observables across Pb–Pb (5.02 TeV), Xe–Xe (5.44 TeV), and O–O predictions (5.36 TeV) in EPOS4 with and without the UrQMD hadronic afterburner, benchmarked against ALICE data.',
				bullets: [
					'Reproduces dNch/dη, identified π±, K±, and p(p̄) spectra, and mass-ordered radial flow in Pb–Pb and Xe–Xe; UrQMD baryon-antibaryon annihilation is essential for proton yields and still causes roughly 10% low-pT proton suppression in O–O.',
					'Normalized event-by-event pT correlator √C2 / ⟨pT⟩ evolves smoothly across system sizes, with kaon fluctuations consistently exceeding pion, proton, and inclusive charged-particle values.',
					'Describes elliptic (v2{2}) and triangular (v3{2}) flow and identified-hadron mass splitting in Pb–Pb and Xe–Xe, with hadronic rescattering improving mid-central and peripheral agreement.',
					'Predicts sizable fluctuation-driven collectivity in O–O collisions (v2{2} ≈ 0.06–0.07 and finite v3{2}), enhanced 10–15% for v2 and 20–40% for v3 by UrQMD.'
				],
				highlightSlug: 'epos4-soft-qgp-scaling'
			},
			{
				id: 'ampt-xexe-scaling',
				title:
					'Scaling behaviour of charged particles generated in Xe–Xe collisions at √sNN = 5.44 TeV using the AMPT model',
				authors: [
					{ name: 'Banoo, Z.' },
					{ name: 'Gupta, R.' },
					{ name: 'Malik, S. K.', self: true },
					{ name: 'Sharma, S.' },
					{ name: 'Haider, F. U.' },
					{ name: 'Singh, B.' }
				],
				journal: 'Nucl. Phys. A 1075 (2026), p. 123500',
				year: '2026',
				journalLogo: 'npa',
				primaryUrl: 'https://doi.org/10.1016/j.nuclphysa.2026.123500',
				doi: '10.1016/j.nuclphysa.2026.123500',
				doiUrl: 'https://doi.org/10.1016/j.nuclphysa.2026.123500',
				arxivId: 'arXiv:2508.12796 [hep-ph]',
				arxivUrl: 'https://arxiv.org/abs/2508.12796',
				summary:
					'Investigates local multiplicity fluctuations, intermittency, and fractal scaling of charged particles in Xe–Xe collisions at √sNN = 5.44 TeV using the String Melting mode of the AMPT transport model.',
				bullets: [
					'Evaluates two-dimensional normalized factorial moments Fq(M), anomalous fractal dimensions, and F-scaling exponents ν across centrality classes to build an intermediate-size nuclear baseline.',
					'Quantifies how partonic transport and quark coalescence in AMPT shape spatial fluctuation scaling relative to Pb–Pb measurements and phase-transition predictions.'
				]
			},
			{
				id: 'epos4-identified-production',
				title:
					'Production of π±, K±, and p(p̄) in Pb–Pb and Xe–Xe collisions at LHC energies with EPOS4',
				authors: [
					{ name: 'Bhagat, P.' },
					{ name: 'Malik, S. K.', self: true },
					{ name: 'Bhasin, A.' },
					{ name: 'Ashraf, M. U.' }
				],
				journal: 'J. Phys. G: Nucl. Part. Phys. 53.7 (2026), p. 075110',
				year: '2026',
				journalLogo: 'jpg',
				primaryUrl: 'https://doi.org/10.1088/1361-6471/ae8b07',
				doi: '10.1088/1361-6471/ae8b07',
				doiUrl: 'https://doi.org/10.1088/1361-6471/ae8b07',
				summary:
					'Systematic study of identified charged hadron (π±, K±, p(p̄)) pT spectra, rapidity yields dN/dy, mean transverse momenta ⟨pT⟩, and K/π and p/π ratios in Pb–Pb (5.02 TeV) and Xe–Xe (5.44 TeV) collisions with EPOS4 (UrQMD ON and OFF) compared to ALICE data.',
				bullets: [
					'Shows clear mass-ordered radial flow (⟨pT⟩ of protons > kaons > pions) with species-dependent UrQMD sensitivity: minimal for pions, moderate for kaons, and largest for protons.',
					'UrQMD hadronic rescattering and baryon-antibaryon annihilation markedly improve agreement with ALICE proton dN/dy yields and reproduce the intermediate-pT (~3 GeV/c) peak in p/π, while revealing modest low-pT over-suppression from missing multi-pion regeneration.',
					'Integrated K/π and p/π ratios align closely between Pb–Pb and Xe–Xe at matched ⟨dNch/dη⟩, indicating that hadron composition scales primarily with event multiplicity rather than nuclear geometry.'
				],
				highlightSlug: 'epos4-identified-production'
			},
			{
				id: 'toy-model-nfm',
				title:
					'Normalized factorial moments of spatial distributions of particles in high multiplicity events: A Toy model study',
				authors: [
					{ name: 'Sharma, S.' },
					{ name: 'Malik, S. K.', self: true },
					{ name: 'Banoo, Z.' },
					{ name: 'Gupta, R.' }
				],
				journal: 'Nucl. Phys. A 1053 (2025), p. 122963',
				year: '2025',
				journalLogo: 'npa',
				primaryUrl: 'https://doi.org/10.1016/j.nuclphysa.2024.122963',
				doi: '10.1016/j.nuclphysa.2024.122963',
				doiUrl: 'https://doi.org/10.1016/j.nuclphysa.2024.122963',
				arxivId: 'arXiv:2309.07712 [hep-ph]',
				arxivUrl: 'https://arxiv.org/abs/2309.07712',
				summary:
					'Controlled toy-model study characterizing how normalized factorial moments Fq(M) respond to dynamical clustering, multiplicity variations, and uniform detection inefficiencies in high-multiplicity two-dimensional spatial distributions.',
				bullets: [
					'Verifies that Fq(M) cleanly filters out uniform Poissonian noise and remains invariant under uniform single-particle tracking efficiencies.',
					'Establishes a controlled methodological baseline for interpreting experimental ALICE intermittency analyses and heavy-ion event generator benchmarks.'
				]
			},
			{
				id: 'epos3-pbpb-intermittency',
				title:
					'Intermittency study of charged particles generated in Pb–Pb collisions at √sNN = 2.76 TeV using EPOS3',
				authors: [{ name: 'Gupta, R.' }, { name: 'Malik, S. K.', self: true }],
				journal: 'Adv. High Energy Phys. 2020 (2020), p. 5073042',
				year: '2020',
				journalLogo: 'ahep',
				primaryUrl: 'https://doi.org/10.1155/2020/5073042',
				doi: '10.1155/2020/5073042',
				doiUrl: 'https://doi.org/10.1155/2020/5073042',
				arxivId: 'arXiv:1911.13111 [hep-ex]',
				arxivUrl: 'https://arxiv.org/abs/1911.13111',
				summary:
					'Two-dimensional (η, φ) intermittency analysis of central Pb–Pb collisions at √sNN = 2.76 TeV simulated with EPOS3 (hydro and hydro+cascade modes) in narrow soft transverse momentum intervals (pT ≤ 1.0 GeV/c).',
				bullets: [
					'Finds no prominent power-law M-scaling in narrow soft pT bins, with extracted scaling exponents ν exceeding the Ginzburg–Landau second-order benchmark (1.304).',
					'Generalized fractal dimensions Dq decrease with order q, pointing to multifractal structure within the EPOS3 baseline.'
				]
			}
		]
	},
	{
		id: 'conference-proceedings',
		label: 'Conference Proceedings',
		tldr: 'Four conference proceedings covering PYTHIA8/Angantyr, ALICE experimental intermittency measurements, EPOS4 Pb–Pb scaling, and EPOS3 p–Pb small-system studies.',
		entries: [
			{
				id: 'jspc-epos3-ppb',
				title:
					'Intermittency study of charged particles generated in EPOS3 p–Pb collisions at √sNN = 5.02 TeV',
				authors: [
					{ name: 'Ul Haider, F.' },
					{ name: 'Gupta, R.' },
					{ name: 'Malik, S. K.', self: true, corresponding: true }
				],
				journal: 'J. Subatomic Part. Cosmol. 4 (2025), p. 100228',
				year: '2025',
				journalLogo: 'jspc',
				primaryUrl: 'https://doi.org/10.1016/j.jspc.2025.100228',
				doi: '10.1016/j.jspc.2025.100228',
				doiUrl: 'https://doi.org/10.1016/j.jspc.2025.100228',
				correspondingAuthor: true,
				summary:
					'Extends the two-dimensional (η, φ) normalized factorial moment intermittency framework to small-system p–Pb collisions at √sNN = 5.02 TeV simulated with EPOS3.',
				bullets: [
					'Probes local multiplicity fluctuations and factorial-moment scaling in p–Pb collisions as a small-system counterpart to LHC heavy-ion analyses.'
				]
			},
			{
				id: 'scipost-pythia8-intermittency',
				title:
					'Intermittency analysis of charged hadrons generated in Pb–Pb collisions at √sNN = 2.76 TeV and 5.02 TeV',
				authors: [{ name: 'Malik, S. K.', self: true }, { name: 'Gupta, R.' }],
				journal: 'SciPost Phys. Proc. 15 (2024), p. 012',
				year: '2024',
				journalLogo: 'scipost',
				primaryUrl: 'https://doi.org/10.21468/SciPostPhysProc.15.012',
				doi: '10.21468/SciPostPhysProc.15.012',
				doiUrl: 'https://doi.org/10.21468/SciPostPhysProc.15.012',
				arxivId: 'arXiv:2210.07942 [nucl-ex]',
				arxivUrl: 'https://arxiv.org/abs/2210.07942',
				summary:
					'Evaluates normalized factorial moments of charged hadrons in Pb–Pb collisions at √sNN = 2.76 and 5.02 TeV generated with PYTHIA8/Angantyr as a non-critical heavy-ion reference.',
				bullets: [
					'Observes no M-scaling in narrow soft pT bins across centralities, while wider pT bins yield F-scaling exponents ν exceeding both critical phase-transition predictions and ALICE experimental values.'
				]
			},
			{
				id: 'dae-alice-fluctuations',
				title:
					'Event-by-event local multiplicity fluctuations in charged particle production at the LHC energies with ALICE',
				authors: [
					{ name: 'Malik, S. K.', self: true },
					{ name: 'Sharma, S.' },
					{ name: 'Gupta, R.' }
				],
				journal: 'DAE Symp. Nucl. Phys. 67 (2024), pp. 1003–1004',
				year: '2024',
				journalLogo: 'dae',
				primaryUrl: 'https://www.sympnp.org/proceedings/downloads/67/1003.pdf',
				summary:
					'Presents ALICE measurements of event-by-event local multiplicity fluctuations using two-dimensional normalized factorial moments in (η, φ) phase space, summarizing M-scaling and F-scaling diagnostics near the quark-hadron phase transition.',
				bullets: []
			},
			{
				id: 'dae-epos4-scaling',
				title:
					'Scaling behaviour of charged particle density fluctuations at LHC energies using EPOS4',
				authors: [
					{ name: 'Singh, B.' },
					{ name: 'Malik, S. K.', self: true },
					{ name: 'Haider, F. U.' },
					{ name: 'Gupta, R.' }
				],
				journal: 'DAE Symp. Nucl. Phys. 67 (2024), pp. 1033–1034',
				year: '2024',
				journalLogo: 'dae',
				primaryUrl: 'https://www.sympnp.org/proceedings/downloads/67/1033.pdf',
				summary:
					'Early EPOS4 study of charged-particle local density fluctuations and higher-order normalized factorial moments (q = 2–5) in Pb–Pb collisions at √sNN = 5.02 TeV within |η| ≤ 0.8 and 0.4 ≤ pT ≤ 1.0 GeV/c.',
				bullets: []
			}
		]
	},
	{
		id: 'arxiv',
		label: 'arXiv Preprints',
		tldr: 'One preprint currently under peer review combining persistent homology and machine learning to isolate dilute scale-invariant critical fluctuations.',
		entries: [
			{
				id: 'topological-spatial-fluctuations',
				title:
					'Topological analysis of scale-invariant spatial fluctuations in ultrarelativistic heavy-ion collisions',
				authors: [
					{ name: 'Malik, S. K.', self: true },
					{ name: 'Gupta, R.' },
					{ name: 'Haider, F. U.' },
					{ name: 'Singh, B.' }
				],
				journal: 'arXiv:2608.08259 [hep-ph] (Aug. 2026)',
				year: '2026',
				journalLogo: 'arxiv',
				primaryUrl: 'https://arxiv.org/abs/2608.08259',
				arxivId: 'arXiv:2608.08259 [hep-ph]',
				arxivUrl: 'https://arxiv.org/abs/2608.08259',
				underReview: true,
				statusNote:
					'Under review. This manuscript is currently undergoing peer review; results and figures are preprint versions and may be revised prior to journal publication.',
				summary:
					'Introduces a two-stage persistent homology and machine learning pipeline to recover severely diluted 3D-Ising critical fluctuations (Critical Monte Carlo, λ = 1–5% embedded into EPOS4 Pb–Pb 5.02 TeV background) directly in (η, φ) angular phase space.',
				bullets: [
					'Builds a periodic Delaunay sub-level-set filtration weighted by local nearest-neighbor distance dNN and extracts multiplicity-normalized, azimuthally randomized Δ-Betti curves (Δβ0, Δβ1) that isolate dense Lévy-walk cluster geometry from thermal background.',
					'Both a 1D CNN (TopoPointNet, AUC 0.9385) and XGBoost BDT (AUC 0.9544) achieve consistent discrimination at λ = 5%, confirming that the signal resides in the topological geometry rather than classifier architecture.',
					'SHAP attribution locates the characteristic angular cluster scale (ε ≈ 0.02–0.05 rad) directly from data without prior knowledge of generator parameters.',
					'Combining event-level selection (score ≥ 0.90, >95% background rejection) with a particle-level density cut (dNN ≤ 0.02 rad) recovers φ2 = 0.7276 ± 0.0014 from the 5% mixture, close to the pure CMC benchmark (φ2 = 0.7524 ± 0.0003).'
				],
				highlightSlug: 'topological-spatial-fluctuations'
			}
		]
	}
];

export const paperHighlights: PaperHighlight[] = [
	{
		slug: 'epos4-pythia8-intermittency',
		shortTitle: 'Intermittency & Fractals in EPOS4 and PYTHIA8',
		title:
			'Intermittency and fractal behaviour of charged particles in EPOS4 and PYTHIA8 generated events at LHC energies',
		authorsLine:
			'F. U. Haider, R. Gupta, S. K. Malik (corresponding), B. Singh, Z. Banoo, P. Choudhary',
		venueLine: 'Eur. Phys. J. Plus 141.10 (2026), p. 1183',
		year: '2026',
		doi: '10.1140/epjp/s13360-026-08315-y',
		doiUrl: 'https://doi.org/10.1140/epjp/s13360-026-08315-y',
		arxivId: 'arXiv:2605.25675 [hep-ex]',
		arxivUrl: 'https://arxiv.org/abs/2605.25675',
		correspondingAuthor: true,
		seoDescription:
			'Highlights and main plots from Haider, Gupta, Malik et al. (EPJ Plus 2026) comparing intermittency, Rényi fractal dimensions, and F-scaling in EPOS4 and PYTHIA8 Pb–Pb collisions at 5.02 TeV.',
		overview:
			'Searching for scale-invariant multiplicity fluctuations in heavy-ion collisions requires separating genuine critical dynamics from correlations generated by standard hydrodynamic expansion, resonance decays, and hadronic rescattering. In this paper, we compare two contrasting event generators for Pb–Pb collisions at √sNN = 5.02 TeV, PYTHIA8/Angantyr (string fragmentation without a hydrodynamic QGP phase) and EPOS4 (core-corona hydrodynamics, run with and without the UrQMD hadronic afterburner), across normalized factorial moments, Rényi fractal dimensions, and F-scaling exponents.',
		setup: [
			'Collision system: Pb–Pb at √sNN = 5.02 TeV (200K PYTHIA8/Angantyr events; 300K EPOS4 events each with UrQMD ON and OFF).',
			'Kinematic acceptance: mid-rapidity |η| ≤ 0.8, full azimuth 0 ≤ φ ≤ 2π, across three soft pT intervals (0.4–1.0, 0.4–1.5, and 0.4–2.0 GeV/c) and centralities 0–5%, 5–10%, and 10–20%.',
			'Observables: 2D normalized factorial moments Fq(M) for q = 2–5 across M × M grids (M = 4 to 82), generalized Rényi dimensions Dq, and F-scaling exponents ν.'
		],
		sections: [
			{
				heading: '1. Baseline multiplicity validation against ALICE',
				summary:
					'Before probing higher-order local fluctuations, both generators are validated against published ALICE charged-particle pseudorapidity density measurements across central to semi-peripheral Pb–Pb collisions.',
				bullets: [
					'EPOS4 (with UrQMD) closely tracks the ALICE dNch/dη magnitude and central dip from 0–5% through 50–60% centrality.',
					'PYTHIA8/Angantyr reproduces the overall multiplicity scale well, slightly underpredicting the most central 0–5% bin and sitting slightly above data in mid-central classes.'
				],
				figures: [
					{
						src: '/papers/epos4-pythia8-intermittency/dnch-alice.webp',
						alt: 'Charged particle pseudorapidity density dNch/deta vs eta in Pb-Pb 5.02 TeV comparing EPOS4, PYTHIA8, and ALICE across centralities',
						code: 'Fig. 1',
						caption:
							'Charged-particle dNch/dη distributions in Pb–Pb at √sNN = 5.02 TeV comparing EPOS4 (UrQMD ON) and PYTHIA8 against ALICE data from 0–5% to 50–60% centrality.'
					}
				]
			},
			{
				heading: '2. Absence of M-scaling and correlation magnitude hierarchy',
				summary:
					'Plotting ln Fq(M) against ln(M²) in the most central 0–5% events reveals how spatial correlations evolve as phase space is partitioned into finer bins.',
				bullets: [
					'Across all moment orders q = 2–5, ln Fq(M) shows only a mild initial rise at coarse partitions followed by clear saturation, indicating the absence of self-similar power-law M-scaling.',
					'EPOS4 sits systematically above PYTHIA8 for every order q, confirming that collective core-corona dynamics and rescattering amplify local correlation strength without turning it scale-invariant.'
				],
				figures: [
					{
						src: '/papers/epos4-pythia8-intermittency/mscaling.webp',
						alt: 'M-scaling plot of ln Fq(M) vs ln(M^2) for q=2 to 5 in 0-5% central Pb-Pb collisions comparing PYTHIA8 and EPOS4 UrQMD ON/OFF',
						code: 'Fig. 2',
						size: 'compact',
						caption:
							'ln Fq(M) versus ln(M²) for q = 2–5 in 0–5% central Pb–Pb collisions (0.4 ≤ pT ≤ 2.0 GeV/c). All three model configurations saturate at fine partitions, with EPOS4 consistently higher than PYTHIA8.'
					}
				]
			},
			{
				heading: '3. Monofractal Rényi dimensions and F-scaling exponent ν',
				summary:
					'Fitting the high-M slopes gives the generalized Rényi dimensions Dq, while relating higher-order moments to F2(M) yields the order-scaling exponent ν for direct comparison with phase-transition benchmarks.',
				bullets: [
					'Generalized Rényi dimensions Dq remain flat near the topological dimension DT = 2 across q = 2–5 in all three pT windows, pointing to monofractal rather than multifractal geometry.',
					'Extracted scaling exponents lie in 1.6 ≲ ν ≲ 1.9 across all studied centralities (0–5%, 5–10%, 10–20%) and soft pT intervals, consistently exceeding both Ginzburg–Landau (ν = 1.304) and SCR critical-case (ν = 1.41) expectations.'
				],
				figures: [
					{
						src: '/papers/epos4-pythia8-intermittency/renyi-dq.webp',
						alt: 'Generalized Renyi fractal dimensions Dq vs moment order q for three soft pT intervals in 0-5% Pb-Pb collisions',
						code: 'Fig. 3',
						size: 'compact',
						caption:
							'Generalized Rényi dimensions Dq versus moment order q in 0–5% central Pb–Pb collisions across three soft pT windows, remaining flat near Dq ≈ 2.'
					},
					{
						src: '/papers/epos4-pythia8-intermittency/scaling-exponent-nu.webp',
						alt: 'Scaling exponent nu vs pT across 0-5%, 5-10%, and 10-20% centralities compared against Ginzburg-Landau and SCR predictions',
						code: 'Fig. 4',
						size: 'wide',
						caption:
							'F-scaling exponent ν across 0–5%, 5–10%, and 10–20% centralities and soft pT intervals, lying consistently above Ginzburg–Landau (1.304) and SCR (1.41) benchmarks.'
					}
				]
			}
		],
		conclusions: [
			'Neither PYTHIA8/Angantyr nor EPOS4 (with or without UrQMD) generates self-similar power-law M-scaling in soft Pb–Pb collisions at √sNN = 5.02 TeV.',
			'Collective hydrodynamic evolution and hadronic rescattering shift the vertical magnitude of ln Fq(M) upward relative to string-fragmentation baselines, but preserve the saturating scale dependence.',
			'Flat Rényi dimensions (Dq ≈ 2) and elevated scaling exponents (1.6 ≲ ν ≲ 1.9) establish a clean non-critical reference envelope for experimental searches at the LHC.'
		]
	},
	{
		slug: 'epos4-soft-qgp-scaling',
		shortTitle: 'Soft QGP Scaling Across Pb–Pb, Xe–Xe, and O–O in EPOS4',
		title:
			'Scaling of soft QGP signatures in relativistic lead, xenon, and oxygen collisions in EPOS4',
		authorsLine: 'S. K. Malik (corresponding), F. U. Haider, P. Bhagat, A. Bhasin, R. Gupta',
		venueLine: 'Phys. Rev. C 114.2 (2026), p. 025203',
		year: '2026',
		doi: '10.1103/gqr8-vjxy',
		doiUrl: 'https://doi.org/10.1103/gqr8-vjxy',
		arxivId: 'arXiv:2608.10578 [hep-ph]',
		arxivUrl: 'https://arxiv.org/abs/2608.10578',
		correspondingAuthor: true,
		seoDescription:
			'Highlights and main plots from Malik et al. (Phys. Rev. C 2026) studying system-size scaling of identified yields, event-by-event pT fluctuations, and anisotropic flow across Pb–Pb, Xe–Xe, and O–O in EPOS4.',
		overview:
			'Light-ion runs such as O–O at the LHC bridge the multiplicity gap between small pp/p–Pb systems and large Pb–Pb nuclei, testing where collective QGP behavior turns on. This work evaluates EPOS4 (with and without UrQMD hadronic rescattering) within one unified setup across Pb–Pb (5.02 TeV), Xe–Xe (5.44 TeV), and O–O (5.36 TeV), benchmarking bulk yields, radial flow, event-by-event transverse momentum fluctuations, and anisotropic flow against ALICE data while delivering baseline predictions for O–O.',
		setup: [
			'Collision systems: 0.5M Pb–Pb events at √sNN = 5.02 TeV, 0.5M Xe–Xe events at 5.44 TeV, and 1M O–O events at 5.36 TeV in EPOS4 with UrQMD ON and OFF.',
			'Observables: charged-particle dNch/dη, identified π±, K±, p(p̄) yields and ⟨pT⟩, normalized two-particle pT correlator √C2 / M(pT), and two-particle cumulant flow v2{2} and v3{2}.',
			'Experimental benchmarks: ALICE measurements in Pb–Pb and Xe–Xe used to anchor model accuracy before extrapolating to O–O.'
		],
		sections: [
			{
				heading: '1. Hadronic rescattering and proton annihilation in bulk yields',
				summary:
					'Comparing EPOS4 with and without UrQMD against ALICE identified rapidity densities isolates the role of the late-stage hadronic phase across species and collision sizes.',
				bullets: [
					'Pion and kaon dN/dy yields are reproduced well in both modes across centrality classes, whereas EPOS4 without UrQMD systematically overpredicts proton yields by up to 60–70% in central Pb–Pb.',
					'Turning on UrQMD baryon-antibaryon annihilation brings proton yields much closer to ALICE data, and this hadronic suppression persists at the ~10% level at low pT even in small O–O collisions.'
				],
				figures: [
					{
						src: '/papers/epos4-soft-qgp-scaling/pbpb-dndy.webp',
						alt: 'Identified hadron rapidity yields dN/dy vs centrality in Pb-Pb 5.02 TeV from EPOS4 with and without UrQMD compared to ALICE data',
						code: 'Fig. 1',
						caption:
							'Identified π±, K±, and p(p̄) rapidity densities dN/dy versus centrality in Pb–Pb at 5.02 TeV (EPOS4 with/without UrQMD vs ALICE). UrQMD baryon-antibaryon annihilation sharply reduces the proton excess.'
					}
				]
			},
			{
				heading: '2. Species-ordered event-by-event pT fluctuations',
				summary:
					'The normalized two-particle transverse momentum correlator √C2 / M(pT) probes dynamical temperature and radial-flow fluctuations across centrality and particle mass.',
				bullets: [
					'Fluctuations decrease smoothly from peripheral to central collisions due to dilution of independent particle-emitting sources, scaling consistently across Pb–Pb, Xe–Xe, and O–O.',
					'Among identified species, kaons exhibit the largest relative pT fluctuations across centralities, sitting above pions, inclusive charged hadrons, and protons.'
				],
				figures: [
					{
						src: '/papers/epos4-soft-qgp-scaling/pbpb-pt-fluct.webp',
						alt: 'Normalized event-by-event pT correlator sqrt(C2)/M(pT) vs centrality for charged particles, pions, kaons, and protons in EPOS4+UrQMD Pb-Pb 5.02 TeV',
						code: 'Fig. 2',
						caption:
							'Normalized event-by-event pT correlator √C2 / M(pT) as a function of centrality in EPOS4+UrQMD Pb–Pb collisions at 5.02 TeV for inclusive charged hadrons, π±, K±, and p(p̄).'
					}
				]
			},
			{
				heading: '3. Anisotropic flow from Pb–Pb benchmarks to O–O predictions',
				summary:
					'After validating v2{2} and v3{2} against ALICE Pb–Pb and Xe–Xe measurements, EPOS4 provides concrete predictions for collective flow in O–O collisions at 5.36 TeV.',
				bullets: [
					'In Pb–Pb (left), EPOS4+UrQMD reproduces the centrality evolution of both v2{2} and v3{2} within roughly 10–15% of ALICE data, with UrQMD boosting peripheral elliptic flow and central triangular flow.',
					'In O–O (right), EPOS4 predicts a nearly flat, fluctuation-driven v2{2} ≈ 0.06–0.07 and finite v3{2} ≈ 0.02–0.035; hadronic rescattering enhances v2 by 10–15% and v3 by 20–40%.',
					'Identified v2{2}(pT) in O–O (Fig. 4) retains textbook hydrodynamic mass ordering at low pT (v2(π) > v2(K) > v2(p)) followed by baryon-meson crossing near pT ≈ 1.8–2.0 GeV/c.'
				],
				figureLayout: 'pair-first-two',
				figures: [
					{
						src: '/papers/epos4-soft-qgp-scaling/pbpb-flow-cent.webp',
						alt: 'Elliptic v2{2} and triangular v3{2} flow vs centrality in Pb-Pb 5.02 TeV comparing EPOS4 with/without UrQMD to ALICE',
						code: 'Fig. 3a',
						caption:
							'Charged-particle v2{2} and v3{2} versus centrality in Pb–Pb at 5.02 TeV compared against ALICE data.'
					},
					{
						src: '/papers/epos4-soft-qgp-scaling/oo-flow-cent.webp',
						alt: 'EPOS4 predictions for v2{2} and v3{2} vs centrality in O-O 5.36 TeV with and without UrQMD',
						code: 'Fig. 3b',
						caption:
							'EPOS4 predictions for v2{2} and v3{2} in O–O at 5.36 TeV showing 10–15% (v2) and 20–40% (v3) enhancement from UrQMD.'
					},
					{
						src: '/papers/epos4-soft-qgp-scaling/oo-v2-identified.webp',
						alt: 'Identified pion, kaon, and proton v2{2}(pT) across centrality classes in EPOS4+UrQMD O-O collisions at 5.36 TeV',
						code: 'Fig. 4',
						size: 'wide',
						caption:
							'Predicted identified-hadron v2{2}(pT) in O–O collisions at 5.36 TeV (EPOS4+UrQMD), exhibiting low-pT mass ordering and baryon-meson crossing near pT ≈ 1.8–2.0 GeV/c.'
					}
				]
			}
		],
		conclusions: [
			'EPOS4 coupled with UrQMD provides a consistent, unified description of charged multiplicity, identified yields, radial flow, pT fluctuations, and anisotropic flow across heavy (Pb–Pb) and intermediate (Xe–Xe) systems.',
			'Late-stage hadronic rescattering and baryon-antibaryon annihilation remain consequential even in light O–O collisions, suppressing low-pT protons by ~10% and amplifying v2 and v3.',
			'The O–O predictions establish quantitative benchmarks for collective mass splitting, pT fluctuations, and fluctuation-driven elliptic and triangular flow ahead of LHC light-ion analyses.'
		]
	},
	{
		slug: 'epos4-identified-production',
		shortTitle: 'Identified Hadron Production in Pb–Pb & Xe–Xe with EPOS4',
		title:
			'Production of π±, K±, and p(p̄) in Pb–Pb and Xe–Xe collisions at LHC energies with EPOS4',
		authorsLine: 'P. Bhagat, S. K. Malik, A. Bhasin, M. U. Ashraf',
		venueLine: 'J. Phys. G: Nucl. Part. Phys. 53.7 (2026), p. 075110',
		year: '2026',
		doi: '10.1088/1361-6471/ae8b07',
		doiUrl: 'https://doi.org/10.1088/1361-6471/ae8b07',
		seoDescription:
			'Highlights and main plots from Bhagat, Malik, Bhasin, and Ashraf (J. Phys. G 2026) comparing EPOS4 identified hadron production in Pb–Pb and Xe–Xe collisions against ALICE data.',
		overview:
			'Comparing identified π±, K±, and p(p̄) production across Pb–Pb (5.02 TeV) and the smaller, deformed Xe–Xe system (5.44 TeV) disentangles collective expansion and late-stage hadronic rescattering from nuclear-size effects. Here we systematically confront EPOS4 simulations (with UrQMD ON and OFF) with ALICE measurements of pT spectra, ⟨pT⟩, dN/dy, and particle yield ratios.',
		setup: [
			'Event samples: ~0.85M Pb–Pb events at √sNN = 5.02 TeV and ~0.5M Xe–Xe events at √sNN = 5.44 TeV generated in EPOS4 with UrQMD ON and OFF.',
			'Kinematic window: mid-rapidity |y| < 0.5 for identified π±, K±, and p(p̄) compared directly against published ALICE spectra and integrated yields.',
			'Focus: quantifying species-dependent hadronic afterburner sensitivity and testing multiplicity scaling across nuclear sizes.'
		],
		sections: [
			{
				heading: '1. Mass-ordered radial flow and species-dependent UrQMD boost',
				summary:
					'The evolution of mean transverse momentum ⟨pT⟩ with charged-particle multiplicity density ⟨dNch/dη⟩ highlights both collective hydrodynamic push and hadronic-phase rescattering.',
				bullets: [
					'Both Pb–Pb and Xe–Xe display strong mass ordering (⟨pT⟩ of protons > kaons > pions) that steepens toward high multiplicity as radial flow builds.',
					'Switching UrQMD ON barely shifts pions, modestly hardens kaons, and noticeably raises proton ⟨pT⟩ because low-pT baryon-antibaryon annihilation removes soft protons while elastic scattering transfers momentum.'
				],
				figures: [
					{
						src: '/papers/epos4-identified-production/meanpt.webp',
						alt: 'Mean transverse momentum vs dNch/deta for pions, kaons, and protons in Pb-Pb 5.02 TeV and Xe-Xe 5.44 TeV comparing EPOS4 UrQMD ON/OFF with ALICE',
						code: 'Fig. 1',
						size: 'wide',
						caption:
							'Mean transverse momentum ⟨pT⟩ versus ⟨dNch/dη⟩ for π±, K±, and p(p̄) in Pb–Pb (5.02 TeV, left) and Xe–Xe (5.44 TeV, right), comparing EPOS4 (UrQMD ON/OFF) with ALICE data.'
					}
				]
			},
			{
				heading: '2. Centrality dependence of dN/dy and the intermediate-pT p/π peak',
				summary:
					'Rapidity yields and pT-differential baryon-to-meson ratios show where the hadronic afterburner is essential and where missing back-reactions leave small residual deviations.',
				bullets: [
					'For rapidity yields dN/dy (Fig. 2), EPOS4 matches ALICE pion and kaon yields across all centralities, while UrQMD annihilation is crucial to pull central proton yields down toward data.',
					'In the pT-differential (p+p̄)/(π++π−) ratio (Fig. 3), UrQMD accurately reproduces the characteristic intermediate-pT enhancement peak around 3 GeV/c in 0–5% central collisions driven by radial flow and baryon-antibaryon interplay.'
				],
				figures: [
					{
						src: '/papers/epos4-identified-production/dndy.webp',
						alt: 'Integrated rapidity yields dN/dy vs centrality in Pb-Pb and Xe-Xe comparing EPOS4 UrQMD ON/OFF with ALICE',
						code: 'Fig. 2',
						size: 'wide',
						caption:
							'Mid-rapidity particle yields dN/dy versus centrality for π±, K±, and p(p̄) in Pb–Pb and Xe–Xe collisions compared against ALICE measurements.'
					},
					{
						src: '/papers/epos4-identified-production/p-to-pi-pt.webp',
						alt: 'Proton-to-pion ratio vs pT in Pb-Pb 5.02 TeV for 0-5%, 30-40%, and 70-90% centralities comparing EPOS4 UrQMD ON/OFF with ALICE',
						code: 'Fig. 3',
						size: 'compact',
						caption:
							'pT-differential (p+p̄)/(π++π−) ratio in Pb–Pb at 5.02 TeV for 0–5%, 30–40%, and 70–90% centralities. UrQMD ON closely reproduces the ~3 GeV/c central enhancement peak.'
					}
				]
			},
			{
				heading: '3. Multiplicity scaling of integrated K/π and p/π ratios',
				summary:
					'Overlaying Pb–Pb and Xe–Xe integrated yield ratios against ⟨dNch/dη⟩ tests whether final-state hadron chemistry depends on nuclear species or primarily on event activity.',
				bullets: [
					'At comparable ⟨dNch/dη⟩, Pb–Pb and Xe–Xe exhibit closely matching K/π (mildly rising) and p/π (mildly falling) trends in ALICE data, consistent with multiplicity-driven chemistry.',
					'EPOS4 with UrQMD captures the falling p/π slope in both systems through hadronic annihilation, whereas turning UrQMD OFF produces an unphysical rising p/π trend toward central collisions.'
				],
				figures: [
					{
						src: '/papers/epos4-identified-production/integrated-ratios.webp',
						alt: 'Integrated K/pi and p/pi ratios vs dNch/deta comparing Pb-Pb and Xe-Xe in EPOS4 UrQMD ON/OFF and ALICE data',
						code: 'Fig. 4',
						size: 'compact',
						caption:
							'Integrated (K++K−)/(π++π−) and (p+p̄)/(π++π−) ratios versus ⟨dNch/dη⟩ for Pb–Pb and Xe–Xe collisions, comparing EPOS4 (UrQMD ON/OFF) against ALICE measurements.'
					}
				]
			}
		],
		conclusions: [
			'EPOS4 with UrQMD reproduces the main features of identified π±, K±, and p(p̄) spectra, ⟨pT⟩ mass ordering, and baryon-to-meson enhancement across Pb–Pb and Xe–Xe collisions.',
			'Hadronic afterburner sensitivity follows a strict species hierarchy (protons ≫ kaons > pions); omitting multi-pion regeneration channels (such as 5π → p p̄) explains the modest low-pT proton over-suppression.',
			'Close overlap of Pb–Pb and Xe–Xe yield ratios at matched ⟨dNch/dη⟩ confirms that soft hadron chemistry is governed primarily by overall event multiplicity rather than colliding nuclear size.'
		]
	},
	{
		slug: 'topological-spatial-fluctuations',
		shortTitle: 'Topological Analysis of Scale-Invariant Fluctuations',
		title:
			'Topological analysis of scale-invariant spatial fluctuations in ultrarelativistic heavy-ion collisions',
		authorsLine: 'S. K. Malik, R. Gupta, F. U. Haider, B. Singh',
		venueLine: 'arXiv:2608.08259 [hep-ph] (Aug. 2026)',
		year: '2026',
		arxivId: 'arXiv:2608.08259 [hep-ph]',
		arxivUrl: 'https://arxiv.org/abs/2608.08259',
		underReview: true,
		underReviewNotice:
			'Under review. This manuscript (arXiv:2608.08259) is currently under peer review. The methodology, plots, and quantitative values summarized on this page reflect the submitted preprint and may be updated prior to journal publication.',
		seoDescription:
			'Highlights and main plots from Malik et al. (arXiv:2608.08259, under review), presenting a two-stage persistent homology and machine learning pipeline to recover diluted critical intermittency signals in Pb–Pb collisions.',
		overview:
			'Even if critical QCD fluctuations form near the phase boundary, only a small fraction of final-state hadrons may carry the self-similar signal while the remaining ~95% form an uncorrelated thermal background. Standard normalized factorial moments rapidly wash out under such dilution. This preprint implements the Critical Monte Carlo (CMC) 3D-Ising Lévy-walk model directly in (η, φ) angular phase space, embeds 1–5% critical tracks into EPOS4 Pb–Pb (5.02 TeV) background, and introduces a two-stage persistent homology plus machine learning pipeline to recover the underlying intermittency index.',
		setup: [
			'Signal + background mixture: 0–5% central EPOS4 Pb–Pb events at √sNN = 5.02 TeV (|η| < 0.8, 0.2 < pT < 3.0 GeV/c) embedded with λ = 1%, 3%, and 5% Critical Monte Carlo (CMC, 3D Ising exponent μ = 1/6) clusters in (η, φ).',
			'Stage 1 (Event topology + ML): Periodic Delaunay sub-level-set filtration weighted by nearest-neighbor distance dNN; multiplicity-normalized, azimuthally randomized Δ-Betti curves (Δβ0 ⊕ Δβ1, 200 features) classified by TopoPointNet (1D CNN) and XGBoost (BDT).',
			'Stage 2 (Particle-level geometric cut): Tracks inside ML-selected events (score ≥ 0.90) are filtered by dNN ≤ εcut = 0.02 rad, guided by SHAP feature attribution, before re-evaluating F2(M) and φ2.'
		],
		sections: [
			{
				heading: '1. Delaunay sub-level-set filtration and Δ-Betti fingerprints',
				summary:
					'Sweeping the nearest-neighbor activation scale ε from 0 to 0.5 rad tracks how connected components (β0) and 1D loops (β1) evolve as dense critical clusters emerge ahead of the uniform thermal bulk.',
				bullets: [
					'At small ε, tightly packed Lévy-walk clusters activate and merge early, while diffuse thermal tracks only connect at larger scales (Fig. 1).',
					'Normalizing by track multiplicity N and subtracting five azimuthally randomized copies isolates dynamical geometry in Δβ0(ε): pure EPOS stays flat near zero, while EPOS+CMC exhibits a sharp negative dip near ε ≈ 0.015–0.02 rad (Fig. 2).'
				],
				figures: [
					{
						src: '/papers/topological-spatial-fluctuations/filtration-evolution.webp',
						alt: 'Delaunay sub-level-set filtration evolution in eta-phi phase space at epsilon = 0.00, 0.05, 0.09, and 0.15 with Betti numbers beta0 and beta1',
						code: 'Fig. 1',
						size: 'wide',
						caption:
							'Evolution of the periodic Delaunay sub-level-set complex in (η, φ) at ε = 0.00, 0.05, 0.09, and 0.15 rad with corresponding connected-component (β0) and loop (β1) counts.'
					},
					{
						src: '/papers/topological-spatial-fluctuations/delta-betti0.webp',
						alt: 'Azimuthally randomized baseline beta0_rand/N and dynamical residual delta beta0/N comparing EPOS background and EPOS+CMC signal at 5% injection',
						code: 'Fig. 2',
						caption:
							'Azimuthally randomized baseline β0(rand)(ε)/N (top) and residual Δβ0(ε)/N (bottom) at λ = 5%. Pure EPOS remains consistent with zero while EPOS+CMC shows a clear negative dip near ε ≈ 0.015–0.02 rad.'
					}
				]
			},
			{
				heading: '2. Architecture-independent ML discrimination (TPN & BDT)',
				summary:
					'Training both a 1D convolutional network (TopoPointNet) and gradient-boosted decision trees (XGBoost BDT) exclusively on the 200-step Δ-Betti curves tests whether discrimination originates from genuine topological structure.',
				bullets: [
					'At λ = 5%, both models achieve nearly identical strong discrimination: TopoPointNet reaches AUC = 0.9385 and BDT reaches AUC = 0.9544, with strict train/test overlap.',
					'Imposing a high-purity event threshold (score ≥ 0.90) rejects over 95% of pure thermal EPOS4 background while retaining 20–30% of signal events.',
					'SHAP attribution on the BDT peaks at ε ≈ 0.02 rad for |Δβ0| and ε ≈ 0.04–0.05 rad for |Δβ1|, identifying the characteristic cluster scale directly from data.'
				],
				figures: [
					{
						src: '/papers/topological-spatial-fluctuations/roc-lambda05.webp',
						alt: 'ROC curves at 5% signal fraction comparing TopoPointNet (AUC 0.9385) and XGBoost BDT (AUC 0.9544)',
						code: 'Fig. 3',
						caption:
							'Receiver Operating Characteristic (ROC) curves at λ = 5% comparing TopoPointNet (AUC = 0.9385) and XGBoost BDT (AUC = 0.9544).'
					}
				]
			},
			{
				heading: '3. Restoring scale-invariant scaling and the intermittency index φ2',
				summary:
					'Event-level selection alone still leaves 95% background tracks inside each chosen event; adding the SHAP-guided track cut (dNN ≤ 0.02 rad) strips the diffuse thermal bulk and restores power-law scaling.',
				bullets: [
					'Unfiltered 5% EPOS+CMC events yield a heavily diluted slope (φ2 = 0.3890 ± 0.0005), while pure EPOS sits flat at φ2 = 0.0003 ± 0.0001.',
					'Applying the full two-stage pipeline (ML score ≥ 0.90 and εcut ≤ 0.02 rad) recovers φ2 = 0.7276 ± 0.0014, closely matching the pure CMC reference (φ2 = 0.7524 ± 0.0003).',
					'Applying the same εcut ≤ 0.02 rad filter to pure CMC yields φ2 = 0.7518 ± 0.0003, verifying that the geometric filter preserves intrinsic critical scaling without distortion.'
				],
				figures: [
					{
						src: '/papers/topological-spatial-fluctuations/recovered-phi2.webp',
						alt: 'Linear fits of ln F2(M) vs ln(M^2) comparing pure CMC, EPOS background, unfiltered 5% mixture, and two-stage topologically filtered samples',
						code: 'Fig. 4',
						size: 'compact',
						caption:
							'Power-law fits to ln F2(M) versus ln(M²) across pure CMC, EPOS background, unfiltered 5% EPOS+CMC, and filtered samples. The two-stage pipeline (εcut ≤ 0.02 rad) restores φ2 = 0.7276 ± 0.0014.'
					}
				]
			}
		],
		conclusions: [
			'Multiplicity-normalized, azimuthally randomized Δ-Betti curves isolate dense, scale-invariant cluster topology even when critical tracks represent only 5% of final-state multiplicity.',
			'Close agreement between TopoPointNet (AUC 0.9385) and XGBoost BDT (AUC 0.9544) demonstrates that discriminating power is intrinsic to the event topology rather than model architecture.',
			'Combining high-purity event classification with a SHAP-motivated nearest-neighbor density filter (dNN ≤ 0.02 rad) recovers φ2 = 0.7276 ± 0.0014 without biasing pure critical scaling.',
			'Future steps before experimental ALICE Run 3 deployment include full detector-response studies (track merging/splitting at small angular separation) and tests with dynamic Successive Contraction and Randomization (SCR) events.'
		]
	}
];

export const paperHighlightSlugs = paperHighlights.map((paper) => paper.slug);

export function getPaperHighlight(slug: string): PaperHighlight | undefined {
	return paperHighlights.find((paper) => paper.slug === slug);
}
