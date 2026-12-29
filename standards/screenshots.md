# Screenshots

What a screenshot of the Guide shows, how it is taken and where it goes.

## What it shows

- **The app in its default dark theme,** whatever the Guide's theme.
- **The sample photos open** ([pages.md](pages.md#sample-photos)).
- **What the page explains,** such as a tool's section or a menu. Crop to it; never show the whole window without reason.

## How it is taken

- **By hand,** at 2x on a HiDPI display.
- **A few are rendered by the app's own frame instead.** `tools/screenshots.sh APP` runs the screenshot run of an Apertrust checkout, which draws them at 2x and puts each beside its page. Re-run it when the app's look changes. It needs a computer with a GPU to render on, `unzip` and `curl`.

## How it goes on a page

- **Beside the page that uses it.**
- **Through `src/components/Screenshot.astro`,** in an `.mdx` page. It shows the image at half its pixels, the app's own size.
- **With `alt` saying what it shows, and a caption.**
- **Numbers and notes over a screenshot are the page's,** never drawn into the image, so they translate.
- **A Ukrainian or Polish page** takes its own language's screenshots when it has them.

A screenshot shows no personal details ([security.md](security.md#secrets-and-personal-details)).
