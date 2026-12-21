---
title: The app, apertrust
description: Start Apertrust from a terminal with photos to open, in safe mode, with settings of its own, or with a setting changed for one run.
sidebar:
  label: apertrust
---

You usually open Apertrust from your applications. From a terminal you can also give it photos or a folder to open, and options for how it starts.

```sh
apertrust [OPTIONS] [FILE... | FOLDER]
```

## Where it is {#where}

| System  | The command                                                                                                             |
| ------- | ----------------------------------------------------------------------------------------------------------------------- |
| macOS   | `/Applications/Apertrust.app/Contents/MacOS/apertrust`                                                                  |
| Windows | `apertrust.exe`, in `%LOCALAPPDATA%\Programs\Apertrust`                                                                 |
| Linux   | `apertrust` from the `.deb` or the `.rpm`; `snap run apertrust` from the snap; the `.AppImage` file itself, run with the same options |

Apertrust Nightly's is `apertrust-nightly`, in `Apertrust Nightly.app` on a Mac and in `%LOCALAPPDATA%\Programs\Apertrust Nightly` on Windows.

## What it opens {#what-it-opens}

- **Raw files** open on their own, as when you drop them onto the window.
- **A folder** opens in the [Browser](../../browser/).
- **With neither,** it reopens what was open when Apertrust last closed, or shows the start window if **Reopen what was open last** is off in Settings.

If Apertrust is already running, the photos open in that window. Options for one run can't be passed to a running Apertrust: quit it first, then start it again with them.

## Options {#options}

| Option                  | What it does                                                                                                           |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `--safe-mode`           | Starts with the graphics card and graphics API set to Automatic, for this run only. Use it when Apertrust won't start after you changed them. Your settings are kept. |
| `--user-data-dir DIR`   | Keeps settings, presets and workspaces in `DIR` instead of the usual folder. Two Apertrusts with different folders run side by side. Edits are still saved beside the photos. |
| `--cache-dir DIR`       | Keeps the cache (thumbnails and saved renders) in `DIR`.                                                               |
| `--conf KEY=VALUE`      | Sets one setting for this run only, without saving it, by its name in `settings.toml`. Repeat it for more.             |
| `-d DOMAIN`, `--debug DOMAIN` | Writes details of one part to the terminal, for a bug report: `gpu`, `raw`, `pipe`, `perf`, `memory`, `settings`, `control`, `event`, `all` or `verbose`. Repeat it for more. |
| `-V`, `--version`       | Prints the version, the libraries it was built with and the graphics APIs it can use.                                  |
| `-h`, `--help`          | Prints these options.                                                                                                  |

`--config-dir` and `--configdir` are other names for `--user-data-dir`, and `--cachedir` for `--cache-dir`. A `~` at the start of a folder is your home folder. The variables `APERTRUST_USER_DATA_DIR` and `APERTRUST_CACHE_DIR` choose the folders too; an option wins over them.

## Examples {#examples}

Open a day's photos in the Browser:

```sh
apertrust ~/Pictures/2026-06-14
```

Start once with the graphics card on Automatic:

```sh
apertrust --safe-mode
```

Try Apertrust with fresh settings, leaving yours as they are:

```sh
apertrust --user-data-dir ~/apertrust-test
```

The other programs: [apertrust-cli](../apertrust-cli/) and [apertrust-mcp](../apertrust-mcp/).
