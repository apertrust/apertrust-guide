---
title: Info
description: The photo's name, date, camera and exposure at a glance.
---

Info shows the photo you are working on in a small card: its file name and date, the camera and lens, its size and file type, and how it was exposed. It edits nothing and keeps no settings, so it has no reset or presets.

Its values are a few of the Metadata tool's, in the same words. For everything the file records, use the Metadata tool.

## When to reach for it \{#when}

When you want the camera's settings in view while you edit, such as the ISO, the lens or the focal length. Put Info at the top of a tab you edit in to keep them there.

## Show Info in a tab \{#show}

No built-in workspace puts Info in a tab, so it starts in the Hidden tab.

1. In the Tools panel's ⋮, turn on **Show hidden tools**. The Hidden tab opens.
2. In Info's ⋯, choose **Show Tool in Tab**, then the tab you want it in.

Or go to that tab first, then choose **Add Tool** in ⋮ and pick Info. **Find tool…** finds it too: type "info". See [Hidden tools](../../tools-panel/#hidden-tools).

:::tip
To keep Info at the top of the tab, choose **Pin Tool** in its ⋯. It goes under the tools already pinned there, such as Scopes.
:::

## Copy the information \{#copy}

1. Open Info's ⋯.
2. Choose **Copy Information**.

Each line of the card is copied as "Label: value", one to a line, with "—" for a value the photo doesn't have. You can also click the card and press Ctrl+C (Cmd+C on a Mac).

## The card \{#card}

The name and date come first. Below them, a sunken panel holds the camera, the lens, the size and a strip of five exposure values. Hold the pointer over a value to see its tooltip. Most tooltips end with the Exif tag the value was read from, such as "FocalLength, EXIF 0x920A".

| Line | What it shows | Its tooltip |
| --- | --- | --- |
| Name | The file name, such as R0001225.DNG | The file's whole path |
| Date | When the photo was taken, such as Sat, 4 Jul 2026, 08:10:01 | The time to the millisecond, with its time zone, or a note that the camera recorded none |
| Camera | The maker and model, such as RICOH GR IV. The maker's name shows once, even when the model repeats it | The camera's whole name, for when the line is cut short |
| AWB or WB | At the end of the camera line, the white balance the camera used: AWB for auto, WB for manual | Auto or Manual, and the light source where the camera recorded one |
| Flash | At the end of the camera line, a lightning bolt when the flash fired, crossed out and greyed when it didn't | The flash in words, such as "Off, did not fire" |
| Lens | The lens, such as GR Lens 18.3mm F2.8 | The lens's name |
| Size | The photo's width and height in pixels, then the file's size, such as 6000 × 4000 · 32 MB | The size with its megapixels, and the sensor's size where that is different |
| Type | At the end of the size line, the file type, such as DNG, CR3 or NEF | The format's full name, such as Digital Negative |
| The strip | ISO, focal length, exposure bias, aperture and exposure time, such as ISO 200, 18.3 mm, −0.33 EV, f/5.6 and 1/500 s | The value. Focal length also gives its 35 mm equivalent |

The rating and colour labels are in the [line under the photo](../../viewer/#caption), so the card leaves them out.

## When a value is missing \{#missing}

A missing date or strip value shows "—", greyed. Its tooltip says why: the camera didn't record it, or Apertrust doesn't read it from that type of file yet. A missing lens shows "No lens recorded", greyed.

AWB or WB is left out when the camera didn't record its white balance, and the flash when the camera has no flash or recorded nothing about it.

In a narrow Tools panel the name, camera and lens are cut short at their end, and each value in the strip too. The tooltips still give them in full.

## Which photo it shows \{#photo}

Info shows the photo you are working on, the one in the Viewer. With several photos selected in the Browser, it still shows that one photo.

When you move to another photo, the card keeps the last photo's values until the next one's are read, so it never shows an empty card in between.

With no photo open, the card says **No photo**, and Copy Information is greyed out.

## Options \{#options}

Info's ⋯ starts with its own items:

- **Copy Information** copies the card's lines. See [Copy the information](#copy).
- **Show in Metadata** opens the Metadata tool in its tab, for every value the file records.

Then come the items that move the tool, and **Help**, which opens this page.

## Keyboard and screen readers \{#keyboard}

The card is one stop when you press Tab. Click it or tab to it, then press Ctrl+C (Cmd+C on a Mac) to copy it, as Copy Information does.

Screen readers announce the card as a region named Info, then read every value it shows in one sentence, with units in words, such as "18.3 millimetres" and "1/500 second".
