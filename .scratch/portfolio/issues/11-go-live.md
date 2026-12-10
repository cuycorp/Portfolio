# 11: Go live

**What to build:** the site is published on GitHub Pages, automatically from the main branch, with cookie-free visitor counts. Only after the real CVs are in and Francesca has reviewed the text. The contact form (01) does not block this: the email link covers it until then.

**Blocked by:** 08, 09, 10

**Status:** ready-for-human

Needs from Francesca (spec, "Needed from Francesca"): the English and French CVs without the phone number, a review of all text in both languages, a GoatCounter account, the LinkedIn address, and access to the repository's settings.

- [ ] The real English and French CVs replace the placeholders. A test checks that no CV file contains a phone number. Before they go in, check they date Creditex 2021–2022 (Francesca’s correction, 2026-12-10; her current CV says 2019–2020).
- [ ] Francesca has reviewed every page's text in both languages.
- [ ] GoatCounter counts visits without cookies. Test runs are never counted.
- [ ] The LinkedIn link is added to the header and the Contact section.
- [ ] The main branch exists on GitHub (locally its upstream is currently reported as gone).
- [ ] Before the repository or the site becomes public, check git history for anything private: everything committed is published with it. The raw media folder must never have been committed.
- [ ] GitHub Pages is enabled. A push to the main branch builds, tests, then publishes; any failure stops publication and the working site stays up.
- [ ] Live check: every address opens directly at the sub-path, the "not found" page appears for a bad address, and a link pasted into LinkedIn or a chat shows that page's own title and summary.
