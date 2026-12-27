/* ZahlenAtlas – Hell/Dunkel-Umschalter.
   Standard: Systemeinstellung. Eine Wahl wird nur lokal im Browser gespeichert (localStorage,
   Schlüssel "za-theme"), nicht übertragen. Keine Cookies, kein Tracking. */
(function () {
  var KEY = "za-theme", root = document.documentElement;
  try { var saved = localStorage.getItem(KEY); if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved); } catch (e) {}
  function current() {
    var t = root.getAttribute("data-theme");
    if (t) return t;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.querySelector(".theme-toggle");
    if (!btn) return;
    btn.hidden = false;
    function label() { btn.setAttribute("aria-label", current() === "dark" ? "Hellen Modus einschalten" : "Dunklen Modus einschalten"); btn.title = btn.getAttribute("aria-label"); }
    label();
    btn.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem(KEY, next); } catch (e) {}
      label();
    });
  });
})();
