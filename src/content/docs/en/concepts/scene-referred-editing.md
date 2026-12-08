---
title: Scene-referred editing
description: Why Apertrust edits the light the camera recorded and fits it to the screen only at the end.
---

Apertrust edits the light your camera recorded, as it was in the scene, and turns it into a picture for the screen near the end. This way of working is called scene-referred editing. It is darktable's default workflow, and Apertrust builds on darktable's colour science.

## What the camera records \{#what-the-camera-records}

A raw file holds what the sensor measured: how much light reached each pixel. Twice the light gives twice the number, so the values are linear, as light is.

A raw also holds a wider range of light, from deep shadow to bright sky, than a screen or a print can show. That range has to be fitted into the screen's at some point, and Apertrust leaves it until late in the processing.

## Light first, the screen at the end \{#light-first}

For most of the way, Apertrust keeps the photo as light. White balance, Exposure, the Tone equalizer, Colour balance RGB and the other tools before the tone mapper work on these linear values, and the values have no ceiling. A cloud brighter than the screen's white is a larger number and keeps its detail.

The tone mapper then fits that light into what the screen can show. A few tools that shape the look of the finished picture, such as Grain and Vignetting, come after it. [Processing order](../processing-order/) shows where each tool runs.

## Exposure comes first \{#exposure-first}

[Exposure](../../tools/processing/exposure/) multiplies the light. +1 EV doubles every pixel's value, in the shadows and the highlights alike, as one more stop in the camera would have. Nothing clips on the way: the brightest parts can go past the screen's white and keep their detail until the tone mapper fits them in.

So set the brightness with Exposure first. Put what matters, a face or the middle tones, where you want it, and leave the sky for later. The tone mapper and the tools that shape the tones then start from the brightness you chose. A colour raw opens with Exposure at +0.7 EV, as in darktable, and the tone mapper on, so it looks like a photo straight away.

## The tone mapper \{#tone-mapper}

The tone mapper fits the scene's range of light into the screen's. It decides how far above and below middle grey to keep, rolls the brightest and darkest light smoothly into white and black, and keeps colours natural as they get brighter, so a bright sky fades gradually into white.

AgX is the tone mapper now, on by default on a raw, in the Adjust tab after Exposure. Its White relative exposure and Black relative exposure set how much range above and below middle grey it keeps. darktable's other two tone mappers, Sigmoid and Filmic RGB, are planned as tools of their own. An edit has one tone mapper, so each pixel is fitted to the screen once.

## What it means for you \{#for-you}

Highlights you brighten stay recoverable. Raise Exposure for a dark face and the sky behind it goes past white, but its detail is still in the light: raise AgX's White relative exposure and it comes back into view. Highlights the sensor itself clipped are different, since the raw holds nothing there; Highlight reconstruction fills them in from what is left.

Sliders behave the same at any brightness. +1 EV doubles the light in a dark photo and in a bright one, in a shadow and in a highlight, because the screen's range only comes in at the end. An Exposure value copied to another photo of the same scene does the same there.

The order of work follows from this: brightness with Exposure, the range with the tone mapper, then the tones and colours with the tools listed after them in the Adjust tab. Most of those, such as the Tone equalizer and Colour balance RGB, still run before the tone mapper and work on the light.

## The display at the end \{#the-display}

After the tone mapper and the effects, Output colour profile turns the picture into the colours of the export, sRGB. The Viewer converts it once more, for your screen.

[Clipping](../../toolbar/#clipping) warnings and [Scopes](../../tools/utility/scopes/) read the picture at this end, as the screen gets it, so they show what clips in the picture you will export. When the sky shows red, raise AgX's White relative exposure or lower Exposure.
