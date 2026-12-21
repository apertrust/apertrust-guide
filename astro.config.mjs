// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import { existsSync, readdirSync } from "node:fs";
import { basename } from "node:path";
// Astro's own Markdown processor, at the version Astro pins: updating Astro updates it
// in package.json too.
import { satteri } from "@astrojs/markdown-satteri";
import headingIds from "./src/plugins/heading-ids.mjs";
import keys from "./src/plugins/keys.mjs";

// Each version of the Guide is built on a base of its own (tools/build-site.sh):
// /development/ from main, /X.Y/ from release-X.Y. A plain `npm run build` or
// `npm run dev` is the development version.
const base = process.env.GUIDE_BASE ?? "/development";

// A sidebar group for a folder of English pages, left out while the folder has no page,
// whatever else it holds: screenshots alone would give an empty group. A page is a file
// Starlight's docs loader reads, Markdown whose name does not start with `_`.
const pageFile = /^[^_].*\.(markdown|mdown|mkdn|mkd|mdwn|md|mdx)$/;
const group = (label, translations, directory) => {
  const folder = new URL(`./src/content/docs/en/${directory}`, import.meta.url);
  const pages =
    existsSync(folder) && readdirSync(folder, { recursive: true }).some((name) => pageFile.test(basename(String(name))));
  return pages ? [{ label, translations, items: [{ autogenerate: { directory } }] }] : [];
};

// The pages of the app's places, in this order, those written yet: the window as a whole
// first, then its parts. Each lives at the Help topic the app opens, `the-window` or
// `tools-panel` at the top of the pages, so the group lists them by name. Settings is a
// group of its own under them: `settings/index`, its overview, then a page for each of the
// Settings window's pages, `settings/storage`. Read once as the config loads: `npm run dev`
// shows a new one after a restart.
const place = (path) =>
  [".md", ".mdx", "/index.md", "/index.mdx"].some((ending) =>
    existsSync(new URL(`./src/content/docs/en/${path}${ending}`, import.meta.url)),
  );
const places = ["the-window", "browser", "viewer", "toolbar", "tools-panel", "import"].filter(place);
const settings = place("settings")
  ? [
      {
        label: "Settings",
        translations: { uk: "Налаштування", pl: "Ustawienia" },
        items: [{ autogenerate: { directory: "settings" } }],
      },
    ]
  : [];

export default defineConfig({
  site: "https://guide.apertrust.org",
  base,
  trailingSlash: "always",
  // A heading's fixed id, `## Exposure {#exposure}` (src/plugins/heading-ids.mjs), and keys
  // as keycaps, `<kbd>Mod+Shift+B</kbd>` (src/plugins/keys.mjs), which needs a Markdown
  // page's HTML read as elements.
  markdown: { processor: satteri({ hastPlugins: [headingIds, keys], features: { rawHtml: true } }) },
  integrations: [
    starlight({
      title: {
        "en-GB": "Apertrust Guide",
        uk: "Посібник Apertrust",
        pl: "Przewodnik Apertrust",
      },
      favicon: "/favicon.svg",
      // A Mac reader sees a Mac's keys (src/plugins/keys.mjs), marked before the page is
      // drawn so the keys never change under the reader's eyes. Chrome and Edge name the
      // platform "macOS", Safari and Firefox "MacIntel", so case is ignored.
      head: [
        {
          tag: "script",
          content:
            "if (/mac|iphone|ipad/i.test(navigator.userAgentData?.platform ?? navigator.platform ?? '')) document.documentElement.dataset.keys = 'mac';",
        },
      ],
      // The website's look (src/styles/theme.css), its fonts served from the Guide itself.
      customCss: [
        "@fontsource-variable/fraunces/full.css",
        "@fontsource-variable/fraunces/full-italic.css",
        "@fontsource-variable/roboto-serif/opsz.css",
        "@fontsource-variable/roboto-serif/opsz-italic.css",
        "@fontsource/dm-mono/400.css",
        "@fontsource/dm-mono/500.css",
        "@fontsource/ibm-plex-mono/400.css",
        "@fontsource/caveat/700.css",
        // The website's colours and measures, which its header and footer draw in.
        "apertrust-org/src/styles/tokens.css",
        "./src/styles/theme.css",
      ],
      // The website's header above the Guide's own row (src/components/Header.astro), its
      // footer under the page (src/components/PageFrame.astro), and the website's theme,
      // switched by the header's button and shared with the website (ThemeProvider.astro),
      // in place of Starlight's theme select.
      components: {
        Header: "./src/components/Header.astro",
        PageFrame: "./src/components/PageFrame.astro",
        ThemeProvider: "./src/components/ThemeProvider.astro",
        ThemeSelect: "./src/components/ThemeSelect.astro",
      },
      // Every language in a folder of its own, English the source; a page not yet
      // translated shows the English page with Starlight's note saying so.
      defaultLocale: "en",
      locales: {
        en: { label: "English", lang: "en-GB" },
        uk: { label: "Українська", lang: "uk" },
        pl: { label: "Polski", lang: "pl" },
      },
      // Diátaxis's four kinds, how-to's first after the walk through.
      sidebar: [
        {
          label: "Getting started",
          translations: { uk: "Початок роботи", pl: "Pierwsze kroki" },
          items: [{ autogenerate: { directory: "getting-started" } }],
        },
        {
          label: "How-to's",
          translations: { uk: "Як зробити", pl: "Jak to zrobić" },
          items: [{ autogenerate: { directory: "how-to" } }],
        },
        {
          label: "The app",
          translations: { uk: "Застосунок", pl: "Aplikacja" },
          items: [...places, ...settings],
        },
        {
          label: "Tools",
          translations: { uk: "Інструменти", pl: "Narzędzia" },
          // The tools' page, `tools/index`, then a tool's page by its kind: processing tools
          // edit the photo, utility tools edit nothing of their own (Collections, History,
          // Scopes, Export and the rest).
          items: [
            "tools",
            ...group("Processing tools", { uk: "Інструменти обробки", pl: "Narzędzia przetwarzania" }, "tools/processing"),
            ...group("Utility tools", { uk: "Допоміжні інструменти", pl: "Narzędzia pomocnicze" }, "tools/utility"),
          ],
        },
        // Every program Apertrust installs, the app first: how each is started and its options.
        ...group("Programs", { uk: "Програми", pl: "Programy" }, "programs"),
        ...group("Concepts", { uk: "Поняття", pl: "Pojęcia" }, "concepts"),
      ],
    }),
  ],
});
