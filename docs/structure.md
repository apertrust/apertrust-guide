# The Guide's structure

How the Guide is organised, how the app reaches its pages, and what each kind of page holds. Read it before adding or moving a page. The site's rules (topics, versions, screenshots, the theme, the names the app uses) are in [AGENTS.md](../AGENTS.md) and [README.md](../README.md); the app's side is its decision 97, [Help topics and the Apertrust Guide](https://github.com/apertrust/apertrust/blob/main/docs/decisions/0097-help-topics-and-the-apertrust-guide.md).

Most of the pages below are still to be written. A topic with no page yet lands on the 404 page, which says the page may not exist or not be written yet, with the sidebar and a link to the start page.

## How the app reaches the Guide

**Help opens a reference page; Learn opens the tutorial and the how-to's.** Reference is what a person consults while working, which is when they press Help on a tool or a panel. The tutorial and the how-to's are what they come to with a goal, which is what Learn offers. Every reference page links on to the how-to's that use it and to the concepts behind it.

```mermaid
flowchart LR
  subgraph App
    H["Help<br/>⋯, ⋮, bar menus, footers"]
    L["Learn<br/>on the Toolbar"]
    G["Help › Apertrust Guide"]
  end
  subgraph Guide
    R["Reference<br/>tools, the app, Settings"]
    T["Getting started"]
    W["How-to's"]
    C["Concepts"]
    S["Start page"]
  end
  H --> R
  L --> R
  L --> T
  L --> W
  G --> S
  S --> T
  R --> W
  R --> C
  W --> R
```

| Diátaxis | In the Guide | Reached from the app by |
| --- | --- | --- |
| Tutorial | `getting-started/` | Learn; the start page |
| How-to | `how-to/` | Learn's common tasks; links from reference pages |
| Reference | `tools/`, `browser`, `viewer`, `toolbar`, `tools-panel`, `import`, `settings/` | Help, for the place it is in; Learn's first section |
| Explanation | `concepts/` | Links from reference pages and how-to's |

**Help in the app** (planned in the app):

| In the app | Help is | Topic |
| --- | --- | --- |
| A processing tool | last in its ⋯ | `tools/processing/<id>` |
| A utility tool | last in its ⋯ | `tools/utility/<id>` |
| The Tools panel | last in its ⋮ | `tools-panel` |
| The Browser | last in the browser bar's options | `browser` |
| The Viewer | the `help` action with the Viewer focused | `viewer` |
| The Toolbar | last in its right-click menu | `toolbar` |
| The Import sheet | its footer's Help button | `import` |
| Settings | its footer's Help button, for the page shown | `settings/<page>` |
| A dialog that needs explaining | its footer's Help button | `dialogs/<id>` |
| Help › Apertrust Guide | — | the start page |

**Learn** (planned in the app) is a Toolbar button opening a short list of links, compiled into the app as topics:

| Section | Links | Topic |
| --- | --- | --- |
| Here | the place shown, the Browser or the Viewer; the tool last changed | the same topic as its Help |
| Start | Your first edit | `getting-started/first-edit` |
| Common tasks | six how-to's | `how-to/<task>`, each |
| Footer | Apertrust Guide | the start page |

A page Learn opens is a topic like any other: its path is never renamed or dropped once released.

## The pages

★ marks a page the app opens.

```text
guide.apertrust.org/{version}/{language}/
│
├── (start page)                       ★ Help › Apertrust Guide, Learn
│
├── getting-started/                   TUTORIAL
│   ├── first-edit                     ★ Learn
│   ├── organise-a-shoot               later
│   └── edit-a-series                  later
│
├── how-to/                            HOW-TO'S, flat; the goal in front matter
│   ├── brighten-a-photo               ★ Learn          goal: light-and-tone
│   ├── recover-blown-highlights       ★ Learn          goal: light-and-tone
│   ├── fix-a-colour-cast              ★ Learn          goal: colour
│   ├── straighten-the-horizon         ★ Learn          goal: geometry
│   ├── import-from-a-card             ★ Learn          goal: organise
│   ├── export-for-the-web             ★ Learn          goal: export
│   └── …                                               goal: detail, troubleshoot, …
│
├── browser                            REFERENCE: THE APP   ★ Help
├── viewer                                                  ★ Help
├── toolbar                                                 ★ Help
├── tools-panel                        tabs, workspaces,    ★ Help
│                                      hidden tools, ⋮
├── import                                                  ★ Help
├── settings                           the Settings window, its pages listed
│   ├── general                                             ★ Help
│   ├── import                                              ★ Help
│   ├── photos                                              ★ Help
│   ├── editing                                             ★ Help
│   ├── processing                                          ★ Help
│   ├── storage                                             ★ Help
│   ├── shortcuts                                           ★ Help
│   ├── presets                                             ★ Help
│   └── ai                                                  ★ Help
├── dialogs/                           none yet             ★ Help
│
├── tools                              REFERENCE: TOOLS, the intro to both kinds,
│   │                                  every tool listed
│   ├── processing/                    a page per processing tool, at its title;
│   │   │                              the app's id claimed as its topic
│   │   │                                                   tab in   claims
│   │   │                                                   Complete
│   │   ├── white-balance                                   adjust   tools/processing/white_balance
│   │   ├── colour-calibration                              adjust   tools/processing/colour_calibration
│   │   ├── exposure                                        adjust   (its own path)
│   │   ├── dynamic-range                                   adjust   tools/processing/dynamic_range
│   │   ├── tones                                           hidden   (its own path)
│   │   ├── tone-equalizer                                  adjust   tools/processing/tone_equalizer
│   │   ├── haze-removal                                    adjust   tools/processing/haze_removal
│   │   ├── levels                                          adjust   (its own path)
│   │   ├── curves                                          adjust   (its own path)
│   │   ├── colour-balance                                  adjust   tools/processing/colour_balance
│   │   ├── colour-equalizer                                adjust   tools/processing/colour_equalizer
│   │   ├── primaries                                       adjust   (its own path)
│   │   ├── rotate-and-perspective                          geometry tools/processing/rotate_and_perspective
│   │   ├── crop                                            geometry (its own path)
│   │   ├── orientation                                     geometry (its own path)
│   │   ├── vignetting                                      effects  (its own path)
│   │   ├── grain                                           effects  (its own path)
│   │   ├── soften                                          effects  (its own path)
│   │   ├── raw-black-white-point                           raw      tools/processing/raw_black_white_point
│   │   ├── highlight-reconstruction                        raw      tools/processing/highlight_reconstruction
│   │   ├── demosaic                                        raw      (its own path)
│   │   ├── input-colour-profile                            raw      tools/processing/input_colour_profile
│   │   ├── output-colour-profile                           raw      tools/processing/output_colour_profile
│   │   └── …                          each tool as the app gains it
│   └── utility/                       a page per utility tool
│       ├── collections                                     ★ Help
│       ├── styles                                          ★ Help
│       ├── metadata                                        ★ Help
│       ├── export                                          ★ Help
│       ├── history                                         ★ Help
│       ├── scopes                                          ★ Help
│       ├── info                                            ★ Help
│       └── …
│
├── programs/                          REFERENCE: PROGRAMS, every program Apertrust
│   │                                  installs, at its command's name
│   ├── apertrust                      the app's command line and options
│   ├── apertrust-cli                  its commands, options and exit status
│   └── apertrust-mcp                  adding it to an assistant, its options, its MCP tools
│
└── concepts/                          EXPLANATION
    ├── two-kinds-of-tools
    ├── scene-referred-editing
    ├── the-edit-file
    ├── processing-order
    ├── two-white-balances
    ├── tone-mappers
    ├── folders-and-libraries
    ├── history
    └── why-a-gpu
```

### Paths

- **A page lives at its topic,** so Help lands without a redirect: `browser`, `settings/storage`, `tools-panel`.
- **A tool page lives at its title.** A processing tool's id in the app is its English name in snake_case (`white_balance` for White balance, `rotate_and_perspective` for Rotate and perspective), and Help opens `tools/processing/<id>`. The page sits at its English title as a slug, with hyphens, `tools/processing/white-balance`, and claims the id in front matter, which the build turns into a redirect. Where the two are the same, a one-word name as `exposure` or `grain`, the page claims nothing. `apertrust --list-help-topics` lists every id the app opens.

  ```yaml
  title: White balance
  tab: adjust
  topics:
    - tools/processing/white_balance
  ```

- **Paths never hold anything that changes.** How-to's are flat, `how-to/fix-a-colour-cast`, their goal in front matter (`goal: colour`), so regrouping never moves a page. A processing tool's path holds no tab, since workspaces move tools between tabs; its tab in the Complete workspace, the app's default, is front matter (`tab: adjust`). Tones is in no tab of Complete, so hidden there, and its page says `tab: hidden`.
- **A page that moves** keeps its old path among its `topics`, as AGENTS.md says.

### The sidebar

Built in `astro.config.mjs` from the folders and the `goal` and `tab` front matter:

- **Getting started**
- **How-to's,** by goal: Light and tone, Colour, Geometry, Detail, Organise, Export, Troubleshoot
- **The app:** Browser, Viewer, Toolbar, Tools panel, Import, then a Settings group: its overview, then its pages in the window's order
- **Tools:** the intro, then Processing by tab (Adjust, Detail, Geometry, Effects, Raw), then Utility
- **Programs:** `apertrust`, `apertrust-cli`, `apertrust-mcp`
- **Concepts**

## What each kind of page holds

### Tutorial

One walk from start to finish, every step done in the app, with a result at the end. It teaches by doing: it explains only what the step needs and links to the reference and concepts for the rest. Your first edit: open a raw, make it brighter, fix its colour, export it as a JPEG.

### How-to

Named by what a person wants, never by a tool: "Fix a colour cast", not "Using White balance".

1. One line: the problem it solves.
2. A few numbered steps, a picture where it helps, each step naming the tool and linking its page.
3. What to try if the result is not right.
4. Related how-to's.

### Tool page

1. What it is for, one line; the same line is the page's `description`.
2. A screenshot of its section in the Tools panel.
3. **When to reach for it.**
4. **How-to's that use it.**
5. **Controls:** a heading per control, under a heading per tab and group where it has them, each saying what it does, its range and default where they help.

The Exposure page is the model.

### The tools intro

One page, `tools`, first in the Tools group, for both kinds. It says once what would otherwise repeat on every tool page:

1. **What a tool is:** everything in the Tools panel, one header, one page, one ⋯.
2. **The two kinds, briefly:** a processing tool edits the photo, its values are the edit; a utility tool edits nothing of its own: it shows information (Scopes, Info, History), organises photos (Collections, Metadata, Styles) or holds settings (Export). A processing tool has the rocker at its header's start, a utility tool its own icon. A few lines, then a link to [Two kinds of tools](#concepts).
3. **The header:** the rocker or icon, the title, reset, presets and ⋯, Help among its items.
4. **On and off:** off until used, on by default, always on; what the rocker does to each.
5. **Controls:** a slider's drag, fine drag, typing a value, reset by double-click; the mark of a changed value; tabs and collapsible groups.
6. **Every tool,** by kind, processing tools by tab, each a link with its one-line description.

### Panel page

The Browser, the Viewer, the Toolbar, the Tools panel and the Import sheet: what it is for; a screenshot with numbered parts, the numbers the page's, never in the image; a heading per part, its bar and menus; its keys; the how-to's that use it.

### Settings page

A heading per group, then each setting: what it does, its default, and "after a restart" where it needs one. The `settings` page lists the pages and says how to find a setting.

### Program page

A page per program Apertrust installs, at its command's name, `programs/apertrust-cli`, titled by what it is ("The command line, apertrust-cli") and listed in the sidebar by the command. In order: what it is for and its usage line; where it is on each system, Apertrust Nightly's name included; what it does (the app's paths, the CLI's commands, the MCP server's set-up and MCP tools); its options in a table; its exit status where a script reads it; and a few examples, tried on the sample photos. A program for contributors, such as the golden harness, has no page. Scripts, which run inside the app, are a section of their own once the app has them.

### Concept

Why something is as it is, for a person who wants to understand rather than do. Short, no steps, linked from the reference pages and how-to's it explains.

- **Two kinds of tools,** the deeper side of the tools intro: an edit is the processing tools' values and nothing else, which is why Copy edit, Apply edit and History hold only them, while a rating, a label or a metadata field sits beside the edit; why utility tools edit nothing of their own and where what they hold lives (Export's values in the settings, Metadata's in the photo's metadata, Collections' in the library); why a processing tool is on or off and some are always on; how darktable's modules became tools of two kinds, for people coming from darktable.
- Scene-referred editing; the edit file (`.apxmp`) and non-destructive editing; why the processing order is fixed; the two white balances, White balance and Colour calibration; tone mappers, one per edit; folders and Libraries; history; why Apertrust needs a GPU.

## Heading ids

A heading the app or another page may link to has a fixed id, written in the page and kept the same in every translation: a control's heading takes the control's id, a setting's heading the setting's id, a panel part's a fixed slug.

```markdown
## Exposure {#exposure}
```

An `.mdx` page, which reads `{…}` as an expression, writes it `## Exposure \{#exposure}`.

Starlight otherwise makes a heading's id from its words, so a translated page's ids differ from the English page's and an anchor such as `tools-panel#hidden-tools` finds nothing in Ukrainian or Polish. `src/plugins/heading-ids.mjs`, a plugin of Astro's Markdown processor, gives a heading its `{#id}` and drops it from the words; `npm run heading-ids`, in CI after the build, fails on a malformed id, where a translation lacks a fixed id its English page has, and where two headings of a built page share an id, fixed or made from their words. It also lets Help on a single control or setting land on its heading later.

## Keys

A page writes a shortcut once, in a `<kbd>`, by its keys' names joined by `+`: `<kbd>Mod+Shift+B</kbd>`. `src/plugins/keys.mjs` turns it into a keycap for each key, and the reader sees their own computer's: Ctrl + Shift + B on Windows and Linux, ⇧⌘B on a Mac.

- `Mod` is Ctrl, or ⌘ on a Mac: the key most shortcuts use. `Ctrl` is the Control key on every computer, ⌃ on a Mac.
- The other modifiers are `Alt` (⌥ on a Mac), `Shift`, and `Fine`, the finer step's: Ctrl, or ⌥ on a Mac. The rest are `Esc`, `Fn`, `Tab`, `Space`, `Return`, `Backspace`, `Delete`, `Home`, `End`, `PageUp`, `PageDown`, `Up`, `Down`, `Left`, `Right`, `Plus`, `Minus`, a capital letter, a digit and `F1` to `F12`. Any other name fails the build.
- Where a Mac's shortcut is another, `mac` gives it, and each reader sees only their own: `<kbd mac="Ctrl+Mod+F">F11</kbd>`.
- A gesture keeps its words outside: `<kbd>Shift</kbd>-click`, `<kbd>Mod</kbd>+scroll`. A range is two shortcuts: `<kbd>Mod+1</kbd> to <kbd>Mod+5</kbd>`.
- No page says "Cmd on a Mac", and a keys table has no Mac column: the keycaps show the Mac's keys to a Mac reader.
- A translation keeps the `<kbd>` as it is.

## Order of work

1. **The structure:** the tools intro at `tools`; Exposure's page and the how-to with `tab` and `goal`; the Tools and How-to's groups by `tab` and `goal`. The app's group is built, with `tools-panel`, which claims `workspaces`.
2. **A stub for every page above,** each with its kind's headings, so every topic lands on its own page.
3. **The content,** the reference pages first: the app's (the Browser, the Viewer, the Toolbar, the Tools panel, Import, Settings and its pages), then the utility tools'. The processing tools' pages wait until their tools settle; the tutorial and Learn's six how-to's follow the reference.
