# 11: Go live

**What to build:** the site is published on GitHub Pages, automatically from the main branch, with cookie-free visitor counts. Only after the real CVs are in and Francesca has reviewed the text. The contact form (01) does not block this: the email link covers it until then.

**Blocked by:** 08, 09, 10

**Status:** ready-for-human

Needs from Francesca (spec, "Needed from Francesca"): the English and French CVs without the phone number, a review of all text in both languages, a GoatCounter account, the LinkedIn address, and access to the repository's settings.

- [x] The real CV replaces the placeholders (2026-12-12: one, in English; Creditex dated December 2021 – November 2022; no phone number found in its text or links).
- [ ] A test checks that no CV file contains a phone number.
- [ ] Francesca has reviewed every page's text in both languages.
- [ ] GoatCounter counts visits without cookies. Test runs are never counted.
- [x] The LinkedIn link is added to Contact (2026-12-12, address from her new CV; the header has only About and Contact, by her decision).
- [ ] The main branch exists on GitHub (locally its upstream is currently reported as gone).
- [ ] Before the repository or the site becomes public, check git history for anything private: everything committed is published with it. The raw media folder must never have been committed.
- [ ] GitHub Pages is enabled. A push to the main branch builds, tests, then publishes; any failure stops publication and the working site stays up.
- [ ] Live check: every address opens directly at the sub-path, the "not found" page appears for a bad address, and a link pasted into LinkedIn or a chat shows that page's own title and summary.
