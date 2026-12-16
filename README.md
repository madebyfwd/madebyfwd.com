# madebyfwd.com

Growth and productivity toolkit by **fwdworks**. Plain static site: no build step.

- `index.html` is the home page: the package card in the hero, then the apps grouped by job. Apps are `<a class="app">` blocks; copy one to add an app, and add it to the list in `#package`.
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
