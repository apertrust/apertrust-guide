---
title: The command line, apertrust-cli
description: Export, edit and import photos from a terminal or a script, with the same engine and settings as the app.
sidebar:
  label: apertrust-cli
---

`apertrust-cli` runs Apertrust without a window: it exports photos, changes their edits and imports from a card, from a terminal or a script. It renders with the same engine as the app, reads the app's settings and never changes them.

```sh
apertrust-cli [OPTIONS] COMMAND
```

## Where it is {#where}

| System  | The command                                                                                     |
| ------- | ----------------------------------------------------------------------------------------------- |
| macOS   | `/Applications/Apertrust.app/Contents/MacOS/apertrust-cli`                                      |
| Windows | `apertrust-cli.exe`, in `%LOCALAPPDATA%\Programs\Apertrust`                                     |
| Linux   | `apertrust-cli` from the `.deb` or the `.rpm`; `apertrust.apertrust-cli` from the snap           |

Apertrust Nightly's is `apertrust-nightly-cli`. To type just its name on a Mac, link it into a folder on your `PATH`, `/usr/local/bin` for one; on Windows, add the folder to your `Path`.

## Commands {#commands}

| Command   | What it does                                                                                                   |
| --------- | -------------------------------------------------------------------------------------------------------------- |
| `export`  | Saves photos as JPEG or PNG, with their edits, as [Export](../../tools/utility/export/) does.                   |
| `edit`    | Changes the edit saved beside a photo: sets tools' controls, turns tools on or off, adds a note. The change is one step of its history. |
| `history` | Lists a photo's history, newest first, as [History](../../tools/utility/history/) shows it, or undoes, redoes, compresses or discards it. |
| `import`  | Copies new photos from a card or a folder, as Import in the app does. `--dry-run` shows what it would copy. |
| `info`    | Shows what a raw file holds: the camera, its size, its sensor's pattern and levels.                            |
| `gpu`     | Lists the graphics cards and shows the one Apertrust uses.                                                     |
| `cache`   | `cache info` shows the cache's folder and size; `cache clear` empties it.                                      |
| `library` | `library scan DIR` counts a folder's photos, their edits and the edits that can't be read.                     |
| `preview` | Renders a photo as the Viewer does and times it, for testing.                                                  |

`apertrust-cli COMMAND --help` lists a command's options.

## Changing tools {#tools}

`edit` and `export` take a tool's control as `--set TOOL.CONTROL=VALUE`, by their names in snake_case: `--set exposure.exposure=1` is Exposure's Exposure slider at +1 EV. `edit` saves the change beside the photo, where the app sees it, and also takes `--enable TOOL` and `--disable TOOL` to turn a tool on or off and `--reset TOOL.CONTROL` to return a control to its default. `export --set` changes only the exported file.

## Exporting {#exporting}

`-o` is where the files go: a folder that exists, or a pattern with Export's variables and the extension, `.jpg` or `.png`, that chooses the format. `--width` and `--height` limit the size in pixels. `--preset NAME` applies an Export preset first: `for-sharing`, `full-size-jpeg`, or one of yours by its name.

## Options for every command {#options}

| Option                        | What it does                                                                          |
| ----------------------------- | ------------------------------------------------------------------------------------- |
| `--user-data-dir DIR`         | Reads the settings in `DIR` instead of the app's.                                     |
| `--cache-dir DIR`             | Uses the cache in `DIR`.                                                              |
| `--conf KEY=VALUE`            | Sets one setting for this run only, by its name in `settings.toml`, such as `export.jpeg.quality=90`. |
| `-d DOMAIN`, `--debug DOMAIN` | Writes details of one part to the terminal, for a bug report.                         |
| `-V`, `--version`             | Prints the version.                                                                   |

## When it ends {#exit-status}

It ends with `0` when everything worked, `1` when something failed, such as a photo that couldn't be read or written, and `2` when the command itself is wrong. A script can stop on anything but `0`.

## Examples {#examples}

Export a folder's photos, 2048 pixels wide at most, into a folder beside them:

```sh
apertrust-cli export ~/Pictures/2026-06-14/*.NEF --width 2048 -o '$(FILE.FOLDER)/web/$(FILE.NAME).jpg'
```

Brighten a photo and note why, then see its history:

```sh
apertrust-cli edit DSC3697.NEF --set exposure.exposure=1 --note "Brighter for print"
apertrust-cli history DSC3697.NEF
```

See what an import from a card would copy, without copying:

```sh
apertrust-cli import /media/card --dry-run
```

The other programs: [apertrust](../apertrust/) and [apertrust-mcp](../apertrust-mcp/).
