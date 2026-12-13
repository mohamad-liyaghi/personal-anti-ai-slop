# Process

For status reports, commits, PR text and reviews, and for deciding how much to test. Too much is slop here as well: a check nobody needed and a report nobody reads cost the same attention as filler prose.

Each entry gives the tell, why it hurts and the fix, then a before and after.

## Size the task first

| Size | What it is | Test | Report |
|---|---|---|---|
| tiny | text, a link, config, a rename, markup with no visual change, a small contained fix | the touched code's tests once, plus one direct proof (a grep, a request, a log line); no full build, no screenshots | up to 5 lines |
| normal | a behaviour change; a visible change to an existing screen | the touched code's tests and the repo's standard checks; if users see it, one phone and one desktop screenshot, looked at | up to 15 lines |
| big | a new page or design, a release, anything touching money, sign-in, permissions, data deletion or a migration | walk the main path as a user in a test environment; the look pass in `design.md` if it has UI | one line per acceptance criterion: what you saw, or "not checked" |

- No size given: take the smallest that fits. Money, sign-in, data loss and new designs are never tiny.
- If the requester asks for more than the size, do it and say so in one line.
- Heavy tools (the full suite, a comparison build of the base branch, pixel diffs, performance audits, whole-site diffs) run when someone asks for them or the task is big.
- Ask what this change could break, and test that. Spend the budget on the riskiest step, usually the one the user clicks.
- A step you cannot test (it needs payment, production access or a paid API) is named at the start, with who will check it.

## Report shape

```
Changed: <what and where>
Proof: <the command and its result, or what you saw>
Not done or not verified: <omit the line if there is nothing>
```

Write only the sections that have content. State each number once. A five-line report needs no headings.

## 1. False or unbacked

**Unverified "done".** "Fixed", "works now", "should be working" with nothing run. The reader builds on it and finds out later. Say what ran and what it showed, and mark the rest "not run".
- Before: `Fixed the login bug. Everything works now.`
- After: `Login accepts emails with a plus sign. Proof: test_login_plus_address passes. Not run: the mobile app.`

**Buried failure.** "All tests pass" after running a subset, a failure mentioned in paragraph four, "mostly working". The reader takes the headline. Lead with what failed.
- Before: `Great progress! The suite is green apart from a couple of edge cases.`
- After: `2 of 14 tests fail, both in export. Output below.`

**Proxy proof.** Evidence for something next to the claim: it compiles, the linter is green, the deploy job succeeded, "the code looks correct". None of it shows the behaviour changed. Observe the behaviour: call the endpoint, load the page, read the running version.
- Before: `Deployed. Pipeline green.`
- After: `Live: /health reports build 4f2a9c1, and /orders?status=open returns 12 rows (was 0).`

**Step claimed, not done.** "Tested on mobile" after narrowing a desktop window; "reviewed all files" after reading three. It is a false statement even when the work is fine. Describe exactly what you did.
- Before: `Tested on mobile.`
- After: `Checked at 390 px in desktop Chrome. Not checked on a phone.`

**Moved goalposts.** The task quietly redefined as whatever got done: the failing test disabled, the hard case dropped, partial work labelled complete. Honest partial work is useful and a false "done" is not. Report it as partial, with the reason.
- Before: `Import feature complete.`
- After: `Partial: CSV import works. XLSX not started; the parser needs a licence decision.`

**Silent scope change.** Extra work or skipped work that the report does not mention. The reviewer checks the wrong things. One line for each.
- Before: (nothing)
- After: `Also renamed OrderRow to OrderLine: the fix touched every use. Skipped the admin page; it has its own table.`

**Misplaced decision.** A choice that belongs to the owner (what users see, what gets deleted, what costs money) made without a word. Or the reverse: a technical detail you could settle, handed back as "Would you like me to…?". Make your own technical calls and note them. Put the owner's decisions to them as one question, with your recommendation.
- Before: `Would you like me to add error handling?`
- After: `Added a retry for timeouts. Your call: should a failed payment cancel the order or hold it for 24 hours? I recommend hold.`

## 2. Too much

**Over-testing.** A one-line change given the checks of a release. It burns time and buries the one proof that matters. Match the size table.
- Before: one URL changed; ran full builds of two branches, the whole suite and a diff of every built page.
- After: searched the build output for the old URL (0 hits) and requested the page once (200, new link present).

**Ritual check.** A check run because it exists and not because this change could fail it: a performance audit after a copy edit. Name what the change could break and run the check that would catch that.
- Before: a performance audit after changing a button label
- After: the page loaded once to read the new label.

**Evidence pile.** Fifty screenshots nobody looked at, with the clipped button plain to see in number twelve. Volume replaces looking. Take two screenshots and examine them.
- Before: 50 screenshots attached
- After: 2 screenshots and one line: `Save clipped at 390 px; fixed, second shot shows it.`

**Repeated run.** A passing check run again for comfort, or before and after when only after matters. Run it once and keep the output.
- Before: the suite run three times, green each time
- After: run once, output kept.

**Baseline noise.** The same old failures listed again in every report. Readers learn to skip the section, and a new failure hides among them. Record the baseline once, file the old failure, and report only what changed.
- Before: `Accessibility scan: 6 failures` (five of them known for months)
- After: `Accessibility scan: 1 new failure, the date picker on /checkout. 5 known ones unchanged.`

**Report longer than the change.** Nine hundred words and eleven headings for a one-line fix, required sections filled with "None", the task restated to the person who set it. Use the report shape above at the size of the task.
- Before: `## Summary` `## Background` `## Approach` `## Changes` `## Testing` `## Risks: None` `## Next steps: None`
- After: `Changed the docs link in the footer to /docs/start. Proof: the built page contains the new URL and it returns 200.`

**Diary.** "First I looked at…, then I tried…, after that…". The reader wants the result. Give the result, the proof and the open items. A dead end appears only when it saves the next person time.
- Before: `I started by exploring the codebase, then examined the auth module...`
- After: `Cause: the session cookie lacked SameSite. Fixed in auth/session.py.`

**Repeated number.** The same figure in the summary, the details and the conclusion. State it once, where the reader needs it.
- Before: `Load time fell 40%` in the summary, the details and the conclusion
- After: once, in the first line.

**Self-grading.** "Comprehensive", "robust", "production-ready", "successfully implemented", "thoroughly tested". Adjectives are not evidence. Say what was done and let the reader grade it.
- Before: `Successfully implemented a robust, comprehensive validation layer.`
- After: `Added validation for quantity (1 to 99) and email format, with 6 tests.`

**Unasked extras.** A "future improvements" list, recommendations, closing offers, and plan or summary files left in the repo. Each is more to read and to clean up. Mention one follow-up only when skipping it is a risk.
- Before: `Future improvements: caching, translations, dark mode.`
- After: `Follow-up needed: the old endpoint still accepts unsigned requests.`

**Status theatre.** A check-mark emoji on every line, a celebratory closer. It signals success without showing it. Write "done", "failed" or "not run".
- Before: `✅ Tests ✅ Lint ✅ Build 🎉`
- After: `Tests and lint pass. Build not run.`

**Unranked findings.** A review with twenty nits and the one real bug at number fourteen. The author fixes the first five and merges. Most severe first, and cut what would not change a decision.
- Before: `1. Typo in a comment` ... `14. Password written to the log`
- After: `1. Blocking: password written to the log (auth.py:88).`

## 3. Commits, PRs and reviews

**Vague subject.** "Update files", "Fix bug", "Improvements", "WIP", "Address feedback". The log becomes unsearchable. Write an imperative line that says what changes for a user of the code.
- Before: `Fix bug`
- After: `Reject orders with zero quantity`

**Diff recital.** A body that lists the files and functions touched. The diff shows that. Write why the change was needed, what could go wrong and how you verified it.
- Before: `Modified cart.py, updated validate(), added test.`
- After: `Zero-quantity lines reached checkout and produced empty invoices. Reject them in validate(). Covered by test_zero_quantity.`

**Template PR.** "Summary", "Changes", "Testing" and "Notes" headings, with emoji, around a three-line fix. If the repo has a PR template, fill it briefly. If it has none, two sentences are enough for a small change.
- Before: `## 📋 Summary` `## ✨ Changes` `## 🧪 Testing` for a one-line fix
- After: `The last page was dropped when the total was a multiple of the page size. Covered by test_last_page.`

**Inflated title.** "Comprehensive overhaul of the authentication system" for a renamed variable. Reviewers plan their time by the title. Describe the size truthfully.
- Before: `Major refactor of order processing`
- After: `Rename OrderRow to OrderLine`

**Mixed commit.** Formatting, a refactor and a behaviour change in one commit. It cannot be reviewed or reverted cleanly. Split by purpose.
- Before: `Format files, extract helper, fix rounding`
- After: three commits, the rounding fix alone in the last.

**"Tested manually".** No command, no steps, no result. Nobody can repeat it. Give the command or the clicks and what happened.
- Before: `Testing: tested manually, works.`
- After: `Testing: added an item with quantity 0 in the cart UI; saw "Quantity must be at least 1".`

**Chat in the log.** "As discussed", "per your request", "Here's the fix". The log is read years later by someone who was not in the conversation. Write for that reader.
- Before: `As discussed, here's the fix we talked about`
- After: `Round totals half-up to match the invoice PDF`

**Empty review.** "LGTM!" on a diff you did not read, a praise sandwich, a nit with no reason, "consider refactoring" with no direction. The author learns nothing and the bug ships approved. Each comment says what, why and how serious; approve only what you read.
- Before: `Nice work! Maybe clean this up a bit?`
- After: `Blocking: this query runs once per row (line 48). Fetch the customers in one query before the loop.`

**Bug report without a path.** "It doesn't work." Nobody can act on it. Give the steps, what you expected, what happened, and the version.
- Before: `Export is broken.`
- After: `Export on /orders with a date filter downloads an empty CSV. Expected 12 rows. Version 2.3.1, Firefox.`
