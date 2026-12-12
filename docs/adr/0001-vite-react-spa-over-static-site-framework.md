# Vite + React SPA instead of a static-site framework

The portfolio is built with React, TypeScript, Vite and Tailwind CSS (with GSAP for scroll-driven animation), chosen over Astro and Next.js because it is the stack the author already knows and wants to deepen for software-engineering roles. Being a single-page app, it does not get per-page HTML for free, so every route (in each language) is prerendered to its own HTML file at build time; this keeps clean URLs working as deep links on GitHub Pages and gives each page its own link preview.

## Considered Options

- **Astro + React islands**: purpose-built for folder-per-Project content and EN/FR routing, but a new framework to learn.
- **Next.js**: industry-standard React, but heavier setup for file-based content and i18n than this site needs.

## Since then

- 2026-12-12: the site is in English only, so routes no longer exist per language. The decision stands.
