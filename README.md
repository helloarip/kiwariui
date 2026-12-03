# Kiwari UI docs

Documentation site for the Simple Design System base components, from Input to Spinner. Every preview is the shipped component from `site/bundle.js`, and the props tables are read from `index.d.ts`.

## Layout

- `site/` is the static site. Open `site/index.html` through any static server (`npm run dev`).
- `src/content.js` holds the page content. Each example is written once as JSX and used for both the live preview and the Code tab.
- `src/app.jsx` is the docs shell: sidebar, ⌘K search, theme toggle, "On this page".
- `build.mjs` compiles `src/` into `site/data.js`, `site/app.js` and `site/icons.js`.
- `gen_tokens.py` writes `site/tokens.css` (light and dark) from `ds/tokens.json`.
- `ds/` holds the design system sources the build reads: `index.d.ts` (props tables) and `tokens.json`. Replace them, and `site/bundle.js` / `site/bundle.css`, when the design system changes.

## Build

```sh
npm install        # esbuild and @phosphor-icons/core
npm run tokens     # site/tokens.css from ds/tokens.json (needs Python 3)
npm run build      # site/data.js, site/app.js, site/icons.js
npm run dev        # serve site/ locally
```

## Deploy on Vercel

`vercel.json` serves `site/` as a static site with no build step, because the built files are committed. Import the repo in Vercel (Add New → Project → kiwariui) and keep the detected settings; every push to `main` redeploys.
