# 11: Go live

**What to build:** the site is published on GitHub Pages, automatically from the main branch. Only after the real CVs are in and Francesca has reviewed the text. The contact form (01) does not block this: the email link covers it until then.

**Blocked by:** 08, 09, 10

**Status:** ready-for-human

Needs from Francesca (spec, "Needed from Francesca"): the English and French CVs without the phone number, a review of all text, the LinkedIn address, and access to the repository's settings.

- [x] The real CV replaces the placeholders (2026-12-12: one, in English; Creditex dated December 2021 – November 2022; no phone number found in its text or links).
- [x] A test checks that no CV file contains a phone number.
- [ ] Francesca has reviewed every page's text.
- (Moved to ticket 12 by Francesca, 2026-12-12: counting visits is not part of the first release.)
- [x] The LinkedIn link is added to Contact (2026-12-12, address from her new CV; the header has only About and Contact, by her decision).
- [x] The main branch exists on GitHub (2026-12-12).
- [x] Before the repository or the site becomes public, check git history for anything private: everything committed is published with it. The raw media folder must never have been committed.
- [x] GitHub Pages is enabled. A push to the main branch builds, tests, then publishes; any failure stops publication and the working site stays up.
- [x] Live check: every address opens directly at the sub-path, the "not found" page appears for a bad address, and a link pasted into LinkedIn or a chat shows that page's own title and summary.

## Comments

**2026-12-12, agent.** Everything that needs no account or setting is built. What remains is Francesca's:

1. Review every page's text.
2. Create the GoatCounter account and put its code in `GOATCOUNTER` in `site.config.ts`. Counting is built and tested (`app/visits.ts`), and stays off while the code is empty. It calls GoatCounter's counting address directly, so no outside script or cookie is involved. Only the published address counts: never a local preview or a browser driven by a test.
3. Make the repository public (GitHub Pages needs that on a free account), then choose "GitHub Actions" under Settings > Pages. Until then the workflow's `publish` job fails, which is harmless. Then press "Run workflow" under Actions > Check and publish, or push.
4. Then the live check.

History check, all 471 file versions on every branch: no phone number, secret, or email but the public `cuycorp@gmail.com`; nothing from the raw media folder; no location data in pictures; no face but Francesca's; the internship report's author is named nowhere. Going public also publishes these tickets and the spec. The prototype branch is only on Francesca's computer. Commits after this one need the same care.

The "machine too slow" test failed about half the time, which would now block publishing: it relied on the speed of the machine running it. It now takes a fixed 50 ms of every frame.

**2026-12-12, agent.** Francesca dropped the French version: no French text, no language switch, and no `/en/` in the addresses, so the homepage is the bare `/Portfolio/`. Nothing had been published, so no old address needs to keep working. About still lists French among the languages she speaks.

Known and harmless, older than this ticket: a bad Project address (`/projects/nothing/`) shows the "not found" page but logs an error in the browser's console.

**2026-12-12, agent. Live at https://cuycorp.github.io/Portfolio/**, at Francesca's request, with the repository public. The run that published it passed all its tests. Checked on the live site: every page opens directly by its address without errors or requests to other sites, a bad address shows the "not found" page, each page carries its own title and summary for link previews, and the CV is the current one. Not checked: how LinkedIn itself draws the preview. Her review of the text is still unticked: she asked to publish without saying she had finished it.
