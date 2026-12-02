/**
 * Page logic: builds the header, footer and home cards,
 * and handles search, filters, WhatsApp buttons and back-to-top.
 * Settings are in config.js, home details are in js/data.js.
 */
(function () {
  "use strict";

  const NGO = window.NGO;
  const HOMES = window.HOMES;
  // One entry per group of homes: where its data, list and donate number live
  const GROUPS = [
    { key: "old-age", homes: HOMES.oldAge, list: "#old-age-list", donate: NGO.whatsapp.oldAgeDonate },
    { key: "children", homes: HOMES.children, list: "#children-list", donate: NGO.whatsapp.childrenDonate }
  ];

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  /* ---------- Helpers ---------- */

  // Escape text before putting it into HTML
  function esc(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  // Build a WhatsApp link with a pre-typed message
  function whatsappLink(number, message) {
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  }

  // Google Maps links for a home
  function mapQuery(home) {
    return encodeURIComponent(`${home.name} ${home.area} Visakhapatnam`);
  }

  // One "label: value" row of the info block. Empty values are skipped.
  function infoRow(label, valueHtml) {
    return valueHtml ? `<div class="row"><span>${label}</span><div>${valueHtml}</div></div>` : "";
  }

  function initials(name) {
    return name
      .replace(/['’]/g, "")
      .split(" ")
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase();
  }

  /* ---------- Header and footer ---------- */

  function renderHeader() {
    $("#site-header").innerHTML = `
      <div class="container header-bar">
        <a class="brand" href="#top">
          <img src="images/logo.svg" alt="" width="38" height="38" />
          <span>${esc(NGO.name)}</span>
        </a>
        <nav class="nav" aria-label="Sections">
          <a href="#old-age">Old Age Homes</a>
          <a href="#children">Children's Homes</a>
        </nav>
      </div>`;
  }

  function renderFooter() {
    $("#site-footer").innerHTML = `
      <div class="container">
        <strong>${esc(NGO.name)}</strong><br />
        ${esc(NGO.tagline)}<br />
        <a href="mailto:${esc(NGO.email)}">${esc(NGO.email)}</a>
      </div>`;
  }

  /* ---------- Home cards ---------- */

  function renderCard(home, group) {
    const phones = home.phones.map(esc).join(" &middot; ");
    const searchText = [home.name, home.sub, home.area, home.address].join(" ").toLowerCase();

    return `
      <article class="card ${group.key}" data-search="${esc(searchText)}">
        <div class="card-head">
          <div class="badge">${esc(initials(home.name))}</div>
          <div>
            <h3>${esc(home.name)}</h3>
            <div class="sub">${esc(home.sub)} &middot; ${esc(home.area)}</div>
          </div>
        </div>

        <iframe
          loading="lazy"
          title="Map of ${esc(home.name)}"
          src="https://www.google.com/maps?q=${mapQuery(home)}&output=embed"
        ></iframe>

        <div class="card-body">
          <div class="tags">${home.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
          <ul>${home.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>

          <div class="info">
            ${infoRow("Address", esc(home.address))}
            ${infoRow("Phone", phones)}
            ${infoRow("Email", esc(home.email))}
            ${infoRow("Note", esc(home.note))}
          </div>

          <div class="actions">
            <a class="btn" href="${whatsappLink(group.donate, NGO.messages.donate)}"
               target="_blank" rel="noopener">Donate</a>
            <a class="btn btn-outline"
               href="https://www.google.com/maps/search/?api=1&query=${mapQuery(home)}"
               target="_blank" rel="noopener">Directions</a>
          </div>
        </div>
      </article>`;
  }

  function renderLists() {
    GROUPS.forEach((group) => {
      $(group.list).innerHTML = group.homes.map((home) => renderCard(home, group)).join("");
    });
  }

  /* ---------- Search and filter ---------- */

  let activeFilter = "all";

  function applyFilters() {
    const query = $("#search").value.trim().toLowerCase();
    let shown = 0;
    const total = $$(".card").length;

    $$("section[data-group]").forEach((section) => {
      const group = section.dataset.group;
      const groupAllowed = activeFilter === "all" || activeFilter === group;
      let visibleInGroup = 0;

      $$(".card", section).forEach((card) => {
        const match = groupAllowed && card.dataset.search.includes(query);
        card.hidden = !match;
        if (match) visibleInGroup++;
      });

      section.hidden = visibleInGroup === 0;
      shown += visibleInGroup;
    });

    $("#result-count").textContent = `Showing ${shown} of ${total} homes`;
    $("#no-results").hidden = shown !== 0;
  }

  function setupFilters() {
    $("#search").addEventListener("input", applyFilters);
    $$(".chip[data-filter]").forEach((chip) => {
      chip.addEventListener("click", () => {
        activeFilter = chip.dataset.filter;
        $$(".chip[data-filter]").forEach((c) => c.classList.toggle("active", c === chip));
        applyFilters();
      });
    });
    applyFilters();
  }

  /* ---------- Buttons and scrolling ---------- */

  function setupListNgoButton() {
    $("#list-ngo-btn").href = whatsappLink(NGO.whatsapp.listNgo, NGO.messages.listNgo);
  }

  function setupBackToTop() {
    const button = $("#to-top");
    window.addEventListener("scroll", () => {
      button.hidden = window.scrollY < 600;
    });
  }

  /* ---------- Start ---------- */

  renderHeader();
  renderFooter();
  renderLists();
  setupListNgoButton();
  setupFilters();
  setupBackToTop();
})();
