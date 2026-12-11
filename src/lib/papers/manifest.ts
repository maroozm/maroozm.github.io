export type PaperHighlightManifestEntry = {
	slug: string;
	shortTitle: string;
	seoDescription: string;
};

export const paperHighlightManifest: PaperHighlightManifestEntry[] = [
	{
		slug: 'epos4-pythia8-intermittency',
		shortTitle: 'Intermittency & Fractals in EPOS4 and PYTHIA8',
		seoDescription:
			'Highlights and main plots from Haider, Gupta, Malik et al. (EPJ Plus 2026) comparing intermittency, Rényi fractal dimensions, and F-scaling in EPOS4 and PYTHIA8 Pb–Pb collisions at 5.02 TeV.'
	},
	{
		slug: 'epos4-soft-qgp-scaling',
		shortTitle: 'Soft QGP Scaling Across Pb–Pb, Xe–Xe, and O–O in EPOS4',
		seoDescription:
			'Highlights and main plots from Malik et al. (Phys. Rev. C 2026) studying system-size scaling of identified yields, event-by-event pT fluctuations, and anisotropic flow across Pb–Pb, Xe–Xe, and O–O in EPOS4.'
	},
	{
		slug: 'epos4-identified-production',
		shortTitle: 'Identified Hadron Production in Pb–Pb & Xe–Xe with EPOS4',
		seoDescription:
			'Highlights and main plots from Bhagat, Malik, Bhasin, and Ashraf (J. Phys. G 2026) comparing EPOS4 identified hadron production in Pb–Pb and Xe–Xe collisions against ALICE data.'
	},
	{
		slug: 'topological-spatial-fluctuations',
		shortTitle: 'Topological Analysis of Scale-Invariant Fluctuations',
		seoDescription:
			'Highlights and main plots from Malik et al. (arXiv:2608.08259, under review), presenting a two-stage persistent homology and machine learning pipeline to recover diluted critical intermittency signals in Pb–Pb collisions.'
	}
];

export const paperHighlightSlugs = paperHighlightManifest.map((entry) => entry.slug);
