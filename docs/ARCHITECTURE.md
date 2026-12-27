# Architecture

## Shape
```
Browser -> Cloudflare Worker
             |- static site (Astro build in dist/)
             |- /api/agent  -> Turnstile check -> rate limit -> Gemini API
             |- /api/repos  -> GitHub public API (cached 1 hour)
```

## Dependencies
Versions are releases at least two weeks old, checked on 2026-12-26. Pin exact versions and commit the lockfile.

| Package | Version | Use |
|---|---|---|
| astro | 7.5.1 | Static site |
| three | 0.187.0 | Logo SVG to 3D. Loaded only where used |
| @google/model-viewer | 4.4.0 | Shows finished 3D models. Loaded only where used |
| wrangler (dev) | 4.173.1 | Local run and deploy |
| typescript (dev) | [NEEDED: pick at stage 1 the newest that Astro's type check accepts] | Types |

Node 22.23.4 or later. Gemini is called with `fetch`, so no AI SDK. No CSS or animation framework. Confirm that model-viewer and three resolve together at install.

## External services
| Service | Use | Free-tier note |
|---|---|---|
| Cloudflare Workers | Hosting and API | Static requests free; 100,000 Worker requests a day; 10 ms CPU per request |
| Cloudflare Turnstile | Bot check on the demo | Free |
| Cloudflare Web Analytics | Visits, no cookies | Free |
| Gemini API | Agent demo | Limits are per project, shown in AI Studio |
| GitHub REST API | Repo activity | Cache it; unauthenticated limits are low |

Check each provider's terms and limits again before launch. They change.

## Folders
```
src/pages/        index, work/[slug], experience, privacy
src/components/   Header, ThemeToggle, Lines, LogoDepth, ProjectView, AgentDemo
src/content/      one file per project, plus profile data
src/styles/       tokens.css, base.css
worker/index.ts   API routes
assets/source/    SVG sources
public/           built assets, models, images, CV
```

## Agent demo
Three steps in order: plan, design, check. Each gets the previous step's output. The visitor reads the result and decides; nothing is sent or bought on their behalf.

- Input limit: 500 characters. Output is treated as plain text, never as HTML.
- Model ID is a setting (`MODEL_ID`), so a retired model is a one-line change. Start with a free Flash-Lite model; Gemma 4 is the open-weight alternative.
- Fallback: a recorded run, clearly labelled "Recorded example", when the quota is used up, the call fails, or the visitor is in the EEA, UK or Switzerland.
- The system prompt holds no private data.
- Show a notice before the first run: do not enter personal or confidential information; Google may use and review free-tier input.

## 3D
- Logo: extrude a clean SVG in the browser, drag to turn.
- Storefronts and reception: GLB files prepared offline, under 5 MB each as a target.
- Load after text. Show a still image on weak devices, without WebGL, or with reduced motion.

## Contact
Version 1: the request form builds a prefilled email or WhatsApp message on the visitor's device. Nothing is stored. The email address is revealed on click.
Later, with a domain: the Worker sends the request by Cloudflare email.

## Secrets
`GEMINI_API_KEY`, `TURNSTILE_SECRET`. Set with `wrangler secret put`.

## Targets
Main content visible under 2.5 s on a mid-range phone; page script under 100 KB before 3D loads; WCAG AA contrast.

## Risks
| Risk | Response |
|---|---|
| Free quota exhausted or abused | Turnstile, rate limit, recorded fallback |
| Model retired | `MODEL_ID` setting |
| GitHub repos private or unreachable | Show saved project text |
| 3D slow on phones | Still image |
