# Pages

What a page of the Guide is, where it goes and how the app reaches it. The design, with every page and its path, is [docs/structure.md](../docs/structure.md); read it before adding or moving a page. How a page is worded is in [writing.md](writing.md).

## Write for readers who edit photos

Readers edit photos. Write how-to's:

- name a page by what a person wants ("Make a photo brighter"), not by a tool;
- give numbered steps;
- add a picture where it helps.

## Kinds of page

The Guide follows [Diátaxis](https://diataxis.fr/). Every page is one of four kinds.

| Kind | Where |
| --- | --- |
| Tutorial | `getting-started/` |
| How-to | `how-to/` |
| Reference | tools, the app's places and the programs, below |
| Explanation | `concepts/` |

**A tool's page** is in `tools/`. It says what the tool is for and when to use it, lists its how-to's, then covers each control.

- A processing tool edits the photo. Its page is `tools/processing/<tool>`.
- A utility tool edits nothing of its own: Collections, History, Scopes, Export, the Colour picker, Metadata, Keywords, Styles and Tagging. Its page is `tools/utility/<tool>`.

**A place's page** sits at the topic the place's Help opens: `browser`, `viewer`, `toolbar`, `tools-panel`, `import` and `settings/<page>`.

**A program's page** is `programs/<command>`, one for each program Apertrust installs: `apertrust`, `apertrust-cli` and `apertrust-mcp`.

What each kind of page holds, in order, is in [docs/structure.md](../docs/structure.md#what-each-kind-of-page-holds).

## Topics

Topics are a contract with the app. A topic is a page's own path, which the app opens as `/{version}/{language}/{topic}/`.

- A topic the app has released is never renamed or dropped.
- A page may move. It then lists its old path among its `topics`, which the build turns into a redirect to it.
- Only English pages claim topics.
- One page claims a topic, and never another page's path.

The app's side, and how a tool's id becomes a page's path, is in [docs/structure.md](../docs/structure.md#how-the-app-reaches-the-guide).

A heading the app or another page may link to has a fixed id, the same in every translation: see [docs/structure.md](../docs/structure.md#heading-ids).

## Short pages

Readers are busy, so a page gives its main points fast and stops.

| Page | Length |
| --- | --- |
| A place's or a tool's | about 600 words at most |
| A concept | about 400 words |
| A how-to | fits on one screen |

- Leave out what few readers need: edge cases, how a thing works inside, every item of a menu.
- Use a list or a table where it reads faster than a paragraph.

## Sample photos

The sample photos are the Guide's photos. The screenshots show them, and the tutorial and how-to's use them as their examples. Name them by file name (`DSC3697.NEF`, the bread), so a reader can follow along with Help › Get Sample Photos….

## Readers test the pages

Reader testing checks that a page is usable, the fourth principle of [plain language](writing.md#plain-language).

**The tutorial and the how-to's Learn opens** are tried by someone who has not seen them:

- before a `release-X.Y` branch is cut, and after a change to their steps;
- the reader follows the page in the app, on the sample photos, and says what they think as they go;
- someone watches without helping;
- wherever the reader stops, misreads or goes wrong, the page is fixed.

**A reference page** is tried by its question. Press Help where the app opens it, and check that the answer is on the page it lands on.

**A page Help doesn't open,** such as a program's, is tried by asking the reader a question it answers and watching them find the answer.

An agent never stands in for a reader. The notes stay out of this repository; what changes is the page.

## Translations

English is the source, in British English, plain and short. Translations are in `src/content/docs/uk/` and `pl/`, at the same paths as the English pages.

## Versions

`main` is the development version. A fix for a released version goes to its `release-X.Y` branch as well.

## The theme

The theme is `src/styles/theme.css`, the wireframe's Guide boards. Change a colour there, never in a page.
