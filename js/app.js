/* Shared helpers: nav highlighting, accordion expand/collapse, print prep. */
(function () {
  // Mark the current page in the nav.
  var here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".site-nav a").forEach(function (a) {
    var target = a.getAttribute("href").split("#")[0];
    if (target === here) a.setAttribute("aria-current", "page");
  });

  // Expand-all / collapse-all buttons (unit plan, activities).
  document.querySelectorAll("[data-expand-all]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("data-expand-all") === "open";
      document.querySelectorAll("details").forEach(function (d) { d.open = open; });
    });
  });

  // Open every accordion before printing so nothing is hidden on paper.
  window.addEventListener("beforeprint", function () {
    document.querySelectorAll("details").forEach(function (d) { d.open = true; });
  });

  // Embed mode for lesson-player iframes: ?embed=1 strips chrome,
  // &only=<sectionId> shows a single section.
  var qp = new URLSearchParams(location.search);
  var embedded = qp.get("embed") === "1";
  if (embedded) {
    document.body.classList.add("embed");
    var only = qp.get("only");
    if (only && document.getElementById(only)) {
      document.querySelectorAll("main > *").forEach(function (el) {
        if (el.id !== only) el.classList.add("hidden");
      });
    }
  }

  // Header drop-shadow once the page scrolls.
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Scroll-reveal: static content floats in as it enters the viewport.
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (embedded || reduceMotion || !("IntersectionObserver" in window)) {
    document.documentElement.classList.add("no-observer");
  } else {
    var targets = document.querySelectorAll(
      ".grid > .card, .grid > div > .card, .callout, .stat, .story-strip .panel, " +
      ".day-strip a, .sheet-toc a, details.day, .versus .vs-cell, .versus .vs-head, .print-sheet"
    );
    var perParent = new Map();
    targets.forEach(function (el) {
      var n = perParent.get(el.parentNode) || 0;
      perParent.set(el.parentNode, n + 1);
      el.classList.add("reveal");
      el.style.setProperty("--rd", Math.min(n * 0.07, 0.5).toFixed(2) + "s");
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    targets.forEach(function (el) { io.observe(el); });
    // Safety nets: reveal anything in view on scroll too, and reveal all on print
    // or after 6s, so content can never be stranded invisible.
    var sweep = function () {
      targets.forEach(function (el) {
        if (!el.classList.contains("in") && el.getBoundingClientRect().top < window.innerHeight) {
          el.classList.add("in");
        }
      });
    };
    window.addEventListener("scroll", sweep, { passive: true });
    window.addEventListener("beforeprint", function () {
      targets.forEach(function (el) { el.classList.add("in"); });
    });
    setTimeout(sweep, 6000);
  }
})();
