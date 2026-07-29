/* =============================================================================
   MAIN.JS  —  builds the shared nav and renders the current page from
   content.js. Each .html file only sets <body data-page="…"> and a <title>.
   You should not need to edit this file to update the site — edit content.js.
   ============================================================================= */

(function () {
  "use strict";

  const $  = (s, c = document) => c.querySelector(s);
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };
  const esc = (s = "") =>
    String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // Escape, then turn [label](url) into links. External URLs open in a new tab.
  const mdInline = (s = "") =>
    esc(s).replace(/\[([^\]]+)\]\(([^)]+)\)/g, (m, label, url) =>
      `<a href="${url}"${/^https?:|\.pdf(\?|$)/i.test(url) ? ' target="_blank" rel="noopener"' : ""}>${label}</a>`);
  const isExternal = (href = "") => /^https?:|^mailto:|\.pdf$/i.test(href);

  // Small inline icons (use currentColor). Keyed by the `icon` field on a link.
  const ICONS = {
    email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7.5 8.5 6 8.5-6"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3.2 9h3.6v12H3.2zm5.8 0h3.45v1.64h.05c.48-.9 1.65-1.85 3.4-1.85 3.63 0 4.3 2.39 4.3 5.5V21h-3.6v-4.9c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.59V21H9z"/></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2.2h3.05l-6.66 7.6L23 21.8h-6.16l-4.82-6.3-5.52 6.3H3.44l7.12-8.14L2.2 2.2h6.32l4.36 5.76zm-1.07 17.77h1.69L7.24 3.94H5.43z"/></svg>`,
    substack: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 3.6h16V6H4zm0 4.5h16v2.4H4zm0 4.5L12 17l8-4.4V21l-8-4.4L4 21z"/></svg>`,
  };
  const iconFor = (k) => ICONS[k] || "";

  // Image element (fills its parent) with a graceful placeholder if the file
  // isn't there yet.
  function media(src, alt) {
    const wrap = el("div", "fill");
    if (!src) { wrap.classList.add("ph"); wrap.innerHTML = `<span>add a photo</span>`; return wrap; }
    const img = el("img", "media");
    img.loading = "eager"; img.decoding = "sync"; img.alt = alt || "";
    img.onerror = () => { wrap.classList.add("ph"); wrap.innerHTML = `<span>add<br>${esc(src.split("/").pop())}</span>`; };
    // Force a repaint on load (async-decoded images can otherwise stay blank in the fade-in layer).
    img.addEventListener("load", () => { img.style.display = "none"; void img.offsetHeight; img.style.display = ""; });
    img.src = src;
    wrap.appendChild(img);
    return wrap;
  }

  const C = (typeof CONTENT !== "undefined") ? CONTENT : null;
  if (!C) { console.error("content.js failed to load"); return; }

  const page = document.body.dataset.page || "su";
  if (C.name) document.title = C.name;   // otherwise keep the page's own <title>

  /* ---------------------------------------------------------------- nav --- */
  const nav = $("#site-nav");
  const toggle = el("button", "theme-toggle");
  toggle.id = "theme-toggle";
  toggle.setAttribute("aria-label", "Toggle dark mode");
  toggle.appendChild(el("span", "theme-dot"));

  // Right side of the nav: the section links + theme toggle (shown on every page).
  const links = el("div", "nav-links");
  (C.nav || []).filter((n) => n.page !== "su").forEach((item) => {
    const a = el("a", item.page === page ? "active" : null, esc(item.label));
    a.href = item.href;
    links.appendChild(a);
  });
  const navRight = el("div", "nav-right");
  navRight.appendChild(links);
  navRight.appendChild(toggle);

  // Left side: a "← Back" arrow on hidden pages (not in CONTENT.nav), else the name.
  const hiddenPage = !((C.nav || []).some((n) => n.page === page));
  if (hiddenPage) {
    const back = el("a", "nav-back");
    back.href = "index.html";
    back.setAttribute("aria-label", "Back to home");
    back.innerHTML = `<span class="nav-back-arrow" aria-hidden="true">←</span><span>Back</span>`;
    nav.appendChild(back);
  } else {
    const home = (C.nav || []).find((n) => n.page === "su");
    const brand = el("a", page === "su" ? "nav-name active" : "nav-name");
    brand.href = home ? home.href : "index.html";
    const nm = C.name || "Home";
    // The name wordmark, styled like the philoSuphy title: bold, with "Su" in accent.
    if (/^Su/.test(nm)) brand.innerHTML = `<span class="philo-su">Su</span>${esc(nm.slice(2))}`;
    else brand.textContent = nm;
    nav.appendChild(brand);
  }
  nav.appendChild(navRight);

  /* --------------------------------------------------------------- pages -- */
  const root = $("#page");

  // A page's heading follows its nav label, so renaming the tab renames both.
  const label = (id) => (((C.nav || []).find((n) => n.page === id) || {}).label) || "";

  const entry = (w) => {
    const a = el("a", "entry");
    a.href = w.href || "#";
    if (isExternal(w.href)) { a.target = "_blank"; a.rel = "noopener"; }
    a.innerHTML =
      `<span class="date">${esc(w.date || "")}</span>
       <span><span class="entry-title">${esc(w.title)}</span>${w.href ? `<span class="ext">↗</span>` : ""}</span>`;
    return a;
  };

  const renderers = {
    su() {
      const head = el("div", "su-head");
      const portrait = el("div", "portrait");
      portrait.appendChild(media(C.portrait, C.portraitAlt));
      const text = el("div", "su-text");
      const lede = el("div", "lede");
      (C.intro || []).forEach((p) => lede.appendChild(el("p", null, mdInline(p))));
      text.appendChild(lede);
      if (C.openToWork && C.status) text.appendChild(el("p", "status", esc(C.status)));
      head.appendChild(portrait);
      head.appendChild(text);
      root.appendChild(head);
    },

    work() {
      root.appendChild(el("div", "page-title", esc(label("work"))));
      if (C.workIntro) root.appendChild(el("p", "lead", esc(C.workIntro)));
      (C.work || []).forEach((job) => {
        const sec = el("section", "work-story");
        const name = job.link
          ? `<a href="${job.link}" target="_blank" rel="noopener">${esc(job.company)}</a>`
          : esc(job.company);
        sec.appendChild(el("h3", "work-story-name", name));
        if (job.meta) sec.appendChild(el("div", "work-story-meta", esc(job.meta)));
        if (job.image) {
          const fig = el("figure", "work-story-fig");
          const img = el("img", "work-story-img");
          img.loading = "eager"; img.decoding = "sync"; img.alt = job.company || "";
          img.onerror = () => { fig.innerHTML = `<div class="ph" style="aspect-ratio:4/5"><span>add<br>${esc(job.image.split("/").pop())}</span></div>`; };
          // Force a repaint once loaded — async-decoded images can land inside the
          // already-composited reveal layer and otherwise stay blank.
          img.addEventListener("load", () => { img.style.display = "none"; void img.offsetHeight; img.style.display = ""; });
          img.src = job.image;
          fig.appendChild(img);
          sec.appendChild(fig);
        }
        (job.story || []).forEach((p) => sec.appendChild(el("p", "work-story-p", mdInline(p))));
        root.appendChild(sec);
      });
      if (C.workOutro) root.appendChild(el("p", "work-outro", mdInline(C.workOutro)));
    },

    ai() {
      root.appendChild(el("div", "page-title", esc(label("ai"))));
      const intro = Array.isArray(C.aiIntro) ? C.aiIntro : (C.aiIntro ? [C.aiIntro] : []);
      if (intro.length) {
        const prose = el("div", "prose");
        if (C.aiQuote && C.aiQuote.text) {
          const q = el("figure", "pull-quote");
          q.innerHTML =
            `<div class="pull-quote-mark" aria-hidden="true">“</div>` +
            `<blockquote class="pull-quote-text">${esc(C.aiQuote.text)}</blockquote>` +
            (C.aiQuote.author ? `<figcaption class="pull-quote-by">${esc(C.aiQuote.author)}</figcaption>` : "");
          prose.appendChild(q);
        }
        intro.forEach((p) => prose.appendChild(el("p", null, mdInline(p))));
        root.appendChild(prose);
      }
      if ((C.projects || []).length) {
        if (C.projectsHeading) root.appendChild(el("h3", "posts-heading", esc(C.projectsHeading)));
        const rows = el("div", "rows");
        C.projects.forEach((p) => {
          const item = el("div", "project");
          const head = el("div", "project-head");
          if (p.logo) {
            const tile = el("span", "project-logo");
            const img = el("img");
            img.loading = "eager"; img.decoding = "sync"; img.alt = "";
            img.addEventListener("load", () => { img.style.display = "none"; void img.offsetHeight; img.style.display = ""; });
            img.src = p.logo;
            tile.appendChild(img);
            head.appendChild(tile);
          }
          head.appendChild(el("span", "project-name", esc(p.name)));
          if (p.meta) head.appendChild(el("span", "project-meta", esc(p.meta)));
          item.appendChild(head);
          item.appendChild(el("div", "project-desc", esc(p.description || "")));
          if (p.href) {
            const a = el("a", "project-link");
            a.href = p.href; a.target = "_blank"; a.rel = "noopener";
            a.textContent = (p.linkLabel || "View") + " ↗";
            item.appendChild(a);
          }
          rows.appendChild(item);
        });
        root.appendChild(rows);
      }
    },

    meditation() {
      root.appendChild(el("div", "page-title", esc(label("meditation"))));
      const prose = el("div", "prose");
      // Floated pull-quote (stands in for an image); prose wraps around it.
      if (C.meditationQuote && C.meditationQuote.text) {
        const q = el("figure", "pull-quote");
        q.innerHTML =
          `<div class="pull-quote-mark" aria-hidden="true">“</div>` +
          `<blockquote class="pull-quote-text">${esc(C.meditationQuote.text)}</blockquote>` +
          (C.meditationQuote.author ? `<figcaption class="pull-quote-by">${esc(C.meditationQuote.author)}</figcaption>` : "");
        prose.appendChild(q);
      }
      (C.meditationIntro || []).forEach((p) => prose.appendChild(el("p", null, mdInline(p))));
      root.appendChild(prose);

      if ((C.meditationPosts || []).length) {
        root.appendChild(el("h3", "posts-heading", "Selected writing"));
        const list = el("div", "post-cards");
        C.meditationPosts.forEach((p) => {
          const card = el("a", "post-card");
          card.href = p.href || "#";
          if (isExternal(p.href)) { card.target = "_blank"; card.rel = "noopener"; }
          const media = el("div", "post-card-media");
          if (p.image) {
            const img = el("img", "post-card-img");
            img.loading = "eager"; img.decoding = "sync"; img.alt = p.title || "";
            img.onerror = () => { media.classList.add("post-ph"); media.innerHTML = `<span>${esc(p.image.split("/").pop())}</span>`; };
            img.addEventListener("load", () => { img.style.display = "none"; void img.offsetHeight; img.style.display = ""; });
            img.src = p.image;
            media.appendChild(img);
          } else {
            media.classList.add("post-ph"); media.innerHTML = `<span>cover</span>`;
          }
          card.appendChild(media);
          const body = el("div", "post-card-body");
          body.appendChild(el("div", "post-card-title", esc(p.title)));
          if (p.subtitle) body.appendChild(el("div", "post-card-sub", esc(p.subtitle)));
          if (p.date) body.appendChild(el("div", "post-card-date", esc(p.date)));
          card.appendChild(body);
          list.appendChild(card);
        });
        root.appendChild(list);

        // < > navigation buttons instead of a scrollbar.
        const nav = el("div", "carousel-nav");
        const prev = el("button", null, "‹"); prev.type = "button"; prev.setAttribute("aria-label", "Previous");
        const next = el("button", null, "›"); next.type = "button"; next.setAttribute("aria-label", "Next");
        nav.appendChild(prev); nav.appendChild(next);
        root.appendChild(nav);

        const step = () => {
          const c = list.querySelector(".post-card");
          const gap = parseFloat(getComputedStyle(list).columnGap || getComputedStyle(list).gap) || 19;
          return c ? c.getBoundingClientRect().width + gap : 300;
        };
        const update = () => {
          prev.disabled = list.scrollLeft <= 2;
          next.disabled = list.scrollLeft + list.clientWidth >= list.scrollWidth - 2;
        };
        const go = (dir) => { list.scrollBy({ left: dir * step() }); update(); };
        prev.addEventListener("click", () => go(-1));
        next.addEventListener("click", () => go(1));
        list.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        update();
      }

      if (C.substackEmbedUrl) {
        root.appendChild(el("h3", "posts-heading", "Subscribe"));
        if (C.substackNote) root.appendChild(el("p", "substack-note", esc(C.substackNote)));
        const wrap = el("div", "subscribe");
        const frame = document.createElement("iframe");
        frame.src = C.substackEmbedUrl;
        frame.title = "Subscribe to the newsletter";
        frame.setAttribute("frameborder", "0");
        frame.setAttribute("scrolling", "no");
        frame.loading = "lazy";
        wrap.appendChild(frame);
        root.appendChild(wrap);
      }
    },

    writing() {
      root.appendChild(el("div", "page-title", "Writing"));
      if (C.writingIntro) root.appendChild(el("p", "lead", esc(C.writingIntro)));
      const rows = el("div", "rows");
      (C.writing || []).forEach((w) => rows.appendChild(entry(w)));
      root.appendChild(rows);
      if (C.writingCta && C.writingCta.href) {
        const a = el("a", "cta");
        a.href = C.writingCta.href; a.target = "_blank"; a.rel = "noopener";
        a.textContent = C.writingCta.label;
        root.appendChild(a);
      }
    },

    contact() {
      root.appendChild(el("div", "page-title", esc(label("contact"))));
      if (C.contactIntro) root.appendChild(el("p", "lead", esc(C.contactIntro)));
      const list = el("div", "contact-links");
      (C.links || []).forEach((l) => {
        const a = el("a", "contact-link");
        a.href = l.href;
        if (l.label) a.setAttribute("aria-label", l.label);
        if (isExternal(l.href)) { a.target = "_blank"; a.rel = "noopener"; }
        a.innerHTML =
          `<span class="c-icon" aria-hidden="true">${iconFor(l.icon)}</span>` +
          `<span class="c-value">${esc(l.value || l.href)}</span>`;
        list.appendChild(a);
      });
      root.appendChild(list);
      if (C.resume && C.resume.href) {
        const a = el("a", "contact-resume");
        a.href = C.resume.href; a.target = "_blank"; a.rel = "noopener";
        a.innerHTML = `${esc(C.resume.label || "Résumé")} <span aria-hidden="true">↓</span>`;
        root.appendChild(a);
      }
    },

    philosuphy() {
      // Distinct title (keeps the "Su" casing/pun rather than the uppercase page-label).
      root.appendChild(el("h1", "philo-title", `philo<span class="philo-su">Su</span>phy`));
      const P = C.philoSuphy || {};
      const introArr = Array.isArray(P.intro) ? P.intro : (P.intro ? [P.intro] : []);
      if (introArr.length) {
        const box = el("div", "philo-intro");
        introArr.forEach((t) => box.appendChild(el("p", null, mdInline(t))));
        root.appendChild(box);
      }
      const list = el("div", "principles");
      (P.principles || []).forEach((p, i) => {
        const item = el("div", "principle");
        const num = `<span class="principle-num">${String(i + 1).padStart(2, "0")}</span>`;
        const isStr = typeof p === "string";
        const title = !isStr && p.title ? `<h3 class="principle-title">${esc(p.title)}</h3>` : "";
        const body = isStr ? p : (p.body || "");
        item.innerHTML = num + `<div class="principle-text">${title}${body ? `<p class="principle-body">${mdInline(body)}</p>` : ""}</div>`;
        list.appendChild(item);
      });
      root.appendChild(list);
      if (P.outro) root.appendChild(el("p", "philo-outro", mdInline(P.outro)));
    },
  };

  (renderers[page] || renderers.su)();

  /* — Footer — */
  const foot = $("#foot");
  if (foot) foot.textContent = C.footer || "";   // empty text keeps the divider line, no text

  /* ---------------------------------------------------------------- theme */
  const html = document.documentElement;
  const saved = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  html.setAttribute("data-theme", saved || (prefersDark ? "dark" : "light"));
  toggle.addEventListener("click", () => {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });

  /* -------------------------------------------------------- gentle reveal */
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const groups = [nav, ...root.children, foot].filter(Boolean);
  groups.forEach((g, i) => {
    g.classList.add("reveal");
    if (reduce) { g.classList.add("in"); return; }
    setTimeout(() => g.classList.add("in"), 60 + i * 70);
  });

  /* ------------------------------------------- keep open rows sized on resize */
  window.addEventListener("resize", () => {
    document.querySelectorAll(".work-row.open").forEach((row) => {
      const inner = row.querySelector(".work-detail-inner");
      const det = row.querySelector(".work-detail");
      if (inner && det) det.style.height = inner.offsetHeight + "px";
    });
  });
})();
