(function () {
  const N = window.NGO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const safe = (fn) => { try { return fn(); } catch (e) { return null; } };

  /* ---------- Header / footer ---------- */
  const pages = [["index.html", "nav.home", "Home"], ["about.html", "nav.about", "About Us"], ["homes.html", "nav.homes", "Our Homes"],
    ["help.html", "nav.help", "Help Us"], ["gallery.html", "nav.gallery", "Gallery"], ["contact.html", "nav.contact", "Contact"]];
  const cur = location.pathname.split("/").pop() || "index.html";
  $("#hdr").innerHTML = `
  <div class="bar"><a class="brand" href="index.html"><img src="images/logo.svg" alt="logo"><span>${N.name}</span></a>
  <button id="menuBtn" aria-label="Menu">☰</button>
  <nav id="nav">${pages.map(p => `<a href="${p[0]}" class="${cur === p[0] ? "on" : ""}" data-i18n="${p[1]}">${p[2]}</a>`).join("")}
  <button id="langBtn">తెలుగు</button></nav></div>`;
  $("#ftr").innerHTML = `<div class="wrap grid"><div><b>${N.name}</b><br>${N.tagline}</div>
  <div>📞 +${N.whatsapp}<br>✉ ${N.email}<br>${N.homes.map(h => h.addr).join("<br>")}</div>
  <div>© ${new Date().getFullYear()}<br><a href="help.html">Donate</a> · <a href="contact.html">Contact</a> · <a href="credits.html">Photo credits</a><br>We only use your details to reply to your request.</div></div>`;
  document.body.insertAdjacentHTML("beforeend", `<a class="wa" href="https://wa.me/${N.whatsapp}?text=${encodeURIComponent(`Hello ${N.name}, I would like to know more about your homes. Could you please help me?`)}" target="_blank" rel="noopener">WhatsApp</a>`);
  $("#menuBtn").onclick = () => $("#nav").classList.toggle("open");

  /* ---------- Language (EN / TE) ---------- */
  let lang = safe(() => localStorage.getItem("lang")) || "en";
  function applyLang() {
    $$("[data-i18n]").forEach(el => {
      if (!el.dataset.en) el.dataset.en = el.textContent;
      const t = lang === "te" && window.I18N.te[el.dataset.i18n];
      el.textContent = t || el.dataset.en;
    });
    document.documentElement.lang = lang;
    $("#langBtn").textContent = lang === "te" ? "English" : "తెలుగు";
  }
  $("#langBtn").onclick = () => { lang = lang === "te" ? "en" : "te"; safe(() => localStorage.setItem("lang", lang)); applyLang(); };

  /* ---------- Populate homes ---------- */
  $$("[data-homes-select]").forEach(s => s.innerHTML = N.homes.map(h => `<option>${h.name}</option>`).join("") + "<option>Not sure / Any home</option>");
  const hc = $("#homesCards");
  if (hc) hc.innerHTML = N.homes.map(h => `<div class="card"><img src="${h.img}" alt="${h.name}"><h3>${h.name}</h3>
    <p>📍 ${h.addr}<br>👵 Capacity: ${h.capacity} residents</p>${h.facilities.map(f => `<span class="pill">${f}</span>`).join("")}
    <iframe loading="lazy" src="${h.map}" title="Map of ${h.name}"></iframe>
    <div class="btns"><a class="btn line" href="https://www.google.com/maps/search/${encodeURIComponent(h.addr)}" target="_blank" rel="noopener">Open in Maps</a>
    <a class="btn" href="contact.html?home=${encodeURIComponent(h.name)}&type=Admission%20Enquiry">Admission enquiry</a></div></div>`).join("");

  /* ---------- Request form -> WhatsApp ---------- */
  const qs = new URLSearchParams(location.search);
  function openWA(text, num) {
    const url = `https://wa.me/${num || N.whatsapp}?text=${encodeURIComponent(text)}`;
    const w = window.open(url, "_blank");
    return { url, blocked: !w };
  }
  $$("form[data-wa]").forEach(f => {
    if (qs.get("type") && f.type) f.type.value = qs.get("type");
    if (qs.get("home") && f.home) f.home.value = qs.get("home");
    f.addEventListener("submit", e => {
      e.preventDefault();
      const name = f.fname.value.trim(), phone = f.phone.value.replace(/\D/g, "").slice(-10);
      const err = $(".err", f);
      if (name.length < 2) return err.textContent = "Please enter your name.";
      if (!/^[6-9]\d{9}$/.test(phone)) return err.textContent = "Enter a valid 10-digit mobile number.";
      err.textContent = "";
      const home = f.home.value;
      const extra = f.msg.value.trim();
      const msg = `Hello ${N.name},\n\nI visited your website and would like help with the following:\n\nRequest: ${f.type.value}\nName: ${name}\nPhone: ${phone}\nHome: ${home}${extra ? "\nMessage: " + extra : ""}\n\nPlease contact me on this number. Thank you.`;
      const hm = N.homes.find(h => h.name === f.home.value);
      const num = f.type.value === "Admission Enquiry" && hm ? hm.whatsapp : N.whatsapp;
      const r = openWA(msg, num);
      const fb = $(".fallback", f);
      fb.hidden = false;
      fb.innerHTML = `If WhatsApp did not open: <a href="${r.url}" target="_blank" rel="noopener">tap here</a> or <button type="button" class="chip" id="cpMsg">copy message</button> and send to +${num}.`;
      $("#cpMsg", fb).onclick = () => navigator.clipboard && navigator.clipboard.writeText(msg);
    });
  });

  /* ---------- Donations ---------- */
  const amt = $("#amt");
  if (amt) {
    if (/X{6,}/.test(N.razorpayKey)) $("#onlineBox").hidden = true;
    $$(".chip[data-amt]").forEach(c => c.onclick = () => { amt.value = c.dataset.amt; $$(".chip[data-amt]").forEach(x => x.classList.toggle("on", x === c)); refreshUPI(); });
    const upiLink = () => `upi://pay?pa=${encodeURIComponent(N.upiId)}&pn=${encodeURIComponent(N.upiName)}&cu=INR${amt.value ? "&am=" + amt.value : ""}&tn=${encodeURIComponent("Donation")}`;
    let qr;
    function refreshUPI() {
      $("#upiBtn").href = upiLink();
      $("#qr").innerHTML = "";
      if (window.QRCode) qr = new QRCode($("#qr"), { text: upiLink(), width: 200, height: 200, colorDark: "#000000", colorLight: "#ffffff", correctLevel: QRCode.CorrectLevel.M });
      else $("#qr").textContent = "QR unavailable offline";
    }
    amt.addEventListener("input", refreshUPI);
    $("#upiIdTxt").textContent = N.upiId;
    $("#copyUpi").onclick = () => navigator.clipboard && navigator.clipboard.writeText(N.upiId).then(() => $("#copyUpi").textContent = "Copied ✓");
    window.addEventListener("load", refreshUPI);

    // Screenshot upload + OCR -> "I have donated" -> WhatsApp
    let shotFile = null, shotData = {};
    const loadOCR = () => new Promise((res, rej) => {
      if (window.Tesseract) return res();
      const s = document.createElement("script");
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/tesseract.js/5.1.1/tesseract.min.js";
      s.onload = res; s.onerror = rej; document.body.appendChild(s);
    });
    function parseShot(t) {
      const out = {};
      const am = t.match(/(?:₹|Rs\.?|INR)\s*([\d,]+(?:\.\d{1,2})?)/i);
      if (am) out.amount = am[1].replace(/,/g, "");
      const id = t.match(/(?:UPI\s*(?:Ref(?:erence)?|Transaction)?\s*(?:ID|No\.?)?|Transaction\s*ID|Ref(?:erence)?\s*(?:No\.?|ID)?|UTR)\s*[:#]?\s*([A-Z0-9]{10,22})/i) || t.match(/\b(\d{12})\b/);
      if (id) out.txn = id[1];
      const dt = t.match(/\d{1,2}\s?[A-Za-z]{3,9},?\s?\d{4}(?:,?\s?\d{1,2}:\d{2}\s?(?:am|pm)?)?/i);
      if (dt) out.date = dt[0];
      out.toUs = new RegExp(N.upiId.split("@")[0] + "|aik\\s*seva", "i").test(t);
      return out;
    }
    $("#shotBtn").onclick = () => $("#shot").click();
    $("#shot").onchange = async e => {
      shotFile = e.target.files[0]; shotData = {};
      if (!shotFile) return;
      $("#shotBtn").textContent = "Change screenshot";
      $("#shotPrev").src = URL.createObjectURL(shotFile);
      $("#shotBox").hidden = false; $("#doneErr").textContent = "";
      const info = $("#shotInfo"); info.textContent = "Reading your screenshot…";
      try {
        await loadOCR();
        const r = await Tesseract.recognize(shotFile, "eng");
        shotData = parseShot(r.data.text);
        const found = [];
        if (shotData.amount) { found.push("Amount ₹" + shotData.amount); if (!amt.value) amt.value = shotData.amount; }
        if (shotData.txn) found.push("Transaction ID " + shotData.txn);
        if (shotData.date) found.push(shotData.date);
        info.textContent = found.length ? "Details found: " + found.join(" · ") + ". Please check they are correct." : "Screenshot added. We could not read the details, so your typed amount will be used.";
      } catch (err) { info.textContent = "Screenshot added. (Auto-reading is unavailable; your typed details will be used.)"; }
    };
    $("#doneBtn").onclick = () => {
      const err = $("#doneErr");
      if (!shotFile) return err.textContent = "Please upload your payment screenshot first.";
      const amount = shotData.amount || amt.value;
      if (!amount) return err.textContent = "Please enter the amount you paid.";
      err.textContent = "";
      const lines = [`Hello ${N.name},`, "", "I have made a donation. Details:", "",
        `Name: ${$("#dname").value.trim() || "-"}`, `Phone: ${$("#dphone").value.trim() || "-"}`, `Amount: Rs. ${amount}`,
        shotData.txn ? `UPI Transaction ID: ${shotData.txn}` : null, shotData.date ? `Date: ${shotData.date}` : null,
        `Paid to: ${N.upiId}`, "", "I am attaching my payment screenshot in this chat. Please confirm. Thank you."].filter(x => x !== null);
      const msg = lines.join("\n");
      const r = openWA(msg);
      const fb = $("#doneFb"); fb.hidden = false;
      fb.innerHTML = `WhatsApp is opening with your message. <b>Tap the 📎 attach button, add your screenshot, then press Send.</b> If it did not open: <a href="${r.url}" target="_blank" rel="noopener">tap here</a>.` +
        (navigator.canShare && navigator.canShare({ files: [shotFile] }) ? ` <button type="button" class="chip" id="shareShot">Share screenshot</button>` : "");
      const sb = $("#shareShot"); if (sb) sb.onclick = () => navigator.share({ files: [shotFile], text: msg }).catch(() => {});
    };

    // Online payment (Razorpay, or simulated while key is placeholder)
    function success(id) {
      const p = new URLSearchParams({ n: $("#dname").value, ph: $("#dphone").value, pan: $("#dpan").value, a: amt.value, id, d: new Date().toISOString() });
      location.href = "receipt.html?" + p;
    }
    $("#payOnline").onclick = () => {
      const a = parseInt(amt.value, 10), n = $("#dname").value.trim(), ph = $("#dphone").value.replace(/\D/g, "").slice(-10);
      const e = $("#payErr");
      if (!(a >= 1)) return e.textContent = "Enter or choose an amount.";
      if (n.length < 2 || !/^[6-9]\d{9}$/.test(ph)) return e.textContent = "Enter your name and a valid 10-digit phone above.";
      e.textContent = "";
      if (/X{6,}/.test(N.razorpayKey)) { $("#simAmt").textContent = a; $("#sim").classList.add("on"); return; }
      const s = document.createElement("script");
      s.src = "https://checkout.razorpay.com/v1/checkout.js";
      s.onload = () => new Razorpay({ key: N.razorpayKey, amount: a * 100, currency: "INR", name: N.name, description: "Donation",
        prefill: { name: n, contact: ph }, theme: { color: "#e07a5f" }, handler: r => success(r.razorpay_payment_id) }).open();
      document.body.appendChild(s);
    };
    $("#simPay").onclick = () => success("pay_SAMPLE" + Date.now().toString().slice(-8));
    $("#simCancel").onclick = () => $("#sim").classList.remove("on");
  }

  /* ---------- Receipt ---------- */
  const rc = $("#receipt");
  if (rc) {
    const g = k => qs.get(k) || "-";
    const d = new Date(qs.get("d") || Date.now());
    rc.innerHTML = `<h2>${N.name}</h2><h3>Donation Acknowledgement</h3>
    <table><tr><td>Receipt no.</td><td>${g("id")}</td></tr><tr><td>Date</td><td>${d.toLocaleDateString("en-IN")}</td></tr>
    <tr><td>Donor</td><td>${g("n")}</td></tr><tr><td>Phone</td><td>${g("ph")}</td></tr>
    <tr><td><b>Amount</b></td><td><b>₹${g("a")}</b></td></tr></table><p>Thank you for your kind support 🙏</p>`;
    const msg = `Hello ${N.name},

I have made a donation.
Amount: Rs. ${g("a")}
Reference: ${g("id")}
Donor name: ${g("n")}

Please confirm. Thank you.`;
    $("#waReceipt").href = `https://wa.me/${N.whatsapp}?text=${encodeURIComponent(msg)}`;
  }

  /* ---------- Gallery lightbox ---------- */
  $$(".gal img").forEach(i => i.onclick = () => { $("#lb img").src = i.src; $("#lb").classList.add("on"); });
  const lb = $("#lb"); if (lb) lb.onclick = () => lb.classList.remove("on");

  applyLang();
})();
