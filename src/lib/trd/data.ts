export type TrdFigure = {
	src: string;
	alt: string;
	caption: string;
	code: string;
	size?: 'compact' | 'standard';
};

export type TrdCodeLink = {
	label: string;
	path: string;
	href: string;
	detail: string;
};

export type TrdReference = {
	authors: string;
	title: string;
	venue: string;
	href: string;
};

export const trdFigures = {
	crossSection: {
		src: '/trd/alice-trd-cross-section.webp',
		alt: 'Schematic cross-section of the ALICE central barrel showing the 18 TRD supermodules surrounding the TPC',
		code: 'Fig. 1',
		size: 'compact',
		caption:
			'Cross-section of the ALICE central barrel perpendicular to the LHC beam axis showing the 18 TRD supermodules (yellow) outside the TPC, with three stacks omitted in front of PHOS.'
	},
	principlePair: [
		{
			src: '/trd/trd-working-principle.webp',
			alt: 'Diagram of a TRD readout chamber showing the 4.7 cm radiator, 3.0 cm drift region, 0.7 cm amplification region, and ionization paths for a pion and an electron emitting transition radiation',
			code: 'Fig. 2a',
			caption:
				'Ionization geometry inside a single TRD chamber: both pions and electrons ionize the Xe/CO2 gas, while high-γ electrons emit forward X-ray transition radiation absorbed near the radiator entrance.'
		},
		{
			src: '/trd/trd-pulse-height-principle.webp',
			alt: 'Measured average pulse height versus drift time for 2 GeV/c pions and electrons with and without transition radiation',
			code: 'Fig. 2b',
			caption:
				'Average pulse height versus drift arrival time at p = 2 GeV/c. Amplification-region ionization forms the early peak, while transition radiation absorbed at the start of the drift region produces the late peak.'
		}
	],
	trackingCountPair: [
		{
			src: '/trd/qc-matched-tracks.webp',
			alt: 'ALICE Run 3 TRD QC histogram of the number of matched TRD tracks per event in Pb-Pb collisions at 5.36 TeV',
			code: 'Fig. 3a',
			caption:
				'Number of matched TRD tracks (ITS–TPC–TRD) monitored via TrackingTask in Run 3 Pb–Pb collisions at √sNN = 5.36 TeV (LHC24ar, Run 559903).'
		},
		{
			src: '/trd/qc-tracklets-per-track.webp',
			alt: 'ALICE Run 3 TRD QC histogram of the number of TRD tracklets per matched track across 3 to 6 layers',
			code: 'Fig. 3b',
			caption:
				'Distribution of TRD tracklets attached per matched track (spanning 3 to 6 detector layers) used to monitor layer-by-layer matching efficiency.'
		}
	],
	trackingKinematicsPair: [
		{
			src: '/trd/qc-track-pt.webp',
			alt: 'Transverse momentum distribution of TRD-matched ITS-TPC tracks in Run 3 Pb-Pb collisions at 5.36 TeV',
			code: 'Fig. 4a',
			caption:
				'Transverse momentum (pT) spectrum of ITS–TPC–TRD matched tracks monitored online in AliQCG.'
		},
		{
			src: '/trd/qc-chamber-map.webp',
			alt: 'Two-dimensional eta versus phi map of matched TRD tracks showing the 18 supermodules and 5-stack chamber acceptance',
			code: 'Fig. 4b',
			caption:
				'Chamber-wise (η, φ) distribution of matched TRD tracks showing the 18 supermodules and 5 longitudinal stacks, making inactive or masked chambers immediately visible.'
		}
	],
	pulseHeightPair: [
		{
			src: '/trd/qc-pulse-height.webp',
			alt: 'Average TRD pulse height in ADC counts versus drift timebin for matched ITS-TPC-TRD tracks with vertical reference lines at timebins 1 and 5',
			code: 'Fig. 5a',
			caption:
				'Average pulse height (mPulseHeightpro) versus drift timebin for ITS–TPC matched TRD tracks, with vertical markers delineating the configurable amplification peak window (timebins 1–5).'
		},
		{
			src: '/trd/qc-pulse-height-chambers.webp',
			alt: 'Two-dimensional chamber-by-chamber TRD pulse height versus timebin across 540 chamber indices',
			code: 'Fig. 5b',
			caption:
				'Chamber-wise pulse height profile (mPulseHeightperchamber) across 540 chamber indices and 30 timebins, monitoring gain stability, drift timing, and empty/masked chambers.'
		}
	]
} satisfies {
	crossSection: TrdFigure;
	principlePair: TrdFigure[];
	trackingCountPair: TrdFigure[];
	trackingKinematicsPair: TrdFigure[];
	pulseHeightPair: TrdFigure[];
};

export const qcPipelineComponents = [
	{
		name: 'Data Sampling',
		detail:
			'Selects and dispatches subsets of the data stream according to configurable policies (pseudo-random sampling, size filters, or custom rules) using reconfigurable Dispatchers on processing nodes.'
	},
	{
		name: 'QC Tasks & Mergers',
		detail:
			'Detector-specific C++ algorithms running on First Level Processors (FLPs), Event Processing Nodes (EPNs), or dedicated QC servers. Partial ROOT histograms (Monitor Objects) from parallel instances are combined by Mergers.'
	},
	{
		name: 'Checkers & Aggregators',
		detail:
			'Automated quality checks run on published Monitor Objects to produce Quality Objects, which Aggregators roll up into subsystem-level status indicators.'
	},
	{
		name: 'Repository, Post-processing & AliQCG',
		detail:
			'Monitor and Quality Objects are archived in the QC repository for asynchronous trending or end-of-run post-processing, and inspected live by shift crews and experts through the JSROOT-based AliQCG web interface.'
	}
] as const;

export const trdCodeLinks: TrdCodeLink[] = [
	{
		label: 'TrackingTask.cxx',
		path: 'Modules/TRD/src/TrackingTask.cxx',
		href: 'https://github.com/AliceO2Group/QualityControl/blob/master/Modules/TRD/src/TrackingTask.cxx',
		detail:
			'C++ implementation of the Run 3 TRD tracking QC task (ITS–TPC, TPC–TRD, and ITS–TPC–TRD track selection, kinematic histograms, tracklet counts, and chamber-wise maps).'
	},
	{
		label: 'TrackingTask.h',
		path: 'Modules/TRD/include/TRD/TrackingTask.h',
		href: 'https://github.com/AliceO2Group/QualityControl/blob/master/Modules/TRD/include/TRD/TrackingTask.h',
		detail:
			'Class interface and histogram definitions for o2::quality_control_modules::trd::TrackingTask.'
	},
	{
		label: 'PulseHeightTrackMatch.cxx',
		path: 'Modules/TRD/src/PulseHeightTrackMatch.cxx',
		href: 'https://github.com/AliceO2Group/QualityControl/blob/master/Modules/TRD/src/PulseHeightTrackMatch.cxx',
		detail:
			'C++ implementation of the matched-track pulse height QC task (co-authored with Vikash Sumberia), publishing average and per-chamber drift-time profiles.'
	},
	{
		label: 'PulseHeightTrackMatch.h',
		path: 'Modules/TRD/include/TRD/PulseHeightTrackMatch.h',
		href: 'https://github.com/AliceO2Group/QualityControl/blob/master/Modules/TRD/include/TRD/PulseHeightTrackMatch.h',
		detail:
			'Class interface and configurable peak/drift region parameters for PulseHeightTrackMatch.'
	},
	{
		label: 'ALICE O2 TRD QC Module',
		path: 'AliceO2Group/QualityControl/Modules/TRD',
		href: 'https://github.com/AliceO2Group/QualityControl/tree/master/Modules/TRD',
		detail: 'Full TRD module directory inside the ALICE O2 QualityControl repository.'
	},
	{
		label: 'ALICE Quality Control GUI (AliQCG)',
		path: 'ali-qcg.cern.ch',
		href: 'https://ali-qcg.cern.ch/',
		detail:
			'CERN web interface used by shift crews and detector experts to inspect live QC histograms.'
	}
];

export const trdReferences: TrdReference[] = [
	{
		authors: 'ALICE Collaboration',
		title: 'The ALICE Transition Radiation Detector: construction, operation, and performance',
		venue: 'Nucl. Instrum. Meth. A 881, 88–127 (2018)',
		href: 'https://doi.org/10.1016/j.nima.2017.09.028'
	},
	{
		authors: 'ALICE Collaboration',
		title: 'The ALICE O2 data quality control system',
		venue: 'EPJ Web Conf. 245, 01027 (2020)',
		href: 'https://doi.org/10.1051/epjconf/202024501027'
	},
	{
		authors: 'M. O. Schmidt',
		title: 'Space-point calibration of the ALICE TPC with track residuals',
		venue: 'EPJ Web Conf. 245, 01003 (2020)',
		href: 'https://doi.org/10.1051/epjconf/202024501003'
	}
];
