import { paperHighlightManifest } from './papers/manifest.ts';

type SeoConfig = {
	title: string;
	description: string;
	path: string;
	image: string;
};

const origin = 'https://maroozm.github.io';

const defaultSeo: SeoConfig = {
	title: 'Salman K Malik',
	description:
		'Experimental high-energy physicist (ALICE Collaboration, CERN) working on heavy-ion collisions, QGP fluctuations, and physics analysis workflows.',
	path: '/',
	image: '/og/home.png'
};

const seoByPath: Record<string, SeoConfig> = {
	'/': defaultSeo,
	'/phd': {
		title: 'PhD Work · Salman K Malik',
		description:
			'Event-by-event intermittency and local multiplicity fluctuations in Pb–Pb collisions at 5.02 TeV with ALICE.',
		path: '/phd',
		image: '/og/home.png'
	},
	'/papers': {
		title: 'Research Papers · Salman K Malik',
		description:
			'Journal articles, conference proceedings, and preprints by Salman Khurshid Malik on heavy-ion collisions, intermittency, soft QGP scaling, and topological data analysis.',
		path: '/papers',
		image: '/og/home.png'
	},
	...Object.fromEntries(
		paperHighlightManifest.map((paper) => [
			`/papers/${paper.slug}`,
			{
				title: `${paper.shortTitle} · Salman K Malik`,
				description: paper.seoDescription,
				path: `/papers/${paper.slug}`,
				image: '/og/home.png'
			}
		])
	),
	'/trd': {
		title: 'TRD Service Work · Salman K Malik',
		description:
			'Overview of the ALICE Transition Radiation Detector (TRD), the Run 3 O2 Quality Control framework, and Tracking/PulseHeight QC monitoring tasks developed during PhD service work.',
		path: '/trd',
		image: '/og/home.png'
	},
	'/background': {
		title: 'Background · Salman K Malik',
		description:
			'Academic background of Salman Khurshid Malik: education, experience, conferences, schools, events, and fellowships.',
		path: '/background',
		image: '/og/home.png'
	},
	'/setup': {
		title: 'My Setup · Salman K Malik',
		description:
			'Daily environment: Superlogical Rex with Cascadia Code font and GitHub Dark theme, Ardia browser, Antigravity (Gemini Neon), and OpenCode (DeepSeek 4.1 Flash).',
		path: '/setup',
		image: '/og/home.png'
	},
	'/activity': {
		title: 'Commit Activity · Salman K Malik',
		description:
			'Rolling 6-month GitHub commit activity for Salman K Malik across public and private repositories, automatically ranking the top 5 active repositories every 12 hours.',
		path: '/activity',
		image: '/og/home.png'
	},
	'/og': {
		title: 'Salman K Malik',
		description: defaultSeo.description,
		path: '/og',
		image: '/og/home.png'
	}
};

export function getSeo(pathname: string) {
	const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
	return seoByPath[normalized] ?? defaultSeo;
}

export function absoluteUrl(path: string) {
	return new URL(path, origin).toString();
}
