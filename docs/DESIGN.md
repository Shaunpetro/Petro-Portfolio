# Design
Path: docs/DESIGN.md

## Idea
Quiet retail-style space (Woolworths as a reference for restraint, not to copy), banking-grade calm, one bold moment: lines that gather into a logo outline and rise into depth.

## Colour
| Token | Light | Dark |
|---|---|---|
| background | #FFFFFF | #0C1322 |
| surface | #E7E8EA | #172136 |
| text | #101A2E | #EEF0F3 |
| muted text | #4F586B | #A9B1C2 |
| accent | #6E1E33 | #E08A9B |

Text and accent pairs on background measure above 7:1; muted text on light surface is 5.8:1.

## Type
Hanken Grotesk, weights 400 and 600, self-hosted. Body 17 px minimum. Root size grows on screens 1600 px and 2240 px wide and up. Lines under 75 characters.

## Signature
One full-page line field reshapes on scroll: logo in depth, corridor, three-node workflow, rising steps, converging rings. Drawn on a 2D canvas; fewer, fainter lines on phones; still frames with reduced motion.

## Layout
Order: header (logo 6.5 rem, section links), headline with two paths, five case studies, more work by category, seven services with reception drawing, automation, about with experience, contact, footer.

```
800 px and wider                  Narrower
logo  name   links   theme        logo name     theme
headline        | lines           links
actions         |                 headline, actions
number | title | ask              number, title, ask
images in equal height rows       images, two per row where they fit
```
Content is at most 76 rem wide. No labels above headings, gradients or stock "AI" imagery.

## Behaviour
- Theme: follow the device; remember an opposite choice.
- Motion: lines move slowly. Reduced motion shows the finished still.
- Skeletons only for content being fetched.
- Keyboard focus visible; every image has a text alternative.

## Colour roles and motion
- 60 neutrals (background, surface), 30 navy (text, main buttons), 10 maroon (accent on controls). Blue is limited to moving light, focus rings and automation highlights.
- Motion lives in src/styles/motion.css and src/scripts/motion.js, and is off when reduced motion is set.
