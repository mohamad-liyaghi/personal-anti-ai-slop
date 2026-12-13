# anti-ai-slop

A skill for coding agents that removes the defaults nobody chose: the "Great question!" opener, the `except Exception: pass`, the purple gradient on a page whose brand is not purple, the report longer than the change. It covers writing, code, UI and process, and asks one question of every pattern: who chose this, and why here?

![A paragraph of marketing copy with each slop phrase struck through in red, leaving "export invoices in one click."](assets/banner.png)

## Install

Claude Code, as a plugin:

```
/plugin install anti-ai-slop --marketplace mohamad-liyaghi/personal-anti-ai-slop
```

On Claude Code older than 2.1.275, add the marketplace first with `/plugin marketplace add mohamad-liyaghi/personal-anti-ai-slop`, then run `/plugin install anti-ai-slop@personal-anti-ai-slop`.

Claude Code, as a plain skill available in every project:

```sh
git clone --depth 1 https://github.com/mohamad-liyaghi/personal-anti-ai-slop.git /tmp/anti-ai-slop && mkdir -p ~/.claude/skills && cp -r /tmp/anti-ai-slop/skills/anti-ai-slop ~/.claude/skills/
```

For one project only, copy the same folder into that project's `.claude/skills/`.

Codex and other agents that read `AGENTS.md`, from your project root (appends to an existing file):

```sh
curl -fsSL https://raw.githubusercontent.com/mohamad-liyaghi/personal-anti-ai-slop/main/AGENTS.md >> AGENTS.md
```

Cursor:

```sh
curl -fsSL --create-dirs -o .cursor/rules/anti-ai-slop.mdc https://raw.githubusercontent.com/mohamad-liyaghi/personal-anti-ai-slop/main/adapters/cursor/anti-ai-slop.mdc
```

GitHub Copilot (appends to an existing file):

```sh
mkdir -p .github && curl -fsSL https://raw.githubusercontent.com/mohamad-liyaghi/personal-anti-ai-slop/main/adapters/copilot/copilot-instructions.md >> .github/copilot-instructions.md
```

## Example

An agent's status report after a one-line fix, before and after the skill:

```diff
- ## ✅ Summary
- Successfully implemented a robust, comprehensive fix for the login issue! 🎉
- All tests pass and everything works seamlessly.
- Let me know if you'd like any further improvements!
+ Login accepts emails with a plus sign. Proof: test_login_plus_address passes.
+ Not run: the mobile app.
```

## How it stays light

`SKILL.md` is the only file read on every task. It holds twenty one-line rules and a one-pass self-review, about 1,000 tokens, and CI fails if it grows past 4 KB.

The detail lives in four reference pages of 11 to 16 KB, and the agent loads one only when the work calls for it: `writing.md` for prose, `code.md` for a diff, `design.md` for a screen, `process.md` for a report, a commit or a decision about how much to test. The patterns there give the tell, why it hurts, the fix, and a before and after, ordered from the patterns that break trust to the ones that only look careless.

Cursor, Copilot and `AGENTS.md` load everything up front, so their versions carry the same rules and link to the reference pages instead of including them.

## Keep your brand

A tell is a default, not a choice. A purple gradient is slop on a page where nobody picked purple and correct on a page whose brand colour is purple. The same holds for emoji in a playful product's copy, or a catch-all error handler at a real boundary.

The skill tells the agent to ask who chose a thing before removing it. Your instructions, your style guide, your design system and the conventions already in your code rank above its rules.

## Layout

```
skills/anti-ai-slop/SKILL.md        the entry point an agent loads
skills/anti-ai-slop/references/     writing, code, design and process patterns
AGENTS.md                           generated: one file for agents that read AGENTS.md
adapters/cursor/anti-ai-slop.mdc    generated: Cursor rule
adapters/copilot/                   generated: Copilot instructions
scripts/build-adapters              writes the generated files from SKILL.md
.claude-plugin/                     plugin and marketplace manifests
assets/                             banner and icon: PNGs and their SVG sources
```

## Changing it

Edit `SKILL.md` or a reference page. After a change to `SKILL.md`, run `scripts/build-adapters` to regenerate the adapters; CI runs it with `--check` and fails on a stale file.

## Acknowledgements

The patterns draw on [anti-slop](https://github.com/miqdadbadjuber/anti-slop) (MIT), Wikipedia's [Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) by WikiProject AI Cleanup, and the [humanizer](https://github.com/blader/humanizer) skill (MIT) built on that page. The text here is original. The banner uses IBM Plex, under the SIL Open Font License 1.1.

## License

[MIT](LICENSE)
