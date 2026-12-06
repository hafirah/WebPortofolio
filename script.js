/**
 * ============================================================================
 * WEB PORTOFOLIO HAFIRAH — script.js
 * ============================================================================
 */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

/* --------------------------------------------------------------------------
   1. KONFIGURASI FIREBASE FIRESTORE (Dari Project Web Portofolio)
   -------------------------------------------------------------------------- */
const firebaseConfig = {
  apiKey: "AIzaSyBxcAETjluyFyPh4VmkaMb3k8ZOEIfcYM4",
  authDomain: "web-portofolio-1b90f.firebaseapp.com",
  projectId: "web-portofolio-1b90f",
  storageBucket: "web-portofolio-1b90f.firebasestorage.app",
  messagingSenderId: "336909484981",
  appId: "1:336909484981:web:ec7e5d92edcbbf44590ffc",
  measurementId: "G-JPMQSWT6N6"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const guestbookCol = collection(db, "guestbook");

/* --------------------------------------------------------------------------
   2. KONFIGURASI PROYEK UTAMA (GITHUB, FIGMA, CANVA & GAMBAR)
   -------------------------------------------------------------------------- */
const projects = [
  {
    number: "01",
    title: "Fashion Order Management App",
    category: "Mobile App",
    description:
      "Aplikasi pencatatan pesanan fashion menggunakan Flutter dengan konsep pengelolaan pesanan, status pesanan, dashboard, dan omzet.",
    tech: ["Flutter", "Dart", "Dashboard UI"],
    accent: "lavender",
    image: "project-1.jpg",
    github: "https://github.com/hafirah/Fashion-order",
    demo: ""
  },
  {
    number: "02",
    title: "Digital Art Gallery",
    category: "Web Development",
    description:
      "Proyek website galeri digital menggunakan HTML, CSS, JSP, dan MySQL untuk menampilkan dan mengelola koleksi karya visual.",
    tech: ["HTML", "CSS", "JSP", "MySQL"],
    accent: "sage",
    image: "project-2.jpg",
    github: "https://github.com/hafirah/gallery-art-web",
    demo: ""
  },
  {
    number: "03",
    title: "Data Exploration & Analysis",
    category: "Data Science",
    description:
      "Proyek eksplorasi dan analisis data menggunakan Python, Google Colab, dan Orange Data Mining untuk menemukan pola dan insight.",
    tech: ["Python", "Google Colab", "Orange Data Mining"],
    accent: "blue",
    image: "project-3.jpg",
    github: "https://github.com/hafirah/Data-Exploration-Analysis",
    demo: ""
  },
  {
    number: "04",
    title: "Digital Library Ui/UX Website",
    category: "Frontend Web",
    description:
      "Tampilan UI/UX Website perpustakaan digital menggunakan Figma dengan fitur katalog buku dan antarmuka yang ramah pengguna.",
    tech: ["Figma"],
    accent: "gray",
    image: "project-4.jpg",
    figma:
      "https://www.figma.com/design/gEYSulhVQEUIECkEnCuD6n/TUGAS-IMK?node-id=0-1&t=bjIOscWRY2vdMMkh-1",
    demo:
      "https://www.figma.com/proto/gEYSulhVQEUIECkEnCuD6n/TUGAS-IMK?node-id=43-9&p=f&viewport=143%2C286%2C0.04&t=w9v7cXAZubGDcA0O-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1"
  },
  {
    number: "05",
    title: "Creative Illustration & Digital Content",
    category: "Visual & Illustration",
    description:
      "Kumpulan karya ilustrasi digital, desain visual, typography, serta konten kreatif dengan eksplorasi warna dan komposisi.",
    tech: ["Digital Illustration", "Ibis Paint X", "Canva", "CapCut"],
    accent: "lavender",
    image: "project-5.jpg",
    canva: "https://canva.link/omdv4wk0gvh4v5c",
    demo: "https://canva.link/omdv4wk0gvh4v5c"
  }
];

/* --------------------------------------------------------------------------
   3. KONFIGURASI SKILLS
   -------------------------------------------------------------------------- */
const skillGroups = [
  {
    id: "dev",
    name: "Programming & Development",
    color: "#9879BC",
    icon: "bi-code-slash",
    skills: [
      { name: "HTML", level: "Familiar", icon: "bi-filetype-html" },
      { name: "CSS", level: "Familiar", icon: "bi-filetype-css" },
      { name: "JavaScript", level: "Basic", icon: "bi-filetype-js" },
      { name: "PHP", level: "Basic", icon: "bi-filetype-php" },
      { name: "MySQL", level: "Basic", icon: "bi-database" },
      { name: "Flutter", level: "Basic", icon: "bi-phone" }
    ]
  },
  {
    id: "design",
    name: "UI/UX & Design",
    color: "#A8C9AE",
    icon: "bi-vector-pen",
    skills: [
      { name: "Figma", level: "Familiar", icon: "bi-layers" },
      { name: "Canva", level: "Familiar", icon: "bi-easel2" },
      { name: "Digital Illustration", level: "Familiar", icon: "bi-brush" },
      { name: "Ibis Paint X", level: "Familiar", icon: "bi-palette2" }
    ]
  },
  {
    id: "data",
    name: "Data & Productivity",
    color: "#A9C7E8",
    icon: "bi-bar-chart-line",
    skills: [
      { name: "Microsoft Excel", level: "Familiar", icon: "bi-file-earmark-spreadsheet" },
      { name: "Microsoft Word", level: "Familiar", icon: "bi-file-earmark-word" },
      { name: "Google Colab", level: "Basic", icon: "bi-terminal-split" },
      { name: "Orange Data Mining", level: "Basic", icon: "bi-diagram-3" }
    ]
  },
  {
    id: "creative",
    name: "Creative Content",
    color: "#dc79c6",
    icon: "bi-camera-reels",
    skills: [
      { name: "CapCut", level: "Familiar", icon: "bi-film" },
      { name: "Content Editing", level: "Familiar", icon: "bi-scissors" },
      { name: "Visual Design", level: "Familiar", icon: "bi-stars" }
    ]
  }
];

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initYearAndMarquee();
  initDynamicIslandNav();
  initStudentIdFlip();
  initSkillsVisualization();
  renderProjectsBento();
  initProjectFolders();
  initGuestbook();
  initRevealAndBackToTop();
});

/* A. FOOTER YEAR & EDITORIAL MARQUEE */
function initYearAndMarquee() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const track = document.getElementById("marqueeTrack");
  if (!track) return;

  const keywords = [
    "Web Portofolio Hafirah",
    "Information Systems",
    "Software Development",
    "Data Exploration",
    "UI/UX Design",
    "Digital Illustration",
    "Creative Content"
  ];

  track.innerHTML = [...keywords, ...keywords]
    .map(
      (word) =>
        `<span class="marquee-item"><span class="marquee-star">✦</span> ${word}</span>`
    )
    .join("");
}

/* B. DYNAMIC ISLAND GLASS NAVIGATION */
function initDynamicIslandNav() {
  const island = document.getElementById("dynamicIsland");
  const toggleBtn = document.getElementById("islandToggle");
  const desktopLinks = document.querySelectorAll("#desktopNavLinks .nav-link-item");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");
  const indicator = document.getElementById("navIndicator");
  const mobileLabel = document.getElementById("mobileActiveLabel");
  const sections = document.querySelectorAll("main section[id]");

  function moveIndicator(activeEl) {
    if (!indicator || !activeEl) return;
    indicator.style.width = `${activeEl.offsetWidth}px`;
    indicator.style.transform = `translateX(${activeEl.offsetLeft - 3}px)`;
  }

  const initialActive = document.querySelector("#desktopNavLinks .nav-link-item.active");
  if (initialActive) {
    requestAnimationFrame(() => moveIndicator(initialActive));
  }
  window.addEventListener("resize", () => {
    const current = document.querySelector("#desktopNavLinks .nav-link-item.active");
    if (current) moveIndicator(current);
  });

  if (toggleBtn && island) {
    toggleBtn.addEventListener("click", () => {
      const isExpanded = island.classList.toggle("expanded");
      toggleBtn.setAttribute("aria-expanded", String(isExpanded));
      toggleBtn.innerHTML = isExpanded
        ? '<i class="bi bi-x-lg"></i>'
        : '<i class="bi bi-grid-fill"></i>';
    });
  }

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      island.classList.remove("expanded");
      if (toggleBtn) {
        toggleBtn.setAttribute("aria-expanded", "false");
        toggleBtn.innerHTML = '<i class="bi bi-grid-fill"></i>';
      }
    });
  });

  function setActiveSection(sectionId) {
    desktopLinks.forEach((link) => {
      const match = link.dataset.section === sectionId;
      link.classList.toggle("active", match);
      if (match) {
        moveIndicator(link);
        if (mobileLabel) mobileLabel.textContent = link.textContent;
      }
    });

    mobileLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.section === sectionId);
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      if (island) {
        island.classList.toggle("scrolled", window.scrollY > 40);
      }

      let currentId = "home";
      const scrollPos = window.scrollY + 180;
      sections.forEach((sec) => {
        if (scrollPos >= sec.offsetTop) {
          currentId = sec.id;
        }
      });
      setActiveSection(currentId);
    },
    { passive: true }
  );
}

/* C. STUDENT ID CARD 3D FLIP */
function initStudentIdFlip() {
  const card = document.getElementById("studentIdCard");
  if (!card) return;

  card.addEventListener("click", () => {
    card.classList.toggle("is-flipped");
  });

  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      card.classList.toggle("is-flipped");
    }
  });
}

/* D. INTERACTIVE FROSTED GLASS SKILLS CONSTELLATION */
function initSkillsVisualization() {
  const orbitContainer = document.getElementById("orbitNodesContainer");
  const coreIcon = document.getElementById("orbitCoreIcon");
  const coreCat = document.getElementById("orbitCoreCat");
  const coreTitle = document.getElementById("orbitCoreTitle");
  const coreLevel = document.getElementById("orbitCoreLevel");

  const filterButtons = document.querySelectorAll("#skillCategoryFilters .glass-pill-tab");
  const drawerWrapper = document.getElementById("skillDrawerWrapper");
  const drawerCatDot = document.getElementById("drawerCatDot");
  const drawerCatTitle = document.getElementById("drawerCatTitle");
  const drawerSkillsList = document.getElementById("drawerSkillsList");
  const closeDrawerBtn = document.getElementById("closeSkillDrawerBtn");

  if (!orbitContainer || !drawerWrapper) return;

  let activeCategoryId = null;

  function closeSkillDrawer() {
    activeCategoryId = null;
    drawerWrapper.classList.remove("is-open");
    filterButtons.forEach((b) => b.classList.remove("active"));
    coreIcon.className = "bi bi-stars";
    coreCat.textContent = "PORTOFOLIO HAFIRAH";
    coreTitle.textContent = "Pilih Kategori";
    coreLevel.textContent = "4 Bidang Keahlian";
  }

  function openSkillDrawer(categoryId, highlightSkill = null) {
    const group = skillGroups.find((g) => g.id === categoryId);
    if (!group) return;

    activeCategoryId = categoryId;
    filterButtons.forEach((b) =>
      b.classList.toggle("active", b.dataset.category === categoryId)
    );

    drawerCatDot.style.background = group.color;
    drawerCatTitle.textContent = group.name;

    drawerSkillsList.innerHTML = group.skills
      .map(
        (s) => `
        <button type="button" class="glass-skill-chip"
          data-skill-name="${s.name}"
          data-skill-level="${s.level}"
          data-skill-cat="${group.name}"
          data-skill-icon="${s.icon}">
          <i class="bi ${s.icon}"></i>
          <span>${s.name}</span>
          <span class="glass-chip-badge">${s.level}</span>
        </button>
      `
      )
      .join("");

    drawerSkillsList.querySelectorAll(".glass-skill-chip").forEach((chip) => {
      const updateOrbit = () => {
        coreIcon.className = `bi ${chip.dataset.skillIcon}`;
        coreCat.textContent = chip.dataset.skillCat;
        coreTitle.textContent = chip.dataset.skillName;
        coreLevel.textContent = chip.dataset.skillLevel;
      };
      chip.addEventListener("mouseenter", updateOrbit);
      chip.addEventListener("click", updateOrbit);
    });

    if (highlightSkill) {
      coreIcon.className = `bi ${highlightSkill.icon}`;
      coreCat.textContent = group.name;
      coreTitle.textContent = highlightSkill.name;
      coreLevel.textContent = highlightSkill.level;
    } else {
      coreIcon.className = `bi ${group.icon}`;
      coreCat.textContent = "KATEGORI AKTIF";
      coreTitle.textContent = group.name;
      coreLevel.textContent = `${group.skills.length} Perangkat`;
    }

    drawerWrapper.classList.add("is-open");
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const catId = btn.dataset.category;
      if (activeCategoryId === catId) {
        closeSkillDrawer();
      } else {
        openSkillDrawer(catId);
      }
    });
  });

  if (closeDrawerBtn) {
    closeDrawerBtn.addEventListener("click", closeSkillDrawer);
  }

  const orbitSkills = skillGroups
    .flatMap((group) =>
      group.skills.slice(0, 3).map((s) => ({
        ...s,
        categoryName: group.name,
        categoryId: group.id
      }))
    )
    .slice(0, 10);

  const radius = 118;
  const center = 145;

  orbitSkills.forEach((skill, idx) => {
    const angle = (idx / orbitSkills.length) * (2 * Math.PI) - Math.PI / 2;
    const x = center + radius * Math.cos(angle) - 20;
    const y = center + radius * Math.sin(angle) - 20;

    const nodeBtn = document.createElement("button");
    nodeBtn.type = "button";
    nodeBtn.className = "orbit-node";
    nodeBtn.style.left = `${x}px`;
    nodeBtn.style.top = `${y}px`;
    nodeBtn.setAttribute("aria-label", `${skill.name} (${skill.categoryName})`);
    nodeBtn.innerHTML = `<i class="bi ${skill.icon}"></i>`;

    nodeBtn.addEventListener("mouseenter", () => {
      document.querySelectorAll(".orbit-node").forEach((n) => n.classList.remove("active"));
      nodeBtn.classList.add("active");
      coreIcon.className = `bi ${skill.icon}`;
      coreCat.textContent = skill.categoryName;
      coreTitle.textContent = skill.name;
      coreLevel.textContent = skill.level;
    });

    nodeBtn.addEventListener("click", () => {
      document.querySelectorAll(".orbit-node").forEach((n) => n.classList.remove("active"));
      nodeBtn.classList.add("active");
      openSkillDrawer(skill.categoryId, skill);
    });

    orbitContainer.appendChild(nodeBtn);
  });
}

/* E. PROJECTS BENTO GALLERY */
function renderProjectsBento() {
  const grid = document.getElementById("projectsBentoGrid");
  if (!grid) return;

  grid.innerHTML = "";

  projects.forEach((proj, index) => {
    const numStr = proj.number || String(index + 1).padStart(2, "0");
    const primaryUrl = (proj.github || proj.figma || proj.canva || "").trim();
    const hasPrimaryLink = Boolean(primaryUrl);
    const hasDemo = Boolean(proj.demo && proj.demo.trim() !== "");

    const linkLabel = proj.github
      ? "View Project"
      : proj.figma
      ? "Open Figma"
      : proj.canva
      ? "Open Canva"
      : "Repository Coming Soon";

    const card = document.createElement("article");
    card.className = `project-bento-card accent-${proj.accent || "lavender"} reveal ${
      hasPrimaryLink ? "is-clickable" : ""
    }`;

    const svgMockup = `
      <svg class="project-mockup-svg" viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="projGrad${index}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#9879BC" stop-opacity="0.32"/>
            <stop offset="50%" stop-color="#A9C7E8" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#A8C9AE" stop-opacity="0.4"/>
          </linearGradient>
        </defs>
        <rect width="400" height="220" fill="url(#projGrad${index})"/>
        <rect x="34" y="34" width="332" height="152" rx="18" fill="#FAF9FC" opacity="0.88"/>
        <circle cx="58" cy="54" r="5" fill="#9879BC"/>
        <circle cx="74" cy="54" r="5" fill="#A8C9AE"/>
        <circle cx="90" cy="54" r="5" fill="#A9C7E8"/>
        <rect x="54" y="76" width="160" height="14" rx="7" fill="#49365F" opacity="0.75"/>
        <rect x="54" y="100" width="260" height="10" rx="5" fill="#49365F" opacity="0.22"/>
        <rect x="54" y="118" width="210" height="10" rx="5" fill="#49365F" opacity="0.22"/>
        <rect x="54" y="144" width="95" height="24" rx="12" fill="#9879BC" opacity="0.45"/>
      </svg>
    `;

    card.innerHTML = `
      <div class="project-thumb-wrap">
        <div class="project-overlay-bar">
          <span class="project-num-badge">${numStr}</span>
          <span class="project-cat-badge">${escapeHtml(proj.category)}</span>
        </div>
        ${
          proj.image
            ? `<img src="${escapeHtml(proj.image)}" alt="${escapeHtml(
                proj.title
              )}" class="project-thumb-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
               <div style="display:none; width:100%; height:100%;">${svgMockup}</div>`
            : svgMockup
        }
      </div>

      <div class="project-body">
        <h3 class="project-title">${escapeHtml(proj.title)}</h3>
        <p class="project-desc">${escapeHtml(proj.description)}</p>

        <div class="project-tech-list">
          ${(proj.tech || [])
            .map((t) => `<span class="tech-chip">${escapeHtml(t)}</span>`)
            .join("")}
        </div>

        <div class="project-actions">
          ${
            hasPrimaryLink
              ? `<a href="${escapeHtml(
                  primaryUrl
                )}" target="_blank" rel="noopener noreferrer" class="btn-project-github">
                  <i class="bi bi-folder2-open"></i>
                  <span>${linkLabel}</span>
                </a>`
              : `<span class="repo-coming-soon"><i class="bi bi-github"></i> Repository Coming Soon</span>`
          }
          ${
            hasDemo
              ? `<a href="${escapeHtml(
                  proj.demo
                )}" target="_blank" rel="noopener noreferrer" class="btn-project-demo">
                  <i class="bi bi-box-arrow-up-right"></i>
                  <span>Live Demo</span>
                </a>`
              : ""
          }
        </div>
      </div>
    `;

    // if (hasPrimaryLink) {
    //   card.addEventListener("click", (e) => {
    //     if (e.target.closest("a, button")) return;
    //     window.open(primaryUrl, "_blank", "noopener,noreferrer");
    //   });
    // }

    grid.appendChild(card);
  });
}

/* F. INTERACTIVE PROJECT FOLDERS (SIMPAN PROJECT, UPLOAD FILE & UPLOAD FOLDER) */
function initProjectFolders() {
  const STORAGE_KEY = "hafirah_atelier_folders_v1";
  const folderEls = document.querySelectorAll(".atelier-folder");
  const modal = document.getElementById("folderModal");
  const modalTitle = document.getElementById("folderModalTitle");
  const closeModalBtn = document.getElementById("closeFolderModalBtn");
  const toggleAddBtn = document.getElementById("toggleAddProjectFormBtn");
  const addBox = document.getElementById("addProjectInFolderBox");
  const cancelAddBtn = document.getElementById("cancelAddProjectBtn");
  const newProjForm = document.getElementById("folderNewProjectForm");

  const titleInput = document.getElementById("newProjTitle");
  const techInput = document.getElementById("newProjTech");
  const linkInput = document.getElementById("newProjLink");
  const descInput = document.getElementById("newProjDesc");

  const fileInput = document.getElementById("folderFileInput");
  const dirInput = document.getElementById("folderDirInput");
  const itemsGrid = document.getElementById("folderItemsGrid");
  const filePreview = document.getElementById("folderFilePreview");
  const backBtn = document.getElementById("folderPreviewBackBtn");

  if (!modal || folderEls.length === 0) return;

  const defaultFoldersData = {
    "dev-projects": [
      {
        id: "init-1",
        kind: "project",
        title: "Fashion Order Management App",
        tech: "Flutter, Dart",
        desc: "Aplikasi pencatatan pesanan fashion, status produksi, dan ringkasan omzet.",
        link: "https://github.com/hafirah/Fashion-order"
      }
    ],
    "data-projects": [
      {
        id: "init-3",
        kind: "project",
        title: "Data Exploration & Analysis",
        tech: "Python, Google Colab, Orange",
        desc: "Eksplorasi data dan visualisasi insight menggunakan Python & Orange Data Mining.",
        link: "https://github.com/hafirah/Data-Exploration-Analysis"
      }
    ],
    "creative-projects": [
      {
        id: "init-4",
        kind: "project",
        title: "Digital Art & Visual Exploration",
        tech: "Ibis Paint X, Canva, CapCut",
        desc: "Kumpulan ilustrasi digital, eksplorasi tipografi, dan konten kreatif.",
        link: "https://canva.link/omdv4wk0gvh4v5c"
      }
    ]
  };

  let foldersState = {};
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    foldersState = saved && typeof saved === "object" ? saved : structuredClone(defaultFoldersData);
  } catch {
    foldersState = structuredClone(defaultFoldersData);
  }

  let activeFolderKey = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(foldersState));
    } catch {
      alert("Penyimpanan browser penuh. Hapus beberapa file berukuran besar terlebih dahulu.");
    }
    updateFolderCounts();
  }

  function updateFolderCounts() {
    Object.keys(defaultFoldersData).forEach((key) => {
      const badge = document.querySelector(`[data-count-for="${key}"]`);
      const count = (foldersState[key] || []).length;
      if (badge) badge.textContent = `${count} item`;
    });
  }

  function renderFolderContents() {
    if (!activeFolderKey) return;
    const list = foldersState[activeFolderKey] || [];
    filePreview.hidden = true;
    backBtn.hidden = true;
    itemsGrid.hidden = false;

    if (list.length === 0) {
      itemsGrid.innerHTML = `
        <div class="col-12 text-center py-4 text-muted">
          <i class="bi bi-folder2-open fs-1 d-block mb-2"></i>
          Folder ini masih kosong. Klik <strong>+ Project Baru</strong>, <strong>Upload File</strong>, atau <strong>Upload Folder</strong> untuk menambahkan isi.
        </div>
      `;
      return;
    }

    itemsGrid.innerHTML = list
      .map((item) => {
        if (item.kind === "file" || item.kind === "folder-file") {
          const isImage = item.mime && item.mime.startsWith("image/") && item.dataUrl;
          const isPdf = item.mime === "application/pdf" && item.dataUrl;
          return `
            <div class="folder-item-card">
              <div class="folder-item-thumb" data-preview-id="${item.id}">
                ${
                  isImage
                    ? `<img src="${item.dataUrl}" alt="${escapeHtml(item.title)}">`
                    : `<div class="text-center"><i class="bi ${
                        isPdf
                          ? "bi-file-earmark-pdf text-danger"
                          : item.kind === "folder-file"
                          ? "bi-folder2-open text-primary"
                          : "bi-file-earmark-text"
                      } fs-1"></i><div class="small fw-bold mt-1">${escapeHtml(
                        item.folderName || "Berkas"
                      )}</div></div>`
                }
              </div>
              <div>
                <h5 class="folder-item-title text-truncate">${escapeHtml(item.title)}</h5>
                <p class="folder-item-desc">${escapeHtml(item.desc || "Berkas lampiran")}</p>
              </div>
              <div class="folder-item-footer">
                ${
                  item.dataUrl
                    ? `<button type="button" class="btn btn-sm btn-outline-secondary rounded-pill" data-preview-id="${item.id}">Buka</button>`
                    : `<span class="small text-muted">Tersimpan</span>`
                }
                <button type="button" class="btn-delete-item" data-delete-id="${item.id}"><i class="bi bi-trash"></i> Hapus</button>
              </div>
            </div>
          `;
        }

        return `
          <div class="folder-item-card">
            <div>
              <span class="badge rounded-pill mb-2" style="background:var(--lavender-soft); color:var(--deep-purple);">${escapeHtml(
                item.tech || "Project"
              )}</span>
              <h5 class="folder-item-title">${escapeHtml(item.title)}</h5>
              <p class="folder-item-desc mt-1">${escapeHtml(item.desc)}</p>
            </div>
            <div class="folder-item-footer">
              ${
                item.link
                  ? `<a href="${escapeHtml(
                      item.link
                    )}" target="_blank" rel="noopener noreferrer" class="small fw-bold text-decoration-none"><i class="bi bi-box-arrow-up-right"></i> Buka Link</a>`
                  : `<span class="small text-muted">Local Entry</span>`
              }
              <button type="button" class="btn-delete-item" data-delete-id="${item.id}"><i class="bi bi-trash"></i> Hapus</button>
            </div>
          </div>
        `;
      })
      .join("");

    itemsGrid.querySelectorAll("[data-delete-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.deleteId;
        foldersState[activeFolderKey] = (foldersState[activeFolderKey] || []).filter(
          (x) => x.id !== id
        );
        saveState();
        renderFolderContents();
      });
    });

    itemsGrid.querySelectorAll("[data-preview-id]").forEach((el) => {
      el.addEventListener("click", () => {
        const item = (foldersState[activeFolderKey] || []).find(
          (x) => x.id === el.dataset.previewId
        );
        if (!item || !item.dataUrl) return;
        itemsGrid.hidden = true;
        filePreview.hidden = false;
        backBtn.hidden = false;
        filePreview.innerHTML =
          item.mime === "application/pdf"
            ? `<iframe src="${item.dataUrl}" title="${escapeHtml(
                item.title
              )}" style="width:100%; height:440px; border:none; border-radius:14px;"></iframe>`
            : `<img src="${item.dataUrl}" alt="${escapeHtml(
                item.title
              )}" style="max-width:100%; max-height:440px; display:block; margin:0 auto; border-radius:14px;">`;
      });
    });
  }

  folderEls.forEach((folder) => {
    const openFolder = () => {
      activeFolderKey = folder.dataset.folderKey;
      modalTitle.textContent = folder.dataset.folderTitle;
      addBox.hidden = true;
      renderFolderContents();
      if (typeof modal.showModal === "function") modal.showModal();
      else modal.setAttribute("open", "");
    };
    folder.addEventListener("click", openFolder);
    folder.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openFolder();
      }
    });
  });

  closeModalBtn.addEventListener("click", () => {
    if (typeof modal.close === "function") modal.close();
    else modal.removeAttribute("open");
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal && typeof modal.close === "function") modal.close();
  });

  backBtn.addEventListener("click", renderFolderContents);

  toggleAddBtn.addEventListener("click", () => {
    addBox.hidden = !addBox.hidden;
    if (!addBox.hidden && titleInput) titleInput.focus();
  });

  cancelAddBtn.addEventListener("click", () => {
    addBox.hidden = true;
    newProjForm.reset();
  });

  // Simpan Project Baru ke Folder
  newProjForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!activeFolderKey) return;

    const title = (titleInput?.value || "").trim();
    const tech = (techInput?.value || "").trim();
    const link = (linkInput?.value || "").trim();
    const desc = (descInput?.value || "").trim();

    if (!title || !desc) return;

    foldersState[activeFolderKey] = foldersState[activeFolderKey] || [];
    foldersState[activeFolderKey].unshift({
      id: `proj-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      kind: "project",
      title,
      tech: tech || "Project",
      link,
      desc
    });

    saveState();
    newProjForm.reset();
    addBox.hidden = true;
    renderFolderContents();
  });

  function readFileSafe(file, maxBytes = 1_500_000) {
    return new Promise((resolve) => {
      if (file.size > maxBytes) {
        resolve("");
        return;
      }
      const reader = new FileReader();
      reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : "");
      reader.onerror = () => resolve("");
      reader.readAsDataURL(file);
    });
  }

  // Upload File
  if (fileInput) {
    fileInput.addEventListener("change", async (e) => {
      const files = Array.from(e.target.files || []);
      if (!files.length || !activeFolderKey) return;

      foldersState[activeFolderKey] = foldersState[activeFolderKey] || [];
      for (const file of files) {
        const dataUrl = await readFileSafe(file, 1_500_000);
        foldersState[activeFolderKey].unshift({
          id: `file-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          kind: "file",
          title: file.name,
          mime: file.type,
          dataUrl,
          desc: `File (${Math.max(1, Math.round(file.size / 1024))} KB)`
        });
      }

      saveState();
      renderFolderContents();
      fileInput.value = "";
    });
  }

  // Upload Folder
  if (dirInput) {
    dirInput.addEventListener("change", async (e) => {
      const files = Array.from(e.target.files || []);
      if (!files.length || !activeFolderKey) return;

      const firstPath = files[0].webkitRelativePath || files[0].name;
      const rootFolderName = firstPath.split("/")[0] || "Folder";

      foldersState[activeFolderKey] = foldersState[activeFolderKey] || [];
      for (const file of files.slice(0, 25)) {
        const relPath = file.webkitRelativePath || file.name;
        const dataUrl = file.type.startsWith("image/") ? await readFileSafe(file, 900_000) : "";
        foldersState[activeFolderKey].unshift({
          id: `dir-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          kind: "folder-file",
          title: file.name,
          folderName: rootFolderName,
          mime: file.type,
          dataUrl,
          desc: `Dari folder ${rootFolderName} • ${relPath}`
        });
      }

      saveState();
      renderFolderContents();
      dirInput.value = "";
    });
  }

  updateFolderCounts();
}

/* G. GUESTBOOK — PUBLIC VISITOR WALL (FIREBASE FIRESTORE + FALLBACK LOCAL) */
function initGuestbook() {
  const GUESTBOOK_KEY = "hafirah_guestbook_notes_v1";
  const form = document.getElementById("guestbookForm");
  const nameInput = document.getElementById("visitorName");
  const commentInput = document.getElementById("visitorComment");
  const nameError = document.getElementById("nameError");
  const commentError = document.getElementById("commentError");
  const wall = document.getElementById("guestbookWall");
  const countEl = document.getElementById("guestbookCount");
  const swatches = document.querySelectorAll("#noteColorPicker .color-swatch");

  if (!form || !wall) return;

  let selectedColor = "lavender";

  swatches.forEach((swatch) => {
    swatch.addEventListener("click", () => {
      swatches.forEach((s) => s.classList.remove("active"));
      swatch.classList.add("active");
      selectedColor = swatch.dataset.color;
    });
  });

  function loadLocalNotes() {
    try {
      const data = JSON.parse(localStorage.getItem(GUESTBOOK_KEY) || "[]");
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  }

  function saveLocalNotes(notes) {
    localStorage.setItem(GUESTBOOK_KEY, JSON.stringify(notes));
  }

  function formatDate(val) {
    if (val && typeof val.toDate === "function") {
      return val.toDate().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    }
    return val || "Baru saja";
  }

  function renderNotes(notes, animateFirst = false) {
    if (countEl) countEl.textContent = `${notes.length} catatan`;

    if (notes.length === 0) {
      wall.innerHTML = `
        <div class="sticky-note-card note-theme-lavender">
          <p class="note-message">Belum ada catatan di dinding tamu. Jadilah yang pertama meninggalkan pesan untuk Hafirah!</p>
          <div class="note-footer">
            <span class="note-author">Lavender Atelier</span>
            <span>Sekarang</span>
          </div>
        </div>
      `;
      return;
    }

    wall.innerHTML = notes
      .map(
        (note, idx) => `
        <article class="sticky-note-card note-theme-${escapeHtml(
          note.color || "lavender"
        )} ${animateFirst && idx === 0 ? "note-new-anim" : ""}">
          <p class="note-message">${escapeHtml(note.message)}</p>
          <div class="note-footer">
            <span class="note-author">${escapeHtml(note.name)}</span>
            <time>${escapeHtml(formatDate(note.date || note.createdAt))}</time>
          </div>
        </article>
      `
      )
      .join("");
  }

  try {
    const q = query(guestbookCol, orderBy("createdAt", "desc"));
    onSnapshot(
      q,
      (snap) => {
        const docs = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        if (docs.length > 0) {
          renderNotes(docs);
        } else {
          renderNotes(loadLocalNotes());
        }
      },
      () => {
        renderNotes(loadLocalNotes());
      }
    );
  } catch {
    renderNotes(loadLocalNotes());
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    nameError.textContent = "";
    commentError.textContent = "";

    const nameVal = nameInput.value.trim();
    const commentVal = commentInput.value.trim();
    let valid = true;

    if (!nameVal) {
      nameError.textContent = "Nama pengunjung tidak boleh kosong.";
      valid = false;
    }
    if (!commentVal) {
      commentError.textContent = "Komentar tidak boleh kosong.";
      valid = false;
    }
    if (!valid) return;

    const nowText = new Date().toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });

    const payload = {
      name: nameVal,
      message: commentVal,
      color: selectedColor,
      date: nowText,
      createdAt: serverTimestamp()
    };

    try {
      await addDoc(guestbookCol, payload);
    } catch {
      const current = loadLocalNotes();
      current.unshift({ ...payload, date: nowText });
      saveLocalNotes(current);
      renderNotes(current, true);
    }

    form.reset();
  });
}

/* H. SCROLL REVEAL & BACK TO TOP */
function initRevealAndBackToTop() {
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  const backBtn = document.getElementById("backToTopBtn");
  if (!backBtn) return;

  window.addEventListener(
    "scroll",
    () => {
      backBtn.classList.toggle("visible", window.scrollY > 420);
    },
    { passive: true }
  );

  backBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
