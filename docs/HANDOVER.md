# Handover
Path: docs/HANDOVER.md

## 1. Stage Metadata
Stage 07: motion, colour and fixes. Branch `stage/07-motion-polish`. Date 2027-01-02.

## 2. Prior Handover Reference
Stage 06, merged as 90d9810.

## 3. Where Project Started
main at 90d9810.

## 4. Where Project Is Now
Built and checked locally. Not committed, not deployed.

## 5. What Was Done
- Fixed: background monogram no longer morphed, because the tall theatre section skewed the calculation.
- Fixed: on touch screens a vertical swipe over the arc snapped the page back to the current card.
- Enquiry submit now times out after 30 seconds and offers WhatsApp. Canvas stops drawing behind the theatre.
- Added: eased arc, spring buttons, entrance transitions, image skeletons, dialog and theme transitions, menu highlight, back to top.
- Maroon is the accent on controls (D23).

## 6. Known Bugs
- Several photos are WhatsApp copies and look soft when enlarged (B21).
- iSentinel shows a crop until a new screenshot exists (B07).
- 8 npm audit warnings in build tools (B12). A patch upgrade of astro and wrangler does not clear them.

## 7. Current Workings
Test gate (rule 17): build pass; no sideways scroll at 360, 390, 768, 1024, 1366, 1920, 2560; light and dark; reduced motion and keyboard; no console errors; enquiry reaches last step; rollback tested on a fresh clone.
Not run: real phones, Safari, Firefox, the live site, real email delivery, frame rate on a low end phone, the PowerShell commands on Windows.

## 8. Next Steps
Petro: publish (dev guide part 5), confirm D23.
Next: year by year archive, code panel.

## 9. Decision Log
- D23 proposed: 60-30-10 colour roles.

## 10. Dependency Inventory
No new dependency. astro 7.5.1, @fontsource/hanken-grotesk 5.2.8, wrangler 4.173.1.

## 11. Rollback Contract
Before commit: `git restore --staged --worktree .` then delete the new files (`git clean -n` previews them).
After merge: `git revert <squash commit>` and `npm run deploy`, or roll back in Cloudflare Deployments.

## 12. Fail-Safe Alignment
| File | SIG-1 first line | SIG-2 lines | SIG-3 commit | SIG-4 last line |
|---|---|---|---|---|
| `docs/DECISIONS.md` | `# Decisions` | 26 | uncommitted | `\| D23 \| Colour roles 60-30-10: neutrals ` |
| `docs/DESIGN.md` | `# Design` | 36 | uncommitted | `- Motion lives in src/styles/motion.css ` |
| `docs/DEV-GUIDE.md` | `# Developer guide: from a blank PC to co` | 221 | uncommitted | `\| 2026-12-28 \| Guide rewritten to cover ` |
| `src/components/Enquiry.astro` | `---` | 78 | uncommitted | `</style>` |
| `src/components/Wheel.astro` | `---` | 143 | uncommitted | `</style>` |
| `src/pages/index.astro` | `---` | 161 | uncommitted | `</body></html>` |
| `src/scripts/motion.js` | `// src/scripts/motion.js: entrance trans` | 34 | uncommitted | `top.addEventListener('click', () => scro` |
| `src/styles/buttons.css` | `/* src/styles/buttons.css: one look for ` | 16 | uncommitted | `@media (prefers-reduced-motion:reduce){b` |
| `src/styles/motion.css` | `/* src/styles/motion.css: softer button ` | 21 | uncommitted | `@media (prefers-reduced-motion:reduce){*` |
| `src/styles/site.css` | `/* src/styles/site.css: theme tokens, la` | 59 | uncommitted | `.lead{text-wrap:pretty}` |
