// Checks the headings' ids (docs/structure.md, Heading ids), after `npm run build`:
//   npm run heading-ids
// In the pages' Markdown, it fails on a malformed fixed id, `{#Hidden}`, and on a translated
// page, in uk/ or pl/, that lacks a fixed id its English page has, so a link to
// `tools-panel#hidden-tools` lands in every language. It reads the `{#…}` of ATX headings
// outside fenced code; a Setext heading, one in a list or a quote, or one written in HTML
// is not read. In the built pages, in dist/, it fails on two headings of a page with one
// id, fixed or made from their words, which the Markdown processor never steps round.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { idMark, validId } from "../src/plugins/heading-ids.mjs";
import { bodyOf, docs, pages, pathOf } from "./pages.mjs";

let failed = false;
const fail = (message) => {
  console.error(message);
  failed = true;
};

// A page's fixed ids, in order, from its ATX headings outside fenced code: a fence closes
// on a marker of its own character at least as long, with nothing after it.
function fixedIdsOf(path) {
  const ids = [];
  let fence = null;
  for (const line of bodyOf(path).split("\n")) {
    const marker = line.match(/^\s{0,3}(`{3,}|~{3,})(.*)$/);
    if (fence === null && marker) {
      fence = marker[1];
      continue;
    }
    if (fence !== null) {
      if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2].trim()) fence = null;
      continue;
    }
    const atx = line.match(/^\s{0,3}#{1,6}\s+(.*?)(?:\s+#+)?\s*$/);
    const mark = atx?.[1].match(idMark);
    if (mark) ids.push(mark[1]);
  }
  return ids;
}

const languages = readdirSync(docs).filter((name) => statSync(join(docs, name)).isDirectory());
const fixed = new Map(); // language → page path → { file, ids }
for (const language of languages) {
  const byPath = new Map();
  for (const file of pages(join(docs, language))) {
    const ids = fixedIdsOf(file);
    for (const id of ids.filter((id) => !validId.test(id))) {
      fail(`${file}: the heading id "${id}" is not lower-case letters and digits, joined by single -, _ or .`);
    }
    byPath.set(pathOf(language, file), { file, ids });
  }
  fixed.set(language, byPath);
}
for (const [language, byPath] of fixed) {
  if (language === "en") continue;
  for (const [path, { file, ids }] of byPath) {
    const source = fixed.get("en")?.get(path);
    for (const id of (source?.ids ?? []).filter((id) => !ids.includes(id))) {
      fail(`${file} lacks the heading id "${id}", which ${source.file} has`);
    }
  }
}

// Every built page's headings' ids, two of one page the same failing.
function html(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return html(path);
    return name.endsWith(".html") ? [path] : [];
  });
}
if (!existsSync("dist")) {
  fail("dist/ is missing: run npm run build first");
} else {
  for (const file of html("dist")) {
    const ids = [...readFileSync(file, "utf8").matchAll(/<h[1-6]\b[^>]*\sid="([^"]*)"/g)].map((found) => found[1]);
    for (const id of new Set(ids.filter((id, i) => ids.indexOf(id) !== i))) {
      fail(`${file}: two headings have the id "${id}"`);
    }
  }
}
if (failed) process.exit(1);
console.log("every heading id is kept and none is used twice");
