# Tabs: sidebar layout (design)

Approved 2026-12-11. Mockups: https://claude.ai/artifact/DdRYC9bnsekSLeyXQoyCoD (frames "C · Sidebar" and "C on phones", option 1).

## Why

The homepage holds everything on one long page. TODO.md's "Navigation" item asks for tabs so sections live on their own pages, leading later to a more compact homepage and per-project writeups.

## Goals

- Split the site into pages: Home, Projects, Teaching, Research.
- Desktop: a left sidebar with name, one-line bio, tabs, and social icons; content column to the right.
- Phones: sidebar stacks into a header; tabs become one sticky row of underlined text links.

## Non-goals

- Links page (deferred: tab left out until there is content).
- Project writeup pages, homepage "highlights", font changes.

## Anti-goals

- Any client-side JavaScript, icon fonts, or CDNs.
- Anything on the live site that looks unfinished.

## Approaches considered

Five layouts were mocked (A tabs under name, B header bar, C sidebar, D folder tabs, E links in bio). Evan picked C for desktop. For phones, four alternatives to scrolling pills were mocked: 1 underlined text tabs, 2 sidebar folds into a page menu, 3 sidebar stacks with Home as the menu, 4 bottom tab bar. Evan picked 1: all tabs visible, no menu, mirrors the sidebar's plain text links.

## Design

- **URLs:** `/`, `/projects/`, `/teaching/`, `/research/`. Plain HTML links between pages (no `target="_blank"`; the existing transform only touches external links).
- **Templates:** `base.njk` gains the sidebar and a content column. A nav list (data or inline in the layout) drives the tabs; the current page is marked with `aria-current="page"` (compare `page.url`).
- **Home:** current bio and the Say Hi section. The Teaching, Research, Projects sections move to their own pages, reusing the existing markup and data files (`teaching.json`, `papers.json`, `projects.json`), including the hidden-project filter, date sort, and the "All papers on Google Scholar" link.
- **Sidebar contents:** name (links to `/`), one-line bio "Product and engineering at Schoolhouse.world. Formerly exoplanets at MIT." (Claude's wording, Evan can edit), tabs, the four existing inline-SVG social icons.
- **Desktop styling:** sidebar ~240px, sticky near the top; content column keeps today's ~40rem measure. Active tab: `#fcf3cf` highlight background, heading colour.
- **Phone styling (below ~760px, CSS only):** sidebar becomes a header (name, bio line). Tabs become a single row, spaced across the width, `position: sticky; top: 0`, white background, bottom border; active tab gets a 2px `#6b4984` underline. Social icons move to the end of the page (or stay under the bio; builder's call, keep it quiet).
- **Page titles:** `<title>` per page, e.g. "Projects · Evan Tey".
- **Palette/fonts:** unchanged per AGENTS.md.
- **Build:** `npm run build`, commit regenerated `docs/` with the source change.

## Left to the builder

Exact breakpoint, spacing, and whether section headings (h2) repeat on each page; whether social icons sit at the end of the page on phones or under the bio.
