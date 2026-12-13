# Contributing

Thanks for taking the time. The most useful contribution is a habit you keep seeing in agent output that this skill misses, or a rule here that is wrong.

## Report a pattern

Open an issue with:

- the agent and model that produced it, if you know;
- a short real example, trimmed to the lines that show the habit;
- what a careful person would have written instead.

One habit per issue. Screenshots are welcome for UI patterns.

## Change a pattern

1. Edit the page it belongs to under `skills/anti-ai-slop/references/`: `writing.md`, `code.md`, `design.md` or `process.md`. Keep the existing shape of an entry: the tell, why it hurts, the fix, then a before and after.
2. Change `skills/anti-ai-slop/SKILL.md` only for a rule that applies to almost every task. It is read on every run, so CI keeps it under 4 KB.
3. Regenerate the agent files and run the tests:

   ```sh
   python3 scripts/build-adapters
   npm test
   ```

   Do not edit `AGENTS.md`, `adapters/` or the plugin manifests by hand. They are generated from `skills/`, and CI fails if they are out of date.
4. Open a pull request that says which habit it targets and shows one before and after.

## Add an agent

Add the agent to the `AGENTS` list in `bin/install.mjs` (and to `scripts/build-adapters` if it needs its own rule file or manifest), then add an install section and an icon to the README (record the icon's source in `assets/agents/SOURCES.md`). Link the agent's own documentation for the file format in the pull request, so the path can be checked.

## What gets merged

- Patterns seen in real output, not guessed ones.
- Fixes that say what to do instead, not only what to avoid.
- Text that follows the skill itself: short, plain and specific.

A rule that would make agents flag a deliberate choice, such as a brand colour or a convention a codebase already uses, will not be merged. The skill ranks those choices above its own rules.
