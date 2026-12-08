---
title: History
description: Every change to the photo's edit, step by step, to go back to any of them.
---

History lists every change to the edit of the photo you are working on, newest at the top. Click a step to see the photo as it was then, and carry on editing from there if you like. It is the only tool in the History tab.

History is saved with the edit, so it is still there when you open the photo again.

## When to reach for it \{#when}

- To compare the photo now with how it looked a few changes ago.
- To go back further than a few presses of **Undo**, or to find which change made the photo look wrong.
- To see what a style or an applied edit changed, tool by tool.
- To shorten a long history once an edit is done.

## Go back to an earlier step \{#go-back}

1. Open the **History** tab in the Tools panel.
2. Click a step. The photo shows the edit up to that step, and the steps above it turn grey.
3. To come back, click the step at the top, or press **Undo**.
4. To carry on from the earlier step, make any change. Your change takes the place of the grey steps.

Until you make that change, the grey steps stay, and a click on one brings it back. A note under them says how many there are: "↑ 2 undone · your next edit replaces them".

## Undo and redo \{#undo-redo}

1. Press Ctrl+Z (Cmd+Z on a Mac), or click **Undo** on the Toolbar, to take back the last change.
2. Press Ctrl+Shift+Z or Ctrl+Y (Shift+Cmd+Z on a Mac), or click **Redo**, to make it again.

**Edit › Undo** and **Edit › Redo** name the step they would undo or redo, as History does: "Undo Exposure", "Redo Go to Step". Going to a step, Compress History, Truncate History and Discard History are each undone in one go, as an edit is.

Undo still works after you close the photo and open it again: it goes back through the saved steps, but stops above the [Defaults](#defaults). Compress History, Truncate History and Discard History can only be undone while the photo stays open.

A rating, a reject mark, a colour label or a metadata field isn't part of the edit, so History doesn't list it, but **Undo** takes it back.

## Shorten the history \{#compress}

1. Go to the step you want to keep the photo at, usually the top one.
2. In History's **⋯**, choose **Compress History**.

For each tool, History keeps only its last step up to the one you are at and removes the others, along with the grey steps above. The photo looks the same. To remove only the grey steps, choose **Truncate History** instead.

At **Original**, both remove the whole history, and the photo starts again from its defaults.

## Start again \{#start-again}

There are two ways to put the photo back as it first opened:

- **Reset** (↺ in History's header, or **Reset** on the Toolbar or in **Edit**) resets every tool in one step, named Reset. The steps before it stay in History, and **Undo** brings the edit back, even after you open the photo again.
- **Discard History…**, in History's **⋯** or **Edit**, clears the whole history. It asks first. **Undo** brings the history back until you close the photo. To discard without the question, tick **Don't ask again**, or turn off **Ask before discarding a photo's history** in Settings › General › Confirmations.

## The list \{#list}

### A step \{#step}

Each line is one step, numbered from 1 at the bottom. It shows:

- **The tool's name.** A change to several tools, such as a style, makes a step for each tool, shown together as [one line](#groups). Reset is one step for the whole edit, named Reset.
- **What changed,** in smaller text: the control and which way it went, such as "Shadows ↑", or just the arrow for the tool's main control, as Exposure's "↑". A step that changed several controls says how many, such as "3 controls". Crop shows the size of the cropped photo in pixels.
- **Auto** or **Style** at the end, if a tool's Auto or a style made the step. Your own steps have no tag.

The step you are at is highlighted, with a larger dot. Steps after it, which you have undone or gone back past, are grey, with hollow dots on a dashed line.

Hover over a step to see what it changed: each control's value before and after, then who made it and when, such as "You · 21/10/2026, 17:52". A step that turned the tool on or off has an **Applied** row, Off → On or On → Off.

### Days \{#days}

A heading sits over each day's steps: **Today**, **Yesterday** with its date, then the date. Steps whose time isn't known sit under **No date**.

### Several tools in one change \{#groups}

A style, **Apply edit** and a few other changes edit several tools at once. History shows them as one line, which **Undo** takes back as one:

- its name, such as the style's ("Style Warm film"), or how many tools it changed ("3 tools"),
- the range of its step numbers, such as "3–5",
- the tools' names, in smaller text,
- a square on the line in place of a dot.

Click the chevron at its start to open it and see a line for each tool. Click the line itself to go to the last of its steps.

### Defaults and Original \{#defaults}

At the bottom, **Defaults** holds the steps every new photo starts with, one for each tool every photo runs, such as Demosaic and Exposure. It opens as a group does. You can go to one of these steps like any other.

**Original**, numbered 0, is the photo with none of the steps, the defaults' included. Click it to go back before them.

### Turn a tool off from its step \{#on-off}

Hover over a step, and the tool's on/off switch shows at its end. Click it to turn the tool on or off, as the switch in the tool's header does. That change is a step of its own. While a tool is off, its name is struck through on its steps. Tools that are always on, such as Demosaic, have no switch here.

## What makes a step \{#what-makes-a-step}

Every change you finish makes a step: a slider let go, a value typed, a preset chosen, a tool reset. Quick changes to the same control join into one step, so nudging a slider ten times with the arrow keys or the wheel makes one step. A change joins the step before it when it changes the same control, comes within 10 seconds of that step's first change, and comes within 2 seconds of the photo showing the last one.

Turning a tool off and straight back on, to compare, leaves no step at all.

## Clicks and the step's menu \{#clicks}

- **Click** a step to go to it.
- **Shift-click** a step to open its tool in the Tools panel.
- **Right-click** a step (Control-click on a Mac) for its menu:
  - **Go to Step**, as a click does.
  - **Show Tool**, as Shift-click does.
  - **Compress up to Here**: goes to the step, then keeps each tool's last step up to it and removes the rest.
  - **Truncate after Here**: goes to the step, then removes the steps after it.

A group's line and Original have no menu.

On a photo open for viewing only, clicking a step does nothing, as the photo takes no changes; Shift-click still opens the tool.

## The header and ⋯ \{#header}

History's header holds ↺, **Reset edit**, which resets the whole edit as one step, and **⋯**. Besides Reset and the items every tool's ⋯ has, History's ⋯ holds:

- **Compress History**: for each tool, keeps its last step up to the one you are at, and removes the rest.
- **Truncate History**: removes the steps after the one you are at.
- **Create a Style…**: saves this photo's edit, or some of its tools, as a style for other photos.
- **Discard History…**: clears the history and puts the photo back as it first opened, asking first.

An item is greyed out while there is nothing for it to do. The header stays at the top of the tab as a long history scrolls under it.

## Keys \{#keys}

| Action | Windows and Linux | Mac |
| --- | --- | --- |
| Undo | Ctrl+Z | Cmd+Z |
| Redo | Ctrl+Shift+Z or Ctrl+Y | Shift+Cmd+Z |

With a line of the list focused:

| Key | What it does |
| --- | --- |
| ↑, ↓ | Move to the line above or below |
| → | Open a group, or go into one that is open |
| ← | Close a group, or go from a line inside it to the group |
| Home, End | Go to the newest line, or to Original |
| Enter | Go to the step, as a click does |
| Shift+Enter | Open the step's tool, as Shift-click does |
| Shift+F10 or the Menu key | Open the step's menu |

Reset and Discard History… have no key, as each throws away the whole edit at once.

## See also \{#see-also}

- [Toolbar](../../../toolbar/): Reset, Undo and Redo on the Toolbar.
- [Tools panel](../../../tools-panel/): the History tab among the others.
