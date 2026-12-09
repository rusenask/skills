# skills

Reusable agent skills, adopted across projects.

| Skill | What it does |
|-------|--------------|
| [`auto-research`](./auto-research) | Test competing changes against a fixed benchmark, record their effects, and confirm the winner against regression checks. Adapted from [dzhng/skills](https://github.com/dzhng/skills) (MIT). |
| [`ui-council`](./ui-council) | Improve a web UI's design in tracked, verifiable rounds by hill climbing against a panel of independent LLM reviewers, scored side by side with the products it competes with. |
| [`backend-council`](./backend-council) | The same loop for backend code: score a pinned scope beside a frozen reference on long-term design, structure, interfaces, simplicity, readability, edge cases, test value and operability, verify every claim, fix, re-score. |
| [`ratchet-files`](./ratchet-files) | Keep every source file small enough for an agent to read whole: find and split oversized files, and install a pre-commit + CI ratchet that stops them growing. Adapted from [dzhng/skills](https://github.com/dzhng/skills) (MIT). |
| [`video`](./video) | Make motion-graphics videos in code (Remotion) with a synthesized, cue-locked score: vertical shorts, launch films, data stories and series. Idea first, tension and release, human timing, data-checked claims, fresh-eyes critique and measured audio every cut. Ships a working template. Adapted from [dzhng/skills](https://github.com/dzhng/skills) (MIT). |
| [`closeout-review`](./closeout-review) | Closeout pass on a finished change: runs refactor-clean, then diff-review, then write-docs, looping until a full pass adds nothing. |
| [`refactor-clean`](./refactor-clean) | Refactor to the shape the code would have if designed today — one owner per concept, no compatibility sediment. |
| [`diff-review`](./diff-review) | Audit a diff against hygiene and design rules (names, stale references, guards, comments, tests, boundaries). Not a bug hunt. |
| [`write-docs`](./write-docs) | Write docs as a glossary of principles and pointers, not a copy of the code. |
| [`find-state-machines`](./find-state-machines) | Find lifecycles whose state and transitions are scattered across flags, effects and callbacks, make them explicit, and give every non-terminal state a guaranteed way out. From [dzhng/skills](https://github.com/dzhng/skills) (MIT). |
| [`audit-performance`](./audit-performance) | Audit performance as bounded work and forward progress: quantify amplification, falsify severity, rank fixes, prove them red/green. From [dzhng/skills](https://github.com/dzhng/skills) (MIT). |

Each skill is a self-contained directory with a `SKILL.md` (the entry point an
agent loads), plus any templates and scripts it needs.

## Install

- **Claude Code** discovers one skill per `~/.claude/skills/<name>/`, so run
  [`scripts/install`](scripts/install) after cloning and after every pull. It
  links each skill and removes links to skills that are gone.
- **opencode** reads a directory of skills: add this repository's root to
  `skills.paths` in its config once.

## Adding a skill

Run `node scripts/check-skills.mjs` before opening a PR. It checks that each
skill's `name` matches its directory, that the name does not shadow a Claude
Code bundled skill or alias, and that every relative link resolves. Skills
adapted from elsewhere keep the source's license beside them and a Provenance
section saying what changed.
