# Agent notes

- **Build before committing.** GitHub Pages serves the committed `docs/` folder directly, with no CI. After changing anything in `src/` or `eleventy.config.js`, run `npm run build` and commit the regenerated `docs/` in the same commit. Never edit `docs/` by hand.
- **Plain HTML and CSS.** The output should have no client-side JavaScript: no icon fonts and no framework CDNs. Icons are inline SVGs in `src/_includes/icons/`.
- **Keep the palette.** Links `#6b4984`, headings `#2b2f77`, text `#070b34`, highlight `#fcf3cf`. Fonts are Lora (headings, light weights) and Merriweather (body). Both are self-hosted in `src/fonts/` (latin-subset variable woff2, preloaded in `base.njk`); don't add Google Fonts links back.
- **External links** get `target="_blank"` automatically from the transform in `eleventy.config.js`. Internal links don't, and shouldn't.
- Content lives in `src/_data/*.json` and the page files `src/index.njk`, `src/projects.njk`, `src/teaching.njk`, `src/research.njk`. The layout is `src/_includes/base.njk`.
- Run `npm run build && npm run check` before committing.
