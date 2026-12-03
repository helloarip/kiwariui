(function(){
const { useState, useEffect, useRef, useMemo, Fragment } = React;
const h = React.createElement;
const DS = window.SimpleDS;
const D = window.DOCS;
const PAGES = D.pages;
const COMPONENTS = PAGES.filter((p) => p.kind !== "doc");
const Svg = ({ n }) => /* @__PURE__ */ h("svg", { viewBox: "0 0 256 256", "aria-hidden": "true", dangerouslySetInnerHTML: { __html: window.SHELL_ICONS[n] || "" } });
function initialTheme() {
  const a = document.documentElement.getAttribute("data-theme");
  if (a === "dark" || a === "light") return a;
  try {
    const s = localStorage.getItem("sds-theme");
    if (s) return s;
  } catch (e) {
  }
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function CopyBtn({ text, label = "Copy", className = "copy" }) {
  const [done, setDone] = useState(false);
  const go = async () => {
    try {
      await navigator.clipboard.writeText(typeof text === "function" ? text() : text);
      setDone(true);
      setTimeout(() => setDone(false), 1400);
    } catch (e) {
      DS.toast.error("Copy was blocked by the browser");
    }
  };
  return /* @__PURE__ */ h("button", { type: "button", className, onClick: go, "aria-label": done ? "Copied" : label }, /* @__PURE__ */ h(Svg, { n: done ? "check" : "copy" }), done ? "Copied" : label);
}
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const TOK = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->)|('(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`)|(<\/?)([A-Za-z][\w.]*)|\b(const|let|function|return|import|from|export|if|else|true|false|null|new|await|async|window)\b|([A-Za-z-]+)(?==[{"'])|\b(\d+(?:\.\d+)?)\b/g;
function highlight(code) {
  let out = "", last = 0, m;
  TOK.lastIndex = 0;
  while (m = TOK.exec(code)) {
    out += esc(code.slice(last, m.index));
    if (m[1]) out += `<span class="t-c">${esc(m[1])}</span>`;
    else if (m[2]) out += `<span class="t-s">${esc(m[2])}</span>`;
    else if (m[4]) out += esc(m[3]) + `<span class="t-t">${esc(m[4])}</span>`;
    else if (m[5]) out += `<span class="t-k">${m[5]}</span>`;
    else if (m[6]) out += `<span class="t-a">${m[6]}</span>`;
    else if (m[7]) out += `<span class="t-n">${m[7]}</span>`;
    last = TOK.lastIndex;
  }
  out += esc(code.slice(last));
  return out.split("\n").map((l) => `<span class="l">${l || " "}</span>`).join("");
}
function Code({ code, solo, copy = true }) {
  return /* @__PURE__ */ h("div", { className: "code" + (solo ? " solo" : "") }, copy && /* @__PURE__ */ h("span", { className: "cp" }, /* @__PURE__ */ h(CopyBtn, { text: code })), /* @__PURE__ */ h("pre", null, /* @__PURE__ */ h("code", { dangerouslySetInnerHTML: { __html: highlight(code) } })));
}
class Boundary extends React.Component {
  constructor(p) {
    super(p);
    this.state = { err: null };
  }
  static getDerivedStateFromError(err) {
    return { err };
  }
  render() {
    return this.state.err ? /* @__PURE__ */ h("p", { className: "dx-muted" }, "This preview failed to render: ", String(this.state.err.message)) : this.props.children;
  }
}
const fullCode = (name, code) => `const { ${usedNames(code, name)} } = window.SimpleDS;

${code.trim().startsWith("function") ? code : `export default function Example() {
  return (
${code.split("\n").map((l) => "    " + l).join("\n")}
  );
}`}`;
function usedNames(code, name) {
  const all = ["Input", "Textarea", "Dropdown", "Chip", "Tabs", "Checkbox", "RadioGroup", "Radio", "Switch", "Banner", "Toaster", "Toast", "toast", "Tooltip", "Skeleton", "Spinner", "Button", "IconButton", "Icons"];
  const set = all.filter((n) => new RegExp("(<|\\b)" + n + "\\b").test(code));
  if (name === "Toast" && !set.includes("Toaster")) set.unshift("Toaster");
  return [...new Set(set)].join(", ");
}
function Specimen({ ex, name, label, big }) {
  const [tab, setTab] = useState("preview");
  const [k, setK] = useState(0);
  const C = ex.C;
  const code = fullCode(name, ex.code);
  return /* @__PURE__ */ h("div", { className: "spec" }, /* @__PURE__ */ h("div", { className: "spec-bar" }, /* @__PURE__ */ h(
    DS.Tabs,
    {
      size: "sm",
      label: (label || name) + " example",
      value: tab,
      onChange: setTab,
      items: [{ value: "preview", label: "Preview" }, { value: "code", label: "Code" }]
    }
  ), /* @__PURE__ */ h("div", { style: { display: "flex", gap: 4, alignItems: "center" } }, /* @__PURE__ */ h(DS.Tooltip, { content: "Reset example" }, /* @__PURE__ */ h(DS.IconButton, { size: "sm", variant: "ghost", label: "Reset example", icon: /* @__PURE__ */ h(DS.Icons.ArrowCounterClockwise, null), onClick: () => setK(k + 1) })), /* @__PURE__ */ h(CopyBtn, { text: code, label: "Copy code" }))), tab === "preview" ? /* @__PURE__ */ h("div", { className: "stage" + (big ? " big" : "") }, /* @__PURE__ */ h("div", { className: "in" }, /* @__PURE__ */ h(Boundary, { key: k }, /* @__PURE__ */ h(C, null)))) : /* @__PURE__ */ h(Code, { code, copy: false }));
}
function PropsTable({ iface }) {
  const def = D.ifaces[iface];
  if (!def) return null;
  return /* @__PURE__ */ h("div", { className: "api" }, /* @__PURE__ */ h("h3", { id: "api-" + iface.toLowerCase() }, /* @__PURE__ */ h("code", null, iface), def.ext ? /* @__PURE__ */ h("span", { className: "dx-muted", style: { fontWeight: 400 } }, " \xB7 also takes ", def.ext) : null), /* @__PURE__ */ h("div", { className: "tbl" }, /* @__PURE__ */ h("table", { className: "stack" }, /* @__PURE__ */ h("thead", null, /* @__PURE__ */ h("tr", null, /* @__PURE__ */ h("th", null, "Prop"), /* @__PURE__ */ h("th", null, "Type"), /* @__PURE__ */ h("th", null, "Default"), /* @__PURE__ */ h("th", null, "Description"))), /* @__PURE__ */ h("tbody", null, def.props.map((p) => /* @__PURE__ */ h("tr", { key: p.name }, /* @__PURE__ */ h("td", { className: "p", "data-l": "Prop" }, /* @__PURE__ */ h("code", null, p.name), !p.optional && /* @__PURE__ */ h("sup", { title: "Required" }, "*")), /* @__PURE__ */ h("td", { className: "ty", "data-l": "Type" }, /* @__PURE__ */ h("code", null, p.type)), /* @__PURE__ */ h("td", { className: "df", "data-l": "Default" }, p.def ? /* @__PURE__ */ h("code", null, p.def) : null), /* @__PURE__ */ h("td", { className: "ds", "data-l": "Description" }, p.doc || null)))))));
}
function pageMarkdown(p) {
  let md = `# ${p.name}

${p.desc}

`;
  if (p.hero) md += "## Usage\n\n```jsx\n" + fullCode(p.name, p.hero.code) + "\n```\n\n";
  if (p.when) md += "## When to use\n\n" + p.when.map((w) => "- " + w).join("\n") + "\n\n## When not to use\n\n" + p.whenNot.map((w) => "- " + w).join("\n") + "\n\n";
  for (const e of p.examples || []) md += `### ${e.title}

${e.desc}

\`\`\`jsx
${e.code}
\`\`\`

`;
  for (const i of p.props || []) {
    const d = D.ifaces[i];
    if (!d) continue;
    md += `## ${i}

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
` + d.props.map((x) => `| ${x.name}${x.optional ? "" : "*"} | \`${x.type.replace(/\|/g, "\\|")}\` | ${x.def || "\u2014"} | ${x.doc || ""} |`).join("\n") + "\n\n";
  }
  if (p.keyboard && p.keyboard.length) md += "## Keyboard\n\n" + p.keyboard.map(([k, a]) => `- **${k}**: ${a}`).join("\n") + "\n\n";
  if (p.a11y) md += "## Accessibility\n\n" + p.a11y.map((a) => "- " + a).join("\n") + "\n";
  return md;
}
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
function sectionsFor(p) {
  const s = [["usage", "Usage"], ["guidance", "When to use"]];
  if (p.examples.length) s.push(["examples", "Examples"], ...p.examples.map((e) => ["ex-" + slugify(e.title), e.title, true]));
  s.push(["api", "API reference"]);
  if (p.keyboard && p.keyboard.length) s.push(["keyboard", "Keyboard"]);
  s.push(["accessibility", "Accessibility"]);
  if (p.motion) s.push(["motion", "Motion"]);
  if (p.related) s.push(["related", "Related"]);
  return s;
}
function ComponentPage({ p }) {
  return /* @__PURE__ */ h(Fragment, null, /* @__PURE__ */ h(Specimen, { ex: p.hero, name: p.name, big: true }), /* @__PURE__ */ h("h2", { id: "usage" }, "Usage"), /* @__PURE__ */ h("p", { className: "sub" }, "Load the bundle once (see ", /* @__PURE__ */ h("a", { href: "#installation" }, "Installation"), "), then read ", p.name, " from ", /* @__PURE__ */ h("code", null, "window.SimpleDS"), "."), /* @__PURE__ */ h(Code, { code: fullCode(p.name, p.hero.code), solo: true }), p.slug === "toast" && /* @__PURE__ */ h(Fragment, null, /* @__PURE__ */ h("p", { className: "sub" }, "Mount ", /* @__PURE__ */ h("code", null, "<Toaster />"), " once near the root. The ", /* @__PURE__ */ h("code", null, "toast"), " function:"), /* @__PURE__ */ h(Code, { code: p.api, solo: true })), /* @__PURE__ */ h("h2", { id: "guidance" }, "When to use"), /* @__PURE__ */ h("div", { className: "dodont" }, /* @__PURE__ */ h("div", { className: "dd" }, /* @__PURE__ */ h("b", null, "Use it for"), /* @__PURE__ */ h("ul", null, p.when.map((w) => /* @__PURE__ */ h("li", { key: w }, w)))), /* @__PURE__ */ h("div", { className: "dd no" }, /* @__PURE__ */ h("b", null, "Not for"), /* @__PURE__ */ h("ul", null, p.whenNot.map((w) => /* @__PURE__ */ h("li", { key: w }, w))))), p.examples.length > 0 && /* @__PURE__ */ h("h2", { id: "examples" }, "Examples"), p.examples.map((e) => /* @__PURE__ */ h(Fragment, { key: e.title }, /* @__PURE__ */ h("h3", { id: "ex-" + slugify(e.title) }, e.title), e.desc && /* @__PURE__ */ h("p", { className: "sub" }, e.desc), /* @__PURE__ */ h(Specimen, { ex: e, name: p.name, label: e.title }))), /* @__PURE__ */ h("h2", { id: "api" }, "API reference"), /* @__PURE__ */ h("p", { className: "sub" }, "Types come straight from ", /* @__PURE__ */ h("code", null, "index.d.ts"), ". ", /* @__PURE__ */ h("span", { style: { color: "var(--color-text-negative)" } }, "*"), " marks a required prop."), p.props.map((i) => /* @__PURE__ */ h(PropsTable, { key: i, iface: i })), p.keyboard && p.keyboard.length > 0 && /* @__PURE__ */ h(Fragment, null, /* @__PURE__ */ h("h2", { id: "keyboard" }, "Keyboard"), /* @__PURE__ */ h("div", { className: "tbl" }, /* @__PURE__ */ h("table", null, /* @__PURE__ */ h("thead", null, /* @__PURE__ */ h("tr", null, /* @__PURE__ */ h("th", null, "Key"), /* @__PURE__ */ h("th", null, "Action"))), /* @__PURE__ */ h("tbody", null, p.keyboard.map(([k, a]) => /* @__PURE__ */ h("tr", { key: k }, /* @__PURE__ */ h("td", { className: "k" }, k.split(" / ").map((x, i) => /* @__PURE__ */ h(Fragment, { key: x }, i > 0 && " ", /* @__PURE__ */ h("kbd", { className: "kbd" }, x)))), /* @__PURE__ */ h("td", null, a))))))), /* @__PURE__ */ h("h2", { id: "accessibility" }, "Accessibility"), /* @__PURE__ */ h("ul", null, p.a11y.map((a) => /* @__PURE__ */ h("li", { key: a }, a))), p.motion && /* @__PURE__ */ h(Fragment, null, /* @__PURE__ */ h("h2", { id: "motion" }, "Motion"), /* @__PURE__ */ h("p", { className: "sub" }, p.motion)), p.related && /* @__PURE__ */ h(Fragment, null, /* @__PURE__ */ h("h2", { id: "related" }, "Related"), /* @__PURE__ */ h("div", { className: "dx-row" }, p.related.map((r) => {
    const q = PAGES.find((x) => x.slug === r);
    return /* @__PURE__ */ h(DS.Chip, { key: r, href: "#" + r }, q.name);
  }))));
}
function IntroPage() {
  const C = PAGES.find((p) => p.slug === "switch").hero.C;
  return /* @__PURE__ */ h(Fragment, null, /* @__PURE__ */ h("div", { className: "hero" }, /* @__PURE__ */ h("div", null, /* @__PURE__ */ h("p", { className: "sub", style: { fontSize: 16 } }, "Every preview on these pages is the shipped component, not a picture of it. Switch the theme in the top bar to see each one in dark, open ", /* @__PURE__ */ h("b", null, "Code"), " to copy the exact source, and read the props straight from the type definitions."), /* @__PURE__ */ h("div", { className: "facts" }, /* @__PURE__ */ h("div", null, /* @__PURE__ */ h("b", null, COMPONENTS.length), "base components"), /* @__PURE__ */ h("div", null, /* @__PURE__ */ h("b", null, "2"), "themes"), /* @__PURE__ */ h("div", null, /* @__PURE__ */ h("b", null, "1"), "dependency, React 18"))), /* @__PURE__ */ h("div", { className: "stage" }, /* @__PURE__ */ h("div", { className: "in", style: { display: "grid", gap: 16 } }, /* @__PURE__ */ h(DS.Input, { placeholder: "Search runs", icon: /* @__PURE__ */ h(DS.Icons.MagnifyingGlass, null), size: "sm" }), /* @__PURE__ */ h("div", { className: "dx-row" }, /* @__PURE__ */ h(DS.Chip, { size: "sm", selected: true, onClick: () => {
  } }, "Running"), /* @__PURE__ */ h(DS.Chip, { size: "sm", onClick: () => {
  } }, "Paused"), /* @__PURE__ */ h(DS.Chip, { size: "sm", onClick: () => {
  } }, "Done")), /* @__PURE__ */ h(C, null), /* @__PURE__ */ h(DS.Toast, { message: "Run finished", description: "3 replies drafted, 1 waiting for you.", state: "success", reveal: false })))), /* @__PURE__ */ h("h2", { id: "components" }, "Components"), /* @__PURE__ */ h("p", { className: "sub" }, "From Input to Spinner, grouped the way they are in Figma."), D.groups.filter((g) => g !== "Getting started").map((g) => /* @__PURE__ */ h(Fragment, { key: g }, /* @__PURE__ */ h("h3", { id: "g-" + slugify(g) }, g), /* @__PURE__ */ h("div", { className: "cards" }, COMPONENTS.filter((c) => c.group === g).map((c) => /* @__PURE__ */ h("a", { className: "card", key: c.slug, href: "#" + c.slug }, /* @__PURE__ */ h("div", { className: "thumb", "aria-hidden": "true", inert: "" }, /* @__PURE__ */ h("div", null, /* @__PURE__ */ h(Boundary, null, /* @__PURE__ */ h(c.hero.C, null)))), /* @__PURE__ */ h("div", { className: "meta" }, /* @__PURE__ */ h("b", null, c.name), /* @__PURE__ */ h("span", null, c.desc))))))));
}
const INSTALL_HTML = `<!-- 1. Tokens and fonts -->
<link rel="stylesheet" href="tokens.css">

<!-- 2. Component styles -->
<link rel="stylesheet" href="bundle.css">

<!-- 3. React 18, then the bundle -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"><\/script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"><\/script>
<script src="bundle.js"><\/script>`;
const INSTALL_USE = `const { Input, Button, Toaster, toast } = window.SimpleDS;

function App() {
  return (
    <>
      <Toaster />
      <Input label="Work email" placeholder="nadia@company.com" />
      <Button onClick={() => toast.success('Invite sent')}>Send invite</Button>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);`;
const INSTALL_THEME = `<!-- Light is the default. Dark follows the OS unless you pin it: -->
<html data-theme="dark">

/* Tokens are plain CSS variables, so your own styles can use them too */
.panel {
  background: var(--color-bg-default);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-2xl);
  padding: var(--spacing-6);
  transition: box-shadow var(--duration-fast) var(--ease-standard);
}`;
function InstallPage() {
  return /* @__PURE__ */ h("ol", { className: "steps" }, /* @__PURE__ */ h("li", null, /* @__PURE__ */ h("h3", { id: "load" }, "Load the files"), /* @__PURE__ */ h("p", { className: "sub" }, "Four files: tokens, the stylesheet, React, and the bundle. Geist and Geist Mono load from Google Fonts through the stylesheet."), /* @__PURE__ */ h(Code, { code: INSTALL_HTML, solo: true })), /* @__PURE__ */ h("li", null, /* @__PURE__ */ h("h3", { id: "use" }, "Use a component"), /* @__PURE__ */ h("p", { className: "sub" }, "Everything lives on ", /* @__PURE__ */ h("code", null, "window.SimpleDS"), ", including ", /* @__PURE__ */ h("code", null, "Icons"), " (Phosphor, bold) and the ", /* @__PURE__ */ h("code", null, "toast"), " function. TypeScript users get ", /* @__PURE__ */ h("code", null, "index.d.ts"), "."), /* @__PURE__ */ h(Code, { code: INSTALL_USE, solo: true })), /* @__PURE__ */ h("li", null, /* @__PURE__ */ h("h3", { id: "theme" }, "Theme it"), /* @__PURE__ */ h("p", { className: "sub" }, "Semantic colour tokens switch between light and dark with ", /* @__PURE__ */ h("code", null, "data-theme"), ". Spacing, radius and motion tokens are the same in both."), /* @__PURE__ */ h(Code, { code: INSTALL_THEME, solo: true })));
}
const docSections = { introduction: [["components", "Components"], ...["Forms", "Navigation", "Feedback"].map((g) => ["g-" + slugify(g), g, true])], installation: [["load", "Load the files"], ["use", "Use a component"], ["theme", "Theme it"]] };
function Palette({ onClose }) {
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const ref = useRef();
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return PAGES.filter((p) => !t || p.name.toLowerCase().includes(t) || p.desc.toLowerCase().includes(t) || p.group.toLowerCase().includes(t)).sort((a, b) => (t && b.name.toLowerCase().startsWith(t)) - (t && a.name.toLowerCase().startsWith(t)));
  }, [q]);
  useEffect(() => {
    ref.current && ref.current.focus();
  }, []);
  useEffect(() => setI(0), [q]);
  const go = (p) => {
    location.hash = p.slug;
    onClose();
  };
  const key = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setI(Math.min(i + 1, list.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setI(Math.max(i - 1, 0));
    } else if (e.key === "Enter" && list[i]) go(list[i]);
    else if (e.key === "Escape") onClose();
  };
  useEffect(() => {
    const el = document.getElementById("pal-o-" + i);
    el && el.scrollIntoView({ block: "nearest" });
  }, [i]);
  let lastGroup = "";
  return /* @__PURE__ */ h("div", { className: "pal-bg", onMouseDown: (e) => e.target === e.currentTarget && onClose() }, /* @__PURE__ */ h("div", { className: "pal", role: "dialog", "aria-modal": "true", "aria-label": "Search the docs" }, /* @__PURE__ */ h("div", { className: "pal-in" }, /* @__PURE__ */ h(Svg, { n: "magnifying-glass" }), /* @__PURE__ */ h("input", { ref, value: q, onChange: (e) => setQ(e.target.value), onKeyDown: key, placeholder: "Search components", role: "combobox", "aria-expanded": "true", "aria-controls": "pal-list", "aria-activedescendant": "pal-o-" + i }), /* @__PURE__ */ h("span", { className: "kbd" }, "Esc")), list.length === 0 ? /* @__PURE__ */ h("div", { className: "empty" }, "Nothing matches \u201C", q, "\u201D.") : /* @__PURE__ */ h("ul", { id: "pal-list", role: "listbox" }, list.map((p, n) => {
    const head = p.group !== lastGroup && !q;
    lastGroup = p.group;
    return /* @__PURE__ */ h(Fragment, { key: p.slug }, head && /* @__PURE__ */ h("li", { className: "g", role: "presentation" }, p.group), /* @__PURE__ */ h("li", { id: "pal-o-" + n, className: "o", role: "option", "aria-selected": n === i, onMouseMove: () => setI(n), onClick: () => go(p) }, /* @__PURE__ */ h("b", { style: { fontWeight: 500 } }, p.name), /* @__PURE__ */ h("span", null, p.desc)));
  }))));
}
function useHash() {
  const read = () => {
    const s = location.hash.slice(1);
    return PAGES.find((p) => p.slug === s) ? s : "introduction";
  };
  const [h2, setH] = useState(read);
  useEffect(() => {
    const f = () => setH(read());
    addEventListener("hashchange", f);
    return () => removeEventListener("hashchange", f);
  }, []);
  return h2;
}
function Toc({ items, slug }) {
  const [on, setOn] = useState(items[0] && items[0][0]);
  useEffect(() => {
    const els = items.map(([id]) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) {
        setOn(e.target.id);
        break;
      }
    }, { rootMargin: "-80px 0px -70% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [slug]);
  const jump = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    el && el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    setOn(id);
  };
  return /* @__PURE__ */ h("nav", { className: "toc", "aria-label": "On this page" }, /* @__PURE__ */ h("b", null, "On this page"), items.map(([id, label, sub]) => /* @__PURE__ */ h("a", { key: id, href: "#" + slug, onClick: (e) => jump(e, id), className: on === id ? "on" : "", style: sub ? { paddingLeft: 24 } : null }, label)));
}
function App() {
  const slug = useHash();
  const [theme, setTheme] = useState(initialTheme);
  const [pal, setPal] = useState(false);
  const [nav, setNav] = useState(false);
  const p = PAGES.find((x) => x.slug === slug);
  const idx = PAGES.indexOf(p);
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("sds-theme", theme);
    } catch (e) {
    }
  }, [theme]);
  useEffect(() => {
    scrollTo(0, 0);
    setNav(false);
    document.title = p.name + " \xB7 Simple DS";
  }, [slug]);
  useEffect(() => {
    const k = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPal((v) => !v);
      } else if (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
        e.preventDefault();
        setPal(true);
      }
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);
  const toc = p.kind === "doc" ? docSections[p.slug] : sectionsFor(p);
  return /* @__PURE__ */ h(Fragment, null, /* @__PURE__ */ h("header", { className: "top" }, /* @__PURE__ */ h("button", { className: "ico menu", "aria-label": "Open navigation", "aria-expanded": nav, onClick: () => setNav(!nav) }, /* @__PURE__ */ h(Svg, { n: nav ? "x" : "list" })), /* @__PURE__ */ h("a", { className: "brand", href: "#introduction" }, /* @__PURE__ */ h("i", { "aria-hidden": "true" }), "Simple ", /* @__PURE__ */ h("small", null, "Design System")), /* @__PURE__ */ h("span", { className: "sp" }), /* @__PURE__ */ h("button", { className: "search", onClick: () => setPal(true), "aria-label": "Search components" }, /* @__PURE__ */ h(Svg, { n: "magnifying-glass" }), /* @__PURE__ */ h("span", null, "Search components"), /* @__PURE__ */ h("kbd", { className: "kbd" }, "\u2318K")), /* @__PURE__ */ h(DS.Tooltip, { content: theme === "dark" ? "Light theme" : "Dark theme", side: "left" }, /* @__PURE__ */ h("button", { className: "ico", "aria-label": theme === "dark" ? "Switch to light theme" : "Switch to dark theme", onClick: () => setTheme(theme === "dark" ? "light" : "dark") }, /* @__PURE__ */ h(Svg, { n: theme === "dark" ? "sun" : "moon" })))), /* @__PURE__ */ h("div", { className: "frame" }, nav && /* @__PURE__ */ h("div", { className: "scrim", onClick: () => setNav(false) }), /* @__PURE__ */ h("aside", { className: "side" + (nav ? " open" : ""), "aria-label": "Docs" }, D.groups.map((g) => /* @__PURE__ */ h(Fragment, { key: g }, /* @__PURE__ */ h("h4", null, g), PAGES.filter((x) => x.group === g).map((x) => /* @__PURE__ */ h("a", { key: x.slug, href: "#" + x.slug, "aria-current": x.slug === slug ? "page" : void 0 }, x.name))))), /* @__PURE__ */ h("div", { className: "main" }, /* @__PURE__ */ h("article", { className: "doc", key: slug }, /* @__PURE__ */ h("div", { className: "crumb" }, /* @__PURE__ */ h("a", { href: "#introduction" }, "Docs"), /* @__PURE__ */ h("span", null, "/"), /* @__PURE__ */ h("span", null, p.group)), /* @__PURE__ */ h("h1", null, p.name), /* @__PURE__ */ h("p", { className: "lede" }, p.desc), p.kind !== "doc" && /* @__PURE__ */ h("div", { className: "headacts" }, /* @__PURE__ */ h(CopyBtn, { text: () => pageMarkdown(p), label: "Copy page as Markdown" }), /* @__PURE__ */ h(DS.Chip, { size: "sm", icon: /* @__PURE__ */ h(DS.Icons.Files, null) }, p.group)), p.slug === "introduction" ? /* @__PURE__ */ h(IntroPage, null) : p.slug === "installation" ? /* @__PURE__ */ h(InstallPage, null) : /* @__PURE__ */ h(ComponentPage, { p }), /* @__PURE__ */ h("nav", { className: "pager", "aria-label": "Pages" }, idx > 0 && /* @__PURE__ */ h("a", { href: "#" + PAGES[idx - 1].slug }, /* @__PURE__ */ h("small", null, "Previous"), /* @__PURE__ */ h("b", null, PAGES[idx - 1].name)), idx < PAGES.length - 1 && /* @__PURE__ */ h("a", { className: "nx", href: "#" + PAGES[idx + 1].slug }, /* @__PURE__ */ h("small", null, "Next"), /* @__PURE__ */ h("b", null, PAGES[idx + 1].name)))), /* @__PURE__ */ h(Toc, { items: toc, slug }))), /* @__PURE__ */ h(DS.Toaster, { position: "bottom-end" }), pal && /* @__PURE__ */ h(Palette, { onClose: () => setPal(false) }));
}
ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ h(App, null));

})();
