/**
 * Home page: fills the founder card and the two lists of homes.
 * "View details" opens details.html for that home.
 * Home details are in js/data.js, the founder is in config.js.
 */
(function () {
  "use strict";

  const { $, esc, icon } = window.Site;
  const { oldAge, children } = window.HOMES;
  const founder = window.NGO.founder;

  // Founder card (photo, name and role come from config.js)
  $("#founder-photo").src = founder.photo;
  $("#founder-photo").alt = `${founder.name}, ${founder.role}`;
  $("#founder-name").textContent = founder.name;
  $("#founder-role").textContent = founder.role;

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
      <article class="card">
        <div class="card-head">
          <div class="badge">${esc(initials(home.name))}</div>
          <div>
            <h3>${esc(home.name)}</h3>
            <div class="sub">${esc(home.sub)}</div>
          </div>
        </div>
        <div class="card-body">
          <p class="place">${icon("pin")} ${esc(home.area)}</p>
          <div class="tags">${home.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
          <div class="actions">
            <a class="btn" href="details.html?type=${type}&id=${encodeURIComponent(home.id)}">View details</a>
          </div>
        </div>
      </article>`;
  }

  $("#old-age-list").innerHTML = oldAge.map((home) => card(home, "old-age")).join("");
  $("#children-list").innerHTML = children.map((home) => card(home, "children")).join("");
})();
