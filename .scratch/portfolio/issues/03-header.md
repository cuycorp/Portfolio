# 03: Header and the Night look

**What to build:** the header every page shares. A visitor sees Francesca's name (leading to the top of the homepage), a CV link and EN/FR. The site has one look, Night. On phones the navigation collapses into a menu button.

**Blocked by:** 02

**Status:** ready-for-agent

Spec: "Homepage", "Language and look" and "Navigation and devices" user stories.

- [x] The header appears on every page in both languages.
- [x] Night is light lettering on near-black, whatever the system prefers. (Changed 2026-12-09: Francesca dropped the Day theme and the Day/Night switch, so "follows the system", "a choice survives a reload" and "no flash of the wrong theme" no longer apply.)
- [x] The CV link opens the CV in the page's language. Until Francesca supplies the real files (ticket 11), it points to clearly marked placeholder files, which must not contain a phone number.
- [x] Below 760 px wide, the navigation collapses into a menu button that opens and closes by mouse, touch and keyboard. No page scrolls sideways.
- [x] Everything in the header can be reached by keyboard, with visible focus.
- [x] The Projects, Education and About navigation links are added by the tickets that build their targets (04, 09), so the header never links to nothing.
- [x] Tests: the page is Night on a light and a dark system; CV link matches the page language; phone menu opens; no sideways scrolling on a phone-sized screen.

## Comments

**2026-12-09, done.** Built on `main`. Notes for later tickets:

- The header lives in the root layout (`app/components/Header.tsx`), so new pages get it for free. Add the Projects (04), Education and About (09) links inside its `<nav>`. The spec's Project page header also has "a link back to the Scenes": ticket 04 needs to give the shared header a way to show it on Project pages only.
- The phone menu is the browser's native popover: it works before any script loads, and closes itself on Escape, a tap outside, a navigation, or when the window widens past 760 px.
- The "not found" page is prerendered once and served at every bad address, so it stays in English whatever the address and shows no language switch (its own text is bilingual). Anything that reads the language must use `useLang()`, not the address, or the French 404 breaks.
- The CV address comes from `cvUrl(lang)` in `app/cv.ts`; ticket 10's Contact links should use it too. Ticket 11 replaces `public/cv/francesca-camarena-cv-{en,fr}.pdf` under the same names.
