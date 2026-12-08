// Keys as keycaps (docs/structure.md, Keys): `<kbd>Mod+Shift+B</kbd>` in a page becomes a
// keycap for each key, Ctrl + Shift + B on Windows and Linux and ⇧⌘B on a Mac, so a page
// writes a shortcut once. `Mod` is Ctrl, or ⌘ on a Mac; `Ctrl` is the Control key on
// every computer; `Fine`, the finer step's modifier, is Ctrl, or ⌥ on a Mac. Each key is
// named by one of the names below, so every page spells it the same way; any other name
// fails the build. A gesture keeps its words outside: `<kbd>Shift</kbd>-click`. Both
// computers' keys are in the page, and the theme shows the reader's (theme.css,
// `.guide-keys`), Windows' and Linux's until the script in the head (astro.config.mjs)
// marks a Mac.

// A modifier: its name on Windows and Linux, its symbol and name on a Mac, and its place
// in a combination, in the order each system writes them.
const modifiers = {
  Mod: { pc: "Ctrl", mac: "⌘", macName: "Command", pcOrder: 0, macOrder: 3 },
  Ctrl: { pc: "Ctrl", mac: "⌃", macName: "Control", pcOrder: 0, macOrder: 0 },
  Alt: { pc: "Alt", mac: "⌥", macName: "Option", pcOrder: 1, macOrder: 1 },
  Shift: { pc: "Shift", mac: "⇧", macName: "Shift", pcOrder: 2, macOrder: 2 },
  // The finer step's modifier: Ctrl, or Option on a Mac, where Ctrl with the wheel zooms
  // the screen.
  Fine: { pc: "Ctrl", mac: "⌥", macName: "Option", pcOrder: 0, macOrder: 1 },
};

// Every other key: its name on Windows and Linux, and on a Mac where that differs.
const named = {
  Esc: {},
  Fn: {},
  Tab: {},
  Space: {},
  Return: { pc: "Enter", mac: "Return" },
  Backspace: { pc: "Backspace", mac: "Delete" },
  Delete: { pc: "Delete", mac: "⌦" },
  Home: {},
  End: {},
  PageUp: { pc: "Page Up", mac: "Page Up" },
  PageDown: { pc: "Page Down", mac: "Page Down" },
  Up: { pc: "↑", mac: "↑" },
  Down: { pc: "↓", mac: "↓" },
  Left: { pc: "←", mac: "←" },
  Right: { pc: "→", mac: "→" },
  Plus: { pc: "+", mac: "+" },
  Minus: { pc: "−", mac: "−" },
};

const single = /^([A-Z0-9]|F([1-9]|1[0-2])|[,./;'[\]\\`=»«])$/;

function keyOf(name) {
  if (modifiers[name]) return { modifier: modifiers[name] };
  if (named[name]) return { pc: named[name].pc ?? name, mac: named[name].mac ?? name };
  if (single.test(name)) return { pc: name, mac: name };
  throw new Error(
    `<kbd>: "${name}" is not a key's name; use Mod, Ctrl, Alt, Shift, Fine, ${Object.keys(named).join(", ")}, a capital letter, a digit or F1 to F12`,
  );
}

const cap = (value, title) => ({
  type: "element",
  tagName: "kbd",
  properties: title ? { title } : {},
  children: [{ type: "text", value }],
});
const plus = () => ({ type: "element", tagName: "span", properties: { className: ["guide-keys-plus"] }, children: [{ type: "text", value: "+" }] });
const span = (className, children) => ({ type: "element", tagName: "span", properties: { className: [className] }, children });

// One shortcut's keys, `Mod+Shift+B`: its modifiers and its one other key, if any.
function parse(text) {
  const names = text.trim().split("+");
  if (names.some((name) => !name)) throw new Error(`<kbd>: "${text}" has an empty key; write Plus for the + key`);
  const keys = names.map(keyOf);
  const mods = keys.filter((key) => key.modifier).map((key) => key.modifier);
  const rest = keys.filter((key) => !key.modifier);
  if (rest.length > 1) throw new Error(`<kbd>: "${text}" has more than one key besides its modifiers`);
  return { text, mods, key: rest[0] };
}

const twice = (names) => new Set(names).size < names.length;

function pcCaps({ text, mods, key }) {
  if (twice(mods.map((mod) => mod.pc))) throw new Error(`<kbd>: "${text}" names one key twice on Windows and Linux`);
  const caps = [];
  for (const mod of [...mods].sort((a, b) => a.pcOrder - b.pcOrder)) caps.push(cap(mod.pc), plus());
  if (key) caps.push(cap(key.pc));
  else caps.pop();
  return caps;
}

// A modifier alone, as in Shift-click, keeps its name on a Mac; in a combination it is its
// symbol, named by its title, and the keys are not joined by +.
function macCaps({ text, mods, key }) {
  if (twice(mods.map((mod) => mod.mac))) throw new Error(`<kbd>: "${text}" names one key twice on a Mac`);
  const sorted = [...mods].sort((a, b) => a.macOrder - b.macOrder);
  return key
    ? [...sorted.map((mod) => cap(mod.mac, mod.macName)), cap(key.mac)]
    : sorted.flatMap((mod, index) => (index ? [plus(), cap(mod.macName)] : [cap(mod.macName)]));
}

// The keycaps for one shortcut, `Mod+Shift+B`, or for one whose Mac keys differ, given
// as `mac`: `<kbd mac="Ctrl+Mod+F">F11</kbd>`.
export function keycaps(text, macText) {
  const pc = pcCaps(parse(text));
  const mac = macCaps(parse(macText ?? text));
  const same = JSON.stringify(pc) === JSON.stringify(mac);
  return {
    type: "element",
    tagName: "kbd",
    properties: { className: ["guide-keys"] },
    children: same ? pc : [span("guide-keys-pc", pc), span("guide-keys-mac", mac)],
  };
}

const textOf = (node) => node.children.map((child) => (child.type === "text" ? child.value : "")).join("");

export default {
  name: "keys",
  // A `<kbd>` in a Markdown page, read as HTML (astro.config.mjs, `rawHtml`), and one in an
  // MDX page, read as JSX. A keycap this plugin made is left alone.
  element: {
    filter: ["kbd"],
    visit(node, ctx) {
      if (node.properties?.className?.includes?.("guide-keys") || node.children.some((child) => child.type !== "text")) return;
      ctx.replaceNode(node, keycaps(textOf(node), node.properties?.mac));
    },
  },
  mdxJsxTextElement: {
    filter: ["kbd"],
    visit(node, ctx) {
      const mac = node.attributes?.find((attribute) => attribute.name === "mac")?.value;
      ctx.replaceNode(node, keycaps(textOf(node), typeof mac === "string" ? mac : undefined));
    },
  },
};
