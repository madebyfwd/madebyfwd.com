# madebyfwd.com

Growth and productivity toolkit by **fwdworks**. Plain static site: no build step.

- `index.html` is the home page: the headline and a "Hi, I'm Martin" line next to the button, with a compact launcher beside it (one small tile per growth app, the wmojito/fwdpublish perks in one line, then other madebyfwd apps; no prices), then tools by others that we recommend. Copy an `<a class="app">` block to add an app. Prices live on each app's own site.
- `about/index.html` is Martin's story, how we work and the build log. The story matches fwdbuilder.com/about.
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
post and the launchpad link. Change it here and every app follows within about an hour, without a deploy.

- `read`: one post from any of our blogs, picked by hand. Set it to `null` to show none.
- `note`: the small label beside an app ("Invite only", "Free up to 5"). Leave it out for none.
- `only`: the apps a tool shows in. Leave it out to show it in all of them.
- Every address starts with `https://`; an entry without one, or without a name or line, is left out.
