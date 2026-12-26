/* ==========================================================================
   MAIN APPLICATION CONTROLLER — ABHISHEK ENGG PORTFOLIO
   Includes Image + PDF Certificate Preview Support
   ========================================================================== */
(function () {
  const DATA = window.PORTFOLIO_DATA;
  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!DATA) return;

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  function wireImageFallbacks(root = document) {
    root.querySelectorAll("img").forEach((img) => {
      const showFb = () => {
        img.style.display = "none";
        const fb = img.nextElementSibling;
        if (fb && fb.classList.contains("img-fallback")) fb.hidden = false;
      };
      img.addEventListener("error", showFb, { once: true });
      if (img.complete && img.naturalWidth === 0) showFb();
    });
  }

  function initSharedDossier() {
    const overlay = document.getElementById("dossier-overlay");
    const codeEl = document.getElementById("dossier-code");
    const contentEl = document.getElementById("dossier-content");
    const closeBtn = document.getElementById("dossier-close");

    function openDossier(codeLabel, htmlBody) {
      if (!overlay || !contentEl) return;
      if (codeEl) codeEl.textContent = codeLabel;
      contentEl.innerHTML = htmlBody;
      overlay.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn?.focus();
      refreshIcons();
    }

    function closeDossier() {
      if (!overlay) return;
      overlay.hidden = true;
      document.body.style.overflow = "";
    }

    closeBtn?.addEventListener("click", closeDossier);
    overlay?.addEventListener("click", (e) => { if (e.target === overlay) closeDossier(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && overlay && !overlay.hidden) closeDossier(); });

    window.OPEN_DOSSIER_MODAL = openDossier;
    window.CLOSE_DOSSIER_MODAL = closeDossier;
  }

  function initNavbar() {
    const toggle = document.getElementById("nav-toggle");
    const drawer = document.getElementById("nav-drawer");
    const links = Array.from(document.querySelectorAll('#nav-links a[href^="#"]'));
    const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

    if (toggle && drawer) {
      toggle.addEventListener("click", () => {
        const open = drawer.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      links.forEach((l) => l.addEventListener("click", () => {
        drawer.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }));
    }

    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      let activeId = "";
      sections.forEach((sec) => { if (y >= sec.offsetTop - 170) activeId = sec.id; });
      links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${activeId}`));
    }, { passive: true });
  }

  function renderJourney() {
    const tl = document.getElementById("journey-timeline");
    if (tl) {
      tl.innerHTML = DATA.timeline.map((item) => `
        <article class="glass tl-node">
          <div class="edu-top">
            <span class="mono-pill">${item.date}</span>
            <span class="badge badge-muted">${item.badge}</span>
          </div>
          <h4>${item.title}</h4>
          <p>${item.desc}</p>
        </article>
      `).join("");
    }

    const gal = document.getElementById("journey-gallery");
    if (gal) {
      gal.innerHTML = DATA.journeyGallery.map((g, idx) => `
        <article class="glass photo-card" tabindex="0" role="button" data-lb-type="journey" data-lb-idx="${idx}" aria-label="Enlarge ${g.title}">
          <div class="photo-thumb">
            <img src="${g.src}" alt="${g.title}" loading="lazy" />
            <div class="img-fallback" hidden>
              <i data-lucide="image" aria-hidden="true"></i>
              <strong>${g.title}</strong>
              <span>${g.fallback}</span>
            </div>
          </div>
          <div class="photo-meta">
            <strong>${g.title}</strong>
            <span>${g.subtitle}</span>
          </div>
        </article>
      `).join("");
      wireImageFallbacks(gal);
    }
  }

  function renderSkillsAndSystem() {
    const sysDeck = document.getElementById("system-deck");
    if (sysDeck && Array.isArray(DATA.workstationSystem)) {
      sysDeck.innerHTML = DATA.workstationSystem.map((s) => `
        <div class="sys-node">
          <div class="sys-node-top">
            <i data-lucide="${s.icon}" aria-hidden="true"></i>
            <span>${s.tag}</span>
          </div>
          <strong>${s.title}</strong>
          <span>${s.desc}</span>
        </div>
      `).join("");
    }

    const grid = document.getElementById("skills-grid");
    const bar = document.getElementById("skill-filters");
    if (!grid) return;

    grid.innerHTML = DATA.skills.map((s) => {
      const bars = [1, 2, 3, 4].map((n) => `<span class="${n <= s.level ? "on" : ""}"></span>`).join("");
      return `
        <article class="glass skill-card reveal" data-cat="${s.category}">
          <div class="edu-top">
            <span class="mono-dim">${s.code}</span>
            <span class="badge ${s.badge}">${s.status}</span>
          </div>
          <h3>${s.name}</h3>
          <p>${s.desc}</p>
          <div class="meter" aria-label="Stage ${s.level} of 4">${bars}</div>
          <span class="mono-dim">Stage ${s.level} / 4</span>
          <button type="button" class="dossier-trigger" data-open-skill="${s.id}">
            <span>Open Skill Dossier</span>
            <i data-lucide="arrow-right" aria-hidden="true"></i>
          </button>
        </article>
      `;
    }).join("");

    if (bar) {
      bar.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-pill");
        if (!btn) return;
        const f = btn.dataset.filter;
        bar.querySelectorAll(".filter-pill").forEach((b) => {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-selected", String(b === btn));
        });
        grid.querySelectorAll(".skill-card").forEach((c) => {
          c.hidden = !(f === "all" || c.dataset.cat === f);
        });
      });
    }

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-skill]");
      if (!btn) return;
      const s = DATA.skills.find((x) => x.id === btn.dataset.openSkill);
      if (!s || !s.dossier || !window.OPEN_DOSSIER_MODAL) return;
      const d = s.dossier;
      window.OPEN_DOSSIER_MODAL(`${s.code} // SKILL DOSSIER`, `
        <div class="dossier-hero">
          <span class="badge ${s.badge}">${s.status}</span>
          <h2 id="dossier-title">${s.name}</h2>
          <div class="tags">
            <span class="tag">${s.code}</span>
            <span class="tag">Stage ${s.level} / 4</span>
            <span class="tag">${s.category.toUpperCase()}</span>
          </div>
        </div>
        <div class="dossier-grid">
          <section class="dossier-block span-2"><h4>01. Capability Overview</h4><p>${d.overview}</p></section>
          <section class="dossier-block"><h4>02. Modules &amp; Concepts</h4><p>${d.modules}</p></section>
          <section class="dossier-block"><h4>03. Practical Engineering Application</h4><p>${d.application}</p></section>
          <section class="dossier-block"><h4>04. Verification / License / Proof</h4><p>${d.proof}</p></section>
          <section class="dossier-block"><h4>05. Workstation &amp; System Setup</h4><p>${d.system}</p></section>
          <section class="dossier-block span-2"><h4>06. Next Growth Milestone</h4><p>${d.roadmap}</p></section>
        </div>
      `);
    });
  }

  function projectSchematicSvg(type) {
    if (type === "drone") {
      return `<svg viewBox="0 0 360 200" aria-hidden="true"><rect width="360" height="200" fill="#050c1a"/><g stroke="#00e0ff" stroke-width="1.8" fill="none"><line x1="115" y1="54" x2="245" y2="146"/><line x1="245" y1="54" x2="115" y2="146"/><polygon points="180,74 210,100 180,126 150,100" fill="rgba(0,224,255,0.12)"/><circle cx="115" cy="54" r="24" stroke-dasharray="4 3" stroke="rgba(0,224,255,0.55)"/><circle cx="245" cy="54" r="24" stroke-dasharray="4 3" stroke="rgba(0,224,255,0.55)"/><circle cx="115" cy="146" r="24" stroke-dasharray="4 3" stroke="rgba(0,224,255,0.55)"/><circle cx="245" cy="146" r="24" stroke-dasharray="4 3" stroke="rgba(0,224,255,0.55)"/></g></svg>`;
    }
    if (type === "gear") {
      return `<svg viewBox="0 0 360 200" aria-hidden="true"><rect width="360" height="200" fill="#050c1a"/><g transform="translate(150,100)" stroke="#00e0ff" fill="rgba(0,224,255,0.08)" stroke-width="1.8"><circle r="50" stroke-dasharray="6 4"/><circle r="40"/><circle r="14" fill="#050c1a"/></g><g transform="translate(228,100)" stroke="#2563eb" fill="rgba(37,99,235,0.12)" stroke-width="1.8"><circle r="28" stroke-dasharray="5 3"/><circle r="20"/><circle r="8" fill="#050c1a"/></g></svg>`;
    }
    if (type === "fea") {
      return `<svg viewBox="0 0 360 200" aria-hidden="true"><defs><linearGradient id="feaG" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#ef4444"/><stop offset="45%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#00e0ff"/></linearGradient></defs><rect width="360" height="200" fill="#050c1a"/><rect x="64" y="62" width="14" height="76" fill="#1e293b" stroke="#94a8c7"/><path d="M78,84 L290,94 L290,114 L78,116 Z" fill="url(#feaG)" fill-opacity="0.32" stroke="url(#feaG)" stroke-width="2"/><line x1="278" y1="44" x2="278" y2="86" stroke="#00e0ff" stroke-width="2"/><text x="242" y="40" fill="#00e0ff" font-family="JetBrains Mono" font-size="10">LOAD F</text></svg>`;
    }
    return `<svg viewBox="0 0 360 200" aria-hidden="true"><rect width="360" height="200" fill="#050c1a"/><g stroke="#00e0ff" stroke-width="1.7" fill="rgba(0,224,255,0.07)"><polygon points="105,126 180,158 255,126 180,94"/><polygon points="105,74 180,106 255,74 180,42" fill="rgba(37,99,235,0.14)"/><line x1="105" y1="74" x2="105" y2="126"/><line x1="180" y1="106" x2="180" y2="158"/><line x1="255" y1="74" x2="255" y2="126"/></g></svg>`;
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    const bar = document.getElementById("project-filters");
    if (!grid) return;

    grid.innerHTML = DATA.projects.map((p) => `
      <article class="glass proj-card reveal" data-cats="${p.categories.join("|")}">
        <div class="proj-banner">
          ${projectSchematicSvg(p.svgType)}
          <span class="badge ${p.badgeClass} proj-status-float">${p.status}</span>
        </div>
        <div class="proj-body">
          <span class="mono-dim">${p.code} &bull; ${p.categories[0]}</span>
          <h3>${p.title}</h3>
          <p>${p.summary}</p>
          <div class="tags">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
          <button type="button" class="dossier-trigger" data-open-project="${p.id}">
            <span>Open Engineering Dossier</span>
            <i data-lucide="arrow-right" aria-hidden="true"></i>
          </button>
        </div>
      </article>
    `).join("");

    if (bar) {
      bar.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-pill");
        if (!btn) return;
        const cat = btn.dataset.cat;
        bar.querySelectorAll(".filter-pill").forEach((b) => {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-selected", String(b === btn));
        });
        grid.querySelectorAll(".proj-card").forEach((c) => {
          const cats = c.dataset.cats.split("|");
          c.hidden = !(cat === "all" || cats.includes(cat));
        });
      });
    }

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-project]");
      if (!btn) return;
      const p = DATA.projects.find((x) => x.id === btn.dataset.openProject);
      if (!p || !window.OPEN_DOSSIER_MODAL) return;
      const d = p.dossier;
      const bomRows = d.bom.map((r) => `<tr><td>${r.item}</td><td>${r.qty}</td><td>${r.mat}</td><td>${r.status}</td></tr>`).join("");

      window.OPEN_DOSSIER_MODAL(`${p.code} // ${p.status.toUpperCase()}`, `
        <div class="dossier-hero">
          <span class="badge ${p.badgeClass}">${p.status}</span>
          <h2 id="dossier-title">${p.title}</h2>
          <div class="tags">${p.categories.map((c) => `<span class="tag">${c}</span>`).join("")}</div>
        </div>
        <div class="dossier-grid">
          <section class="dossier-block span-2"><h4>01. Project Overview</h4><p>${d.overview}</p></section>
          <section class="dossier-block"><h4>02. Engineering Problem</h4><p>${d.problem}</p></section>
          <section class="dossier-block"><h4>03. Design Objective</h4><p>${d.objective}</p></section>
          <section class="dossier-block"><h4>04. CAD Model</h4><p>${d.cadModel}</p></section>
          <section class="dossier-block"><h4>05. Technical Drawings</h4><p>${d.drawings}</p></section>
          <section class="dossier-block"><h4>06. Key Dimensions</h4><p>${d.dimensions}</p></section>
          <section class="dossier-block"><h4>07. Engineering Calculations</h4><p>${d.calculations}</p></section>
          <section class="dossier-block"><h4>08. Materials</h4><p>${d.materials}</p></section>
          <section class="dossier-block"><h4>09. Design Decisions</h4><p>${d.decisions}</p></section>
          <section class="dossier-block span-2"><h4>10. Assembly &amp; Exploded View</h4><p>${d.assembly}</p></section>
          <section class="dossier-block span-2">
            <h4>11. Bill of Materials (BOM)</h4>
            <table class="bom-table">
              <thead><tr><th>Component</th><th>Qty</th><th>Material / Spec</th><th>Status</th></tr></thead>
              <tbody>${bomRows}</tbody>
            </table>
          </section>
          <section class="dossier-block span-2"><h4>12. Challenges &amp; Learning Outcomes</h4><p>${d.outcomes}</p></section>
        </div>
      `);
    });
  }

  function initDrawings() {
    const tabs = document.getElementById("drawing-tabs");
    const sheetMap = {
      "1": document.getElementById("drawing-sheet-1"),
      "2": document.getElementById("drawing-sheet-2"),
      "3": document.getElementById("drawing-sheet-3"),
      "4": document.getElementById("drawing-sheet-4")
    };

    if (tabs) {
      tabs.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-pill");
        if (!btn) return;
        const id = btn.dataset.sheet;
        tabs.querySelectorAll(".filter-pill").forEach((b) => {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-selected", String(b === btn));
        });
        Object.entries(sheetMap).forEach(([k, el]) => {
          if (el) el.hidden = k !== id;
        });
      });
    }

    const GDT = {
      perp: { sym: "⊥", title: "Perpendicularity (Orientation)", desc: "Limits axial tilt of the gear mounting face relative to bore datum axis A for uniform bearing seating.", frame: "[ ⊥ | 0.05 | A ] — Two parallel planes 0.05 mm apart at 90° to Datum A." },
      flat: { sym: "⏥", title: "Flatness (Form)", desc: "Constrains all points on the hub face between two parallel planes 0.02 mm apart without requiring a datum.", frame: "[ ⏥ | 0.02 ] — Standalone form control." },
      runout: { sym: "↗", title: "Circular Runout (Runout)", desc: "Checks radial or axial wobble across one 360° revolution about primary datum bore axis A.", frame: "[ ↗ | 0.03 | A ] — Measured per section via dial indicator." },
      pos: { sym: "⌖", title: "True Position (Location)", desc: "Defines permissible center deviation of a hole or bolt circle from exact basic coordinates relative to Datum A.", frame: "[ ⌖ | Ø0.10 (M) | A ] — Cylindrical zone at Maximum Material Condition." }
    };

    const list = document.getElementById("gdt-btns");
    if (list) {
      list.addEventListener("click", (e) => {
        const btn = e.target.closest(".gdt-chip");
        if (!btn) return;
        const d = GDT[btn.dataset.gdt];
        if (!d) return;
        list.querySelectorAll(".gdt-chip").forEach((b) => b.classList.toggle("active", b === btn));
        document.getElementById("gdt-sym").textContent = d.sym;
        document.getElementById("gdt-title").textContent = d.title;
        document.getElementById("gdt-desc").textContent = d.desc;
        document.getElementById("gdt-frame").textContent = d.frame;
      });
    }
  }

  function initSimulations() {
    const tabs = document.getElementById("sim-tabs");
    const fwBox = document.getElementById("sim-flywheel");
    const gyBox = document.getElementById("sim-gyro");

    if (tabs) {
      tabs.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-pill");
        if (!btn) return;
        const mode = btn.dataset.sim;
        tabs.querySelectorAll(".filter-pill").forEach((b) => {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-selected", String(b === btn));
        });
        fwBox.hidden = mode !== "flywheel";
        gyBox.hidden = mode !== "gyro";
        if (mode === "flywheel") calcFlywheel();
        else calcGyro();
      });
    }

    const fwI = document.getElementById("fw-i");
    const fwN = document.getElementById("fw-n");
    const fwCs = document.getElementById("fw-cs");
    const fwC = document.getElementById("fw-canvas");

    function calcFlywheel() {
      if (!fwI || !fwC) return;
      const I = Number(fwI.value), N = Number(fwN.value), Cs = Number(fwCs.value);
      const w = (2 * Math.PI * N) / 60;
      const ke = 0.5 * I * w * w;
      const dE = I * w * w * Cs;

      document.getElementById("fw-i-out").textContent = `${I.toFixed(1)} kg·m²`;
      document.getElementById("fw-n-out").textContent = `${N} RPM`;
      document.getElementById("fw-cs-out").textContent = Cs.toFixed(3);
      document.getElementById("fw-omega").textContent = w.toFixed(2);
      document.getElementById("fw-ke").textContent = Math.round(ke).toLocaleString("en-IN");
      document.getElementById("fw-de").textContent = dE.toFixed(1);

      const ctx = fwC.getContext("2d");
      const W = fwC.width, H = fwC.height, px0 = 46, mid = H / 2, plotW = W - px0 - 20;
      const amp = Math.min(82, Math.max(18, (dE / 1500) * 65 + 16));
      ctx.clearRect(0, 0, W, H);

      ctx.strokeStyle = "rgba(0,224,255,0.12)";
      ctx.strokeRect(px0, 22, plotW, H - 52);
      ctx.setLineDash([6, 4]); ctx.strokeStyle = "#f59e0b";
      ctx.beginPath(); ctx.moveTo(px0, mid); ctx.lineTo(W - 20, mid); ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      for (let x = 0; x <= plotW; x += 2) {
        const y = mid - Math.sin((x / plotW) * Math.PI * 4) * amp;
        if (x === 0) ctx.moveTo(px0, mid);
        ctx.lineTo(px0 + x, y);
      }
      ctx.lineTo(W - 20, mid); ctx.closePath();
      ctx.fillStyle = "rgba(0,224,255,0.13)"; ctx.fill();

      ctx.beginPath();
      for (let x = 0; x <= plotW; x += 2) {
        const y = mid - Math.sin((x / plotW) * Math.PI * 4) * amp;
        if (x === 0) ctx.moveTo(px0 + x, y); else ctx.lineTo(px0 + x, y);
      }
      ctx.strokeStyle = "#00e0ff"; ctx.lineWidth = 2.3; ctx.stroke();

      ctx.fillStyle = "#94a8c7"; ctx.font = "11px JetBrains Mono, monospace";
      ctx.fillText("Tmean", 5, mid + 4);
      ctx.fillText("0", px0 - 3, H - 12); ctx.fillText("π", px0 + plotW / 2 - 4, H - 12); ctx.fillText("2π", W - 32, H - 12);
      ctx.fillStyle = "#00e0ff"; ctx.fillText(`ΔE ≈ ${dE.toFixed(1)} J`, px0 + 12, 40);
    }

    const gyI = document.getElementById("gy-i");
    const gyN = document.getElementById("gy-n");
    const gyWp = document.getElementById("gy-wp");
    const gyC = document.getElementById("gy-canvas");

    function arrow(ctx, x1, y1, x2, y2, col, txt) {
      const a = Math.atan2(y2 - y1, x2 - x1);
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - 11 * Math.cos(a - 0.38), y2 - 11 * Math.sin(a - 0.38));
      ctx.lineTo(x2 - 11 * Math.cos(a + 0.38), y2 - 11 * Math.sin(a + 0.38));
      ctx.closePath(); ctx.fill();
      ctx.font = "12px JetBrains Mono, monospace"; ctx.fillText(txt, x2 + 8, y2 + 4);
    }

    function calcGyro() {
      if (!gyI || !gyC) return;
      const I = Number(gyI.value), N = Number(gyN.value), wp = Number(gyWp.value);
      const w = (2 * Math.PI * N) / 60;
      const C = I * w * wp;
      document.getElementById("gy-i-out").textContent = `${I.toFixed(1)} kg·m²`;
      document.getElementById("gy-n-out").textContent = `${N} RPM`;
      document.getElementById("gy-wp-out").textContent = `${wp.toFixed(2)} rad/s`;
      document.getElementById("gy-omega").textContent = w.toFixed(2);
      document.getElementById("gy-c").textContent = `${C.toFixed(1)} N·m`;

      const ctx = gyC.getContext("2d");
      const W = gyC.width, H = gyC.height, cx = W / 2 - 22, cy = H / 2 + 10;
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(0,224,255,0.45)"; ctx.fillStyle = "rgba(0,224,255,0.08)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(cx, cy, 26, 62, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      const s1 = Math.min(132, 52 + (N / 2400) * 80);
      const s2 = Math.min(94, 42 + (wp / 2.5) * 52);
      const s3 = Math.min(114, 38 + (C / 1200) * 76);
      arrow(ctx, cx, cy, cx + s1, cy, "#00e0ff", `Spin ω (${w.toFixed(1)} rad/s)`);
      arrow(ctx, cx, cy, cx, cy - s2, "#3b82f6", "Precession ωp");
      arrow(ctx, cx, cy, cx - s3 * 0.72, cy + s3 * 0.52, "#f59e0b", `Couple C (${C.toFixed(0)} N·m)`);
    }

    [fwI, fwN, fwCs].forEach((el) => el && el.addEventListener("input", calcFlywheel));
    [gyI, gyN, gyWp].forEach((el) => el && el.addEventListener("input", calcGyro));
    calcFlywheel();
    calcGyro();
  }

  /* ------------------------------------------------------------------------
     INDUSTRIAL EXPOSURE & CERTIFICATES (SUPPORTS IMAGES + PDF)
     ------------------------------------------------------------------------ */
  function renderIndustrialAndCerts() {
    const indGrid = document.getElementById("industrial-grid");
    if (indGrid) {
      indGrid.innerHTML = DATA.industrialExposure.map((item, idx) => `
        <article class="glass ind-card reveal">
          <div class="ind-media" tabindex="0" role="button" data-lb-type="industrial" data-lb-idx="${idx}" aria-label="Enlarge ${item.org} photo">
            <img src="${item.image}" alt="${item.org} — ${item.type}" loading="lazy" />
            <div class="img-fallback" hidden>
              <i data-lucide="factory" aria-hidden="true"></i>
              <strong>${item.org}</strong>
              <span>${item.fallback}</span>
            </div>
          </div>
          <div class="ind-body">
            <div class="edu-top">
              <span class="badge ${item.badge}">${item.type}</span>
              <span class="mono-dim">${item.period}</span>
            </div>
            <h3>${item.org}</h3>
            <p class="mono-dim">${item.location}</p>
            <p>${item.summary}</p>
            <ul class="clean-list">${item.learnings.map((l) => `<li>${l}</li>`).join("")}</ul>
          </div>
        </article>
      `).join("");
      wireImageFallbacks(indGrid);
    }

    const certGrid = document.getElementById("cert-grid");
    if (certGrid) {
      certGrid.innerHTML = DATA.certificates.map((c, idx) => {
        const isPdf = c.image.toLowerCase().endsWith(".pdf");
        const mediaHtml = isPdf
          ? `<iframe src="${c.image}#toolbar=0&navpanes=0&scrollbar=0" title="${c.title}" style="width:100%;height:100%;border:0;pointer-events:none;background:#ffffff;"></iframe>`
          : `<img src="${c.image}" alt="${c.title} certificate" loading="lazy" />
             <div class="img-fallback" hidden>
               <i data-lucide="award" aria-hidden="true"></i>
               <strong>${c.title}</strong>
               <span>${c.fallback}</span>
             </div>`;
        return `
          <article class="glass cert-card reveal" tabindex="0" role="button" data-lb-type="cert" data-lb-idx="${idx}" aria-label="Preview certificate: ${c.title}">
            <div class="cert-thumb">${mediaHtml}</div>
            <div class="cert-info">
              <span class="mono-pill">${c.date}</span>
              <h3>${c.title}</h3>
              <p class="cert-issuer">${c.issuer}</p>
              <p class="cert-note">${c.desc}</p>
            </div>
          </article>
        `;
      }).join("");
      wireImageFallbacks(certGrid);
    }

    const lb = document.getElementById("lightbox");
    const lbTitle = document.getElementById("lb-title");
    const lbMeta = document.getElementById("lb-meta");
    const lbBody = document.getElementById("lb-body");
    const lbDesc = document.getElementById("lb-desc");
    const lbClose = document.getElementById("lb-close");

    function openLightbox(type, idx) {
      let item;
      if (type === "cert") item = DATA.certificates[idx];
      else if (type === "industrial") item = DATA.industrialExposure[idx];
      else item = DATA.journeyGallery[idx];
      if (!item || !lb) return;

      const src = item.image || item.src;
      const isPdf = src.toLowerCase().endsWith(".pdf");
      lbTitle.textContent = item.title || item.org;
      lbMeta.textContent = item.issuer ? `${item.issuer} • ${item.date}` : (item.period || item.subtitle || "");
      lbDesc.textContent = item.desc || item.summary || "";

      if (isPdf) {
        lbBody.innerHTML = `
          <div style="width:100%;display:flex;flex-direction:column;gap:12px;align-items:center;">
            <iframe src="${src}" title="${lbTitle.textContent}" style="width:100%;height:64vh;border:1px solid var(--hairline);border-radius:10px;background:#ffffff;"></iframe>
            <a href="${src}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="padding:8px 18px;font-size:0.85rem;">Open Full PDF</a>
          </div>
        `;
      } else {
        lbBody.innerHTML = `
          <img src="${src}" alt="${lbTitle.textContent}" />
          <div class="img-fallback" hidden>
            <i data-lucide="image-off" aria-hidden="true"></i>
            <strong>Image File Not Yet Placed</strong>
            <span>${item.fallback}</span>
          </div>
        `;
        wireImageFallbacks(lbBody);
      }
      refreshIcons();
      lb.hidden = false;
      lbClose.focus();
    }

    const closeLb = () => { if (lb) lb.hidden = true; };

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-lb-type]");
      if (trigger) openLightbox(trigger.dataset.lbType, Number(trigger.dataset.lbIdx));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const trigger = document.activeElement?.closest?.("[data-lb-type]");
        if (trigger) { e.preventDefault(); openLightbox(trigger.dataset.lbType, Number(trigger.dataset.lbIdx)); }
      }
      if (e.key === "Escape" && lb && !lb.hidden) closeLb();
    });
    if (lbClose) lbClose.addEventListener("click", closeLb);
    if (lb) lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  }

  /* ------------------------------------------------------------------------
     SOFTWARE & LIVE GITHUB SYNC
     ------------------------------------------------------------------------ */
  async function initSoftwareSection() {
    const grid = document.getElementById("software-grid");
    const status = document.getElementById("gh-sync-status");
    if (!grid) return;

    const cards = [...DATA.softwareStatic];

    try {
      const res = await fetch(`https://api.github.com/users/${DATA.profile.githubUser}/repos?sort=updated&per_page=8`);
      if (res.ok) {
        const repos = await res.json();
        const publicRepos = Array.isArray(repos) ? repos.filter((r) => !r.fork) : [];
        if (publicRepos.length > 0) {
          status.textContent = `Verified ${publicRepos.length} public repositor${publicRepos.length > 1 ? "ies" : "y"} from github.com/${DATA.profile.githubUser}.`;
          publicRepos.slice(0, 4).forEach((repo, i) => {
            const lower = repo.name.toLowerCase();
            if (lower.includes("weather") || lower.includes("portfolio")) return;
            cards.push({
              code: `GH-0${i + 1}`,
              status: repo.homepage ? "Live Website" : "Verified GitHub Repo",
              badge: "badge-green",
              title: repo.name.replace(/[-_]+/g, " "),
              desc: repo.description || "Public repository hosted on Abhishek Kumar's GitHub profile.",
              tags: [repo.language || "Web / Code", repo.homepage ? "Live Demo" : "GitHub Live"],
              url: repo.homepage || repo.html_url
            });
          });
        } else {
          status.textContent = "GitHub profile active — public repositories will appear automatically as they are published.";
        }
      } else {
        status.textContent = "Visit github.com/Abhirana0610 directly to browse live repositories.";
      }
    } catch {
      status.textContent = "Offline / rate-limited preview — open github.com/Abhirana0610 for live repositories.";
    }

    grid.innerHTML = cards.map((c) => {
      const isInternal = c.url && c.url.startsWith("#");
      const isLiveSite = c.url && !isInternal && !c.url.includes("github.com/");
      const linkText = c.linkText || (isInternal ? "Explore Live" : (isLiveSite ? "Open Live Website" : "Inspect on GitHub"));
      const targetAttr = isInternal ? "" : 'target="_blank" rel="noopener noreferrer"';
      const iconName = isInternal ? "arrow-up-right" : "external-link";
      return `
        <article class="glass sw-card reveal">
          <div class="edu-top">
            <span class="mono-dim">${c.code}</span>
            <span class="badge ${c.badge}">${c.status}</span>
          </div>
          <h3>${c.title}</h3>
          <p>${c.desc}</p>
          <div class="tags">${c.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
          ${c.url ? `<a href="${c.url}" ${targetAttr} class="sw-link"><span>${linkText}</span><i data-lucide="${iconName}" aria-hidden="true"></i></a>` : ""}
        </article>
      `;
    }).join("");
    refreshIcons();
  }

  function initResumeAndContact() {
    const printBtn = document.getElementById("btn-print-pdf");
    const txtBtn = document.getElementById("btn-download-txt");

    if (printBtn) {
      printBtn.addEventListener("click", () => {
        showToast("Opening print dialog — choose 'Save as PDF' for your ATS resume.");
        window.print();
      });
    }

    if (txtBtn) {
      txtBtn.addEventListener("click", () => {
        const lines = [
          "ABHISHEK KUMAR",
          "B.Tech Mechanical Engineering (Batch 2024-2028, 5th Sem) | CSVTU",
          "Email: abhishekranab20400764@gmail.com",
          "LinkedIn: https://www.linkedin.com/in/abhishek-kumar-81941b2a7/",
          "GitHub: https://github.com/Abhirana0610",
          "========================================================================",
          "EDUCATION",
          "- B.Tech Mechanical Engineering (2024-2028) | Rungta College of Engineering and Technology (CSVTU) | Prior CGPA: 7.0",
          "- Class 12 (2022-2024) | JAC Board | 63%",
          "- Class 10 (2020-2022) | JAC Board | 79.83%",
          "",
          "INDUSTRIAL TRAINING & EXPOSURE",
          "- Vocational Training: Steel Intech Private Limited (01/07/2026 - 31/07/2026)",
          "  Areas: Continuous Casting Machines & Hot Rolling Mill, Mechanical Assembly, QC/Testing, CAD Drawings, Maintenance.",
          "- Industrial Visit: MSME Technology Centre, Durg (18/12/2025)",
          "- Skill Program (Enrolled): Plastics Product Mfg. & 3D Printing (CIPET IPT-Raipur / RISU)",
          "",
          "TECHNICAL SKILLS",
          "- CAD & Design (Active Learning/Licensed): AutoCAD, 3DEXPERIENCE SOLIDWORKS Design Standard",
          "- Programming & Web: HTML5, CSS3, JavaScript, C, C++, MS Office",
          "- Planned Roadmap: Creo, CATIA, ANSYS, Python",
          "",
          "CERTIFICATES & ACHIEVEMENTS",
          "- Vocational Training Certificate — Steel Intech Private Limited (July 2026)",
          "- NASA Open Science Essentials Certificate (Sept 16, 2026)",
          "- Google's Gemini Academy 2025 (Dec 22, 2025)",
          "- MY Bharat Budget Quest 2026 — Finalist, Stage Speaker & Award Recipient (Apr 12-13, 2026)",
          "- Viksit Bharat Young Leaders Dialogue (VBYLD) 2027 — District PPT Qualifier (Nov 2026)",
          "- MSME Technology Centre Industrial Visit (Dec 18, 2025) | Constitution Day Quiz 2026 | Nasha Mukt Yuva for Viksit Bharat",
          "- NSS Volunteer (2 Years, CSVTU) — 7-Day Rural Camp (Mar 2026)"
        ].join("\n");

        const blob = new Blob([lines], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "Abhishek_Kumar_Mechanical_Engineering_Resume.txt";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast("Downloaded Abhishek_Kumar_Mechanical_Engineering_Resume.txt");
      });
    }

    document.querySelectorAll(".copy-chip").forEach((btn) => {
      btn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(btn.dataset.copy);
          showToast(`Copied: ${btn.dataset.copy}`);
        } catch {
          showToast(`Copy manually: ${btn.dataset.copy}`);
        }
      });
    });

    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("cf-feedback");
    const copyDraft = document.getElementById("cf-copy");

    const readForm = () => ({
      name: document.getElementById("cf-name").value.trim(),
      email: document.getElementById("cf-email").value.trim(),
      subject: document.getElementById("cf-subject").value.trim(),
      message: document.getElementById("cf-message").value.trim()
    });

    if (copyDraft) {
      copyDraft.addEventListener("click", async () => {
        const f = readForm();
        const txt = `From: ${f.name || "Visitor"} (${f.email || "no-email"})\nSubject: ${f.subject || "Portfolio Inquiry"}\n\n${f.message}`;
        try { await navigator.clipboard.writeText(txt); showToast("Draft copied to clipboard."); }
        catch { showToast("Clipboard blocked — please copy manually."); }
      });
    }

    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const f = readForm();
        if (!f.name || !f.email || !f.subject || !f.message) {
          feedback.textContent = "Please complete all fields before submitting.";
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) {
          feedback.textContent = "Please enter a valid email address.";
          return;
        }

        const endpoint = DATA.profile.formspreeEndpoint;
        if (endpoint && endpoint.startsWith("https://")) {
          feedback.textContent = "Sending message...";
          try {
            const res = await fetch(endpoint, {
              method: "POST",
              headers: { "Content-Type": "application/json", Accept: "application/json" },
              body: JSON.stringify(f)
            });
            if (res.ok) {
              feedback.textContent = "Message sent successfully. Thank you for reaching out!";
              form.reset();
              showToast("Message delivered.");
              return;
            }
          } catch { /* Fall through to mailto */ }
        }

        const body = `Name: ${f.name}\nEmail: ${f.email}\n\n${f.message}`;
        feedback.textContent = "Opening your default mail client with the pre-filled inquiry...";
        showToast("Email draft opened.");
        window.location.href = `mailto:${DATA.profile.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(body)}`;
      });
    }
  }

  function initMotion() {
    if (REDUCED_MOTION || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".hero-copy > *", {
      y: 18, opacity: 0, duration: 0.65, stagger: 0.07, ease: "power2.out", clearProps: "transform,opacity"
    });

    document.querySelectorAll(".reveal").forEach((el) => {
      gsap.from(el, {
        y: 20, opacity: 0, duration: 0.55, ease: "power2.out", clearProps: "transform,opacity",
        scrollTrigger: { trigger: el, start: "top 92%", once: true }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initSharedDossier();
    initNavbar();
    wireImageFallbacks();
    renderJourney();
    renderSkillsAndSystem();
    renderProjects();
    initDrawings();
    initSimulations();
    renderIndustrialAndCerts();
    initSoftwareSection();
    initResumeAndContact();
    refreshIcons();
    initMotion();
  });
})();
