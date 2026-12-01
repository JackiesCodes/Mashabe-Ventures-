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
  var revealables = document.querySelectorAll(".card, .steps li, .structure, .details, .contact-form");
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
