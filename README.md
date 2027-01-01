# Apertrust Guide

How to edit photos with [Apertrust](https://github.com/apertrust/apertrust), a free raw photo editor: the site at [guide.apertrust.org](https://guide.apertrust.org), built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build) and published on GitHub Pages. The app's Help opens its pages.

## Working on it

```sh
npm ci            # install the pinned dependencies
npm run dev       # the development version at http://localhost:4321/development/en/
npm run build     # the development version into dist/
npm run topics    # the Help topics the pages claim
npm run heading-ids   # after a build: translations keep the fixed heading ids, no page has an id twice
tools/build-site.sh   # every version into site-build/, as GitHub Pages serves it
tools/screenshots.sh APP   # the few screenshots the Apertrust checkout APP renders, beside their pages
```

Astro needs Node.js 22.23.4 or later.

The rules for every change are in [AGENTS.md](AGENTS.md), each in full in [standards/](standards/README.md).

## How it is organised

- **Pages** are Markdown in `src/content/docs/<language>/`, English (`en`, in British English) the source. A page missing in Ukrainian (`uk`) or Polish (`pl`) shows the English page with a note saying so.
- **Four kinds of page**, after [Diátaxis](https://diataxis.fr/): tutorials in `getting-started/`, how-to's in `how-to/`, reference, and explanations in `concepts/`. Reference is the tools' pages in `tools/` and the app's places at the topics their Help opens, `browser`, `viewer`, `toolbar`, `tools-panel`, `import` and `settings/<page>`. Tools are split by kind: processing tools in `tools/processing/`, such as `tools/processing/exposure`, and utility tools, which edit nothing of their own, in `tools/utility/`, such as `tools/utility/export`.
- **Help topics:** the app opens `/{version}/{language}/{topic}/`, and a topic is a page's own path, so `tools/processing/exposure` is the Exposure page. A page's front matter lists the topics it answers, its own path implied, a path it had before it moved among them; the build makes a page at each topic that is not its own path, sending the reader on:

  ```yaml
  topics:
    - tools/processing/exposure
    - tools/exposure                         # its path before it moved
    - workspaces/hidden-tools#hidden-tools   # a heading on the page
  ```

  A topic no page claims lands on the site's 404 page, which says the page may not exist or not be written yet, with the sidebar and a link to the start page. Starlight builds it from `src/content/docs/404.mdx`; `tools/build-site.sh` serves the newest version's at the site's root and adds `site/404.js`, which puts it in the address's language and sends `/latest/` and a language the Guide does not have on.
- **The look** is the website's: `src/styles/theme.css` sets Starlight's colours, light the website's paper and ink and dark its footer's, with Fraunces for reading, DM Mono for navigation and labels and Caveat for a Tip's label. The fonts are served from the Guide itself (Fontsource), with IBM Plex Mono for the Cyrillic that DM Mono lacks, and Roboto Serif for Ukrainian pages, which it sets throughout, since Fraunces has no Cyrillic. The header's title and its apertrust.org link are `src/components/`.
- **Screenshots** of the app, in its dark theme on both of the Guide's, go through `src/components/Screenshot.astro`, which frames them and shows them at the app's own size (see [standards/screenshots.md](standards/screenshots.md)).
- **Versions:** `main` is published as `/development/`, and each `release-X.Y` branch as `/X.Y/`. `/latest/` and the site's root go to the newest release. Every push to one of them publishes the whole site (`.github/workflows/deploy.yml`).

The design is the app's decision 97, [Help topics and the Apertrust Guide](https://github.com/apertrust/apertrust/blob/main/docs/decisions/0097-help-topics-and-the-apertrust-guide.md).
