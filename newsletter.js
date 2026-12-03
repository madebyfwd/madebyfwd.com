// The weekly update signup at the top of the page. Posts to the madebyfwd newsletter on updates.madebyfwd.com,
// which sends a confirmation email first (double opt-in). Hiding it, or signing up, keeps it hidden on this browser.
(function () {
  var API = "https://updates.madebyfwd.com/api/embed/";
  var KEY = "mbf-signup-hidden";
  var panel = document.getElementById("signup");
  if (!panel) return;

  function remember() { try { localStorage.setItem(KEY, "1"); } catch (e) {} }
  try { if (localStorage.getItem(KEY)) panel.hidden = true; } catch (e) {}

  panel.querySelector(".signup-close").addEventListener("click", function () {
    panel.hidden = true;
    remember();
  });

  var form = panel.querySelector("form");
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
          remember();
          say(data.pending ? "Almost there: check your inbox to confirm." : "You're in. See you next week.", true);
        } else {
          say(data.error || "Couldn't sign you up. Try again.");
        }
      })
      .catch(function () { say("Couldn't reach the server. Try again."); })
      .then(function () { button.disabled = false; });
  });
})();
