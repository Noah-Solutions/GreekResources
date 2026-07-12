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
  if (qp.get("embed") === "1") {
    document.body.classList.add("embed");
    var only = qp.get("only");
    if (only && document.getElementById(only)) {
      document.querySelectorAll("main > *").forEach(function (el) {
        if (el.id !== only) el.classList.add("hidden");
      });
    }
  }
})();
