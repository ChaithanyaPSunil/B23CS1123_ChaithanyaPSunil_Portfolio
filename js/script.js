/* =========================================================
   PORTFOLIO SCRIPT — Chaithanya P Sunil
   Sections:
   1. Project data + dynamic DOM rendering (B1)
   2. Project modal/lightbox (B2, interactive UI)
   3. Theme toggle + mobile nav toggle (B2, interactive UI)
   4. Contact form validation with regex (B3)
   5. localStorage persistence — theme + favourites (B4)
   ========================================================= */

'use strict';

/* ---------------------------------------------------------
   1. PROJECT DATA (array of objects — B1)
   --------------------------------------------------------- */
const projectsData = [
  {
    id: 'knowledge-graph',
    title: 'Knowledge-Graph Ovarian Cancer Risk Prediction',
    image: 'images/project-knowledge-graph.svg',
    description: 'Models patient–gene relationships from the GSE9891 dataset in Neo4j, classifies risk with a Random Forest classifier, and uses SHAP for interpretable gene-level explanations through a Streamlit interface.',
    tags: ['Knowledge Graphs', 'Neo4j', 'Random Forest', 'SHAP', 'Streamlit'],
    team: 'Team of 4',
    repoLink: 'https://github.com/Anagha-404/Knowledge-Graph-Based-Ovarian-Cancer-Risk-Prediction.git',
  },
  {
    id: 'lockwise',
    title: 'LockWise — Smart Door Lock',
    image: 'images/project-lockwise.svg',
    description: 'An IoT-based smart door lock management system for centralised monitoring and control of multiple locks from a single application — built for institutions like schools, offices and campuses.',
    tags: ['IoT', 'MQTT', 'Database Management'],
    team: 'Team of 4',
  },
  {
    id: 'irrigation',
    title: 'Smart Irrigation System',
    image: 'images/project-irrigation.svg',
    description: 'An IoT-based irrigation system that automates watering using real-time soil-moisture and environmental sensor data, reducing water waste and supporting sustainable farming.',
    tags: ['IoT', 'Sensors', 'Automation'],
    team: 'Team of 6',
  },
];

// Small icon per technology so the tag pills read as a fun "what's inside"
// snapshot per project rather than plain text labels (B5: object lookup)
const tagIcons = {
  'IoT': '🔌',
  'MQTT': '📡',
  'Database Management': '🗄️',
  'Sensors': '🌡️',
  'Automation': '⚙️',
  'Knowledge Graphs': '🕸️',
  'Neo4j': '🔗',
  'Random Forest': '🌳',
  'SHAP': '🔍',
  'Streamlit': '📊',
};
const renderTag = (tag) => `<span>${tagIcons[tag] ?? '✦'} ${tag}</span>`;

/* ---------------------------------------------------------
   Small localStorage helpers (B4)
   --------------------------------------------------------- */
const storage = {
  get: (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage unavailable — fail silently, app still works */
    }
  },
};

let favourites = storage.get('portfolio:favourites', []);

/* ---------------------------------------------------------
   2. PROJECT RENDERING (B1)
   --------------------------------------------------------- */
const projectGrid = document.getElementById('projectGrid');

const renderProjects = () => {
  projectGrid.innerHTML = projectsData
    .map(({ id, title, image, description, tags, team }) => {
      const isSaved = favourites.includes(id);
      return `
      <article class="project-card" data-id="${id}" tabindex="0">
        <img src="${image}" alt="${title} illustration" loading="lazy">
        <div class="project-card-body">
          <h3>${title}</h3>
          <p>${description}</p>
          <div class="project-tags">
            ${tags.map(renderTag).join('')}
          </div>
        </div>
        <div class="project-card-footer">
          <span class="card-link">${team}</span>
          <button type="button" class="fav-btn${isSaved ? ' saved' : ''}" data-id="${id}" aria-label="Save project">
            ${isSaved ? '★' : '☆'}
          </button>
        </div>
      </article>`;
    })
    .join('');

  // Open modal when a card (not the favourite button) is clicked
  [...projectGrid.querySelectorAll('.project-card')].forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.fav-btn')) return;
      openProjectModal(card.dataset.id);
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') openProjectModal(card.dataset.id);
    });
  });

  // Favourite (save) toggle — second localStorage use case
  [...projectGrid.querySelectorAll('.fav-btn')].forEach((btn) => {
    btn.addEventListener('click', () => toggleFavourite(btn.dataset.id));
  });
};

const toggleFavourite = (id) => {
  favourites = favourites.includes(id)
    ? favourites.filter((favId) => favId !== id) // remove
    : [...favourites, id]; // spread + add
  storage.set('portfolio:favourites', favourites);
  renderProjects();
};

/* ---------------------------------------------------------
   Project modal / lightbox (B2)
   --------------------------------------------------------- */
const modalBackdrop = document.getElementById('modalBackdrop');
const modalContent = document.getElementById('modalContent');
const modalClose = document.getElementById('modalClose');

const openProjectModal = (id) => {
  const project = projectsData.find((p) => p.id === id);
  if (!project) return;
  const { title, image, description, tags, team, repoLink } = project; // destructuring

  const linksHtml = repoLink
    ? `<div class="modal-links"><a href="${repoLink}" target="_blank" rel="noopener">Repository →</a></div>`
    : '';

  modalContent.innerHTML = `
    <img src="${image}" alt="${title} illustration">
    <h3 id="modalTitle">${title}</h3>
    <p>${description}</p>
    <p class="card-link">${team}</p>
    <div class="project-tags">${tags.map(renderTag).join('')}</div>
    ${linksHtml}
  `;
  modalBackdrop.hidden = false;
  modalClose.focus();
};

const closeProjectModal = () => {
  modalBackdrop.hidden = true;
};

modalClose.addEventListener('click', closeProjectModal);
modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeProjectModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modalBackdrop.hidden) closeProjectModal();
});

/* ---------------------------------------------------------
   3a. Theme toggle — dark/light, persisted (B2 + B4)
   --------------------------------------------------------- */
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const root = document.documentElement;

const applyTheme = (theme) => {
  root.setAttribute('data-theme', theme);
  themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
  storage.set('portfolio:theme', theme);
};

const savedTheme = storage.get('portfolio:theme', null);
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

themeToggle.addEventListener('click', () => {
  const current = root.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

/* ---------------------------------------------------------
   3b. Mobile nav toggle (hamburger) (B2)
   --------------------------------------------------------- */
const navToggle = document.getElementById('navToggle');
const navEl = document.querySelector('.nav');

navToggle.addEventListener('click', () => {
  const isOpen = navEl.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

// Close mobile nav automatically after a link is clicked
[...document.querySelectorAll('.nav-list a')].forEach((link) => {
  link.addEventListener('click', () => {
    navEl.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

/* ---------------------------------------------------------
   4. CONTACT FORM VALIDATION (regex-based, B3)
   --------------------------------------------------------- */
const form = document.getElementById('contactForm');
const fields = {
  name: { input: document.getElementById('name'), error: document.getElementById('nameError') },
  email: { input: document.getElementById('email'), error: document.getElementById('emailError') },
  message: { input: document.getElementById('message'), error: document.getElementById('messageError') },
};
const formStatus = document.getElementById('formStatus');

const patterns = {
  name: /^[A-Za-z][A-Za-z .'-]{1,49}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  message: /^.{10,500}$/s,
};

const validators = {
  name: (value) => patterns.name.test(value.trim()) || 'Enter your name (letters only, at least 2 characters).',
  email: (value) => patterns.email.test(value.trim()) || 'Enter a valid email address, like you@example.com.',
  message: (value) => patterns.message.test(value.trim()) || 'Message should be between 10 and 500 characters.',
};

const validateField = (key) => {
  const { input, error } = fields[key];
  const result = validators[key](input.value);
  const isValid = result === true;

  input.classList.toggle('invalid', !isValid);
  input.classList.toggle('valid', isValid);
  error.textContent = isValid ? '' : result;

  return isValid;
};

// Validate as the user types (after first interaction) — instant feedback
Object.keys(fields).forEach((key) => {
  fields[key].input.addEventListener('input', () => validateField(key));
});

form.addEventListener('submit', (e) => {
  e.preventDefault(); // no page reload

  const results = Object.keys(fields).map((key) => validateField(key)); // map over field keys
  const allValid = results.every(Boolean);

  if (!allValid) {
    formStatus.textContent = 'Please fix the highlighted fields before sending.';
    formStatus.className = 'form-status error';
    return;
  }

  // Log the message locally (no backend available) — third localStorage use
  const messages = storage.get('portfolio:messages', []);
  const { name, email, message } = {
    name: fields.name.input.value.trim(),
    email: fields.email.input.value.trim(),
    message: fields.message.input.value.trim(),
  };
  storage.set('portfolio:messages', [...messages, { name, email, message, sentAt: new Date().toISOString() }]);

  formStatus.textContent = `Thanks, ${name.split(' ')[0]} — your message has been noted. I'll get back to you at ${email}.`;
  formStatus.className = 'form-status success';
  form.reset();
  Object.keys(fields).forEach((key) => {
    fields[key].input.classList.remove('valid', 'invalid');
  });
});

/* ---------------------------------------------------------
   5. Scroll-to-top button (fixed position control)
   --------------------------------------------------------- */
const scrollTopBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('visible', window.scrollY > 480);
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---------------------------------------------------------
   Footer year + initial render
   --------------------------------------------------------- */
document.getElementById('year').textContent = new Date().getFullYear();

renderProjects();
