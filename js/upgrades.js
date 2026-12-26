/* ==========================================================================
   PORTFOLIO STUDIO UPGRADES v3 — ABHISHEK ENGG
   1. 31-Color Smooth Automatic Accent Flow (4 Base + 27 New Studio Palettes)
   2. Owner-PIN Protected 1st–4th Year Multi-Photo Journey Archive (PIN: 0610)
   3. Full-Function CAD Drawings Studio (Pan, Zoom, Live X/Y mm, Classic Print, Export .SVG, Fullscreen)
   4. Right-Side Telemetry Rail, Spotlight Glass, Expanded Ctrl+K Search & Back-to-Top
   ========================================================================== */
(function () {
  const VAULT_KEY = "abhishek_btech_multi_photos_v2";
  const OWNER_PIN = "0610"; // Change your private unlock PIN here anytime

  // 31 Distinct Futuristic Studio Palettes (4 Original + 27 New)
  const STUDIO_COLORS = [
    { name: "Electric Cyan",    c1: "#00e0ff", c2: "#2563eb", g3: "#e0f2fe" },
    { name: "Titanium Gold",    c1: "#f5b942", c2: "#ea580c", g3: "#ffedd5" },
    { name: "Emerald Matrix",   c1: "#10b981", c2: "#0d9488", g3: "#d1fae5" },
    { name: "Aero Crimson",     c1: "#fb7185", c2: "#e11d48", g3: "#ffe4e6" },
    { name: "Cobalt Pulse",     c1: "#38bdf8", c2: "#1d4ed8", g3: "#dbeafe" },
    { name: "Plasma Violet",    c1: "#a78bfa", c2: "#7c3aed", g3: "#ede9fe" },
    { name: "Hyper Magenta",    c1: "#f472b6", c2: "#db2777", g3: "#fce7f3" },
    { name: "Solar Amber",      c1: "#fbbf24", c2: "#d97706", g3: "#fef3c7" },
    { name: "Neon Lime",        c1: "#a3e635", c2: "#65a30d", g3: "#ecfccb" },
    { name: "Arctic Ice",       c1: "#67e8f9", c2: "#0891b2", g3: "#cffafe" },
    { name: "Coral Flame",      c1: "#fb923c", c2: "#ea580c", g3: "#ffedd5" },
    { name: "Laser Pink",       c1: "#e879f9", c2: "#c026d3", g3: "#fae8ff" },
    { name: "Mint Reactor",     c1: "#34d399", c2: "#059669", g3: "#d1fae5" },
    { name: "Indigo Nova",      c1: "#818cf8", c2: "#4f46e5", g3: "#e0e7ff" },
    { name: "Turbo Orange",     c1: "#f97316", c2: "#c2410c", g3: "#ffedd5" },
    { name: "Deep Aqua",        c1: "#2dd4bf", c2: "#0f766e", g3: "#ccfbf1" },
    { name: "Ruby Spark",       c1: "#f87171", c2: "#dc2626", g3: "#fee2e2" },
    { name: "Sapphire Core",    c1: "#60a5fa", c2: "#2563eb", g3: "#dbeafe" },
    { name: "Orchid Glow",      c1: "#c084fc", c2: "#9333ea", g3: "#f3e8ff" },
    { name: "Cyber Chartreuse", c1: "#bef264", c2: "#4d7c0f", g3: "#f7fee7" },
    { name: "Sunset Copper",    c1: "#fdba74", c2: "#b45309", g3: "#fef3c7" },
    { name: "Oceanic Teal",     c1: "#22d3ee", c2: "#0e7490", g3: "#ecfeff" },
    { name: "Rose Quartz",      c1: "#fda4af", c2: "#be123c", g3: "#fff1f2" },
    { name: "Jade Circuit",     c1: "#4ade80", c2: "#15803d", g3: "#dcfce7" },
    { name: "Helios Yellow",    c1: "#fde047", c2: "#ca8a04", g3: "#fef9c3" },
    { name: "Royal Amethyst",   c1: "#d8b4fe", c2: "#6d28d9", g3: "#f5f3ff" },
    { name: "Glacier Sky",      c1: "#7dd3fc", c2: "#0369a1", g3: "#e0f2fe" },
    { name: "Tangerine Arc",    c1: "#fb923c", c2: "#dc2626", g3: "#ffedd5" },
    { name: "Fuchsia Beam",     c1: "#f0abfc", c2: "#a21caf", g3: "#fdf4ff" },
    { name: "Steel Silver",     c1: "#cbd5e1", c2: "#475569", g3: "#f8fafc" },
    { name: "Seafoam Pulse",    c1: "#5eead4", c2: "#0284c7", g3: "#f0fdfa" }
  ];

  // Permanent multi-photo support: place extra photos in assets/images/ and add paths below
  const YEAR_META = [
    {
      year: "1",
      label: "1st Year",
      status: "Completed",
      badge: "badge-green",
      title: "Engineering Foundations & Campus Beginning",
      desc: "Started B.Tech Mechanical Engineering at RCET (CSVTU), hands-on workshop labs, engineering graphics, and joining NSS.",
      highlights: [
        "Entered B.Tech Mechanical Engineering (Batch 2024–2028) under CSVTU.",
        "Completed core workshop practice, engineering graphics, and foundational physics/mechanics labs.",
        "Enrolled as a National Service Scheme (NSS) CSVTU volunteer and began C/C++ & web development basics."
      ],
      defaultPhotos: ["assets/images/year-1.png"]
    },
    {
      year: "2",
      label: "2nd Year (2025–26)",
      status: "Completed",
      badge: "badge-green",
      title: "Steel Intech Training, NSS Camp & National Stage",
      desc: "One-month vocational training at Steel Intech Pvt. Ltd., 7-day NSS rural camp, Adobe Hackathon, and MY Bharat Budget Quest award.",
      highlights: [
        "Completed 1-month Vocational Training at Steel Intech Pvt. Ltd. (Continuous Casting, Hot Rolling Mills, CAD & QC).",
        "Completed 7-day NSS rural camp & field survey (March 2026).",
        "Qualified as Finalist, Stage Speaker & Award Recipient at MY Bharat Budget Quest 2026 (April 2026)."
      ],
      defaultPhotos: ["assets/images/year-2.jpg"]
    },
    {
      year: "3",
      label: "3rd Year (2026–27)",
      status: "Current • 5th Sem",
      badge: "badge-cyan",
      title: "SOLIDWORKS, Robotics Capstone & VBYLD",
      desc: "Active 5th Semester building licensed SOLIDWORKS skills, NASA Open Science badge, VBYLD District PPT round, and Drone capstone.",
      highlights: [
        "Licensed 3DEXPERIENCE SOLIDWORKS Design Standard and active Autodesk AutoCAD drafting practice.",
        "Earned NASA Open Science Essentials digital badge (Sept 2026) & advanced to VBYLD 2027 District PPT Presentation.",
        "Developing Phase 1 of the B.Tech Robotics & Drone Systems structural platform + CIPET 3D Printing track."
      ],
      defaultPhotos: ["assets/images/year-3.jpeg"]
    },
    {
      year: "4",
      label: "4th Year (2027–28)",
      status: "Upcoming",
      badge: "badge-amber",
      title: "Final-Year Capstone & Graduation Milestone",
      desc: "Reserved journey archive for final-year robotics/drone completion, ANSYS FEA validation, placements, and convocation memories.",
      highlights: [
        "Phase-2 complete hardware, control integration, and testing of B.Tech Robotics / Drone project.",
        "ANSYS Static Structural & Modal FEA validation paired with full GD&T production drawing sets.",
        "Industrial CAD/Robotics internships, final-year showcase, and B.Tech graduation."
      ],
      defaultPhotos: ["assets/images/year-4.jpg"]
    }
  ];

  function hexToRgba(hex, alpha) {
    const clean = hex.replace("#", "");
    const n = parseInt(clean, 16);
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(window.__upgToast);
    window.__upgToast = setTimeout(() => el.classList.remove("show"), 3200);
  }

  /* ------------------------------------------------------------------------
     1. 31-COLOR SMOOTH AUTOMATIC ACCENT FLOW
     ------------------------------------------------------------------------ */
  let colorIdx = 0;
  let autoFlowOn = true;
  let colorTimer = null;

  function applyStudioColor(idx, announce = false) {
    colorIdx = ((idx % STUDIO_COLORS.length) + STUDIO_COLORS.length) % STUDIO_COLORS.length;
    const p = STUDIO_COLORS[colorIdx];
    const root = document.documentElement.style;
    root.setProperty("--cyan", p.c1);
    root.setProperty("--blue", p.c2);
    root.setProperty("--grad-1", p.c1);
    root.setProperty("--grad-2", p.c2);
    root.setProperty("--grad-3", p.g3);
    root.setProperty("--cyan-soft", hexToRgba(p.c1, 0.13));
    root.setProperty("--hairline-strong", hexToRgba(p.c1, 0.44));
    root.setProperty("--spotlight", hexToRgba(p.c1, 0.14));
    if (announce) toast(`Theme (${colorIdx + 1}/31): ${p.name}`);
  }

  function initAutoColorFlow() {
    const btn = document.getElementById("theme-auto-btn");
    const lbl = document.getElementById("theme-auto-label");

    applyStudioColor(0, false);
    clearInterval(colorTimer);
    colorTimer = setInterval(() => {
      if (!document.hidden && autoFlowOn) {
        applyStudioColor(colorIdx + 1, false);
      }
    }, 8000);

    btn?.addEventListener("click", () => {
      autoFlowOn = !autoFlowOn;
      if (lbl) lbl.textContent = autoFlowOn ? "Auto 31" : "Locked";
      toast(autoFlowOn
        ? "31-Color slow auto flow resumed."
        : `Color locked on ${STUDIO_COLORS[colorIdx].name} (${colorIdx + 1}/31).`
      );
    });
  }

  /* ------------------------------------------------------------------------
     2. RIGHT-SIDE VERTICAL TELEMETRY RAIL
     ------------------------------------------------------------------------ */
  function initTelemetryRail() {
    const sections = [
      { id: "home", label: "Home" },
      { id: "about", label: "About" },
      { id: "journey", label: "Journey & Photos" },
      { id: "skills", label: "Skills & System" },
      { id: "projects", label: "Projects" },
      { id: "lab-3d", label: "3D Lab" },
      { id: "drawings", label: "CAD Drawings" },
      { id: "simulation", label: "Analysis" },
      { id: "industrial", label: "Industrial" },
      { id: "certificates", label: "Certificates" },
      { id: "software", label: "Software" },
      { id: "contact", label: "Resume & Contact" }
    ].filter((s) => document.getElementById(s.id));

    if (!sections.length) return;

    const rail = document.createElement("aside");
    rail.className = "telemetry-rail";
    rail.setAttribute("aria-label", "Section Scroll Telemetry");
    rail.innerHTML =
      sections.map((s) => `<button type="button" class="rail-dot" data-target="${s.id}" data-label="${s.label}" aria-label="Jump to ${s.label}"></button>`).join("") +
      `<span class="rail-pct" id="rail-pct">0%</span>`;
    document.body.appendChild(rail);

    const dots = Array.from(rail.querySelectorAll(".rail-dot"));
    const pctEl = rail.querySelector("#rail-pct");

    rail.addEventListener("click", (e) => {
      const dot = e.target.closest(".rail-dot");
      if (dot) document.getElementById(dot.dataset.target)?.scrollIntoView({ behavior: "smooth" });
    });

    const onScroll = () => {
      const y = window.scrollY;
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      if (pctEl) pctEl.textContent = `${Math.round(Math.min(100, (y / max) * 100))}%`;
      let activeId = sections[0].id;
      sections.forEach((s) => {
        const el = document.getElementById(s.id);
        if (el && y >= el.offsetTop - 220) activeId = s.id;
      });
      dots.forEach((d) => d.classList.toggle("active", d.dataset.target === activeId));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------------
     3. OWNER-LOCKED 1ST–4TH YEAR COMPLETE JOURNEY PHOTO ARCHIVE
     ------------------------------------------------------------------------ */
  function loadVault() {
    try { return JSON.parse(localStorage.getItem(VAULT_KEY) || "{}"); }
    catch { return {}; }
  }
  function saveVault(data) {
    try { localStorage.setItem(VAULT_KEY, JSON.stringify(data)); return true; }
    catch {
      toast("Browser storage limit reached — place permanent photos in assets/images/ folder.");
      return false;
    }
  }

  function compressPhoto(file, maxDim = 1100, quality = 0.78) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          let w = img.width, h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w >= h) { h = Math.round((h * maxDim) / w); w = maxDim; }
            else { w = Math.round((w * maxDim) / h); h = maxDim; }
          }
          const c = document.createElement("canvas");
          c.width = w; c.height = h;
          c.getContext("2d").drawImage(img, 0, 0, w, h);
          resolve(c.toDataURL("image/jpeg", quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function initMultiPhotoVault() {
    const grid = document.getElementById("year-vault-grid");
    const filterBar = document.getElementById("year-vault-filters");
    const picker = document.getElementById("year-photo-picker");
    const ownerBtn = document.getElementById("vault-owner-btn");
    const ownerLabel = document.getElementById("vault-owner-label");
    if (!grid || !picker) return;

    let activeFilter = "all";
    let targetYear = null;
    let isOwnerUnlocked = false;
    const slideIndexes = { "1": 0, "2": 0, "3": 0, "4": 0 };
    const hoveredYears = new Set();

    function getPhotosForYear(meta) {
      const saved = loadVault()[meta.year];
      if (Array.isArray(saved) && saved.length > 0) {
        return saved.map((src) => ({ src, isCustom: true }));
      }
      return meta.defaultPhotos.map((src) => ({ src, isCustom: false }));
    }

    function openLightboxPhoto(meta, src, index, total) {
      const lb = document.getElementById("lightbox");
      const lbTitle = document.getElementById("lb-title");
      const lbMeta = document.getElementById("lb-meta");
      const lbBody = document.getElementById("lb-body");
      const lbDesc = document.getElementById("lb-desc");
      const lbClose = document.getElementById("lb-close");
      if (!lb) return;

      lbTitle.textContent = `${meta.label} — ${meta.title}`;
      lbMeta.textContent = `Photo ${index + 1} of ${total} • ${meta.status}`;
      lbDesc.textContent = meta.desc;
      lbBody.innerHTML = `
        <img src="${src}" alt="${meta.label}" />
        <div class="img-fallback" hidden>
          <i data-lucide="image-off" aria-hidden="true"></i>
          <strong>Photo Not Yet Placed</strong>
          <span>Owner can unlock the archive to add multiple photos, or place files in <code>assets/images/</code>.</span>
        </div>
      `;
      const img = lbBody.querySelector("img");
      const fb = lbBody.querySelector(".img-fallback");
      const showFb = () => { img.style.display = "none"; fb.hidden = false; };
      img.addEventListener("error", showFb, { once: true });
      if (img.complete && img.naturalWidth === 0) showFb();

      refreshIcons();
      lb.hidden = false;
      lbClose?.focus();
    }

    function openFullYearJourney(meta) {
      if (!window.OPEN_DOSSIER_MODAL) return;
      const photos = getPhotosForYear(meta);
      window.OPEN_DOSSIER_MODAL(`YEAR 0${meta.year} // FULL JOURNEY ARCHIVE`, `
        <div class="dossier-hero">
          <span class="badge ${meta.badge}">${meta.status}</span>
          <h2 id="dossier-title">${meta.label} — ${meta.title}</h2>
          <p class="muted-sm" style="margin:8px 0 0;">${meta.desc}</p>
        </div>
        <div class="dossier-grid">
          <section class="dossier-block span-2">
            <h4>Key Milestones of ${meta.label}</h4>
            <ul class="clean-list">${meta.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>
          </section>
          <section class="dossier-block span-2">
            <h4>Complete Photo Gallery (${photos.length} Photo${photos.length > 1 ? "s" : ""})</h4>
            <div class="journey-modal-photos" id="journey-modal-photos">
              ${photos.map((p, i) => `
                <div class="journey-modal-thumb" data-modal-photo-idx="${i}">
                  <img src="${p.src}" alt="${meta.label} memory ${i + 1}" />
                </div>
              `).join("")}
            </div>
          </section>
        </div>
      `);

      const modalPhotos = document.getElementById("journey-modal-photos");
      modalPhotos?.addEventListener("click", (ev) => {
        const thumb = ev.target.closest("[data-modal-photo-idx]");
        if (!thumb) return;
        const idx = Number(thumb.dataset.modalPhotoIdx);
        openLightboxPhoto(meta, photos[idx].src, idx, photos.length);
      });
    }

    function setCardSlide(card, year, newIdx) {
      const slides = Array.from(card.querySelectorAll(".year-slide"));
      const dots = Array.from(card.querySelectorAll(".year-dots button"));
      const counter = card.querySelector(".year-slide-counter");
      if (!slides.length) return;
      const idx = ((newIdx % slides.length) + slides.length) % slides.length;
      slideIndexes[year] = idx;
      slides.forEach((s, i) => s.classList.toggle("active", i === idx));
      dots.forEach((d, i) => d.classList.toggle("active", i === idx));
      if (counter) counter.textContent = `${idx + 1} / ${slides.length}`;
    }

    function renderVault() {
      grid.innerHTML = YEAR_META.map((meta) => {
        const photos = getPhotosForYear(meta);
        const curIdx = Math.min(slideIndexes[meta.year] || 0, photos.length - 1);
        slideIndexes[meta.year] = curIdx;
        const hiddenAttr = activeFilter !== "all" && activeFilter !== meta.year ? "hidden" : "";
        const hasMultiple = photos.length > 1;
        const hasCustom = photos.some((p) => p.isCustom);

        const slidesHtml = photos.map((p, idx) => `
          <div class="year-slide ${idx === curIdx ? "active" : ""}" data-slide-idx="${idx}">
            <div class="year-slide-bg" style="background-image:url('${p.src}')"></div>
            <img src="${p.src}" alt="${meta.label} photo ${idx + 1}" loading="lazy" data-zoom-year="${meta.year}" />
            <div class="img-fallback" hidden>
              <i data-lucide="camera" aria-hidden="true"></i>
              <strong>${meta.label}</strong>
              <span>${isOwnerUnlocked ? 'Click <strong>Add Photos</strong> to upload multiple photos' : 'Save photos in <code>assets/images/</code> or unlock Owner Mode'}</span>
            </div>
          </div>
        `).join("");

        return `
          <article class="glass year-card" data-year="${meta.year}" ${hiddenAttr}>
            <div class="year-stage" data-stage-year="${meta.year}">
              <span class="mono-pill year-badge-float">${meta.label}</span>
              <span class="year-slide-counter">${curIdx + 1} / ${photos.length}</span>
              ${slidesHtml}
              ${hasMultiple ? `
                <button type="button" class="year-nav-btn prev" data-nav="prev" data-year="${meta.year}" aria-label="Previous photo">
                  <i data-lucide="chevron-left" aria-hidden="true"></i>
                </button>
                <button type="button" class="year-nav-btn next" data-nav="next" data-year="${meta.year}" aria-label="Next photo">
                  <i data-lucide="chevron-right" aria-hidden="true"></i>
                </button>
                <div class="year-dots">
                  ${photos.map((_, i) => `<button type="button" class="${i === curIdx ? "active" : ""}" data-dot="${i}" data-year="${meta.year}" aria-label="Show photo ${i + 1}"></button>`).join("")}
                </div>
              ` : ""}
            </div>

            <div class="year-card-head">
              <span class="badge ${meta.badge}">${meta.status}</span>
              <span class="mono-dim">${hasMultiple ? "Auto-Slide Active" : `YEAR 0${meta.year}`}</span>
            </div>

            <h4>${meta.title}</h4>
            <p>${meta.desc}</p>

            <div class="year-actions">
              <button type="button" class="year-btn primary-mini" data-action="journey" data-year="${meta.year}">
                <i data-lucide="book-open" aria-hidden="true"></i>
                <span>Full Journey</span>
              </button>
              <button type="button" class="year-btn" data-action="view" data-year="${meta.year}">
                <i data-lucide="maximize-2" aria-hidden="true"></i>
                <span>Zoom</span>
              </button>
              ${isOwnerUnlocked ? `
                <button type="button" class="year-btn primary-mini" data-action="add" data-year="${meta.year}">
                  <i data-lucide="image-plus" aria-hidden="true"></i>
                  <span>Add Photos</span>
                </button>
                ${hasCustom ? `
                  <button type="button" class="year-btn danger-mini" data-action="remove-one" data-year="${meta.year}">
                    <i data-lucide="trash-2" aria-hidden="true"></i>
                    <span>Remove</span>
                  </button>
                ` : ""}
              ` : ""}
            </div>
          </article>
        `;
      }).join("");

      grid.querySelectorAll(".year-slide img").forEach((img) => {
        const handleErr = () => {
          img.style.display = "none";
          const bg = img.previousElementSibling;
          if (bg) bg.style.display = "none";
          const fb = img.nextElementSibling;
          if (fb && fb.classList.contains("img-fallback")) fb.hidden = false;
        };
        img.addEventListener("error", handleErr, { once: true });
        if (img.complete && img.naturalWidth === 0) handleErr();
      });

      refreshIcons();
    }

    function toggleOwnerLock() {
      if (isOwnerUnlocked) {
        isOwnerUnlocked = false;
        ownerBtn?.classList.remove("unlocked");
        ownerBtn?.setAttribute("aria-pressed", "false");
        if (ownerLabel) ownerLabel.textContent = "Owner Locked";
        renderVault();
        toast("Photo Archive locked — visitors can only view.");
        return;
      }

      const entered = window.prompt("Enter Owner PIN to unlock Multi-Photo Upload:");
      if (entered === null) return;
      if (entered.trim() === OWNER_PIN) {
        isOwnerUnlocked = true;
        ownerBtn?.classList.add("unlocked");
        ownerBtn?.setAttribute("aria-pressed", "true");
        if (ownerLabel) ownerLabel.textContent = "Owner Unlocked";
        renderVault();
        toast("Owner Mode Unlocked! You can now add/remove multiple photos in any year.");
      } else {
        toast("Incorrect Owner PIN. Upload controls remain locked.");
      }
    }

    ownerBtn?.addEventListener("click", toggleOwnerLock);
    window.TOGGLE_OWNER_VAULT_LOCK = toggleOwnerLock;

    grid.addEventListener("mouseover", (e) => {
      const card = e.target.closest(".year-card");
      if (card) hoveredYears.add(card.dataset.year);
    });
    grid.addEventListener("mouseout", (e) => {
      const card = e.target.closest(".year-card");
      if (card && !card.contains(e.relatedTarget)) hoveredYears.delete(card.dataset.year);
    });

    setInterval(() => {
      if (document.hidden) return;
      grid.querySelectorAll(".year-card").forEach((card) => {
        const y = card.dataset.year;
        if (card.hidden || hoveredYears.has(y)) return;
        const slides = card.querySelectorAll(".year-slide");
        if (slides.length > 1) setCardSlide(card, y, (slideIndexes[y] || 0) + 1);
      });
    }, 3600);

    filterBar?.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      activeFilter = btn.dataset.year;
      filterBar.querySelectorAll(".filter-pill").forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });
      renderVault();
    });

    grid.addEventListener("click", (e) => {
      const navBtn = e.target.closest("[data-nav]");
      if (navBtn) {
        const y = navBtn.dataset.year;
        const card = grid.querySelector(`.year-card[data-year="${y}"]`);
        setCardSlide(card, y, (slideIndexes[y] || 0) + (navBtn.dataset.nav === "next" ? 1 : -1));
        return;
      }

      const dotBtn = e.target.closest("[data-dot]");
      if (dotBtn) {
        const y = dotBtn.dataset.year;
        const card = grid.querySelector(`.year-card[data-year="${y}"]`);
        setCardSlide(card, y, Number(dotBtn.dataset.dot));
        return;
      }

      const zoomImg = e.target.closest("[data-zoom-year]");
      if (zoomImg) {
        const y = zoomImg.dataset.zoomYear;
        const meta = YEAR_META.find((m) => m.year === y);
        const photos = getPhotosForYear(meta);
        const idx = slideIndexes[y] || 0;
        openLightboxPhoto(meta, photos[idx].src, idx, photos.length);
        return;
      }

      const actionBtn = e.target.closest("[data-action]");
      if (!actionBtn) return;
      const y = actionBtn.dataset.year;
      const action = actionBtn.dataset.action;
      const meta = YEAR_META.find((m) => m.year === y);

      if (action === "journey") {
        openFullYearJourney(meta);
      } else if (action === "view") {
        const photos = getPhotosForYear(meta);
        const idx = slideIndexes[y] || 0;
        openLightboxPhoto(meta, photos[idx].src, idx, photos.length);
      } else if (action === "add" && isOwnerUnlocked) {
        targetYear = y;
        picker.value = "";
        picker.click();
      } else if (action === "remove-one" && isOwnerUnlocked) {
        const vault = loadVault();
        const arr = Array.isArray(vault[y]) ? vault[y] : [];
        if (arr.length > 0) {
          const idx = Math.min(slideIndexes[y] || 0, arr.length - 1);
          arr.splice(idx, 1);
          if (arr.length === 0) delete vault[y];
          else vault[y] = arr;
          saveVault(vault);
          slideIndexes[y] = 0;
          renderVault();
          toast(`Removed current photo from ${meta.label}.`);
        }
      }
    });

    picker.addEventListener("change", async () => {
      if (!isOwnerUnlocked) return;
      const files = Array.from(picker.files || []);
      if (!files.length || !targetYear) return;

      toast(`Adding ${files.length} photo${files.length > 1 ? "s" : ""}...`);
      const vault = loadVault();
      const existing = Array.isArray(vault[targetYear]) ? vault[targetYear] : [];

      for (const file of files) {
        try { existing.push(await compressPhoto(file)); } catch {}
      }

      vault[targetYear] = existing;
      if (saveVault(vault)) {
        slideIndexes[targetYear] = Math.max(0, existing.length - 1);
        renderVault();
        toast(`${files.length} photo${files.length > 1 ? "s" : ""} added to Year ${targetYear}!`);
      }
      targetYear = null;
    });

    renderVault();
  }

  /* ------------------------------------------------------------------------
     4. FULL-FUNCTION CAD DRAWINGS STUDIO (ZOOM, PAN, LIVE X/Y, EXPORT SVG, FULLSCREEN)
     ------------------------------------------------------------------------ */
  function initCadStudio() {
    const shell = document.getElementById("cad-studio-shell");
    const coordsEl = document.getElementById("cad-coords");

    const toggleLayer = (btnId, className) => {
      const btn = document.getElementById(btnId);
      if (!btn) return;
      btn.addEventListener("click", () => {
        const active = btn.classList.toggle("active");
        btn.setAttribute("aria-pressed", String(active));
        document.querySelectorAll(".cad-stage").forEach((st) => st.classList.toggle(className, !active));
      });
    };
    toggleLayer("cad-layer-grid", "hide-grid");
    toggleLayer("cad-layer-dims", "hide-dims");
    toggleLayer("cad-layer-gdt", "hide-gdt");

    const paperBtn = document.getElementById("cad-paper-toggle");
    paperBtn?.addEventListener("click", () => {
      const isClassic = shell?.classList.toggle("classic-paper");
      paperBtn.classList.toggle("active", Boolean(isClassic));
      paperBtn.setAttribute("aria-pressed", String(Boolean(isClassic)));
      paperBtn.textContent = isClassic ? "Cyber Sheet" : "Classic Sheet";
    });

    let zoom = 1;
    const zoomOut = document.getElementById("cad-zoom-val");
    const applyZoom = () => {
      if (zoomOut) zoomOut.textContent = `${Math.round(zoom * 100)}%`;
      document.querySelectorAll(".blueprint-zoom-wrap").forEach((w) => {
        w.style.transform = `scale(${zoom})`;
      });
    };

    document.getElementById("cad-zoom-in")?.addEventListener("click", () => {
      zoom = Math.min(2.2, +(zoom + 0.15).toFixed(2));
      applyZoom();
    });
    document.getElementById("cad-zoom-out")?.addEventListener("click", () => {
      zoom = Math.max(0.7, +(zoom - 0.15).toFixed(2));
      applyZoom();
    });
    document.getElementById("cad-zoom-reset")?.addEventListener("click", () => {
      zoom = 1;
      applyZoom();
      document.querySelectorAll("[data-pan-viewport]").forEach((vp) => { vp.scrollLeft = 0; vp.scrollTop = 0; });
    });

    document.querySelectorAll("[data-pan-viewport]").forEach((vp) => {
      let dragging = false, startX = 0, startY = 0, sl = 0, st = 0;

      vp.addEventListener("mousedown", (e) => {
        dragging = true;
        vp.classList.add("panning");
        startX = e.pageX - vp.offsetLeft;
        startY = e.pageY - vp.offsetTop;
        sl = vp.scrollLeft;
        st = vp.scrollTop;
      });
      window.addEventListener("mouseup", () => {
        dragging = false;
        vp.classList.remove("panning");
      });
      vp.addEventListener("mousemove", (e) => {
        const svg = vp.querySelector(".blueprint-svg");
        if (svg && coordsEl) {
          const r = svg.getBoundingClientRect();
          const xMm = Math.max(0, ((e.clientX - r.left) / Math.max(r.width, 1)) * 297).toFixed(1);
          const yMm = Math.max(0, ((e.clientY - r.top) / Math.max(r.height, 1)) * 210).toFixed(1);
          coordsEl.textContent = `X: ${xMm.padStart(5, "0")}  Y: ${yMm.padStart(5, "0")} mm`;
        }
        if (!dragging) return;
        e.preventDefault();
        vp.scrollLeft = sl - (e.pageX - vp.offsetLeft - startX);
        vp.scrollTop = st - (e.pageY - vp.offsetTop - startY);
      });
    });

    document.getElementById("cad-download-svg")?.addEventListener("click", () => {
      const visibleStage = Array.from(document.querySelectorAll(".cad-stage")).find((el) => !el.hidden);
      const svg = visibleStage?.querySelector(".blueprint-svg");
      if (!svg) {
        toast("Select Sheet 01, 02, or 03 to export as .SVG blueprint.");
        return;
      }
      const computedCyan = getComputedStyle(document.documentElement).getPropertyValue("--cyan").trim() || "#00e0ff";
      const serialized = new XMLSerializer().serializeToString(svg).replace(/var\(--cyan\)/g, computedCyan);
      const blob = new Blob([serialized], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Abhishek_Engg_${svg.dataset.sheetName || "Blueprint"}.svg`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      toast(`Downloaded ${a.download}`);
    });

    document.getElementById("cad-fullscreen-btn")?.addEventListener("click", () => {
      if (!shell) return;
      if (!document.fullscreenElement) shell.requestFullscreen?.().catch(() => {});
      else document.exitFullscreen?.().catch(() => {});
    });
  }

  /* ------------------------------------------------------------------------
     5. SPOTLIGHT, EXPANDED CTRL+K COMMAND PALETTE & BACK-TO-TOP
     ------------------------------------------------------------------------ */
  function initSpotlight() {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    document.addEventListener("mousemove", (e) => {
      const card = e.target.closest(".glass");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    }, { passive: true });
  }

  function initCommandPalette() {
    const actions = [
      { name: "Jump to About Me", tag: "Section 02", run: () => location.hash = "#about" },
      { name: "Open 1st–4th Year Journey Photo Archive", tag: "Photos", run: () => document.getElementById("year-vault-section")?.scrollIntoView({ behavior: "smooth" }) },
      { name: "Unlock / Lock Owner Photo Mode (PIN)", tag: "Owner", run: () => window.TOGGLE_OWNER_VAULT_LOCK?.() },
      { name: "Jump to Technical Skills & Workstation System", tag: "Section 04", run: () => location.hash = "#skills" },
      { name: "Jump to Engineering Projects", tag: "Section 05", run: () => location.hash = "#projects" },
      { name: "3D Lab: Quadcopter Drone (Spinning Rotors)", tag: "3D Model", run: () => { location.hash = "#lab-3d"; window.CAD_LAB_API?.loadProceduralModel("drone"); } },
      { name: "3D Lab: IC Engine Piston & Crankshaft", tag: "3D Model", run: () => { location.hash = "#lab-3d"; window.CAD_LAB_API?.loadProceduralModel("piston"); } },
      { name: "3D Lab: 4-Axis Articulated Robot Arm", tag: "3D Model", run: () => { location.hash = "#lab-3d"; window.CAD_LAB_API?.loadProceduralModel("robot"); } },
      { name: "3D Lab: Spur Gear Pair (24T / 12T)", tag: "3D Model", run: () => { location.hash = "#lab-3d"; window.CAD_LAB_API?.loadProceduralModel("gear"); } },
      { name: "3D Lab: Load SolidWorks .STL File", tag: "CAD Upload", run: () => { location.hash = "#lab-3d"; document.getElementById("lab-stl-btn")?.click(); } },
      { name: "Open Full-Function CAD Drawings Studio", tag: "Section 07", run: () => location.hash = "#drawings" },
      { name: "Open Flywheel & Gyroscope Solvers", tag: "Section 08", run: () => location.hash = "#simulation" },
      { name: "Next Studio Color (Cycle 31 Palettes)", tag: "Color", run: () => applyStudioColor(colorIdx + 1, true) },
      { name: "Print / Save Resume as PDF", tag: "Resume", run: () => document.getElementById("btn-print-pdf")?.click() }
    ];

    STUDIO_COLORS.forEach((c, idx) => {
      actions.push({
        name: `Theme #${idx + 1}: ${c.name}`,
        tag: "31 Colors",
        run: () => applyStudioColor(idx, true)
      });
    });

    const backdrop = document.createElement("div");
    backdrop.className = "cmd-backdrop";
    backdrop.hidden = true;
    backdrop.innerHTML = `
      <div class="cmd-modal" role="dialog" aria-modal="true" aria-label="Quick Command Palette">
        <div class="cmd-input-row">
          <i data-lucide="terminal" aria-hidden="true"></i>
          <input type="text" id="cmd-search" placeholder="Search sections, 3D models, .STL loader, skills, or 31 colors..." autocomplete="off" />
          <span class="mono-dim">ESC</span>
        </div>
        <div class="cmd-list" id="cmd-list"></div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const input = backdrop.querySelector("#cmd-search");
    const list = backdrop.querySelector("#cmd-list");

    const renderList = (q = "") => {
      const term = q.trim().toLowerCase();
      const matches = actions.filter((a) => a.name.toLowerCase().includes(term) || a.tag.toLowerCase().includes(term));
      list.innerHTML = matches.length
        ? matches.slice(0, 24).map((a) => `<button type="button" class="cmd-item" data-idx="${actions.indexOf(a)}"><span>${a.name}</span><small>${a.tag}</small></button>`).join("")
        : `<div class="muted-sm center" style="padding:18px;">No matching commands found.</div>`;
    };

    const open = () => { backdrop.hidden = false; input.value = ""; renderList(""); input.focus(); refreshIcons(); };
    const close = () => { backdrop.hidden = true; };

    document.getElementById("cmd-open-btn")?.addEventListener("click", open);
    backdrop.addEventListener("click", (e) => { if (e.target === backdrop) close(); });
    input.addEventListener("input", () => renderList(input.value));
    list.addEventListener("click", (e) => {
      const btn = e.target.closest(".cmd-item");
      if (!btn) return;
      const act = actions[Number(btn.dataset.idx)];
      close();
      act?.run();
    });
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        backdrop.hidden ? open() : close();
      } else if (e.key === "Escape" && !backdrop.hidden) close();
    });
  }

  function initBackToTop() {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btt-btn";
    btn.setAttribute("aria-label", "Back to top");
    btn.innerHTML = `<i data-lucide="arrow-up" aria-hidden="true"></i>`;
    document.body.appendChild(btn);
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    window.addEventListener("scroll", () => btn.classList.toggle("visible", window.scrollY > 520), { passive: true });
    refreshIcons();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initAutoColorFlow();
    initTelemetryRail();
    initMultiPhotoVault();
    initCadStudio();
    initSpotlight();
    initCommandPalette();
    initBackToTop();
  });
})();
