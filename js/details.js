/**
 * Details page (details.html): opens when a home is selected on the home page.
 * The address says what to show:
 *   details.html?type=old-age&id=vanaprastam   old age home
 *   details.html?type=children&id=don-bosco    children's home (same template)
 *   details.html?type=need-help                Need Help (cards in js/cases.js)
 *   details.html?type=workers                  Support Workers (cards in js/workers.js)
 */
(function () {
  "use strict";

  const { $, esc, param, icon, whatsappLink, fill } = window.Site;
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
      anchor: "old-age",
      cover: "images/cover-old-age.jpg"
    },
    children: {
      list: window.HOMES.children,
      number: NGO.whatsapp.childrenDonate,
      categories: NGO.categories.children,
      packages: NGO.packages.children,
      noun: "children",
      back: "Children's Homes",
      anchor: "children",
      cover: "images/cover-children.jpg"
    }
  };

  const type = param("type");
  const isCardPage = type === "need-help" || type === "workers";
  const kind = HOME_TYPES[type] || (isCardPage ? null : HOME_TYPES["old-age"]);
  const home = kind ? P.find(kind.list) : null;

  /* ---------- Need Help: every case is a card on this one page ---------- */
  const rupees = (n) => `&#8377;${Number(n).toLocaleString("en-IN")}`;

  function caseCard(item) {
    const c = item.concerned;
    const number = (c.phone || "").replace(/\D/g, "");
    const message = fill(NGO.messages.talkToConcerned, { contact: c.name, person: item.name, hospital: item.hospital });
    const phone = c.phone ? `<a href="tel:${esc(c.phone.replace(/\s/g, ""))}">${esc(c.phone)}</a>` : "";
    const bank = P.bankBlock(item);
    const talk = number
      ? `<div class="actions"><a class="btn" target="_blank" rel="noopener" href="${whatsappLink(number, message)}">Talk to concerned person</a></div>`
      : "";

    return `
      <article class="card case-card">
        <img class="case-photo" src="${esc(item.photo || "images/patient.svg")}" alt="Photo of ${esc(item.name)}" loading="lazy" />
        <div class="card-head">
          <div>
            <h3>${esc(item.name)}</h3>
            <div class="sub">${esc(item.hospital)} &middot; ${esc(item.area)}</div>
          </div>
        </div>
        <div class="card-body">
          <p>${esc(item.situation)}</p>

          <p class="callout"><span>Amount needed</span><strong>${rupees(item.needed)}</strong></p>

          <div class="info">
            ${P.row("Concerned person", esc(`${c.name} (${c.relation})`))}
            ${P.row("Phone", phone)}
          </div>

          ${bank ? `<details class="bank-details"><summary>Bank details</summary>${bank}</details>` : ""}

          ${talk}
        </div>
      </article>`;
  }

  function renderNeedHelp() {
    return `
      <section class="banner">
        <div class="container">
          <p class="crumb"><a href="index.html">&larr; Home</a></p>
          <h1>Need Help</h1>
          <p>People who are hospitalized and need assistance.</p>
        </div>
      </section>

      <div class="container">
        <p class="test-note">These cases are test data and will be replaced with real, verified ones.</p>
        <div class="cards case-cards">${window.CASES.map(caseCard).join("")}</div>
      </div>`;
  }

  /* ---------- Support Workers: every worker is a card, filtered by group ---------- */
  const GROUPS = [
    { key: "all", label: "All" },
    { key: "community", label: "Community workers" },
    { key: "staff", label: "Home staff" }
  ];

  // The home a worker is linked to (looked up in js/data.js)
  const allHomes = [...window.HOMES.oldAge, ...window.HOMES.children];
  const homeOf = (worker) => allHomes.find((h) => h.id === worker.homeId);

  // WhatsApp number of a home: its own WhatsApp, else its first mobile number.
  // Returns "" when it only has a landline.
  function homeNumber(home) {
    const clean = (value) => String(value || "").replace(/\D/g, "");
    const normalise = (digits) => (digits.length === 10 ? `91${digits}` : digits);
    const candidates = [home.whatsapp, ...(home.phones || [])].map((v) => normalise(clean(v)));
    return candidates.find((n) => /^91[6-9]\d{9}$/.test(n)) || "";
  }

  function workerCard(worker) {
    const home = homeOf(worker);
    const number = home ? homeNumber(home) : "";
    const message = home
      ? fill(NGO.messages.contactHome, { home: home.name, worker: worker.name, role: worker.role })
      : "";
    const contact = number
      ? `<div class="actions"><a class="btn" target="_blank" rel="noopener" href="${whatsappLink(number, message)}">Contact the home</a></div>`
      : "";

    return `
      <article class="card case-card" data-group="${esc(worker.group)}">
        <img class="case-photo" src="${esc(worker.photo || "images/patient.svg")}" alt="Photo of ${esc(worker.name)}" loading="lazy" />
        <div class="card-head">
          <div>
            <h3>${esc(worker.name)}</h3>
            <div class="sub">${esc(worker.role)}${home ? ` &middot; ${esc(home.name)}` : ""}</div>
          </div>
        </div>
        <div class="card-body">
          <p>${esc(worker.situation)}</p>
          <p class="callout"><span>${esc(worker.help.kind)}</span><strong class="callout-text">${esc(worker.help.text)}</strong></p>
          ${contact}
        </div>
      </article>`;
  }

  function renderWorkers() {
    const filters = GROUPS.map(
      (g, i) => `<button class="filter" type="button" data-filter="${g.key}" aria-pressed="${i === 0}">${esc(g.label)}</button>`
    ).join("");

    return `
      <section class="banner">
        <div class="container">
          <p class="crumb"><a href="index.html">&larr; Home</a></p>
          <h1>Support Workers</h1>
          <p>Community workers and home staff who can be supported.</p>
        </div>
      </section>

      <div class="container">
        <p class="test-note">These workers are test data and will be replaced with real, verified ones.</p>
        <div class="filters" role="group" aria-label="Show">${filters}</div>
        <div class="cards case-cards">${window.WORKERS.map(workerCard).join("")}</div>
      </div>`;
  }

  // Show only the cards of the chosen group
  function setupFilters() {
    const buttons = Array.from(page.querySelectorAll(".filter"));
    const cards = Array.from(page.querySelectorAll(".case-card"));
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
        cards.forEach((card) => {
          card.hidden = button.dataset.filter !== "all" && card.dataset.group !== button.dataset.filter;
        });
      });
    });
  }

  /* ---------- Home details (one template for every home) ---------- */
  // Photo header and facts strip, then about and contact on the left,
  // a "Support this home" card on the right.
  function renderHome(home, kind) {
    const cover = (home.photos && home.photos[0]) || kind.cover;

    return `
      <section class="banner detail" style="background-image: linear-gradient(90deg, rgba(15, 45, 43, 0.92) 0%, rgba(15, 45, 43, 0.7) 50%, rgba(15, 45, 43, 0.15) 100%), url('${esc(cover)}')">
        <div class="container">
          <p class="crumb"><a href="index.html#${kind.anchor}">&larr; ${esc(kind.back)}</a></p>
          <h1>${esc(home.name)}</h1>
          <p>${esc(home.sub)}</p>
        </div>
      </section>

      <div class="container">
        ${P.facts(home, kind.noun)}

        <div class="layout">
          <div class="main-col">
            <section>
              <h2>About this home</h2>
              ${P.tags(home)}
              ${P.points(home)}
              ${P.photos(home)}
              ${P.bankBlock(home)}
            </section>
            <section>
              <h2>Contact and location</h2>
              <div class="info">${P.infoRows(home)}</div>
              ${P.map(home)}
            </section>
          </div>

          <aside class="donate-card">
            <h2>Support this home</h2>
            ${P.packageRows(kind.packages, kind.number, home)}
            <h3>Or give something specific</h3>
            ${P.itemLinks(kind.categories, kind.number, home)}
          </aside>
        </div>
      </div>`;
  }

  /* ---------- "Support this home" card stays in the middle of the screen ---------- */
  // Pinned vertically centred below the page header while scrolling. When the
  // card is taller than the screen it scrolls normally, so nothing is cut off.
  const HEADER_GAP = 76;

  function centreDonateCard() {
    const card = $(".donate-card");
    if (!card) return;
    const room = window.innerHeight - HEADER_GAP - 16;
    const fits = card.offsetHeight <= room && window.innerWidth > 900;
    card.style.position = fits ? "sticky" : "static";
    card.style.top = `${Math.max(HEADER_GAP, (window.innerHeight - card.offsetHeight) / 2)}px`;
  }

  /* ---------- Start ---------- */

  if (type === "need-help") {
    document.title = `Need Help – ${NGO.name}`;
    page.innerHTML = renderNeedHelp();
    return;
  }

  if (type === "workers") {
    document.title = `Support Workers – ${NGO.name}`;
    page.innerHTML = renderWorkers();
    setupFilters();
    return;
  }

  if (!home) {
    page.innerHTML = P.notFound();
    return;
  }

  document.title = `${home.name} – ${NGO.name}`;
  page.innerHTML = renderHome(home, kind);
  centreDonateCard();
  window.addEventListener("resize", centreDonateCard);
})();
