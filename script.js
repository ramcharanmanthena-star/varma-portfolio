const TIMELINE_DATA = [
  {
    year: '2021',
    phase: 'SPARK & FOUNDATIONS',
    title: 'First Lines of Code',
    shortDesc: 'Discovered programming logic, problem decomposition, and web basics.',
    fullDesc:
      'Started exploring how software works under the hood—writing structured C programs, experimenting with HTML/CSS layouts, and building a habit of daily coding practice.',
    tags: ['C Programming', 'HTML5', 'Logic Building'],
    thumb: 'assets/project-corridor.jpg',
  },
  {
    year: '2022',
    phase: 'CORE SYSTEMS',
    title: 'Structured Programming & Algorithms',
    shortDesc: 'Mastered arrays, pointers, recursion, and clean modular code.',
    fullDesc:
      'Deepened core computer science fundamentals with structured problem solving, debugging discipline, and hands-on lab builds.',
    tags: ['C / C++', 'Problem Solving', 'Git Basics'],
    thumb: 'assets/project-eclipse.jpg',
  },
  {
    year: '2023',
    phase: 'OBJECT-ORIENTED DESIGN',
    title: 'Java & Software Architecture',
    shortDesc: 'Shifted into OOP design patterns, collections, and console systems.',
    fullDesc:
      'Built modular applications using encapsulation, constructors, ArrayLists, and clean menu-driven architectures designed for maintainability.',
    tags: ['Core Java', 'OOP', 'Collections'],
    thumb: 'assets/project-corridor.jpg',
  },
  {
    year: '2024',
    phase: 'UNIVERSITY ACCELERATION',
    title: 'VVIT University · CAD-4',
    shortDesc: 'Joined VVIT University (Batch 17) focusing on CS & engineering labs.',
    fullDesc:
      'Expanded into Data Structures & Algorithms, Discrete Mathematics, and Digital Logic / Computer Architecture labs using MATLAB Simulink.',
    tags: ['VVIT University', 'DSA', 'Digital Logic'],
    thumb: 'assets/project-eclipse.jpg',
  },
  {
    year: '2025',
    phase: 'BREAKTHROUGH YEAR',
    title: 'Full-Stack Web & Cloud Deploys',
    shortDesc: 'Shipped CareerCompass & led Java Contact Book team builds.',
    fullDesc:
      'Transitioned from classroom exercises to real deployed software—launching CareerCompass on Render with authentication flows and collaborating with a 6-member team on the Java Contact Book System.',
    tags: ['CareerCompass', 'Render Cloud', 'IEEE SRS', 'Team Engineering'],
    thumb: 'assets/project-eclipse.jpg',
  },
  {
    year: '2026',
    phase: 'NEXT CHAPTER',
    title: 'Cinematic Web & Scalable Systems',
    shortDesc: 'Crafting interactive web experiences and sharpening DSA mastery.',
    fullDesc:
      'Combining bold visual storytelling with strong computer science fundamentals—building responsive portfolios, full-stack web apps, and competitive DSA solutions.',
    tags: ['Interactive UI', 'Full-Stack', 'CodeChef DSA'],
    thumb: 'assets/project-corridor.jpg',
  },
];

const PROJECTS_DATA = [
  {
    id: 'careercompass',
    title: 'CareerCompass',
    category: 'web',
    categoryLabel: 'WEB APP',
    year: '2025–2026',
    shortDesc: 'Full-stack career guidance web application with user authentication, live on Render.',
    fullDesc:
      'A deployed web platform designed to help students explore career paths with dedicated login flows, structured IEEE SRS documentation, and responsive dashboard views.',
    stack: ['HTML/CSS/JS', 'Authentication', 'Render Cloud', 'IEEE SRS'],
    image: 'assets/project-eclipse.jpg',
    liveUrl: 'https://careercompass-j1zw.onrender.com/login/',
  },
  {
    id: 'contact-book',
    title: 'Contact Book System',
    category: 'java',
    categoryLabel: 'CORE JAVA',
    year: '2025–2026',
    shortDesc: 'Console-based OOP Contact Book Management System built at VVIT University.',
    fullDesc:
      'Engineered with a 6-member team (CAD-4, Batch 17) using Core Java OOP principles—encapsulated Contact models, ArrayList storage, Scanner input handling, and menu-driven CRUD workflows.',
    stack: ['Core Java', 'OOP', 'ArrayList', 'Scanner CLI'],
    image: 'assets/project-corridor.jpg',
    liveUrl: '',
  },
  {
    id: 'vvit-dsa',
    title: 'VVIT DSA Mastery',
    category: 'dsa',
    categoryLabel: 'ALGORITHMS',
    year: '2025–2026',
    shortDesc: 'Structured Data Structures & Algorithms problem sets in C and C++.',
    fullDesc:
      'Comprehensive algorithmic practice covering arrays, linked lists, stacks, queues, trees, sorting, and time-complexity optimization on CodeChef.',
    stack: ['C / C++', 'Data Structures', 'Algorithms', 'CodeChef'],
    image: 'assets/project-eclipse.jpg',
    liveUrl: '',
  },
  {
    id: 'cinematic-portfolio',
    title: 'Cinematic Portfolio v1',
    category: 'web',
    categoryLabel: 'UI / MOTION',
    year: '2026',
    shortDesc: 'Poster-style dark portfolio with layered portrait typography and 3D gallery.',
    fullDesc:
      'Designed as a 4-chapter full-viewport narrative featuring mouse-reactive hero layering, an interactive amber-lit timeline, a curved 3D project amphitheatre, and a diagonal editorial showcase.',
    stack: ['HTML5', 'CSS 3D', 'Vanilla JS', 'Responsive UI'],
    image: 'assets/project-corridor.jpg',
    liveUrl: '',
  },
  {
    id: 'digital-logic-labs',
    title: 'Digital Logic & Simulink',
    category: 'dsa',
    categoryLabel: 'ARCHITECTURE',
    year: '2025',
    shortDesc: 'Combinational and sequential circuit simulations for Computer Architecture.',
    fullDesc:
      'Hands-on circuit design and verification models built in MATLAB Simulink for VVIT University Digital Logic and Computer Architecture coursework.',
    stack: ['MATLAB Simulink', 'Digital Logic', 'Computer Architecture'],
    image: 'assets/project-eclipse.jpg',
    liveUrl: '',
  },
  {
    id: 'build-without-limits',
    title: 'Build Without Limits',
    category: 'web',
    categoryLabel: 'CONCEPT LAB',
    year: '2026',
    shortDesc: 'Experimental front-end micro-interactions, glassmorphism, and dark UI kits.',
    fullDesc:
      'A personal sandbox for testing typography scale, scroll choreography, ambient lighting effects, and high-contrast editorial layouts.',
    stack: ['CSS Grid', 'Micro-Interactions', 'Design Systems'],
    image: 'assets/project-corridor.jpg',
    liveUrl: '',
  },
];

let activeYear = '2025';
let activeFilter = 'all';
let galleryOffset = 0;
let tourTimer = null;
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

/* =====================================================
   TIMELINE RENDER & SELECTION
   ===================================================== */
function renderTimeline() {
  const container = document.getElementById('timelineNodes');
  if (!container) return;

  container.innerHTML = TIMELINE_DATA.map((item) => {
    const isActive = item.year === activeYear;
    return `
      <button
        type="button"
        class="timeline-node ${isActive ? 'active' : ''}"
        role="tab"
        aria-selected="${isActive}"
        data-year="${item.year}"
      >
        <span class="node-year">${item.year}</span>
        <span class="node-dot-wrap" aria-hidden="true">
          <span class="node-flare"></span>
          <span class="node-dot"></span>
        </span>
        <span class="node-card">
          <span class="node-thumb" style="background-image: url('${item.thumb}')"></span>
          <span class="node-card-title">${item.title}</span>
          <span class="node-card-sub">${item.shortDesc}</span>
        </span>
      </button>
    `;
  }).join('');

  const selected = TIMELINE_DATA.find((d) => d.year === activeYear) || TIMELINE_DATA[4];
  document.getElementById('activeYearBadge').textContent = selected.year;
  document.getElementById('activePhaseTag').textContent = selected.phase;
  document.getElementById('activePanelTitle').textContent = selected.title;
  document.getElementById('activePanelDesc').textContent = selected.fullDesc;
  document.getElementById('activePanelTags').innerHTML = selected.tags
    .map((tag) => `<span class="mini-tag">${tag}</span>`)
    .join('');

  container.querySelectorAll('.timeline-node').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeYear = btn.dataset.year;
      renderTimeline();
    });
  });
}

/* =====================================================
   PROJECTS 3D AMPHITHEATRE RENDER & MODAL
   ===================================================== */
function getFilteredProjects() {
  const list =
    activeFilter === 'all'
      ? [...PROJECTS_DATA]
      : PROJECTS_DATA.filter((p) => p.category === activeFilter);
  if (list.length <= 1) return list;
  const shift = ((galleryOffset % list.length) + list.length) % list.length;
  return [...list.slice(shift), ...list.slice(0, shift)];
}

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  const items = getFilteredProjects();

  grid.innerHTML = items
    .map((proj, idx) => {
      const colMod = idx % 3;
      const colClass = colMod === 0 ? 'col-left' : colMod === 1 ? 'col-center' : 'col-right';
      return `
        <button type="button" class="project-card ${colClass}" data-project-id="${proj.id}">
          <div class="project-thumb-wrap">
            <img src="${proj.image}" alt="${proj.title}" class="project-thumb" />
            <div class="project-thumb-overlay"></div>
            <span class="project-cat-tag">${proj.categoryLabel}</span>
          </div>
          <div class="project-card-body">
            <h3 class="project-card-title">${proj.title}</h3>
            <p class="project-card-sub">${proj.shortDesc}</p>
            <span class="project-card-cta">INSPECT CASE STUDY &#8594;</span>
          </div>
        </button>
      `;
    })
    .join('');

  grid.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', () => {
      const proj = PROJECTS_DATA.find((p) => p.id === card.dataset.projectId);
      if (proj) openProjectModal(proj);
    });
  });
}

function openProjectModal(proj) {
  const modal = document.getElementById('projectModal');
  if (!modal) return;
  document.getElementById('modalImg').src = proj.image;
  document.getElementById('modalImg').alt = proj.title;
  document.getElementById('modalBadge').textContent = proj.categoryLabel;
  document.getElementById('modalYear').textContent = proj.year;
  document.getElementById('modalTitle').textContent = proj.title;
  document.getElementById('modalDesc').textContent = proj.fullDesc;
  document.getElementById('modalStack').innerHTML = proj.stack
    .map((s) => `<span class="mini-tag">${s}</span>`)
    .join('');

  const actions = document.getElementById('modalActions');
  if (proj.liveUrl) {
    actions.innerHTML = `<a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer" class="modal-link-btn">OPEN LIVE APP &#8599;</a>`;
  } else {
    actions.innerHTML = `<span class="mini-tag">LOCAL / ACADEMIC BUILD</span>`;
  }

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeProjectModal() {
  const modal = document.getElementById('projectModal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

/* =====================================================
   SCROLL SPY, HERO PARALLAX & REEL TOUR
   ===================================================== */
function setupScrollSpy() {
  const scenes = document.querySelectorAll('.scene');
  const navLinks = document.querySelectorAll('.nav-link');
  const indicator = document.getElementById('chapterIndicator');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          const idx = entry.target.dataset.index || '01';
          if (indicator) indicator.textContent = `${idx} / 04`;
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.dataset.section === id);
          });
        }
      });
    },
    { threshold: 0.45 }
  );

  scenes.forEach((scene) => observer.observe(scene));
}

function setupHeroParallax() {
  const hero = document.getElementById('home');
  const titleWrap = document.getElementById('heroParallaxTitle');
  const portraitWrap = document.getElementById('heroParallaxPortrait');
  if (!hero || !titleWrap || !portraitWrap) return;

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    titleWrap.style.transform = `translate3d(${nx * -18}px, ${ny * -10}px, 0)`;
    portraitWrap.style.transform = `translate3d(calc(-50% + ${nx * 14}px), ${ny * 6}px, 0)`;
  });

  hero.addEventListener('mouseleave', () => {
    titleWrap.style.transform = 'translate3d(0, 0, 0)';
    portraitWrap.style.transform = 'translateX(-50%)';
  });
}

function stopReelTour() {
  if (tourTimer) {
    clearInterval(tourTimer);
    tourTimer = null;
  }
  const btn = document.getElementById('tourToggle');
  const label = document.getElementById('tourLabel');
  if (btn) {
    btn.classList.remove('playing');
    btn.setAttribute('aria-pressed', 'false');
  }
  if (label) label.textContent = 'REEL TOUR';
}

function toggleReelTour() {
  if (tourTimer) {
    stopReelTour();
    showToast('Reel tour paused');
    return;
  }

  const order = ['home', 'timeline', 'projects', 'showcase'];
  let step = 0;
  const btn = document.getElementById('tourToggle');
  const label = document.getElementById('tourLabel');
  btn.classList.add('playing');
  btn.setAttribute('aria-pressed', 'true');
  label.textContent = 'STOP TOUR';
  showToast('Playing 4-chapter reel walkthrough...');

  const goStep = () => {
    const target = document.getElementById(order[step]);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
    step += 1;
    if (step >= order.length) {
      setTimeout(() => {
        stopReelTour();
      }, 3200);
    }
  };

  goStep();
  tourTimer = setInterval(() => {
    if (step < order.length) goStep();
  }, 3400);
}

/* =====================================================
   COPY EMAIL & MOBILE MENU
   ===================================================== */
function copyEmail() {
  const email = 'ramcharanmanthena@gmail.com';
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(email)
      .then(() => showToast('Email copied: ' + email))
      .catch(() => fallbackCopy(email));
  } else {
    fallbackCopy(email);
  }
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast('Email copied: ' + text);
  } catch (err) {
    showToast('Email: ' + text);
  }
  document.body.removeChild(ta);
}

document.addEventListener('DOMContentLoaded', () => {
  renderTimeline();
  renderProjects();
  setupScrollSpy();
  setupHeroParallax();

  document.getElementById('projectFilters').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-pill');
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    galleryOffset = 0;
    document.querySelectorAll('.filter-pill').forEach((p) => {
      p.classList.toggle('active', p === btn);
    });
    renderProjects();
  });

  document.getElementById('prevArcBtn').addEventListener('click', () => {
    galleryOffset -= 1;
    renderProjects();
  });

  document.getElementById('nextArcBtn').addEventListener('click', () => {
    galleryOffset += 1;
    renderProjects();
  });

  document.getElementById('tourToggle').addEventListener('click', toggleReelTour);
  document.getElementById('copyEmailBtn').addEventListener('click', copyEmail);
  document.getElementById('modalCloseBtn').addEventListener('click', closeProjectModal);

  document.getElementById('projectModal').addEventListener('click', (e) => {
    if (e.target.id === 'projectModal') closeProjectModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
  });

  const menuBtn = document.getElementById('menuToggle');
  const drawer = document.getElementById('mobileDrawer');
  menuBtn.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
  });

  drawer.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
    });
  });
});
