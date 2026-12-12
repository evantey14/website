# website

Personal site, built with [Eleventy](https://www.11ty.dev/) and served by GitHub Pages from the `docs/` folder on `main`.

```sh
npm install
npm start       # dev server at http://localhost:8080
npm run build   # clears docs/ and rebuilds it
```

## Publishing

GitHub Pages serves `docs/` as-is. Nothing builds on GitHub, so **run `npm run build` and commit `docs/` before you push.** Otherwise the live site won't match `src/`.

## Where things are

- `src/index.njk`, `projects.njk`, `teaching.njk`, `research.njk`: one file per page
- `src/_includes/base.njk`: shared layout (sidebar, tabs); tabs come from `src/_data/nav.json`
- `src/_data/`: `teaching.json`, `papers.json`, `projects.json` (summaries can use inline markdown; `"hidden": true` hides a project)
- `src/css/style.css`: styles
- `src/CNAME`: custom domain (evantey.com), copied into `docs/`. evantey.me redirects here via a Cloudflare redirect rule.
- `docs/`: built output, committed so Pages can serve it. Don't edit it by hand. It's named `docs` (not Eleventy's default `_site`) because Pages, without a build workflow, can only serve from the repo root or a folder called `/docs`.

The site is plain HTML and CSS. Keep JavaScript out of the output.

`npm run check` (after a build) tests the built pages: tabs, titles, hidden projects, no scripts, encoded email, stylesheet version.
