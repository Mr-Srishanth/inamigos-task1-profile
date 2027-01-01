# Personal Professional Portfolio Website

**InAmigos Foundation — AI Web Development Internship, Task 1**

A personal portfolio website for **Arrabola Srishanth**, built with plain
HTML, CSS, and JavaScript — no frameworks, no build step.

## Live site

https://mr-srishanth.github.io/inamigos-task1-profile/

Deployed with GitHub Pages from this repository.

## Features

- Hero section with name, role, and profile links (GitHub, LinkedIn, Email)
- About section with background and current internships
- Skills grouped by category (Languages, Frontend, AI & Web, Tools),
  listing only the technologies Srishanth actually works with
- Projects showcase — SkillNova AI, ProjectNova, and StorySnap AI,
  each with live links
- Certifications list — click any certification to open a modal with the
  certificate image and a short description
- Contact form that emails submissions via FormSubmit
- SEO-friendly structure: semantic HTML, meta description, Open Graph and
  Twitter card tags, plus JSON-LD `Person` structured data (name, college,
  skills, GitHub/LinkedIn profiles) so search engines can identify the page owner
- Accessible: skip-to-content link that moves keyboard focus to the main
  content, visible keyboard focus, reduced-motion support (scroll-reveal
  animation is disabled for visitors who prefer reduced motion), and the
  certificate modal moves focus in on open, keeps Tab
  focus inside the dialog, and returns focus to the clicked certification
  on close (Escape or backdrop click also closes)
- Fully responsive layout for mobile and desktop
- Print-friendly: printing or saving as PDF hides the navigation,
  contact form and modal, forces scroll-reveal sections visible
  (so unscrolled sections do not print blank), and prints the
  full URL next to external links
- Small JavaScript touches: scroll-reveal animations, active nav highlighting,
  automatic footer year

## Tech stack

- **Frontend:** HTML5, CSS3 (custom properties, Grid, Flexbox), vanilla JavaScript
- **Fonts:** Instrument Sans + IBM Plex Mono (Google Fonts)
- **Form handling:** FormSubmit (email notifications)
- **Hosting:** GitHub Pages

## How it works

- `index.html` — page structure and content, organised in numbered sections
- `style.css` — warm paper theme with ink text and a single blue accent;
  layout uses CSS Grid and Flexbox with a mobile breakpoint at 640px
- `script.js` — IntersectionObserver-based scroll reveal and nav highlighting,
  the certificate modal, plus the automatic footer year

## Discoverability

- `robots.txt` allows search engines to crawl the site and points them to the sitemap.
- `sitemap.xml` lists the live portfolio URL so search engines can find and index it.

## Run locally

Open `index.html` in any browser, or serve the folder:

```bash
npx serve .
```
