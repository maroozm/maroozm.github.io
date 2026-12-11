import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { parse } from 'svelte/compiler';
import { localizedPagePaths } from '../src/lib/i18n/config.ts';
import { paperHighlightSlugs } from '../src/lib/papers/manifest.ts';
import { getSeo } from '../src/lib/seo.ts';

const catalogPath = 'src/lib/i18n/locales/en.json';
const metadataPath = 'src/lib/i18n/locales/en.metadata.json';
const catalog = JSON.parse(readFileSync(catalogPath, 'utf8'));
const metadata = JSON.parse(readFileSync(metadataPath, 'utf8'));
const discovered = new Set();
const context =
	"Salman Khurshid Malik's personal academic website (experimental high-energy physics, ALICE Collaboration at CERN). Concise, technical voice. Preserve physics terminology, identifiers, and formatting placeholders exactly.";
const fields = new Set([
	'description',
	'title',
	'alt',
	'note',
	'logoAlt',
	'category',
	'label',
	'subtitle',
	'summary',
	'tags',
	'pros',
	'cons'
]);
function add(value, file) {
	if (typeof value !== 'string' || !value.trim()) return;
	const text = value.replace(/\s+/g, ' ').trim();
	const key = `m_${createHash('sha256').update(text).digest('hex').slice(0, 12)}`;
	discovered.add(key);
	catalog[key] ??= text;
	metadata[key] ??= { context: `${context} Source: ${file}` };
}
function walk(node, file) {
	if (!node || typeof node !== 'object') return;
	if (node.type === 'CallExpression' && node.callee.name === 'tr')
		add(node.arguments[0]?.value, file);
	if (node.type === 'Property' && fields.has(node.key.name)) add(node.value.value, file);
	if (node.type === 'Attribute' && node.name === 'label') add(node.value?.[0]?.data, file);
	for (const [key, value] of Object.entries(node)) {
		if (['loc', 'css'].includes(key)) continue;
		if (Array.isArray(value)) value.forEach((child) => walk(child, file));
		else if (value && typeof value === 'object') walk(value, file);
	}
}
for (const file of readdirSync('src', { recursive: true }).filter((file) =>
	file.endsWith('.svelte')
)) {
	walk(parse(readFileSync(`src/${file}`, 'utf8'), { modern: true }), file);
}
for (const path of [
	...localizedPagePaths,
	...paperHighlightSlugs.map((slug) => `/papers/${slug}`),
	'/og'
]) {
	const { title, description } = getSeo(path);
	add(title, 'src/lib/seo.ts');
	add(description, 'src/lib/seo.ts');
}
writeFileSync(catalogPath, JSON.stringify(catalog, null, '\t') + '\n');
writeFileSync(metadataPath, JSON.stringify(metadata, null, '\t') + '\n');
console.log(`Found ${discovered.size} source messages.`);
const unmatched = Object.keys(catalog).filter((key) => !discovered.has(key));
if (unmatched.length) {
	console.log(`Preserved ${unmatched.length} catalog entries without a discovered source:`);
	for (const key of unmatched) console.log(`  ${key}: ${catalog[key]}`);
}
