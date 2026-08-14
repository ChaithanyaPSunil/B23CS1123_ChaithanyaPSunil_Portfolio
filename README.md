# Chaithanya P Sunil — Personal Portfolio

Personal portfolio website built for **23CSB40B Web Technology, Assignment 1** (MBCET, Dept. of CSE).
Built with **vanilla HTML5, CSS3 and JavaScript only** — no frameworks or libraries.

## Live site
`https://<your-github-username>.github.io/<RollNo>_Chaithanya_Portfolio/` — add the link here once GitHub Pages is enabled.

## Structure
```
index.html        → semantic HTML5 structure (header, nav, main, section, article, aside, footer)
css/style.css      → layout (Flexbox/Grid), theming, responsive media queries
js/script.js       → project data, DOM rendering, event handling, form validation, localStorage
images/            → SVG illustrations for the hero and each project card
resume.pdf         → downloadable resume (linked from the Contact section)
```

## Part A — Structure & Styling
- Semantic sections: About, Skills, Projects, Internship, Education, Contact
- Skills shown as description lists (skill → proficiency)
- Internship & Education shown in `<table>`s
- 3 project cards with image, description, tech tags, and links (internal nav + external repo/demo)
- Flexbox/Grid layout, sticky nav bar, fixed scroll-to-top button, hover effects, shadows
- Responsive via media queries at 900px and 640px breakpoints

## Part B — Interactivity
- **B1** Projects are stored as a JS array of objects and rendered into the DOM (`renderProjects()` in `js/script.js`) — not hardcoded in HTML
- **B2** Four interactive behaviours: mobile hamburger nav, dark/light theme toggle, project filter by technology, project details modal/lightbox
- **B3** Contact form validated with regular expressions (name, email, message), inline error messages, blocks submission on invalid input, no page reload
- **B4** `localStorage` persists theme preference and saved/favourite projects across refreshes
- **B5** Modern JS: `let`/`const`, arrow functions, template literals, `map`/`filter`/`forEach`, destructuring and spread

## Notes for the next edit pass
- Replace `images/avatar.svg` with an actual photo if preferred, and swap the placeholder `#` demo/repo links on LockWise and Smart Irrigation with real ones if repos exist.
- Update the `your-github-username` / `your-linkedin-handle` placeholders in `index.html` (Contact section + footer).
