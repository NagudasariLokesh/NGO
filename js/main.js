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

  function renderHeader() {
    $("#site-header").innerHTML = `
      <div class="container header-bar">
        <a class="brand" href="index.html">
          <img src="images/logo.svg" alt="" width="38" height="38" />
          <span>${esc(NGO.name)}</span>
        </a>
      </div>`;
  }

  // Floating Share button (bottom-right of every page)
  function renderShare() {
    const box = document.createElement("div");
    box.className = "share";
    box.innerHTML = `
      <div class="share-menu" id="share-menu" hidden>
        <a id="share-whatsapp" target="_blank" rel="noopener">${icon("chat")} WhatsApp</a>
        <button type="button" id="share-copy">${icon("link")} Copy link</button>
      </div>
      <button class="share-btn" id="share-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-label="Share this page">
        ${icon("share")}
      </button>`;
    document.body.appendChild(box);
  }

  function renderFooter() {
    $("#site-footer").innerHTML = `
      <div class="container footer-grid">
        <div>
          <strong class="footer-name">${esc(NGO.name)}</strong>
          <p>${esc(NGO.tagline)}</p>
        </div>
        <div>
          <strong>Contact</strong>
          <p><a href="mailto:${esc(NGO.email)}">${esc(NGO.email)}</a></p>
        </div>
      </div>`;
  }

  /* ---------- Buttons ---------- */

  // Any element with data-wa="<number key>" and data-msg="<message key>"
  // becomes a WhatsApp link, e.g. data-wa="listNgo" data-msg="listNgo"
  function setupWhatsappButtons() {
    $$("[data-wa]").forEach((el) => {
      el.href = whatsappLink(NGO.whatsapp[el.dataset.wa], NGO.messages[el.dataset.msg]);
      el.target = "_blank";
      el.rel = "noopener";
    });
  }

  /* ---------- Share ---------- */

  // Opens the device's own share sheet when it exists (most phones).
  // Otherwise shows a small menu with WhatsApp and Copy link.
  function setupShare() {
    const button = $("#share-btn");
    const menu = $("#share-menu");
    const copyButton = $("#share-copy");

    const setMenu = (open) => {
      menu.hidden = !open;
      button.setAttribute("aria-expanded", String(open));
    };

    button.addEventListener("click", async () => {
      const url = window.location.href;
      if (navigator.share) {
        try {
          await navigator.share({ title: document.title, text: NGO.shareText, url });
        } catch (error) {
          // The visitor closed the share sheet. Nothing to do.
        }
        return;
      }
      $("#share-whatsapp").href = `https://wa.me/?text=${encodeURIComponent(`${NGO.shareText} ${url}`)}`;
      setMenu(menu.hidden);
    });

    copyButton.addEventListener("click", async () => {
      const url = window.location.href;
      try {
        await navigator.clipboard.writeText(url);
        copyButton.lastChild.textContent = " Link copied";
      } catch (error) {
        window.prompt("Copy this link", url);
      }
      setTimeout(() => setMenu(false), 1200);
    });

    // Close the menu when clicking elsewhere or pressing Escape
    document.addEventListener("click", (event) => {
      if (!event.target.closest(".share")) setMenu(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenu(false);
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
  renderShare();
  setupWhatsappButtons();
  setupShare();
  setupBackToTop();
})();
