---
title: The edit file
description: Why Apertrust never changes your photo, and what the small file it keeps beside it holds.
---

Apertrust never changes your raw file: it stays exactly as the camera wrote it. What you do to the photo goes into a separate file beside it, and each time you open the photo, Apertrust draws it from the raw and that file.

## A file beside the photo \{#beside-the-photo}

The edit file has the photo's whole name with `.apxmp` added. For the bread, `DSC3697.NEF`, it is `DSC3697.NEF.apxmp`, in the same folder.

It appears with your first change. Opening a photo, looking through a folder and making thumbnails write nothing, so a photo you only look at never gets one.

The file is XMP, a standard text format. You can read it in a text editor, other programs can read it too, and no database holds your edits where only Apertrust can reach them.

Double-click `DSC3697.NEF.apxmp`, or open it with Apertrust, and the bread opens.

## Saved as you go \{#saved}

There is no Save command. Apertrust writes the edit file each time you finish a change: a slider let go, a value typed, a preset chosen. If the computer crashes, you lose only what wasn't saved yet: usually just the change you were making.

Apertrust writes the new file next to the old one first and only then swaps them, so a failed write never leaves half an edit. If a save fails, **Not saved** shows at the end of the [Toolbar](../../toolbar/#save-state). Click it to see why, and to try again.

Resetting a photo doesn't delete its edit file. The file then holds an edit back at the defaults, along with its history.

## What it holds \{#what-it-holds}

- The whole history: every step of the edit, in order, and the step you are at. When you open the photo again, [History](../../tools/utility/history/) lists every step, and **Undo** still goes back through them.
- The photo's rating, reject mark and colour labels.
- The [Metadata](../../tools/utility/metadata/) fields you write, such as the title, the description, the creator and the copyright notice, and the name of a virtual copy.

A rating or a metadata field isn't a step of the edit. Resetting the edit or clearing its history leaves them alone, and a photo with only a rating or a title still counts as unedited. **Undo** takes a field back, but not after you quit Apertrust and start it again: the file keeps the field's value, not the changes that led to it.

Thumbnails and other things Apertrust can work out again are never put in the edit file. They go in the cache, on your computer.

## Photos darktable has worked on \{#darktable}

darktable keeps its own `.xmp` file beside each photo, such as `DSC3697.NEF.xmp`. Apertrust's file has a name of its own, so it never overwrites darktable's.

While a photo has no `.apxmp` yet, Apertrust reads darktable's file for the rating, the colour labels, the title, the description and the other metadata fields. The first time Apertrust writes its own file, it copies them in. darktable's edit itself isn't read: the photo opens with Apertrust's defaults.

## An edit from a newer Apertrust \{#newer}

An edit made in a newer version of Apertrust can hold things an older one doesn't know, such as a control added since. Saving over it would drop them. So the older version opens that photo for viewing only, with **View only** beside its name in the [Viewer](../../viewer/), and never writes its file.

Apertrust Nightly and the released app edit the same files, as both keep the edit beside the photo. A photo you change in Nightly may open for viewing only in the released app until you update it.

## Moving, copying and backing up \{#moving}

The edit belongs to the photo by its name and its folder. Keep the two together and the edit goes wherever the photo goes:

- Move or copy a folder in your file manager, and the edit files go with it. Open the folder anywhere, on another computer or system too, and the photos open with their edits.
- Rename a photo's edit file whenever you rename the photo: `DSC3697.NEF` becoming `Bread.NEF` needs `DSC3697.NEF.apxmp` to become `Bread.NEF.apxmp`. A photo renamed on its own opens unedited, and its old edit file stays in the folder.
- Back up the edit files with the photos. A backup of the raws alone keeps the pictures and loses every edit, rating and title.
- Import copies a photo's edit file with it, and darktable's `.xmp` where there is one.

## What Export reads \{#export}

[Export](../../tools/utility/export/) renders each photo from its raw and its edit, as the Viewer does:

- The photo you are editing is exported as it is when you press Export, including a change not saved yet.
- The other selected photos are exported from their edit files, as last saved.

The exported JPEG or PNG is a new file. The raw and its edit file stay as they were. Exported files don't carry the metadata yet: see [Metadata](../../tools/utility/metadata/#export).

## See also \{#see-also}

- [History](../../tools/utility/history/): the steps the edit file keeps, and how to go back to them.
- [Metadata](../../tools/utility/metadata/): the fields saved beside the edit.
- [Export](../../tools/utility/export/): the edited photo as a JPEG or PNG.
