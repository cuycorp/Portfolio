# 04: Textile Inspection's page

**What to build:** the first Project, end to end. Francesca adds a Project by adding one folder of metadata, Markdown text and media; the build turns it into a Project page in both languages and an entry in the Project index. A mistake in a folder fails the build and names the file. Textile Inspection is the first folder, because it has the most real content.

**Blocked by:** 02

**Status:** ready-for-agent

Spec: "Project page", "Content" and "Facts for the first version". The prototype's draft Story for Textile Inspection is on the branch `prototype/hero-scenes`: read it for reference, rewrite rather than copy.

- [x] One folder per Project: typed metadata, English text, optional French text, media. The folder's name is its address.
- [x] Metadata: Accent Colour, whether it is Featured, order, Role, Tools, Team, Year, optional Company or School, optional Links, hero media, Scene picture.
- [x] Text is Markdown: a title, a required summary, and Story sections as headings (Problem, Constraints, Design, Build, Testing, Results). Every section but the summary may be omitted.
- [x] An unknown heading, a missing summary or invalid metadata fails the build with a message naming the file.
- [x] Missing French text falls back to English, per Project.
- [x] The page follows the spec's order: header with a link back to the homepage, large rounded hero, metadata columns, name, summary and a TL;DR link to the results, Story sections with text and image alternating sides (one column on phones), then Results.
- [x] Empty sections are left out entirely: no empty headings, no placeholders, none of the prototype's questions for Francesca.
- [x] The Accent Colour highlights the page but is never used for body text.
- [x] The Project index lists every Project in both languages, and the header's Projects link leads to it.
- [x] Each Project page has its own title, description and link preview.
- [x] Textile Inspection content: facts from the spec's table; Design, Build and Results drafted in both languages from the CV and the prototype's draft. Problem, Constraints and Testing are omitted until Francesca supplies them. No invented facts.
- [x] Photos: copy only the chosen ones, one at a time, from the raw media folder, with location data stripped. That folder is git-ignored and exists only in Francesca's main checkout. Never commit it whole, and never use the internship report in it as a source.
- [x] Tests: the page opens in both languages; sections appear in order and empty ones are absent; French falls back to English; building with a deliberately broken Project fails and names the file; building with an extra Project folder makes it appear in the index with its own page. The test Projects are fixtures, never shipped.

## Comments

**2026-12-10, done.** Built on `main`. Decisions Francesca made while it was built:

- **Year:** the Creditex work is dated **2021–2022**, not the CV's 2019–2020 (recorded in the spec's facts table).
- **The internship report** (`Portafolio revisado.pdf`, written by a teammate) is used as background only: to understand the system, described as the team's work. What Francesca did herself comes only from her CV. The report's author, contact details and weekly tasks never appear.
- **The demo video** (YouTube `K3El8p8kuqg`, uploaded by a classmate) is a slideshow of the course project. Frames were cropped from it, and only pictures without faces are used, on the page and anywhere else.

Notes for later tickets:

- The format of a Project folder is in `content/projects/README.md`. The code that reads it is `app/projects/content.server.ts`; it runs at build time only (route loaders, the prerender list, and the Vite plugin that checks folders as the build starts and publishes media at `/media/<project>/<file>`).
- **Ticket 05:** the gallery, videos and previous/next are not built. Candidate gallery pictures are waiting in the git-ignored raw media folder, under `video-frames/` (backlight before and after, the HMI screen at 420 px, the video itself), plus the camera mount prototype `CameraPrototipo2.jpeg`. `CameraPrototipo1.jpeg` and the 2:22:51 PM WhatsApp photo show faces: do not use them. `viewIn()` already hands pages a plain, per-language Project; the gallery can be added to the Markdown or the metadata.
- **Ticket 07:** read `featured`, `order` and `scene` from `loadProjects()`. The spec's Project page header also has "a link back to the Scenes": there are no Scenes yet, so the page only has the shared header (the name leads to the homepage). Ticket 07 adds that link, to the Scene the visitor left.
- Media files are images only for now: `project.json` and the Markdown refuse videos until ticket 05 teaches the pages to play them.
- Tests of how a page is assembled use fixture Projects (`tests/content/projects`), built into `build-fixtures/` and served beside the real site on port 4174 (`tests/fixture-site.ts`). Broken folders live in `tests/content/broken/`.

**2026-12-10, after Francesca's review.**

- The CV's Creditex dates also become 2021–2022 (spec, tickets 09 and 11).
- Results now says the camera holder was prototyped iteratively until the camera captured a better image of the fabric, and shows the prototypes (from Francesca's own photos, the first one cropped to leave out a face).
- She has no pictures of the camera's image of the fabric, so none is shown.
- A Story section can now hold several images, one per line; they are shown together in a grid.
