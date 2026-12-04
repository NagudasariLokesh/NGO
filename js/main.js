/**
 * Shared page logic, used by both pages (index.html and details.html):
 * header, footer, WhatsApp buttons and back-to-top.
 * Settings are in config.js.
 */
(function () {
  "use strict";

  const NGO = window.NGO;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  /* ---------- Helpers (also used by the other scripts) ---------- */

  // Escape text before putting it into HTML
  function esc(text) {
    const div = document.createElement("div");
    div.textContent = text == null ? "" : text;
    return div.innerHTML;
  }

  // Build a WhatsApp link with a pre-typed message
  function whatsappLink(number, message) {
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  }

  // Fill {placeholders} in a message, e.g. fill(NGO.messages.donateTo, { item, home })
  function fill(template, values) {
    return template.replace(/\{(\w+)\}/g, (_, key) => values[key] || "");
  }

  // Read a value from the page address, e.g. ?id=vanaprastam
  function param(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  // Inline SVG icon from js/icons.js
  function icon(name) {
    return `<svg class="icon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor"
      stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${window.ICONS[name] || ""}</svg>`;
  }

  window.Site = { $, esc, whatsappLink, fill, param, icon };

  /* ---------- Header and footer ---------- */

  const NAV = [
    { label: "Home", href: "index.html", page: "index" },
    { label: "Old Age Homes", href: "index.html#old-age" },
    { label: "Children's Homes", href: "index.html#children" },
    { label: "Need Help", href: "details.html?type=need-help" },
    { label: "Support Workers", href: "details.html?type=workers" }
  ];

  function renderHeader() {
    const current = document.body.dataset.page;
    const links = NAV.map((item) => {
      const active = item.page === current ? ' aria-current="page"' : "";
      return `<a href="${item.href}"${active}>${esc(item.label)}</a>`;
    }).join("");

    $("#site-header").innerHTML = `
      <div class="container header-bar">
        <a class="brand" href="index.html">
          <img src="images/logo.svg" alt="" width="38" height="38" />
          <span>${esc(NGO.name)}</span>
        </a>
        <nav class="nav" aria-label="Main">${links}</nav>
      </div>`;
  }

  function renderFooter() {
    const links = NAV.map((item) => `<li><a href="${item.href}">${esc(item.label)}</a></li>`).join("");
    $("#site-footer").innerHTML = `
      <div class="container footer-grid">
        <div>
          <strong class="footer-name">${esc(NGO.name)}</strong>
          <p>${esc(NGO.tagline)}</p>
        </div>
        <div>
          <strong>Explore</strong>
          <ul>${links}</ul>
        </div>
        <div>
          <strong>Contact</strong>
          <p><a href="mailto:${esc(NGO.email)}">${esc(NGO.email)}</a></p>
        </div>
      </div>`;
  }

  /* ---------- Buttons ---------- */

  // Any element with data-wa="<number key>" and data-msg="<message key>"
  // becomes a WhatsApp link, e.g. data-wa="needHelp" data-msg="contactNeedHelp"
  function setupWhatsappButtons() {
    $$("[data-wa]").forEach((el) => {
      const message = el.dataset.msg.split(".").reduce((obj, key) => obj[key], NGO.messages);
      el.href = whatsappLink(NGO.whatsapp[el.dataset.wa], message);
      el.target = "_blank";
      el.rel = "noopener";
    });
    $$("[data-email]").forEach((el) => {
      el.href = `mailto:${NGO.email}`;
    });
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
  setupWhatsappButtons();
  setupBackToTop();
})();
