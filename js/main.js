/* Interacciones del portafolio: navegación, tema, red animada, tecnologías, proyectos, trayectoria y contacto. */
(function () {
  "use strict";
  const D = window.PORTFOLIO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Crea elementos de forma segura (sin innerHTML con datos).
  function el(tag, attrs = {}, children = []) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else n.setAttribute(k, v);
    }
    (Array.isArray(children) ? children : [children]).forEach((c) => c != null && n.append(c));
    return n;
  }

  function toast(msg) {
    const t = $("[data-toast]");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* ---------- Tema ---------- */
  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("theme", t); } catch (e) { /* almacenamiento no disponible */ }
  }
  $(".theme-toggle").addEventListener("click", () =>
    setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"));

  /* ---------- Menú móvil y navegación activa ---------- */
  const navToggle = $(".nav-toggle");
  const navLinks = $("#nav-links");
  navToggle.addEventListener("click", () => {
    const open = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!open));
    navLinks.classList.toggle("open", !open);
  });
  $$("a", navLinks).forEach((a) => a.addEventListener("click", () => {
    navToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
  }));

  const navMap = new Map($$("a[href^='#']", navLinks).map((a) => [a.getAttribute("href").slice(1), a]));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      navMap.forEach((a) => a.classList.remove("active"));
      const a = navMap.get(e.target.id);
      if (a) a.classList.add("active");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach((s) => spy.observe(s));

  /* ---------- Datos personales ---------- */
  $("[data-summary]").textContent = D.summary;
  $("[data-age]").textContent = D.age + " años";
  $("[data-location]").textContent = D.location;
  $("[data-availability]").textContent = D.availability;
  $("[data-languages]").textContent = D.languages.join(" · ");
  $("[data-email]").textContent = D.email;
  $("[data-email-link]").href = "mailto:" + D.email;
  $("[data-github-link]").href = D.github;
  $("[data-github-link]").textContent = "github.com/" + D.githubUser;
  $("[data-location-full]").textContent = D.location + " · " + D.availability;
  $("[data-year]").textContent = new Date().getFullYear();
  $("[data-count-tech]").dataset.count = D.technologies.length;
  $("[data-count-projects]").dataset.count = D.projects.length;
  $("[data-soft]").replaceChildren(...D.softSkills.map((s) => el("li", { class: "tag", text: s })));

  if (D.photo) {
    const img = new Image();
    img.alt = "Fotografía de " + D.name;
    img.onload = () => { const f = $("[data-photo]"); f.textContent = ""; f.append(img); };
    img.src = D.photo;
  }
  if (D.cvPdf) {
    const btn = $("[data-cv]");
    btn.href = D.cvPdf;
    btn.hidden = false;
  }

  /* ---------- Texto rotativo del hero ---------- */
  (function typed() {
    const out = $("[data-typed]");
    const words = D.roles;
    if (reduceMotion) { out.textContent = words.join(" · "); return; }
    let w = 0, i = 0, deleting = false;
    (function tick() {
      const word = words[w];
      out.textContent = word.slice(0, i);
      if (!deleting && i < word.length) { i++; setTimeout(tick, 70); }
      else if (!deleting) { deleting = true; setTimeout(tick, 1600); }
      else if (i > 0) { i--; setTimeout(tick, 35); }
      else { deleting = false; w = (w + 1) % words.length; setTimeout(tick, 300); }
    })();
  })();

  /* ---------- Red animada del hero ---------- */
  (function network() {
    const canvas = $(".hero-canvas");
    const ctx = canvas.getContext("2d");
    const hero = $(".hero");
    let W = 0, H = 0, nodes = [], packets = [], running = true;
    const mouse = { x: -9999, y: -9999 };
    const LINK = 150;

    function colors() {
      const cs = getComputedStyle(document.documentElement);
      return { a: cs.getPropertyValue("--accent").trim(), b: cs.getPropertyValue("--accent-2").trim() };
    }
    let C = colors();
    new MutationObserver(() => { C = colors(); if (reduceMotion) draw(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = hero.clientWidth; H = hero.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(70, Math.max(24, (W * H) / 22000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
        r: Math.random() * 1.6 + 1.2, hub: Math.random() < .12,
      }));
      packets = [];
      if (reduceMotion) draw();
    }

    function spawnPacket() {
      const a = nodes[(Math.random() * nodes.length) | 0];
      const near = nodes.filter((n) => n !== a && Math.hypot(n.x - a.x, n.y - a.y) < LINK);
      if (near.length) packets.push({ a, b: near[(Math.random() * near.length) | 0], t: 0, s: .012 + Math.random() * .02 });
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      const all = nodes.concat([{ x: mouse.x, y: mouse.y, mouse: true }]);
      for (let i = 0; i < all.length; i++) {
        for (let j = i + 1; j < all.length; j++) {
          const p = all[i], q = all[j];
          const m = p.mouse || q.mouse;
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          const lim = m ? LINK * 1.3 : LINK;
          if (d < lim) {
            ctx.globalAlpha = (1 - d / lim) * (m ? .55 : .28);
            ctx.strokeStyle = m ? C.a : C.b;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
      }
      nodes.forEach((n) => {
        ctx.fillStyle = n.hub ? C.a : C.b;
        ctx.globalAlpha = n.hub ? .9 : .6;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.hub ? n.r + 1.4 : n.r, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1;
      ctx.fillStyle = C.a;
      packets.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.a.x + (p.b.x - p.a.x) * p.t, p.a.y + (p.b.y - p.a.y) * p.t, 2.2, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function step() {
      if (!running) return;
      nodes.forEach((n) => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
        const dx = n.x - mouse.x, dy = n.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 90 && d > 0) { n.x += (dx / d) * .6; n.y += (dy / d) * .6; }
      });
      if (Math.random() < .12 && packets.length < 18) spawnPacket();
      packets = packets.filter((p) => (p.t += p.s) < 1);
      draw();
      requestAnimationFrame(step);
    }

    hero.addEventListener("pointermove", (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    hero.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });
    window.addEventListener("resize", resize);
    resize();
    if (!reduceMotion) {
      const resume = (on) => { const was = running; running = on; if (running && !was) requestAnimationFrame(step); };
      new IntersectionObserver(([e]) => resume(e.isIntersecting && !document.hidden)).observe(hero);
      document.addEventListener("visibilitychange", () => resume(!document.hidden));
      requestAnimationFrame(step);
    }
  })();

  /* ---------- Tecnologías ---------- */
  const projectName = (id) => (D.projects.find((p) => p.id === id) || {}).name || id;

  function techIcon(t, cls = "tech-icon") {
    const i = el("span", { class: cls, text: t.abbr, "aria-hidden": "true" });
    i.style.background = t.color;
    i.style.color = t.ink;
    return i;
  }

  // Mini-stack en el hero
  $("[data-hero-stack]").replaceChildren(...D.technologies
    .filter((t) => ["web", "lang", "mobile", "data"].includes(t.cat))
    .map((t) => {
      const a = el("a", { href: "#tecnologias", title: t.name, "aria-label": t.name }, techIcon(t, "stack-icon"));
      a.addEventListener("click", () => setTimeout(() => setTechFilter(t.cat), 50));
      return el("li", {}, a);
    }));

  const techGrid = $("[data-tech-grid]");
  D.technologies.forEach((t) => {
    const catName = (D.techCategories.find((c) => c.id === t.cat) || {}).name || "";
    const card = el("article", { class: "tech-card reveal", "data-cat": t.cat, "data-name": t.name.toLowerCase() }, [
      el("div", { class: "tech-top" }, [techIcon(t), el("div", {}, [el("h3", { text: t.name }), el("p", { class: "tech-cat mono", text: catName })])]),
      el("p", { class: "tech-desc", text: t.desc }),
    ]);
    if (t.projects && t.projects.length) {
      card.append(el("div", { class: "tech-projects" }, [
        el("span", { class: "muted", text: "Aplicada en:" }),
        ...t.projects.map((id) => {
          const b = el("button", { type: "button", class: "link-btn", text: projectName(id) });
          b.addEventListener("click", () => openProject(id));
          return b;
        }),
      ]));
    }
    card.style.setProperty("--tech-color", t.color);
    techGrid.append(card);
  });

  const techFilters = $("[data-tech-filters]");
  const cats = [{ id: "all", name: "Todas" }].concat(D.techCategories);
  cats.forEach((c) => {
    const n = c.id === "all" ? D.technologies.length : D.technologies.filter((t) => t.cat === c.id).length;
    const b = el("button", { type: "button", class: "chip-btn", "data-cat": c.id, "aria-pressed": String(c.id === "all") }, [
      document.createTextNode(c.name + " "), el("span", { class: "chip-count", text: String(n) }),
    ]);
    b.addEventListener("click", () => setTechFilter(c.id));
    techFilters.append(b);
  });

  let techCat = "all";
  const techSearch = $("[data-tech-search]");
  function setTechFilter(cat) {
    techCat = cat;
    $$("button", techFilters).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === cat)));
    applyTech();
  }
  function applyTech() {
    const q = techSearch.value.trim().toLowerCase();
    let n = 0;
    $$(".tech-card", techGrid).forEach((c) => {
      const show = (techCat === "all" || c.dataset.cat === techCat) && (!q || c.dataset.name.includes(q));
      c.hidden = !show;
      if (show) { n++; c.classList.add("visible"); }
    });
    $("[data-tech-count]").textContent = `${n} de ${D.technologies.length} tecnologías`;
    $("[data-tech-empty]").hidden = n > 0;
  }
  techSearch.addEventListener("input", applyTech);
  applyTech();

  /* ---------- Proyectos ---------- */
  const ICONS = {
    ia: "M12 3a4 4 0 0 0-4 4v1a3 3 0 0 0-3 3v1a3 3 0 0 0 3 3v1a4 4 0 0 0 8 0v-1a3 3 0 0 0 3-3v-1a3 3 0 0 0-3-3V7a4 4 0 0 0-4-4zM9 12h.01M15 12h.01M10 16h4",
    iot: "M5 12a7 7 0 0 1 14 0M8 12a4 4 0 0 1 8 0M12 12v8M9 20h6",
    seguridad: "M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6zM9.5 12l2 2 3.5-4",
    movil: "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2",
    web: "M3 5h18v14H3zM3 9h18M7 7h.01M10 7h.01",
  };
  const TAG_NAMES = { ia: "IA", iot: "IoT", seguridad: "Seguridad", movil: "Móvil", web: "Web" };

  function icon(tag) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    const p = document.createElementNS(ns, "path");
    p.setAttribute("d", ICONS[tag] || ICONS.web);
    svg.append(p);
    return svg;
  }

  const grid = $("[data-projects]");
  D.projects.forEach((p) => {
    const card = el("article", { class: "project-card reveal" + (p.featured ? " featured" : ""), "data-tags": p.tags.join(" ") }, [
      el("div", { class: "project-visual", "aria-hidden": "true" }, [el("span", { class: "project-icon" }, icon(p.tags[0]))]),
      el("div", { class: "project-body" }, [
        el("p", { class: "project-badge mono", text: (p.featured ? "★ Destacado · " : "") + p.badge }),
        el("h3", { text: p.name }),
        el("p", { class: "project-role", text: p.role }),
        el("p", { class: "project-text", text: p.featured ? p.description : p.tagline }),
        el("ul", { class: "project-highlights" }, p.highlights.map((h) => el("li", { text: h }))),
        el("div", { class: "project-foot" }, [
          el("span", { class: "project-tags" }, p.tags.map((t) => el("span", { class: "tag", text: TAG_NAMES[t] || t }))),
          (() => {
            const b = el("button", { type: "button", class: "btn btn-small btn-ghost", "aria-haspopup": "dialog", text: "Ver detalles" });
            b.addEventListener("click", () => openProject(p.id));
            return b;
          })(),
        ]),
      ]),
    ]);
    grid.append(card);
  });

  $$("[data-project-filters] button").forEach((b) => b.addEventListener("click", () => {
    const f = b.dataset.filter;
    $$("[data-project-filters] button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    $$(".project-card", grid).forEach((c) => {
      c.hidden = f !== "all" && !c.dataset.tags.split(" ").includes(f);
      c.classList.add("visible");
    });
  }));

  const modal = $("[data-modal]");
  function openProject(id) {
    const p = D.projects.find((x) => x.id === id);
    if (!p) return;
    $("[data-modal-badge]").textContent = p.badge;
    $("[data-modal-title]").textContent = p.name;
    $("[data-modal-role]").textContent = "Rol: " + p.role;
    $("[data-modal-desc]").textContent = p.description;
    $("[data-modal-highlights]").replaceChildren(...p.highlights.map((h) => el("li", { text: h })));
    const techs = D.technologies.filter((t) => (t.projects || []).includes(id));
    $("[data-modal-tech]").replaceChildren(...techs.map((t) => el("span", { class: "modal-tech-item" }, [techIcon(t, "stack-icon"), document.createTextNode(t.name)])));
    const links = $("[data-modal-links]");
    links.replaceChildren();
    if (p.repo) links.append(el("a", { class: "btn btn-small btn-primary", href: p.repo, target: "_blank", rel: "noopener noreferrer", text: "Ver código" }));
    if (p.demo) links.append(el("a", { class: "btn btn-small btn-ghost", href: p.demo, target: "_blank", rel: "noopener noreferrer", text: "Ver demo" }));
    if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
  }
  $("[data-modal-close]").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

  /* ---------- Trayectoria ---------- */
  const tl = $("[data-timeline-list]");
  function renderTimeline(kind) {
    tl.replaceChildren(...D[kind].map((it, i) => {
      const li = el("li", {}, [
        el("span", { class: "t-date", text: it.date }),
        el("h3", { text: it.title }),
        el("p", { class: "t-org", text: it.org }),
        el("ul", {}, it.points.map((pt) => el("li", { text: pt }))),
      ]);
      li.style.animationDelay = i * 90 + "ms";
      return li;
    }));
  }
  const segTabs = $$(".seg [role=tab]");
  function selectTab(tab, focus) {
    segTabs.forEach((t) => { const on = t === tab; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; });
    if (focus) tab.focus();
    renderTimeline(tab.dataset.timeline);
    tl.setAttribute("aria-labelledby", tab.id);
  }
  segTabs.forEach((t, i) => {
    t.addEventListener("click", () => selectTab(t));
    t.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      selectTab(segTabs[(i + (e.key === "ArrowRight" ? 1 : -1) + segTabs.length) % segTabs.length], true);
    });
  });
  renderTimeline("experience");

  /* ---------- Contacto ---------- */
  $("[data-copy-email]").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(D.email); toast("Correo copiado al portapapeles"); }
    catch (e) { toast(D.email); }
  });

  $("[data-contact-form]").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const name = f.name.value.trim(), subject = f.subject.value.trim(), msg = f.message.value.trim();
    const err = $("[data-contact-error]");
    if (!name || !subject || !msg) { err.textContent = "Completa nombre, asunto y mensaje."; return; }
    err.textContent = "";
    window.location.href = "mailto:" + D.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(msg + "\n\n— " + name);
    toast("Abriendo tu aplicación de correo…");
  });

  /* ---------- Contadores ---------- */
  const counters = new IntersectionObserver((entries, obs) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      obs.unobserve(e.target);
      const target = Number(e.target.dataset.count);
      if (reduceMotion) { e.target.textContent = target; return; }
      const t0 = performance.now();
      (function f(t) {
        const k = Math.min(1, (t - t0) / 1200);
        e.target.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(f);
      })(t0);
    });
  }, { threshold: .6 });
  $$("[data-count]").forEach((c) => counters.observe(c));

  /* ---------- Aparición al hacer scroll ---------- */
  const rev = new IntersectionObserver((entries, obs) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } });
  }, { threshold: .12 });
  $$(".reveal").forEach((r) => rev.observe(r));
})();
