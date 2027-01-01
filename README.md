# madebyfwd.com

Growth and productivity toolkit by **fwdworks**. Plain static site: no build step.

- `index.html` is the home page: a question, the apps by job, the app icons, and what shipped this week. Copy an `<li class="job">` to add an app. Prices live on each app's own site: here, only what's free, open or by invite.
- "Shipped this week" shows each app's newest change, read by `shipped.js` from fwdbuilder.com/changelog/latest.json and linked to that app's changelog. The rows in `index.html` show when it can't be reached: refresh them now and then. When the newest change is over a week old, the title becomes "Shipped lately" by itself. A new app also needs its logo in `shipped.js`.
- `home.css` styles the home page only. `theme.js` is the light and dark switch, on every page; without a choice, the device decides.
- `about/index.html` is Martin's story, how we work and the build log. The story matches fwdbuilder.com/about.
- `press/index.html` and `press/fr/index.html` are the press kit, in English and French: change the facts in both. They say Wealthsimple acquired the Wealthica technology, on purpose.
- `styles.css` holds the look (wmojito-overview style: lime marker, hand-drawn underline, Caveat Brush asides).
- `assets/logos/` holds the app logos.

Preview: `python3 -m http.server` then open http://localhost:8000.
Deploy: any static host (Cloudflare Pages, Netlify, GitHub Pages). Point it at this folder.

## Style helpers
- `<span class="marker">text</span>` lime highlighter
- `<span class="mark">word<svg aria-hidden="true"><use href="#underline"/></svg></span>` hand-drawn underline
- `<p class="hand">…</p>` handwritten aside
- `<span class="pill live|beta|idea"><span class="dot"></span>Label</span>` status pill

## toolkit.json

What the growth toolkit bar at the top of the apps shows (wmojito first): the apps, the free tools, the "Worth a read"
post and the link to wmojito's All sites page (`launchpad`). Change it here and every app follows within about an hour, without a deploy.

- `read`: one post from any of our blogs, picked by hand. Set it to `null` to show none.
- `note`: the small label beside an app ("Invite only", "Free up to 5"). Leave it out for none.
- `only`: the apps a tool shows in. Leave it out to show it in all of them.
- Every address starts with `https://`; an entry without one, or without a name or line, is left out.
