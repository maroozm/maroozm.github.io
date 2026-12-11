<script lang="ts">
	import SocialIcon from './SocialIcon.svelte';

	const links = [
		{
			icon: 'gmail',
			href: 'mailto:skhmalik07@gmail.com',
			label: 'Gmail: skhmalik07@gmail.com',
			external: false
		},
		{
			icon: 'cern',
			href: 'mailto:salman.khurshid.malik@cern.ch',
			label: 'CERN email: salman.khurshid.malik@cern.ch',
			external: false
		},
		{
			icon: 'github',
			href: 'https://github.com/maroozm',
			label: 'GitHub: maroozm',
			external: true
		},
		{
			icon: 'orcid',
			href: 'https://orcid.org/0000-0003-0311-9552',
			label: 'ORCID: 0000-0003-0311-9552',
			external: true
		},
		{
			icon: 'inspire',
			href: 'https://inspirehep.net/authors/1928890',
			label: 'INSPIRE-HEP: 1928890',
			external: true
		}
	] as const;
</script>

<div class="flex items-center justify-center space-x-6 pb-8">
	{#each links as link (link.href)}
		<a
			href={link.href}
			target={link.external ? '_blank' : undefined}
			rel={link.external ? 'noopener noreferrer' : undefined}
			title={link.label}
			class="social-link"
		>
			<div class="svg-container"><SocialIcon name={link.icon} /></div>
			<span class="sr-only">{link.label}</span>
		</a>
	{/each}
</div>

<style lang="postcss">
	@reference 'tailwindcss';

	.svg-container {
		@apply flex h-6 w-6 items-center justify-center;
		pointer-events: none;
	}

	.svg-container :global(svg) {
		@apply h-full w-full;
		max-width: 100%;
		max-height: 100%;
	}
</style>
