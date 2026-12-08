---
title: The edit file
description: Why Apertrust never changes your photo, and what the small file it keeps beside it holds.
---

Apertrust never changes your raw file: it stays exactly as the camera wrote it. What you do to the photo goes into a separate file beside it, and each time you open the photo, Apertrust draws it from the raw and that file.

## A file beside the photo \{#beside-the-photo}

The edit file has the photo's whole name with `.apxmp` added. For the bread, `DSC3697.NEF`, it is `DSC3697.NEF.apxmp`, in the same folder. It appears with your first change, so a photo you only look at never gets one.

The file is XMP, a standard text format that you and other programs can read. No database holds your edits where only Apertrust can reach them.

## Saved as you go \{#saved}

There is no Save command. Apertrust writes the edit file each time you finish a change: a slider let go, a value typed, a preset chosen. If a save fails, **Not saved** shows at the end of the [Toolbar](../../toolbar/#save-state); click it to see why and to try again.

## What it holds \{#what-it-holds}

- The whole history: every step of the edit, in order, and the step you are at. Open the photo again and [History](../../tools/utility/history/) still lists them, and **Undo** still goes back through them.
- The photo's rating, reject mark and colour labels.
- The [Metadata](../../tools/utility/metadata/) fields you write, such as the title and the copyright notice, and the name of a virtual copy.

A rating or a metadata field isn't a step of the edit, so resetting the edit or clearing its history leaves it alone.

## Photos another editor has worked on \{#other-editors}

Another editor may keep an `.xmp` file beside a photo, such as `DSC3697.NEF.xmp`, and Apertrust never overwrites it. Until a photo has an `.apxmp`, Apertrust reads the rating, colour labels and metadata fields it understands in that `.xmp` file, then copies them into its own when it first writes one. The other editor's edit isn't read: the photo opens with Apertrust's defaults.

## Moving, copying and backing up \{#moving}

The edit belongs to the photo by its name and its folder, so keep the two together:

- Move or copy a folder in your file manager and the edit files go with it, to another computer too.
- Rename the edit file whenever you rename the photo: `Bread.NEF` needs `Bread.NEF.apxmp`. A photo renamed on its own opens unedited.
- Back up the edit files with the photos. A backup of the raws alone loses every edit, rating and title.
- Import copies a photo's edit file with it, and its `.xmp` file where there is one.
