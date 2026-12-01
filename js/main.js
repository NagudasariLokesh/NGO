(function () {
  const N = window.NGO;
  const $ = s => document.querySelector(s);
  $("#hdr").innerHTML = `<div class="bar"><a class="brand" href="index.html"><img src="images/logo.svg" alt="logo"><span>${N.name}</span></a></div>`;
  $("#ftr").innerHTML = `<div class="wrap"><b>${N.name}</b><br>${N.tagline}<br>Phone / WhatsApp: +${N.whatsapp.replace(/^91/, "91 ")} · ${N.email}</div>`;
})();
