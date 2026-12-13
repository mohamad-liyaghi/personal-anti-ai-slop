# Design

For building or changing anything visual: pages, components, dashboards, emails, charts. The words on the screen follow `writing.md`.

Each entry gives the tell, why it hurts and the fix, then a before and after.

## Direction first

- **The project has a brand, a design system or existing screens.** Use its tokens and components. They are choices already made, whatever colour they are. A small change adds nothing new.
- **It has none.** Decide before you build, in two sentences: who it is for and how it should feel, then one accent colour, one type choice and one spacing scale. Say it in your reply so the user can correct it. Example: "For accountants at month end: dense, calm, tables first. Dark green accent, serif headings, 4 px spacing scale."
- **Swap test.** Put another product's logo on the page. If nothing else would need to change, the design has no decisions in it yet.
- **Bland is the other default.** White page, grey hairlines, the framework's sans, no accent. Removing every tell below does not make a direction.

## 1. Broken or false

**Dead control.** A button with no handler, a link to `#`, a nav item for a page that does not exist. The user clicks, nothing happens, and they stop trusting the rest. Wire it or remove it.
- Before: `<a href="#">Pricing</a>` with no pricing page
- After: no link until the page exists.

**Placebo control.** It looks like it works: a search box that filters nothing, an Export button that only shows an "Exported!" toast, a toggle that saves nothing. Worse than dead, because the user believes the action happened. Implement it or remove it.
- Before: `onClick={() => toast("Exported!")}`
- After: `onClick={downloadCsv}`, with the toast shown after the file is ready.

**Happy path only.** A screen built for perfect data, with no empty, loading or error state, or with "No data" for all of them. Real users meet those states first. Each one says what happened and what to do next.
- Before: an empty table under its header row
- After: `No invoices yet.` with a `Create invoice` button; on failure, `Couldn't load invoices.` with `Retry`.

**Invented content.** Counters ("10k+ users", "99.9% uptime"), testimonials with stock names, a row of customer logos, compliance badges, "+12.5%" deltas nobody measured. On a live site each is a false claim. Use real content, a visibly labelled placeholder, or no section.
- Before: `"This changed how we work!" Sarah J., CEO`
- After: the section is left out until a real customer agrees to be quoted.

**Clipped or overflowing.** Text cut at a card edge, a row of chips running out of its container, sideways page scroll on a phone, truncation with no way to read the rest. Test with a long name and at 390 px. Wrap, or scroll with a visible cue; truncate only where the full text stays reachable.
- Before: `white-space: nowrap; overflow: hidden` on a row of filters
- After: `flex-wrap: wrap`

**Low contrast.** Pale grey on white, white on the light end of a gradient, text over a photo. Body text needs 4.5:1, large text and interface parts 3:1 (WCAG AA). Measure it. Over images, add a scrim.
- Before: `color: #9ca3af` on white (2.5:1)
- After: `color: #4b5563` (7.6:1)

**No keyboard path.** `outline: none` with no replacement, a `div` with a click handler, a modal that does not trap focus or close on Escape. Keyboard and screen-reader users cannot operate it. Use real `button`, `a` and `input` elements, keep a visible focus ring, and tab through once.
- Before: `<div onClick={save}>Save</div>`
- After: `<button onClick={save}>Save</button>`

**Unnamed control.** An icon-only button with no accessible name, or an input whose only label is its placeholder. A screen reader announces "button"; the placeholder vanishes on typing. Name the control.
- Before: `<button><TrashIcon /></button>`
- After: `<button aria-label="Delete invoice"><TrashIcon /></button>`

**Hover only.** Actions, menus or explanations that appear only on hover. Touch users never see them. Give every hover a tap and a focus way.
- Before: row actions shown on `:hover`
- After: a visible "more" button on each row.

**Layout shift.** Content jumps as images, fonts or data arrive, and the user taps the wrong thing. Reserve the space: `width` and `height` or `aspect-ratio` on media, a skeleton the size of the final content.
- Before: `<img src="chart.png">`
- After: `<img src="chart.png" width="640" height="360">`

**Colour as the only signal.** Status shown only by red or green. About one man in twelve cannot tell them apart. Add a word or an icon.
- Before: a red dot
- After: a red dot and `Failed`

**Small tap target.** Controls under about 44 px on a touch screen, or packed with no gap. Users hit the neighbour. Enlarge the hit area; the icon can stay small.
- Before: a 16 px icon is the whole button
- After: the same icon inside a 44 px button.

**Half a theme.** Dark mode where some panels stay white, or hard-coded colours that ignore the theme. Ship only the themes you checked on every screen you touched, and colour through tokens.
- Before: `background: #ffffff`
- After: `background: var(--surface)`

**Motion that never stops.** An endless pulse, float or glow, or animation that ignores `prefers-reduced-motion`. It pulls the eye from the task and makes some users ill. Motion marks a change of state and then ends.
- Before: `animation: pulse 2s infinite` on the Save button
- After: a 150 ms highlight when the save completes, off under reduced motion.

## 2. Template thinking

**Page from the template.** Hero with two buttons, three feature cards, "How it works" in three steps, testimonials, three price tiers with the middle one marked popular, FAQ, closing call to action, four-column footer, each present whether or not the product has something to say there. Visitors have seen this page a hundred times and skim it. List what this product must tell a visitor, in order, and build only those sections.
- Before: nine sections, four of them filler
- After: what it does, a real screenshot, the price, how to start.

**Identical card grid.** Six cards, each an icon in a tinted square with a title and two lines, for things that are not equal. Equal boxes claim equal importance. Give the main thing room and put the minor ones in a plain list.
- Before: six equal cards
- After: the main feature with a screenshot, the other five as a list.

**Box in a box in a box.** A bordered card inside a bordered panel inside a tinted section. The borders carry no information and eat the space. Group with spacing and one level of container.
- Before: section, panel, card and input each with border and padding
- After: one card; the groups inside it are separated by space and a heading.

**No hierarchy.** Everything the same size and weight, or three primary buttons in one view. The eye has nowhere to start. One primary action per view; the rest are secondary or links.
- Before: `Save`, `Export` and `Share` all filled buttons
- After: `Save` filled, the other two plain.

**Everything centred.** Centred headings, centred paragraphs, centred cards. Centred text of more than two lines is hard to read. Align body text to the reading edge.
- Before: `text-align: center` on a five-line paragraph
- After: aligned left, about 65 characters wide.

**Uniform spacing.** The same gap between everything, so nothing reads as a group. Tight inside a group, wide between groups.
- Before: `gap: 24px` everywhere
- After: 8 px between a label and its field, 32 px between groups.

**Misaligned repeats.** Cards in a row whose buttons or prices sit at different heights because one title wraps; icons of mixed size or stroke. Align matching elements across siblings.
- Before: each card's button follows its text
- After: cards share a grid row and the button has `margin-top: auto`.

**Dashboard by default.** Sidebar, four stat cards with deltas, a line chart and a "recent activity" feed, for any app. It answers no question the user has. Start from the user's main task; a chart earns its place by answering a question someone asks.
- Before: "Total users", "Revenue", "Growth" and "Sessions" cards on a todo app
- After: today's tasks, overdue ones first.

**Features nobody asked for.** A notification bell, an avatar menu, a search box, a theme toggle, a settings page, added to fill the frame. Each is a dead or placebo control in waiting. Build the scope you were given.
- Before: a bell icon with a red "3" and nothing behind it
- After: no bell.

**Decoration on a small change.** Asked to fix a label, and the diff also adds a gradient, a badge or an animation. The reviewer has to argue it back out. Change what was asked, with the shared components.
- Before: the label is fixed, and the card gains a gradient border and a "New" badge
- After: the label is fixed.

**Desktop only.** Columns that do not collapse, fixed pixel widths, `100vh` sections, a sticky header that takes a third of a phone screen, desktop padding on mobile. Most visitors may be on a phone. Design the phone state as its own layout.
- Before: `grid-template-columns: repeat(4, 1fr)` at every width
- After: one column below 640 px, two below 1024 px, then four.

**One-off values.** `#7c3aed` here and `#7b3be9` there, `margin: 13px`, inline styles. The page drifts and cannot be rethemed. Use the project's tokens and scale; with none, define a short one first.
- Before: `margin: 13px; color: #7b3be9`
- After: `margin: var(--space-3); color: var(--accent)`

**Rebuilt component.** A new modal, dropdown or date picker when the project has one. The copies behave differently and the new one usually lacks keyboard support. Use the shared component.
- Before: a hand-built `<div class="modal">`
- After: the project's `<Dialog>`.

## 3. Default styling

Each row is fine as a decision and a tell as a default. Ask who chose it: the brand, the brief, or you with a reason you can state. Stacked together with no reason, they say "generated" before the visitor reads a word.

| Pattern | Tell | As a choice |
|---|---|---|
| Purple-blue gradient | indigo-to-violet hero, gradient headline text, glowing orbs | If purple is the brand colour, use it flat for the main action and links. Otherwise take a colour from the product's world. |
| Glass everywhere | blur and translucency on nav, cards and modals at once | One layer that really sits over content, such as a sticky header. |
| Glow and soft shadow | a large shadow or glow on every card and button | Shadow only on what floats: menus, dialogs. |
| Pill everything | the same large radius on buttons, inputs, cards and modals | One radius scale, smaller on small parts. |
| Dark by default | black with neon accents because it looks technical | Dark when the users or the brand call for it, checked for contrast. |
| Rainbow icons | each icon in a group a different colour, five or more hues on a page | One colour per icon group, one accent overall. |
| Accent everywhere | the accent on every icon, border, heading and badge | The accent marks the main action, so it stays rare. |
| Stock icons | sparkle, rocket, lightning, magic wand, emoji as icons | An icon that depicts the thing, or none. |
| Badge habit | a pill above the headline, "New" and "Beta" capsules, a pulsing status dot | A badge for a state the user needs to know. |
| Arrow on every button | → or ↗ after each label | An arrow where the click leaves the page. |
| Side stripe | a coloured bar down the left edge of cards | A stripe that encodes status, with a legend or label. |
| Unchosen type | the framework's default sans throughout, uppercase wide-tracked mono labels | Any typeface, the default included, picked for a reason you can state. |
| Background texture | grids, dots, blobs, noise behind content | Plain, unless the texture belongs to the brand. |
| Stock motion | fade-up on scroll for every block, `hover:scale-105` on every card | Motion on the one change the user should notice. |
| Mock visuals | a fake terminal, a fake browser frame, grey skeleton bars as the product shot, unrelated stock illustrations | A real screenshot of the product. |
| Bento grid | a mosaic of mixed-size cards as the default feature section | A layout that follows the order of the content. |
| Borrowed look | a clone of a well-known product's style, unasked | A reference the user named, adapted. |
| Default chart | the library's rainbow palette, heavy gridlines, a legend for one series | One hue per meaning, direct labels, the title states the finding. |

Before: `<h1 class="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">` above cards styled `rounded-2xl shadow-xl backdrop-blur hover:scale-105`.
After: `<h1 class="text-ink">` above cards styled `rounded-md border border-line`, with the brand accent on the one primary button.

## The look pass

For a new screen or a restyle. A small change (copy, a link, spacing) needs no screenshots; there these rules are coding rules.

Take one screenshot at phone width (about 390 px) and one at desktop (about 1440 px). Look at both, then answer:
1. Is anything clipped, overlapping or scrolling sideways?
2. Where does the eye land first, and is that the main action?
3. How many colours and accents are there, and who chose each?
4. Is there a box inside a box inside a box?
5. Do the empty, loading and error states exist and say what to do?
6. Is every number, name and quote real or labelled as a placeholder?
7. What did each control you added do when you clicked it once? Write "not run" for any you did not click.
8. Can you tab through it with focus visible throughout?

Fix what you found and shoot once more. Two rounds, and keep the final pair.
