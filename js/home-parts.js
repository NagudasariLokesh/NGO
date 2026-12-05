/**
 * Building blocks used by the details page (details.html).
 * Every part returns "" when its data is missing, so empty sections never show.
 */
(function () {
  "use strict";

  const { esc, param, whatsappLink, fill, icon } = window.Site;

  const row = (label, valueHtml) =>
    valueHtml ? `<div class="row"><span>${label}</span><div>${valueHtml}</div></div>` : "";

  function mapQuery(home) {
    return encodeURIComponent(`${home.name} ${home.area} Visakhapatnam`);
  }

  // Find the home named in the page address (?id=...) inside one list
  function find(list) {
    return list.find((home) => home.id === param("id")) || null;
  }

  function notFound() {
    return `
      <section class="banner">
        <div class="container">
          <p class="crumb"><a href="index.html">&larr; Home</a></p>
          <h1>Home not found</h1>
        </div>
      </section>

      <div class="container">
        <p class="empty">We could not find this home.
          <a href="index.html">Back to the home page</a></p>
      </div>`;
  }

  // Address, phone, contact person, website and so on
  function infoRows(home) {
    const phones = (home.phones || []).map(esc).join(" &middot; ");
    const link = (url, text) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>`;
    return [
      row("Address", esc(home.address)),
      row("Phone", phones),
      row("Contact", esc(home.contactPerson)),
      row("Email", home.email ? `<a href="mailto:${esc(home.email)}">${esc(home.email)}</a>` : ""),
      row("WhatsApp", home.whatsapp ? link(`https://wa.me/${home.whatsapp}`, "Chat on WhatsApp") : ""),
      row("Website", home.website ? link(home.website, home.website.replace(/^https?:\/\/(www\.)?/, "")) : ""),
      row("Note", esc(home.note))
    ].join("");
  }

  // Bank details block (only when the home has them)
  function bankBlock(home) {
    const b = home.bank;
    if (!b) return "";
    const rows = [
      row("Account name", esc(b.accountName)),
      row("Bank", esc(b.bankName)),
      row("Account no.", esc(b.accountNumber)),
      row("IFSC", esc(b.ifsc)),
      row("UPI ID", esc(b.upi))
    ].join("");
    return rows ? `<h3>Bank details</h3><div class="info">${rows}</div>` : "";
  }

  function photos(home) {
    if (!home.photos || !home.photos.length) return "";
    return `<div class="photos">${home.photos
      .map((src) => `<img src="${esc(src)}" alt="Photo of ${esc(home.name)}" loading="lazy" />`)
      .join("")}</div>`;
  }

  function map(home) {
    return `<iframe loading="lazy" title="Map of ${esc(home.name)}"
      src="https://www.google.com/maps?q=${mapQuery(home)}&output=embed"></iframe>
      <p><a class="btn btn-outline" target="_blank" rel="noopener"
        href="https://www.google.com/maps/search/?api=1&query=${mapQuery(home)}">Directions</a></p>`;
  }

  // "Total strength" box. Always shown. When the home's number is not
  // known it says so, and never shows an invented figure.
  function strengthBox(home, noun) {
    const known = home.count && home.count.value != null;
    const value = known ? esc(home.count.value) : "Not available yet";
    const note = known ? esc(home.count.note) : "Please ask the home for its current number.";
    return `<div class="strength">
      <span class="strength-label">Total strength (${noun})</span>
      <strong class="strength-value${known ? "" : " unknown"}">${value}</strong>
      <span class="strength-note">${note}</span>
    </div>`;
  }

  // Strip under the banner: total strength, area and phone
  function facts(home, noun) {
    const fact = (label, value) => `<div class="fact"><span>${label}</span><strong>${value}</strong></div>`;
    return `<div class="facts">
      ${strengthBox(home, noun)}
      ${fact("Area", esc(home.area))}
      ${fact("Phone", esc((home.phones || [])[0] || "Not listed"))}
    </div>`;
  }

  // WhatsApp link for one donation category of one home
  function donateUrl(number, category, home) {
    const message = fill(window.NGO.messages.donateTo, { item: category.label, home: home.name });
    return whatsappLink(number, message);
  }

  // Donation packages as compact rows. Each opens WhatsApp with the package, amount and home.
  function packageRows(packages, number, home) {
    const rows = packages
      .map((pack) => {
        const message = fill(window.NGO.messages.donatePackage, {
          package: pack.label,
          amount: pack.amount,
          home: home.name
        });
        return `
        <div class="pack-row">
          <span class="icon-badge">${icon(pack.icon)}</span>
          <div class="pack-text">
            <strong>${esc(pack.label)}</strong>
            <span class="amount">&#8377;${esc(pack.amount)}</span>
          </div>
          <a class="btn" target="_blank" rel="noopener" href="${whatsappLink(number, message)}">Choose</a>
        </div>`;
      })
      .join("");
    const note = packages.some((pack) => pack.test) ? '<p class="test-note">Amounts shown are test values.</p>' : "";
    return rows + note;
  }

  // Donation categories as small links (food, medicines ...)
  function itemLinks(categories, number, home) {
    const links = categories
      .map(
        (category) => `
        <a class="item-link" target="_blank" rel="noopener" href="${donateUrl(number, category, home)}">
          ${icon(category.icon)} ${esc(category.label)}
        </a>`
      )
      .join("");
    return `<div class="item-links">${links}</div>`;
  }

  function tags(home) {
    return `<div class="tags">${home.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>`;
  }

  function points(home) {
    return `<ul>${home.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>`;
  }

  window.HomeParts = { row, find, notFound, infoRows, bankBlock, photos, map, strengthBox, facts, packageRows, itemLinks, tags, points };
})();
