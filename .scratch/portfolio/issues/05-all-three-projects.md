# 05: All three Projects

**What to build:** Robot Playground and Tokenscope join Textile Inspection, and the Project page is finished: a gallery after the results, short silent looping videos as well as images, and previous and next Project links at the end.

**Blocked by:** 04

**Status:** ready-for-agent

Spec: "Project page", "Facts for the first version".

- [x] Robot Playground and Tokenscope each have a folder, with facts from the spec's table. Unknown facts (Robot Playground's year, tools and links; Tokenscope's tools) are omitted, not guessed.
- [x] Featured status and order: Robot Playground, Textile Inspection, Tokenscope, with the Accent Colours from the spec.
- [x] Until real images arrive, Projects without pictures use a generated placeholder: the Project name in large letters over an accent-coloured shape.
- [x] A gallery follows the Results, and is left out when empty.
- [x] Media can be images or short videos that play silently, loop, and play inline on phones.
- [x] The page ends with Back to top, and previous and next Project links that wrap around.
- [x] Story text drafted in both languages only from known facts; sections without facts are omitted.
- [x] Tests: previous and next wrap around; every Project opens in both languages; a gallery appears only when there are gallery items.

## Comments

**2026-12-10, done.** Built on `main`. Francesca pointed to the two repositories as sources: `github.com/lynyam/tokenscope` and `github.com/cuycorp/RobotPlayground`.

- **Facts now known** (spec table updated): Robot Playground is 2026–present, its tools are Python, LeRobot, SO-100 arms and Linux, and its link is its GitHub repository. Tokenscope's tools are Francesca's own list from the team README (React, NestJS, JWT, Argon2, Gemini API, Jest) plus TypeScript, Tailwind CSS, shadcn/ui and Vitest from her commits.
- **Team size:** Tokenscope's team is **five** (the repository's team table; Francesca confirmed 2026-12-10). The spec had said 4.
- **Tokenscope's Story** keeps to what the team README credits to Francesca (authentication: pages, APIs, JWT guard; the assistant's backend) and her commits (the Tailwind and shadcn/ui setup). Team features are described as the team's. It does not claim the 42 evaluation passed: the README says acceptance is still to be demonstrated.
- **Robot Playground's Story** comes from the repository's project definition (December 2026). Nothing is built yet beyond it, so Build, Testing and Results are omitted, and the summary says "in progress". The Modern Robot Learning project is not mentioned.
- **Pictures:** Tokenscope uses the team's four product screenshots from its repository (synthetic demo data, no personal details). Robot Playground uses three figures from its project definition PDF (the connection chain, the three places, the planned Devices screen); its hero and Scene are the generated placeholder. Textile Inspection gains a gallery: the HMI screen and two backlight frames from the demo video, cropped to remove the classmate's slideshow arrows and labels and an arm at the edge. No faces.
- **Format:** `hero` and `scene` are optional (a placeholder stands in); `gallery` is a list in `project.json`, so it is shared by both languages with per-language descriptions. Videos (`.mp4`, `.webm`) work anywhere a picture does except the Scene. React leaves `muted` out of prerendered HTML, so `Media.tsx` writes it by hand: without it, browsers refuse to start the video. A test guards this.
- **Ticket 07:** `viewIn().scene` is now `undefined` for a Project drawn as a placeholder (Robot Playground and Tokenscope): the Scene must draw the name over an accent shape itself, matching `Placeholder` in `app/projects/Media.tsx`.
- Link previews: a Project whose hero is a placeholder (Robot Playground) has no preview picture until a real one arrives.

**2026-12-10, correction.** Francesca asked for Tokenscope's landing page as the Project's picture. The repository has no screenshot of it, so `landing-page.jpg` was taken from its `main` branch (`frontend/src/pages/LandingPage.tsx`, built by teammates), served on its own with no backend: the first screen at 1600 × 900, saved at 1920 × 1080, in the dark theme to match the other screenshots. The text sits within the middle three quarters, so it survives both the page's 16:9 crop and the index's 4:3 crop. It is now the hero, so it also heads the index entry and the link preview. The assistant screenshot moves to the front of the gallery. The Scene stays the placeholder, as ticket 07 asks. The Story is unchanged: it does not claim the landing page. The page itself still says "Usage reporting and cost analytics are coming soon", while the Story's Results describe them as working.

**2026-12-10, second correction.** The landing page's first screen said "Usage reporting and cost analytics are coming soon", which contradicted the Story's Results, so Francesca asked for a different part of the page. `landing-page.jpg` is now the landing page's product preview ("A closer look at your AI spending") with its Analytics overview tab open: 1600 × 900 at 1.2× in the dark theme, the card 24 px below the top, so the whole dashboard shows and the card's caption about demo data stays in. The card spans the middle of the frame, so both the 16:9 and 4:3 crops keep it. The "Costs and tokens" tab was set aside because its orange bars read as Robot Playground's Accent Colour. The dashboard in the preview is the team's `analytics.jpg`, so that file left the gallery, which is now the assistant, the costs and tokens, and the light theme.

**2026-12-10, third correction.** Francesca asked for every Tokenscope picture in the black theme. The hero, the assistant, and costs and tokens already share the dashboard's near-black (rgb 11, 9, 12); `light-theme.jpg` was white, so it left the gallery. What it showed, the filters and summary figures, is in the hero in the dark theme. The gallery is now the assistant, and costs and tokens.
