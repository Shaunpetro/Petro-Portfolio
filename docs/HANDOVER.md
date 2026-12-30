# Handover
Path: docs/HANDOVER.md

## 1. Stage Metadata
Stage 06: work theatre, delivered together with stages 03 to 05. Branch `stage/06-theatre-wheel`. Date 2026-12-30.

## 2. Prior Handover Reference
Stage 05 handover dated 2026-12-30 (delivered as a package, merge not confirmed). This package includes it, so it applies over 50b25c3 or any of stages 03 to 05.

## 3. Where Project Started
Commit 50b25c3. Owner reports the live site at https://portfolio.petromalamule.workers.dev has an About section. The developer could only fetch an older stored copy.

## 4. Where Project Is Now
Built and checked locally. Not committed, not deployed.

## 5. What Was Done
- The work arc is now a theatre: the page dims, a dark full screen holds, cards fan out from a stack and scrolling turns them. Cards sit closer and overlap, side cards fall into shadow.
- Scroll, horizontal drag, arrows and keys all move the same position. Skip past button and piece counter.
- Reduced motion: no pinning or dimming, the arc turns by buttons, drag and keys.
- Stages 03 to 05 (case studies, services, contact form and emails) are included.

## 6. Known Bugs
- Several photos are WhatsApp copies and look soft when enlarged (B21).
- iSentinel shows a crop until a new screenshot exists (B07).
- 5 npm audit warnings (B12).

## 7. Current Workings
Test gate (rule 17): build pass; no sideways scroll at 360, 390, 768, 1024, 1366, 1920, 2560; light and dark; keyboard; no console errors; enquiry reaches last step; rollback tested on a fresh clone.
Theatre: scroll, arrows, drag, filters, viewer and skip checked at 360x640, 390x844, 844x390, 1366x768, 1920x1080 and with reduced motion.
Form and Apps Script: stage 05 stand-in tests, code unchanged since.
Not run: real phones (touch scrolling and drag), Safari, Firefox, the live site, real email delivery, the PowerShell commands on Windows.

## 8. Next Steps
Petro: publish (dev guide part 5). If the form is not switched on yet, follow part 7.
Next: year by year archive, then effects and code panel.

## 9. Decision Log
- D22: scroll driven theatre modelled on the reference markup (owner request).
- Earlier decisions are in docs/DECISIONS.md.

## 10. Dependency Inventory
No new dependency. astro 7.5.1, @fontsource/hanken-grotesk 5.2.8, wrangler 4.173.1.

## 11. Rollback Contract
Before commit: `git restore --staged --worktree .` then delete the new files in section 12 (`git clean -n` previews them).
After merge: `git revert <squash commit>` and `npm run deploy`, or roll back in Cloudflare Deployments.

## 12. Fail-Safe Alignment
| File | SIG-1 first line | SIG-2 lines | SIG-3 commit | SIG-4 last line |
|---|---|---|---|---|
| `README.md` | `# Petro P. Malamule: portfolio` | 11 | uncommitted | `5. 'docs/backlog/BACKLOG.md': what is mi` |
| `apps-script/Code.gs` | `// apps-script/Code.gs: enquiry workflow` | 93 | uncommitted | `}` |
| `assets/README.md` | `# Assets` | 11 | uncommitted | `S04-A01 onward: every file in public/wor` |
| `docs/DECISIONS.md` | `# Decisions` | 25 | uncommitted | `\| D22 \| Work arc is a pinned dark theatr` |
| `docs/DESIGN.md` | `# Design` | 33 | uncommitted | `- Keyboard focus visible; every image ha` |
| `docs/DEV-GUIDE.md` | `# Developer guide: from a blank PC to co` | 222 | uncommitted | `\| 2026-12-28 \| Guide rewritten to cover ` |
| `docs/backlog/BACKLOG.md` | `# Backlog` | 25 | uncommitted | `\| B21 \| Original artwork files to replac` |
| `docs/rules/RULES.md` | `# Petro Portfolio: 43 Rules (v1.0)` | 69 | uncommitted | `- **v1.0** (2026-12-28): adapted from UM` |
| `public/work/afritech-shirt.webp` | binary | - | uncommitted | binary |
| `public/work/afritech-slip.webp` | binary | - | uncommitted | binary |
| `public/work/afritech-vehicle.webp` | binary | - | uncommitted | binary |
| `public/work/agang-bin.webp` | binary | - | uncommitted | binary |
| `public/work/ayana-cover.webp` | binary | - | uncommitted | binary |
| `public/work/ayana-talk.webp` | binary | - | uncommitted | binary |
| `public/work/ayana-wcw.webp` | binary | - | uncommitted | binary |
| `public/work/barber-lightbox.webp` | binary | - | uncommitted | binary |
| `public/work/blackbeat-shirts.webp` | binary | - | uncommitted | binary |
| `public/work/elixir-signage.webp` | binary | - | uncommitted | binary |
| `public/work/isentinel-alerts.webp` | binary | - | uncommitted | binary |
| `public/work/jepa-profile.webp` | binary | - | uncommitted | binary |
| `public/work/logo-albert.webp` | binary | - | uncommitted | binary |
| `public/work/logo-bsd.webp` | binary | - | uncommitted | binary |
| `public/work/logo-centre-circle.webp` | binary | - | uncommitted | binary |
| `public/work/logo-cueinc.webp` | binary | - | uncommitted | binary |
| `public/work/logo-gazette.webp` | binary | - | uncommitted | binary |
| `public/work/logo-maru.webp` | binary | - | uncommitted | binary |
| `public/work/logo-mmorake.webp` | binary | - | uncommitted | binary |
| `public/work/logo-pandora.webp` | binary | - | uncommitted | binary |
| `public/work/logo-paris.webp` | binary | - | uncommitted | binary |
| `public/work/logo-ronald.webp` | binary | - | uncommitted | binary |
| `public/work/logo-sandes.webp` | binary | - | uncommitted | binary |
| `public/work/logo-soche.webp` | binary | - | uncommitted | binary |
| `public/work/logo-trinity.webp` | binary | - | uncommitted | binary |
| `public/work/logo-wetalk.webp` | binary | - | uncommitted | binary |
| `public/work/mavabaza-web.webp` | binary | - | uncommitted | binary |
| `public/work/molefi-boards.webp` | binary | - | uncommitted | binary |
| `public/work/molefi-corridor.webp` | binary | - | uncommitted | binary |
| `public/work/molefi-lounge.webp` | binary | - | uncommitted | binary |
| `public/work/molefi-nook.webp` | binary | - | uncommitted | binary |
| `public/work/molefi-print.webp` | binary | - | uncommitted | binary |
| `public/work/molefi-waiting.webp` | binary | - | uncommitted | binary |
| `public/work/pandora-wine.webp` | binary | - | uncommitted | binary |
| `public/work/philgood-shirt.webp` | binary | - | uncommitted | binary |
| `public/work/rupungubge-pack.webp` | binary | - | uncommitted | binary |
| `public/work/sandes-flyer.webp` | binary | - | uncommitted | binary |
| `public/work/scissors-prices.webp` | binary | - | uncommitted | binary |
| `public/work/scones-label.webp` | binary | - | uncommitted | binary |
| `public/work/vsc-poster.webp` | binary | - | uncommitted | binary |
| `public/work/wetalk-poster.webp` | binary | - | uncommitted | binary |
| `src/components/CaseStudies.astro` | `---` | 47 | uncommitted | `</style>` |
| `src/components/Enquiry.astro` | `---` | 78 | uncommitted | `</style>` |
| `src/components/Wheel.astro` | `---` | 132 | uncommitted | `</style>` |
| `src/config.js` | `// src/config.js: public settings. No se` | 12 | uncommitted | `};` |
| `src/data/profile.js` | `// src/data/profile.js: page copy. Facts` | 50 | uncommitted | `];` |
| `src/data/work.js` | `// src/data/work.js: every piece in the ` | 44 | uncommitted | `];` |
| `src/pages/index.astro` | `---` | 154 | uncommitted | `</body></html>` |
| `src/styles/site.css` | `/* src/styles/site.css: theme tokens, la` | 59 | uncommitted | `.lead{text-wrap:pretty}` |
| `wrangler.jsonc` | `// wrangler.jsonc: Cloudflare static hos` | 2 | uncommitted | `{"name":"portfolio","compatibility_date"` |
