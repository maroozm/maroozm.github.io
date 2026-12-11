export type TimelineEntry = {
	period: string;
	title: string;
	place: string;
	detail?: string;
	linkLabel?: string;
	linkHref?: string;
};

export type ConferenceEntry = {
	year: string;
	event: string;
	location: string;
	format: string;
	title?: string;
};

export const experienceEntries: TimelineEntry[] = [
	{
		period: '2025–present',
		title: 'Project Associate–I',
		place: 'Department of Physics, University of Jammu',
		detail: 'Indian participation in the ALICE Experiment at CERN.'
	}
];

export const educationEntries: TimelineEntry[] = [
	{
		period: 'Dec 2019–Nov 2025',
		title: 'Ph.D. in Physics',
		place: 'Department of Physics, University of Jammu, J&K, India',
		detail:
			'Supervisor: Prof. Ramni Gupta. Thesis on event-by-event local fluctuations in multiparticle production at ALICE.',
		linkLabel: 'doi:10.17181/z14gt-sxp15',
		linkHref: 'https://doi.org/10.17181/z14gt-sxp15'
	},
	{
		period: '2017–2019',
		title: 'M.Phil. in Physics',
		place: 'Department of Physics, University of Jammu, J&K, India',
		detail:
			'Supervisor: Prof. Ramni Gupta. Multiplicity fluctuation study using the EPOS3 event generator.'
	},
	{
		period: '2013–2015',
		title: 'M.Sc. in Physics',
		place: 'HNB Garhwal University (BFIT, Dehradun), Uttarakhand, India',
		detail: 'CGPA: 7.94/10. Specialization in Condensed Matter Physics.'
	},
	{
		period: '2009–2013',
		title: 'B.Sc.',
		place: 'University of Jammu (GDC, Kishtwar), J&K, India',
		detail: '68.78%. Subjects: Physics, Computer Applications, Mathematics, English.'
	},
	{
		period: '2007–2009',
		title: '12th (JKBOSE)',
		place: 'Govt. HSS Boys, Kishtwar, J&K, India',
		detail: '72%. Subjects: Physics, Chemistry, Biology, Mathematics, English.'
	}
];

export const conferenceEntries: ConferenceEntry[] = [
	{
		year: '2025',
		event: 'National Conference on Advances in Applied Physical Sciences (NCAAPS 2025)',
		location: 'Jammu, India',
		format: 'Poster (corresponding author)',
		title: 'Charged particle production in O–O collisions at √sNN = 5.02 TeV with EPOS4'
	},
	{
		year: '2023',
		event: '67th DAE Symposium on Nuclear Physics (DAE NPSYMP 2023)',
		location: 'IIT Indore, India',
		format: 'Talk',
		title:
			'Event-by-event local multiplicity fluctuations in charged particle production at the LHC energies with ALICE'
	},
	{
		year: '2023',
		event:
			'XXXth International Conference on Ultra-relativistic Nucleus-Nucleus Collisions (Quark Matter 2023)',
		location: 'Houston, Texas, USA',
		format: 'Poster',
		title:
			'Event-by-event local multiplicity fluctuations in charged particle production at the LHC energies with ALICE'
	},
	{
		year: '2022',
		event: 'Large Hadron Collider Physics Conference (LHCP 2022)',
		location: 'Taiwan',
		format: 'Poster',
		title:
			'Intermittency analysis of charged hadrons generated in Pb–Pb collisions at √sNN = 2.76 TeV and 5.02 TeV using PYTHIA8/Angantyr'
	},
	{
		year: '2022',
		event: '51st International Symposium on Multiparticle Dynamics (ISMD 2022)',
		location: 'Pitlochry, Scotland',
		format: 'Poster',
		title:
			'Intermittency analysis of charged hadrons generated in Pb–Pb collisions at √sNN = 2.76 TeV and 5.02 TeV using PYTHIA8/Angantyr'
	},
	{
		year: '2022',
		event: 'Hampton University Graduate Studies Program (HUGS 2022)',
		location: 'Jefferson Lab, USA',
		format: 'Poster',
		title:
			'Intermittency analysis of charged hadrons generated in Pb–Pb collisions at √sNN = 2.76 TeV and 5.02 TeV using PYTHIA8/Angantyr'
	},
	{
		year: '2019',
		event: 'National Science Congress 2019',
		location: 'Department of Physics, University of Jammu',
		format: 'Poster presentation'
	},
	{
		year: '2018',
		event: 'DAE Symposium on Nuclear Physics (DAE NPSYMP 2018)',
		location: 'BARC, Mumbai, India',
		format: 'Poster presentation'
	}
];

export const schoolsParticipated = [
	'HEP Graduate Workshop (2021)',
	'LISHEP (2021)',
	'RAPID (2021)',
	'HUGS (2022)',
	'Software Basics Workshop',
	'ALICE-India Collaboration Meetings (Jammu 2017, Kolkata 2019, Jammu 2023)'
] as const;

export const eventsOrganized = [
	{
		year: '2024',
		title: 'National Space Day',
		detail: 'Department of Physics, University of Jammu.'
	},
	{
		year: '2023',
		title: 'ALICE-India Collaboration Meeting',
		detail: 'Department of Physics, University of Jammu.'
	},
	{
		year: '2021–2022',
		title: 'ALICE Masterclasses (February 2021, February 2022, March 2022)',
		detail: 'Department of Physics, University of Jammu. Worked in coordination and as a tutor.'
	},
	{
		year: '2021',
		title:
			'RAPID 2021: Workshop on Advanced Radiation Detector and Instrumentation in Nuclear and Particle Physics',
		detail: 'Department of Physics, University of Jammu.'
	}
] as const;

export const awardEntries: TimelineEntry[] = [
	{
		period: '2023–2025',
		title: 'Project Fellowship',
		place: 'Department of Physics, University of Jammu',
		detail: 'Indian participation in the ALICE Experiment at CERN.'
	},
	{
		period: '2018–2019',
		title: 'Jammu University Student Fellowship',
		place: 'University of Jammu'
	},
	{
		period: '2016',
		title: 'JKSET (Jammu & Kashmir State Eligibility Test)',
		place: 'Eligibility for Assistant Professor in Physics'
	}
];
