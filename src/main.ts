import "./style.css";
import {
  CERTIFICATIONS,
  CHAPTERS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type ProjectCategory,
  type ProjectItem,
} from "./data/portfolio";
import { PortfolioScene, type StudioTheme } from "./scene/PortfolioScene";

const ICONS = {
  sun: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  moon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  arrowRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>`,
  arrowLeft: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m7 7-7-7 7-7"/></svg>`,
  external: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg>`,
  github: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`,
  linkedin: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`,
  file: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8m8 4H8m8 4H8"/></svg>`,
  copy: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
  close: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
  search: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  printer: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg>`,
  mapPin: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
};

const CATEGORIES: Array<{ label: string; value: "All" | ProjectCategory; count: number }> = [
  { label: "All", value: "All", count: PROJECTS.length },
  {
    label: "AI & Agents",
    value: "AI & Agents",
    count: PROJECTS.filter((p) => p.category === "AI & Agents").length,
  },
  {
    label: "EdTech & Campus",
    value: "EdTech & Campus",
    count: PROJECTS.filter((p) => p.category === "EdTech & Campus").length,
  },
  {
    label: "Full-Stack Systems",
    value: "Full-Stack Systems",
    count: PROJECTS.filter((p) => p.category === "Full-Stack Systems").length,
  },
];

const app = document.querySelector<HTMLDivElement>("#app")!;

app.innerHTML = `
  <div id="loader-curtain" class="loader-curtain" aria-live="polite">
    <div class="loader-wordmark">Karthik <em>C M</em></div>
    <div class="loader-bar-track"><div class="loader-bar-fill"></div></div>
    <div class="loader-meta">Initializing 3D Studio</div>
  </div>

  <div id="scene-root" aria-hidden="true"></div>
  <div class="scene-vignette" aria-hidden="true"></div>
  <div id="cursor-tooltip" class="cursor-tooltip" aria-hidden="true"></div>

  <header class="site-header">
    <a href="#home" class="brand-mark" id="brand-home">
      <span>${PROFILE.shortName}</span>
      <span class="brand-dot"></span>
    </a>

    <nav class="nav-links" aria-label="Primary Navigation">
      ${CHAPTERS.map(
        (c, i) => `<a href="#${c.id}" data-nav="${c.id}" class="${i === 0 ? "active" : ""}">${c.label}</a>`,
      ).join("")}
    </nav>

    <div class="header-actions">
      <button id="theme-toggle" class="icon-btn" type="button" aria-label="Toggle studio lighting theme" title="Switch Nocturne / Gallery Lighting">
        ${ICONS.sun}
      </button>
      <button id="open-resume-nav" class="ghost-btn" type="button">
        ${ICONS.file}
        <span>Resume</span>
      </button>
      <a href="#contact" class="solid-btn">Connect</a>
    </div>
  </header>

  <div id="progress-line" class="progress-line" aria-hidden="true"></div>

  <aside class="chapter-rail" aria-label="Chapter progress">
    ${CHAPTERS.map(
      (c, i) => `
      <a href="#${c.id}" class="rail-item ${i === 0 ? "active" : ""}" data-rail="${c.id}">
        <span class="rail-label">${c.index} ${c.label}</span>
        <span class="rail-dot"></span>
      </a>`,
    ).join("")}
  </aside>

  <main class="scroll-content">
    <!-- CHAPTER 01: ATRIUM (HERO) -->
    <section id="home" class="chapter hero-chapter">
      <div class="hero-layout">
        <div class="hero-copy">
          <div class="eyebrow">01 · Bengaluru, India · B.Tech CSE (9.0 CGPA)</div>
          <h1 class="display-title">Karthik<br /><em>C M</em></h1>
          <p class="hero-role">${PROFILE.headlineRole}</p>
          <p class="hero-summary">${PROFILE.summary}</p>
          <div class="hero-cta">
            <a href="#projects" class="solid-btn lg-btn" id="hero-explore-btn">
              <span>Enter 3D Pavilion</span>
              ${ICONS.arrowRight}
            </a>
            <a href="${PROFILE.github}" target="_blank" rel="noopener noreferrer" class="ghost-btn lg-btn">
              ${ICONS.github}
              <span>GitHub</span>
              ${ICONS.external}
            </a>
            <button id="hero-cv-btn" type="button" class="ghost-btn lg-btn">
              ${ICONS.file}
              <span>View CV</span>
            </button>
          </div>
          <div class="hero-meta-row">
            <a href="${PROFILE.github}" target="_blank" rel="noopener noreferrer">${ICONS.github} @${PROFILE.githubHandle}</a>
            <a href="${PROFILE.linkedin}" target="_blank" rel="noopener noreferrer">${ICONS.linkedin} LinkedIn</a>
            <span>${ICONS.mapPin} ${PROFILE.shortLocation}</span>
          </div>
        </div>

        <div class="hero-spacer">
          <div class="hero-portrait-card interactive" id="hero-portrait-card">
            <div class="hero-portrait-frame">
              <img src="${PROFILE.portrait}" alt="${PROFILE.name} — ${PROFILE.headlineRole}" />
            </div>
            <div class="portrait-caption">
              <div>
                <strong>Sapthagiri NPS University</strong>
                <span>B.Tech CSE · 9.0 CGPA</span>
              </div>
              <span class="portrait-status">Bengaluru</span>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" class="scroll-cue">
        <span class="scroll-cue-line"></span>
        <span>Scroll to descend through the studio</span>
      </a>
    </section>

    <!-- CHAPTER 02: FOUNDATIONS (ABOUT & SKILLS) -->
    <section id="about" class="chapter">
      <div class="reveal">
        <div class="eyebrow">02 · Profile &amp; Skills</div>
        <h2 class="section-heading">Foundations &amp; <em>Craft</em></h2>
        <p class="lead" style="margin-top: 0.7rem;">
          Academic foundation, full-stack engineering capabilities, and core technical tools behind ${PROJECTS.length} shipped platforms.
        </p>
      </div>

      <div class="foundations-grid">
        <div class="glass-panel span-7 reveal">
          <div class="panel-label">Professional Summary</div>
          <p class="bio-copy">${PROFILE.aboutBio[0]}</p>
          <p class="bio-copy">${PROFILE.aboutBio[1]}</p>
          <div class="direct-meta">
            <span>Email: <button type="button" data-copy="${PROFILE.email}" data-label="Email">${PROFILE.email}</button></span>
            <span>Tel: <button type="button" data-copy="${PROFILE.phoneRaw}" data-label="Phone">${PROFILE.phone}</button></span>
            <span>${PROFILE.location}</span>
          </div>
        </div>

        <div class="glass-panel span-5 reveal">
          <div class="panel-label">Education</div>
          <h3 class="panel-title">${EDUCATION[0].institution}</h3>
          <p class="edu-meta">${EDUCATION[0].degree}</p>
          <p class="edu-meta">${EDUCATION[0].period} · ${EDUCATION[0].location}</p>
          <span class="edu-score">${EDUCATION[0].score}</span>
          <ul class="edu-list">
            ${EDUCATION[0].highlights.map((h) => `<li>${h}</li>`).join("")}
          </ul>
        </div>
      </div>

      <div class="skills-quad">
        ${SKILL_GROUPS.map(
          (group) => `
          <div class="glass-panel skill-pillar-card reveal">
            <span class="skill-code">${group.code}</span>
            <h3>${group.title}</h3>
            <p class="skill-sub">${group.subtitle}</p>
            <div class="chip-list">
              ${group.items.map((item) => `<span class="chip">${item}</span>`).join("")}
            </div>
          </div>`,
        ).join("")}
      </div>
    </section>

    <!-- CHAPTER 03: PAVILION (3D PROJECTS GALLERY) -->
    <section id="projects" class="chapter pavilion-chapter">
      <div class="pavilion-header reveal">
        <div>
          <div class="eyebrow">03 · GitHub &amp; Vercel Deployments</div>
          <h2 class="section-heading">Works <em>Pavilion</em></h2>
          <p class="lead" style="margin-top: 0.6rem;">
            Drag the 3D gallery ring to rotate through all ${PROJECTS.length} platforms, or click any monolithic plate to open its dossier.
          </p>
        </div>
        <a href="${PROFILE.github}" target="_blank" rel="noopener noreferrer" class="ghost-btn">
          ${ICONS.github}
          <span>View GitHub Profile</span>
          ${ICONS.external}
        </a>
      </div>

      <div class="pavilion-controls reveal">
        <div class="filter-strip" id="filter-strip" role="tablist" aria-label="Filter projects by category">
          ${CATEGORIES.map(
            (cat, idx) => `
            <button
              type="button"
              role="tab"
              aria-selected="${idx === 0}"
              class="filter-btn ${idx === 0 ? "active" : ""}"
              data-filter="${cat.value}"
            >${cat.label}<span>${cat.count}</span></button>`,
          ).join("")}
        </div>

        <div class="view-switch" role="group" aria-label="Switch project display mode">
          <button type="button" class="view-btn active" data-view="3d" id="btn-view-3d">3D Gallery</button>
          <button type="button" class="view-btn" data-view="grid" id="btn-view-grid">Index List</button>
        </div>
      </div>

      <!-- 3D Interactive Carousel Stage -->
      <div id="pavilion-stage-wrap" class="pavilion-stage-wrap">
        <div id="pavilion-stage" class="pavilion-stage interactive" aria-label="Interactive 3D project gallery carousel — drag horizontally to rotate, click any plate to inspect">
          <span class="stage-hint">Drag to rotate · Click plate to inspect</span>
        </div>

        <div class="active-dock" id="active-dock">
          <div class="active-meta">
            <div class="active-counter" id="active-counter">01 / 14 · AI &amp; AGENTS</div>
            <h3 class="active-title" id="active-title">${PROJECTS[0].title}</h3>
            <p class="active-tagline" id="active-tagline">${PROJECTS[0].tagline}</p>
          </div>
          <div class="active-actions">
            <button type="button" id="carousel-prev" class="icon-btn" aria-label="Previous project">${ICONS.arrowLeft}</button>
            <button type="button" id="carousel-next" class="icon-btn" aria-label="Next project">${ICONS.arrowRight}</button>
            <div id="active-quick-links" class="active-quick-links"></div>
            <button type="button" id="open-active-dossier" class="solid-btn">
              <span>Inspect Dossier</span>
              ${ICONS.arrowRight}
            </button>
          </div>
        </div>
      </div>

      <!-- Searchable Archive Index View -->
      <div id="archive-panel" class="archive-panel">
        <div class="search-row">
          ${ICONS.search}
          <input id="project-search" type="search" placeholder="Filter by stack, title, or keyword (e.g. FastAPI, Gemini, Kotlin)..." aria-label="Search projects" />
        </div>
        <div id="archive-grid" class="archive-grid"></div>
      </div>
    </section>

    <!-- CHAPTER 04: CREDENTIALS -->
    <section id="certifications" class="chapter">
      <div class="certs-header reveal">
        <div>
          <div class="eyebrow">04 · Verified Credentials</div>
          <h2 class="section-heading">Certifications &amp; <em>CV</em></h2>
          <p class="lead" style="margin-top: 0.65rem;">
            Verified training in Python programming, spreadsheet modeling, and AI-assisted workflows.
          </p>
        </div>
        <button id="open-resume-certs" type="button" class="solid-btn lg-btn">
          ${ICONS.file}
          <span>Open Printable Resume</span>
        </button>
      </div>

      <div class="certs-grid">
        ${CERTIFICATIONS.map(
          (cert) => `
          <article class="glass-panel cert-card reveal">
            <span class="skill-code">${cert.code}</span>
            <h3>${cert.title}</h3>
            <div class="cert-subtitle">${cert.subtitle}</div>
            <p class="cert-desc">${cert.description}</p>
            <div class="chip-list">
              ${cert.tags.map((tag) => `<span class="chip">${tag}</span>`).join("")}
            </div>
          </article>`,
        ).join("")}
      </div>
    </section>

    <!-- CHAPTER 05: CONNECT -->
    <section id="contact" class="chapter connect-chapter">
      <div class="reveal">
        <div class="eyebrow">05 · Connect</div>
        <h2 class="section-heading">Let’s build something <em>remarkable.</em></h2>
        <p class="lead" style="margin-top: 0.7rem;">
          Open to entry-level software engineering roles, AI systems development, and technical collaborations.
        </p>
      </div>

      <div class="connect-grid">
        <div class="glass-panel connect-card reveal">
          <div>
            <div class="panel-label">Email</div>
            <h3>Direct Mail</h3>
            <div class="connect-value">${PROFILE.email}</div>
          </div>
          <div class="connect-btns">
            <a href="mailto:${PROFILE.email}" class="solid-btn">Send Email</a>
            <button type="button" class="ghost-btn" data-copy="${PROFILE.email}" data-label="Email">${ICONS.copy} Copy</button>
          </div>
        </div>

        <div class="glass-panel connect-card reveal">
          <div>
            <div class="panel-label">Telephone</div>
            <h3>Voice / Call</h3>
            <div class="connect-value">${PROFILE.phone}</div>
          </div>
          <div class="connect-btns">
            <a href="tel:${PROFILE.phoneRaw}" class="solid-btn">Call Now</a>
            <button type="button" class="ghost-btn" data-copy="${PROFILE.phoneRaw}" data-label="Phone">${ICONS.copy} Copy</button>
          </div>
        </div>

        <div class="glass-panel connect-card reveal">
          <div>
            <div class="panel-label">LinkedIn</div>
            <h3>Professional Profile</h3>
            <div class="connect-value">${PROFILE.linkedinHandle}</div>
          </div>
          <div class="connect-btns">
            <a href="${PROFILE.linkedin}" target="_blank" rel="noopener noreferrer" class="ghost-btn">View Profile ${ICONS.external}</a>
          </div>
        </div>

        <div class="glass-panel connect-card reveal">
          <div>
            <div class="panel-label">GitHub</div>
            <h3>Open Source Code</h3>
            <div class="connect-value">github.com/${PROFILE.githubHandle}</div>
          </div>
          <div class="connect-btns">
            <a href="${PROFILE.github}" target="_blank" rel="noopener noreferrer" class="ghost-btn">Explore Code ${ICONS.external}</a>
          </div>
        </div>
      </div>

      <footer class="site-footer">
        <p>&copy; 2026 ${PROFILE.name}. B.Tech Computer Science &amp; Engineering &bull; ${PROFILE.shortLocation}.</p>
        <a href="#home" class="ghost-btn">Back to Top ↑</a>
      </footer>
    </section>
  </main>

  <!-- Project Dossier Drawer -->
  <div id="drawer-backdrop" class="drawer-backdrop"></div>
  <aside id="dossier-drawer" class="dossier-drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
    <div class="drawer-top">
      <span id="drawer-meta" class="eyebrow" style="margin-bottom:0;">WORK 01 · AI &amp; AGENTS</span>
      <button id="drawer-close" type="button" class="icon-btn" aria-label="Close project dossier">${ICONS.close}</button>
    </div>
    <div id="drawer-media-wrap"></div>
    <h2 id="drawer-title" class="drawer-title"></h2>
    <p id="drawer-tagline" class="drawer-tagline"></p>
    <p id="drawer-desc" class="drawer-desc"></p>
    <div>
      <div class="panel-label">Technology Stack</div>
      <div id="drawer-stack" class="chip-list"></div>
    </div>
    <div id="drawer-actions" class="drawer-actions"></div>
  </aside>

  <!-- Printable ATS Resume Modal -->
  <div id="resume-modal" class="resume-modal" role="dialog" aria-modal="true" aria-label="Printable Resume">
    <div class="resume-toolbar">
      <button id="resume-close" type="button" class="ghost-btn">${ICONS.arrowLeft} Back to 3D Portfolio</button>
      <button id="resume-print" type="button" class="solid-btn">${ICONS.printer} Print / Save as PDF</button>
    </div>
    <article id="resume-sheet" class="resume-sheet">
      <header>
        <h2>KARTHIK C M</h2>
        <div class="r-role">B.Tech Computer Science &amp; Engineering &bull; Software &amp; AI Developer</div>
        <div class="r-contact">
          <span>${PROFILE.location}</span>
          <span>${PROFILE.phone}</span>
          <span>${PROFILE.email}</span>
          <span>linkedin.com/in/${PROFILE.linkedinHandle}</span>
          <span>github.com/${PROFILE.githubHandle}</span>
        </div>
      </header>
      <section>
        <h3>Professional Summary</h3>
        <p>${PROFILE.resumeSummary}</p>
      </section>
      <section>
        <h3>Education</h3>
        <p><strong>${EDUCATION[0].institution}</strong> | ${EDUCATION[0].location} — <strong>${EDUCATION[0].score}</strong></p>
        <p><em>${EDUCATION[0].degree}</em> (${EDUCATION[0].period})</p>
      </section>
      <section>
        <h3>Technical Skills</h3>
        <ul>
          ${SKILL_GROUPS.map((g) => `<li><strong>${g.title}:</strong> ${g.items.join(", ")}</li>`).join("")}
        </ul>
      </section>
      <section>
        <h3>Selected Projects</h3>
        ${PROJECTS.slice(0, 6)
          .map(
            (p) => `
          <div class="r-project">
            <div class="r-project-head">
              <strong>${p.title} — ${p.tagline}</strong>
              <a href="${p.liveUrl ?? p.repoUrl ?? "#"}" target="_blank" rel="noopener noreferrer">${p.domainLabel}</a>
            </div>
            <div class="r-stack">Stack: ${p.stack.join(" · ")}</div>
            <p>${p.description}</p>
          </div>`,
          )
          .join("")}
      </section>
      <section>
        <h3>Certifications</h3>
        <ul>
          ${CERTIFICATIONS.map((c) => `<li><strong>${c.title}</strong> — ${c.description}</li>`).join("")}
        </ul>
      </section>
    </article>
  </div>

  <div id="toast" class="toast" role="status" aria-live="polite"></div>
`;

// State
let currentTheme: StudioTheme = "nocturne";
let currentFilter: "All" | ProjectCategory = "All";
let currentQuery = "";
let activeProject: ProjectItem = PROJECTS[0];

// DOM references
const loader = document.getElementById("loader-curtain")!;
const sceneRoot = document.getElementById("scene-root")!;
const tooltip = document.getElementById("cursor-tooltip")!;
const progressLine = document.getElementById("progress-line")!;
const themeToggle = document.getElementById("theme-toggle")!;
const pavilionStage = document.getElementById("pavilion-stage")!;
const pavilionStageWrap = document.getElementById("pavilion-stage-wrap")!;
const archivePanel = document.getElementById("archive-panel")!;
const archiveGrid = document.getElementById("archive-grid")!;
const searchInput = document.getElementById("project-search") as HTMLInputElement;
const activeCounter = document.getElementById("active-counter")!;
const activeTitle = document.getElementById("active-title")!;
const activeTagline = document.getElementById("active-tagline")!;
const activeQuickLinks = document.getElementById("active-quick-links")!;
const heroPortraitCard = document.getElementById("hero-portrait-card")!;
const drawerBackdrop = document.getElementById("drawer-backdrop")!;
const drawer = document.getElementById("dossier-drawer")!;
const resumeModal = document.getElementById("resume-modal")!;
const toastEl = document.getElementById("toast")!;

function renderActiveQuickLinks(project: ProjectItem) {
  const links: string[] = [];
  if (project.liveUrl) {
    links.push(
      `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="ghost-btn" title="Open live deployment">Live ${ICONS.external}</a>`,
    );
  }
  if (project.repoUrl) {
    links.push(
      `<a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="ghost-btn" title="View source on GitHub">${ICONS.github} Code</a>`,
    );
  }
  activeQuickLinks.innerHTML = links.join("");
}
renderActiveQuickLinks(activeProject);

heroPortraitCard.addEventListener("pointermove", (e) => {
  const rect = heroPortraitCard.getBoundingClientRect();
  const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -7;
  const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 7;
  heroPortraitCard.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
});
heroPortraitCard.addEventListener("pointerleave", () => {
  heroPortraitCard.style.transform = "";
});

let toastTimer = 0;
let pointerInsideStage = false;
pavilionStage.addEventListener("pointerenter", () => {
  pointerInsideStage = true;
});
pavilionStage.addEventListener("pointerleave", () => {
  pointerInsideStage = false;
  tooltip.classList.remove("visible");
});

function showToast(msg: string) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove("show"), 2200);
}

// Mount Three.js 3D Studio Scene
const scene = new PortfolioScene(sceneRoot, {
  onSelectProject: (project) => openDossier(project),
  onHoverProject: (project, x, y) => {
    if (project && pointerInsideStage) {
      tooltip.textContent = `Inspect · ${project.title}`;
      tooltip.style.transform = `translate3d(${x + 16}px, ${y - 14}px, 0)`;
      tooltip.classList.add("visible");
      pavilionStage.style.cursor = "pointer";
    } else {
      tooltip.classList.remove("visible");
      pavilionStage.style.cursor = "grab";
    }
  },
  onActiveIndexChange: (project, idx, total) => {
    activeProject = project;
    const pad = (n: number) => String(n).padStart(2, "0");
    activeCounter.textContent = `${pad(idx)} / ${pad(total)} · ${project.category.toUpperCase()} · ${project.status.toUpperCase()}`;
    activeTitle.textContent = project.title;
    activeTagline.textContent = project.tagline;
    renderActiveQuickLinks(project);
  },
  onReady: () => {
    loader.classList.add("is-ready");
  },
});

// Safety fallback so loading curtain never stalls if an image is slow
window.setTimeout(() => loader.classList.add("is-ready"), 2600);

// Render Archive Index Cards
function renderArchive() {
  const q = currentQuery.trim().toLowerCase();
  const filtered = PROJECTS.filter((p) => {
    const matchCat = currentFilter === "All" || p.category === currentFilter;
    const matchQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.stack.some((s) => s.toLowerCase().includes(q));
    return matchCat && matchQuery;
  });

  if (filtered.length === 0) {
    archiveGrid.innerHTML = `<div class="glass-panel" style="grid-column:1/-1;text-align:center;color:var(--ink-muted);">No matching projects found for "${currentQuery}".</div>`;
    return;
  }

  archiveGrid.innerHTML = filtered
    .map(
      (p) => `
      <button type="button" class="archive-card" data-project-id="${p.id}">
        ${p.image ? `<img src="${p.image}" alt="${p.title}" class="archive-card-thumb" loading="lazy" />` : ""}
        <div class="archive-top">
          <span>${p.index} · ${p.category}</span>
          <span class="archive-status">${p.status}</span>
        </div>
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <div class="chip-list">
          ${p.stack.slice(0, 4).map((s) => `<span class="chip">${s}</span>`).join("")}
        </div>
      </button>`,
    )
    .join("");

  archiveGrid.querySelectorAll<HTMLButtonElement>("[data-project-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const found = PROJECTS.find((p) => p.id === btn.dataset.projectId);
      if (found) {
        scene.focusProjectById(found.id);
        openDossier(found);
      }
    });
  });
}
renderArchive();

// Dossier Drawer
function openDossier(project: ProjectItem) {
  document.getElementById("drawer-meta")!.textContent = `WORK ${project.index} · ${project.category.toUpperCase()} · ${project.status.toUpperCase()}`;
  document.getElementById("drawer-title")!.textContent = project.title;
  document.getElementById("drawer-tagline")!.textContent = project.tagline;
  document.getElementById("drawer-desc")!.textContent = project.description;

  const mediaWrap = document.getElementById("drawer-media-wrap")!;
  if (project.image) {
    mediaWrap.innerHTML = `<img src="${project.image}" alt="${project.title} preview" class="drawer-media" />`;
  } else {
    mediaWrap.innerHTML = `<div class="drawer-monogram"><span>${project.domainLabel}</span><strong>${project.title}</strong></div>`;
  }

  document.getElementById("drawer-stack")!.innerHTML = project.stack
    .map((s) => `<span class="chip">${s}</span>`)
    .join("");

  const actions = document.getElementById("drawer-actions")!;
  const btns: string[] = [];
  if (project.liveUrl) {
    btns.push(
      `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="solid-btn lg-btn">Launch Live ${ICONS.external}</a>`,
    );
  }
  if (project.repoUrl) {
    btns.push(
      `<a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="ghost-btn lg-btn">${ICONS.github} View Source ${ICONS.external}</a>`,
    );
  }
  actions.innerHTML = btns.join("");

  drawerBackdrop.classList.add("open");
  drawer.classList.add("open");
}

function closeDossier() {
  drawerBackdrop.classList.remove("open");
  drawer.classList.remove("open");
}

document.getElementById("drawer-close")!.addEventListener("click", closeDossier);
drawerBackdrop.addEventListener("click", closeDossier);
document.getElementById("open-active-dossier")!.addEventListener("click", () => openDossier(activeProject));

// Resume Modal
const openResume = () => resumeModal.classList.add("open");
const closeResume = () => resumeModal.classList.remove("open");
document.getElementById("open-resume-nav")!.addEventListener("click", openResume);
document.getElementById("hero-cv-btn")!.addEventListener("click", openResume);
document.getElementById("open-resume-certs")!.addEventListener("click", openResume);
document.getElementById("resume-close")!.addEventListener("click", closeResume);
document.getElementById("resume-print")!.addEventListener("click", () => window.print());

// Keyboard Shortcuts
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeDossier();
    closeResume();
  } else if (e.key === "ArrowRight" && document.activeElement !== searchInput) {
    scene.stepCarousel(1);
  } else if (e.key === "ArrowLeft" && document.activeElement !== searchInput) {
    scene.stepCarousel(-1);
  }
});

// Theme Toggle (Nocturne <-> Gallery)
themeToggle.addEventListener("click", () => {
  currentTheme = currentTheme === "nocturne" ? "gallery" : "nocturne";
  document.documentElement.setAttribute("data-theme", currentTheme);
  themeToggle.innerHTML = currentTheme === "nocturne" ? ICONS.sun : ICONS.moon;
  scene.applyTheme(currentTheme);
  showToast(currentTheme === "nocturne" ? "Nocturne Studio lighting" : "Gallery Daylight lighting");
});

// Category Filter Strip
document.querySelectorAll<HTMLButtonElement>("[data-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const val = btn.dataset.filter as "All" | ProjectCategory;
    currentFilter = val;
    document.querySelectorAll("[data-filter]").forEach((b) => {
      b.classList.toggle("active", b === btn);
      b.setAttribute("aria-selected", String(b === btn));
    });
    scene.setFilter(val);
    renderArchive();
  });
});

// 3D Gallery / Index List Switch
document.getElementById("btn-view-3d")!.addEventListener("click", (e) => {
  (e.currentTarget as HTMLButtonElement).classList.add("active");
  document.getElementById("btn-view-grid")!.classList.remove("active");
  pavilionStageWrap.classList.remove("hidden");
  archivePanel.classList.remove("visible");
  scene.setPavilionMuted(false);
});
document.getElementById("btn-view-grid")!.addEventListener("click", (e) => {
  (e.currentTarget as HTMLButtonElement).classList.add("active");
  document.getElementById("btn-view-3d")!.classList.remove("active");
  pavilionStageWrap.classList.add("hidden");
  archivePanel.classList.add("visible");
  tooltip.classList.remove("visible");
  scene.setPavilionMuted(true);
});

searchInput.addEventListener("input", () => {
  currentQuery = searchInput.value;
  renderArchive();
});

// Carousel Buttons & Drag/Click Interaction
document.getElementById("carousel-prev")!.addEventListener("click", () => scene.stepCarousel(-1));
document.getElementById("carousel-next")!.addEventListener("click", () => scene.stepCarousel(1));

pavilionStage.addEventListener("pointerdown", (e) => {
  scene.startCarouselDrag(e.clientX);
  pavilionStage.setPointerCapture(e.pointerId);
});
pavilionStage.addEventListener("pointermove", (e) => {
  scene.moveCarouselDrag(e.clientX);
});
pavilionStage.addEventListener("pointerup", (e) => {
  const clicked = scene.tryClickAt(e.clientX, e.clientY);
  scene.endCarouselDrag();
  if (!clicked) {
    // keep smooth drag snap
  }
  try {
    pavilionStage.releasePointerCapture(e.pointerId);
  } catch {
    // ignore if already released
  }
});

// Copy to Clipboard
document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const val = btn.dataset.copy ?? "";
    const label = btn.dataset.label ?? "Value";
    try {
      await navigator.clipboard.writeText(val);
      showToast(`${label} copied to clipboard`);
    } catch {
      showToast(val);
    }
  });
});

// Scroll-driven Camera Sync & Active Chapter Tracking
const sections = CHAPTERS.map((c) => document.getElementById(c.id)!);

function onScroll() {
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const p = Math.max(0, Math.min(1, window.scrollY / maxScroll));
  scene.setScrollProgress(p);
  progressLine.style.transform = `scaleX(${p})`;

  // Identify closest active chapter
  const midY = window.innerHeight * 0.42;
  let activeIdx = 0;
  let bestDist = Infinity;
  sections.forEach((sec, idx) => {
    const rect = sec.getBoundingClientRect();
    const dist = Math.abs(rect.top + rect.height * 0.35 - midY);
    if (dist < bestDist) {
      bestDist = dist;
      activeIdx = idx;
    }
  });

  const ch = CHAPTERS[activeIdx];

  document.querySelectorAll("[data-nav]").forEach((el) => {
    el.classList.toggle("active", el.getAttribute("data-nav") === ch.id);
  });
  document.querySelectorAll("[data-rail]").forEach((el) => {
    el.classList.toggle("active", el.getAttribute("data-rail") === ch.id);
  });
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Reveal Observer
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  },
  { threshold: 0.14 },
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

window.addEventListener("beforeunload", () => scene.dispose());
