---
title: Your first edit
description: Open a raw, make it brighter, fix its colour and export it as a JPEG.
sidebar:
  order: 2
---

In this tutorial you edit one photo from raw to JPEG: the bread, `DSC3697.NEF`, from the sample photos. It was taken in a kitchen under a warm lamp, so it comes out a little dark and orange. You'll brighten it, make its whites white again and save it as a JPEG.

You need Apertrust and the sample photos: [Install Apertrust](../install/) shows how to get both.

## Open the photo {#open}

1. If the sample photos aren't open, choose **Help › Get Sample Photos…**. Once they're on your computer, it opens them without downloading them again.
2. In the [Browser](../../browser/), click the bread, `DSC3697.NEF`. It opens in the [Viewer](../../viewer/).
3. In the [Tools panel](../../tools-panel/) on the right, choose the Adjust tab, which holds the tools for light and colour.

<!-- screenshot: the window with the bread open in the Viewer, DSC3697.NEF ringed in the Browser, and the Tools panel on its Adjust tab -->

Apertrust never changes the raw file. It saves your edit beside it, in `DSC3697.NEF.apxmp`, after every change, so you never need to save. [The window](../../the-window/) names each part you see.

## Make it brighter {#brighter}

1. In the Adjust tab, click **Exposure**'s header to open it.
2. **Exposure** starts at +0.700 EV, as on every colour raw. Drag the slider to the right until the loaves look bright, to about +1.3 EV. To type a value instead, click the value.
3. If you go too far, double-click the slider's label to put it back.

<!-- screenshot: Exposure open in the Adjust tab, Exposure at +1.300 EV -->

Exposure brightens every part of the photo by the same amount, like letting more light into the camera. The tone mapper, AgX, then fits that light to the screen, so the bright tiles behind the bread fade smoothly into white. [Scene-referred editing](../../concepts/scene-referred-editing/) explains how, and [Exposure](../../tools/processing/exposure/) describes the tool.

## Fix its colour {#colour}

The lamp's warm light turns the white counter and tiles orange. Colour calibration sets the colour of the light, so that white comes out white.

1. In the Adjust tab, click **Colour calibration**'s header. It opens on its CAT tab.
2. Under **Adaptation** is a row with the CCT and a swatch of the light's colour. Click the picker at its end, **Illuminant from area**. A box appears over the photo, and the colour changes at once.
3. Drag over the white counter in front of the bread. Colour calibration makes that area neutral, and the rest of the photo follows.
4. Click the picker again to turn it off.

<!-- screenshot: Colour calibration's CAT tab with its picker on, and a box dragged over the counter in front of the bread -->

If the colour looks wrong, press <kbd>Mod+Z</kbd> to undo the pick. Then turn the picker on again and drag over another area that should be white or grey.

White balance, just above Colour calibration, balances the camera's red, green and blue for the raw. Leave it as it is.

## Export it as a JPEG {#export}

1. Press <kbd>Mod+E</kbd>. The Tools panel turns to its Photos tab and opens [Export](../../tools/utility/export/).
2. Keep its settings: **JPEG (8-bit)**, **Quality** 95, full size. The Summary names the file, `DSC3697.jpg`.
3. Click **Export 1 photo**.

<!-- screenshot: Export in the Photos tab at its default settings, the Summary naming DSC3697.jpg, and the Export 1 photo button -->

The JPEG goes into a new folder beside the raw: `Apertrust Sample Photos/apertrust_exported/DSC3697.jpg`. Open it in any app, or share it.

## What next {#next}

- [Make a photo brighter](../../how-to/brighten-a-photo/): more on Exposure.
- [Tools panel](../../tools-panel/): its tabs, and how to find a tool.
- [Export](../../tools/utility/export/): a smaller copy for sharing, or a PNG.
