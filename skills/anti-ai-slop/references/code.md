# Code

For writing or reviewing code, comments and tests. Commit and PR text is in `process.md`.

Each entry gives the tell, why it hurts and the fix, then a before and after. The conventions of the codebase you are in outrank every entry here.

## Keep these

- A comment that gives a reason, a constraint, a unit, an invariant, a security or concurrency note, or a workaround with its issue link.
- Error handling at a real boundary: network, disk, user input, parsing, another team's service.
- Validation where untrusted data enters the system.
- An abstraction with two real callers today. A compatibility shim when published consumers exist.
- API docs that repeat the signature, in a project that documents its public API that way.

## 1. Hides failure

**Swallowed error.** A broad catch that passes, logs and continues, or returns `None`. The failure surfaces three calls later as wrong data with no trace of its cause. Catch the error you expect, by name, where you can do something about it. Let the rest raise.
```python
# before
try:
    order = load_order(order_id)
except Exception:
    order = None

# after
try:
    order = load_order(order_id)
except OrderNotFound:
    return not_found(order_id)
```

**Silent fallback.** On failure the code substitutes a default, an empty list or sample data, so a broken dependency looks like a quiet day. Fail loudly, or pass the degraded state to the caller so the screen can show it.
- Before: `const orders = await fetchOrders().catch(() => [])`
- After: `const orders = await fetchOrders()` and the view renders its error state.

**Silenced alarm.** The check is switched off in place of fixing the fault: `# type: ignore`, `@ts-ignore`, `as any`, `eslint-disable`, `verify=False`, `--no-verify`, a raised timeout, a skipped test. The fault is still there and now nothing reports it. Fix the cause. When suppression is right, limit it to one line and write the reason.
- Before: `// @ts-ignore` above `const total = order.amount * rate`
- After: `const total = order.amount * Number(form.rate)` (the form field was a string)

**Test that cannot fail.** It asserts on the mock it just configured, has no assertion, or copies its expected value from the current output. It goes green without checking anything. Break the code once and watch the test go red; if it stays green, rewrite it around behaviour.
- Before: `repo.get.return_value = order; assert service.get(1) == order`
- After: `assert service.total(order_with_two_items) == 30`

**Rigged result.** Code or test bent until it passes: a branch for the test's input, a hard-coded expected value, an assertion edited to match wrong output, a failing test deleted. The suite now certifies the bug. Fix the code. If the test was wrong, say why in the commit.
- Before: `if email == "test@example.com": return True`
- After: the validator handles the plus sign that made the test fail.

**Source-text check.** A "verification" that searches the source for a string. It passes while the feature is broken and fails on a harmless rename. Run the behaviour in a test. If you cannot, say "no test".
- Before: `assert "max_retries=3" in open("client.py").read()`
- After: `client.get(flaky_url); assert server.hits == 3`

**Invented API.** A function, option, config key or package that looks right and does not exist. A plausible package name installed unchecked is also a supply-chain risk. Read the installed version's docs or source, then run the line.
- Before: `requests.get(url, retries=3)`
- After: `session.mount("https://", HTTPAdapter(max_retries=3))`

**Stub shipped as done.** `pass`, `return True`, `TODO: implement`, "in a real implementation this would…", a mocked integration left on the main path. The caller believes it works. Implement it, or raise and say so in your report.
- Before: `def send_receipt(order): pass  # TODO`
- After: `def send_receipt(order): raise NotImplementedError("receipt email, tracked in issue 214")`

**Elided code.** `# ... rest of the function unchanged ...` or `// existing code here` written into the file itself. Those lines replaced real code, which is now deleted. Write the whole file or make a targeted edit, then read the diff for removals you did not intend.
- Before: `def total(items):` followed by `# ... existing logic ...`
- After: the complete function, unchanged lines included.

## 2. Costs the maintainer

**Defence against the impossible.** Null checks on values that cannot be null, `getattr` on a field the model always has, `?.` down a chain of required fields, `isinstance` on a typed argument, the same validation at every layer. Each guard tells the next reader the value may be missing, and hides the bug on the day it is. Validate once at the boundary and trust the types inside.
- Before: `name = getattr(user, "name", "") or ""`
- After: `name = user.name`

**Speculative generality.** Options, flags, hooks, base classes or config for needs nobody has: an interface with one implementation, a `strategy` argument with one strategy, an environment variable for a constant. Every option is a path to test, document and keep alive. Build the one case and generalise when the second arrives.
- Before: `NotifierFactory`, `BaseNotifier` and `EmailNotifier` to send one email
- After: `def send_email(to, subject, body)`

**Unrequested compatibility.** The old function kept as a wrapper, `_legacy` copies, re-exported names, a feature flag around a small change, two paths "just in case". In an application you control every caller. Change the callers and delete the old path.
- Before: `def get_user(id): return fetch_user(id)  # kept for backward compatibility`
- After: callers use `fetch_user`; `get_user` is gone.

**Duplicate helper.** A new `format_date`, `slugify` or HTTP wrapper, or a new dependency, when the codebase or the standard library already has one. Two versions drift apart and bugs get fixed in one. Search first, then reuse or extend.
- Before: a new `utils/dates.py` with `format_date()`
- After: `from app.formatting import format_date`

**Foreign style.** Code that ignores how the surrounding files name things, handle errors, fetch data or write tests: a second HTTP client, another test framework, classes in a functional codebase. Read two neighbouring files and match them.
- Before: `axios.get("/orders")` in a codebase that wraps `fetch` in `api.get`
- After: `api.get("/orders")`

**Diff beyond the task.** Drive-by refactors, reformatted lines, renames, dependency bumps, new README or example files nobody asked for. The reviewer cannot find the real change, and unrelated risk ships with it. Revert what is outside the task and mention what you noticed in the report.
- Before: a two-line fix inside 300 lines of reordered imports
- After: the two lines.

**Left behind.** Unused imports and parameters, commented-out old code, debug prints, one-off scripts (`fix_data.py`, `debug.js`), scratch files, a local path or key in the source. Read the diff and delete them. Version control keeps the old code.
- Before: `# old_total = sum(prices)` and `print("HERE", total)`
- After: both lines deleted.

**Wrapper that adds nothing.** A function that calls another with the same arguments, a class holding one method, a `Manager` or `Helper` layer that only passes through. One more hop to read and nothing gained. Inline it.
- Before: `def save(order): return repository.save(order)`
- After: call `repository.save(order)`.

**One-use fragments.** A twenty-line function split into five helpers, each called once, so one flow has to be read in five places. Extract a block when it has a second caller or a name worth knowing.
- Before: `validate()` calls `_check_name()`, `_check_email()` and `_check_age()`, three lines each
- After: one `validate()` of twelve lines.

**Pasted variation.** The same block pasted three or more times with one value changed. A fix lands in two of the three. Two similar blocks are fine; at three with the same reason to change, extract.
- Before: three `if region == ...:` blocks that differ only in the tax rate
- After: `rate = TAX_RATE[region]` and one block.

**Versioned name.** `process_v2`, `new_handler`, `fetch_improved`, `utils_final`. The name records the history of an edit, and the old one is usually still there beside it. Replace the old code in place and keep one name.
- Before: `export_orders_v2()` beside `export_orders()`
- After: `export_orders()`, rewritten.

**Generic name.** `data`, `result`, `temp`, `info`, `handle_data`, `process`. The reader has to trace the value to learn what it holds. Name it by its content.
- Before: `data = get_data()`
- After: `unpaid_invoices = fetch_unpaid_invoices()`

**Unmeasured optimisation.** Caches, memoisation, retries, debounces, batching or pooling added with no measured problem. Each adds state and a new way to fail. Write the plain version and optimise against a number.
- Before: `const total = useMemo(() => price * qty, [price, qty])`
- After: `const total = price * qty`

**Local import without a reason.** An `import` inside a function where there is no cycle and no heavy optional dependency. It hides the module's dependencies. Move it to the top, or keep it and write the reason.
- Before: `def handler(): import json`
- After: `import json` at the top of the file.

**Log noise.** A line per step ("Starting…", "Done"), emoji in logs, an error logged and then re-raised so it appears twice, whole payloads or secrets in the log. The line that matters is buried. Log the event, its ids and the failure.
- Before: `logger.info("🚀 Starting order processing...")`
- After: `logger.info("order %s charged, %d items", order.id, len(order.items))`

**Empty error message.** `raise Exception("Error")`, `throw new Error("Invalid input")`. Whoever reads the trace has to reproduce the bug to learn the value. Say which value, why it failed and what is allowed.
- Before: `raise ValueError("Invalid input")`
- After: `raise ValueError(f"quantity must be 1 to 99, got {quantity}")`

## 3. Comments and noise

**Restating comment.** The comment says what the next line says. It doubles the reading and goes stale on the next edit. Delete it, or replace it with the reason.
- Before: `# increment the counter` above `retries += 1`
- After: `# The gateway drops the first request after a deploy, so one retry is expected.`

**Signature echo.** A docstring that repeats the name and parameters: "Gets the user. Args: user_id: the user id. Returns: the user." Document what the signature cannot say (units, errors raised, side effects) or leave it out.
- Before: `"""Calculate the total. Args: items: the items. Returns: the total."""`
- After: `"""Total in cents, tax included. Raises EmptyCart."""`

**Narration.** "First we…, then we…", "Step 1:", a comment on every line. The code already gives the order. One comment for a block, and only when it has a reason to give.
- Before: `# Step 1: get the user` `# Step 2: check the password`
- After: no comments; the calls read `user = find_user(email)` and `check_password(user, password)`.

**Diff comment.** "Fixed the null bug", "Updated to use the new client", "Changed from 5 to 10", "NEW:". It describes a change the next reader never saw. That belongs in the commit message; the comment keeps only what is true of the code now.
- Before: `# Changed timeout from 5 to 30 after the outage`
- After: `# Report export can take 20 s on large accounts.`

**Incident story.** Dates, counts, names and quotes from the day something broke, told in a docstring. The code needs the rule that came out of it. The story goes in the commit or the issue.
- Before: `# On 3 May 412 orders were double charged because...` (eight lines)
- After: `# Charge by idempotency key: the client retries on timeout.`

**Chat residue.** "As requested", "Here's the improved version", "Note: simplified for brevity". It addresses a conversation the reader was not in. Delete it.
- Before: `# Here's the updated function as requested`
- After: the line is deleted.

**Banner and end marker.** `# ======== HELPERS ========`, `# end of loop`, `} // end if`. If a file needs signposts it needs splitting. Delete them.
- Before: `# ---------- UTILITIES ----------`
- After: the utilities move to `text_utils.py`.

**Emoji in code.** In comments, logs, test names or CLI output. They break searching and some terminals, and carry no information. Remove them, unless the output style is a design decision of the project.
- Before: `print("✅ All done!")`
- After: `print(f"Imported {count} rows")`

**Vague TODO.** `TODO: improve this`, `FIXME: handle errors`. Nobody can act on it and it never leaves. Name the task and where it is tracked, do it now, or delete it.
- Before: `# TODO: optimize`
- After: `# TODO(issue 88): paginate; loads every row, fine below 10k.`

**Repeated rule.** The same warning in every file a change touches. Five copies, and the sixth edit updates four. State it once, where it is enforced.
- Before: `# Prices are in cents` above eleven functions
- After: once, on the `Money` type.

**Shouting.** `IMPORTANT:`, `NOTE:`, `CRITICAL!!!`, all caps. When every comment is important none is. Write a plain sentence that gives the consequence.
- Before: `# IMPORTANT!!! DO NOT CHANGE`
- After: `# Order matters: auth must run before rate limiting.`

## Diff pass

Before you commit, read the diff once and stop at:
- every `except`, `catch`, default value and `?.`: can this happen, and what does the caller see when it does?
- every new file, dependency, flag and parameter: was it asked for?
- every added comment: does it give a reason, a limit or a surprise?
- every test: would it fail if the behaviour broke?
- every removed line: did you mean to remove it?
- leftovers: prints, TODOs, commented code, scratch files.
