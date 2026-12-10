# 07: Still Scenes

**What to build:** after the hero, each Featured Project fills the screen as a Scene: its picture as a still halftone tinted in its Accent Colour, its name, a one-line summary and a "View project" link. Clicking anywhere on a Scene opens that Project; coming back lands on the same Scene. A link to all Projects follows the Scenes. This is the final version on phones; ticket 08 adds the morph on larger screens.

**Blocked by:** 03, 05

**Status:** ready-for-agent

Spec: "Scenes (settled by the prototype: variant A)", "Phones and motion". Port the halftone sampling and the placeholder pictures from the prototype on the branch `prototype/hero-scenes`; drop variants B and C and the Tune settings.

- [x] Scenes appear in the Featured order, one per Featured Project, read from the content folders.
- [x] The picture starts on the right and swaps sides each Scene; the text sits on the other side.
- [x] Pictures: Textile Inspection uses the photo of the camera on its machine; the others use the generated placeholder from ticket 05.
- [x] Halftone: 5 px spacing in staggered rows; largest radius 0.33 × spacing; a dot's area follows brightness.
- [x] Accent-tinted dots and light lettering on near-black (Night, the site's only look); bright areas get the big dots.
- [x] Clicking anywhere on a Scene opens its Project. Each Scene also has a real "View project" link, reachable by keyboard. A modified click opens a new tab.
- [x] Returning from a Project lands on the Scene the visitor left.
- [x] The halftone drawing can be reused for other pictures (ticket 10 draws Francesca's name with it).
- [x] Below 760 px wide: no morph, no cursor push, now and after ticket 08.
- [x] Tests: Scenes appear in order; a click on each opens the right Project; "View project" works by keyboard; going back lands on the same Scene; no sideways scrolling on a phone.

## Comments

**2026-12-10, done.** Built on `main`.

- **Halftone** lives in `app/halftone/`: `halftone.ts` samples any picture into dots and draws them (5 px staggered grid, largest radius 0.33 × spacing, dot area follows brightness, accent shades towards light lettering, drawn in batches of 64). `Halftone.tsx` is the canvas that redraws when its box changes size. Ticket 10 can draw the name by giving it a Paint for the lettering; ticket 08 can reuse `sample()`.
- **Pictures:** the photo is greyed and given more contrast in the pixel loop, not with the canvas `filter`, which not every browser supports. The placeholder copies the layout of `Placeholder` in `app/projects/Media.tsx` (disc on the right, name at the bottom left), with the prototype's lit disc. Robot Playground and Tokenscope therefore share one shape until real pictures arrive.
- **Clicking:** each Scene's "View project" link stretches an invisible layer over the whole Scene, so a click anywhere is a click on a real link (modified clicks, middle clicks and "Open in new tab" work). Its accessible name is "View project: <name>". Ticket 08's single screen-covering link replaces this on wide screens.
- **Coming back** relies on React Router's `ScrollRestoration`, already in `root.tsx`; a test guards it.
- **Summary:** the Scene shows the Story's summary from `en.md`/`fr.md`. Those run to two or three lines, longer than "one line"; a shorter tagline would need a new field.
- **Hero height (left open by 06):** the header now has a fixed height (`--header-height`, 4.25rem) and the hero fills the rest of the first screen, so the first Scene starts just below it.
- Two header tests now look for "Projects" inside the header, since "All projects" below the Scenes matched too.
