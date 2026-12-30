# Petro Portfolio: 43 Rules (v1.0)

Path: docs/rules/RULES.md
Version: 1.1, approved by Petro on 2026-12-30
Effective: 2026-12-28
Owner: Petro P. Malamule

Adapted from the Ubuveil Management System rules v2.0 for a static Astro site on Cloudflare. Same numbers, so the two sets can be compared. Changes only at stage boundaries (rule 20), with a written proposal and sign-off (rule 15).

---

## Core engineering (1-10)

1. **Full file replacements.** Ship the whole new file. No "same as before" comments. Git holds history, but a file must be usable on its own.
2. **Path comment at the top** of every source file and document: repo path and purpose. Exempt: JSON, images, lockfile, generated files.
3. **Build before deploy.** `npm run build` must pass. `dist/`, `.astro/`, `.wrangler/` and `node_modules/` never enter the repo.
4. **No secrets in the repo.** The repo is public. Keys go in `.dev.vars` or `.env` (both ignored) or Cloudflare secrets, never in a document.
5. **Language standards.** Astro, TypeScript, CSS and JavaScript follow the style already in the file. A linter, formatter or type checker is added only after sign-off (rule 19).
6. **One source for copy and contacts.** Contacts live in `src/config.js`, repeated page content in `src/data/profile.js`. Plain English.
7. **Escape everything.** No `set:html` or `innerHTML` with visitor or third-party input. `set:html` is allowed only for SVG made by this repo. Apps Script validates every field.
8. **Consistent names.** Components PascalCase, CSS classes and files kebab-case, environment variables UPPER_SNAKE. Public variables start with `PUBLIC_`.
9. **No em-dashes, en-dashes or emojis** in any file or commit.
10. **Simple UI.** Negative space, WCAG AA contrast, no motion without a reduced-motion fallback, no dark patterns.

## Project management (11-24)

11. **Stage-based.** Named stages, one at a time, one deliverable each.
12. **Branches.** `main` is what is live. Work on `stage/NN-slug`, then squash merge.
13. **Commits.** `type(scope): subject` with `feat`, `fix`, `chore`, `docs`, `refactor`, `test`.
14. **Handover every stage** in `docs/HANDOVER.md` (rule 25).
15. **Discuss first** any change to these rules, hosting, data handling, design tokens or a locked decision. Petro signs off.
16. **Rollback steps** in handover section 11, tested before merge.
17. **Test gate** before handover, all nine:
    1. build passes
    2. no sideways scroll at 360, 390, 768, 1024, 1366, 1920 and 2560 px wide
    3. light and dark checked
    4. reduced motion and keyboard checked
    5. no browser console errors
    6. enquiry form reaches its last step
    7. no secrets or uncleared client names committed
    8. handover complete
    9. rollback tested
    A check that was not run is written as "not run", never as passed.
18. **One backlog.** TODOs live in `docs/backlog/BACKLOG.md`, not in code.
19. **Scope guard.** No new dependency, service or provider without sign-off.
20. **Rules evolve** only at stage boundaries, recorded in the changelog below.
21. **Contrast on touch.** Any colour change is checked for WCAG AA and noted in the handover.
22. **Review before a stage.** Trace assumptions, dependencies and downstream effects first.
23. **Source or generated.** Generated files stay out of the repo. Exceptions: `src/assets/reception.svg`, `public/work/*`, `public/og.png`, brand PNGs.
24. **Path independence.** No `C:\` or `/Users/` in code.

## Delivery (25-35)

25. **Twelve-section handover:** Stage Metadata, Prior Handover Reference, Where Project Started, Where Project Is Now, What Was Done, Known Bugs, Current Workings, Next Steps, Decision Log, Dependency Inventory, Rollback Contract, Fail-Safe Alignment.
26. **Create and activate are separate.** Making an account or script is one step; putting its URL or key in the site is another. Record both.
27. **Rebuild, do not patch.** For a broken build, delete `node_modules`, `.astro`, `dist`, then `npm ci`.
28. **Test locally first** with `npm run build` and `npm run preview`.
29. **Keep features.** Anything removed in a replacement is recorded in section 9.
30. **One stage per session.** No parallel stages.
31. **Cache safety.** A changed file in `public/` gets a new name, because Astro does not hash it.
32. **Read before replacing** the current file in full.
33. **After a failed deploy,** hard refresh before re-testing.
34. **Local first.** No Cloudflare or Google change without local validation.
35. **Zero-context handover.** A new developer can continue from the handover alone.

## Portfolio specific (36-40)

36. **Facts only.** Never invent history, clients, results, dates, roles or qualifications. Missing facts are `[NEEDED: ...]` in documents and are left off the live site.
37. **Permission before publishing** a client name, logo or photo. Recorded in `docs/CONTENT.md`, which stays out of the public repo. Mockups are labelled "Concept mockup". Private data in screenshots is blurred. Standing permission (stated by Petro, 2026-12-29): signed design and software contracts tell clients that approved work may be used for marketing, and unapproved work may be reused for other clients. Unapproved work is shown only as a concept with the first client's details removed. Work done before a contract or as an employee needs written consent. Personal data about third parties is never published.
38. **Visitor privacy.** Collect only what an enquiry needs. The privacy note must match what the site really does.
39. **Fail-safe alignment.** Section 12 lists each file touched with SIG-1 (first line), SIG-2 (line count), SIG-3 (last commit), SIG-4 (last line).
40. **Dependency sign-off** is recorded in section 10 before any code uses it.

## Assets (41-43)

41. **Asset sourcing.** Artwork made for the site has an SVG or script source. Photos, screenshots and owner artwork are exempt. Source, command and licence go in `assets/README.md`.
42. **Asset inventory** per stage in sections 5 and 8, with ID `SXX-AYY`.
43. **Asset naming.** `kebab-case`, no spaces, capitals or version suffixes, except the cache rename in rule 31.

---

## Changelog
- **v1.1** (2026-12-30): approved. Rule 37 records the contract permission for marketing use.
- **v1.0** (2026-12-28): adapted from UMS v2.0. Rules 36 to 38 replaced with portfolio rules. Tauri, Rust, S3 and i18n requirements removed.
