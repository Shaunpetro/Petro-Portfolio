# Instructions for anyone, or any AI tool, working here

1. Read `docs/HANDOVER.md` first. Do only the listed next step.
2. One stage at a time. Stop and record progress before your limit runs out.
3. Never commit keys or tokens. Local keys go in `.dev.vars` (ignored by Git). Live keys go in Cloudflare secrets.
4. A new dependency, service or provider needs Petro's approval and a line in `docs/DECISIONS.md`.
5. Never invent work history, clients, results, dates or qualifications. Use `[NEEDED: ...]`.
6. Placeholder art must be visibly labelled "Placeholder" and must never read as Petro's work.
7. Artwork made for this site has an SVG source. Photos and client files are exempt. Record the source and licence of every third-party asset in `assets/README.md`.
8. No em dashes, en dashes or emojis in files.
9. Work on a branch, keep commits small: `type(scope): subject`.
10. Before closing a stage: build passes, type check passes, checked on a phone width and a desktop width, both themes, reduced motion, keyboard only.

11. Any change of direction or setup updates `docs/DEV-GUIDE.md`, including its change log.

## Closing a stage
Update `docs/HANDOVER.md`: date, what was done, what works, known problems, next step, how to undo (usually the previous Git commit or Cloudflare deployment).
