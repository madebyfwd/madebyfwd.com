// Light or dark: the device's choice, until someone uses the switch in the header. Loaded in <head>, before the styles,
// so the page never flashes the other theme. The colors are in styles.css.
(function () {
  var KEY = "mbf-theme", root = document.documentElement;
  try {
    var saved = localStorage.getItem(KEY);
    if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);
  } catch (e) {}
  document.addEventListener("click", function (e) {
    if (!e.target.closest || !e.target.closest("[data-theme-switch]")) return;
    var now = root.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    var next = now === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem(KEY, next); } catch (err) {}
  });
})();
