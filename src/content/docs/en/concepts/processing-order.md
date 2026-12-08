---
title: Processing order
description: Apertrust applies the tools in one fixed order, whatever order you edit in.
---

Apertrust makes the photo from the raw file in a series of steps, one for each tool that is on, and always in the same order. That order belongs to the tools. It doesn't follow where they sit in the Tools panel, or the order in which you change them.

## The order \{#order}

The order is darktable's, as Apertrust builds on darktable's colour science. The tools built so far apply in these stages:

1. **The raw file.** Raw black/white point, White balance, Highlight reconstruction and Demosaic turn the sensor's data into a picture in the camera's own colours.
2. **The camera's colours.** Haze removal, Rotate and perspective, Orientation, Exposure, Tone equalizer and Crop, then Input colour profile, which converts the camera's colours into Apertrust's working colours.
3. **The working colours.** Colour calibration, RGB primaries, Colour equalizer, Colour balance RGB and Tone curve shape colour and tone while the photo still holds the light of the scene.
4. **The tone mapper,** AgX, fits that light into what a screen or a print can show.
5. **The finish.** Grain, Soften and Vignetting work on the photo as it will be seen, and Output colour profile, last, prepares it for the screen or the file you export.

The Raw tab of the Tools panel lists its tools in this order. The other tabs list theirs in the order you usually reach for them.

## Why it is fixed \{#why}

Each tool is written for the photo as it arrives at its place. White balance comes before Demosaic, which fills in each pixel's missing colours from its neighbours and does that best once the colours are balanced. Highlight reconstruction comes after White balance, so it can tell which colour clipped.

Exposure and the colour tools work on the light of the scene, before anything is squeezed into a screen's range. The tone mapper does the squeezing after them, and the finishing tools come after it, since grain and a vignette belong to the photo as people will see it. [Scene-referred editing](../scene-referred-editing/) explains the two halves.

A fixed order also means an edit gives the same photo whatever order you made its changes in, in the Viewer, in an export and on another computer. darktable lets you move its modules to another place in the order; Apertrust keeps darktable's order and doesn't let you change it.

## What it means as you edit \{#in-practice}

You can edit in any order. Set Exposure first and White balance afterwards, and White balance still applies before Exposure, as if you had set it first. The edit stores each tool's values, and Apertrust applies them in the processing order. [History](../../tools/utility/history/) lists your changes in the order you made them, and Undo takes back the last of them.

Arranging the Tools panel doesn't change the photo. Moving a tool up or down, to another tab, pinning it or hiding it changes only where it shows ([Arrange the tools](../../tools-panel/#arrange)). A hidden tool still applies, at its own place.

A tool sees the photo as the tools before it have left it. AgX works on the photo after Exposure, so raising Exposure gives AgX more light to fit. A change to a tool near the start, such as White balance, makes Apertrust redo every step after it, so it can take a little longer to show than a change to Vignetting.

## Tools that are on, off or always on \{#on-off}

Every processing tool keeps its place whether it is on or off. A tool that is off is skipped: the photo passes its place as the tools before it left it, and the tool keeps its values for when you turn it on again. Hold H over a tool to see the photo without it.

- **Always on:** Raw black/white point, Demosaic, Input colour profile and Output colour profile. A raw can't become a photo without them, so their switch doesn't move.
- **On from the start:** White balance, Highlight reconstruction, Orientation, Exposure, Colour calibration and the tone mapper. Their defaults already change the photo: Exposure starts at +0.7 EV on a colour raw, for one. Turning one of them off can change the photo a lot.
- **Off until you use them:** every other tool. Changing any of its controls turns it on.

[Tools](../../tools/) explains the two kinds of tool and the switch in each processing tool's header.

## See also \{#see-also}

- [Scene-referred editing](../scene-referred-editing/): why most tools work before the tone mapper.
- [Tools panel](../../tools-panel/): its tabs, and how to arrange the tools in them.
- [History](../../tools/utility/history/): the steps of your edit, in the order you made them.
