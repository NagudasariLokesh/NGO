/**
 * Details page (details.html): opens when a home is selected on the home page.
 * The address says what to show:
 *   details.html?type=old-age&id=vanaprastam   old age home
 *   details.html?type=children&id=don-bosco    children's home (same template)
 *   details.html?type=need-help                Need Help (content to be added later)
 *   details.html?type=workers                  Support Workers (content to be added later)
 */
(function () {
  "use strict";

  const { $, esc, param, icon } = window.Site;
  const P = window.HomeParts;
  const NGO = window.NGO;
  const page = $("#detail");

  // The two kinds of home use one page template. Only this data differs.
  const HOME_TYPES = {
    "old-age": {
      list: window.HOMES.oldAge,
      number: NGO.whatsapp.oldAgeDonate,
      categories: NGO.categories.oldAge,
      packages: NGO.packages.oldAge,
      noun: "residents",
      back: "Old Age Homes",
      anchor: "old-age"
    },
    children: {
      list: window.HOMES.children,
      number: NGO.whatsapp.childrenDonate,
      categories: NGO.categories.children,
      packages: NGO.packages.children,
      noun: "children",
      back: "Children's Homes",
      anchor: "children"
    }
  };

  // Need Help and Support Workers (placeholders for now)
  const PLACEHOLDERS = {
    "need-help": { title: "Need Help", text: "People who are hospitalized and need assistance." },
    workers: { title: "Support Workers", text: "Find ways to support workers." }
  };

  const type = param("type");
  const kind = HOME_TYPES[type] || (PLACEHOLDERS[type] ? null : HOME_TYPES["old-age"]);
  const home = kind ? P.find(kind.list) : null;

  /* ---------- Placeholder pages ---------- */

  function renderPlaceholder(info) {
    return `
      <section class="banner">
        <div class="container">
          <p class="crumb"><a href="index.html">&larr; Home</a></p>
          <h1>${esc(info.title)}</h1>
          <p>${esc(info.text)}</p>
        </div>
      </section>

      <div class="container">
        <p class="empty">This page is coming soon.</p>
      </div>`;
  }

  /* ---------- Home details (one template for every home) ---------- */
  // Banner and a strip of key facts, then three tabs: Overview, Donate and Contact.
  function renderHome(home, kind) {
    const helpCards = kind.categories
      .map(
        (category) => `
        <a class="help-card" target="_blank" rel="noopener"
           href="${P.donateUrl(kind.number, category, home)}">
          <span class="icon-badge">${icon(category.icon)}</span>
          <strong>${esc(category.label)}</strong>
          <span class="muted">${esc(category.text)}</span>
          <span class="help-go">Donate &rarr;</span>
        </a>`
      )
      .join("");

    return `
      <section class="banner detail">
        <div class="container">
          <p class="crumb"><a href="index.html#${kind.anchor}">&larr; ${esc(kind.back)}</a></p>
          <h1>${esc(home.name)}</h1>
          <p>${esc(home.sub)}</p>
        </div>
      </section>

      <div class="container">
        ${P.facts(home, kind.noun)}

        <div class="tabs" role="tablist" aria-label="Home details">
          <button class="tab" role="tab" id="tab-overview" aria-controls="panel-overview" aria-selected="true">Overview</button>
          <button class="tab tab-donate" role="tab" id="tab-donate" aria-controls="panel-donate" aria-selected="false" tabindex="-1">Donate</button>
          <button class="tab" role="tab" id="tab-contact" aria-controls="panel-contact" aria-selected="false" tabindex="-1">Contact</button>
        </div>

        <section class="tab-panel" role="tabpanel" id="panel-overview" aria-labelledby="tab-overview">
          <h2>About this home</h2>
          ${P.tags(home)}
          ${P.points(home)}
          ${P.photos(home)}
          ${P.bankBlock(home)}
        </section>

        <section class="tab-panel" role="tabpanel" id="panel-donate" aria-labelledby="tab-donate" hidden>
          <h2>Ways to help</h2>
          <div class="help-grid">${helpCards}</div>
          <h2>Donation packages</h2>
          ${P.packageCards(kind.packages, kind.number, home)}
        </section>

        <section class="tab-panel" role="tabpanel" id="panel-contact" aria-labelledby="tab-contact" hidden>
          <h2>Contact and location</h2>
          <div class="info">${P.infoRows(home)}</div>
          ${P.map(home)}
        </section>
      </div>`;
  }

  // Show one tab at a time. Arrow keys move between tabs.
  function setupTabs() {
    const tabs = Array.from(page.querySelectorAll(".tab"));
    function select(tab) {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
    }
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(tab));
      tab.addEventListener("keydown", (event) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
        if (!step) return;
        const next = tabs[(i + step + tabs.length) % tabs.length];
        select(next);
        next.focus();
      });
    });
  }

  /* ---------- Start ---------- */

  if (PLACEHOLDERS[type]) {
    document.title = `${PLACEHOLDERS[type].title} – ${NGO.name}`;
    page.innerHTML = renderPlaceholder(PLACEHOLDERS[type]);
    return;
  }

  if (!home) {
    page.innerHTML = P.notFound();
    return;
  }

  document.title = `${home.name} – ${NGO.name}`;
  page.innerHTML = renderHome(home, kind);
  setupTabs();
})();
