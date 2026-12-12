# 12: Count visits

**What to build:** Francesca sees how many people visit, page by page, without cookies (spec, story 62).

**Blocked by:** 11

**Status:** ready-for-human

Put off by Francesca on 2026-12-12: not part of the first release.

Counting is already built and tested (`app/visits.ts`, `tests/visits.spec.ts`), and sends nothing while `GOATCOUNTER` in `site.config.ts` is empty. It calls GoatCounter's counting address directly, so no outside script or cookie is involved. Only the published address counts: never a local preview or a browser driven by a test.

- [ ] Francesca creates a GoatCounter account, and its code goes in `GOATCOUNTER`.
- [ ] A visit to the published site appears in her GoatCounter dashboard.
