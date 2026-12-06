// The Guide's pages as Starlight finds them, for the checks in tools/.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { slug } from "github-slugger";
import { parse } from "yaml";

export const docs = "src/content/docs";

// A page as Starlight's docs loader finds one: a Markdown file whose name does not start
// with `_`.
const pageFile = /^[^_].*\.(markdown|mdown|mkdn|mkd|mdwn|md|mdx)$/;

/** Every page in `dir` and its folders. */
export function pages(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return pages(path);
    return pageFile.test(name) ? [path] : [];
  });
}

const front = /(?:^﻿?|^\s*\n)---([\s\S]*?\n)---/;

/** A page's YAML front matter, found and parsed as Astro does, with its options: after a
 * byte order mark or blank lines at most. */
export function frontOf(path) {
  const found = readFileSync(path, "utf8").match(front);
  return (found && parse(found[1], { customTags: ["timestamp"], merge: true, schema: "core" })) || {};
}

/** A page's text after its front matter. */
export function bodyOf(path) {
  const text = readFileSync(path, "utf8");
  const found = text.match(front);
  return found ? text.slice(found.index + found[0].length) : text;
}

/** A page's path under its language, as Starlight serves it: `tools/processing/exposure`,
 * and "" for the start page. Astro slugs each folder and file name with github-slugger
 * (`Raw Files.md` is `raw-files`), unless the front matter's `slug` names the path, from
 * the language's folder; null for a slug outside it, which the build would not count as
 * that language's. */
export function pathOf(language, path) {
  const named = frontOf(path).slug;
  const prefix = new RegExp(`^${language}(/|$)`);
  if (named) return prefix.test(String(named)) ? String(named).replace(new RegExp(`^${language}/?`), "") : null;
  return relative(join(docs, language), path)
    .split("\\")
    .join("/")
    .replace(/\.[^./]+$/, "")
    .split("/")
    .map((segment) => slug(segment))
    .join("/")
    .replace(/(^|\/)index$/, "");
}
