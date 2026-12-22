# Grading rubric

Give the grader the finished file, the source text and this page. Score each criterion 0 to 3, where 3 means nothing to fix. Under 3, write one concrete fix. An explainer passes when no criterion is below 2.

1. Mechanism. After one loop a non-expert can say how it works: what goes in, what changes, what comes out. A labelled box with a moving dot scores 1 at most.
2. Facts. Nothing contradicts the source text. A wrong or contradicting claim scores 0. A plausible specific claim (a number, a name, a status) that the source does not state scores 2 at most. Standard textbook mechanism is fine.
3. Style. A claim as headline with no bold, a one-sentence caption, no dashed or dotted lines, accent on the subject only, one slow motion that stops under reduced motion, key points on the 20 px grid.
4. Legibility. Readable at 640 px wide. Labels inside the viewBox, none overlapping. The first frame already shows the subject.

A problem that `scripts/check.mjs` reports caps style at 1.

Answer format:

```json
{ "mechanism": 2, "facts": 3, "style": 2, "legibility": 3, "fix_mechanism": "…", "fix_facts": "", "fix_style": "…", "fix_legibility": "" }
```
