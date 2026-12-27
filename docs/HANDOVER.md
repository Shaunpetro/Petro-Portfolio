# Handover
Path: docs/HANDOVER.md

## 1. Stage Metadata
Stage 02: responsive layout, portfolio sections and project rules. Branch `stage/02-layout-portfolio`. Date 2026-12-28.

## 2. Prior Handover Reference
Stage 1 handover dated 2026-12-26 (prototype, not yet deployed or checked in a browser).

## 3. Where Project Started
Commit 8d941c3, deployed to https://petro-portfolio.petromalamule.workers.dev.

## 4. Where Project Is Now
Changes are built and checked locally. Not committed, not deployed.

## 5. What Was Done
- Fixed the squeezed hero: its text was capped at 58% of a column sized to its own content (332 px of 1216 on a 1366 screen).
- Logo 2.6 rem to 6.5 rem. Header links added. Larger root size on large screens. Shorter sections.
- Added featured projects, About with skills, experience timeline, footer with privacy note, 404 page, link preview, description, robots file.
- Reception drawing moved to services and widened so "Interior" is no longer cut off.
- Enquiry form now works without the Apps Script: it opens email or WhatsApp.
- Contact email read from `PUBLIC_CONTACT_EMAIL`.
- Replaced the text-only workflow demo with a five-step geometric sequence ending in a WhatsApp action.
- Security headers, email field filtered before it reaches the sheet, bad requests rejected.
- Web address set to petro.malamule.workers.dev (project renamed to petro; subdomain not yet changed in Cloudflare).
- Rules, backlog, `.gitattributes`, `allowScripts`; `docs/` is no longer ignored (`docs/CONTENT.md` still is).
- Assets: S02-A01 link preview card, `public/petro-wordmark.png` to `public/og.png`, `python3 scripts/og.py`. S01-A01 reception drawing regenerated.

## 6. Known Bugs
- iSentinel screenshot shows a failed weather load and a raw span tag (backlog B07).
- Line art passes behind some text on phones and screens near 1024 px (faint).
- 5 npm audit warnings (B12).

## 7. Current Workings
Test gate (rule 17): build pass; no sideways scroll at 360, 390, 768, 1024, 1366, 1920, 2560; light and dark pass (dark checked at 390 and 1024); reduced motion and keyboard pass (first ten tab stops, open and close the enquiry); no console errors; enquiry reaches last step; no secrets or contents file added; handover complete; rollback tested.
Contrast (rule 21), no colours changed: light text 17.4, muted 7.1, accent 11.1, muted on surface 5.8; dark text 16.3, muted 8.6, accent 7.3.
Automation sequence: all five steps at 1366 and 360, pause, replay, reduced motion. Security headers and 404 checked with wrangler dev. Script fix checked with stand-in Google services.
Not tested: real phones or tablets, Safari, Firefox, the live site, the email path with a real address, the Apps Script.

## 8. Next Steps
Petro: change the Cloudflare subdomain, backlog B01, B03 and B15, then follow the update commands in the dev guide and check on a real phone. No new assets are planned until project images arrive.

## 9. Decision Log
- Petro's request of 2026-12-28 is the sign-off for this layout. Rules v1.0 still needs sign-off.
- Email kept out of new code and documents; set per PC in `.env`.
- "Request a demo" became "Ask about this project". The stack line became the skills list. "Request my CV" added.
- Employer and client names marked unconfirmed in the contents file are not on the site.
- Removed: the Run the workflow button and its three text steps, replaced by the sequence.
- Petro chose the free address petro.malamule.workers.dev.

## 10. Dependency Inventory
No new dependency. astro 7.5.1, @fontsource/hanken-grotesk 5.2.8, wrangler 4.173.1.

## 11. Rollback Contract
Before commit: `git restore .` then delete the new files listed in section 12. `git clean -n` previews them; read the list before using `git clean -fd`.
After merge: `git revert <squash commit>` and `npm run deploy`, or roll back in Cloudflare Deployments.

## 12. Fail-Safe Alignment
| File | SIG-1 first line | SIG-2 lines | SIG-3 commit | SIG-4 last line |
|---|---|---|---|---|
| `.gitattributes` | `# .gitattributes: keep LF line endings o` | 4 | uncommitted | `*.webp binary` |
| `.gitignore` | `# .gitignore: build output, local settin` | 10 | uncommitted | `docs/private/` |
| `AGENTS.md` | `# Instructions for anyone, or any AI too` | 6 | uncommitted | `3. Before closing a stage, pass the rule` |
| `README.md` | `# Petro P. Malamule: portfolio` | 14 | uncommitted | `5. 'docs/backlog/BACKLOG.md': what is mi` |
| `apps-script/Code.gs` | `// apps-script/Code.gs: enquiry workflow` | 55 | uncommitted | `}` |
| `docs/DESIGN.md` | `# Design` | 40 | uncommitted | `- Keyboard focus visible; every image ha` |
| `docs/DEV-GUIDE.md` | `# Developer guide: from a blank PC to co` | 281 | uncommitted | `\| 2026-12-28 \| Guide rewritten to cover ` |
| `docs/backlog/BACKLOG.md` | `# Backlog` | 23 | uncommitted | `\| B18 \| Cover private data in screenshot` |
| `docs/rules/RULES.md` | `# Petro Portfolio: 43 Rules (v1.0)` | 83 | uncommitted | `- **v1.0** (2026-12-28): adapted from UM` |
| `package.json` | `{"name":"petro-portfolio","private":true` | 6 | uncommitted | `"allowScripts":{"esbuild@0.28.2":true,"w` |
| `public/_headers` | `# public/_headers: security headers appl` | 8 | uncommitted | `  Strict-Transport-Security: max-age=315` |
| `public/og.png` | binary | - | uncommitted | binary |
| `public/robots.txt` | `# public/robots.txt: allow indexing` | 3 | uncommitted | `Allow: /` |
| `scripts/draw.py` | `# scripts/draw.py: isometric reception, ` | 101 | uncommitted | `open('src/assets/reception.svg','w').wri` |
| `scripts/og.py` | `# scripts/og.py: builds public/og.png (l` | 7 | uncommitted | `card.convert('RGB').save('public/og.png'` |
| `src/assets/reception.svg` | `<svg xmlns="http://www.w3.org/2000/svg" ` | 1 | uncommitted | `<svg xmlns="http://www.w3.org/2000/svg" ` |
| `src/components/Enquiry.astro` | `---` | 84 | uncommitted | `</style>` |
| `src/components/Gallery.astro` | `---` | 51 | uncommitted | `</style>` |
| `src/components/Workflow.astro` | `---` | 122 | uncommitted | `</style>` |
| `src/config.js` | `// src/config.js: public settings. No se` | 11 | uncommitted | `};` |
| `src/data/profile.js` | `// src/data/profile.js: page copy. Facts` | 30 | uncommitted | `];` |
| `src/pages/404.astro` | `---` | 8 | uncommitted | `<body><main class="scene mid"><h1>That p` |
| `src/pages/index.astro` | `---` | 165 | uncommitted | `</body></html>` |
| `src/styles/buttons.css` | `/* src/styles/buttons.css: one look for ` | 16 | uncommitted | `@media (prefers-reduced-motion:reduce){b` |
| `src/styles/site.css` | `/* src/styles/site.css: theme tokens, la` | 62 | uncommitted | `@media (max-width:40em){.shots{flex-dire` |
| `wrangler.jsonc` | `// wrangler.jsonc: Cloudflare static hos` | 2 | uncommitted | `{"name":"petro","compatibility_date":"20` |
