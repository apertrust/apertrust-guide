---
title: Fix a colour cast
description: Make white come out white when the light has tinted the whole photo.
goal: colour
---

Lamps, shade or fluorescent tubes can tint a whole photo orange, blue or green. The example is `DSCF8379.RAF`, from the sample photos: a man on a sofa between two table lamps, the room orange from their light.

## Pick something white {#steps}

1. Open the photo and choose the Adjust tab in the [Tools panel](../../tools-panel/).
2. Click **[White balance](../../tools/processing/white-balance/)**'s header to open it. It is the first tool in the tab.
3. Click the picker at the end of the **Light** row. You can also choose **Pick an area…** from Light's list.
4. Drag over something that should be white or grey: the mug on the table. The colours change so that it comes out neutral.
5. Press <kbd>Esc</kbd> to turn the picker off.

<!-- screenshot: White balance open in the Adjust tab, Light set to Pick an area…, and a box dragged over the mug -->

Light now says **Pick an area…**, and **Temperature** and **Tint** show the light you picked.

## If it isn't right {#not-right}

- **The colour looks wrong:** press <kbd>Mod+Z</kbd> and pick another area that should be white or grey, such as paper, a wall or a shirt.
- **You want some warmth back:** raise **Temperature** a little. Temperature is the light's colour, so a higher value makes the photo warmer and a lower one cooler. **Tint** moves it between green and magenta.
- **You know the light:** choose it from Light's list, such as Tungsten or Shade, where your camera has these.
- **To start again,** choose **As shot** from Light's list: the camera's own balance.

## Related {#related}

- [Recover blown highlights](../recover-blown-highlights/)
- [Make a photo brighter](../brighten-a-photo/)
