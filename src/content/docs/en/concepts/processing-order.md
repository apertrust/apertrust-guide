---
title: Processing order
description: Apertrust applies the tools in one fixed order, whatever order you edit in.
---

Apertrust makes the photo from the raw file in a series of steps, one for each tool that is on, always in the same order. It doesn't follow where the tools sit in the Tools panel, or the order in which you change them.

## The order \{#order}

The tools built so far apply in five stages:

1. **The raw file.** Raw black/white point, White balance, Highlight reconstruction and Demosaic turn the sensor's data into a picture in the camera's own colours.
2. **The camera's colours.** Haze removal, Rotate and perspective, Orientation, Exposure, Tone equalizer and Crop, then Input colour profile converts the camera's colours into Apertrust's working colours.
3. **The working colours.** Colour calibration, Primaries, Colour equalizer, Colour balance, Curves, Levels and Tones shape colour and tone while the photo still holds the light of the scene.
4. **The tone mapper,** Dynamic range, fits that light into what a screen or a print can show.
5. **The finish.** Grain, Soften and Vignetting work on the photo as it will be seen, and Output colour profile, last, prepares it for the screen or the file you export.

## Why it is fixed \{#why}

Each tool is written for the photo as it arrives at its place. Demosaic, for one, fills in each pixel's missing colours from its neighbours, and does that best once White balance has balanced the colours. [Scene-referred editing](../scene-referred-editing/) explains why most tools work before the tone mapper.

A fixed order also means an edit gives the same photo whatever order you made its changes in, in the Viewer, in an export and on another computer. Apertrust doesn't let you change the order.

## What it means as you edit \{#in-practice}

- Edit in any order. Set Exposure first and White balance afterwards, and White balance still applies before Exposure. [History](../../tools/utility/history/) lists your changes in the order you made them.
- Arranging the Tools panel doesn't change the photo. Moving, pinning or hiding a tool changes only where it shows ([Arrange the tools](../../tools-panel/#arrange)). A hidden tool still applies.
- A tool sees the photo as the tools before it left it. Dynamic range works after Exposure, so raising Exposure gives it more light to fit.
- A tool that is off is skipped and keeps its values for when you turn it on again. Hold <kbd>H</kbd> over a tool to see the photo without it. [Tools](../../tools/) explains the switch in each processing tool's header.
