# 03: Header and Day/Night

**What to build:** the header every page shares. A visitor sees Francesca's name (leading to the top of the homepage), a CV link, EN/FR and a Day/Night switch. Day/Night follows the system on the first visit and is remembered afterwards, with no flash of the wrong theme. On phones the navigation collapses into a menu button.

**Blocked by:** 02

**Status:** ready-for-agent

Spec: "Homepage", "Language and theme" and "Navigation and devices" user stories.

- [ ] The header appears on every page in both languages.
- [ ] Day is dark ink on off-white; Night is light lettering on near-black.
- [ ] On a first visit the theme follows the system setting. A choice survives a reload.
- [ ] No flash of the wrong theme while a prerendered page loads.
- [ ] The CV link opens the CV in the page's language. Until Francesca supplies the real files (ticket 11), it points to clearly marked placeholder files, which must not contain a phone number.
- [ ] Below 760 px wide, the navigation collapses into a menu button that opens and closes by mouse, touch and keyboard. No page scrolls sideways.
- [ ] Everything in the header can be reached by keyboard, with visible focus.
- [ ] The Projects, Education and About navigation links are added by the tickets that build their targets (04, 09), so the header never links to nothing.
- [ ] Tests: theme follows the system, a choice survives a reload; CV link matches the page language; phone menu opens; no sideways scrolling on a phone-sized screen.
