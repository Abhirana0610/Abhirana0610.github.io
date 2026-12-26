/* ==========================================================================
   THREE.JS ENGINE — SWEET-SPOT HERO PLANETARY GEAR + 6-MODEL 3D LAB + STL
   ========================================================================== */
(function () {
  function createGearShape(teeth, mod, boreR) {
    const pitchR = (mod * teeth) / 2;
    const outerR = pitchR + mod * 0.9;
    const rootR = Math.max(pitchR - mod * 1.15, boreR + 0.14);
    const step = (Math.PI * 2) / teeth;
    const shape = new THREE.Shape();

    for (let i = 0; i < teeth; i++) {
      const a = i * step;
      const pts = [
        [a - step * 0.34, rootR],
        [a - step * 0.21, rootR],
        [a - step * 0.11, outerR],
        [a + step * 0.11, outerR],
        [a + step * 0.21, rootR],
        [a + step * 0.34, rootR]
      ];
      pts.forEach(([ang, r], idx) => {
        const x = Math.cos(ang) * r;
        const y = Math.sin(ang) * r;
        if (i === 0 && idx === 0) shape.moveTo(x, y);
        else shape.lineTo(x, y);
      });
    }
    shape.closePath();

    const hole = new THREE.Path();
    hole.absarc(0, 0, boreR, 0, Math.PI * 2, true);
    shape.holes.push(hole);
    return { shape, pitchR };
  }

  /* Built-in Binary & ASCII STL Parser (Zero extra libraries needed) */
  function parseSTLBuffer(buffer) {
    const dv = new DataView(buffer);
    let isBinary = false;
    if (buffer.byteLength > 84) {
      const triCount = dv.getUint32(80, true);
      if (84 + triCount * 50 === buffer.byteLength) isBinary = true;
    }

    const verts = [];
    if (isBinary) {
      const triCount = dv.getUint32(80, true);
      let off = 84;
      for (let i = 0; i < triCount; i++) {
        off += 12;
        for (let v = 0; v < 3; v++) {
          verts.push(
            dv.getFloat32(off, true),
            dv.getFloat32(off + 4, true),
            dv.getFloat32(off + 8, true)
          );
          off += 12;
        }
        off += 2;
      }
    } else {
      const text = new TextDecoder().decode(buffer);
      const regex = /vertex\s+([-+]?\d*\.?\d+(?:[eE][-+]?\d+)?)\s+([-+]?\d*\.?\d+(?:[eE][-+]?\d+)?)\s+([-+]?\d*\.?\d+(?:[eE][-+]?\d+)?)/g;
      let match;
      while ((match = regex.exec(text)) !== null) {
        verts.push(parseFloat(match[1]), parseFloat(match[2]), parseFloat(match[3]));
      }
    }

    if (!verts.length) throw new Error("Empty or invalid STL file");
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
    geo.computeVertexNormals();
    geo.center();

    geo.computeBoundingBox();
    const size = new THREE.Vector3();
    geo.boundingBox.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const scale = 3.8 / maxDim;
    geo.scale(scale, scale, scale);
    return { geo, triangles: Math.floor(verts.length / 9), origSize: size };
  }

  /* ------------------------------------------------------------------------
     A. HERO METALLIC PLANETARY & GIMBAL ASSEMBLY (SWEET-SPOT SIZE + THEME SYNC)
     ------------------------------------------------------------------------ */
  function initHero3D() {
    const canvas = document.getElementById("hero-canvas");
    const fallback = document.getElementById("hero-fallback");
    if (!canvas || typeof THREE === "undefined") {
      if (fallback) fallback.hidden = false;
      return;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      if (fallback) fallback.hidden = false;
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 100);
    camera.position.set(0, 0.08, 9.2);

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x091326, 0.85));
    const key = new THREE.DirectionalLight(0xffffff, 1.45);
    key.position.set(6, 7, 8);
    scene.add(key);
    const accentLight = new THREE.DirectionalLight(0x00e0ff, 1.55);
    accentLight.position.set(-5, 4, 6);
    scene.add(accentLight);
    const rim = new THREE.PointLight(0x2563eb, 2.2, 28);
    rim.position.set(4, -4, 5);
    scene.add(rim);

    const rig = new THREE.Group();
    scene.add(rig);

    const matCyan = new THREE.MeshStandardMaterial({ color: 0x00e0ff, metalness: 0.78, roughness: 0.2, emissive: 0x002636, emissiveIntensity: 0.45 });
    const matBlue = new THREE.MeshStandardMaterial({ color: 0x3b82f6, metalness: 0.82, roughness: 0.24, emissive: 0x091a3d, emissiveIntensity: 0.35 });
    const matChrome = new THREE.MeshStandardMaterial({ color: 0xdbeafe, metalness: 0.9, roughness: 0.18 });
    const matHub = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.88, roughness: 0.22 });

    const ringOuter = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.055, 20, 110), matCyan);
    const ringMid = new THREE.Mesh(new THREE.TorusGeometry(2.06, 0.045, 20, 96), matBlue);
    ringMid.rotation.x = Math.PI / 3.1;

    const sunGearData = createGearShape(18, 0.125, 0.36);
    const sunGeo = new THREE.ExtrudeGeometry(sunGearData.shape, { depth: 0.34, bevelEnabled: true, bevelThickness: 0.032, bevelSize: 0.024, bevelSegments: 2 });
    sunGeo.center();
    const sunGear = new THREE.Mesh(sunGeo, matChrome);

    const hubCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.56, 28), matHub);
    hubCollar.rotation.x = Math.PI / 2;

    const planetData = createGearShape(10, 0.125, 0.15);
    const planetGeo = new THREE.ExtrudeGeometry(planetData.shape, { depth: 0.3, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.02, bevelSegments: 2 });
    planetGeo.center();
    const carrier = new THREE.Group();
    const planets = [];
    const orbitR = sunGearData.pitchR + planetData.pitchR;
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const p = new THREE.Mesh(planetGeo, matCyan);
      p.position.set(Math.cos(a) * orbitR, Math.sin(a) * orbitR, 0);
      carrier.add(p);
      planets.push(p);
    }

    const gearCore = new THREE.Group();
    gearCore.add(sunGear, hubCollar, carrier);
    gearCore.rotation.set(0.32, -0.32, 0);
    rig.add(ringOuter, ringMid, gearCore);

    const count = 240;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 11;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 7 - 2;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const stars = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0x38bdf8, size: 0.042, transparent: true, opacity: 0.5 }));
    scene.add(stars);

    let mx = 0, my = 0, visible = true;
    window.addEventListener("mousemove", (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    const resize = () => {
      const w = canvas.parentElement.clientWidth;
      const h = canvas.parentElement.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);

      const halfH = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
      const halfW = halfH * camera.aspect;

      if (w > 960) {
        const s = Math.min(0.84, (halfH * 0.68) / 2.6, (halfW * 0.44) / 2.6);
        const outerR = 2.6 * s;
        rig.scale.setScalar(s);
        rig.position.x = Math.min(halfW - outerR - 0.55, Math.max(2.35, halfW * 0.48));
        rig.position.y = 0.02;
        canvas.style.opacity = "1";
      } else {
        rig.scale.setScalar(0.62);
        rig.position.x = 0;
        rig.position.y = 0.3;
        canvas.style.opacity = "0.4";
      }
    };
    resize();
    window.addEventListener("resize", resize);

    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }).observe(canvas);
    }

    const themePrimary = new THREE.Color(0x00e0ff);
    const themeSecondary = new THREE.Color(0x2563eb);
    let frameTick = 0;

    function loop() {
      requestAnimationFrame(loop);
      if (document.hidden || !visible) return;

      if (++frameTick % 12 === 0) {
        const cs = getComputedStyle(document.documentElement);
        const c1 = cs.getPropertyValue("--cyan").trim();
        const c2 = cs.getPropertyValue("--blue").trim();
        if (c1) { try { themePrimary.set(c1); } catch {} }
        if (c2) { try { themeSecondary.set(c2); } catch {} }
      }
      matCyan.color.lerp(themePrimary, 0.04);
      accentLight.color.lerp(themePrimary, 0.04);
      stars.material.color.lerp(themePrimary, 0.04);
      matBlue.color.lerp(themeSecondary, 0.04);
      rim.color.lerp(themeSecondary, 0.04);

      ringOuter.rotation.x += 0.004;
      ringOuter.rotation.y += 0.0045;
      ringOuter.rotation.z += 0.002;
      ringMid.rotation.x -= 0.002;
      ringMid.rotation.y -= 0.003;
      ringMid.rotation.z += 0.0015;
      sunGear.rotation.z += 0.011;
      carrier.rotation.z += 0.005;
      planets.forEach((p) => { p.rotation.z -= 0.019; });
      gearCore.rotation.y += 0.0025;
      stars.rotation.y += 0.0004;

      rig.rotation.y += (mx * 0.24 - rig.rotation.y) * 0.04;
      rig.rotation.x += (my * 0.16 - rig.rotation.x) * 0.04;
      renderer.render(scene, camera);
    }
    loop();
  }

  /* ------------------------------------------------------------------------
     B. INTERACTIVE 3D MODEL LABORATORY (6 MODELS + VIEWCUBE + STL LOADER)
     ------------------------------------------------------------------------ */
  function initModelLab() {
    const canvas = document.getElementById("lab-canvas");
    const fallback = document.getElementById("lab-fallback");
    const shell = document.getElementById("lab-shell");
    if (!canvas || typeof THREE === "undefined") {
      if (fallback) fallback.hidden = false;
      return;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      if (fallback) fallback.hidden = false;
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 100);
    const VIEWS = {
      iso: new THREE.Vector3(5.3, 3.6, 6.2),
      front: new THREE.Vector3(0, 0.4, 8.2),
      top: new THREE.Vector3(0, 8.5, 0.01),
      side: new THREE.Vector3(8.2, 0.4, 0)
    };
    camera.position.copy(VIEWS.iso);

    const controls = typeof THREE.OrbitControls !== "undefined"
      ? new THREE.OrbitControls(camera, renderer.domElement)
      : null;
    if (controls) {
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.minDistance = 2.2;
      controls.maxDistance = 18;
    }

    scene.add(new THREE.HemisphereLight(0xd2ebff, 0x091324, 0.78));
    const key = new THREE.DirectionalLight(0xffffff, 1.15);
    key.position.set(6, 9, 7);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x00e0ff, 0.95);
    rim.position.set(-7, 3, -5);
    scene.add(rim);

    const grid = new THREE.GridHelper(12, 24, 0x00e0ff, 0x152845);
    grid.position.y = -2.2;
    grid.material.transparent = true;
    grid.material.opacity = 0.34;
    scene.add(grid);

    const group = new THREE.Group();
    scene.add(group);

    const state = { explode: 0, wireframe: false, xray: false, motion: true, orbit: false };
    let explodeList = [];
    let animators = [];
    let visible = true;
    let targetScale = 1;

    const steel = (c = 0x85a8ce, m = 0.85, r = 0.26) => new THREE.MeshStandardMaterial({ color: c, metalness: m, roughness: r });
    const regExplode = (obj, dir) => explodeList.push({ obj, base: obj.position.clone(), dir: dir.clone() });

    function setTelemetry(name, cat, parts, dims, status) {
      document.getElementById("tele-name").textContent = name;
      document.getElementById("tele-cat").textContent = cat;
      document.getElementById("tele-parts").textContent = parts;
      document.getElementById("tele-dims").textContent = dims;
      document.getElementById("tele-status").textContent = status;
    }

    function disposeCurrent() {
      group.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      while (group.children.length) group.remove(group.children[0]);
      explodeList = [];
      animators = [];
    }

    function applyFlags() {
      group.traverse((child) => {
        if (!child.isMesh || !child.material) return;
        if (child.userData.keepTranslucent) {
          child.material.wireframe = state.wireframe;
          child.material.needsUpdate = true;
          return;
        }
        child.material.wireframe = state.wireframe;
        child.material.transparent = state.xray;
        child.material.opacity = state.xray ? 0.36 : 1;
        child.material.needsUpdate = true;
      });
      explodeList.forEach(({ obj, base, dir }) => {
        obj.position.copy(base).addScaledVector(dir, state.explode * 1.45);
      });
    }

    function loadModel(key) {
      disposeCurrent();

      if (key === "gear") {
        setTelemetry("Spur Gear Pair (24T / 12T)", "Power Transmission Concept", "6 Procedural Parts", "~102 × 60 × 22 mm (Scaled)", "Procedural WebGL (SolidWorks .STL Ready)");
        const mod = 0.14;
        const g1D = createGearShape(24, mod, 0.36);
        const g2D = createGearShape(12, mod, 0.24);
        const cd = g1D.pitchR + g2D.pitchR;
        const opt = { depth: 0.46, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.025, bevelSegments: 2 };
        const g1Geo = new THREE.ExtrudeGeometry(g1D.shape, opt); g1Geo.center();
        const g2Geo = new THREE.ExtrudeGeometry(g2D.shape, opt); g2Geo.center();

        const g1 = new THREE.Mesh(g1Geo, steel(0x00cbe8, 0.82, 0.25)); g1.position.x = -cd * 0.35;
        const g2 = new THREE.Mesh(g2Geo, steel(0x3b78e7, 0.84, 0.26)); g2.position.x = cd * 0.65;
        const h1 = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, 0.8, 30), steel(0x9fb8d4)); h1.rotation.x = Math.PI / 2; h1.position.x = g1.position.x;
        const h2 = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.8, 26), steel(0x9fb8d4)); h2.rotation.x = Math.PI / 2; h2.position.x = g2.position.x;
        const s1 = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 1.85, 24), steel(0xd4e2f0, 0.9, 0.18)); s1.rotation.x = Math.PI / 2; s1.position.x = g1.position.x;
        const s2 = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 1.85, 24), steel(0xd4e2f0, 0.9, 0.18)); s2.rotation.x = Math.PI / 2; s2.position.x = g2.position.x;

        group.add(g1, g2, h1, h2, s1, s2);
        regExplode(g1, new THREE.Vector3(-0.35, 0, 0));
        regExplode(g2, new THREE.Vector3(0.45, 0, 0));
        regExplode(h1, new THREE.Vector3(-0.35, 0, 0.9));
        regExplode(h2, new THREE.Vector3(0.45, 0, 0.9));
        regExplode(s1, new THREE.Vector3(-0.35, 0, -1.1));
        regExplode(s2, new THREE.Vector3(0.45, 0, -1.1));

        let ang = 0;
        g2.rotation.z = Math.PI / 12;
        animators.push((dt) => {
          ang += dt * 0.95;
          g1.rotation.z = ang;
          g2.rotation.z = -ang * 2 + Math.PI / 12;
        });

      } else if (key === "bearing") {
        setTelemetry("Deep-Groove Ball Bearing", "Machine Element Concept", "13 Procedural Parts", "~Ø88 × 26 mm (Scaled)", "Procedural WebGL (SolidWorks .STL Ready)");
        const outer = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.34, 24, 64), steel(0x88a7ca, 0.9, 0.2));
        const inner = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.26, 24, 64), steel(0x00cce8, 0.85, 0.24));
        const cage = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.08, 12, 56), steel(0xd4a442, 0.8, 0.34));
        const balls = new THREE.Group();
        const bGeo = new THREE.SphereGeometry(0.29, 20, 20);
        const bMat = steel(0xe2edf8, 0.95, 0.12);
        for (let i = 0; i < 10; i++) {
          const a = (i / 10) * Math.PI * 2;
          const b = new THREE.Mesh(bGeo, bMat);
          b.position.set(Math.cos(a) * 1.48, Math.sin(a) * 1.48, 0);
          balls.add(b);
        }
        group.add(outer, inner, cage, balls);
        regExplode(outer, new THREE.Vector3(0, 0, -1.2));
        regExplode(cage, new THREE.Vector3(0, 0, 0.65));
        regExplode(inner, new THREE.Vector3(0, 0, 1.35));
        animators.push((dt) => {
          inner.rotation.z -= dt * 1.5;
          balls.rotation.z -= dt * 0.74;
          cage.rotation.z -= dt * 0.74;
        });

      } else if (key === "drone") {
        setTelemetry("Quadcopter Frame Chassis", "Robotics & Drone Capstone", "23 Procedural Parts (Spinning Rotors)", "~450 mm Diagonal Concept", "Aligned with Capstone (Phase 1)");
        const topP = new THREE.Mesh(new THREE.CylinderGeometry(1.04, 1.04, 0.1, 8), steel(0x1f2f4a, 0.55, 0.4));
        topP.position.y = 0.25;
        const botP = new THREE.Mesh(new THREE.CylinderGeometry(1.04, 1.04, 0.1, 8), steel(0x1f2f4a, 0.55, 0.4));
        botP.position.y = -0.25;
        const fcBox = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.22, 0.72), steel(0x00cbe8, 0.75, 0.25));
        group.add(topP, botP, fcBox);
        regExplode(topP, new THREE.Vector3(0, 0.95, 0));
        regExplode(botP, new THREE.Vector3(0, -0.95, 0));

        const props = [];
        const discMat = new THREE.MeshBasicMaterial({ color: 0x00e0ff, transparent: true, opacity: 0.16, side: THREE.DoubleSide });

        for (let i = 0; i < 4; i++) {
          const a = (i * Math.PI) / 2 + Math.PI / 4;
          const d = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
          const arm = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.12, 0.18), steel(0x3a6fb8, 0.65, 0.34));
          arm.position.copy(d).multiplyScalar(1.35);
          arm.rotation.y = -a;
          const mot = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.34, 24), steel(0x00d9f5, 0.86, 0.22));
          mot.position.copy(d).multiplyScalar(2.4);
          mot.position.y = 0.18;

          const rotorGroup = new THREE.Group();
          rotorGroup.position.copy(d).multiplyScalar(2.4);
          rotorGroup.position.y = 0.41;

          const spinner = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.18, 16), steel(0xf59e0b, 0.8, 0.25));
          spinner.position.y = 0.08;
          const blade1 = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.035, 0.16), steel(0xe2f3ff, 0.45, 0.35));
          blade1.rotation.x = 0.16;
          const blade2 = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.035, 1.96), steel(0x93c5fd, 0.45, 0.35));
          blade2.rotation.z = -0.16;
          const spinDisc = new THREE.Mesh(new THREE.RingGeometry(0.22, 0.98, 32), discMat);
          spinDisc.rotation.x = Math.PI / 2;
          spinDisc.userData.keepTranslucent = true;

          rotorGroup.add(spinner, blade1, blade2, spinDisc);
          props.push({ mesh: rotorGroup, dir: i % 2 === 0 ? 1 : -1 });
          group.add(arm, mot, rotorGroup);
          regExplode(arm, d.clone().multiplyScalar(0.55));
          regExplode(mot, d.clone().multiplyScalar(0.9).add(new THREE.Vector3(0, 0.35, 0)));
          regExplode(rotorGroup, d.clone().multiplyScalar(0.9).add(new THREE.Vector3(0, 1.05, 0)));
        }

        animators.push((dt) => {
          props.forEach((p) => { p.mesh.rotation.y += dt * 18 * p.dir; });
        });

      } else if (key === "flywheel") {
        setTelemetry("Spoked Flywheel Assembly", "Dynamics & Energy Storage", "9 Procedural Parts", "~Ø160 × 120 mm (Scaled)", "Coursework Concept Geometry");
        const rim = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.34, 24, 64), steel(0x4b74a8, 0.82, 0.28));
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.9, 30), steel(0x00cbe8, 0.85, 0.22)); hub.rotation.x = Math.PI / 2;
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 2.8, 24), steel(0xd4e2f2, 0.92, 0.18)); shaft.rotation.x = Math.PI / 2;
        const spokes = new THREE.Group();
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          const sp = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.22, 0.2), steel(0x88a9cc, 0.8, 0.3));
          sp.position.set(Math.cos(a) * 1.12, Math.sin(a) * 1.12, 0);
          sp.rotation.z = a;
          spokes.add(sp);
        }
        group.add(rim, hub, shaft, spokes);
        regExplode(rim, new THREE.Vector3(0, 0, -0.5));
        regExplode(spokes, new THREE.Vector3(0, 0, 0.35));
        regExplode(hub, new THREE.Vector3(0, 0, 1.0));
        regExplode(shaft, new THREE.Vector3(0, 0, -1.3));
        animators.push((dt) => { group.rotation.z -= dt * 1.15; });

      } else if (key === "piston") {
        setTelemetry("IC Engine Piston & Crankshaft", "Slider-Crank Kinematics", "8 Animated Components", "Stroke 86 mm • Bore 82 mm (Ref)", "Live Kinematic Slider-Crank");
        const crankGroup = new THREE.Group();
        crankGroup.position.y = -1.1;
        const mainShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 2.2, 24), steel(0xcbd8e8, 0.9, 0.2));
        mainShaft.rotation.x = Math.PI / 2;
        const web1 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.15, 0.18), steel(0x3b78e7, 0.8, 0.28));
        web1.position.set(0, 0.3, 0.38);
        const web2 = web1.clone(); web2.position.z = -0.38;
        const crankPin = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.78, 20), steel(0xf59e0b, 0.85, 0.22));
        crankPin.rotation.x = Math.PI / 2;
        crankPin.position.set(0, 0.68, 0);
        crankGroup.add(mainShaft, web1, web2, crankPin);

        const pistonGroup = new THREE.Group();
        const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.76, 0.86, 32), steel(0x9fb8d4, 0.88, 0.22));
        const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.77, 0.035, 10, 36), steel(0x00e0ff, 0.9, 0.18)); ring1.rotation.x = Math.PI / 2; ring1.position.y = 0.26;
        const ring2 = ring1.clone(); ring2.position.y = 0.12;
        pistonGroup.add(crown, ring1, ring2);

        const rodMesh = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.15, 0.18), steel(0x00cbe8, 0.82, 0.26));
        const rodPivot = new THREE.Group();
        rodMesh.position.y = 1.075;
        rodPivot.add(rodMesh);

        const sleeve = new THREE.Mesh(
          new THREE.CylinderGeometry(0.86, 0.86, 2.4, 32, 1, true),
          new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.4, roughness: 0.3, transparent: true, opacity: 0.16, side: THREE.DoubleSide })
        );
        sleeve.position.y = 1.15;
        sleeve.userData.keepTranslucent = true;

        group.add(crankGroup, rodPivot, pistonGroup, sleeve);
        regExplode(sleeve, new THREE.Vector3(1.5, 0.4, 0));
        regExplode(crankGroup, new THREE.Vector3(0, -0.7, 0));

        const R = 0.68, L = 2.15;
        let theta = 0;
        const updateSlider = () => {
          crankGroup.rotation.z = -theta;
          const px = Math.sin(theta) * R;
          const py = -1.1 + Math.cos(theta) * R;
          const pistonY = -1.1 + Math.cos(theta) * R + Math.sqrt(L * L - px * px);
          pistonGroup.position.set(0, pistonY, 0);
          rodPivot.position.set(px, py, 0);
          rodPivot.rotation.z = Math.atan2(px, pistonY - py);
        };
        updateSlider();
        animators.push((dt) => {
          theta += dt * 2.8;
          updateSlider();
        });

      } else if (key === "robot") {
        setTelemetry("4-Axis Articulated Robot Arm", "Robotics & Mechatronics", "11 Kinematic Links", "Reach ~520 mm (Concept)", "Live Articulated Kinematics");
        const base = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.3, 0.4, 32), steel(0x1f2f4a, 0.7, 0.35));
        base.position.y = -1.8;

        const turret = new THREE.Group();
        turret.position.y = -1.5;
        const turretCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.78, 0.55, 28), steel(0x3b78e7, 0.82, 0.25));
        turret.add(turretCyl);

        const shoulder = new THREE.Group();
        shoulder.position.y = 0.32;
        const j1 = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.72, 24), steel(0xf59e0b, 0.85, 0.24));
        j1.rotation.x = Math.PI / 2;
        const link1 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.85, 0.32), steel(0x9fb8d4, 0.86, 0.24));
        link1.position.y = 0.92;
        shoulder.add(j1, link1);

        const elbow = new THREE.Group();
        elbow.position.y = 1.85;
        const j2 = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.62, 24), steel(0x00e0ff, 0.85, 0.2));
        j2.rotation.x = Math.PI / 2;
        const link2 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.5, 0.24), steel(0x00cbe8, 0.82, 0.26));
        link2.position.y = 0.75;
        elbow.add(j2, link2);

        const wrist = new THREE.Group();
        wrist.position.y = 1.52;
        const palm = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.26, 20), steel(0xf59e0b, 0.85, 0.24));
        const f1 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.45, 0.12), steel(0xe2f3ff, 0.9, 0.2)); f1.position.set(0.18, 0.3, 0);
        const f2 = f1.clone(); f2.position.x = -0.18;
        wrist.add(palm, f1, f2);

        elbow.add(wrist);
        shoulder.add(elbow);
        turret.add(shoulder);
        group.add(base, turret);
        regExplode(base, new THREE.Vector3(0, -0.6, 0));
        regExplode(elbow, new THREE.Vector3(0, 0.45, 0));
        regExplode(wrist, new THREE.Vector3(0, 0.65, 0));

        let t = 0;
        animators.push((dt) => {
          t += dt * 1.1;
          turret.rotation.y = Math.sin(t * 0.7) * 1.1;
          shoulder.rotation.z = -0.35 + Math.sin(t) * 0.32;
          elbow.rotation.z = -0.65 + Math.cos(t * 1.15) * 0.42;
          wrist.rotation.y = t * 1.5;
          const grip = 0.14 + (Math.sin(t * 2.2) * 0.5 + 0.5) * 0.1;
          f1.position.x = grip;
          f2.position.x = -grip;
        });
      }

      group.rotation.set(0, 0, 0);
      group.scale.setScalar(0.01);
      targetScale = 1;
      applyFlags();
    }

    function loadSTLFile(file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const { geo, triangles, origSize } = parseSTLBuffer(ev.target.result);
          disposeCurrent();
          const mesh = new THREE.Mesh(geo, steel(0x00d9f5, 0.78, 0.28));
          group.add(mesh);
          group.rotation.set(-Math.PI / 2, 0, 0);
          group.scale.setScalar(0.01);
          targetScale = 1;
          applyFlags();

          document.querySelectorAll("#lab-model-tabs .lab-tab").forEach((b) => b.classList.remove("active"));
          setTelemetry(
            file.name,
            "Imported SolidWorks / CAD Mesh",
            `${triangles.toLocaleString("en-IN")} Triangles`,
            `${origSize.x.toFixed(1)} × ${origSize.y.toFixed(1)} × ${origSize.z.toFixed(1)} units`,
            "Live Local .STL Loaded"
          );
          animators.push((dt) => { group.rotation.z += dt * 0.35; });
        } catch {
          alert("Could not parse this .STL file. Please export a standard Binary or ASCII .STL from SolidWorks/AutoCAD.");
        }
      };
      reader.readAsArrayBuffer(file);
    }

    loadModel("gear");

    window.CAD_LAB_API = {
      loadProceduralModel: (m) => {
        document.querySelectorAll("#lab-model-tabs .lab-tab").forEach((b) => b.classList.toggle("active", b.dataset.model === m));
        loadModel(m);
      }
    };

    document.getElementById("lab-model-tabs")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".lab-tab");
      if (!btn) return;
      document.querySelectorAll("#lab-model-tabs .lab-tab").forEach((b) => b.classList.toggle("active", b === btn));
      loadModel(btn.dataset.model);
    });

    const vc = document.getElementById("lab-viewcube");
    vc?.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-view]");
      if (!btn) return;
      const v = VIEWS[btn.dataset.view];
      if (!v) return;
      vc.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
      camera.position.copy(v);
      if (controls) controls.target.set(0, 0, 0);
    });

    const stlBtn = document.getElementById("lab-stl-btn");
    const stlInput = document.getElementById("lab-stl-input");
    stlBtn?.addEventListener("click", () => { stlInput.value = ""; stlInput.click(); });
    stlInput?.addEventListener("change", () => {
      const f = stlInput.files && stlInput.files[0];
      if (f) loadSTLFile(f);
    });

    const expSlider = document.getElementById("lab-explode");
    const expVal = document.getElementById("lab-explode-val");
    expSlider?.addEventListener("input", () => {
      state.explode = Number(expSlider.value) / 100;
      expVal.textContent = `${expSlider.value}%`;
      applyFlags();
    });

    const wireToggle = (id, key, onTxt, offTxt) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("click", () => {
        state[key] = !state[key];
        el.classList.toggle("active", state[key]);
        el.setAttribute("aria-pressed", String(state[key]));
        if (onTxt && offTxt) el.textContent = state[key] ? onTxt : offTxt;
        if (key === "wireframe" || key === "xray") applyFlags();
      });
    };

    wireToggle("lab-wireframe", "wireframe");
    wireToggle("lab-xray", "xray");
    wireToggle("lab-motion", "motion", "Motion: On", "Motion: Off");
    wireToggle("lab-orbit", "orbit");

    document.getElementById("lab-grid")?.addEventListener("click", (e) => {
      const btn = e.currentTarget;
      grid.visible = !grid.visible;
      btn.classList.toggle("active", grid.visible);
      btn.setAttribute("aria-pressed", String(grid.visible));
      btn.textContent = grid.visible ? "Grid: On" : "Grid: Off";
    });

    document.getElementById("lab-reset")?.addEventListener("click", () => {
      camera.position.copy(VIEWS.iso);
      if (controls) controls.target.set(0, 0, 0);
      vc?.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b.dataset.view === "iso"));
      state.explode = 0;
      if (expSlider) expSlider.value = "0";
      if (expVal) expVal.textContent = "0%";
      applyFlags();
    });

    const fsBtn = document.getElementById("lab-fullscreen");
    if (fsBtn && shell) {
      fsBtn.addEventListener("click", () => {
        if (!document.fullscreenElement) shell.requestFullscreen?.().catch(() => {});
        else document.exitFullscreen?.().catch(() => {});
      });
      document.addEventListener("fullscreenchange", () => setTimeout(resize, 60));
    }

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
      renderer.setSize(rect.width, rect.height, false);
    };
    resize();
    window.addEventListener("resize", resize);

    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }).observe(canvas);
    }

    let prev = performance.now();
    function tick(now) {
      requestAnimationFrame(tick);
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      if (document.hidden || !visible) return;

      const curScale = group.scale.x;
      if (Math.abs(targetScale - curScale) > 0.002) {
        group.scale.setScalar(curScale + (targetScale - curScale) * 0.14);
      }
      if (state.motion) animators.forEach((fn) => fn(dt));
      if (controls) {
        controls.autoRotate = state.orbit;
        controls.autoRotateSpeed = 1.5;
        controls.update();
      }
      renderer.render(scene, camera);
    }
    tick(performance.now());
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHero3D();
    initModelLab();
  });
})();
