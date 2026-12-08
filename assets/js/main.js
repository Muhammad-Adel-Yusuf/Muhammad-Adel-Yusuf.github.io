/* =====================================================================
   Shared UI: nav, footer, renderers, filters, animations.
   Content lives in data.js — you normally never need to edit this file.
   ===================================================================== */
(function () {
  "use strict";

  /* ---------- Icons (inline SVG, Lucide-style) ---------- */
  const I = {
    scholar: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm0-24L0 9.5l4.838 3.94A8 8 0 0 1 12 9a8 8 0 0 1 7.162 4.44L24 9.5z"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    orcid: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zM8.1 17.4H6.6V7.1h1.5v10.3zM7.35 6.1a.98.98 0 1 1 0-1.96.98.98 0 0 1 0 1.96zM18 12.27c0 2.9-1.96 5.13-5.17 5.13H9.7V7.1h3.1c3.27 0 5.2 2.3 5.2 5.17zm-6.8 3.8h1.5c2.07 0 3.66-1.33 3.66-3.8 0-2.36-1.4-3.83-3.66-3.83h-1.5v7.63z"/></svg>',
    researchgate: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.6 0H4.4A4.4 4.4 0 0 0 0 4.4v15.2A4.4 4.4 0 0 0 4.4 24h15.2a4.4 4.4 0 0 0 4.4-4.4V4.4A4.4 4.4 0 0 0 19.6 0zM9.1 17.6c-.27.04-.83.07-1.31.02-2.02-.2-2.6-1.66-3.53-3.04-.33-.49-.72-.99-1.1-1.38v4.29H1.2V6.66c.84-.05 1.94-.1 2.95-.1 2.08 0 3.67.67 3.67 2.73 0 1.2-.72 2.04-1.72 2.47.74.55 1.25 1.36 1.83 2.17.65.9 1.33 1.69 2.06 2.11l-.9 1.56zm8.7-1.07c-.67.42-1.66.67-2.75.67-2.96 0-4.47-1.98-4.47-4.73 0-3.07 1.84-4.97 4.7-4.97.95 0 1.8.2 2.43.48l-.34 1.48a4.4 4.4 0 0 0-1.94-.42c-1.8 0-2.95 1.2-2.95 3.32 0 2.07 1.03 3.3 2.73 3.3.36 0 .67-.04.9-.12v-2.18h-1.48v-1.4h3.17v4.57zM3.16 7.85v3.4c.2.03.48.04.79.04 1.18 0 1.94-.6 1.94-1.79 0-1.1-.68-1.68-1.85-1.68-.33 0-.66.01-.88.03z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    cv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11.03-6.86a1 1 0 0 0 0-1.72L9.5 4.28A1 1 0 0 0 8 5.14z"/></svg>',
    doi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 8-6 4 6 4V8z"/><rect x="2" y="6" width="14" height="12" rx="2"/></svg>',
    text: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
    quote: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.76-2-2-2H4c-1.25 0-2 .75-2 1.97V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .01-1 1.03V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.76-2-2-2h-4c-1.25 0-2 .75-2 1.97V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/></svg>',
    unlock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    workflow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="8" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>',
    cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/></svg>',
    cap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    flask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v7.53a2 2 0 0 1-.21.9L4.72 20.55A1 1 0 0 0 5.61 22h12.78a1 1 0 0 0 .9-1.45l-5.08-10.12a2 2 0 0 1-.21-.9V2"/><path d="M8.5 2h7M7 16h10"/></svg>',
    tools: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>'
  };
  window.ICONS = I;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const page = document.body.dataset.page || "home";
  const P = window.PROFILE || {};
  const L = P.links || {};

  const SOCIAL = [
    ["scholar", "Google Scholar"], ["github", "GitHub"], ["linkedin", "LinkedIn"], ["orcid", "ORCID"],
    ["researchgate", "ResearchGate"], ["youtube", "YouTube"]
  ];
  function socialIcons() {
    let h = SOCIAL.filter(([k]) => L[k]).map(([k, n]) =>
      `<a class="icon-btn" href="${L[k]}" target="_blank" rel="noopener" aria-label="${n}" title="${n}">${I[k]}</a>`).join("");
    if (P.email) h += `<a class="icon-btn" href="mailto:${P.email}" aria-label="Email" title="Email">${I.mail}</a>`;
    if (L.cv) h += `<a class="icon-btn" href="${L.cv}" target="_blank" rel="noopener" aria-label="CV" title="Curriculum Vitae">${I.cv}</a>`;
    return h;
  }
  window.socialIcons = socialIcons;

  /* ---------- Nav ---------- */
  const NAV = [["home", "index.html", "Home"], ["research", "research.html", "Research"], ["publications", "publications.html", "Publications"], ["demos", "demos.html", "Demos"], ["contact", "index.html#contact", "Contact"]];
  const initials = (P.name || "").split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join("");
  const nav = document.createElement("header");
  nav.className = "nav on-dark";
  nav.innerHTML = `
    <div class="container">
      <a class="brand" href="index.html"><span class="brand-mark">${esc(initials)}</span><span>${esc(P.name || "")}</span></a>
      <ul class="nav-links">${NAV.map(([k, h, t]) => `<li><a href="${h}" class="${k === page ? "active" : ""}">${t}</a></li>`).join("")}</ul>
      <div class="nav-icons">${socialIcons()}</div>
      <button class="nav-toggle" aria-label="Open menu" aria-expanded="false">${I.menu}</button>
    </div>`;
  document.body.prepend(nav);
  const toggle = $(".nav-toggle", nav);
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("menu-open");
    toggle.innerHTML = open ? I.close : I.menu;
    toggle.setAttribute("aria-expanded", open);
  });
  $$(".nav-links a", nav).forEach((a) => a.addEventListener("click", () => { nav.classList.remove("menu-open"); toggle.innerHTML = I.menu; }));

  /* ---------- Footer ---------- */
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="container">
      <div class="f-top">
        <div class="f-brand"><span class="brand-mark">${esc(initials)}</span><div>${esc(P.name || "")}<small>${esc(P.affiliation || "")} · ${esc(P.university || "")}</small></div></div>
        <nav class="f-links">${NAV.slice(1).map(([, h, t]) => `<a href="${h}">${t}</a>`).join("")}</nav>
      </div>
      <div class="f-bottom">
        <span>© ${new Date().getFullYear()} ${esc(P.name || "")}. All rights reserved.</span>
        <div class="f-social">${socialIcons()}</div>
      </div>
    </div>`;
  document.body.append(footer);

  /* ---------- Back to top ---------- */
  const top = document.createElement("button");
  top.className = "to-top"; top.setAttribute("aria-label", "Back to top"); top.innerHTML = I.up;
  top.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.body.append(top);

  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle("scrolled", y > 24);
    top.classList.toggle("show", y > 700);
  };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- Helpers ---------- */
  const PHOTO = /(handover|workcell|dobot|legged|posters\/)/;
  const imgCls = (src) => (PHOTO.test(src || "") ? "photo" : "");
  const pubById = (id) => (window.PUBLICATIONS || []).find((p) => p.id === id);
  const demoById = (id) => (window.DEMOS || []).find((d) => d.id === id);
  function highlightAuthors(a) {
    let out = esc(a);
    (P.selfNames || []).slice().sort((x, y) => y.length - x.length).some((n) => {
      const re = new RegExp("(^|,\\s*)(" + n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(†|\\*)?(?=\\s*,|\\s*$)");
      if (re.test(out)) { out = out.replace(re, '$1<span class="me">$2$3</span>'); return true; }
      return false;
    });
    return out;
  }
  const STATUS = {
    published: ["b-published", I.check, "Published"], accepted: ["b-published", I.check, "Accepted"],
    preprint: ["b-preprint", I.file, "Preprint"], review: ["b-review", I.clock, "Under review"]
  };
  const TYPE = { journal: ["b-journal", "Journal"], conference: ["b-conference", "Conference"], preprint: ["b-preprint", "Preprint"] };
  function badges(p) {
    const t = TYPE[p.type], s = STATUS[p.status];
    let h = "";
    if (t && p.type !== "preprint" && p.status !== "preprint") h += `<span class="badge ${t[0]}">${t[1]}</span>`;
    if (s) h += `<span class="badge ${s[0]}">${s[1]}${s[2]}</span>`;
    if (p.openAccess) h += `<span class="badge b-oa">${I.unlock}Open Access</span>`;
    if ((p.videos && p.videos.length) || p.youtube) h += `<span class="badge b-video">${I.video}Video</span>`;
    return h;
  }
  window.SITE = { pubById, demoById, highlightAuthors, badges, esc };

  /* ---------- Publications list ---------- */
  function pubCard(p) {
    const links = [];
    if (p.doi) links.push(`<a class="pill" href="https://doi.org/${p.doi}" target="_blank" rel="noopener">${I.doi}DOI</a>`);
    if (p.arxiv) links.push(`<a class="pill" href="https://arxiv.org/abs/${p.arxiv}" target="_blank" rel="noopener">${I.file}arXiv</a>`);
    if (p.preprint) links.push(`<a class="pill" href="${p.preprint.url}" target="_blank" rel="noopener">${I.file}${esc(p.preprint.label || "Preprint")}</a>`);
    if (p.pdf) links.push(`<a class="pill" href="${p.pdf}" target="_blank" rel="noopener">${I.file}PDF</a>`);
    if (p.code) links.push(`<a class="pill" href="${p.code}" target="_blank" rel="noopener">${I.code}Code</a>`);
    (p.videos || []).forEach((v, i) => { const d = demoById(v); if (d) links.push(`<a class="pill" href="demos.html#${d.id}">${I.video}${p.videos.length > 1 ? "Video " + (i + 1) : "Video"}</a>`); });
    if (p.youtube) links.push(`<a class="pill" href="${p.youtube}" target="_blank" rel="noopener">${I.youtube}Video</a>`);
    if (p.abstract) links.push(`<button class="pill" data-toggle="abs">${I.text}Abstract</button>`);
    if (p.bibtex) links.push(`<button class="pill" data-toggle="bib">${I.quote}BibTeX</button>`);
    const venue = [p.venue, p.details, p.status === "published" && !String(p.details || "").includes(p.year) ? p.year : ""].filter(Boolean).join(", ");
    return `
      <article class="pub reveal" id="${p.id}" data-type="${p.type}" data-status="${p.status}" data-topic="${p.topic || ""}">
        <div class="pub-thumb" data-full="${p.image || ""}" data-cap="${esc(p.title)}">
          ${p.image ? `<img src="${p.image}" alt="Figure from: ${esc(p.title)}" loading="lazy">` : ""}
          <span class="venue-chip">${esc(p.venueShort || p.type)}</span>
        </div>
        <div>
          <div class="pub-badges">${badges(p)}</div>
          <h3>${esc(p.title)}</h3>
          <div class="authors">${highlightAuthors(p.authors)}</div>
          ${p.note ? `<div class="note">${esc(p.note)}</div>` : ""}
          <div class="venue">${esc(venue)}</div>
          ${p.tldr ? `<div class="tldr">${esc(p.tldr)}</div>` : ""}
          <div class="pub-links">${links.join("")}</div>
          ${p.abstract ? `<div class="pub-extra" data-extra="abs"><div class="abstract">${esc(p.abstract)}</div></div>` : ""}
          ${p.bibtex ? `<div class="pub-extra" data-extra="bib"><pre><button class="copy-btn">Copy</button><code>${esc(p.bibtex)}</code></pre></div>` : ""}
        </div>
      </article>`;
  }

  function renderPublications() {
    const root = $("#pub-root"); if (!root) return;
    const pubs = (window.PUBLICATIONS || []).slice();
    const state = { filter: "all", topic: "all", q: "" };
    const FILTERS = [
      ["all", "All", () => true],
      ["journal", "Journal articles", (p) => p.type === "journal" && p.status === "published"],
      ["conference", "Conference papers", (p) => p.type === "conference" && p.status === "published"],
      ["review", "Under review", (p) => p.status === "review"],
      ["preprint", "Preprints & in preparation", (p) => p.status === "preprint"]
    ];
    const TOPICS = [["all", "All topics"]].concat((window.THRUSTS || []).map((t) => [t.id, t.title]));
    $("#pub-filters").innerHTML = FILTERS.filter(([k, t, f]) => k === "all" || pubs.some(f)).map(([k, t, f]) =>
      `<button class="filter-btn ${k === "all" ? "active" : ""}" data-f="${k}">${t}<span class="count">${pubs.filter(f).length}</span></button>`).join("");
    $("#pub-topics").innerHTML = TOPICS.map(([k, t]) => `<button class="topic-btn ${k === "all" ? "active" : ""}" data-t="${k}">${esc(t)}</button>`).join("");
    $("#pub-search").insertAdjacentHTML("afterbegin", I.search);

    const ORDER = { published: 0, accepted: 0, preprint: 1, review: 2 };
    function draw() {
      const f = FILTERS.find((x) => x[0] === state.filter)[2];
      const q = state.q.toLowerCase();
      const list = pubs.filter(f)
        .filter((p) => state.topic === "all" || p.topic === state.topic)
        .filter((p) => !q || [p.title, p.authors, p.venue, p.abstract, p.tldr].join(" ").toLowerCase().includes(q));
      if (!list.length) { root.innerHTML = `<p class="empty">No publications match your search.</p>`; return; }
      // Groups: Under review first, then by year
      const groups = [];
      const rev = list.filter((p) => p.status === "review");
      const pre = list.filter((p) => p.status === "preprint");
      const pub = list.filter((p) => p.status === "published" || p.status === "accepted").sort((a, b) => b.year - a.year || ORDER[a.status] - ORDER[b.status]);
      if (rev.length) groups.push(["Under review", "Submitted manuscripts", rev]);
      if (pre.length) groups.push(["Preprints", "In preparation", pre]);
      [...new Set(pub.map((p) => p.year))].forEach((y) => groups.push([String(y), "", pub.filter((p) => p.year === y)]));
      root.innerHTML = groups.map(([t, sub, items]) =>
        `<section class="pub-group"><h2 class="pub-group-title"><span class="big">${t}</span>${sub ? `<span>${sub}</span>` : ""}<span>${items.length} paper${items.length > 1 ? "s" : ""}</span></h2>
         <div class="pub-list">${items.map(pubCard).join("")}</div></section>`).join("");
      observeReveal(root);
    }
    $("#pub-filters").addEventListener("click", (e) => {
      const b = e.target.closest(".filter-btn"); if (!b) return;
      $$(".filter-btn").forEach((x) => x.classList.toggle("active", x === b)); state.filter = b.dataset.f; draw();
    });
    $("#pub-topics").addEventListener("click", (e) => {
      const b = e.target.closest(".topic-btn"); if (!b) return;
      $$(".topic-btn").forEach((x) => x.classList.toggle("active", x === b)); state.topic = b.dataset.t; draw();
    });
    $("#pub-search input").addEventListener("input", (e) => { state.q = e.target.value.trim(); draw(); });
    // pre-select a topic via URL ?topic=hrc
    const t = new URLSearchParams(location.search).get("topic");
    if (t) { const b = $(`.topic-btn[data-t="${t}"]`); if (b) { b.click(); return; } }
    draw();
  }

  // abstract / bibtex toggles + copy + lightbox (delegated)
  document.addEventListener("click", (e) => {
    const tg = e.target.closest("[data-toggle]");
    if (tg) {
      const card = tg.closest(".pub"); const box = $(`[data-extra="${tg.dataset.toggle}"]`, card);
      const open = !box.classList.contains("open");
      $$(".pub-extra", card).forEach((x) => x.classList.remove("open"));
      $$("[data-toggle]", card).forEach((x) => x.classList.remove("active"));
      if (open) { box.classList.add("open"); tg.classList.add("active"); }
      return;
    }
    const cp = e.target.closest(".copy-btn");
    if (cp) {
      const txt = cp.nextElementSibling.textContent;
      navigator.clipboard && navigator.clipboard.writeText(txt).then(() => { cp.textContent = "Copied!"; setTimeout(() => (cp.textContent = "Copy"), 1500); });
      return;
    }
    const th = e.target.closest(".pub-thumb, [data-zoom]");
    if (th && th.dataset.full) { openLightbox(th.dataset.full, th.dataset.cap); }
  });
  let lb;
  function openLightbox(src, cap) {
    if (!lb) {
      lb = document.createElement("div"); lb.className = "lightbox"; lb.setAttribute("role", "dialog");
      lb.addEventListener("click", () => lb.classList.remove("open"));
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") lb.classList.remove("open"); });
      document.body.append(lb);
    }
    lb.innerHTML = `<div><img src="${src}" alt=""><div class="lb-cap">${esc(cap || "")}</div></div>`;
    lb.classList.add("open");
  }

  /* ---------- Home: news, thrusts, selected pubs ---------- */
  const THRUST_COLORS = ["c-teal", "c-blue", "c-violet", "c-rose"];
  function renderHome() {
    const news = $("#news-list");
    if (news) {
      const N = window.NEWS || []; const SHOW = 6;
      news.innerHTML = N.map((n, i) => `<li class="news-item ${i >= SHOW ? "news-more" : ""}"><div class="n-date">${esc(n.date)}</div><div class="n-body"><span class="tag tag-${(n.tag || "paper").toLowerCase()}">${esc(n.tag || "")}</span>${n.text}</div></li>`).join("");
      if (N.length > SHOW) {
        const b = document.createElement("button"); b.className = "toggle-more"; b.textContent = "Show older news ↓";
        b.addEventListener("click", () => { const ex = news.classList.toggle("expanded"); b.textContent = ex ? "Show less ↑" : "Show older news ↓"; });
        news.after(b);
      }
    }
    const tg = $("#thrust-grid");
    if (tg) tg.innerHTML = (window.THRUSTS || []).map((t, i) => `
      <a class="thrust-card reveal d${i % 2 + 1}" href="research.html#${t.id}">
        <div class="tc-media"><img class="${imgCls(t.image)}" src="${t.image}" alt="" loading="lazy"></div>
        <div class="tc-body">
          <span class="tc-icon ${THRUST_COLORS[i % 4]}">${I[t.icon] || ""}</span>
          <h3>${esc(t.title)}</h3>
          <p>${esc(t.short)}</p>
          <div class="tc-foot"><span><b>${t.pubs.map(pubById).filter(Boolean).length}</b> papers</span><span class="link-arrow">Explore ${I.arrow}</span></div>
        </div>
      </a>`).join("");
    const sp = $("#sel-pubs");
    if (sp) sp.innerHTML = (window.PUBLICATIONS || []).filter((p) => p.featured).slice(0, 6).map((p, i) => `
      <a class="sel-pub reveal d${i % 3 + 1}" href="publications.html#${p.id}">
        <div class="sp-media"><img class="${imgCls(p.image)}" src="${p.image}" alt="" loading="lazy"></div>
        <div class="sp-body">
          <div class="pub-badges">${badges(p)}</div>
          <h4>${esc(p.title)}</h4>
          <div class="sp-venue">${esc(p.status === "review" ? "Under review · " + p.venueShort : p.status === "preprint" ? "Preprint · " + p.venueShort : p.venue + ", " + p.year)}</div>
        </div>
      </a>`).join("");
    const st = $("#stats");
    if (st) {
      const pubs = window.PUBLICATIONS || [];
      const peer = pubs.filter((p) => p.status === "published" || p.status === "accepted").length;
      const jour = pubs.filter((p) => p.type === "journal" && p.status === "published").length;
      const areas = (window.THRUSTS || []).length;
      const vids = (window.DEMOS || []).length;
      st.innerHTML = [[peer, "Peer-reviewed publications"], [jour, "Journal articles"], [areas, "Research areas"], [vids, "Robot demo videos"]]
        .map(([n, l]) => `<div class="stat"><div class="num" data-count="${n}">0<em>+</em></div><div class="lbl">${l}</div></div>`).join("");
      countUp(st);
    }
    const av = $(".avatar"); if (av && P.photo) av.innerHTML = `<img src="${P.photo}" alt="${esc(P.name)}">`;
    const soc = $$(".js-social"); soc.forEach((s) => (s.innerHTML = socialIcons()));
    $$(".js-email").forEach((e) => { e.textContent = P.email; e.href = "mailto:" + P.email; });
  }
  function countUp(root) {
    const io = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (!en.isIntersecting) return; io.disconnect();
      $$("[data-count]", root).forEach((el) => {
        const n = +el.dataset.count, t0 = performance.now(), D = 1200;
        const step = (t) => { const k = Math.min(1, (t - t0) / D); el.innerHTML = Math.round(n * (1 - Math.pow(1 - k, 3))) + "<em></em>"; if (k < 1) requestAnimationFrame(step); };
        requestAnimationFrame(step);
      });
    }), { threshold: .4 });
    io.observe(root);
  }

  /* ---------- Research page ---------- */
  function renderResearch() {
    const root = $("#thrust-root"); if (!root) return;
    const T = window.THRUSTS || [];
    $("#thrust-nav").innerHTML = T.map((t, i) => `<a href="#${t.id}"><span class="n">0${i + 1}</span>${esc(t.title)}</a>`).join("");
    root.innerHTML = T.map((t, i) => {
      const papers = t.pubs.map(pubById).filter(Boolean);
      const imgs = [t.image].concat(papers.filter((p) => p.image && p.image !== t.image).slice(0, 1).map((p) => p.image));
      return `
      <article class="thrust ${i % 2 ? "flip" : ""}" id="${t.id}">
        <div class="thrust-media reveal">${imgs.map((s) => `<div class="frame" data-zoom data-full="${s}" style="cursor:zoom-in"><img src="${s}" alt="" loading="lazy"></div>`).join("")}</div>
        <div class="reveal d1">
          <div class="thrust-num">THRUST 0${i + 1}</div>
          <h2>${esc(t.title)}</h2>
          <div class="body"><p>${t.body}</p></div>
          <div class="directions"><b>Current directions:</b> ${esc(t.directions)}</div>
          <h4 style="font-family:var(--font);font-size:.82rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:22px 0 10px">Selected papers</h4>
          <ul class="thrust-papers">${papers.map((p) => `<li><a href="publications.html#${p.id}"><span class="yr">${p.status === "review" ? "Review" : p.status === "preprint" ? "Preprint" : p.year}</span><span>${esc(p.title)}</span></a></li>`).join("")}</ul>
        </div>
      </article>`;
    }).join("");
  }

  /* ---------- Demos page ---------- */
  function renderDemos() {
    const root = $("#demo-root"); if (!root) return;
    root.innerHTML = (window.DEMOS || []).map((d, i) => {
      const p = pubById(d.paper);
      return `
      <article class="demo-card reveal ${i === 0 ? "wide" : ""}" id="${d.id}">
        <div class="dc-video">
          <button class="play-overlay" data-src="${d.src}" aria-label="Play: ${esc(d.title)}">
            <img src="${d.poster}" alt="" loading="lazy"><span class="play">${I.play}</span>${d.duration ? `<span class="dur">${d.duration}</span>` : ""}
          </button>
        </div>
        <div class="dc-body">
          <h3>${esc(d.title)}</h3>
          <p>${esc(d.desc)}</p>
          <div class="pub-links">
            ${p ? `<a class="pill" href="publications.html#${p.id}">${I.file}Related paper</a>` : ""}
            ${d.youtube ? `<a class="pill" href="${d.youtube}" target="_blank" rel="noopener">${I.youtube}YouTube</a>` : ""}
          </div>
        </div>
      </article>`;
    }).join("");
    root.addEventListener("click", (e) => {
      const b = e.target.closest(".play-overlay"); if (!b) return;
      const v = document.createElement("video");
      v.src = b.dataset.src; v.controls = true; v.autoplay = true; v.playsInline = true; v.preload = "auto";
      $$("#demo-root video").forEach((x) => x.pause());
      b.replaceWith(v); v.play().catch(() => {});
    });
    if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 150); }
  }

  /* ---------- Reveal on scroll ---------- */
  let revealIO;
  function observeReveal(root = document) {
    if (!("IntersectionObserver" in window)) { $$(".reveal", root).forEach((el) => el.classList.add("in")); return; }
    revealIO = revealIO || new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); revealIO.unobserve(en.target); } }), { threshold: .08, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal:not(.in)", root).forEach((el) => revealIO.observe(el));
  }

  /* ---------- Hero video reel: play only while visible ---------- */
  function heroReel() {
    const vids = $$(".reel video"); if (!vids.length) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { vids.forEach((v) => { v.removeAttribute("autoplay"); v.pause(); }); return; }
    const io = new IntersectionObserver((ents) => ents.forEach((en) => { en.isIntersecting ? en.target.play().catch(() => {}) : en.target.pause(); }), { threshold: .2 });
    vids.forEach((v) => io.observe(v));
  }

  renderHome();
  renderResearch();
  renderPublications();
  renderDemos();
  observeReveal();
  heroReel();

  // Jump to a publication anchor after dynamic render
  if (page === "publications" && location.hash) {
    const el = document.getElementById(location.hash.slice(1));
    if (el) setTimeout(() => { el.scrollIntoView({ behavior: "smooth", block: "center" }); el.style.boxShadow = "0 0 0 3px rgba(20,184,166,.5)"; setTimeout(() => (el.style.boxShadow = ""), 2200); }, 200);
  }
  // inner pages: nav starts dark (over page hero) — same as home
})();
