// Signup forms for the Weekly Build Notes: the side panel (a tab on the right edge) and any page's own form. They post
// to the madebyfwd newsletter on updates.madebyfwd.com, which sends a confirmation email first (double opt-in).
// Signing up keeps the tab hidden on this browser.
(function () {
  var API = "https://updates.madebyfwd.com/api/embed/";
  var KEY = "mbf-signup-hidden";
  var bar = document.getElementById("signup");

  // The side panel: the tab opens it, the close button and Escape close it. "Get the launchpad" opens it too.
  function setOpen(open) {
    if (!bar) return;
    bar.hidden = false;
    bar.classList.toggle("open", open);
    bar.querySelector(".signup-tab").setAttribute("aria-expanded", open);
    if (open) bar.querySelector("input[type=email]").focus();
  }
  function hideBar() {
    if (bar) bar.hidden = true;
    try { localStorage.setItem(KEY, "1"); } catch (e) {}
  }
  if (bar) {
    // Once someone has signed up on this browser, the tab stays away (the launchpad button can still open it).
    try { if (localStorage.getItem(KEY)) bar.hidden = true; } catch (e) {}
    bar.querySelector(".signup-tab").addEventListener("click", function () { setOpen(true); });
    bar.querySelector(".signup-close").addEventListener("click", function () { setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && bar.classList.contains("open")) setOpen(false); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-open-signup]"), function (a) {
      a.addEventListener("click", function (e) { e.preventDefault(); setOpen(true); });
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll("form[data-form]"), function (form) {
    var msg = form.querySelector(".signup-msg");
    var button = form.querySelector("button");

    function say(text, ok) {
      msg.textContent = text;
      msg.className = "signup-msg" + (ok ? " ok" : "");
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var email = form.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return say("Enter a valid email.");
      button.disabled = true;
      say("");
      fetch(API + form.getAttribute("data-form"), {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({ email: email, website: form.website.value })
      })
        .then(function (res) { return res.json().catch(function () { return {}; }); })
        .then(function (data) {
          if (data.ok) {
            form.reset();
            say(data.pending ? "Almost there: check your inbox to confirm." : "You're in. See you next week.", true);
            if (!bar || !bar.contains(form)) hideBar();
            else try { localStorage.setItem(KEY, "1"); } catch (e) {}
          } else {
            say(data.error || "Couldn't sign you up. Try again.");
          }
        })
        .catch(function () { say("Couldn't reach the server. Try again."); })
        .then(function () { button.disabled = false; });
    });
  });
})();
