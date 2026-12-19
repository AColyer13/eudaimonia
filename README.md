# Eudaimonia

A static research reader for **eudaimonia**: human flourishing in Aristotle and the Greek tradition, set beside modern happiness, well-being, and the later empirical wiki on income, work, redistribution, schooling, and business cycles.

The site is vanilla HTML, CSS, and JavaScript. There are no npm packages. `scripts/build.js` parses the markdown in `research/wiki/` into structured data, writes an allowlisted `_site/` directory, and fails if entries are empty, internal links break, or lab and log files leak into the published output.

## Live site

[https://acolyer13.github.io/eudaimonia/](https://acolyer13.github.io/eudaimonia/)

Deep links use hash routes such as `#/article/eudaimonia`, so they work on the project Pages URL.

## Build locally

Requires Node.js 20 or newer. No install step.

```bash
node scripts/build.js
```

Then serve `_site/` with any static file server, for example:

```bash
python3 -m http.server --directory _site 4173
```

Open [http://localhost:4173](http://localhost:4173).

## What the reader contains

| Section | Contents |
| --- | --- |
| Overview | What eudaimonia means here, and why “happiness” is a risky translation. |
| Thinkers | Aristotle, Plato, the Stoics, Epicurus, and the modern authors in the wiki. |
| Concepts | Virtue, a complete life, external goods, and later measures of well-being. |
| Then vs now | Greek flourishing beside hedonic enjoyment, life satisfaction, and subjective well-being. |
| Sources | Primary texts, ancient reports, and the papers opened for each claim. |
| Syntheses | Question-led pages that keep locators, dissents, and dropped claims. |

Search and filters run in the browser. Wiki cross-links resolve to `#/article/<slug>`.

## Research files

`research/` remains the wiki and provenance store. The published site does not include `research/wiki/log.md`, `research/lab/`, `research/findings.tsv`, `research/findings-log.md`, or `research/research-brief.md`.
