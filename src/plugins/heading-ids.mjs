// A heading's fixed id (docs/structure.md, Heading ids): `## Exposure {#exposure}` is the
// heading "Exposure" with the id `exposure`, the same in every translation, where Astro's
// Markdown processor, Sätteri, would otherwise make the id from the heading's words. It
// keeps an id a heading already has, so this plugin, which runs before its own, sets it.
// The `{#…}` comes last in the heading, after a space; in an `.mdx` page, which reads
// `{…}` as an expression, it is written `\{#exposure}`. An id is lower-case letters and
// digits, joined by single `-`, `_` or `.` (`--` and `...` would reach here as dashes and
// an ellipsis); any other `{#…}` at a heading's end fails the build.
export const idMark = /\s+\\?\{#([^{}]*)\}\s*$/;
export const validId = /^[a-z0-9]+(?:[._-][a-z0-9]+)*$/;

export default {
  name: "fixed-heading-ids",
  element: {
    filter: ["h1", "h2", "h3", "h4", "h5", "h6"],
    visit(heading, ctx) {
      const last = heading.children.at(-1);
      if (last?.type !== "text") return;
      const found = last.value.match(idMark);
      if (!found) return;
      if (!validId.test(found[1])) {
        throw new Error(`the heading id "${found[1]}" is not lower-case letters and digits, joined by single -, _ or .`);
      }
      ctx.replaceNode(last, { type: "text", value: last.value.slice(0, found.index) });
      ctx.setProperty(heading, "id", found[1]);
    },
  },
};
