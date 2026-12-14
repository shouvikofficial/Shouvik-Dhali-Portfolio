![Shouvik Dhali Portfolio](docs/cover.svg)

# Shouvik Dhali — Portfolio

A personal portfolio website presenting Shouvik Dhali's projects, skills, blog, and contact information, built as a static site with HTML, CSS, and JavaScript.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat&logo=vercel&logoColor=white)

**Live site:** https://shouvikdhali.vercel.app/ *(the canonical/Open Graph URL declared in `index.html`)*

## Overview

This repository contains the source for Shouvik Dhali's portfolio site. The home page introduces him, showcases his skills and recent projects, and provides a contact form. Separate sections/pages in the repository cover an about page, a projects listing, and a blog, along with dashboard and admin pages.

> Note: some copy in `index.html` still describes the author as a CSE student; that wording predates his graduation and is reproduced here only as site content, not as his current status (see Author below).

## Key features

- **Hero section** with a typing-role headline, profile photo, contact call-to-action, and a downloadable CV (`shouvik_cv.pdf`).
- **About section** with an embedded video resume and a link to a fuller `/about` page.
- **Skills grid** of technology cards (the page lists, among others, HTML, CSS, JavaScript, React, Firebase, Node.js, Python, Git, TypeScript, Next.js, Docker, Tailwind CSS, and MongoDB).
- **Projects section** rendering recent project cards into a grid, with a link to view all projects under `/project`.
- **Blog** under `blog/`, with clean URLs handled by a Vercel rewrite (`/blog/:slug` → `/blog/blog.html`).
- **Contact form** with name, email, and message fields and an inline status message area.
- **Theme toggle** and responsive navigation with a hamburger menu.
- **Motion and visuals:** particles background (`particles.js`), scroll animations (AOS), a Lottie-animated logo, Font Awesome icons, and the Poppins font.
- **SEO/social metadata:** description, Open Graph and Twitter cards, canonical URL, schema.org JSON-LD, plus `sitemap.xml` and `robots.txt`.
- **Dashboard and admin pages:** `dashboard.html`/`dashboard.js` and `admin.html`/`admin.js` are present, with Vercel rewrites for `/dashboard` and `/admin`. Their internal functionality was not reviewed for this README, so no specific capabilities are claimed for them.

## Tech stack

- **Markup / styling / scripting:** HTML, CSS (`style.css` plus page-specific stylesheets), vanilla JavaScript (`script.js`, `project.js`, `dashboard.js`, `admin.js`)
- **Libraries via CDN:** Font Awesome 6.4.0, AOS, Lottie (`lottie-web`), `particles.js`, Google Fonts (Poppins)
- **Hosting configuration:** Vercel (`vercel.json` rewrites and headers); a `_redirects` file is also present

## Project structure

```text
.
├── index.html            # Home page (hero, about, skills, projects, contact)
├── style.css             # Main stylesheet
├── script.js             # Main client-side behaviour
├── project.js            # Project-card rendering
├── about/                # About page
├── blog/                 # Blog pages (served at /blog/:slug via rewrite)
├── project/              # All-projects page
├── dashboard.html        # Dashboard page (+ dashboard.js, dashboard.style.css)
├── admin.html            # Admin page (+ admin.js, admin-style.css)
├── details.css           # Additional page styles
├── img/                  # Images, including the profile photo
├── shouvik_cv.pdf        # Downloadable CV
├── s-letter.json         # Lottie animation data
├── sitemap.xml
├── robots.txt
├── _redirects
└── vercel.json           # Rewrites for /dashboard, /admin, /blog/:slug
```

## Getting started

This is a static site with no build step or package manifest in the repository.

1. Clone the repository:

   ```bash
   git clone https://github.com/shouvikofficial/Shouvik-Dhali-Portfolio.git
   cd Shouvik-Dhali-Portfolio
   ```

2. Serve the folder with any static file server (recommended, so absolute paths such as `/img/profile.png` and the `/about`, `/blog`, and `/project` links resolve), for example:

   ```bash
   python3 -m http.server 8000
   ```

3. Open `http://localhost:8000/` in your browser.

Note that the clean-URL rewrites in `vercel.json` (for example `/blog/:slug`) only take effect when deployed on Vercel or an equivalent host that honours them; a plain local static server will serve the underlying files directly.

## Author

**Shouvik Dhali** — CSE graduate, research & development.

- GitHub: https://github.com/shouvikofficial
- Portfolio: https://shouvikdhali.vercel.app/
- LinkedIn: https://www.linkedin.com/in/mehshouvik420
