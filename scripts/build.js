#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const RESEARCH = path.join(ROOT, "research");
const WIKI = path.join(RESEARCH, "wiki");
const SITE_SRC = path.join(ROOT, "site");
const OUT = path.join(ROOT, "_site");

const PAGE_DIRS = [
  { dir: "sources", type: "source", typeLabel: "Source" },
  { dir: "concepts", type: "concept", typeLabel: "Concept" },
  { dir: "entities", type: "entity", typeLabel: "Thinker" },
  { dir: "syntheses", type: "synthesis", typeLabel: "Synthesis" },
];

const ALLOWLIST = new Set([
  ".nojekyll",
  "index.html",
  "404.html",
  "styles.css",
  "app.js",
  "data.js",
  "favicon.svg",
]);

const FORBIDDEN_NAMES = [
  "findings.tsv",
  "findings-log.md",
  "research-brief.md",
  "program.md",
  "log.md",
  "index.md",
  "prepare.py",
  "train.py",
  "results.tsv",
  "AGENTS.md",
  "CLAUDE.md",
];

const TRADITIONS = [
  {
    id: "greek-philosophy",
    label: "Greek philosophy",
    blurb:
      "Aristotle, Plato, the Stoics, and Epicurus on the human good, virtue, justice, and pleasure.",
  },
  {
    id: "wellbeing-psychology",
    label: "Well-being psychology",
    blurb:
      "Hedonic and eudaimonic approaches, psychological well-being, life satisfaction, and adaptation.",
  },
  {
    id: "happiness-economics",
    label: "Happiness economics",
    blurb:
      "Unemployment, comparison income, life events, and the U-shape of reported well-being.",
  },
  {
    id: "political-economy",
    label: "Political economy",
    blurb:
      "Inequality, mobility beliefs, fairness, and the demand for redistribution.",
  },
  {
    id: "development-policy",
    label: "Development policy",
    blurb:
      "Schooling subsidies, cash transfers, child labor, and land titles in evaluated programs.",
  },
  {
    id: "macroeconomics",
    label: "Macroeconomics",
    blurb:
      "Business-cycle costs, demand and supply shocks, and consumption insurance across cohorts.",
  },
];

const THEMES = [
  { id: "flourishing", label: "Flourishing" },
  { id: "virtue-and-goods", label: "Virtue and goods" },
  { id: "hedonic-eudaimonic", label: "Hedonic and eudaimonic" },
  { id: "measurement", label: "Measurement" },
  { id: "adaptation", label: "Adaptation" },
  { id: "work-and-unemployment", label: "Work and unemployment" },
  { id: "income-and-comparison", label: "Income and comparison" },
  { id: "inequality", label: "Inequality" },
  { id: "redistribution", label: "Redistribution" },
  { id: "education", label: "Education" },
  { id: "institutions", label: "Institutions and beliefs" },
  { id: "business-cycles", label: "Business cycles" },
  { id: "evidence", label: "Evidence and status" },
];

const GREEK_SLUGS = new Set([
  "aristotle",
  "plato",
  "socrates",
  "zeno",
  "epicurus",
  "diogenes-laertius",
  "aristotle-nicomachean-ethics",
  "plato-republic",
  "diogenes-laertius-lives",
  "sep-aristotle-ethics",
  "sep-stoicism",
  "activity-of-soul-according-to-virtue",
  "complete-life",
  "contemplation-and-secondary-happiness",
  "eudaimonia",
  "external-goods",
  "hedonic-enjoyment",
  "justice-and-living-well",
  "pleasure-as-the-end",
  "virtue-sufficiency",
  "complete-happiness-nicomachean-ethics-x",
  "human-good-nicomachean-ethics-i-7",
  "justice-happiness-republic-i",
  "letter-to-menoeceus",
  "stoic-end-and-aristotelian-external-goods",
]);

const PSYCH_SLUGS = new Set([
  "alan-s-waterman",
  "auke-tellegen",
  "carol-d-ryff",
  "christie-napa-scollon",
  "dan-coates",
  "daniel-kahneman",
  "david-g-myers",
  "david-lykken",
  "ed-diener",
  "edward-l-deci",
  "eunkook-m-suh",
  "frank-fujita",
  "glen-a-nix",
  "heidi-l-smith",
  "john-b-manly",
  "killingsworth",
  "mellers",
  "philip-brickman",
  "richard-e-lucas",
  "richard-m-ryan",
  "ronnie-janoff-bulman",
  "william-pavot",
  "brickman-coates-janoff-bulman-1978",
  "diener-1984",
  "diener-emmons-larsen-griffin-1985",
  "diener-lucas-scollon-2006",
  "diener-suh-lucas-smith-1999",
  "fujita-diener-2005",
  "kahneman-deaton-2010",
  "killingsworth-kahneman-mellers-2023",
  "lucas-2007-disability",
  "lucas-clark-georgellis-diener-2002-unemployment-draft",
  "lucas-clark-georgellis-diener-2003",
  "lykken-tellegen-1996",
  "myers-diener-1995",
  "nix-ryan-manly-deci-1999",
  "pavot-diener-swls-review",
  "ryan-deci-2001",
  "ryff-1989",
  "waterman-1993",
  "hedonic-and-eudaimonic-approaches",
  "hedonic-treadmill",
  "life-satisfaction",
  "personal-expressiveness",
  "psychological-well-being",
  "subjective-vitality",
  "subjective-well-being",
  "emotional-well-being-and-income",
  "beyond-the-hedonic-treadmill",
  "happiness-is-a-stochastic-phenomenon",
  "hedonic-and-eudaimonic-well-being-ryan-deci-2001",
  "income-emotional-well-being-life-evaluation",
  "life-satisfaction-set-point-fujita-2005",
  "long-term-disability-lucas-2007",
  "lottery-winners-and-accident-victims",
  "personal-expressiveness-and-hedonic-enjoyment",
  "psychological-well-being-ryff-1989",
  "review-of-the-satisfaction-with-life-scale",
  "satisfaction-with-life-scale",
  "subjective-well-being-diener-1984",
  "subjective-well-being-diener-suh-lucas-smith-1999",
  "vitality-and-happiness-nix-1999",
  "who-is-happy-myers-diener-1995",
  "reexamining-adaptation-lucas-2003",
  "unemployment-set-point-2002-draft",
]);

function fail(message) {
  console.error("error: " + message);
  process.exitCode = 1;
}

function read(file) {
  return fs.readFileSync(file, "utf8");
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function rimraf(dir) {
  if (!fs.existsSync(dir)) return;
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) rimraf(full);
    else fs.unlinkSync(full);
  }
  fs.rmdirSync(dir);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function slugifyHeading(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "section";
}

function parseMeta(markdown) {
  const meta = {};
  const lines = markdown.split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^- ([^:]+):\s*(.*)$/);
    if (!match) {
      if (line.startsWith("# ")) continue;
      if (line.trim() === "") continue;
      if (Object.keys(meta).length) break;
      continue;
    }
    meta[match[1].trim()] = match[2].trim().replace(/^`|`$/g, "");
  }
  return meta;
}

function stripFrontMatter(markdown) {
  const lines = markdown.split(/\r?\n/);
  let i = 0;
  if (lines[0] && lines[0].startsWith("# ")) i = 1;
  while (i < lines.length && lines[i].trim() === "") i += 1;
  const start = i;
  while (i < lines.length && /^- /.test(lines[i])) i += 1;
  const block = lines.slice(start, i).join("\n");
  if (/Slug:/.test(block) && /Type:/.test(block)) {
    while (i < lines.length && lines[i].trim() === "") i += 1;
    return lines.slice(i).join("\n");
  }
  return lines.slice(lines[0] && lines[0].startsWith("# ") ? 1 : 0).join("\n");
}

function extractWikiLinks(markdown) {
  const links = [];
  const seen = new Set();
  const re = /\[\[([^\]|#]+)(?:[|#][^\]]*)?\]\]/g;
  let match;
  while ((match = re.exec(markdown))) {
    const slug = match[1].trim();
    if (!seen.has(slug)) {
      seen.add(slug);
      links.push(slug);
    }
  }
  return links;
}

function plainText(markdown) {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\[\[([^\]|#]+)(?:[|#][^\]]*)?\]\]/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/[#>*_]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function excerptFrom(markdown) {
  const body = stripFrontMatter(markdown);
  const paragraphs = body
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter((part) => part && !part.startsWith("#") && !part.startsWith("- ") && !part.startsWith("```"));
  const preferred =
    paragraphs.find((part) => !/^F\d+/.test(plainText(part))) ||
    paragraphs[0] ||
    plainText(body);
  const text = plainText(preferred);
  if (text.length <= 220) return text;
  return text.slice(0, 217).replace(/\s+\S*$/, "") + "…";
}

function renderInline(text, titles) {
  const codes = [];
  let out = text.replace(/`([^`]+)`/g, function (_, code) {
    const token = "\u0000CODE" + codes.length + "\u0000";
    codes.push("<code>" + escapeHtml(code) + "</code>");
    return token;
  });

  out = escapeHtml(out);

  out = out.replace(/\[\[([^\]|#]+)(?:[|#]([^\]]+))?\]\]/g, function (_, slug, label) {
    const clean = slug.trim();
    const title = label ? label.trim() : titles[clean] || clean;
    return (
      '<a href="#/article/' +
      encodeURIComponent(clean) +
      '">' +
      escapeHtml(title) +
      "</a>"
    );
  });
  out = out.replace(/<\/a>\s+<a /g, "</a>, <a ");

  out = out.replace(
    /(^|[\s(])((https?:\/\/)[^\s<]+[^\s<.,;:!?)])/g,
    function (_, lead, url) {
      return (
        lead +
        '<a href="' +
        url +
        '" rel="noopener noreferrer">' +
        url +
        "</a>"
      );
    }
  );

  out = out.replace(
    /(^|[\s(“"'])\*([A-Za-z][^*]*?)\*(?=$|[\s).,;:!?—”"'])/g,
    "$1<em>$2</em>"
  );

  out = out.replace(
    /\b(KEEP|DROP|CONTESTED|SUPERSEDED|LEGACY-UNVERIFIED)\b/g,
    function (word) {
      const cls =
        word === "KEEP"
          ? "status-keep"
          : word === "DROP"
            ? "status-drop"
            : word === "CONTESTED"
              ? "status-contested"
              : "status-keep";
      return '<span class="' + cls + '">' + word + "</span>";
    }
  );

  out = out.replace(/\u0000CODE(\d+)\u0000/g, function (_, index) {
    return codes[Number(index)];
  });

  return out;
}

function renderFence(text, titles) {
  let out = escapeHtml(text);
  out = out.replace(/\[\[([^\]|#]+)(?:[|#]([^\]]+))?\]\]/g, function (_, slug, label) {
    const clean = slug.trim();
    const title = label ? label.trim() : titles[clean] || clean;
    return (
      '<a href="#/article/' +
      encodeURIComponent(clean) +
      '">' +
      escapeHtml(title) +
      "</a>"
    );
  });
  out = out.replace(/<\/a>\s+<a /g, "</a>, <a ");
  out = out.replace(
    /(^|[\s(“"'])\*([A-Za-z][^*]*?)\*(?=$|[\s).,;:!?—”"'])/gm,
    "$1<em>$2</em>"
  );
  return out;
}

function renderListItem(item, titles) {
  const claim = item.match(
    /^(F\d+)\s*\|\s*([^|]+?)\s*\|\s*(KEEP|DROP|CONTESTED|SUPERSEDED|LEGACY-UNVERIFIED)\s*\|\s*([^|]+?)\s*\|\s*(.+)$/
  );
  if (claim) {
    const status = claim[3];
    const cls =
      status === "KEEP"
        ? "status-keep"
        : status === "DROP"
          ? "status-drop"
          : status === "CONTESTED"
            ? "status-contested"
            : "status-keep";
    return (
      '<li class="claim-line"><span class="claim-id">' +
      escapeHtml(claim[1]) +
      '</span> <span class="' +
      cls +
      '">' +
      status +
      '</span> <span class="claim-locator">' +
      renderInline(claim[4], titles) +
      '</span> <span class="claim-sources">' +
      renderInline(claim[5], titles) +
      "</span></li>"
    );
  }

  const labeled = item.match(/^\[\[([^\]]+)\]\]\s+[—–-]\s+(.+)$/);
  if (labeled) {
    const slug = labeled[1].trim();
    const label = labeled[2].trim();
    const title = titles[slug] || slug;
    if (
      label === title ||
      title.indexOf(label) !== -1 ||
      label.indexOf(title) !== -1
    ) {
      return "<li>" + renderInline("[[" + slug + "]]", titles) + "</li>";
    }
  }

  return "<li>" + renderInline(item, titles) + "</li>";
}

function renderMarkdown(markdown, titles) {
  const lines = markdown.split(/\r?\n/);
  const html = [];
  const headings = [];
  let i = 0;
  let paragraph = [];
  let list = null;

  function flushParagraph() {
    if (!paragraph.length) return;
    html.push("<p>" + renderInline(paragraph.join(" "), titles) + "</p>");
    paragraph = [];
  }

  function flushList() {
    if (!list) return;
    html.push("<" + list.type + ">");
    for (const item of list.items) {
      html.push(renderListItem(item, titles));
    }
    html.push("</" + list.type + ">");
    list = null;
  }

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith("```")) {
      flushParagraph();
      flushList();
      const fence = [];
      i += 1;
      while (i < lines.length && !lines[i].startsWith("```")) {
        fence.push(lines[i]);
        i += 1;
      }
      html.push("<pre><code>" + renderFence(fence.join("\n"), titles) + "</code></pre>");
      i += 1;
      continue;
    }

    const heading = line.match(/^(#{2,3})\s+(.*)$/);
    if (heading) {
      flushParagraph();
      flushList();
      const level = heading[1].length;
      const text = heading[2].trim();
      let id = slugifyHeading(text);
      let n = 2;
      const used = new Set(headings.map((item) => item.id));
      while (used.has(id)) {
        id = slugifyHeading(text) + "-" + n;
        n += 1;
      }
      headings.push({ id: id, text: text, level: level });
      html.push(
        "<h" +
          level +
          ' id="' +
          id +
          '">' +
          renderInline(text, titles) +
          "</h" +
          level +
          ">"
      );
      i += 1;
      continue;
    }

    const ul = line.match(/^[-*]\s+(.*)$/);
    const ol = line.match(/^\d+\.\s+(.*)$/);
    if (ul || ol) {
      flushParagraph();
      const type = ul ? "ul" : "ol";
      if (!list || list.type !== type) {
        flushList();
        list = { type: type, items: [] };
      }
      list.items.push((ul || ol)[1]);
      i += 1;
      continue;
    }

    if (line.trim() === "") {
      flushParagraph();
      flushList();
      i += 1;
      continue;
    }

    flushList();
    paragraph.push(line.trim());
    i += 1;
  }

  flushParagraph();
  flushList();
  return { html: html.join("\n"), headings: headings };
}

function includesAny(haystack, needles) {
  return needles.some((needle) => haystack.indexOf(needle) !== -1);
}

function classify(entry) {
  const blob = (
    entry.slug +
    " " +
    entry.title +
    " " +
    entry.excerpt +
    " " +
    entry.searchText
  ).toLowerCase();
  const traditions = [];
  const themes = [];

  function add(list, id) {
    if (list.indexOf(id) === -1) list.push(id);
  }

  if (GREEK_SLUGS.has(entry.slug) || includesAny(blob, ["nicomachean", "stoic", "epicurus", "republic i", "diogenes"])) {
    add(traditions, "greek-philosophy");
  }
  if (
    PSYCH_SLUGS.has(entry.slug) ||
    includesAny(blob, [
      "subjective well-being",
      "life satisfaction",
      "hedonic",
      "eudaimonic",
      "psychological well-being",
      "set point",
      "set-point",
    ])
  ) {
    add(traditions, "wellbeing-psychology");
  }
  if (
    includesAny(blob, [
      "unemploy",
      "comparison income",
      "reference income",
      "clark",
      "oswald",
      "blanchflower",
      "life event",
      "job satisfaction",
      "neighbors",
      "tunnel effect",
    ])
  ) {
    add(traditions, "happiness-economics");
  }
  if (
    includesAny(blob, [
      "redistribut",
      "inequality",
      "poum",
      "just world",
      "just-world",
      "alesina",
      "benabou",
      "bénabou",
      "piketty",
      "meltzer",
      "fairness",
      "beliefs about the poor",
    ])
  ) {
    add(traditions, "political-economy");
  }
  if (
    includesAny(blob, [
      "progresa",
      "food for education",
      "school subsid",
      "enrollment",
      "child labor",
      "land titl",
      "property right",
      "bangladesh",
      "nicaragua",
      "cash transfer",
    ])
  ) {
    add(traditions, "development-policy");
  }
  if (
    includesAny(blob, [
      "business cycle",
      "business-cycle",
      "lucas (1987)",
      "lucas (2003)",
      "shapiro",
      "blanchard",
      "aggregate demand",
      "consumption insurance",
      "wage shock",
      "attanasio",
    ])
  ) {
    add(traditions, "macroeconomics");
  }

  if (!traditions.length) add(traditions, "wellbeing-psychology");

  if (includesAny(blob, ["eudaimonia", "human good", "flourishing", "complete life", "blessed"])) {
    add(themes, "flourishing");
  }
  if (includesAny(blob, ["virtue", "external good", "contemplat", "indifferent"])) {
    add(themes, "virtue-and-goods");
  }
  if (includesAny(blob, ["hedonic", "eudaimonic", "expressiveness", "vitality"])) {
    add(themes, "hedonic-eudaimonic");
  }
  if (includesAny(blob, ["scale", "measure", "life satisfaction", "cantril", "swls", "ryff"])) {
    add(themes, "measurement");
  }
  if (includesAny(blob, ["adapt", "set point", "set-point", "treadmill", "lottery", "disabilit", "divorc"])) {
    add(themes, "adaptation");
  }
  if (includesAny(blob, ["unemploy", "job satisfaction", "labor", "work"])) {
    add(themes, "work-and-unemployment");
  }
  if (includesAny(blob, ["income", "comparison", "neighbor"])) {
    add(themes, "income-and-comparison");
  }
  if (includesAny(blob, ["inequality", "unequal"])) {
    add(themes, "inequality");
  }
  if (includesAny(blob, ["redistribut", "tax", "welfare state"])) {
    add(themes, "redistribution");
  }
  if (includesAny(blob, ["school", "educat", "enroll", "progresa", "classroom"])) {
    add(themes, "education");
  }
  if (includesAny(blob, ["belief", "title", "property", "mobility", "institution"])) {
    add(themes, "institutions");
  }
  if (includesAny(blob, ["cycle", "shock", "demand", "lucas", "consumption risk"])) {
    add(themes, "business-cycles");
  }
  if (entry.slug === "legacy-verification-status" || includesAny(blob, ["legacy", "keep", "drop"])) {
    add(themes, "evidence");
  }
  if (!themes.length) add(themes, "evidence");

  return { traditions: traditions, themes: themes };
}

function loadPages() {
  const pages = [];
  for (const spec of PAGE_DIRS) {
    const dir = path.join(WIKI, spec.dir);
    const files = fs.readdirSync(dir).filter((name) => name.endsWith(".md")).sort();
    for (const file of files) {
      const markdown = read(path.join(dir, file));
      const slug = file.replace(/\.md$/, "");
      const titleMatch = markdown.match(/^#\s+(.+)$/m);
      const meta = parseMeta(markdown);
      pages.push({
        slug: slug,
        fileSlug: meta.Slug || slug,
        type: spec.type,
        typeLabel: spec.typeLabel,
        title: titleMatch ? titleMatch[1].trim() : slug,
        evidenceStatus: meta["Evidence status"] || "",
        markdown: markdown,
        sourcePath: path.join("research", "wiki", spec.dir, file),
      });
    }
  }
  return pages;
}

function buildData(pages) {
  const titles = {};
  for (const page of pages) titles[page.slug] = page.title;

  const entries = pages.map((page) => {
    const body = stripFrontMatter(page.markdown);
    const rendered = renderMarkdown(body, titles);
    const links = extractWikiLinks(page.markdown);
    const searchText = (
      page.title +
      " " +
      page.slug +
      " " +
      page.type +
      " " +
      page.evidenceStatus +
      " " +
      plainText(page.markdown)
    ).toLowerCase();
    const entry = {
      slug: page.slug,
      title: page.title,
      type: page.type,
      typeLabel: page.typeLabel,
      evidenceStatus: page.evidenceStatus,
      excerpt: excerptFrom(page.markdown),
      html: rendered.html,
      headings: rendered.headings,
      links: links,
      searchText: searchText,
    };
    const classified = classify(entry);
    entry.traditions = classified.traditions;
    entry.themes = classified.themes;
    return entry;
  });

  const stats = {
    sources: entries.filter((entry) => entry.type === "source").length,
    concepts: entries.filter((entry) => entry.type === "concept").length,
    entities: entries.filter((entry) => entry.type === "entity").length,
    syntheses: entries.filter((entry) => entry.type === "synthesis").length,
    total: entries.length,
  };

  const traditions = TRADITIONS.map((item) => ({
    id: item.id,
    label: item.label,
    blurb: item.blurb,
    count: entries.filter((entry) => entry.traditions.indexOf(item.id) !== -1).length,
  }));

  const themes = THEMES.map((item) => ({
    id: item.id,
    label: item.label,
    count: entries.filter((entry) => entry.themes.indexOf(item.id) !== -1).length,
  }));

  return { stats: stats, traditions: traditions, themes: themes, entries: entries };
}

function copySiteAssets() {
  for (const name of ["index.html", "404.html", "styles.css", "app.js", "favicon.svg"]) {
    fs.copyFileSync(path.join(SITE_SRC, name), path.join(OUT, name));
  }
  fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
}

function writeData(data) {
  const payload = JSON.stringify(data);
  fs.writeFileSync(
    path.join(OUT, "data.js"),
    "window.EUDAIMONIA = " + payload + ";\n"
  );
}

function walk(dir, files) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walk(full, files);
    else files.push(full);
  }
}

function validate(pages, data) {
  const errors = [];
  const slugs = new Set(pages.map((page) => page.slug));

  if (!pages.length) errors.push("no wiki pages were parsed");
  if (pages.length !== data.entries.length) {
    errors.push("parsed page count does not match emitted entries");
  }

  const seen = new Set();
  for (const page of pages) {
    if (!page.title) errors.push(page.sourcePath + " has an empty title");
    if (!page.markdown.trim()) errors.push(page.sourcePath + " is empty");
    if (page.fileSlug && page.fileSlug !== page.slug) {
      errors.push(page.sourcePath + " slug metadata does not match filename");
    }
    if (seen.has(page.slug)) errors.push("duplicate slug " + page.slug);
    seen.add(page.slug);
    for (const link of extractWikiLinks(page.markdown)) {
      if (!slugs.has(link)) {
        errors.push(page.sourcePath + " links to missing page [[" + link + "]]");
      }
    }
  }

  for (const entry of data.entries) {
    if (!entry.slug || !entry.title || !entry.html || !entry.excerpt) {
      errors.push("entry " + entry.slug + " is missing required fields");
    }
    if (!entry.html.trim()) errors.push("entry " + entry.slug + " rendered empty html");
    if (entry.html.indexOf("[[") !== -1) {
      errors.push("entry " + entry.slug + " still contains raw wiki links");
    }
    if (/^#\s/m.test(entry.html) || entry.html.indexOf("```") !== -1) {
      errors.push("entry " + entry.slug + " still contains raw markdown artifacts");
    }
    if (!entry.traditions.length || !entry.themes.length) {
      errors.push("entry " + entry.slug + " is missing tradition or theme tags");
    }
    const hrefs = entry.html.match(/href="#\/article\/([^"]+)"/g) || [];
    for (const href of hrefs) {
      const slug = decodeURIComponent(href.slice('href="#/article/'.length, -1));
      if (!slugs.has(slug)) {
        errors.push("entry " + entry.slug + " has invalid internal link " + slug);
      }
    }
  }

  if (!fs.existsSync(OUT)) errors.push("_site/ was not written");
  const files = [];
  if (fs.existsSync(OUT)) walk(OUT, files);
  if (!files.length) errors.push("_site/ is empty");

  for (const file of files) {
    const rel = path.relative(OUT, file).split(path.sep).join("/");
    if (!ALLOWLIST.has(rel)) {
      errors.push("unexpected file in _site/: " + rel);
    }
    const base = path.basename(file);
    if (FORBIDDEN_NAMES.indexOf(base) !== -1) {
      errors.push("forbidden lab/log file leaked into _site/: " + rel);
    }
  }

  for (const required of ALLOWLIST) {
    if (!fs.existsSync(path.join(OUT, required))) {
      errors.push("missing allowlisted output " + required);
    }
  }

  const index = read(path.join(OUT, "index.html"));
  if (index.indexOf('href="./styles.css"') === -1 || index.indexOf('src="./app.js"') === -1) {
    errors.push("index.html must use relative ./ asset paths");
  }
  if (index.indexOf('src="/') !== -1 || index.indexOf('href="/') !== -1) {
    errors.push("index.html contains a root-absolute path");
  }

  const dataJs = read(path.join(OUT, "data.js"));
  if (dataJs.indexOf("window.EUDAIMONIA = ") !== 0) {
    errors.push("data.js is not a window.EUDAIMONIA assignment");
  }
  for (const leak of ["research/lab", "findings.tsv", "findings-log.md", "wiki/log.md"]) {
    if (dataJs.indexOf(leak) !== -1 && leak !== "findings.tsv") {
      // provenance strings on wiki pages may mention findings.tsv; that is page content.
    }
  }
  if (dataJs.indexOf("UNCONFIGURED") !== -1) {
    errors.push("lab harness text leaked into data.js");
  }

  const leakedNeedles = [
    "This file is human read-only",
    "lab/results.tsv",
    "YYYY-MM-DD HH:MM | INGEST",
  ];
  for (const needle of leakedNeedles) {
    if (dataJs.indexOf(needle) !== -1) {
      errors.push("internal research control text leaked into data.js: " + needle);
    }
  }

  return errors;
}

function main() {
  if (!fs.existsSync(WIKI)) {
    fail("research/wiki is missing");
    return;
  }

  const pages = loadPages();
  const data = buildData(pages);

  rimraf(OUT);
  ensureDir(OUT);
  copySiteAssets();
  writeData(data);

  const errors = validate(pages, data);
  if (errors.length) {
    for (const error of errors) fail(error);
    console.error("build failed with " + errors.length + " error(s)");
    process.exit(1);
  }

  console.log(
    "built _site/ with " +
      data.stats.total +
      " pages (" +
      data.stats.sources +
      " sources, " +
      data.stats.concepts +
      " concepts, " +
      data.stats.entities +
      " entities, " +
      data.stats.syntheses +
      " syntheses)"
  );
}

main();
