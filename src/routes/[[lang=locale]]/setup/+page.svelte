<script lang="ts">
	import CodeSnippet from '#lib/components/CodeSnippet.svelte';
	import SocialLinks from '#lib/components/SocialLinks.svelte';
	import { localizePath } from '#lib/i18n/index.ts';

	const rexTerminalConfig = `font-family = Cascadia Code
font-size = 11.5
font-thicken = true
font-thicken-strength = 240
macos-titlebar-style = tabs
clipboard-paste-protection = false
copy-on-select = clipboard
initial-command = /bin/zsh
cursor-style = block
window-padding-x = 11,3
window-padding-y = 2,20
theme = dark:githubdarkdefault,light:zed-onelight
adjust-cursor-thickness = 16`;

	const githubDarkTheme = `# GitHub Dark Default for Ghostty
palette = 0=#2F3742
palette = 1=#FF7B72
palette = 2=#3FB950
palette = 3=#D29922
palette = 4=#58A6FF
palette = 5=#BE8FFF
palette = 6=#39C5CF
palette = 7=#F0F6FC
palette = 8=#656C76
palette = 9=#FFA198
palette = 10=#56D364
palette = 11=#E3B341
palette = 12=#79C0FF
palette = 13=#D2A8FF
palette = 14=#56D4DD
palette = 15=#FFFFFF
background = 0D1117
foreground = F0F6FC
selection-background = 21436F
selection-foreground = F0F6FC
cursor-color = 4493F8`;

	const rexScreenshot = {
		src: '/setup/rex-setup.webp',
		alt: 'Superlogical Rex terminal window running Neovim on a ROOT C++ file with Cascadia Code font and GitHub Dark Default theme',
		caption: 'Superlogical Rex running Neovim with Cascadia Code and the GitHub Dark Default theme.'
	} as const;

	const aiTools = [
		{
			name: 'Antigravity',
			href: 'https://antigravity.google/',
			model: 'Gemini Neon',
			logo: '/logos/gemini.svg',
			description:
				'Primary agentic workspace for multi-file engineering, research workflows, and site work.'
		},
		{
			name: 'OpenCode',
			href: 'https://opencode.ai',
			model: 'DeepSeek 4.1 Flash',
			logo: '/logos/opencode-dark.svg',
			description:
				'Fast terminal-native coding agent right inside Rex for quick scripts, ROOT/C++ edits, and day-to-day CLI work.'
		}
	] as const;

	let lightboxOpen = $state(false);

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && lightboxOpen) {
			lightboxOpen = false;
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<svelte:head>
	<title>My Setup · Salman K Malik</title>
	<meta
		name="description"
		content="Daily environment: Superlogical Rex with Cascadia Code font and GitHub Dark theme, Ardia browser, Antigravity (Gemini Neon), and OpenCode (DeepSeek 4.1 Flash)."
	/>
</svelte:head>

<main class="z-10 px-3 text-center">
	<article class="content-sheet prose mb-8 pb-16 text-left">
		<a href={localizePath('/')} class="back-link mb-6">← Back</a>

		<p class="setup-eyebrow">
			<span>Tools &amp; Environment</span>
			<span aria-hidden="true">·</span>
			<span>Terminal, Font, Browser &amp; AI</span>
		</p>

		<h1 class="mb-6">My Setup</h1>

		<p>
			A simple, keyboard-driven environment for physics analysis code, LaTeX manuscripts, and web
			tooling. Below are the terminal, font, browser, and AI tools I use daily, along with the exact
			terminal config and color theme files if you want to copy them.
		</p>

		<h2>Terminal &amp; Font</h2>

		<p>
			For the terminal, I use
			<a
				href="https://www.superlogical.com/rex/"
				target="_blank"
				rel="noopener noreferrer external"
			>
				Superlogical Rex
			</a>
			with
			<a
				href="https://github.com/microsoft/cascadia-code"
				target="_blank"
				rel="noopener noreferrer external"
			>
				Cascadia Code
			</a>
			as my monospace font. Because Rex is built on <code>libghostty</code>, it reads my Ghostty
			configuration at <code>~/.config/ghostty/config</code> and custom theme definitions under
			<code>~/.config/ghostty/themes/</code>.
		</p>

		<figure class="setup-figure">
			<button
				type="button"
				class="setup-shot-trigger"
				onclick={() => (lightboxOpen = true)}
				aria-label={`Expand screenshot: ${rexScreenshot.caption}`}
			>
				<img src={rexScreenshot.src} alt={rexScreenshot.alt} loading="lazy" />
			</button>
			<figcaption class="setup-caption">{rexScreenshot.caption}</figcaption>
		</figure>

		<h3>Rex / Ghostty config</h3>
		<p><code>~/.config/ghostty/config</code></p>
		<CodeSnippet content={rexTerminalConfig} label="Rex / Ghostty terminal config" />

		<h3>GitHub Dark theme</h3>
		<p><code>~/.config/ghostty/themes/githubdarkdefault</code></p>
		<CodeSnippet content={githubDarkTheme} label="GitHub Dark Default Ghostty theme" />

		<h2>Browser</h2>

		<p>
			For browsing, I use
			<a href="https://ardia.dev/" target="_blank" rel="noopener noreferrer external">Ardia</a>, an
			open-source Chromium browser with a vertical sidebar layout, split views, built-in uBlock
			Origin, stripped telemetry, and no built-in AI clutter.
		</p>

		<h2>AI tools</h2>

		<p>For coding, analysis workflows, and writing assistance, I split my work across two tools:</p>

		<ul class="ai-tool-list">
			{#each aiTools as tool (tool.name)}
				<li class="ai-tool-item">
					<div class="ai-tool-head">
						<span class="item-logo" aria-hidden="true">
							<img src={tool.logo} alt="" />
						</span>
						<a
							class="ai-tool-name"
							href={tool.href}
							target="_blank"
							rel="noopener noreferrer external"
						>
							{tool.name}
						</a>
						<span class="ai-tool-model">{tool.model}</span>
					</div>
					<p class="ai-tool-desc">{tool.description}</p>
				</li>
			{/each}
		</ul>

		<div class="setup-footer-links">
			<a href={localizePath('/')} class="back-link">← Back to home</a>
		</div>
	</article>
	<SocialLinks />
</main>

{#if lightboxOpen}
	<div
		class="lightbox"
		role="dialog"
		aria-modal="true"
		aria-label={rexScreenshot.caption}
		tabindex="-1"
		onclick={(event) => {
			if (event.target === event.currentTarget) lightboxOpen = false;
		}}
		onkeydown={handleKeydown}
	>
		<div class="lightbox-dialog">
			<div class="lightbox-bar">
				<span class="lightbox-code">Superlogical Rex · Cascadia Code</span>
				<button type="button" class="button" onclick={() => (lightboxOpen = false)}>Close</button>
			</div>
			<div class="lightbox-frame">
				<img src={rexScreenshot.src} alt={rexScreenshot.alt} />
			</div>
			<p class="lightbox-caption">{rexScreenshot.caption}</p>
		</div>
	</div>
{/if}

<style>
	.setup-eyebrow {
		margin: 0 0 0.85rem;
		font-family: var(--font-family-geist-mono);
		font-size: 0.75rem;
		color: var(--color-text-subtle);
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem 0.45rem;
		align-items: baseline;
	}

	.setup-figure {
		margin: 1.5rem 0 2rem;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.setup-shot-trigger {
		display: block;
		width: 100%;
		padding: 0;
		border: 1px solid var(--color-border);
		background: var(--color-surface);
		cursor: zoom-in;
		text-align: left;
		transition:
			border-color 160ms ease,
			transform 160ms ease;
	}

	.setup-shot-trigger:hover {
		border-color: var(--color-border-strong);
		transform: translateY(-1px);
	}

	.setup-shot-trigger:focus-visible {
		outline: 1px solid var(--color-focus);
		outline-offset: 3px;
	}

	.setup-shot-trigger img {
		display: block;
		width: 100%;
		height: auto;
		margin: 0;
	}

	.setup-caption {
		font-family: var(--font-family-geist-mono);
		font-size: 0.74rem;
		line-height: 1.55;
		color: var(--color-text-subtle);
	}

	.ai-tool-list {
		list-style: none;
		margin: 1.25rem 0 0;
		padding: 0;
		display: flex;
		flex-direction: column;
	}

	.ai-tool-item {
		margin: 0;
		padding: 1.1rem 0;
		border-top: 1px solid var(--color-border);
	}

	.ai-tool-item:last-child {
		border-bottom: 1px solid var(--color-border);
	}

	.ai-tool-head {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem 0.625rem;
		margin-bottom: 0.45rem;
	}

	.item-logo {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 1.5rem;
		height: 1.5rem;
		flex-shrink: 0;
	}

	.item-logo img {
		display: block;
		width: 100%;
		height: 100%;
		margin: 0;
		object-fit: contain;
	}

	:global(html[data-theme='light']) .item-logo {
		background: var(--color-logo-frame-bg);
		border: 1px solid var(--color-border);
		padding: 2px;
		width: 1.625rem;
		height: 1.625rem;
	}

	.ai-tool-name {
		font-size: 1.02rem;
		font-weight: 600;
		letter-spacing: -0.005em;
	}

	.ai-tool-model {
		font-family: var(--font-family-geist-mono);
		font-size: 0.74rem;
		color: var(--color-text-subtle);
	}

	.ai-tool-desc {
		margin: 0 0 0 2.125rem;
		font-size: 0.94rem;
		line-height: 1.6;
		color: var(--color-text-muted);
	}

	.setup-footer-links {
		margin-top: 2.5rem;
		padding-top: 1.25rem;
		border-top: 1px solid var(--color-border);
	}

	.lightbox {
		position: fixed;
		inset: 0;
		z-index: 60;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 1.5rem;
		background: var(--color-overlay);
	}

	.lightbox-dialog {
		width: min(68rem, 100%);
		max-height: 92vh;
		overflow: auto;
		background: var(--color-bg);
		border: 1px solid var(--color-border-strong);
		padding: 1rem;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		text-align: left;
	}

	.lightbox-bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.lightbox-code {
		font-family: var(--font-family-geist-mono);
		font-size: 0.75rem;
		color: var(--color-text-subtle);
	}

	.lightbox-frame {
		border: 1px solid var(--color-border);
		background: var(--color-surface);
	}

	.lightbox-frame img {
		display: block;
		width: 100%;
		max-height: 74vh;
		object-fit: contain;
	}

	.lightbox-caption {
		margin: 0;
		font-family: var(--font-family-geist-mono);
		font-size: 0.75rem;
		line-height: 1.55;
		color: var(--color-text-muted);
	}

	@media (max-width: 480px) {
		.ai-tool-desc {
			margin-left: 0;
		}
	}
</style>
