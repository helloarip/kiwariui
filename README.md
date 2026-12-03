# Kiwari UI docs

Documentation site for the Simple Design System base components, from Input to Spinner. Every preview is the shipped component from `site/bundle.js`, and the props tables are read from `index.d.ts`.

## Layout

- `site/` is the static site. Open `site/index.html` through any static server (`npm run dev`).
- `src/content.js` holds the page content. Each example is written once as JSX and used for both the live preview and the Code tab.
- `src/app.jsx` is the docs shell: sidebar, ⌘K search, theme toggle, "On this page".
- `build.mjs` compiles `src/` into `site/data.js`, `site/app.js` and `site/icons.js`.
- `gen_tokens.py` writes `site/tokens.css` (light and dark) from the design system's `tokens.json`.

## Build

```sh
npm install
npm run build
```

`build.mjs` reads `index.d.ts` and the Phosphor icons from absolute paths in the build environment; point those at your copies before building elsewhere.
