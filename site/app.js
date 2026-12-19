(function () {
  "use strict";

  var data = window.EUDAIMONIA;
  var main = document.getElementById("main");
  var nav = document.getElementById("site-nav");
  var toggle = document.querySelector(".nav-toggle");

  if (!data || !Array.isArray(data.entries)) {
    main.innerHTML =
      "<p class='empty'>The wiki data file did not load. Rebuild with <code>node scripts/build.js</code>.</p>";
    return;
  }

  var bySlug = Object.create(null);
  data.entries.forEach(function (entry) {
    bySlug[entry.slug] = entry;
  });

  var THEN_VS_NOW = [
    "eudaimonia",
    "hedonic-and-eudaimonic-approaches",
    "hedonic-enjoyment",
    "personal-expressiveness",
    "psychological-well-being",
    "subjective-well-being",
    "life-satisfaction",
    "emotional-well-being-and-income",
    "hedonic-treadmill",
    "ryan-deci-2001",
    "ryff-1989",
    "waterman-1993",
    "kahneman-deaton-2010",
    "diener-1984",
    "diener-emmons-larsen-griffin-1985",
    "hedonic-and-eudaimonic-well-being-ryan-deci-2001",
    "personal-expressiveness-and-hedonic-enjoyment",
    "psychological-well-being-ryff-1989",
    "income-emotional-well-being-life-evaluation",
  ];

  var OVERVIEW_LINKS = [
    "eudaimonia",
    "activity-of-soul-according-to-virtue",
    "complete-life",
    "external-goods",
    "virtue-sufficiency",
    "human-good-nicomachean-ethics-i-7",
    "complete-happiness-nicomachean-ethics-x",
    "stoic-end-and-aristotelian-external-goods",
    "justice-and-living-well",
    "pleasure-as-the-end",
  ];

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function parseHash() {
    var raw = (window.location.hash || "#/").replace(/^#/, "");
    if (!raw || raw === "/") return { name: "home" };
    var parts = raw.split("/").filter(Boolean).map(decodeURIComponent);
    if (parts[0] === "article" && parts[1]) {
      return { name: "article", slug: parts[1], heading: parts[2] || "" };
    }
    if (parts[0] === "browse") {
      return { name: "browse", query: parts[1] ? decodeURIComponent(parts[1]) : "" };
    }
    if (parts[0] === "tradition" && parts[1]) {
      return { name: "browse", tradition: parts[1] };
    }
    if (parts[0] === "theme" && parts[1]) {
      return { name: "browse", theme: parts[1] };
    }
    if (
      [
        "overview",
        "thinkers",
        "concepts",
        "then-vs-now",
        "sources",
        "syntheses",
      ].indexOf(parts[0]) !== -1
    ) {
      return { name: parts[0] };
    }
    if (bySlug[parts[0]]) return { name: "article", slug: parts[0] };
    return { name: "missing", path: raw };
  }

  function setNav(name) {
    var links = document.querySelectorAll(".site-nav a");
    for (var i = 0; i < links.length; i += 1) {
      var current = links[i].getAttribute("data-nav") === name;
      if (current) links[i].setAttribute("aria-current", "page");
      else links[i].removeAttribute("aria-current");
    }
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }

  function chip(label, href) {
    if (href) {
      return (
        '<a class="chip" href="' +
        href +
        '">' +
        escapeHtml(label) +
        "</a>"
      );
    }
    return '<span class="chip">' + escapeHtml(label) + "</span>";
  }

  function statusBadge(status) {
    var text = status || "unspecified";
    var kind = "mixed";
    var upper = text.toUpperCase();
    if (upper.indexOf("CONTESTED") !== -1) kind = "contested";
    else if (upper.indexOf("KEEP") !== -1 && upper.indexOf("DROP") === -1)
      kind = "keep";
    else if (upper.indexOf("DROP") !== -1 && upper.indexOf("KEEP") === -1)
      kind = "drop";
    return (
      '<span class="badge ' +
      kind +
      '">' +
      escapeHtml(text) +
      "</span>"
    );
  }

  function entryCard(entry) {
    return (
      '<a class="card" href="#/article/' +
      encodeURIComponent(entry.slug) +
      '">' +
      '<div class="meta-row">' +
      chip(entry.typeLabel) +
      chip(entry.traditions[0] ? labelFor(data.traditions, entry.traditions[0]) : "Wiki") +
      "</div>" +
      "<h3>" +
      escapeHtml(entry.title) +
      "</h3>" +
      "<p>" +
      escapeHtml(entry.excerpt) +
      "</p>" +
      "</a>"
    );
  }

  function labelFor(list, id) {
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].id === id) return list[i].label;
    }
    return id;
  }

  function renderHome() {
    var stats = data.stats;
    var featured = [
      "eudaimonia",
      "aristotle",
      "virtue-sufficiency",
      "hedonic-and-eudaimonic-approaches",
      "subjective-well-being",
      "comparison-income",
    ]
      .map(function (slug) {
        return bySlug[slug];
      })
      .filter(Boolean);

    main.innerHTML =
      '<section class="hero">' +
      "<div>" +
      '<p class="kicker">εὐδαιμονία</p>' +
      "<h1>Flourishing, kept distinct from a mood.</h1>" +
      '<p class="lede">In Aristotle’s <em>Nicomachean Ethics</em>, eudaimonia is the highest human good: activity of the soul in accordance with virtue, over a complete life. Plato, the Stoics, and Epicurus argue about what that life requires. Modern psychology and ordinary speech often use “happiness” for pleasant feeling, life satisfaction, or subjective well-being. This reader keeps those vocabularies side by side, with the wiki’s locators and claim statuses intact.</p>' +
      '<form class="search-hero" action="#/browse" id="home-search">' +
      '<input id="home-q" type="search" name="q" placeholder="Search thinkers, claims, locators…" autocomplete="off" />' +
      '<button type="submit">Search</button>' +
      "</form>" +
      "</div>" +
      '<aside class="hero-panel">' +
      "<h2>The wiki at a glance</h2>" +
      '<ul class="stat-list">' +
      "<li><strong>" +
      stats.entities +
      "</strong><span>Thinkers &amp; authors</span></li>" +
      "<li><strong>" +
      stats.concepts +
      "</strong><span>Concepts</span></li>" +
      "<li><strong>" +
      stats.sources +
      "</strong><span>Sources</span></li>" +
      "<li><strong>" +
      stats.syntheses +
      "</strong><span>Syntheses</span></li>" +
      "</ul>" +
      "</aside>" +
      "</section>" +
      '<div class="section-head"><h2>Read by section</h2></div>' +
      '<div class="grid">' +
      sectionCard("#/overview", "Overview", "What eudaimonia means here, and why “happiness” is a risky translation.") +
      sectionCard("#/thinkers", "Key thinkers", "Aristotle first, then Plato, the Stoics, Epicurus, and the modern authors in the wiki.") +
      sectionCard("#/concepts", "Core concepts", "Virtue, a complete life, external goods, and the later measures of well-being.") +
      sectionCard("#/then-vs-now", "Then vs now", "Greek flourishing beside hedonic enjoyment, life satisfaction, and subjective well-being.") +
      sectionCard("#/sources", "Sources", "Primary texts, ancient reports, and the papers opened for each claim.") +
      sectionCard("#/syntheses", "Syntheses", "Question-led pages that keep both sides of a contested or dropped claim.") +
      "</div>" +
      '<div class="section-head"><h2>Traditions in this wiki</h2><a href="#/browse">Browse all</a></div>' +
      '<div class="grid">' +
      data.traditions
        .map(function (item) {
          return (
            '<a class="card" href="#/tradition/' +
            encodeURIComponent(item.id) +
            '"><div class="meta-row">' +
            chip(item.count + " pages") +
            "</div><h3>" +
            escapeHtml(item.label) +
            "</h3><p>" +
            escapeHtml(item.blurb) +
            "</p></a>"
          );
        })
        .join("") +
      "</div>" +
      '<div class="section-head"><h2>Start here</h2></div>' +
      '<div class="grid">' +
      featured.map(entryCard).join("") +
      "</div>";

    var form = document.getElementById("home-search");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var q = document.getElementById("home-q").value.trim();
      window.location.hash = q ? "#/browse/" + encodeURIComponent(q) : "#/browse";
    });
  }

  function sectionCard(href, title, text) {
    return (
      '<a class="card" href="' +
      href +
      '"><h3>' +
      escapeHtml(title) +
      "</h3><p>" +
      escapeHtml(text) +
      "</p></a>"
    );
  }

  function renderOverview() {
    main.innerHTML =
      '<article class="prose-page">' +
      '<p class="kicker">Overview</p>' +
      "<h1>What eudaimonia means on this site</h1>" +
      "<p>Eudaimonia is not treated here as a synonym for feeling happy. The wiki records Aristotle’s human-good sentence in <em>Nicomachean Ethics</em> I.7, the complete-life clause that follows it, and the later ranking of contemplation in Book X. It also records Plato’s conclusion in <em>Republic</em> I that the just person is happy, the Stoic end reported by Diogenes Laertius, and Epicurus on pleasure as the beginning and end of the blessed life.</p>" +
      "<p>Those Greek arguments sit beside modern work that separates hedonic enjoyment from eudaimonic well-being, and beside survey measures of life satisfaction and subjective well-being. Later wiki pages follow those measures into unemployment, comparison income, redistribution, schooling subsidies, and the cost of business cycles. Each page keeps the claim wording, the locator, and the wiki status.</p>" +
      '<div class="note"><p>Stanford Encyclopedia pages in the wiki are locators only. A KEEP status marks a claim reopened against a primary text or a peer-reviewed results section. DROP and CONTESTED rows stay on the page so the disagreement remains visible.</p></div>' +
      "<h2>Pages that carry the argument</h2>" +
      '<div class="grid two">' +
      OVERVIEW_LINKS.map(function (slug) {
        return bySlug[slug] ? entryCard(bySlug[slug]) : "";
      }).join("") +
      "</div>" +
      "</article>";
  }

  function renderThenVsNow() {
    main.innerHTML =
      '<article class="prose-page">' +
      '<p class="kicker">Then vs now</p>' +
      "<h1>Greek flourishing beside modern happiness</h1>" +
      "<p>The older question is what a complete human life is for. The later literature asks how people feel, how they evaluate their lives, and which psychological needs a life expresses. Ryan and Deci distinguish hedonic and eudaimonic approaches. Ryff operationalizes psychological well-being in six dimensions. Waterman contrasts personal expressiveness with hedonic enjoyment. Kahneman and Deaton separate emotional well-being from life evaluation as income rises. Diener’s Satisfaction With Life Scale measures a judgment, not a mood and not eudaimonia.</p>" +
      "<p>The pages below keep those distinctions, including the dropped readings that collapse one vocabulary into another.</p>" +
      '<div class="grid two">' +
      THEN_VS_NOW.map(function (slug) {
        return bySlug[slug] ? entryCard(bySlug[slug]) : "";
      }).join("") +
      "</div>" +
      "</article>";
  }

  function filteredEntries(state) {
    var q = (state.q || "").trim().toLowerCase();
    return data.entries.filter(function (entry) {
      if (state.section && entry.type !== state.section) return false;
      if (state.tradition && entry.traditions.indexOf(state.tradition) === -1)
        return false;
      if (state.theme && entry.themes.indexOf(state.theme) === -1) return false;
      if (!q) return true;
      return entry.searchText.indexOf(q) !== -1;
    });
  }

  function renderBrowse(preset) {
    var state = {
      q: preset.q || "",
      section: preset.section || "",
      tradition: preset.tradition || "",
      theme: preset.theme || "",
    };

    function draw() {
      var results = filteredEntries(state);
      var list = document.getElementById("result-list");
      var count = document.getElementById("result-count");
      count.textContent =
        results.length +
        (results.length === 1 ? " page" : " pages") +
        (state.q ? " matching “" + state.q + "”" : "");
      if (!results.length) {
        list.innerHTML =
          '<p class="empty">No pages match those filters. Clear the search or choose another tradition.</p>';
        return;
      }
      list.innerHTML = results.map(entryCard).join("");
    }

    main.innerHTML =
      '<div class="section-head"><h1>' +
      escapeHtml(preset.title || "Browse the wiki") +
      "</h1></div>" +
      (preset.intro ? "<p class='lede'>" + escapeHtml(preset.intro) + "</p>" : "") +
      '<div class="browse-layout">' +
      '<form class="filters" id="filters">' +
      "<h2>Filter</h2>" +
      '<label class="field">Search<input id="filter-q" type="search" value="' +
      escapeHtml(state.q) +
      '" placeholder="Title, claim, locator…" /></label>' +
      '<label class="field">Section<select id="filter-section">' +
      option("", "All sections", state.section) +
      option("entity", "Thinkers", state.section) +
      option("concept", "Concepts", state.section) +
      option("source", "Sources", state.section) +
      option("synthesis", "Syntheses", state.section) +
      "</select></label>" +
      '<label class="field">Tradition<select id="filter-tradition">' +
      option("", "All traditions", state.tradition) +
      data.traditions
        .map(function (item) {
          return option(item.id, item.label, state.tradition);
        })
        .join("") +
      "</select></label>" +
      '<label class="field">Theme<select id="filter-theme">' +
      option("", "All themes", state.theme) +
      data.themes
        .map(function (item) {
          return option(item.id, item.label, state.theme);
        })
        .join("") +
      "</select></label>" +
      "</form>" +
      "<div>" +
      '<p class="result-count" id="result-count"></p>' +
      '<div class="grid two" id="result-list"></div>' +
      "</div>" +
      "</div>";

    document.getElementById("filter-q").addEventListener("input", function (event) {
      state.q = event.target.value;
      draw();
    });
    document.getElementById("filter-section").addEventListener("change", function (event) {
      state.section = event.target.value;
      draw();
    });
    document
      .getElementById("filter-tradition")
      .addEventListener("change", function (event) {
        state.tradition = event.target.value;
        draw();
      });
    document.getElementById("filter-theme").addEventListener("change", function (event) {
      state.theme = event.target.value;
      draw();
    });
    draw();
    if (preset.focusSearch) document.getElementById("filter-q").focus();
  }

  function option(value, label, current) {
    return (
      '<option value="' +
      escapeHtml(value) +
      '"' +
      (value === current ? " selected" : "") +
      ">" +
      escapeHtml(label) +
      "</option>"
    );
  }

  function renderArticle(slug, heading) {
    var entry = bySlug[slug];
    if (!entry) {
      renderMissing(slug);
      return;
    }
    document.title = entry.title + " — Eudaimonia";
    var related = (entry.links || [])
      .map(function (linkSlug) {
        return bySlug[linkSlug];
      })
      .filter(Boolean);

    main.innerHTML =
      '<article class="article-shell">' +
      '<div class="article-body">' +
      '<p class="kicker">' +
      escapeHtml(entry.typeLabel) +
      "</p>" +
      "<h1>" +
      escapeHtml(entry.title) +
      "</h1>" +
      '<div class="meta-row">' +
      statusBadge(entry.evidenceStatus) +
      entry.traditions
        .map(function (id) {
          return chip(labelFor(data.traditions, id));
        })
        .join("") +
      entry.themes
        .map(function (id) {
          return chip(labelFor(data.themes, id));
        })
        .join("") +
      "</div>" +
      entry.html +
      "</div>" +
      '<aside>' +
      '<div class="toc"><strong>On this page</strong>' +
      tocHtml(entry.headings) +
      "</div>" +
      (related.length
        ? '<div class="related"><strong>Linked pages</strong><ul>' +
          related
            .map(function (item) {
              return (
                '<li><a href="#/article/' +
                encodeURIComponent(item.slug) +
                '">' +
                escapeHtml(item.title) +
                "</a></li>"
              );
            })
            .join("") +
          "</ul></div>"
        : "") +
      "</aside>" +
      "</article>";

    if (heading) {
      var target = document.getElementById(heading);
      if (target) target.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }

  function tocHtml(headings) {
    if (!headings || !headings.length) return "<p>No subsections.</p>";
    return (
      "<ol>" +
      headings
        .map(function (item) {
          return (
            '<li><a href="#/article/' +
            encodeURIComponent(parseHash().slug) +
            "/" +
            encodeURIComponent(item.id) +
            '">' +
            escapeHtml(item.text) +
            "</a></li>"
          );
        })
        .join("") +
      "</ol>"
    );
  }

  function renderMissing(path) {
    document.title = "Not found — Eudaimonia";
    main.innerHTML =
      '<article class="prose-page"><p class="kicker">Not found</p><h1>No wiki page matches this link.</h1><p>Nothing in the reader is filed under <code>' +
      escapeHtml(path) +
      '</code>. Return to <a href="#/browse">browse</a> or the <a href="#/">home page</a>.</p></article>';
  }

  function render() {
    var route = parseHash();
    document.title = "Eudaimonia — flourishing, then and now";
    if (route.name === "home") {
      setNav("home");
      renderHome();
    } else if (route.name === "overview") {
      setNav("overview");
      renderOverview();
    } else if (route.name === "then-vs-now") {
      setNav("then-vs-now");
      renderThenVsNow();
    } else if (route.name === "thinkers") {
      setNav("thinkers");
      renderBrowse({
        title: "Thinkers and authors",
        intro:
          "Ancient figures and the modern authors whose papers the wiki opened.",
        section: "entity",
      });
    } else if (route.name === "concepts") {
      setNav("concepts");
      renderBrowse({
        title: "Concepts",
        intro: "The named ideas that hold the claims together.",
        section: "concept",
      });
    } else if (route.name === "sources") {
      setNav("sources");
      renderBrowse({
        title: "Sources",
        intro: "Texts and papers, with the locators recorded on each claim.",
        section: "source",
      });
    } else if (route.name === "syntheses") {
      setNav("syntheses");
      renderBrowse({
        title: "Syntheses",
        intro: "Question-led pages that gather claims, dissents, and drops.",
        section: "synthesis",
      });
    } else if (route.name === "browse") {
      setNav("browse");
      renderBrowse({
        q: route.query || "",
        tradition: route.tradition || "",
        theme: route.theme || "",
        focusSearch: false,
      });
    } else if (route.name === "article") {
      setNav("");
      renderArticle(route.slug, route.heading);
    } else {
      setNav("");
      renderMissing(route.path || "");
    }
  }

  var skip = document.getElementById("skip-link");
  if (skip) {
    skip.addEventListener("click", function (event) {
      event.preventDefault();
      main.focus();
    });
  }

  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "/" && event.target === document.body) {
      event.preventDefault();
      window.location.hash = "#/browse";
    }
  });

  window.addEventListener("hashchange", render);
  if (!window.location.hash) window.location.hash = "#/";
  else render();
})();
