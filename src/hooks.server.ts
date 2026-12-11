import type { Handle } from '@sveltejs/kit/hooks';
import { routeLocale } from '#lib/i18n/config.ts';

export const handle: Handle = ({ event, resolve }) => {
	const locale = routeLocale(event.params.lang);
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%site.locale%', locale)
	});
};
