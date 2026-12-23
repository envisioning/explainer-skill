---
name: explainer
description: Draws a short looping animated explainer (one HTML file with an SVG) that shows how one technology or process works, in the Envisioning house style, then checks and grades it before it ships. Use when someone asks for an explainer, an animated diagram, "show how X works", a mechanism drawing for a page or a deck, a set of matching explainers, or a review of an existing one.
license: CC-BY-4.0
metadata:
  author: Envisioning
  version: "0.1.0"
  homepage: https://www.envisioning.com/research/method/explainers
---

# Explainer

One panel shows how one thing works. After one loop, a reader who is new to the subject can say what goes in, what changes and what comes out.

## Before you draw

1. Get a source text for the subject: an entry, an article, a spec. Every claim in the drawing comes from it. If you have none, ask for one or find one.
2. Write the mechanism in one sentence. If you cannot, the subject may be an umbrella term with nothing to watch. Say so and stop.
3. Choose the shape: a cutaway, a flow from input to output, or a contrast with what it replaces (old on the left, new on the right).
4. One explainer per subject is the rule. Make a second only when the subject works through two separate mechanisms and a reader who saw one would miss half of it.

## Draw three, keep one

1. Copy `assets/kit.css` and `assets/kit.js` next to the output. Read `assets/example-contrast.html` and `assets/example-process.html` for the file structure.
2. Draw three drafts, one per shape in step 3 above.
3. Run `node scripts/check.mjs <file>` on each. Fix what it reports.
4. Grade each draft with `references/rubric.md`. Use a different model or a fresh session from the one that drew it: the grader sees the file and the source text, nothing else.
5. Take the best draft. If any score is below 2, revise it with the grader's notes and grade again, three times at most. If it still fails, do not ship it.

## The panel

- Kicker: the subject's name.
- Headline (`h3`): one claim in one sentence, present tense, no bold.
- Caption (`p.cap`): one sentence with the consequence. No number without a source.
- Drawing: an SVG with `viewBox="0 0 680 250"` and `aria-hidden="true"`. The text says everything the drawing says.

## The drawing

- Hairlines of 1 px. No dashed or dotted lines, no shading, no icons, no figures.
- Draw the real structure in simple marks: a lattice as hexagons, a membrane as a row of cells, an orbit as an arc.
- The accent colour is for the subject only: the ion, the photon, the sensor. Everything else is ink at low opacity. Use the kit's `L` (subject), `W` (ink) and `BG` (ground), never a hard-coded colour, so the drawing works in light and dark and with any accent.
- Put box corners, node centres, line ends and label anchors on the 20 px grid. Moving things may travel between grid points.
- Labels stay inside the viewBox and never cross a shape.
- The first frame already shows the subject.

## The motion

- One motion shows the mechanism, slow and looped. Move things only through `loop((t, dt) => …)`.
- Call `cycle(540)` or `cycle(1080)` once, right before `loop(`. That is one cycle of 15 or 30 seconds. The kit draws a very small progress ring from it.
- Under `prefers-reduced-motion` the drawing stops on a frame that shows the end state.

## The kit

`grid(svg, w, h)` draws the faded grid. `el(parent, tag, attrs, text)` adds an SVG element. `atom(parent, x, y, r)` is the moving subject. `station(parent, x, y, w, h)` is a box where work happens: call the result with 0 to 1 while the subject is inside, and with `null` when it is idle. The kit dims the grid behind outlined boxes. `tag(...)` draws a callout, `hex(...)` and `blob(...)` give shapes. Classes: `h` hairline, `hf` faint hairline, `lm` accent line, `w` ink label, `l` accent label.

URL parameters: `?theme=light|dark`, `?accent=<hex without #>`, `?flat=1` (no panel ground), `?text=0` (the host page shows the headline and caption). The labels always show: never hide explanatory text. In an iframe, the kit posts `{ type: "envisioning-explainer-height", src, height }` to the host, which sets the frame's height so nothing scrolls. On a page with many explainers, load only the frames near the screen: each one animates all the time.
