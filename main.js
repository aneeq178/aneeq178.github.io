(() => {
  const S = window.SITE || {};
  const ALL = (window.PROJECTS || []).filter(p => !p.hidden);
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = s => document.querySelector(s);

  const ICONS = {
    github: '<svg viewBox="0 0 24 24"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/></svg>',
    email: '<svg viewBox="0 0 24 24"><path d="M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5v-13zm2 .9v.3l8 5.2 8-5.2v-.3H4zm16 2.7-7.5 4.9a1 1 0 0 1-1 0L4 9.1V18h16V9.1z"/></svg>',
    web: '<svg viewBox="0 0 24 24"><path d="M14 3h7v7h-2V6.4l-9.3 9.3-1.4-1.4L17.6 5H14V3zM5 5h5v2H5v12h12v-5h2v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M4 2.6v18.8c0 .5.6.8 1 .5L21 12.5c.4-.3.4-.8 0-1L5 2.1c-.4-.3-1 0-1 .5z"/></svg>',
    apple: '<svg viewBox="0 0 24 24"><path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.8 1.3 10.3.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.7-1-2.7-4.2zM13.9 5c.7-.9 1.2-2 1-3.2-1 0-2.2.7-3 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.3-.6 3-1.3z"/></svg>'
  };

  // ---------- Profile ----------
  document.querySelectorAll("[data-name]").forEach(e => S.name && (e.textContent = S.name));
  document.querySelectorAll("[data-initials]").forEach(e => S.initials && (e.textContent = S.initials));
  if (S.openToWork === false) $("#status").remove();
  if (S.photo) $("#portrait").classList.add("has-photo"), $("#portrait").innerHTML = `<img src="${esc(S.photo)}" alt="${esc(S.name)}" />`;

  const socials = [
    S.github && { href: S.github, label: "GitHub", icon: "github" },
    S.linkedin && { href: S.linkedin, label: "LinkedIn", icon: "linkedin" },
    S.email && { href: "mailto:" + S.email, label: "Email", icon: "email" }
  ].filter(Boolean);
  $("#hero-socials").innerHTML = socials.map(s => `<a href="${esc(s.href)}" aria-label="${s.label}" target="_blank" rel="noopener">${ICONS[s.icon]}</a>`).join("");
  $("#contact-cta").innerHTML =
    (S.email ? `<a class="btn btn-primary" href="mailto:${esc(S.email)}">Say hello <span aria-hidden="true">→</span></a>` : "") +
    (S.resume ? `<a class="btn btn-ghost" href="${esc(S.resume)}" download>Download résumé</a>` : "");
  $("#contact-links").innerHTML = [
    S.email && `<a href="mailto:${esc(S.email)}">${esc(S.email)}</a>`,
    S.linkedin && `<a href="${esc(S.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`,
    S.github && `<a href="${esc(S.github)}" target="_blank" rel="noopener">GitHub</a>`
  ].filter(Boolean).join("");

  // ---------- Featured projects ----------
  const tags = t => `<div class="tags">${(t || []).map(x => `<span>${esc(x)}</span>`).join("")}</div>`;
  $("#featured").innerHTML = ALL.filter(p => p.featured).map(p => `
    <section id="${esc(p.id)}" class="feature container">
      <div class="feature-top">
        <div class="reveal">
          <p class="eyebrow">${esc(p.kicker)}</p>
          <h2>${esc(p.title)}</h2>
          <p class="lede">${esc(p.tagline)}</p>
          <p class="desc">${esc(p.text)}</p>
          ${tags(p.tags)}
        </div>
        <div class="showcase reveal" data-id="${esc(p.id)}">
          <div class="showcase-bar"><i></i><i></i><i></i><span>${esc(p.id)} / ${esc((p.shots && p.shots[0] || "").toLowerCase().replace(/\s+/g, "-"))}</span></div>
          <button class="showcase-img" data-open="${esc(p.id)}" data-index="0" aria-label="Open ${esc(p.title)} images"><img src="${esc(p.images[0])}" alt="${esc(p.title)}: ${esc(p.shots && p.shots[0] || "")}" /></button>
          ${p.images.length > 1 ? `<div class="shot-tabs">${p.images.map((_, i) => `<button class="${i ? "" : "on"}" data-shot="${i}">${esc(p.shots && p.shots[i] || "Image " + (i + 1))}</button>`).join("")}</div>` : ""}
        </div>
      </div>
      ${p.features ? `<div class="features">${p.features.map(f => `<div class="feat reveal"><h3>${f.ai ? '<span class="ai-mark">AI</span>' : ""}${esc(f.title)}</h3><p>${esc(f.text)}</p></div>`).join("")}</div>` : ""}
      ${p.flow ? `<div class="flow reveal"><h3>${esc(p.flowTitle || "How it works")}</h3>${p.flowText ? `<p>${esc(p.flowText)}</p>` : ""}<ol>${p.flow.map(s => `<li><b>${esc(s.title)}</b><span>${esc(s.text)}</span></li>`).join("")}</ol></div>` : ""}
    </section>`).join("");

  document.querySelectorAll(".showcase").forEach(box => {
    const p = ALL.find(x => x.id === box.dataset.id);
    box.querySelectorAll("[data-shot]").forEach(b => b.addEventListener("click", () => {
      const i = +b.dataset.shot;
      box.querySelector(".showcase-img img").src = p.images[i];
      box.querySelector(".showcase-img").dataset.index = i;
      box.querySelector(".showcase-bar span").textContent = `${p.id} / ${(p.shots && p.shots[i] || "").toLowerCase().replace(/\s+/g, "-")}`;
      box.querySelectorAll("[data-shot]").forEach(x => x.classList.toggle("on", x === b));
    }));
  });

  // ---------- Selected work grid ----------
  const work = ALL.filter(p => !p.featured);
  const media = p => {
    if (!p.images || !p.images.length)
      return `<div class="work-media icons" aria-hidden="true">${(p.icon || p.tags || []).slice(0, 4).map(t => `<span>${esc(t)}</span>`).join("")}</div>`;
    const count = p.images.length > 1 ? `<span class="count">${p.images.length} images</span>` : "";
    if (p.layout === "phones")
      return `<button class="work-media phones" data-open="${esc(p.id)}" data-index="0" aria-label="Open ${esc(p.title)} gallery">${p.images.slice(0, 3).map((src, i) => `<img src="${esc(src)}" alt="${esc(p.title)} screen ${i + 1}" loading="lazy" />`).join("")}${count}</button>`;
    return `<button class="work-media" data-open="${esc(p.id)}" data-index="0" aria-label="Open ${esc(p.title)} gallery"><img src="${esc(p.images[0])}" alt="${esc(p.title)}" loading="lazy" />${count}</button>`;
  };
  $("#work-grid").innerHTML = work.map(p => `
    <article class="work reveal${p.wide ? " wide" : ""}" id="p-${esc(p.id)}">
      ${media(p)}
      <div class="work-body">
        <div class="work-meta">
          <div class="badges">${(p.badges || []).map(b => `<span>${esc(b)}</span>`).join("")}</div>
          <div class="work-links">${(p.links || []).map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener" aria-label="${esc(l.label)}" title="${esc(l.label)}">${ICONS[l.icon] || ICONS.web}</a>`).join("")}</div>
        </div>
        <h3>${esc(p.title)}</h3>
        ${p.subtitle ? `<p class="sub">${esc(p.subtitle)}</p>` : ""}
        <p class="text">${esc(p.text)}</p>
        ${tags(p.tags)}
      </div>
    </article>`).join("");
  // Fill the last row of the 3-column layout: first 2 cards are wide, then rows of 3.
  const cards = [...document.querySelectorAll(".work")];
  const rest = cards.length - 2;
  if (rest > 0 && rest % 3 === 2) cards.slice(-2).forEach(c => c.classList.add("wide"));
  if (rest > 0 && rest % 3 === 1) cards[cards.length - 1].style.gridColumn = "1 / -1";

  // ---------- Lightbox ----------
  const lb = $("#lightbox"), lbImg = lb.querySelector("img"), lbCap = lb.querySelector(".lb-cap");
  let cur = null, idx = 0;
  const show = () => {
    lbImg.src = cur.images[idx];
    lbImg.alt = `${cur.title} image ${idx + 1}`;
    lbCap.textContent = `${cur.title} · ${idx + 1} / ${cur.images.length}`;
    lb.querySelector(".lb-prev").hidden = lb.querySelector(".lb-next").hidden = cur.images.length < 2;
  };
  const close = () => { lb.hidden = true; document.body.style.overflow = ""; };
  const step = d => { idx = (idx + d + cur.images.length) % cur.images.length; show(); };
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-open]");
    if (!t) return;
    cur = ALL.find(p => p.id === t.dataset.open); idx = +t.dataset.index || 0;
    show(); lb.hidden = false; document.body.style.overflow = "hidden"; lb.querySelector(".lb-close").focus();
  });
  lb.querySelector(".lb-close").onclick = close;
  lb.querySelector(".lb-prev").onclick = () => step(-1);
  lb.querySelector(".lb-next").onclick = () => step(1);
  lb.addEventListener("click", e => { if (e.target === lb) close(); });
  document.addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  // ---------- Stack (from the CV) ----------
  const STACK = {
    "AI & agents": ["OpenAI API", "Google Gemini API", "Autonomous AI agents", "n8n workflow automation", "AI chatbots", "Tool / function calling", "AI-assisted development"],
    "Languages": ["JavaScript", "TypeScript", "Python", "Dart", "Java", "Rust"],
    "Frontend, desktop & mobile": ["React.js", "Next.js", "Redux", "Electron.js", "Flutter", "Responsive UI"],
    "Backend & data": ["Node.js", "Express.js", "REST APIs", "Webhooks", "PostgreSQL", "Firebase", "Redis"],
    "Real-time & events": ["MQTT", "WebSockets", "Socket.io", "WebRTC", "LiveKit", "Event-driven services", "Cron jobs & timers"],
    "Cloud, DevOps & integrations": ["Google Cloud (GCP)", "Docker", "Cloudflare", "CI/CD", "Git", "Postman", "Ezekia CRM", "Google Maps API", "Payment gateways"]
  };
  $("#stack-grid").innerHTML = Object.entries(STACK).map(([k, v]) => `<div class="stack reveal"><h3>${esc(k)}</h3>${tags(v)}</div>`).join("");

  const MARQUEE = ["OpenAI", "Gemini", "AI agents", "n8n", "Node.js", "TypeScript", "React", "Next.js", "Electron", "Flutter", "PostgreSQL", "Redis", "MQTT", "LiveKit", "Docker", "GCP"];
  $("#marquee").innerHTML = [...MARQUEE, ...MARQUEE].map(s => `<span>${esc(s)}</span>`).join("");

  // ---------- Theme, menu, reveal, counters ----------
  $("#theme-toggle").addEventListener("click", () => {
    const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem("theme", t); } catch (e) {}
  });
  const header = $(".header"), menuBtn = $("#menu-btn");
  menuBtn.addEventListener("click", () => { const o = header.classList.toggle("open"); menuBtn.setAttribute("aria-expanded", o); });
  document.querySelectorAll(".nav a").forEach(a => a.addEventListener("click", () => { header.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); }));

  document.querySelectorAll(".section > h2, .section > .eyebrow, .xp, .about-text, .stats, .edu-card").forEach(el => el.classList.add("reveal"));
  const count = el => {
    const end = +el.dataset.count, t0 = performance.now();
    const tick = t => { const k = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    e.target.querySelectorAll("[data-count]").forEach(count);
    io.unobserve(e.target);
  }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

  $("#year").textContent = new Date().getFullYear();
})();
