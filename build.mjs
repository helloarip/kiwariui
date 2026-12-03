import { transformSync } from 'esbuild';
import fs from 'fs';
import { pages, groups } from './src/content.js';

// 1. Props from index.d.ts
const dts = fs.readFileSync('ds/index.d.ts', 'utf8');
const ifaces = {};
const re = /(?:export\s+)?interface\s+(\w+)(?:\s+extends\s+(\w+))?\s*\{(\n[\s\S]*?\n\}|[^\n]*\})/g;
let m;
while ((m = re.exec(dts))) {
  const [, name, ext, raw] = m; const body = raw.replace(/\}$/, '');
  const props = [];
  // one-line interfaces: "{ a: x; b?: y; }"
  const src = body.includes('\n') ? body : body.replace(/;\s*/g, ';\n');
  let doc = '';
  for (let line of src.split('\n')) {
    line = line.trim();
    if (!line) continue;
    const c = line.match(/^\/\*\*\s*(.*?)\s*\*\/$/);
    if (c) { doc = c[1]; continue; }
    const p = line.match(/^(\w+|'[^']+')(\??):\s*(.+?);?$/);
    if (p) {
      let def = '';
      const d0 = doc.match(/(\w+)(?:\s*=[^,;(]*)?\s*\(default\)/);
      const d = doc.match(/\(default ([^)]+)\)|[Dd]efault[: ]+([\w"'.-]+)/);
      if (d0) def = d0[1]; else if (d) def = (d[1] || d[2]).replace(/[.;,]$/, '');
      props.push({ name: p[1].replace(/'/g, ''), optional: !!p[2], type: p[3].replace(/;$/, ''), doc, def });
      doc = '';
    }
  }
  ifaces[name] = { ext, props };
}

// 2. Compile examples
const scope = 'const { Input, Textarea, Dropdown, Chip, Tabs, Checkbox, Radio, RadioGroup, Switch, Banner, Toast, toast, Tooltip, Skeleton, Spinner, Button, IconButton, Icons } = window.SimpleDS;';
function compile(code, where) {
  const src = code.trim().startsWith('function')
    ? code
    : `function Example() { return (<>${code}</>); }`;
  try {
    const out = transformSync(src, { loader: 'jsx', jsxFactory: 'h', jsxFragment: 'Fragment', target: 'es2018' }).code;
    return `(function(){ ${out}; return Example; })()`;
  } catch (e) { console.error('Compile failed in', where, e.message); process.exit(1); }
}
let js = `window.DOCS = { groups: ${JSON.stringify(groups)}, ifaces: ${JSON.stringify(ifaces)}, pages: [\n`;
let n = 0;
for (const p of pages) {
  const { hero, examples = [], ...rest } = p;
  js += `{ ...${JSON.stringify(rest)},\n`;
  if (hero) { js += ` hero: { code: ${JSON.stringify(hero)}, C: ${compile(hero, p.slug)} },\n`; n++; }
  js += ` examples: [${examples.map((e) => { n++; return `{ title: ${JSON.stringify(e.title)}, desc: ${JSON.stringify(e.desc)}, code: ${JSON.stringify(e.code)}, C: ${compile(e.code, p.slug + '/' + e.title)} }`; }).join(',\n')}] },\n`;
}
js += ']};\n';
fs.writeFileSync('site/data.js', `(function(){ const h = React.createElement, Fragment = React.Fragment; ${scope}\n${js}})();\n`);

// 3. Shell icons
const icons = {};
for (const k of ['sun', 'moon', 'list', 'copy', 'check', 'arrow-left', 'arrow-right', 'magnifying-glass', 'x', 'book-open', 'code', 'eye']) {
  const f = `node_modules/@phosphor-icons/core/assets/bold/${k}-bold.svg`;
  if (!fs.existsSync(f)) { console.error('Missing icon', f, '- run npm install'); process.exit(1); }
  icons[k] = fs.readFileSync(f, 'utf8').replace(/<svg[^>]*>/, '').replace('</svg>', '');
}
fs.writeFileSync('site/icons.js', `window.SHELL_ICONS = ${JSON.stringify(icons)};\n`);
console.log('pages', pages.length, 'examples', n, 'ifaces', Object.keys(ifaces).length, 'icons', Object.keys(icons).length);
for (const p of pages) for (const i of p.props || []) if (!ifaces[i]) console.log('MISSING iface', p.slug, i);
// 4. App shell
const app = transformSync(fs.readFileSync('src/app.jsx', 'utf8'), { loader: 'jsx', jsxFactory: 'h', jsxFragment: 'Fragment', target: 'es2018' }).code;
fs.writeFileSync('site/app.js', `(function(){\n${app}\n})();\n`);
