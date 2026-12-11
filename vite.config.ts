import { locales, localizedPagePaths, withLocale } from './src/lib/i18n/config.ts';
import { paperHighlightSlugs } from './src/lib/papers/manifest.ts';
import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { sveltekit } from '@sveltejs/kit/vite';
import { svelteDevtools } from '@sveltejs/vite-devtools-svelte';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

// app.html's inline theme script runs before hydration, so CSP must allow it by hash.
const themeScript = readFileSync('src/app.html', 'utf8').match(/<script>([\s\S]*?)<\/script>/)?.[1];
if (themeScript === undefined) throw new Error('Inline theme script not found in src/app.html');
const themeScriptHash =
	`sha256-${createHash('sha256').update(themeScript).digest('base64')}` as const;

const staticLocalizedPaths: `/${string}`[] = [
	...localizedPagePaths,
	...paperHighlightSlugs.map((slug): `/${string}` => `/papers/${slug}`)
];

export default defineConfig({
	devtools: { apply: 'serve' },
	plugins: [
		svelteDevtools(),
		sveltekit({
			preprocess: vitePreprocess(),
			compilerOptions: { experimental: { async: true } },
			adapter: adapter({
				pages: 'build',
				assets: 'build',
				fallback: '404.html'
			}),

			csp: {
				mode: 'auto',
				directives: {
					'default-src': ['self'],
					'base-uri': ['self'],
					'connect-src': ['self', 'blob:'],
					'font-src': ['self'],
					'form-action': ['self'],
					'img-src': ['self', 'data:', 'blob:'],
					'object-src': ['none'],
					'script-src': ['self', themeScriptHash],
					'style-src-elem': ['self'],
					'style-src-attr': ['unsafe-inline']
				}
			},
			prerender: {
				crawl: false,
				entries: [
					'/og',
					'/sitemap.xml',
					...staticLocalizedPaths,
					...locales.flatMap((locale) =>
						staticLocalizedPaths.map((path) => withLocale(path, locale))
					)
				]
			}
		}),
		tailwindcss()
	]
});
