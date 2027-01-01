# Writing

How the Guide is worded, and how its documents, commit messages and pull requests are written. What a page holds and how long it is are in [pages.md](pages.md).

## Plain language

The reference is ISO 24495-1:2023, Plain language, Part 1: Governing principles and guidelines. It defines plain language as wording, structure and design so clear that readers can easily find what they need, understand what they find and use it. Its four principles are the reference for the rules here:

- **Relevant:** a page holds what its readers need for their task, and nothing more.
- **Findable:** it is named by the task, with headings and lists.
- **Understandable:** it uses common words, short sentences and the app's names.
- **Usable:** a reader can do what it says, which [readers test](pages.md#readers-test-the-pages).

## Sentences

- **One idea a sentence,** with its subject and its verb. Split a sentence of more than about 35 words, or of more than two clauses.
- **A run of facts goes in a list or a table,** never in a chain of commas.
- **Name the thing** where a pronoun would be far from what it stands for.
- **One word for one thing,** all through a page, and never one word for two things.
- **Active verbs, with the actor named.** A passive verb stays only where the actor is unknown or does not matter.
- **Common words first.** Explain a technical term where it first appears.
- **No AI tells:** no contrast that only adds weight, no closing line that repeats the paragraph, no forced triads, no run-up before the point, no inflated words.
- **No em dashes:** use a comma, a colon, parentheses or a new sentence. An en dash only marks a range of numbers.
- **A bold lead-in** names the item its bullet or paragraph defines. Do not use bold for decoration.

A changed page or document is checked on the prose it changes, keeping every fact, name and link.

## Names

- **British English** is the source language.
- **Name things as the app does:** the Toolbar, the Tools panel, the Viewer, the Browser, Collections; a tool, never a module.
- **Never name commercial raw editors;** say "commercial raw editors".
- **Never mention darktable:** the Guide is about Apertrust alone.

## Keys

A key is written once, in a `<kbd>`, by its name, `<kbd>Mod+Shift+B</kbd>`. The site draws it as keycaps of the reader's computer. Never write a key as plain text or bold, nor a Mac's keys beside the others. The key names, Mac shortcuts and gestures are in [docs/structure.md](../docs/structure.md#keys).

## The humanizer skill

An agent's prose goes through the humanizer skill ([blader/humanizer](https://github.com/blader/humanizer)) before it is committed:

- a page it writes or changes, in file mode;
- a commit message or pull request description, in embedded mode.

These rules win where the skill differs: British spelling, the app's names, numbered steps. `.claude/settings.json` offers the skill to Claude Code; other agents install it from its repository.

## Documents

These are the documents about the Guide: README, `docs/`, `standards/` and AGENTS.md.

- **State what is decided and built now:** no dates of decisions, no who decided, no earlier designs.
- **Put the point first:** a document, a section and a paragraph open with what the reader needs most.
- **Give each heading words a reader would search for,** never "Background" or "Notes".
- **Keep working material out of the repository:** research, deliberation, session reports, product ideas, reader-test notes.

## Commit messages and pull requests

- **Short and plain,** written as a person would write them.
- **Every commit carries a human's `Signed-off-by:`** (`git commit -s`). An agent never signs off in an AI's name. It adds the maintainer's sign-off only to a commit it makes for them.
- **A reviewer checks the sign-off** on the commits the pull request lists, by their SHAs. It is never checked on a commit the reviewer makes itself, such as GitHub's test merge (`refs/pull/N/merge`) or a review tool's own, which carry none.
