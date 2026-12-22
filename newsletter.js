// Signup forms for the Weekly Build Notes: the quick one at the top of the home page and the bar at the bottom. They post
// to the madebyfwd newsletter on updates.madebyfwd.com, which sends a confirmation email first (double opt-in).
// Closing the bar, or signing up, keeps the bar hidden on this browser.
(function () {
  var API = "https://updates.madebyfwd.com/api/embed/";
  var KEY = "mbf-signup-hidden";
  var bar = document.getElementById("signup");

  function hideBar() {
    if (bar) bar.hidden = true;
    try { localStorage.setItem(KEY, "1"); } catch (e) {}
  }
  if (bar) {
    try { if (localStorage.getItem(KEY)) bar.hidden = true; } catch (e) {}
    bar.querySelector(".signup-close").addEventListener("click", hideBar);
  }

  // On the home page the top of the hero has its own form: show the bar only once that form has scrolled out of view.
  var top = document.querySelector(".hello .quick-signup");
  if (bar && top && "IntersectionObserver" in window) {
    bar.classList.add("later");
    new IntersectionObserver(function (entries) {
      bar.classList.toggle("later", entries[0].isIntersecting);
    }).observe(top);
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
