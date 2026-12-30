# Handover
Path: docs/HANDOVER.md

## 1. Stage Metadata
Stage 05: contact form and enquiry emails, delivered together with stages 03 and 04. Branch `stage/05-contact-form`. Date 2026-12-30.

## 2. Prior Handover Reference
Stage 04 handover dated 2026-12-30 (delivered as a package, merge not confirmed). This package includes it, so it applies over 50b25c3 or a merged stage 03 or 04.

## 3. Where Project Started
Commit 50b25c3. Owner reports the live site at https://portfolio.petromalamule.workers.dev has an About section. The developer could only fetch an older stored copy.

## 4. Where Project Is Now
Built and checked locally. Not committed, not deployed.

## 5. What Was Done
- Form submits on the page. Removed "Copy message instead" and the email app path; WhatsApp is the fallback.
- Apps Script: a reply to the prospect for each of the eight services, a formatted lead email to Petro with reply buttons, timeline checked against a list, mail failure no longer reports a saved lead as lost.
- Form address moved to PUBLIC_FORM_URL in .env, so later packages do not overwrite it.
- "Ask about this piece" preselects the service. Enquiry dialog no longer 10px wider than a phone screen.
- Stages 03 and 04 (case studies, seven services, work wheel) are included unchanged otherwise.

## 6. Known Bugs
- Several photos are WhatsApp copies and look soft when enlarged (B21).
- iSentinel shows a crop until a new screenshot exists (B07).
- 5 npm audit warnings (B12).

## 7. Current Workings
Test gate (rule 17): build pass; no sideways scroll at 360, 390, 768, 1024, 1366, 1920, 2560; light and dark, reduced motion and keyboard suite rerun and passing; no console errors; enquiry reaches last step; rollback tested on a fresh clone.
Form (stand-in server at 390): sent, saved without confirmation, rate limited and unreachable all show the right message.
Apps Script (stand-in Google services): two emails per service, visitor text escaped for Petro and never echoed to the prospect, formula characters neutralised, bad input refused, follow-up sends.
Not run: the real Apps Script and real email delivery, real phones, Safari, Firefox, the live site, the PowerShell commands on Windows.

## 8. Next Steps
Petro: publish (dev guide part 5), then switch on the form (part 7). Until part 7 is done the form sends by WhatsApp.
Next: year by year archive, then effects and code panel.

## 9. Decision Log
- D21: form submits to Apps Script with a reply per service; copy and email app steps removed (owner request).
- Earlier stage 03 and 04 decisions are in docs/DECISIONS.md.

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
| `docs/DECISIONS.md` | `# Decisions` | 24 | uncommitted | `\| D21 \| Form submits on the page to Apps` |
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
| `src/components/Wheel.astro` | `---` | 91 | uncommitted | `</style>` |
| `src/config.js` | `// src/config.js: public settings. No se` | 12 | uncommitted | `};` |
| `src/data/profile.js` | `// src/data/profile.js: page copy. Facts` | 50 | uncommitted | `];` |
| `src/data/work.js` | `// src/data/work.js: every piece in the ` | 44 | uncommitted | `];` |
| `src/pages/index.astro` | `---` | 155 | uncommitted | `</body></html>` |
| `src/styles/site.css` | `/* src/styles/site.css: theme tokens, la` | 59 | uncommitted | `.lead{text-wrap:pretty}` |
| `wrangler.jsonc` | `// wrangler.jsonc: Cloudflare static hos` | 2 | uncommitted | `{"name":"portfolio","compatibility_date"` |
