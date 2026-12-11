<script lang="ts">
	import { tr } from '#lib/i18n/index.ts';
	import SocialIcon from './SocialIcon.svelte';

	const links = [
		{
			href: 'mailto:skhmalik07@gmail.com',
			label: 'skhmalik07',
			title: 'skhmalik07@gmail.com',
			ariaLabel: 'Gmail: skhmalik07@gmail.com',
			icon: 'gmail',
			external: false
		},
		{
			href: 'mailto:salman.khurshid.malik@cern.ch',
			label: 'salman@cern.ch',
			title: 'salman.khurshid.malik@cern.ch',
			ariaLabel: 'CERN email: salman.khurshid.malik@cern.ch',
			icon: 'cern',
			external: false
		},
		{
			href: 'https://github.com/maroozm',
			label: 'maroozm',
			title: 'https://github.com/maroozm',
			ariaLabel: 'GitHub: maroozm',
			icon: 'github',
			external: true
		},
		{
			href: 'https://orcid.org/0000-0003-0311-9552',
			label: '0000-0003-0311-9552',
			title: 'https://orcid.org/0000-0003-0311-9552',
			ariaLabel: 'ORCID: 0000-0003-0311-9552',
			icon: 'orcid',
			external: true
		},
		{
			href: 'https://inspirehep.net/authors/1928890',
			label: '1928890',
			title: 'https://inspirehep.net/authors/1928890',
			ariaLabel: 'INSPIRE-HEP: 1928890',
			icon: 'inspire',
			external: true
		}
	] as const;
</script>

<nav class="primary-social-links" aria-label={tr('Social')}>
	<ul class="primary-social-links__list">
		{#each links as link (link.href)}
			<li>
				<a
					href={link.href}
					target={link.external ? '_blank' : undefined}
					rel={link.external ? 'noopener noreferrer' : undefined}
					title={link.title}
					aria-label={link.ariaLabel}
					class="primary-social-link"
				>
					<span class="primary-social-link__icon" aria-hidden="true">
						<SocialIcon name={link.icon} />
					</span>
					<span class="primary-social-link__label">{link.label}</span>
				</a>
			</li>
		{/each}
	</ul>
</nav>

<style lang="postcss">
	@reference 'tailwindcss';

	.primary-social-links {
		@apply mt-2 mb-6;
	}

	.primary-social-links__list {
		@apply m-0 flex list-none flex-wrap items-center gap-x-5 gap-y-2.5 p-0;
	}

	.primary-social-link {
		@apply inline-flex items-center gap-1.5 text-sm whitespace-nowrap transition-colors;
		color: var(--color-text-subtle);
		text-decoration: none;
		border-bottom: 1px solid transparent;
	}

	.primary-social-link:hover {
		color: var(--color-link-hover);
		border-bottom-color: var(--color-link-hover);
	}

	.primary-social-link:focus-visible {
		outline: 1px solid var(--color-focus);
		outline-offset: 3px;
	}

	.primary-social-link__icon {
		@apply flex h-4 w-4 shrink-0 items-center justify-center;
	}

	.primary-social-link__icon :global(svg) {
		@apply h-full w-full;
	}

	.primary-social-link__label {
		@apply leading-none;
	}
</style>
