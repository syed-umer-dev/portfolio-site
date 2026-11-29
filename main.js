(function () {
  "use strict";
  var doc = document;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Dateline and clock, in Pakistan time */
  function pkt(opts) {
    try { return new Intl.DateTimeFormat("en-GB", Object.assign({ timeZone: "Asia/Karachi" }, opts)).format(new Date()); }
    catch (e) { return ""; }
  }
  var today = doc.querySelector("[data-today]");
  if (today) {
    var d = pkt({ weekday: "long", day: "numeric", month: "long", year: "numeric" });
    if (d) today.textContent = d + ", Islamabad";
  }
  var clock = doc.querySelector("[data-clock]");
  function tick() {
    var t = pkt({ hour: "2-digit", minute: "2-digit", hour12: false });
    if (clock && t) clock.textContent = t + " PKT";
  }
  tick();
  setInterval(tick, 30000);

  /* The one clip: hold it still for reduced motion */
  if (reduce) doc.querySelectorAll("video[autoplay]").forEach(function (v) { v.removeAttribute("autoplay"); v.pause(); v.setAttribute("controls", ""); });

  /* Front page index: pointing at a project shows its live screen in the big frame */
  var frame = doc.querySelector(".edition__frame");
  var imgs = frame ? frame.querySelectorAll(".edition__img") : [];
  var capName = doc.querySelector("[data-cap-name]");
  var capUrl = doc.querySelector("[data-cap-url]");
  var rows = doc.querySelectorAll(".edition__row");
  var current = doc.querySelector(".edition__row.is-active"), token = 0;
  function showRow(row) {
    if (imgs.length < 2 || row === current) return;
    current = row;
    var mine = ++token;
    rows.forEach(function (r) { r.classList.toggle("is-active", r === row); });
    if (capName) capName.textContent = row.querySelector(".edition__name").textContent;
    if (capUrl) capUrl.textContent = row.getAttribute("data-url");
    var shown = frame.querySelector(".edition__img.is-shown") || imgs[0];
    var next = shown === imgs[0] ? imgs[1] : imgs[0];
    var src = row.getAttribute("data-pic");
    function swap() {
      if (mine !== token) return; /* a newer hover won */
      next.onload = next.onerror = null;
      next.alt = row.getAttribute("data-alt");
      next.removeAttribute("aria-hidden");
      shown.alt = ""; shown.setAttribute("aria-hidden", "true");
      next.classList.add("is-shown");
      shown.classList.remove("is-shown");
    }
    next.onload = swap;
    next.onerror = function () { next.onload = next.onerror = null; };
    if (next.getAttribute("src") !== src) next.setAttribute("src", src);
    if (next.complete && next.naturalWidth) swap();
  }
  doc.querySelectorAll(".edition__list li").forEach(function (li, i) { li.style.setProperty("--i", i); });
  var pic = doc.querySelector(".edition__pic");
  if (pic) pic.style.setProperty("--i", 3);
  rows.forEach(function (row) {
    row.addEventListener("mouseenter", function () { showRow(row); });
    row.addEventListener("focus", function () { showRow(row); });
  });
  /* Warm the cache so the swap is instant */
  window.addEventListener("load", function () {
    rows.forEach(function (row) { var im = new Image(); im.src = row.getAttribute("data-pic"); });
  });

  /* Marquee: duplicate the strip so the loop is seamless */
  var track = doc.querySelector(".contact__track");
  if (track) {
    Array.prototype.slice.call(track.children).forEach(function (img) {
      track.appendChild(img.cloneNode(true));
    });
  }

  /* Entrances: heading, then text, then picture, once per section */
  /* Phones get the content at once: no scroll reveals on narrow screens */
  if (!reduce && "IntersectionObserver" in window && window.matchMedia("(min-width: 700px)").matches) {
    var groups = doc.querySelectorAll(".story, .practice__row, .practice__record, .shelf, .skills, .contact, .stories > .section-h");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -6% 0px" });
    groups.forEach(function (group) {
      var parts = group.matches(".section-h") ? [group] :
        group.querySelectorAll(".section-h, .story__h, .story__stand, .story__cols, .story__body, .story--col > p, .story__pic, .arch, .practice__para, .practice__facts, .practice__word, .practice__list, .shelf__note, .shelf__spines li, .skills__group, .contact__h, .contact__lead, .cell");
      Array.prototype.forEach.call(parts, function (el, i) {
        el.setAttribute("data-reveal", "");
        el.style.transitionDelay = Math.min(i, 6) * 60 + "ms";
      });
    });
    doc.querySelectorAll("[data-reveal]").forEach(function (el) { io.observe(el); });
  }

  /* Live wire: ask each live site for a response from this browser */
  var stories = doc.querySelectorAll("[data-live]");
  var total = stories.length, answered = 0, done = 0;
  var wire = doc.querySelector("[data-wire-total]");
  var wireDot = wire && wire.parentNode.querySelector(".dot");
  function finish() {
    done++;
    if (done < total || !wire) return;
    wire.textContent = answered + " of " + total + " live projects answered your browser just now.";
    if (answered > 0 && wireDot) wireDot.classList.add("is-live");
  }
  stories.forEach(function (story) {
    var status = story.querySelector("[data-status]");
    var ctrl = "AbortController" in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 9000);
    if (status) status.textContent = "Checking…";
    fetch(story.getAttribute("data-live"), { mode: "no-cors", cache: "no-store", signal: ctrl ? ctrl.signal : undefined })
      .then(function () {
        answered++;
        if (status) { status.textContent = "Live, answered your browser just now"; status.classList.add("is-live"); }
      })
      .catch(function () {
        if (status) status.textContent = "Couldn't check from here. Try the link.";
      })
      .then(function () { clearTimeout(timer); finish(); });
  });
})();
