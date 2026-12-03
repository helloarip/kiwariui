const { useState, useEffect, useRef, useMemo, Fragment } = React;
const h = React.createElement;
const DS = window.SimpleDS;
const D = window.DOCS;
const PAGES = D.pages;
const COMPONENTS = PAGES.filter((p) => p.kind !== 'doc');

const Svg = ({ n }) => <svg viewBox="0 0 256 256" aria-hidden="true" dangerouslySetInnerHTML={{ __html: window.SHELL_ICONS[n] || '' }} />;

/* ── theme ─────────────────────────────────────────────── */
function initialTheme() {
  const a = document.documentElement.getAttribute('data-theme');
  if (a === 'dark' || a === 'light') return a;
  try { const s = localStorage.getItem('sds-theme'); if (s) return s; } catch (e) {}
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/* ── copy ──────────────────────────────────────────────── */
function CopyBtn({ text, label = 'Copy', className = 'copy' }) {
  const [done, setDone] = useState(false);
  const go = async () => {
    try { await navigator.clipboard.writeText(typeof text === 'function' ? text() : text); setDone(true); setTimeout(() => setDone(false), 1400); }
    catch (e) { DS.toast.error('Copy was blocked by the browser'); }
  };
  return <button type="button" className={className} onClick={go} aria-label={done ? 'Copied' : label}><Svg n={done ? 'check' : 'copy'} />{done ? 'Copied' : label}</button>;
}

/* ── syntax colouring ──────────────────────────────────── */
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const TOK = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->)|('(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`)|(<\/?)([A-Za-z][\w.]*)|\b(const|let|function|return|import|from|export|if|else|true|false|null|new|await|async|window)\b|([A-Za-z-]+)(?==[{"'])|\b(\d+(?:\.\d+)?)\b/g;
function highlight(code) {
  let out = '', last = 0, m;
  TOK.lastIndex = 0;
  while ((m = TOK.exec(code))) {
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
  return out.split('\n').map((l) => `<span class="l">${l || ' '}</span>`).join('');
}
function Code({ code, solo, copy = true }) {
  return (
    <div className={'code' + (solo ? ' solo' : '')}>
      {copy && <span className="cp"><CopyBtn text={code} /></span>}
      <pre><code dangerouslySetInnerHTML={{ __html: highlight(code) }} /></pre>
    </div>
  );
}

/* ── live example ──────────────────────────────────────── */
class Boundary extends React.Component {
  constructor(p) { super(p); this.state = { err: null }; }
  static getDerivedStateFromError(err) { return { err }; }
  render() { return this.state.err ? <p className="dx-muted">This preview failed to render: {String(this.state.err.message)}</p> : this.props.children; }
}
const fullCode = (name, code) => `const { ${usedNames(code, name)} } = window.SimpleDS;\n\n${code.trim().startsWith('function') ? code : `export default function Example() {\n  return (\n${code.split('\n').map((l) => '    ' + l).join('\n')}\n  );\n}`}`;
function usedNames(code, name) {
  const all = ['Input', 'Textarea', 'Dropdown', 'Chip', 'Tabs', 'Checkbox', 'RadioGroup', 'Radio', 'Switch', 'Banner', 'Toaster', 'Toast', 'toast', 'Tooltip', 'Skeleton', 'Spinner', 'Button', 'IconButton', 'Icons'];
  const set = all.filter((n) => new RegExp('(<|\\b)' + n + '\\b').test(code));
  if (name === 'Toast' && !set.includes('Toaster')) set.unshift('Toaster');
  return [...new Set(set)].join(', ');
}
function Specimen({ ex, name, label, big }) {
  const [tab, setTab] = useState('preview');
  const [k, setK] = useState(0);
  const C = ex.C;
  const code = fullCode(name, ex.code);
  return (
    <div className="spec">
      <div className="spec-bar">
        <DS.Tabs size="sm" label={(label || name) + ' example'} value={tab} onChange={setTab}
          items={[{ value: 'preview', label: 'Preview' }, { value: 'code', label: 'Code' }]} />
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <DS.Tooltip content="Reset example"><DS.IconButton size="sm" variant="ghost" label="Reset example" icon={<DS.Icons.ArrowCounterClockwise />} onClick={() => setK(k + 1)} /></DS.Tooltip>
          <CopyBtn text={code} label="Copy code" />
        </div>
      </div>
      {tab === 'preview'
        ? <div className={'stage' + (big ? ' big' : '')}><div className="in"><Boundary key={k}><C /></Boundary></div></div>
        : <Code code={code} copy={false} />}
    </div>
  );
}

/* ── props table ───────────────────────────────────────── */
function PropsTable({ iface }) {
  const def = D.ifaces[iface];
  if (!def) return null;
  return (
    <div className="api">
      <h3 id={'api-' + iface.toLowerCase()}><code>{iface}</code>{def.ext ? <span className="dx-muted" style={{ fontWeight: 400 }}> · also takes {def.ext}</span> : null}</h3>
      <div className="tbl"><table className="stack">
        <thead><tr><th>Prop</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
        <tbody>{def.props.map((p) => (
          <tr key={p.name}>
            <td className="p" data-l="Prop"><code>{p.name}</code>{!p.optional && <sup title="Required">*</sup>}</td>
            <td className="ty" data-l="Type"><code>{p.type}</code></td>
            <td className="df" data-l="Default">{p.def ? <code>{p.def}</code> : null}</td>
            <td className="ds" data-l="Description">{p.doc || null}</td>
          </tr>))}
        </tbody>
      </table></div>
    </div>
  );
}

/* ── markdown for "Copy page" ──────────────────────────── */
function pageMarkdown(p) {
  let md = `# ${p.name}\n\n${p.desc}\n\n`;
  if (p.hero) md += '## Usage\n\n```jsx\n' + fullCode(p.name, p.hero.code) + '\n```\n\n';
  if (p.when) md += '## When to use\n\n' + p.when.map((w) => '- ' + w).join('\n') + '\n\n## When not to use\n\n' + p.whenNot.map((w) => '- ' + w).join('\n') + '\n\n';
  for (const e of p.examples || []) md += `### ${e.title}\n\n${e.desc}\n\n\`\`\`jsx\n${e.code}\n\`\`\`\n\n`;
  for (const i of p.props || []) {
    const d = D.ifaces[i]; if (!d) continue;
    md += `## ${i}\n\n| Prop | Type | Default | Description |\n| --- | --- | --- | --- |\n` + d.props.map((x) => `| ${x.name}${x.optional ? '' : '*'} | \`${x.type.replace(/\|/g, '\\|')}\` | ${x.def || '—'} | ${x.doc || ''} |`).join('\n') + '\n\n';
  }
  if (p.keyboard && p.keyboard.length) md += '## Keyboard\n\n' + p.keyboard.map(([k, a]) => `- **${k}**: ${a}`).join('\n') + '\n\n';
  if (p.a11y) md += '## Accessibility\n\n' + p.a11y.map((a) => '- ' + a).join('\n') + '\n';
  return md;
}

/* ── component page ────────────────────────────────────── */
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function sectionsFor(p) {
  const s = [['usage', 'Usage'], ['guidance', 'When to use']];
  if (p.examples.length) s.push(['examples', 'Examples'], ...p.examples.map((e) => ['ex-' + slugify(e.title), e.title, true]));
  s.push(['api', 'API reference']);
  if (p.keyboard && p.keyboard.length) s.push(['keyboard', 'Keyboard']);
  s.push(['accessibility', 'Accessibility']);
  if (p.motion) s.push(['motion', 'Motion']);
  if (p.related) s.push(['related', 'Related']);
  return s;
}
function ComponentPage({ p }) {
  return (
    <Fragment>
      <Specimen ex={p.hero} name={p.name} big />
      <h2 id="usage">Usage</h2>
      <p className="sub">Load the bundle once (see <a href="#installation">Installation</a>), then read {p.name} from <code>window.SimpleDS</code>.</p>
      <Code code={fullCode(p.name, p.hero.code)} solo />
      {p.slug === 'toast' && <Fragment><p className="sub">Mount <code>{'<Toaster />'}</code> once near the root. The <code>toast</code> function:</p><Code code={p.api} solo /></Fragment>}
      <h2 id="guidance">When to use</h2>
      <div className="dodont">
        <div className="dd"><b>Use it for</b><ul>{p.when.map((w) => <li key={w}>{w}</li>)}</ul></div>
        <div className="dd no"><b>Not for</b><ul>{p.whenNot.map((w) => <li key={w}>{w}</li>)}</ul></div>
      </div>
      {p.examples.length > 0 && <h2 id="examples">Examples</h2>}
      {p.examples.map((e) => (
        <Fragment key={e.title}>
          <h3 id={'ex-' + slugify(e.title)}>{e.title}</h3>
          {e.desc && <p className="sub">{e.desc}</p>}
          <Specimen ex={e} name={p.name} label={e.title} />
        </Fragment>
      ))}
      <h2 id="api">API reference</h2>
      <p className="sub">Types come straight from <code>index.d.ts</code>. <span style={{ color: 'var(--color-text-negative)' }}>*</span> marks a required prop.</p>
      {p.props.map((i) => <PropsTable key={i} iface={i} />)}
      {p.keyboard && p.keyboard.length > 0 && <Fragment>
        <h2 id="keyboard">Keyboard</h2>
        <div className="tbl"><table><thead><tr><th>Key</th><th>Action</th></tr></thead>
          <tbody>{p.keyboard.map(([k, a]) => <tr key={k}><td className="k">{k.split(' / ').map((x, i) => <Fragment key={x}>{i > 0 && ' '}<kbd className="kbd">{x}</kbd></Fragment>)}</td><td>{a}</td></tr>)}</tbody></table></div>
      </Fragment>}
      <h2 id="accessibility">Accessibility</h2>
      <ul>{p.a11y.map((a) => <li key={a}>{a}</li>)}</ul>
      {p.motion && <Fragment><h2 id="motion">Motion</h2><p className="sub">{p.motion}</p></Fragment>}
      {p.related && <Fragment>
        <h2 id="related">Related</h2>
        <div className="dx-row">{p.related.map((r) => { const q = PAGES.find((x) => x.slug === r); return <DS.Chip key={r} href={'#' + r}>{q.name}</DS.Chip>; })}</div>
      </Fragment>}
    </Fragment>
  );
}

/* ── intro + installation ──────────────────────────────── */
function IntroPage() {
  const C = (PAGES.find((p) => p.slug === 'switch')).hero.C;
  return (
    <Fragment>
      <div className="hero">
        <div>
          <p className="sub" style={{ fontSize: 16 }}>Every preview on these pages is the shipped component, not a picture of it. Switch the theme in the top bar to see each one in dark, open <b>Code</b> to copy the exact source, and read the props straight from the type definitions.</p>
          <div className="facts">
            <div><b>{COMPONENTS.length}</b>base components</div>
            <div><b>2</b>themes</div>
            <div><b>1</b>dependency, React 18</div>
          </div>
        </div>
        <div className="stage"><div className="in" style={{ display: 'grid', gap: 16 }}>
          <DS.Input placeholder="Search runs" icon={<DS.Icons.MagnifyingGlass />} size="sm" />
          <div className="dx-row"><DS.Chip size="sm" selected onClick={() => {}}>Running</DS.Chip><DS.Chip size="sm" onClick={() => {}}>Paused</DS.Chip><DS.Chip size="sm" onClick={() => {}}>Done</DS.Chip></div>
          <C />
          <DS.Toast message="Run finished" description="3 replies drafted, 1 waiting for you." state="success" reveal={false} />
        </div></div>
      </div>
      <h2 id="components">Components</h2>
      <p className="sub">From Input to Spinner, grouped the way they are in Figma.</p>
      {D.groups.filter((g) => g !== 'Getting started').map((g) => (
        <Fragment key={g}>
          <h3 id={'g-' + slugify(g)}>{g}</h3>
          <div className="cards">{COMPONENTS.filter((c) => c.group === g).map((c) => (
            <a className="card" key={c.slug} href={'#' + c.slug}>
              <div className="thumb" aria-hidden="true" inert=""><div><Boundary><c.hero.C /></Boundary></div></div>
              <div className="meta"><b>{c.name}</b><span>{c.desc}</span></div>
            </a>))}
          </div>
        </Fragment>
      ))}
    </Fragment>
  );
}
const INSTALL_HTML = `<!-- 1. Tokens and fonts -->
<link rel="stylesheet" href="tokens.css">

<!-- 2. Component styles -->
<link rel="stylesheet" href="bundle.css">

<!-- 3. React 18, then the bundle -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
<script src="bundle.js"></script>`;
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
  return (
    <ol className="steps">
      <li><h3 id="load">Load the files</h3><p className="sub">Four files: tokens, the stylesheet, React, and the bundle. Geist and Geist Mono load from Google Fonts through the stylesheet.</p><Code code={INSTALL_HTML} solo /></li>
      <li><h3 id="use">Use a component</h3><p className="sub">Everything lives on <code>window.SimpleDS</code>, including <code>Icons</code> (Phosphor, bold) and the <code>toast</code> function. TypeScript users get <code>index.d.ts</code>.</p><Code code={INSTALL_USE} solo /></li>
      <li><h3 id="theme">Theme it</h3><p className="sub">Semantic colour tokens switch between light and dark with <code>data-theme</code>. Spacing, radius and motion tokens are the same in both.</p><Code code={INSTALL_THEME} solo /></li>
    </ol>
  );
}
const docSections = { introduction: [['components', 'Components'], ...['Forms', 'Navigation', 'Feedback'].map((g) => ['g-' + slugify(g), g, true])], installation: [['load', 'Load the files'], ['use', 'Use a component'], ['theme', 'Theme it']] };

/* ── command palette ───────────────────────────────────── */
function Palette({ onClose }) {
  const [q, setQ] = useState('');
  const [i, setI] = useState(0);
  const ref = useRef();
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return PAGES.filter((p) => !t || p.name.toLowerCase().includes(t) || p.desc.toLowerCase().includes(t) || p.group.toLowerCase().includes(t))
      .sort((a, b) => (t && b.name.toLowerCase().startsWith(t)) - (t && a.name.toLowerCase().startsWith(t)));
  }, [q]);
  useEffect(() => { ref.current && ref.current.focus(); }, []);
  useEffect(() => setI(0), [q]);
  const go = (p) => { location.hash = p.slug; onClose(); };
  const key = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setI(Math.min(i + 1, list.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setI(Math.max(i - 1, 0)); }
    else if (e.key === 'Enter' && list[i]) go(list[i]);
    else if (e.key === 'Escape') onClose();
  };
  useEffect(() => { const el = document.getElementById('pal-o-' + i); el && el.scrollIntoView({ block: 'nearest' }); }, [i]);
  let lastGroup = '';
  return (
    <div className="pal-bg" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="pal" role="dialog" aria-modal="true" aria-label="Search the docs">
        <div className="pal-in"><Svg n="magnifying-glass" />
          <input ref={ref} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={key} placeholder="Search components" role="combobox" aria-expanded="true" aria-controls="pal-list" aria-activedescendant={'pal-o-' + i} />
          <span className="kbd">Esc</span></div>
        {list.length === 0 ? <div className="empty">Nothing matches “{q}”.</div> :
          <ul id="pal-list" role="listbox">{list.map((p, n) => {
            const head = p.group !== lastGroup && !q; lastGroup = p.group;
            return (<Fragment key={p.slug}>{head && <li className="g" role="presentation">{p.group}</li>}
              <li id={'pal-o-' + n} className="o" role="option" aria-selected={n === i} onMouseMove={() => setI(n)} onClick={() => go(p)}><b style={{ fontWeight: 500 }}>{p.name}</b><span>{p.desc}</span></li></Fragment>);
          })}</ul>}
      </div>
    </div>
  );
}

/* ── shell ─────────────────────────────────────────────── */
function useHash() {
  const read = () => { const s = location.hash.slice(1); return PAGES.find((p) => p.slug === s) ? s : 'introduction'; };
  const [h, setH] = useState(read);
  useEffect(() => { const f = () => setH(read()); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  return h;
}
function Toc({ items, slug }) {
  const [on, setOn] = useState(items[0] && items[0][0]);
  useEffect(() => {
    const els = items.map(([id]) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) { setOn(e.target.id); break; } }, { rootMargin: '-80px 0px -70% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [slug]);
  const jump = (e, id) => { e.preventDefault(); const el = document.getElementById(id); el && el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); setOn(id); };
  return (
    <nav className="toc" aria-label="On this page"><b>On this page</b>
      {items.map(([id, label, sub]) => <a key={id} href={'#' + slug} onClick={(e) => jump(e, id)} className={on === id ? 'on' : ''} style={sub ? { paddingLeft: 24 } : null}>{label}</a>)}
    </nav>
  );
}
function App() {
  const slug = useHash();
  const [theme, setTheme] = useState(initialTheme);
  const [pal, setPal] = useState(false);
  const [nav, setNav] = useState(false);
  const p = PAGES.find((x) => x.slug === slug);
  const idx = PAGES.indexOf(p);
  useEffect(() => { document.documentElement.setAttribute('data-theme', theme); try { localStorage.setItem('sds-theme', theme); } catch (e) {} }, [theme]);
  useEffect(() => { scrollTo(0, 0); setNav(false); document.title = p.name + ' · Simple DS'; }, [slug]);
  useEffect(() => {
    const k = (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPal((v) => !v); } else if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); setPal(true); } };
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, []);
  const toc = p.kind === 'doc' ? docSections[p.slug] : sectionsFor(p);
  return (
    <Fragment>
      <header className="top">
        <button className="ico menu" aria-label="Open navigation" aria-expanded={nav} onClick={() => setNav(!nav)}><Svg n={nav ? 'x' : 'list'} /></button>
        <a className="brand" href="#introduction"><i aria-hidden="true" />Simple <small>Design System</small></a>
        <span className="sp" />
        <button className="search" onClick={() => setPal(true)} aria-label="Search components"><Svg n="magnifying-glass" /><span>Search components</span><kbd className="kbd">⌘K</kbd></button>
        <DS.Tooltip content={theme === 'dark' ? 'Light theme' : 'Dark theme'} side="left">
          <button className="ico" aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}><Svg n={theme === 'dark' ? 'sun' : 'moon'} /></button>
        </DS.Tooltip>
      </header>
      <div className="frame">
        {nav && <div className="scrim" onClick={() => setNav(false)} />}
        <aside className={'side' + (nav ? ' open' : '')} aria-label="Docs">
          {D.groups.map((g) => (
            <Fragment key={g}>
              <h4>{g}</h4>
              {PAGES.filter((x) => x.group === g).map((x) => <a key={x.slug} href={'#' + x.slug} aria-current={x.slug === slug ? 'page' : undefined}>{x.name}</a>)}
            </Fragment>
          ))}
        </aside>
        <div className="main">
          <article className="doc" key={slug}>
            <div className="crumb"><a href="#introduction">Docs</a><span>/</span><span>{p.group}</span></div>
            <h1>{p.name}</h1>
            <p className="lede">{p.desc}</p>
            {p.kind !== 'doc' && <div className="headacts">
              <CopyBtn text={() => pageMarkdown(p)} label="Copy page as Markdown" />
              <DS.Chip size="sm" icon={<DS.Icons.Files />}>{p.group}</DS.Chip>
            </div>}
            {p.slug === 'introduction' ? <IntroPage /> : p.slug === 'installation' ? <InstallPage /> : <ComponentPage p={p} />}
            <nav className="pager" aria-label="Pages">
              {idx > 0 && <a href={'#' + PAGES[idx - 1].slug}><small>Previous</small><b>{PAGES[idx - 1].name}</b></a>}
              {idx < PAGES.length - 1 && <a className="nx" href={'#' + PAGES[idx + 1].slug}><small>Next</small><b>{PAGES[idx + 1].name}</b></a>}
            </nav>
          </article>
          <Toc items={toc} slug={slug} />
        </div>
      </div>
      <DS.Toaster position="bottom-end" />
      {pal && <Palette onClose={() => setPal(false)} />}
    </Fragment>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
