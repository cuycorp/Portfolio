# 11: Go live

**What to build:** the site is published on GitHub Pages, automatically from the main branch, with cookie-free visitor counts. Only after the real CVs are in and Francesca has reviewed the text. The contact form (01) does not block this: the email link covers it until then.

**Blocked by:** 08, 09, 10

**Status:** ready-for-human

Needs from Francesca (spec, "Needed from Francesca"): the English and French CVs without the phone number, a review of all text in both languages, a GoatCounter account, the LinkedIn address, and access to the repository's settings.

- [x] The real CV replaces the placeholders (2026-12-12: one, in English; Creditex dated December 2021 – November 2022; no phone number found in its text or links).
- [x] A test checks that no CV file contains a phone number.
- [ ] Francesca has reviewed every page's text in both languages.
- [ ] GoatCounter counts visits without cookies. Test runs are never counted.
- [x] The LinkedIn link is added to Contact (2026-12-12, address from her new CV; the header has only About and Contact, by her decision).
- [x] The main branch exists on GitHub (2026-12-12).
- [x] Before the repository or the site becomes public, check git history for anything private: everything committed is published with it. The raw media folder must never have been committed.
- [ ] GitHub Pages is enabled. A push to the main branch builds, tests, then publishes; any failure stops publication and the working site stays up.
- [ ] Live check: every address opens directly at the sub-path, the "not found" page appears for a bad address, and a link pasted into LinkedIn or a chat shows that page's own title and summary.

## Comments

**2026-12-12, agent.** Everything that needs no account or setting is built. What remains is Francesca's:

1. Review every page's text in both languages.
2. Create the GoatCounter account and put its code in `GOATCOUNTER` in `site.config.ts`. Counting is built and tested (`app/visits.ts`), and stays off while the code is empty. It calls GoatCounter's counting address directly, so no outside script or cookie is involved. Only the published address counts: never a local preview or a browser driven by a test.
3. Make the repository public (GitHub Pages needs that on a free account), then choose "GitHub Actions" under Settings > Pages. Until then the workflow's `publish` job fails, which is harmless. Then press "Run workflow" under Actions > Check and publish, or push.
4. Then the live check.

History check, all 471 file versions on every branch: no phone number, secret, or email but the public `cuycorp@gmail.com`; nothing from the raw media folder; no location data in pictures; no face but Francesca's; the internship report's author is named nowhere. Going public also publishes these tickets, the spec and the prototype branch. Commits after this one need the same care.

Share `/Portfolio/en/` rather than the bare `/Portfolio/`: the bare address redirects, so GoatCounter probably cannot tell which site its visitors came from.

The "machine too slow" test failed about half the time, which would now block publishing: it relied on the speed of the machine running it. It now takes a fixed 50 ms of every frame.
