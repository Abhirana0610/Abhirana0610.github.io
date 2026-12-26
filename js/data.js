/* ==========================================================================
   CENTRALIZED PORTFOLIO DATA — ABHISHEK ENGG
   Exact paths matched to VS Code assets/certificates/ & assets/images/
   ========================================================================== */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Abhishek Kumar",
    email: "abhishekranab20400764@gmail.com",
    githubUser: "Abhirana0610",
    githubUrl: "https://github.com/Abhirana0610",
    linkedinUrl: "https://www.linkedin.com/in/abhishek-kumar-81941b2a7/",
    formspreeEndpoint: ""
  },

  workstationSystem: [
    {
      icon: "laptop",
      tag: "PRIMARY SYSTEM",
      title: "Lenovo CAD Workstation",
      desc: "Windows 11 (24H2) configured for 3D modeling, technical drafting, and WebGL engineering apps."
    },
    {
      icon: "layers",
      tag: "ACTIVE CAD SUITE",
      title: "SOLIDWORKS + AutoCAD",
      desc: "Licensed 3DEXPERIENCE SOLIDWORKS Design Standard (valid through Aug 2027) & Autodesk AutoCAD."
    },
    {
      icon: "printer",
      tag: "PROTOTYPING TRACK",
      title: "Plastics & 3D Printing",
      desc: "Enrolled in CIPET IPT-Raipur skill program focusing on DfAM tolerances & polymer fabrication."
    },
    {
      icon: "code-2",
      tag: "DEV & AUTOMATION",
      title: "VS Code • C/C++ • Three.js",
      desc: "Building browser-based CAD visualizers, dynamics solvers, and core C/C++ robotics foundations."
    }
  ],

  timeline: [
    {
      date: "2024 – 2028",
      badge: "Academic Core",
      title: "B.Tech Mechanical Engineering — RCET (CSVTU)",
      desc: "Pursuing undergraduate mechanical engineering (currently 5th Semester) under Chhattisgarh Swami Vivekanand Technical University (CSVTU), studying dynamics, machine design, manufacturing processes, and CAD drafting."
    },
    {
      date: "2024 – 2026",
      badge: "Community Leadership",
      title: "National Service Scheme (NSS) Volunteer — CSVTU Unit",
      desc: "Two years of active NSS volunteering, including a 7-day rural immersion camp and agricultural field survey (March 2026)."
    },
    {
      date: "April 2026",
      badge: "National Forum",
      title: "MY Bharat Budget Quest 2026 — Finalist & Stage Speaker",
      desc: "Completed Online Essay (March 3, 2026) and qualified as a finalist, stage speaker, and award recipient at the national finale (April 12–13, 2026)."
    },
    {
      date: "July 1 – 31, 2026",
      badge: "Vocational Training",
      title: "Industrial Training — Steel Intech Private Limited",
      desc: "One-month vocational training under Design & Engineering Project Department covering Continuous Casting Machines, Hot Rolling Mill equipment, mechanical assembly, QC/testing, and CAD drawings."
    },
    {
      date: "Sept – Nov 2026",
      badge: "Credentials & CAD",
      title: "NASA Open Science Badge, SOLIDWORKS License & VBYLD Qualifier",
      desc: "Earned NASA Open Science Essentials certificate (Sept 16, 2026), licensed 3DEXPERIENCE SOLIDWORKS Design Standard, and qualified for VBYLD 2027 District PPT Presentation round."
    },
    {
      date: "2026 – 2028",
      badge: "Active Roadmap",
      title: "Industrial Exposure, CIPET 3D Printing & Capstone Robotics Build",
      desc: "Completed MSME Technology Centre industrial visit (Dec 18, 2025), enrolled in CIPET IPT-Raipur / RISU Plastics & 3D Printing program, and progressing on two-phase Robotics/Drone engineering capstone."
    }
  ],

  journeyGallery: [
       {
      title: "Abhishek Kumar — RCET & NSS CSVTU",
      subtitle: "NSS Volunteer & Campus Session",
      src: "assets/certificates/rcet-csvtu.jpeg",
      fallback: "Place NSS photo at assets/certificates/rcet-csvtu.jpeg",
      desc: "Addressing a session under the National Service Scheme (NSS), CSVTU Unit."
    },

    {
      title: "Steel Intech Private Limited — Vocational Training",
      subtitle: "Industrial Exposure (01/07/26 – 31/07/26)",
      src: "assets/certificates/steel-intech-visit.png",
      fallback: "Place Steel Intech photo at assets/certificates/steel-intech-visit.png",
      desc: "One-month Vocational Training at Steel Intech Private Limited."
    },
    {
      title: "MSME Technology Centre, Durg — Industrial Visit",
      subtitle: "Institutional Industrial Exposure (18 Dec 2025)",
      src: "assets/certificates/msme-visit.jpeg",
      fallback: "Place MSME visit photo at assets/certificates/msme-visit.jpeg",
      desc: "Industrial visit at MSME Technology Centre, Durg (educational exposure, not employment)."
    }
  ],

  skills: [
    {
      id: "skill-autocad",
      code: "CAD-01",
      name: "AutoCAD",
      category: "cad",
      status: "Active Learning",
      badge: "badge-green",
      level: 2,
      desc: "2D mechanical drafting, orthographic layouts, and blueprint interpretation using active educational access.",
      dossier: {
        overview: "Core 2D computer-aided drafting workflow focused on clean orthographic views, dimensioning standards, and reading real plant fabrication drawings.",
        modules: "2D Sketching, Layers & Lineweights, Isometric/Orthographic Projection, Section Views, Dimensioning, and Title-Block Layouts.",
        application: "Used to interpret industrial mill drawings during Steel Intech vocational training and prepare foundational shaft & gear layout sheets.",
        proof: "Active Autodesk AutoCAD Educational Access + Industrial CAD drawing exposure at Steel Intech Pvt. Ltd.",
        system: "Runs natively on Lenovo Windows 11 Engineering Workstation.",
        roadmap: "Next milestone: Produce complete shop-ready assembly & tolerance drawing sets synced with SOLIDWORKS parts."
      }
    },
    {
      id: "skill-solidworks",
      code: "CAD-02",
      name: "SolidWorks",
      category: "cad",
      status: "Licensed & Learning",
      badge: "badge-green",
      level: 2,
      desc: "Part modeling, parametric sketching, and assemblies with active 3DEXPERIENCE SOLIDWORKS Design Standard license (valid through Aug 2027).",
      dossier: {
        overview: "Primary 3D parametric CAD platform for designing mechanical components, multi-part assemblies, and robotics/drone structural hardware.",
        modules: "Fully Defined Parametric Sketches, Extrude/Revolve/Sweep Features, Assembly Mates, Interference Check, Exploded Views, and .STL/.STEP exports.",
        application: "Targeted directly at my Phase 1–2 B.Tech Robotics & Drone frame capstone and upcoming spur gear reduction assemblies.",
        proof: "Active Licensed 3DEXPERIENCE SOLIDWORKS Design Standard (Valid through August 2027).",
        system: "Lenovo Windows 11 Workstation — ready to export .STL models directly into this portfolio's 3D Lab.",
        roadmap: "Next milestone: Sheet metal, weldments, GD&T .SLDDRW blueprints, and CSWA exam preparation."
      }
    },
    {
      id: "skill-creo",
      code: "CAD-03",
      name: "Creo",
      category: "cad",
      status: "Roadmap",
      badge: "badge-amber",
      level: 1,
      desc: "Planned parametric modeling familiarity targeting automotive and precision machinery design roles.",
      dossier: {
        overview: "Planned secondary enterprise CAD tool to broaden compatibility with Indian and global automotive & heavy-machinery OEMs.",
        modules: "Planned: Sketcher constraints, Top-Down Assembly Design, Mechanism Dynamics, and Drafting.",
        application: "Automotive powertrain housings, heavy industrial components, and multi-CAD design roles.",
        proof: "Scheduled in academic specialization roadmap after completing SOLIDWORKS core assemblies.",
        system: "Compatible with current Windows 11 CAD workstation.",
        roadmap: "Begin foundational exercises after completing current 5th-semester SOLIDWORKS projects."
      }
    },
    {
      id: "skill-catia",
      code: "CAD-04",
      name: "CATIA",
      category: "cad",
      status: "Roadmap",
      badge: "badge-amber",
      level: 1,
      desc: "Planned surfacing and multi-part assembly exploration for aerospace and EV engineering tracks.",
      dossier: {
        overview: "Planned advanced CAD & surfacing platform targeting aerospace, EV body engineering, and complex curved enclosures.",
        modules: "Planned: Part Design, Generative Shape Design (Surfacing), Assembly Design, and Drafting.",
        application: "Aerodynamic drone shrouds, automotive panels, and precision aerospace brackets.",
        proof: "Planned specialization track aligned with robotics & international mechanical engineering goals.",
        system: "Windows 11 Workstation.",
        roadmap: "Start after solidifying core parametric & GD&T mastery in SOLIDWORKS."
      }
    },
    {
      id: "skill-ansys",
      code: "CAE-01",
      name: "ANSYS",
      category: "cae",
      status: "Roadmap",
      badge: "badge-amber",
      level: 1,
      desc: "Planned static structural, meshing, and modal FEA simulations for upcoming drone and mechanical frames.",
      dossier: {
        overview: "Planned Computer-Aided Engineering (FEA) toolkit to validate mechanical designs for stress, deflection, and natural frequency before manufacturing.",
        modules: "Planned: Geometry Cleanup, Mesh Quality & Convergence, Static Structural (von Mises), Modal Vibration, and Steady-State Thermal.",
        application: "Validating cantilever drone arm tip deflection and motor mount resonance for Project ME-LAB-01 & ME-LAB-04.",
        proof: "Analytical Theory of Machines solvers already built in Section 08; ANSYS Workbench studies planned next.",
        system: "Windows 11 Workstation (ANSYS Student Edition planned).",
        roadmap: "Cross-check analytical beam formulas against first ANSYS static structural mesh."
      }
    },
    {
      id: "skill-3dprinting",
      code: "MFG-01",
      name: "Plastics Mfg & 3D Printing",
      category: "cae",
      status: "Enrolled",
      badge: "badge-cyan",
      level: 2,
      desc: "Enrolled in CIPET IPT-Raipur skill upgradation program covering polymer manufacturing & additive prototyping.",
      dossier: {
        overview: "Hands-on manufacturing track bridging digital CAD files to physical polymer parts via additive manufacturing and plastics processing fundamentals.",
        modules: "Design for Additive Manufacturing (DfAM), Overhangs & Supports, Wall Thickness, Clearance Fits (+0.25 mm), Slicing, and Polymer Selection (PLA+, PETG, ABS).",
        application: "Prototyping drone sensor mounts, ESC brackets, and custom electronics housings.",
        proof: "Enrolled in CIPET IPT-Raipur Skill Upgradation Program (RISU University, Bhilai).",
        system: "SOLIDWORKS .STL export → Slicer workflow → Physical 3D print testing.",
        roadmap: "Complete Project ME-LAB-03 (3D-Printed Electronics Enclosure) with real print tolerance validation."
      }
    },
    {
      id: "skill-htmlcss",
      code: "SW-01",
      name: "HTML5 & CSS3",
      category: "software",
      status: "Foundational",
      badge: "badge-green",
      level: 2,
      desc: "Semantic web architecture, responsive CSS Grid/Flexbox layouts, glassmorphism UI, and clean print stylesheets.",
      dossier: {
        overview: "Clean front-end engineering foundation used to build interactive documentation, engineering showcases, and ATS print layouts.",
        modules: "Semantic HTML5, CSS Grid & Flexbox, Custom Properties (@property theme engines), Responsive Design, SVG Blueprints, and Print Media Queries.",
        application: "Directly powers this entire mechanical engineering portfolio and interactive blueprint studio.",
        proof: "Live portfolio architecture + GitHub (@Abhirana0610).",
        system: "VS Code + Live Server workflow.",
        roadmap: "Continue refining UI polish, accessibility, and interactive engineering dashboards."
      }
    },
    {
      id: "skill-js",
      code: "SW-02",
      name: "JavaScript",
      category: "software",
      status: "Developing",
      badge: "badge-cyan",
      level: 2,
      desc: "Interactive DOM interfaces, analytical engineering calculators, HTML5 Canvas plots, and Three.js WebGL integration.",
      dossier: {
        overview: "Client-side scripting connecting mechanical engineering formulas and 3D WebGL geometry to real-time browser interactivity.",
        modules: "DOM Events, HTML5 2D Canvas Plotting, Three.js Procedural 3D Geometry, STL Binary/ASCII Parsing, Local Storage Vaults, and GitHub API Sync.",
        application: "Powers the 3D Model Lab, Flywheel/Gyroscope solvers, CAD coordinate tracker, and 31-color studio engine.",
        proof: "Working modular codebase (data.js, three-lab.js, script.js, upgrades.js).",
        system: "VS Code + Browser DevTools.",
        roadmap: "Expand with more Theory of Machines solvers and real SolidWorks .GLB/.STL previews."
      }
    },
    {
      id: "skill-cpp",
      code: "SW-03",
      name: "C & C++",
      category: "software",
      status: "Foundational",
      badge: "badge-green",
      level: 2,
      desc: "Procedural and core programming logic supporting future microcontroller and embedded robotics work.",
      dossier: {
        overview: "Core systems programming foundation critical for Arduino/ESP32 firmware, motor control loops, and sensor interfacing in mechatronics.",
        modules: "Control Flow, Functions, Arrays, Pointers Basics, Structs, and Object-Oriented Fundamentals in C++.",
        application: "Directly supports Phase 2 of the B.Tech Robotics / Drone project (ESC PWM signals, IMU reading, embedded control).",
        proof: "Active C/C++ engineering practice.",
        system: "VS Code + GCC / MinGW compiler.",
        roadmap: "Move into embedded C++ microcontroller interfacing for sensor and motor control."
      }
    },
    {
      id: "skill-python",
      code: "SW-04",
      name: "Python",
      category: "software",
      status: "Roadmap",
      badge: "badge-amber",
      level: 1,
      desc: "Upcoming specialization for engineering calculations, automation scripts, data logging, and ROS 2 fundamentals.",
      dossier: {
        overview: "Planned scripting language for mechanical calculation automation, test-data plotting, and robotics software stacks.",
        modules: "Planned: Core Syntax, NumPy/Matplotlib engineering charts, CSV data analysis, and ROS 2 robotics basics.",
        application: "Automating gear sizing calculations, plotting sensor telemetry, and robotics prototyping.",
        proof: "Planned engineering utility toolkit (Project PY-04).",
        system: "VS Code + Python 3 environment.",
        roadmap: "Build the Python Mechanical Engineering Utility Toolkit after 5th-semester exams."
      }
    }
  ],

  projects: [
    {
      id: "robotics-drone-capstone",
      code: "ME-LAB-01",
      title: "Two-Phase Robotics & Drone Systems Platform",
      status: "In Progress",
      badgeClass: "badge-cyan",
      categories: ["Robotics", "Mechatronics", "Product Development", "Mechanical Design"],
      summary: "Third-year B.Tech two-phase mechanical engineering project developing a lightweight robotic/drone structural chassis toward prototype review and final-year integration.",
      tags: ["SolidWorks (Active)", "Robotics", "Phase 1–2 Capstone"],
      svgType: "drone",
      dossier: {
        overview: "An ongoing two-phase undergraduate mechanical engineering build aimed at designing a modular structural frame for robotics / multi-rotor drone applications, bridging CAD modeling with practical prototyping.",
        problem: "Low-cost student robotics and drone frames frequently suffer from excessive dead weight, poor fastener access, or resonant vibration at motor mounts.",
        objective: "Develop a clean, manufacturable structural layout using accessible materials and 3D-printed brackets, balancing stiffness, assembly simplicity, and payload mounting flexibility.",
        cadModel: "Concept quadcopter chassis available in Section 06 (Interactive 3D Model Laboratory) with spinning rotors. Final SOLIDWORKS .SLDASM & .STL exports are currently in progress.",
        drawings: "Preliminary Drone Structural Arm layout available in Section 07 (Sheet 03). Production drawings will be finalized once Phase-1 sizing locks.",
        dimensions: "Target conceptual class: ~450 mm diagonal motor-to-motor wheelbase (subject to Phase-1 prototype iteration).",
        calculations: "Preliminary thrust-to-weight ratio (>2:1 target) and arm bending check planned prior to final motor/battery selection. No fabricated test results listed.",
        materials: "Candidate frame materials under evaluation: FR4 / carbon-composite plates paired with 3D-printed PLA+/PETG mounts and M3 stainless fasteners.",
        decisions: "Splitting the capstone into Phase 1 (structural frame & CAD validation) and Phase 2 (electronics, control & final testing) keeps mechanical design disciplined.",
        assembly: "Top and bottom central distribution plates joined by standoffs, four symmetric arms with motor mounts, and top payload deck (explodable in the 3D Lab).",
        bom: [
          { item: "Central Plates (Top & Bottom)", qty: "2", mat: "Candidate: Composite / Polymer", status: "Sizing in progress" },
          { item: "Structural Arms", qty: "4", mat: "Candidate: Aluminum / Carbon", status: "Evaluating" },
          { item: "3D-Printed Sensor & ESC Mounts", qty: "4–6", mat: "PLA+ / PETG", status: "Planned" },
          { item: "M3 Fasteners & Standoffs", qty: "1 Set", mat: "Stainless Steel / Brass", status: "Planned" }
        ],
        outcomes: "Active milestone: translating mechanical framing theory into manufacturable CAD geometry and preparing for prototype review."
      }
    },
    {
      id: "spur-gear-transmission",
      code: "ME-LAB-02",
      title: "Parametric Spur Gear & Shaft Reduction Unit",
      status: "Coming Soon",
      badgeClass: "badge-amber",
      categories: ["Mechanical Design", "CAD Modelling", "Engineering Analysis"],
      summary: "Planned SolidWorks & AutoCAD machine-element study covering gear-ratio sizing, shaft keyway fits, mating constraints, and full GD&T orthographic drawings.",
      tags: ["SolidWorks", "AutoCAD", "GD&T", "Coming Soon"],
      svgType: "gear",
      dossier: {
        overview: "Upcoming CAD and machine-design portfolio study focused on modeling a compact single-stage 2:1 spur gear reduction unit with full manufacturing drawings.",
        problem: "Converting textbook gear equations into properly toleranced 3D assemblies and shop-ready 2D blueprints requires strict control over center distance, fits, and runout.",
        objective: "Model a 24-tooth gear meshing with a 12-tooth pinion on keyed shafts supported by standard bearings, accompanied by ASME Y14.5 GD&T callouts.",
        cadModel: "Interactive procedural 24T/12T gear pair previewable now in the 3D Model Laboratory; native SolidWorks files coming soon.",
        drawings: "Reference study sheets visible in Section 07 (Sheet 01: Spur Gear GD&T, Sheet 02: Stepped Shaft Fits).",
        dimensions: "Study reference: Module m = 3 mm, Gear PCD = 72 mm (24T), Pinion PCD = 36 mm (12T), Center Distance = 54 mm.",
        calculations: "Center distance C = m(Z1 + Z2)/2 = 3(24 + 12)/2 = 54 mm; Velocity ratio = 2:1. Lewis bending stress validation scheduled for next stage.",
        materials: "Planned study material: EN24 / AISI 4140 alloy steel for gears and shafts (reference textbook specification).",
        decisions: "Standardized module and H7/g6 shaft-hub clearance fits chosen to practice realistic machinability and assembly tolerance stack-ups.",
        assembly: "Gear + pinion + keyed shafts + housing baseplate with exploded-view callout balloons planned in SolidWorks.",
        bom: [
          { item: "Spur Gear (24T, m=3)", qty: "1", mat: "Alloy Steel (Study Ref)", status: "Coming Soon" },
          { item: "Spur Pinion (12T, m=3)", qty: "1", mat: "Alloy Steel (Study Ref)", status: "Coming Soon" },
          { item: "Stepped Drive & Driven Shafts", qty: "2", mat: "Medium Carbon Steel", status: "Coming Soon" },
          { item: "Parallel Keys & Ball Bearings", qty: "4", mat: "Standard Hardware", status: "Coming Soon" }
        ],
        outcomes: "Planned learning goals: master SolidWorks mates, toolbox/equation-driven curves, and clean GD&T drafting."
      }
    },
    {
      id: "additive-enclosure-fixture",
      code: "ME-LAB-03",
      title: "3D-Printed Electronics Enclosure & Assembly Fixture",
      status: "Coming Soon",
      badgeClass: "badge-amber",
      categories: ["Product Development", "CAD Modelling", "Mechanical Design"],
      summary: "Planned additive-manufacturing design study aligned with CIPET IPT-Raipur / RISU Plastics Product Manufacturing & 3D Printing skill program.",
      tags: ["3D Printing", "DFM", "Product Design", "Coming Soon"],
      svgType: "enclosure",
      dossier: {
        overview: "Upcoming product-development study applying Design for Additive Manufacturing (DfAM) rules to a compact protective housing and soldering/assembly fixture.",
        problem: "Hobbyist housings frequently warp, crack around screw bosses, or trap heat due to ignored wall-thickness, draft, and tolerance clearances.",
        objective: "Design a two-piece snap/screw enclosure incorporating consistent wall thickness, ventilation slots, and printer-friendly overhangs (<=45 deg).",
        cadModel: "SolidWorks multi-body part modeling scheduled during the CIPET 3D printing training track.",
        drawings: "Section views highlighting wall thickness, boss clearances, and print build-plate orientation (Coming Soon).",
        dimensions: "Target compact footprint: ~120 × 80 × 45 mm with 2.4 mm nominal wall thickness (preliminary).",
        calculations: "Clearance allowance (+0.25 to +0.35 mm for FDM mating fits) and thermal vent area estimation scheduled.",
        materials: "Target polymers: PLA+ / PETG (prototype) with ABS/PC reference comparison.",
        decisions: "Avoided unnecessary support structures by chamfering internal ledges at 45 degrees and recessing fastener heads.",
        assembly: "Base tray + PCB standoffs + vented top cover + M3 brass heat-set inserts (planned).",
        bom: [
          { item: "Lower Enclosure Tray", qty: "1", mat: "PETG / PLA+", status: "Coming Soon" },
          { item: "Vented Upper Cover", qty: "1", mat: "PETG / PLA+", status: "Coming Soon" },
          { item: "M3 Screws & Inserts", qty: "4", mat: "Steel / Brass", status: "Coming Soon" }
        ],
        outcomes: "Planned learning outcomes: practical DfAM tolerances, shell/rib features in SolidWorks, and polymer selection awareness."
      }
    },
    {
      id: "fea-arm-simulation",
      code: "ME-LAB-04",
      title: "Structural & Modal FEA Study on Cantilever Motor Arm",
      status: "Coming Soon",
      badgeClass: "badge-amber",
      categories: ["Engineering Analysis", "Mechatronics"],
      summary: "Upcoming ANSYS structural and modal analysis verifying deflection, stress concentration, and vibration modes on a lightweight robotic/drone arm.",
      tags: ["ANSYS (Planned)", "FEA", "Dynamics", "Coming Soon"],
      svgType: "fea",
      dossier: {
        overview: "Planned CAE validation companion to the Robotics & Drone Systems frame, comparing analytical Euler-Bernoulli beam equations against ANSYS FEA meshes.",
        problem: "Unverified lightweight arms risk excess tip deflection or resonant frequency overlap with brushless motor RPM.",
        objective: "Establish a repeatable hand-calculation vs. FEA workflow with mesh independence verification.",
        cadModel: "Will import cleaned STEP geometry directly from Project ME-LAB-01 once finalized.",
        drawings: "Boundary-condition and load-application schematic diagram (Coming Soon).",
        dimensions: "Arm span ~225 mm from hub clamp to motor center (tentative).",
        calculations: "Analytical cantilever tip deflection δ = FL³ / (3EI) will be cross-checked against ANSYS static structural output.",
        materials: "Comparative study: 6061-T6 Aluminum vs. PETG vs. Carbon-Reinforced Composite.",
        decisions: "Always validate numerical FEA results against closed-form mechanics of materials formulas before trusting contour plots.",
        assembly: "Single structural arm + clamped root boundary + remote motor mass.",
        bom: [
          { item: "ANSYS Structural Model (.wbpj)", qty: "1", mat: "Digital CAE Asset", status: "Coming Soon" }
        ],
        outcomes: "Planned learning outcomes: meshing quality metrics, boundary condition rigor, and modal frequency interpretation."
      }
    }
  ],

  industrialExposure: [
    {
      type: "One-Month Vocational Training",
      badge: "badge-green",
      org: "Steel Intech Private Limited",
      location: "Design & Engineering Project Department",
      period: "01/07/2026 – 31/07/2026 (4th Semester)",
      image: "assets/certificates/steel-intech-visit.png",
      fallback: "Place Steel Intech photo at assets/certificates/steel-intech-visit.png",
      summary: "Completed structured one-month industrial vocational training certified by the DGM (Design & Engineering Project Department). Note: Academic vocational training, not employment.",
      learnings: [
        "Design and Engineering of Continuous Casting Machines & Hot Rolling Mill.",
        "Basics of Hot Rolling Mill Equipment.",
        "Mechanical Assembly & Manufacturing Processes.",
        "Quality Control and Testing Procedures.",
        "Exposure to Engineering Drawings & CAD Tools.",
        "Site Installation and Maintenance Practices."
      ]
    },
    {
      type: "Institutional Industrial Visit",
      badge: "badge-cyan",
      org: "MSME Technology Centre, Durg",
      location: "Borai Industrial Growth Centre, Rasmada, Durg (C.G.)",
      period: "18/12/2025 (One-Day Industrial Visit)",
      image: "assets/certificates/msme-visit.jpeg",
      fallback: "Place MSME visit photo at assets/certificates/msme-visit.jpeg",
      summary: "Institutional industrial visit exploring modern tool-room practices, precision manufacturing machines, and applied production workflows. Framed strictly as educational industrial exposure.",
      learnings: [
        "Observed industrial workshop environment, tool-room layout, and machining discipline.",
        "Connected mechanical manufacturing coursework to real production tooling and quality practices.",
        "Gained clarity on industrial safety protocols and precision fabrication workflows."
      ]
    }
  ],

  certificates: [
    {
      title: "Vocational Training Certificate",
      issuer: "Steel Intech Private Limited",
      date: "01/07/2026 – 31/07/2026",
      image: "assets/certificates/steel-intech-vt.png",
      fallback: "Save certificate to assets/certificates/steel-intech-vt.png",
      desc: "One-month Vocational Training in Design & Engineering of Continuous Casting Machines, Hot Rolling Mill Equipment, Mechanical Assembly, QC, CAD Tools, and Maintenance."
    },
    {
      title: "NASA Open Science Essentials",
      issuer: "NASA Science Mission Directorate",
      date: "September 16, 2026",
      image: "assets/certificates/nasa-open-science.pdf",
      fallback: "Add NASA Open Science certificate at assets/certificates/nasa-open-science.pdf",
      desc: "Certificate of Achievement for completing NASA's Open Science Essentials curriculum."
    },
    {
      title: "MSME Technology Centre Industrial Visit",
      issuer: "MSME Technology Centre, Durg (Govt. of India Society)",
      date: "December 18, 2025",
      image: "assets/certificates/msme-durg.jpeg",
      fallback: "Add MSME certificate image at assets/certificates/msme-durg.jpeg",
      desc: "Certificate of Participation in One Day Industrial Visit exploring precision manufacturing and workshop systems."
    },
    {
      title: "Google's Gemini Academy 2025",
      issuer: "Google & upEducators",
      date: "December 22, 2025",
      image: "assets/certificates/gemini-academy.jpeg",
      fallback: "Add Gemini Academy certificate at assets/certificates/gemini-academy.jpeg",
      desc: "Certificate of completion for Google's Gemini Academy 2025 (2-hour intensive AI program)."
    },
    {
      title: "MY Bharat Budget Quest 2026",
      issuer: "Ministry of Youth Affairs and Sports (MY Bharat)",
      date: "March 3 & April 12–13, 2026",
      image: "assets/certificates/my-bharat-quest.png",
      fallback: "Add MY Bharat certificate at assets/certificates/my-bharat-quest.png",
      desc: "Online Essay participation (March 3, 2026) and Finalist / Stage Speaker / Award Recipient (April 12–13, 2026)."
    },
    {
      title: "Viksit Bharat Young Leaders Dialogue (VBYLD) 2027",
      issuer: "MY Bharat / VBYLD Initiative",
      date: "October – November 2026",
      image: "assets/certificates/vbyld-2027.png",
      fallback: "Add VBYLD certificate at assets/certificates/vbyld-2027.png",
      desc: "Cleared quiz stage, submitted essay on Sustainable Industrialisation, and advanced to the District PPT Presentation round."
    },
    {
      title: "Constitution Day Quiz 2026",
      issuer: "National Civic Participation Portal",
      date: "2026",
      image: "assets/certificates/constitution-day-quiz.png",
      fallback: "Add Constitution Day Quiz certificate at assets/certificates/constitution-day-quiz.png",
      desc: "Certificate of participation in the Constitution Day Quiz 2026."
    },
    {
      title: "Nasha Mukt Yuva for Viksit Bharat",
      issuer: "National Youth Awareness Initiative",
      date: "Verified on Uploaded Certificate",
      image: "assets/certificates/nasha-mukt-yuva.png",
      fallback: "Rename nasa-mukt-viksit-bhara... to nasha-mukt-yuva.png",
      desc: "Participation certificate supporting youth awareness under the Nasha Mukt Yuva for Viksit Bharat campaign."
    }
  ],

  softwareStatic: [
    {
      code: "WEB-01",
      status: "Live Interactive",
      badge: "badge-green",
      title: "Interactive 3D Mechanical Engineering Portfolio",
      desc: "Custom studio-grade web application combining semantic HTML5, modular CSS3, Three.js procedural CAD models, GSAP motion, and Dynamics calculators.",
      tags: ["HTML5", "CSS3", "JavaScript", "Three.js", "GSAP"],
      url: "#lab-3d",
      linkText: "Launch Live 3D Lab"
    },
    {
      code: "WEB-02",
      status: "Live Website",
      badge: "badge-green",
      title: "Weather Forecast Web Application",
      desc: "First-year web development project displaying real-time city temperature, humidity, wind speed, and live weather conditions.",
      tags: ["HTML5", "CSS3", "JavaScript", "Live Demo"],
      url: "https://abhirana0610.github.io/Weather-Abhirana0610/",
      linkText: "Open Live Website"
    },
    {
      code: "CODE-03",
      status: "Foundational",
      badge: "badge-cyan",
      title: "C & C++ Core Engineering Practice",
      desc: "Structured problem-solving scripts building core syntax fluency for future embedded systems and microcontroller robotics.",
      tags: ["C", "C++", "Fundamentals"],
      url: "https://github.com/Abhirana0610?tab=repositories",
      linkText: "View GitHub Repositories"
    },
    {
      code: "PY-04",
      status: "Coming Soon",
      badge: "badge-amber",
      title: "Python Mechanical Engineering Utility Toolkit",
      desc: "Planned engineering helper scripts for gear sizing, unit conversion, beam calculations, and test data CSV plotting.",
      tags: ["Python", "Automation", "Coming Soon"],
      url: ""
    }
  ]
};
