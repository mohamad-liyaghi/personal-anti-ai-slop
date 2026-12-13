<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.png">
  <img src="assets/banner-light.png" width="100%" alt="Left: a padded marketing sentence and a try/except that catches every Exception, with the tells underlined. Right: the same sentence cut to one plain line and the except narrowed to UserNotFound.">
</picture>

# Anti-AI-slop skill for coding agents

This is a skill for Claude Code, Codex, Cursor and other coding agents. It lists the habits that make AI output easy to spot, such as opening a reply with "Great question!" or catching every exception and ignoring it, and tells the agent what to write instead.

[Claude Code](#claude-code) · [Codex](#codex) · [Cursor](#cursor) · [Gemini CLI](#gemini-cli) · [GitHub Copilot](#github-copilot) · [Windsurf](#windsurf) · [Cline](#cline) · [Kimi Code CLI](#kimi-code-cli) · [Qoder](#qoder) · [Antigravity](#antigravity) · [OpenCode](#opencode) · [Amp](#amp) · [Qwen Code](#qwen-code) · [Aider](#aider) · [Continue](#continue) · [Zed](#zed) · [skills.sh](#skillssh) · [Any other agent](#any-other-agent)

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop
```

The installer asks which agents you use and whether to install for this project or for every project, then copies the files. It needs Node 18 or later and nothing else.

## Before and after

A status report after a one-line fix:

```diff
- ## ✅ Summary
- Successfully implemented a robust fix for the login issue! 🎉
- All tests pass and everything works seamlessly.
+ Login accepts emails with a plus sign. test_login_plus_address passes.
+ Not tested: the mobile app.
```

Loading a config file:

```diff
  def load_config(path):
-     try:
-         with open(path) as f:
-             return json.load(f)
-     except Exception as e:
-         print(f"Error loading config: {e}")
-         return {}
+     with open(path) as f:
+         return json.load(f)
```

A missing or broken config file now stops the program with a clear error instead of running it with no settings.

## Install

Every `npx` line below installs into the current project. Add `--global` to install for every project.

### Claude Code

```sh
claude plugin marketplace add mohamad-liyaghi/personal-anti-ai-slop
claude plugin install anti-ai-slop@personal-anti-ai-slop
```

### Codex

```sh
codex plugin marketplace add mohamad-liyaghi/personal-anti-ai-slop
codex plugin add anti-ai-slop@personal-anti-ai-slop
```

### Cursor

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop --agent cursor
```

To have it as a rule that loads on every task instead:

```sh
curl -fsSL --create-dirs -o .cursor/rules/anti-ai-slop.mdc https://raw.githubusercontent.com/mohamad-liyaghi/personal-anti-ai-slop/main/adapters/cursor/anti-ai-slop.mdc
```

### Gemini CLI

```sh
gemini extensions install https://github.com/mohamad-liyaghi/personal-anti-ai-slop
```

### GitHub Copilot

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop --agent copilot
```

To add it to your repository instructions instead:

```sh
mkdir -p .github && curl -fsSL https://raw.githubusercontent.com/mohamad-liyaghi/personal-anti-ai-slop/main/adapters/copilot/copilot-instructions.md >> .github/copilot-instructions.md
```

### Windsurf

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop --agent windsurf
```

To have it as an always-on rule instead:

```sh
curl -fsSL --create-dirs -o .windsurf/rules/anti-ai-slop.md https://raw.githubusercontent.com/mohamad-liyaghi/personal-anti-ai-slop/main/adapters/windsurf/anti-ai-slop.md
```

### Cline

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop --agent cline
```

To have it as a rule instead:

```sh
curl -fsSL --create-dirs -o .clinerules/anti-ai-slop.md https://raw.githubusercontent.com/mohamad-liyaghi/personal-anti-ai-slop/main/adapters/cline/anti-ai-slop.md
```

### Kimi Code CLI

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop --agent kimi
```

### Qoder

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop --agent qoder
```

### Antigravity

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop --agent antigravity
```

### OpenCode

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop --agent opencode
```

### Amp

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop --agent amp
```

### Qwen Code

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop --agent qwen
```

### Aider

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop --agent aider
aider --read CONVENTIONS.md
```

### Continue

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop --agent continue
```

### Zed

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop --agent zed
```

### skills.sh

```sh
npx skills add mohamad-liyaghi/personal-anti-ai-slop
```

### Any other agent

If your agent reads `AGENTS.md`, add the rules to it:

```sh
curl -fsSL https://raw.githubusercontent.com/mohamad-liyaghi/personal-anti-ai-slop/main/AGENTS.md >> AGENTS.md
```

## What's inside

- [`SKILL.md`](skills/anti-ai-slop/SKILL.md): twenty one-line rules and a short check the agent runs before it hands work back. Anything you chose on purpose, such as a brand colour or a convention already in your code, ranks above these rules.
- [`writing.md`](skills/anti-ai-slop/references/writing.md): 44 patterns in prose, docs and UI copy, each with the tell, the fix and a before and after.
- [`code.md`](skills/anti-ai-slop/references/code.md): 36 patterns in code, comments and tests.
- [`design.md`](skills/anti-ai-slop/references/design.md): 27 patterns in screens and visual design.
- [`process.md`](skills/anti-ai-slop/references/process.md): 28 patterns in reports, commits and pull requests, and how much testing a change needs.

The agent reads only `SKILL.md` on every task, about 1,000 tokens, and opens a reference page when the work calls for it.

Every agent-specific file (`AGENTS.md`, `adapters/`, the plugin manifests) is generated from `skills/` by `scripts/build-adapters`, and CI fails if one is out of date.

## License

[MIT](LICENSE).

## Acknowledgements

The patterns draw on [anti-slop](https://github.com/miqdadbadjuber/anti-slop) (MIT), whose multi-agent packaging this repository also learned from, Wikipedia's [Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) by WikiProject AI Cleanup, and the [humanizer](https://github.com/blader/humanizer) skill (MIT). The text here is original. The banner is set in Source Serif 4 and JetBrains Mono, both under the SIL Open Font License 1.1.
