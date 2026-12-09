# 02: A first page in both languages

**What to build:** the skeleton every later ticket builds on. A visitor can open a bare homepage at its English or its French address, switch language and stay on the same page, and get a helpful "not found" page for a bad address. Every push builds the site and tests it in a real browser, as a visitor would. Nothing is published yet (ticket 11).

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

Spec: `.scratch/portfolio/spec.md`, "Stack and publishing", "Routes and languages" and "Testing Decisions". Stack per ADR-0001.

- [x] React, TypeScript, Vite and Tailwind CSS, with React Router. GSAP is not installed.
- [x] Every route in each language is prerendered to its own HTML file, so each address opens directly and its text is in the HTML with JavaScript turned off.
- [x] The homepage exists under an English and a French prefix; the bare root leads to English.
- [x] The language switch goes to the same page in the other language.
- [x] Each page has its own title, description, link preview, and pointer to its other-language version.
- [x] Every link, image and font respects a configurable base path, set to the repository's sub-path, so a custom domain later is a settings change.
- [x] A bad address shows a helpful "not found" page, in a way GitHub Pages will serve, with a way back to the homepage.
- [x] Fonts are self-hosted.
- [x] The test suite builds the production site, serves it as GitHub Pages would (including the sub-path), and drives it with Playwright. Tests describe what a visitor sees or does, never components or state.
- [x] First tests: each page opens directly in both languages with no console errors; title, description and main text are present with JavaScript off; the language switch keeps the page; a bad address shows "not found".
- [x] Pushes to the main branch and pull requests run the build and the tests automatically. A failure is reported. There is no publishing step yet.

## Comments

**2026-12-09, done.** Built on the branch `ticket-02-first-page` and merged into `main`. All criteria met; the suite also passes with `BASE_PATH=/`, the custom-domain case.
