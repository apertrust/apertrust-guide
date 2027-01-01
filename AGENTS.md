# Apertrust Guide

The Apertrust Guide: how to edit photos with Apertrust, an [Astro](https://astro.build) site with [Starlight](https://starlight.astro.build), published on GitHub Pages at guide.apertrust.org by `.github/workflows/deploy.yml`. The app lives in [apertrust/apertrust](https://github.com/apertrust/apertrust); its decision 97 designs Help and this site.

## Commands

```sh
npm ci
npm run dev
npm run build
npm run topics
npm run heading-ids
tools/build-site.sh
tools/screenshots.sh APP
```

## Rules

- **The sample photos are the Guide's photos:** the screenshots show them, and the tutorial and how-to's use them as their examples, by file name (`DSC3697.NEF`, the bread), so a reader can follow along with Help › Get Sample Photos….
- **Readers edit photos.** Write how-to's: name a page by what a person wants ("Make a photo brighter"), not by a tool; numbered steps; a picture where it helps. Follow [Diátaxis](https://diataxis.fr/): every page is a tutorial in `getting-started/`, a how-to in `how-to/`, reference, or an explanation in `concepts/`. Reference is a tool's page in `tools/` (what it is for, when to use it, its how-to's, then each control) and the app's places, each at the topic its Help opens: `browser`, `viewer`, `toolbar`, `tools-panel`, `import` and `settings/<page>`, and each program Apertrust installs, `programs/<command>`: `apertrust`, `apertrust-cli` and `apertrust-mcp`. A tool's page is `tools/processing/<tool>` for a processing tool, one that edits the photo, and `tools/utility/<tool>` for a utility tool, one that edits nothing of its own: Collections, History, Scopes, Export, the Colour picker, Metadata, Keywords, Styles and Tagging.
- **Topics are a contract with the app.** A topic is a page's own path, which the app opens as `/{version}/{language}/{topic}/`. A topic the app has released is never renamed or dropped: a page may move, and lists its old path among its `topics`, which the build turns into a redirect to it. Only English pages claim topics, one page each, and never another page's path.
- **Short pages.** Readers are busy, so a page gives its main points fast and stops. A place's or a tool's page is about 600 words at most, a concept page about 400, and a how-to fits on one screen. Leave out what few readers need: edge cases, how a thing works inside, every item of a menu. Use a list or a table where it reads faster than a paragraph.
- **Plain language,** as ISO 24495-1:2023 (Plain language, Part 1: Governing principles and guidelines) defines it: wording, structure and design so clear that readers can easily find what they need, understand what they find and use it. Its four principles are the reference for the rules here: a page is relevant (what its readers need for their task, nothing more), findable (named by the task, with headings and lists), understandable (common words, short sentences, the app's names) and usable (a reader can do what it says, which readers test).
- **Readers test the pages.** The tutorial and the how-to's Learn opens are tried by someone who has not seen them, before a `release-X.Y` branch is cut and after a change to their steps: they follow the page in the app on the sample photos and say what they think as they go, while someone watches without helping. Wherever they stop, misread or go wrong, the page is fixed. A reference page is tried by its question: press Help where the app opens it, and check that the answer is on the page it lands on. A page Help doesn't open, such as a program's, is tried by asking the reader a question it answers and watching them find the answer. An agent never stands in for a reader. The notes stay out of this repository; what changes is the page.
- **English is the source,** in British English, plain and short. Translations are `src/content/docs/uk/` and `pl/`, the same paths as the English pages.
- **An agent's prose goes through the humanizer skill** ([blader/humanizer](https://github.com/blader/humanizer)) before it is committed: a page it writes or changes, in file mode, and a commit message or pull request description, in embedded mode. These rules win where the skill differs: British spelling, the app's names, numbered steps. `.claude/settings.json` offers it to Claude Code; other agents install it from its repository.
- **Screenshots:** the app in its default dark theme, whatever the Guide's theme, with the sample photos open; taken by hand at 2x on a HiDPI display and cropped to what the page explains (a tool's section, a menu), never the whole window without reason. A few are rendered by the app's own frame instead: `tools/screenshots.sh APP` runs the screenshot run of an Apertrust checkout, which draws them at 2x and puts each beside its page; re-run it when the app's look changes. Every screenshot sits beside the page that uses it, through `Screenshot.astro` in an `.mdx` page, which shows them at half their pixels, the app's own size, with `alt` saying what they show and a caption. Numbers and notes over a screenshot are the page's, never drawn into the image, so they translate. A Ukrainian or Polish page takes its own language's screenshots when it has them.
- **Keys** are written once, in a `<kbd>` by their names, `<kbd>Mod+Shift+B</kbd>`, and drawn as keycaps of the reader's computer (docs/structure.md, Keys). Never write a key as plain text or bold, nor a Mac's keys beside the others.
- **The theme** is `src/styles/theme.css`, the wireframe's Guide boards: change a colour there, never in a page.
- **Name things as the app does:** the Toolbar, the Tools panel, the Viewer, the Browser, Collections; a tool, never a module. Never name commercial raw editors; say "commercial raw editors". Never mention darktable: the Guide is about Apertrust alone.
- **Versions:** `main` is the development version; a fix for a released version goes to its `release-X.Y` branch as well.
- Pin dependencies to exact versions and commit `package-lock.json`; pin every action by its commit SHA with the version in a comment.
- Every commit carries a human's `Signed-off-by:` (`git commit -s`). A reviewer checks it on the commits the pull request lists, by their SHAs, never on a commit it makes itself, such as GitHub's test merge (`refs/pull/N/merge`) or a review tool's own, which carry none.
- Personal notes for this checkout go in `AGENTS.local.md`, which git ignores.
