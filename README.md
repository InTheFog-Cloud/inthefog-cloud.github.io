# InTheFog

The public hub for hybrid cloud projects and documentation at
[inthefog.cloud](https://inthefog.cloud). Built with VitePress, Vue, and TypeScript.

## Layout

| Path | What it holds |
| --- | --- |
| `site/` | One Markdown page per URL (`site/tools/index.md` is `/tools/`) and the guides under `site/docs/` |
| `site/.vitepress/config.mts` | Site settings, navigation, docs sidebar, search, sitemap, social metadata |
| `site/.vitepress/theme/` | The Daylight theme: `style.css`, the Vue components (home, tools catalog, platform pages, compare, platform bar, footer) |
| `site/.vitepress/theme/data/` | The curated catalog (`projects.json`) and the platform data (`platforms.ts`) |
| `site/public/` | Files copied as they are: `CNAME`, the logo and the social card |
| `tests/` | Build checks (`site.test.mjs`) and browser checks (`browser.mjs`) |

## Development

Requires Node 22+ and PowerShell 7+ for automation.

```powershell
npm ci
npm run start          # local dev server
npm run build          # production build into build/
npm run typecheck
npm test
npx playwright install --with-deps chromium
npm run test:browser
```

The curated catalog powers both the homepage and the tools catalog. Publish only
approved public material. Internal planning and issues live in private operations;
Issues are deliberately disabled here. Existing project locations are preserved, and
every URL of the earlier Docusaurus site still exists (`/projects/` goes to `/tools/`).

Trusted HCS runner builds publish to GitHub Pages. To roll back, revert the responsible
main-branch change through a PR and redeploy the last known-good source. See the Actions
deployment history for successful commits. No versioned software artifact is released,
so release-please is omitted.

Dependency audit: `npm audit --audit-level=high` (the build fails on high or critical
findings). VitePress 1.6 ships Vite 5; `overrides` pins Vite 6.4.6, which fixes the Vite
and esbuild dev-server advisories. Remove the override when VitePress moves to Vite 6.
