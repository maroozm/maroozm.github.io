<script lang="ts" module>
	export type JournalLogoId =
		'epjp' | 'prc' | 'npa' | 'jpg' | 'ahep' | 'scipost' | 'dae' | 'jspc' | 'arxiv';

	export const journalLogoLabels: Record<JournalLogoId, string> = {
		epjp: 'The European Physical Journal Plus',
		prc: 'Physical Review C',
		npa: 'Nuclear Physics A',
		jpg: 'Journal of Physics G',
		ahep: 'Advances in High Energy Physics',
		scipost: 'SciPost Physics Proceedings',
		dae: 'DAE Symposium on Nuclear Physics',
		jspc: 'Journal of Subatomic Particles and Cosmology',
		arxiv: 'arXiv Preprint'
	};
</script>

<script lang="ts">
	let { journal }: { journal: JournalLogoId } = $props();
</script>

<span class="journal-badge" title={journalLogoLabels[journal]} aria-hidden="true">
	{#if journal === 'epjp'}
		<!-- European Physical Journal Plus -->
		<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
			<rect
				x="0.75"
				y="0.75"
				width="30.5"
				height="30.5"
				fill="none"
				stroke="currentColor"
				stroke-width="1.25"
				opacity="0.35"
			/>
			<rect x="0.75" y="0.75" width="30.5" height="3.5" fill="currentColor" opacity="0.85" />
			<text
				x="14.5"
				y="22.5"
				text-anchor="middle"
				fill="currentColor"
				font-family="var(--font-family-geist-mono)"
				font-size="9.5"
				font-weight="700"
				letter-spacing="-0.4"
			>
				EPJ
			</text>
			<path
				d="M25.5 11v5M23 13.5h5"
				stroke="currentColor"
				stroke-width="1.6"
				stroke-linecap="square"
			/>
		</svg>
	{:else if journal === 'prc'}
		<!-- APS Physical Review C -->
		<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
			<rect
				x="0.75"
				y="0.75"
				width="30.5"
				height="30.5"
				fill="none"
				stroke="currentColor"
				stroke-width="1.25"
				opacity="0.35"
			/>
			<line x1="4" y1="6" x2="28" y2="6" stroke="currentColor" stroke-width="1.5" />
			<line x1="4" y1="26" x2="28" y2="26" stroke="currentColor" stroke-width="1.5" />
			<text
				x="16"
				y="20.5"
				text-anchor="middle"
				fill="currentColor"
				font-family="var(--font-family-geist)"
				font-size="11"
				font-weight="700"
				letter-spacing="-0.3"
			>
				PRC
			</text>
		</svg>
	{:else if journal === 'npa'}
		<!-- Nuclear Physics A (Elsevier) -->
		<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
			<rect
				x="0.75"
				y="0.75"
				width="30.5"
				height="30.5"
				fill="none"
				stroke="currentColor"
				stroke-width="1.25"
				opacity="0.35"
			/>
			<rect x="0.75" y="0.75" width="3.5" height="30.5" fill="currentColor" opacity="0.85" />
			<text
				x="17.5"
				y="20.5"
				text-anchor="middle"
				fill="currentColor"
				font-family="var(--font-family-geist-mono)"
				font-size="10.2"
				font-weight="700"
				letter-spacing="-0.4"
			>
				NPA
			</text>
		</svg>
	{:else if journal === 'jpg'}
		<!-- Journal of Physics G (IOP Publishing) -->
		<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
			<rect
				x="0.75"
				y="0.75"
				width="30.5"
				height="30.5"
				fill="none"
				stroke="currentColor"
				stroke-width="1.25"
				opacity="0.35"
			/>
			<path d="M4 5.5h8M14 5.5h14" stroke="currentColor" stroke-width="1.6" />
			<text
				x="16"
				y="22.5"
				text-anchor="middle"
				fill="currentColor"
				font-family="var(--font-family-geist)"
				font-size="11"
				font-weight="700"
				letter-spacing="-0.2"
			>
				JPG
			</text>
		</svg>
	{:else if journal === 'ahep'}
		<!-- Advances in High Energy Physics -->
		<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
			<rect
				x="0.75"
				y="0.75"
				width="30.5"
				height="30.5"
				fill="none"
				stroke="currentColor"
				stroke-width="1.25"
				opacity="0.35"
			/>
			<rect
				x="3.5"
				y="3.5"
				width="25"
				height="25"
				fill="none"
				stroke="currentColor"
				stroke-width="0.9"
				opacity="0.45"
			/>
			<text
				x="16"
				y="19.8"
				text-anchor="middle"
				fill="currentColor"
				font-family="var(--font-family-geist-mono)"
				font-size="8.6"
				font-weight="700"
				letter-spacing="-0.3"
			>
				AHEP
			</text>
		</svg>
	{:else if journal === 'scipost'}
		<!-- SciPost Physics Proceedings -->
		<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
			<rect
				x="0.75"
				y="0.75"
				width="30.5"
				height="30.5"
				fill="none"
				stroke="currentColor"
				stroke-width="1.25"
				opacity="0.35"
			/>
			<path
				d="M6.5 6.5H4v19h2.5M25.5 6.5H28v19h-2.5"
				fill="none"
				stroke="currentColor"
				stroke-width="1.5"
			/>
			<text
				x="16"
				y="20.5"
				text-anchor="middle"
				fill="currentColor"
				font-family="var(--font-family-geist)"
				font-size="11.5"
				font-weight="700"
				letter-spacing="-0.3"
			>
				SP
			</text>
		</svg>
	{:else if journal === 'dae'}
		<!-- DAE Symposium on Nuclear Physics -->
		<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
			<rect
				x="0.75"
				y="0.75"
				width="30.5"
				height="30.5"
				fill="none"
				stroke="currentColor"
				stroke-width="1.25"
				opacity="0.35"
			/>
			<circle cx="16" cy="9.5" r="2" fill="currentColor" />
			<ellipse
				cx="16"
				cy="9.5"
				rx="8"
				ry="3"
				fill="none"
				stroke="currentColor"
				stroke-width="1.1"
				opacity="0.75"
			/>
			<text
				x="16"
				y="25.5"
				text-anchor="middle"
				fill="currentColor"
				font-family="var(--font-family-geist-mono)"
				font-size="9.8"
				font-weight="700"
				letter-spacing="-0.2"
			>
				DAE
			</text>
		</svg>
	{:else if journal === 'jspc'}
		<!-- Journal of Subatomic Particles and Cosmology -->
		<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
			<rect
				x="0.75"
				y="0.75"
				width="30.5"
				height="30.5"
				fill="none"
				stroke="currentColor"
				stroke-width="1.25"
				opacity="0.35"
			/>
			<rect x="0.75" y="27.75" width="30.5" height="3.5" fill="currentColor" opacity="0.85" />
			<text
				x="16"
				y="19"
				text-anchor="middle"
				fill="currentColor"
				font-family="var(--font-family-geist-mono)"
				font-size="8.6"
				font-weight="700"
				letter-spacing="-0.3"
			>
				JSPC
			</text>
		</svg>
	{:else}
		<!-- arXiv crossed-ribbon X mark -->
		<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
			<rect
				x="0.75"
				y="0.75"
				width="30.5"
				height="30.5"
				fill="none"
				stroke="currentColor"
				stroke-width="1.25"
				opacity="0.35"
			/>
			<path
				d="M9 7.5 23 24.5M23 7.5 9 24.5"
				fill="none"
				stroke="currentColor"
				stroke-width="2.4"
				stroke-linecap="square"
			/>
			<path
				d="M12.2 15.6c2.2 2.4 5.4 2.4 7.6 0"
				fill="none"
				stroke="var(--color-surface)"
				stroke-width="2.2"
			/>
		</svg>
	{/if}
</span>

<style>
	.journal-badge {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 1.75rem;
		height: 1.75rem;
		flex-shrink: 0;
		background: var(--color-surface);
		color: var(--color-text);
	}

	.journal-badge svg {
		display: block;
		width: 100%;
		height: 100%;
	}
</style>
