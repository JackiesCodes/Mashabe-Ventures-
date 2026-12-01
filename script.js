(function () {
  "use strict";
  var cfg = window.SITE_CONFIG || {};

  // Fill [data-field] elements from config; hide [data-row] wrappers with empty values.
  document.querySelectorAll("[data-row]").forEach(function (row) {
    var v = cfg[row.getAttribute("data-row")];
    if (!v || !String(v).trim()) row.hidden = true;
  });
  document.querySelectorAll("[data-field]").forEach(function (el) {
    var v = cfg[el.getAttribute("data-field")];
    if (!v) return;
    el.textContent = v;
    var scheme = el.getAttribute("data-href");
    if (scheme === "mailto") el.href = "mailto:" + v;
    if (scheme === "tel") el.href = "tel:" + String(v).replace(/[^\d+]/g, "");
  });

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Header shadow on scroll
  var header = document.querySelector(".site-header");
  var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Reveal-on-scroll
  var revealables = document.querySelectorAll(".card, .work-card, .steps li, .structure, .details, .contact-form");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealables.forEach(function (el) { el.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    revealables.forEach(function (el) { io.observe(el); });
  }

  // Contact form: opens the visitor's email client addressed to the company email.
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var message = form.message.value.trim();
      status.className = "form-status";
      if (!name || !email || !message || !form.email.checkValidity()) {
        status.textContent = "Please fill in your name, a valid email and a message.";
        status.classList.add("error");
        return;
      }
      if (!cfg.email) {
        status.textContent = "Our contact email is being set up. Please try again soon.";
        status.classList.add("error");
        return;
      }
      var subject = "[" + form.topic.value + "] Website enquiry from " + name;
      var body = message + "\n\n—\n" + name + "\n" + email;
      window.location.href = "mailto:" + cfg.email +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      status.textContent = "Opening your email app to send the message…";
      status.classList.add("ok");
    });
  }
})();

// Hero dot-matrix field: drifting clusters of square dots, cleared behind the headline.
(function () {
  "use strict";
  var canvas = document.querySelector(".hero-dots");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Seeded value noise
  var perm = [];
  var seed = 7;
  function rand() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  for (var i = 0; i < 512; i++) perm[i] = rand();
  function hash(x, y) { return perm[((x * 73856093) ^ (y * 19349663)) & 511]; }
  function smooth(t) { return t * t * (3 - 2 * t); }
  function noise(x, y) {
    var xi = Math.floor(x), yi = Math.floor(y), xf = smooth(x - xi), yf = smooth(y - yi);
    var a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf;
  }
  function fbm(x, y) { return noise(x, y) * 0.65 + noise(x * 2.3, y * 2.3) * 0.35; }

  var w, h, dpr, step, size;
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    step = w < 600 ? 6 : 7; size = w < 600 ? 2 : 2.6;
  }

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#111";
    var cx = w / 2, cy = h * 0.36;
    var rx = Math.min(w * 0.34, 430), ry = h * 0.3;
    var drift = t * 0.00004;
    for (var y = step; y < h - step; y += step) {
      for (var x = step; x < w - step; x += step) {
        var n = fbm(x / 150 + drift, y / 90);
        if (n < 0.52) continue;
        var dx = (x - cx) / rx, dy = (y - cy) / ry;
        var clear = Math.min(1, Math.max(0, (Math.sqrt(dx * dx + dy * dy) - 0.85) / 0.6)); // fade near text
        var fade = Math.min(1, (h * 0.82 - y) / (h * 0.25), (y - h * 0.04) / (h * 0.2));     // fade top & bottom
        var a = (n - 0.52) * 3.2 * clear * Math.max(0, fade);
        if (a < 0.03) continue;
        ctx.globalAlpha = Math.min(0.55, a);
        ctx.fillRect(x, y, size, size);
      }
    }
    ctx.globalAlpha = 1;
  }

  var last = 0, visible = true;
  function loop(t) {
    if (visible && t - last > 50) { draw(t); last = t; }
    requestAnimationFrame(loop);
  }
  resize(); draw(0);
  window.addEventListener("resize", function () { resize(); draw(last); });
  if (!reduce) {
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(canvas);
    }
    requestAnimationFrame(loop);
  }
})();
