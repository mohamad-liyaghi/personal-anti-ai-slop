---
name: anti-ai-slop
description: Removes AI slop, the defaults nobody chose, from writing, code, UI and reports. Load it before you deliver anything a person will read, review or use (prose, docs, UI copy, a diff, a commit or PR, a page or component, a status report) and when asked to review or de-slop existing work.
---

# Anti AI slop

Slop is a default nobody chose. The purple gradient, the emoji heading, the `try/except` around code that cannot fail, the list of exactly three: each arrived because it is what usually comes next, and nobody decided it belonged here.

The same thing is fine as a choice. If purple is the brand colour, use purple. So one question tests every pattern in this skill: **who chose this, and why here?** The user's instructions, a brand or style guide, a design system and the conventions already in the codebase are all answers, and they outrank this skill. Never strip a brand colour, a house voice or an established pattern because it appears on a list.

One tell proves nothing. Look for clusters, and fix first what breaks trust. Bland is a default too: the goal is work with decisions in it, and a text or page with every feature sanded off has none.

## Rules

### Everything

1. Lead with the result. No opener, no closer, no recap of what was just said.
2. Claim only what you verified. "Fixed", "tested" and "works" need evidence you can show; write "not run" where it was not.
3. Invent nothing: no numbers, names, quotes, reviews or sample data presented as real.
4. Size the output and the testing to the task. A one-line change gets one check and a few lines.
5. Say each thing once.

### Writing

6. Prefer the specific fact to the adjective. A sentence that could describe any product gets a fact or gets cut.
7. No structure by reflex: lists of three, "not X but Y", a question you answer yourself, a quotable last line.
8. Formatting carries meaning or goes: bold, headings, bullets, emoji, em dashes.
9. Hedge once, on the part that is in doubt, and give the reason.

### Code

10. A comment gives the reason, the limit or the surprise. It never restates the code or tells the story of the change.
11. Handle the failures that can happen, by name. No catch-all, no silent fallback, no guard against the impossible.
12. Build what was asked: no speculative options, layers, flags or compatibility shims, and no edits outside the task.
13. Search the codebase before adding a helper, a dependency or a new pattern.
14. A test fails when the behaviour breaks. Never weaken a check to get a green run.

### UI

15. Colour, type, radius, shadow and motion come from the project's system. If there is none, state a direction before you build.
16. One accent, used for the main action. Decoration that explains nothing goes.
17. Every control does something real. Every data view has an empty, a loading and an error state.
18. Nothing clips or overflows at phone width, text passes contrast, keyboard focus is visible.

### Process

19. Stay in scope, and report what you skipped or could not verify.
20. Commit and PR text says why and how it was verified. The diff already says what.

## References

Each lists its patterns by severity: the tell, why it hurts, the fix, a before and after. Load only the one for the work in hand.

| When you are | Load |
|---|---|
| writing or editing prose, docs, UI copy, emails, replies | `references/writing.md` |
| writing or reviewing code, comments or tests | `references/code.md` |
| building or changing anything visual | `references/design.md` |
| writing a report, commit, PR or review, or deciding how much to test | `references/process.md` |

## Before you finish

Read your own output once as the person receiving it: the diff, the text, or a screenshot of the screen.

1. For each thing that stands out, ask who chose it. Fix or cut what nobody did.
2. Cut every sentence, comment, section and file the reader would not miss.
3. Check each claim against evidence you hold. Mark the rest "not verified".
4. Stop after one pass. Polishing beyond the size of the task is slop as well.
