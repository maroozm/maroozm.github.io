import { error } from '@sveltejs/kit';
import { locales } from '#lib/i18n/config.ts';
import { getPaperHighlight, paperHighlightSlugs } from '#lib/papers/data.ts';
import type { PageLoad } from './$types';

export const prerender = true;

export const load = (({ params }) => {
	const paper = getPaperHighlight(params.slug);
	if (!paper) {
		error(404, 'Research paper summary not found');
	}
	return { paper };
}) satisfies PageLoad;

export function entries() {
	return locales.flatMap((lang) =>
		paperHighlightSlugs.map((slug) => ({
			lang,
			slug
		}))
	);
}
