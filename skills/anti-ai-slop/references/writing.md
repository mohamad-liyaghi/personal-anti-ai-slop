# Writing

For prose a person will read: docs, READMEs, UI copy, emails, replies, posts. Reports, commits and PR text have their own page, `process.md`.

Each entry gives the tell, why it hurts and the fix, then a before and after. Fix section 1 always, section 2 in anything you send, section 3 when its tells cluster.

## How to fix

- Replace the pattern with a specific: a fact, a number, a name, an example. Swapping a stock word for a rarer synonym keeps the slop.
- With no specific to hand, delete the sentence. If nothing is missing afterwards, it was filler.
- Keep the author's voice. When you edit someone's text, match their sentence length, word level and punctuation. Their opinions, first person and odd phrasing stay.

## Leave these alone

- One em dash, a three-item list of three real things, a hedge on a real doubt, a short sentence used once for emphasis.
- A voice set by a brand or style guide, emoji and exclamation marks included.
- Ad copy that sells. It still needs facts.
- Precise formal words, polished grammar, dry prose. None of them is a tell.
- Quotations, titles, and text you were not asked to edit. These patterns describe writing. They cannot tell you who or what wrote a text, so never use them to accuse someone.

## 1. Breaks trust

**Fabricated specifics.** A statistic, quote, customer name, study or testimonial that sounds exact and has no source. One invented number discredits every real one beside it. Use a figure you can source or drop the claim; in a mock-up, label the placeholder.
- Before: `Teams save 37% of their time, according to a recent study.`
- After: `In our March trial, 14 of 20 teams finished the weekly review in under an hour.` (a number you measured, or no number)

**Claim the writer cannot back.** Experience or finished work asserted without having happened: "I tested this on every device", "we read every reply", "this is fixed". The reader acts on it. Say what was done, at its real extent.
- Before: `I've personally reviewed all 400 responses.`
- After: `I read 40 responses sampled across the four plans and grouped the rest by keyword.`

**Vague attribution.** "Experts say", "studies show", "many users report", "it is widely known". The reader cannot check it, so it reads as made up. Name who said it and where, or own the view.
- Before: `Experts agree that short onboarding improves retention.`
- After: `I think the setup is too long: half of new accounts never reach step four.`

**Gap filled with a guess.** A plausible detail where the fact is unknown, or a disclaimer in its place: "it likely", "while details are limited", "as of my last update". Guesses get quoted later as facts. Look it up; failing that, say once what is unknown.
- Before: `The library was probably first released around 2015.`
- After: `First release: 2016, per the changelog.` Or: `I could not find the first release date.`

**Significance inflation.** An ordinary fact dressed as a turning point: "marks a pivotal moment", "a testament to", "plays a crucial role", "in the evolving landscape of". When everything is pivotal the reader discounts all of it. State what happened.
- Before: `The 2.0 release marks a pivotal moment in the project's journey.`
- After: `2.0 adds offline mode and drops support for Node 16.`

**Unearned praise.** Sales adjectives in text meant to inform: powerful, seamless, robust, cutting-edge, world-class, blazing fast. An adjective with no measurement is a claim nobody has reason to believe. Give the measurement or the capability.
- Before: `A powerful, seamless way to manage invoices.`
- After: `Create an invoice from three fields. It reaches your ledger within a minute.`

**Flattery.** Praise for the reader or their question ahead of the answer: "Great question!", "You're absolutely right". It costs nothing to write, so it reads as insincere, and it buries disagreement. Answer. Agree only where you do, and say with what.
- Before: `Great question! You're absolutely right that caching is tricky.`
- After: `Yes, the cache is the cause. It keeps the old price for ten minutes.`

**Chat residue.** Words meant for a chat partner left inside the deliverable: "Certainly!", "Here is the updated version:", "I hope this helps", "Let me know if you'd like changes". It shows the text was pasted unread. Deliver only the text.
- Before: `Sure! Here's a friendlier welcome email: Hi Sam, ...`
- After: `Hi Sam, ...`

## 2. Wastes the reader's time

**Stock opener.** A first sentence that could open any text: "In today's fast-paced world", "Thanks for reaching out!", "When it comes to X". The reader came for the answer. Open with it.
- Before: `Thanks for reaching out! I'd be happy to help with your billing question.`
- After: `You were charged twice on 3 May. I refunded the second charge; it arrives in 3 to 5 days.`

**Signposting.** Announcing what the text will do: "Let's dive in", "Here's what you need to know", "It's worth noting that", "Let me break this down". Delete the announcement and do the thing.
- Before: `It's important to note that the API is rate limited.`
- After: `The API allows 100 requests a minute.`

**Stock closer.** A last paragraph that repeats the text or signs off: "In conclusion", "Overall", "Ultimately", "The future looks bright", "Hope this helps!". The reader has just read it. End on the last new fact or the next step.
- Before: `In summary, by following these steps you can ensure a smooth migration.`
- After: `Run the migration before Friday. The old endpoint is switched off on Monday.`

**Heading echo.** The sentence under a heading restates the heading. Start with content.
- Before: `## Pricing` then `Pricing is an important consideration for any team.`
- After: `## Pricing` then `Free for three users, then $8 a user each month.`

**Filler phrase.** More words, same meaning. Use the short form.
- `in order to` → `to`; `due to the fact that` → `because`; `at this point in time` → `now`; `has the ability to` → `can`; `a wide range of` → name them.

**Hedge stack.** Several qualifiers on one claim: "could potentially", "may possibly suggest", "in some cases might". The reader cannot tell how sure you are. One hedge, on the doubtful part, with its reason.
- Before: `This could potentially help improve performance in some cases.`
- After: `This cuts load time for lists over 1,000 rows. I have not measured shorter lists.`

**Reflexive balance.** Both sides at equal weight and then no answer: "it depends on your needs", "there are pros and cons", a "Challenges" paragraph that ends "despite these challenges". The reader asked so they would not have to weigh it. Recommend, and name the condition that would change your mind.
- Before: `Both options have trade-offs, and the best choice depends on your needs.`
- After: `Use SQLite. Move to Postgres when you need more than one writer.`

**Empty vocabulary.** Words that fit any topic: delve, leverage, utilize, robust, comprehensive, crucial, pivotal, landscape, realm, tapestry, journey, elevate, empower, unlock, streamline, foster, harness, holistic, underscore, showcase. They take the place of the thing you would have had to know. Say the plain thing; if nothing is left, the sentence had no content.
- Before: `Leverage our robust toolkit to streamline your workflow.`
- After: `Import a CSV and get one task per row.`

**"Is" avoided.** "Serves as", "stands as", "acts as", "boasts", "features", "offers" where "is" or "has" would do. Use "is" and "has".
- Before: `The dashboard serves as the central hub and boasts five views.`
- After: `The dashboard is the home screen. It has five views.`

**Noun where a verb belongs.** "Perform an analysis of", "provide assistance with", "make a decision about". Use the verb.
- Before: `We conducted an investigation into the failure.`
- After: `We investigated the failure.`

**Hidden actor.** Passive or subjectless phrasing that hides who did or must do something: "the file was deleted", "mistakes were made", "no setup needed". In instructions and incident notes the actor is the information. Name it. Passive is fine when the actor is unknown or beside the point.
- Before: `The records were removed during cleanup.`
- After: `The nightly cleanup job removed the records.`

**Vague quantity.** "Many", "several", "significantly", "a number of", "various". Give the number or its order of magnitude.
- Before: `Significantly faster for many users.`
- After: `Median page load fell from 2.1 s to 0.9 s.`

**Error text with no content.** "Something went wrong", "Oops!", "An error occurred. Please try again later." The user cannot tell whether to retry, wait or change their input. Say what happened and what to do next.
- Before: `Oops! Something went wrong.`
- After: `We couldn't save your changes because the connection dropped. Your draft is kept. Try Save again.`

**Label that fits every button.** "Get started", "Learn more", "Submit", "Click here". The user cannot predict what the click does. Verb plus object.
- Before: `Submit`
- After: `Send invoice`

**Argument in bullets.** Reasoning cut into fragments, so the "because" between them is gone. Bullets suit parallel items. An argument needs sentences.
- Before: `- Cache is stale` `- Users see old prices` `- Need invalidation`
- After: `Users see old prices because nothing clears the cache when a price changes.`

**Written for no one.** Terms defined for a reader who knows them, steps skipped for one who does not, the question restated before the answer. Pick the reader and write only what they lack.
- Before (to a senior engineer): `Git is a version control system. To begin, open your terminal.`
- After: `Rebase onto main. The only conflict is in the lockfile.`

## 3. Marks the text as unconsidered

One of these is harmless. Several in a paragraph show the shape came from habit, and the reader assumes the content did too.

**Rule of three.** Exactly three adjectives, benefits or examples, again and again. The third is often padding added for rhythm. Count the real items and list those.
- Before: `Plan, track and deliver with clarity, speed and confidence.`
- After: `Plan the week and see what slipped.`

**"Not X, but Y".** A point made by knocking down a claim nobody made: "It's not just a tool, it's a partner", "This isn't about speed. It's about trust." It doubles the length to invent an opponent. State Y.
- Before: `It's not just a calendar; it's a new way to think about time.`
- After: `The calendar blocks focus time before meetings can take it.`

**Tacked-on fragment.** A clipped tail after the sentence: "No fuss.", "no guesswork", "Just results." It sounds like a slogan and says nothing new. Make it a clause or cut it.
- Before: `Export in one click. No setup, no hassle.`
- After: `Export takes one click and needs no setup.`

**Self-answered question.** "The result? Faster builds." "Why does this matter? Because…" Staging for a plain statement. Make the statement.
- Before: `The best part? It's free.`
- After: `It's free.`

**Teaser.** A phrase that promises a reveal: "Here's the thing:", "Here's where it gets interesting", "The secret:". Delay with no payoff. Delete it and say the thing.
- Before: `Here's the thing: most teams never look at their logs.`
- After: `Most teams never look at their logs.`

**Quotable last line.** A paragraph that closes on an aphorism. It sounds wise and adds nothing, and at the end of every paragraph it becomes a tic. End on the last fact.
- Before: `...so we rewrote the importer. Because great software isn't built. It's grown.`
- After: `...so we rewrote the importer.`

**Staccato drama.** A run of two- and three-word sentences for effect. Fine once; as a habit it reads as an advert. Join them into a sentence with content.
- Before: `No meetings. No noise. Just work.`
- After: `Mornings have no meetings, so the team gets four clear hours.`

**Participle tail.** A clause ending ", highlighting…", ", ensuring…", ", reflecting…", ", making it…" that adds an interpretation with no evidence. Cut the tail, or give it a fact and its own sentence.
- Before: `The app syncs every minute, ensuring a seamless experience.`
- After: `The app syncs every minute.`

**Synonym cycling.** One thing called user, customer, client and member in a paragraph to avoid repeating a word. In technical text a new word means a new thing. Pick one term and repeat it.
- Before: `Users can invite members. Each client then sees the customer list.`
- After: `Users can invite other users. Each user then sees the customer list.`

**False range.** "From startups to enterprises", "from planning to delivery", where the two ends are not a scale. It gestures at breadth. Name the cases you mean.
- Before: `Built for everyone from freelancers to global enterprises.`
- After: `Built for teams of 5 to 50.`

**Depth signal.** "At its core", "the real question is", "fundamentally", "honestly", "let's be clear", "the truth is". It announces insight in place of having one. Delete it; the sentence should stand without.
- Before: `At its core, the real question is whether teams can adapt.`
- After: `Can the team change how it plans? That decides whether this works.`

**Even rhythm.** Every sentence the same length, every paragraph the same shape: claim, elaboration, short closer. The reader hears the pattern and stops hearing the words. Read it aloud, then merge and split where the content asks.
- Before: `The tool is fast. The tool is simple. The tool is free.`
- After: `The tool is free, and fast enough that nobody in the beta asked about speed.`

**Em dash by habit.** Several in a paragraph as the all-purpose joiner. A comma, a full stop or brackets usually says the relation more exactly. A style guide that uses them wins.
- Before: `The plan — launched in May — is free — for now.`
- After: `The plan launched in May and is free for now.`

**Scattered bold.** Bold phrases in every paragraph, so nothing stands out. Keep bold for the one thing a skimming reader must not miss.
- Before: `Use the **export** button to **download** a **CSV** of your **orders**.`
- After: `Use the export button to download a CSV of your orders.`

**Label bullets.** Every bullet opens with a bold label and a colon, then repeats the label. Parallel data belongs in a table and a thought in a sentence.
- Before: `- **Performance:** Performance has been improved.`
- After: `Pages load in half the time.`

**Emoji as structure.** Emoji leading headings and bullets. It decorates without meaning, and many readers take the text less seriously. Remove them unless the house voice uses them.
- Before: `## 🚀 Getting Started`
- After: `## Install`

**Template heading.** "Overview", "Key Takeaways", "Final Thoughts", "Why It Matters", in Title Case, often on a text too short for headings. A good heading states what its section says.
- Before: `## Key Takeaways`
- After: `## Refunds take 3 to 5 days`

**Formatting heavier than the content.** Headings, a table and nested bullets around three sentences of answer. The structure hides how little is there. Match form to length: a short answer is a paragraph.
- Before: `## Answer` `### Overview` `- **Supported:** Yes, it is supported.`
- After: `Yes, version 3 supports it.`

**Exclamation habit.** Exclamation marks on routine statements. Keep them for real surprise or danger.
- Before: `Your export is ready!`
- After: `Your export is ready.`

**Scare quotes.** Quotation marks around ordinary words for emphasis. They read as irony. Remove them.
- Before: `Our "smart" filters find the "right" results.`
- After: `Filters rank results by how recently you opened them.`
