// "Shipped this week" on the home page: each app's newest public change, read from the changelogs on fwdbuilder.com.
// The rows written in index.html stay when fwdbuilder can't be reached or sends something unexpected.
(function () {
  var FEED = "https://fwdbuilder.com/changelog/latest.json";
  var PAGES = "https://fwdbuilder.com/changelog";
  var LOGOS = {
    wmojito: "wmojito.svg", fwdpublish: "fwdpublish.svg", fwdbuilder: "fwdbuilder-light.svg", fwdbooks: "fwdbooks.svg",
    fwdsignal: "fwdsignal.svg", fwdhomestudio: "fwdhomestudio.svg", fwdvoyage: "fwdvoyage.svg", iesto: "iesto.png"
  };
  var MAX = 6;
  var list = document.querySelector(".shipped-list");

  function noon(day) { return new Date(day + "T12:00:00"); }

  // "This week" only while it's true: the newest entry is at most 7 days old.
  function setTitle() {
    var newest = list.querySelector("time");
    var late = Date.now() - noon(newest.dateTime) > 8 * 864e5;
    document.getElementById("shipped-title").textContent = late ? "Shipped lately" : "Shipped this week";
  }

  function usable(c) {
    return c && Object.prototype.hasOwnProperty.call(LOGOS, c.app) &&
      typeof c.name === "string" && typeof c.title === "string" && c.title.trim() &&
      /^\d{4}-\d{2}-\d{2}$/.test(c.day) && !isNaN(noon(c.day)) &&
      typeof c.url === "string" && (c.url.indexOf(PAGES + "/") === 0 || c.url.indexOf(PAGES + "#") === 0);
  }

  function el(tag, props, children) {
    var node = Object.assign(document.createElement(tag), props);
    (children || []).forEach(function (child) { node.append(child); });
    return node;
  }

  // The same row as in index.html. Everything from the feed goes in as text, never as HTML.
  function row(c) {
    var link = el("a", { href: c.url, target: "_blank", rel: "noopener", textContent: c.title });
    link.setAttribute("data-umami-event", "changelog-" + c.app);
    return el("li", {}, [
      el("time", { dateTime: c.day, textContent: noon(c.day).toLocaleDateString("en-US", { month: "short", day: "numeric" }) }),
      el("img", { src: "assets/logos/" + LOGOS[c.app], alt: "", width: 32, height: 32 }),
      el("p", {}, [el("strong", { textContent: c.name }), " ", link])
    ]);
  }

  setTitle();
  fetch(FEED)
    .then(function (res) { if (!res.ok) throw new Error(res.status); return res.json(); })
    .then(function (data) {
      var changes = data.changes.filter(usable).sort(function (a, b) { return b.day.localeCompare(a.day); }).slice(0, MAX);
      if (!changes.length) return;
      list.replaceChildren.apply(list, changes.map(row));
      setTitle();
    })
    .catch(function () { /* the rows in the page stay */ });
})();
