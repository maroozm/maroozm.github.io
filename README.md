# Salman K Malik (`maroozm.github.io`)

Personal academic website for Salman Khurshid Malik, experimental high-energy physicist (Department of Physics, University of Jammu / ALICE Collaboration, CERN).

Built with SvelteKit 3, Svelte 5, Tailwind CSS 4, and Bun, prerendered as a static site for GitHub Pages.

## Sections

- `/` — Profile, contact/research links (Gmail, CERN, GitHub, ORCID, INSPIRE-HEP), and core research areas
- `/phd` — Condensed walkthrough of PhD thesis results (ALICE Pb–Pb 5.02 TeV intermittency & scaling laws)
- `/papers` — Journal articles, conference proceedings, and preprints, plus four dedicated highlights & plots pages (`/papers/[slug]`)
- `/trd` — ALICE Transition Radiation Detector (TRD) Run 3 O2 Quality Control service work and source code links
- `/background` — Education, experience, conferences, schools, events, and fellowships
- `/setup` — Daily environment (Superlogical Rex with Cascadia Code and GitHub Dark theme, Ardia browser, Antigravity, and OpenCode)
- `/activity` — Rolling 6-month GitHub commit activity graph across aggregate and top 5 active repositories, refreshed every 12 hours

## Local development

```sh
bun install
bun run dev --host localhost --port 5173
```

## Verification & static build

```sh
bun run check
bun run lint
bun run i18n:check
bun run build
```

The static production site is written to `build/` with `@sveltejs/adapter-static`.

## Deployment & 12-hour commit graph updates

Deployment runs automatically via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) on every push to `main`, every 12 hours (`0 */12 * * *`), and on manual workflow dispatch.

Before building, the workflow executes `node scripts/fetch-commits.mjs` to update `src/lib/activity/commits.json` for the trailing 180 days:

- Add a repository secret named **`GH_ACTIVITY_TOKEN`** under **Settings → Secrets and variables → Actions** (a read-only GitHub Personal Access Token with access to your repositories) to include private repository commits and automatic top-5 repository rankings.
- Without `GH_ACTIVITY_TOKEN`, the script falls back gracefully to public repository commits via the GitHub REST API.
- To test locally without saving any token to the repo:

```sh
GH_ACTIVITY_TOKEN=your_token_here bun run activity:fetch
```

## Design & credits

Visual design system inspired by Ben Davis's [`davis7.sh`](https://github.com/davis7dotsh/davis7dotsh) (_The Quiet Workbench_ — sharp edges, Geist + Geist Mono typography, dark/light tonal surfaces, and minimal visual noise).
