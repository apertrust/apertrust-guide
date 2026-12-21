---
title: The MCP server, apertrust-mcp
description: Let an AI assistant open, look at and edit a photo with Apertrust, through the Model Context Protocol.
sidebar:
  label: apertrust-mcp
---

`apertrust-mcp` lets an AI assistant work with Apertrust: open a photo, look at it, and change its edit with the same tools you use. It speaks the Model Context Protocol (MCP), which many assistants' apps support. You don't run it yourself: you add it to your assistant's settings, and the assistant starts it when it needs it.

## Where it is {#where}

| System  | The command                                                                                  |
| ------- | -------------------------------------------------------------------------------------------- |
| macOS   | `/Applications/Apertrust.app/Contents/MacOS/apertrust-mcp`                                   |
| Windows | `apertrust-mcp.exe`, in `%LOCALAPPDATA%\Programs\Apertrust`                                  |
| Linux   | `/usr/bin/apertrust-mcp` from the `.deb` or the `.rpm`; `apertrust.apertrust-mcp` from the snap |

Apertrust Nightly's is `apertrust-nightly-mcp`. Give the assistant the full path.

## Add it to your assistant {#add-it}

Most assistants' apps take an MCP server as a few lines in their settings file. For one on a Mac:

```json
{
  "mcpServers": {
    "apertrust": {
      "command": "/Applications/Apertrust.app/Contents/MacOS/apertrust-mcp",
      "args": ["--headless", "--access", "edit", "--user-data-dir", "~/apertrust-mcp"]
    }
  }
}
```

On Windows, write each `\` in the path as `\\`. From the snap, the folder can't be a hidden one at the top of your home folder, such as `~/.apertrust-mcp`.

Restart the assistant, then ask it to open a photo by its path.

## Options {#options}

| Option                  | What it does                                                                                     |
| ----------------------- | ------------------------------------------------------------------------------------------------ |
| `--headless`            | Required. The server runs on its own, without the app's window. Working in the open app with you is planned. |
| `--access view`         | The assistant can open photos, read their edits and see them. This is the default.                |
| `--access edit`         | It can also change the open photo's edit, and undo its own changes.                              |
| `--user-data-dir DIR`   | The settings folder it uses. Give it a folder of its own: while it runs, Apertrust can't start on the same folder. |
| `--cache-dir DIR`       | The cache folder it uses.                                                                        |
| `--conf KEY=VALUE`      | Sets one engine setting for this run only, such as the graphics card.                            |
| `-d DOMAIN`             | Writes details of one part to the assistant's log, for a bug report.                             |

## What the assistant can do {#mcp-tools}

The server gives the assistant six MCP tools:

| MCP tool     | What it does                                                                         | Needs  |
| ------------ | ------------------------------------------------------------------------------------ | ------ |
| `list_tools` | Lists Apertrust's tools with their controls, values and defaults.                    | view   |
| `open_photo` | Opens a raw file by its path, with the edit saved beside it. One photo is open at a time. | view   |
| `get_state`  | Reads the open photo's edit: each tool on or off, its changed values and the latest history. | view   |
| `render`     | Shows the photo as its edit renders it, 256 to 2048 pixels on its long side.          | view   |
| `edit`       | Sets tools' controls and turns tools on or off, as one step of the photo's history, with a note saying why. | edit   |
| `undo`       | Takes back the assistant's own last change, never yours.                             | edit   |

Each change is saved beside the photo, as yours are, so you see it in [History](../../tools/utility/history/) when you open the photo in Apertrust, with the assistant's note, and can undo it there. The server itself sends nothing over the internet, but the assistant may send what it reads, renders included, to its own service.

The other programs: [apertrust](../apertrust/) and [apertrust-cli](../apertrust-cli/).
