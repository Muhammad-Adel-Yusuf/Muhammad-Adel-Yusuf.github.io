# Muhammad Adel Yusuf: academic website

A static site (plain HTML/CSS/JS, no build step) that works on GitHub Pages.

```
index.html          Home: hero video reel, about, research thrusts, news, featured demo, selected work, contact
research.html       Four research thrusts with figures and linked papers
publications.html   All papers with type/topic filters, search, abstracts, BibTeX, figure lightbox
demos.html          Robot demo videos (click to play)
assets/js/data.js   ALL CONTENT: profile, links, news, thrusts, publications, demos  <- edit this
assets/js/main.js   Rendering logic (no need to edit)
assets/css/style.css
assets/img/         Paper figures (papers/), video posters (posters/)
assets/video/       Web-compressed demo videos (720p) and loops/ for the hero reel
```

## Update content
Edit `assets/js/data.js`:
- **New paper:** add an object to `PUBLICATIONS` (copy an existing one).
- **News:** add a line at the top of `NEWS`.
- **Links:** edit `PROFILE.links`. Empty links are hidden automatically.
- **Demo videos:** add an object to `DEMOS` and put the video in `assets/video/`.
- **Photo:** replace `assets/img/profile.jpg`.
- **CV:** replace `assets/Muhammad_Adel_Yusuf_CV.pdf`.

## Preview locally
Double-click `index.html`, or run `python -m http.server` in this folder and open http://localhost:8000.

## Deploy on GitHub Pages
Upload the contents of this folder to the root of the repository `<username>.github.io`.
The site is live at `https://<username>.github.io` one or two minutes later.
