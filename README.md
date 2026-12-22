# Envisioning explainer skill

This skill teaches your AI agent to draw the animated explainers on [our technology pages](https://www.envisioning.com/technologies): one small looping panel that shows how one technology works.

The agent draws three drafts, a script checks the drawing rules, a second model grades each draft on mechanism, facts, style and legibility, and the best one is revised until it passes or is dropped. [How we make the explainers](https://www.envisioning.com/research/method/explainers) shows that process on a real example, failed drafts included.

## What is in the repository

- `skills/explainer/SKILL.md`: the steps and the drawing rules.
- `skills/explainer/references/rubric.md`: what the grader scores and what passes.
- `skills/explainer/scripts/check.mjs`: the rules a script can check. Node, no dependencies.
- `skills/explainer/assets/`: the drawing kit (`kit.js`, `kit.css`) and two finished explainers. Open either HTML file in a browser.

The kit's default accent is our lime. Pass `?accent=` with your own colour, and `?theme=light` for a light page.

## Install

In a Claude Code session, run:

```
/plugin marketplace add envisioning/explainer-skill
/plugin install envisioning-explainer@envisioning-explainer
```

Then ask for an explainer of something, with a text it can draw the facts from.

The skill follows the Agent Skills format. For another agent, copy `skills/explainer` to wherever it loads skills from.

## License

The code is MIT. The skill text is CC BY 4.0. See `NOTICE.md` and `LICENSE`.

Made by Envisioning, https://www.envisioning.com
