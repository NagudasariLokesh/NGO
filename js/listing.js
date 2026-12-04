/**
 * Home page lists: old age homes and children's homes as cards.
 * "View details" opens details.html for that home.
 * Home details are in js/data.js.
 */
(function () {
  "use strict";

  const { $, esc } = window.Site;

  // One entry per list: its data, where it is shown and its type in the page link
  const LISTS = [
    { homes: window.HOMES.oldAge, target: "#old-age-list", type: "old-age" },
    { homes: window.HOMES.children, target: "#children-list", type: "children" }
  ];

  function initials(name) {
    return name
      .replace(/['’]/g, "")
      .split(" ")
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase();
  }

  function card(home, type) {
    return `
      <article class="card ${type}">
        <div class="card-head">
          <div class="badge">${esc(initials(home.name))}</div>
          <div>
            <h3>${esc(home.name)}</h3>
            <div class="sub">${esc(home.sub)} &middot; ${esc(home.area)}</div>
          </div>
        </div>
        <div class="card-body">
          <div class="tags">${home.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
          <p>${esc(home.points[0])}</p>
          <div class="actions">
            <a class="btn" href="details.html?type=${type}&id=${encodeURIComponent(home.id)}">View details</a>
          </div>
        </div>
      </article>`;
  }

  LISTS.forEach((list) => {
    $(list.target).innerHTML = list.homes.map((home) => card(home, list.type)).join("");
  });
})();
