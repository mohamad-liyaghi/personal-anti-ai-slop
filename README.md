<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.png">
  <img src="assets/banner-light.png" width="100%" alt="A padded sentence with the padding struck through. What is left reads: you can export invoices as CSV from the Billing page.">
</picture>

# Anti-AI-slop skill for coding agents

> ✅ All tests pass. Ready to merge!

The agent that wrote this never ran the tests.

This skill is a list of habits like that one, from the "Great question!" opener to the `except` block that swallows every error, each with what to do instead. It works in Claude Code, Codex, Cursor and 13 other coding agents.

<a href="#claude-code"><img src="assets/agents/claude-code.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Claude Code</a> · <a href="#codex"><img src="assets/agents/codex.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Codex</a> · <a href="#cursor"><img src="assets/agents/cursor.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Cursor</a><br>
<a href="#gemini-cli"><img src="assets/agents/gemini-cli.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Gemini CLI</a> · <a href="#github-copilot"><img src="assets/agents/github-copilot.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Copilot</a> · <a href="#windsurf"><img src="assets/agents/windsurf.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Windsurf</a><br>
<a href="#cline"><img src="assets/agents/cline.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Cline</a> · <a href="#kimi-code-cli"><img src="assets/agents/kimi.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Kimi Code</a> · <a href="#qoder"><img src="assets/agents/qoder.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Qoder</a><br>
<a href="#antigravity"><img src="assets/agents/antigravity.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Antigravity</a> · <a href="#opencode"><img src="assets/agents/opencode.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;OpenCode</a> · <a href="#amp"><img src="assets/agents/amp.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Amp</a><br>
<a href="#qwen-code"><img src="assets/agents/qwen-code.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Qwen Code</a> · <a href="#aider"><img src="assets/agents/aider.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Aider</a> · <a href="#continue"><img src="assets/agents/continue.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Continue</a><br>
<a href="#zed"><img src="assets/agents/zed.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Zed</a> · <a href="#skillssh"><img src="assets/agents/skills-sh.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;skills.sh</a> · <a href="#any-other-agent"><img src="assets/agents/agents-md.png" width="20" height="20" align="absmiddle" alt="">&nbsp;AGENTS.md</a>

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop
```

The installer asks which agents you use and whether to install for this project or for every project, then copies the files. It needs Node 18 or later.

## Before and after

### Commit message

```diff
- feat: ✨ implement robust and scalable authentication solution
-
- This commit introduces a comprehensive login protection system that
- seamlessly integrates with the existing codebase, enhancing security.
+ Lock an account for 15 minutes after 5 failed sign-ins
+
+ Nothing limited password guessing on /login.
+ Tested with test_lockout_after_five_failures.
```

The subject says what the change does. The body says why it was needed and how it was checked.

### Error handling

```diff
- # Function to get a user by ID
  def get_user(user_id):
      try:
-         # Fetch the user from the database
-         user = db.users.get(user_id)
-         return user
-     except Exception as e:
-         logger.error(f"An error occurred: {e}")
+         return db.users.get(user_id)
+     except UserNotFound:
          return None
```

A missing user still returns `None`. A dropped database connection now raises, instead of looking like a user who does not exist.

### A landing page section

```diff
- <section class="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-3xl shadow-2xl">
-   <h1>✨ Supercharge Your Workflow</h1>
-   <p>Unlock the power of seamless invoicing.</p>
+ <section class="bg-surface rounded-md">
+   <h1>Send an invoice from your phone</h1>
+   <p>Clients pay by card. You get a CSV for your accountant.</p>
  </section>
```

The colours and radius come from the project's own tokens, and the copy says what the product does.

### Status report

```diff
- ## ✅ Summary
- I've successfully implemented a robust fix for the login issue! 🎉
-
- ### Key Changes
- - Enhanced email validation
- - Improved error handling
- - Updated tests
-
- Everything is working perfectly and is ready for production!
+ Sign-in accepts emails with a plus sign (a+b@example.com).
+ test_login_plus_address passes. Not tested: the mobile app.
```

It leads with the result and names the one thing that was not tested.

## Install

Every `npx` line below installs into the current project. Add `--global` to install for every project.

### <img src="assets/agents/claude-code.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Claude Code

```sh
claude plugin marketplace add mohamad-liyaghi/personal-anti-ai-slop
claude plugin install anti-ai-slop@personal-anti-ai-slop
```

### <img src="assets/agents/codex.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Codex

```sh
codex plugin marketplace add mohamad-liyaghi/personal-anti-ai-slop
codex plugin add anti-ai-slop@personal-anti-ai-slop
```

### <img src="assets/agents/cursor.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Cursor

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop --agent cursor
```

To have it as a rule that loads on every task instead:

```sh
curl -fsSL --create-dirs -o .cursor/rules/anti-ai-slop.mdc https://raw.githubusercontent.com/mohamad-liyaghi/personal-anti-ai-slop/main/adapters/cursor/anti-ai-slop.mdc
```

### <img src="assets/agents/gemini-cli.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Gemini CLI

```sh
gemini extensions install https://github.com/mohamad-liyaghi/personal-anti-ai-slop
```

### <img src="assets/agents/github-copilot.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;GitHub Copilot

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop --agent copilot
```

To add it to your repository instructions instead:

```sh
mkdir -p .github && curl -fsSL https://raw.githubusercontent.com/mohamad-liyaghi/personal-anti-ai-slop/main/adapters/copilot/copilot-instructions.md >> .github/copilot-instructions.md
```

### <img src="assets/agents/windsurf.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Windsurf

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop --agent windsurf
```

To have it as an always-on rule instead:

```sh
curl -fsSL --create-dirs -o .windsurf/rules/anti-ai-slop.md https://raw.githubusercontent.com/mohamad-liyaghi/personal-anti-ai-slop/main/adapters/windsurf/anti-ai-slop.md
```

### <img src="assets/agents/cline.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Cline

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop --agent cline
```

To have it as a rule instead:

```sh
curl -fsSL --create-dirs -o .clinerules/anti-ai-slop.md https://raw.githubusercontent.com/mohamad-liyaghi/personal-anti-ai-slop/main/adapters/cline/anti-ai-slop.md
```

### <img src="assets/agents/kimi.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Kimi Code CLI

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop --agent kimi
```

### <img src="assets/agents/qoder.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Qoder

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop --agent qoder
```

### <img src="assets/agents/antigravity.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Antigravity

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop --agent antigravity
```

### <img src="assets/agents/opencode.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;OpenCode

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop --agent opencode
```

### <img src="assets/agents/amp.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Amp

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop --agent amp
```

### <img src="assets/agents/qwen-code.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Qwen Code

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop --agent qwen
```

### <img src="assets/agents/aider.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Aider

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop --agent aider
aider --read CONVENTIONS.md
```

### <img src="assets/agents/continue.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Continue

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop --agent continue
```

### <img src="assets/agents/zed.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;Zed

```sh
npx github:mohamad-liyaghi/personal-anti-ai-slop --agent zed
```

### <img src="assets/agents/skills-sh.svg" width="20" height="20" align="absmiddle" alt="">&nbsp;skills.sh

```sh
npx skills add mohamad-liyaghi/personal-anti-ai-slop
```

### <img src="assets/agents/agents-md.png" width="20" height="20" align="absmiddle" alt="">&nbsp;Any other agent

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

Every agent-specific file (`AGENTS.md`, `adapters/`, the plugin manifests) is generated from `skills/` by `scripts/build-adapters`, and CI fails if one is out of date.

## Token cost

The agent reads `SKILL.md` on every task. It is about 1,000 tokens, and CI fails if it grows past 4 KB. Each reference page is 3,000 to 4,000 tokens and is read only when the task needs it: a commit message pulls in `process.md`, a React component pulls in `design.md` and `code.md`.

## Contributing

Found a habit the skill misses, or a rule that is wrong? See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE).

## Acknowledgements

The patterns draw on [anti-slop](https://github.com/miqdadbadjuber/anti-slop) (MIT), whose multi-agent packaging this repository also learned from, Wikipedia's [Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) by WikiProject AI Cleanup, and the [humanizer](https://github.com/blader/humanizer) skill (MIT). The text here is original. The banner is set in Source Serif 4 and JetBrains Mono, both under the SIL Open Font License 1.1.
