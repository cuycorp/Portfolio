# 07: Still Scenes

**What to build:** after the hero, each Featured Project fills the screen as a Scene: its picture as a still halftone tinted in its Accent Colour, its name, a one-line summary and a "View project" link. Clicking anywhere on a Scene opens that Project; coming back lands on the same Scene. A link to all Projects follows the Scenes. This is the final version on phones; ticket 08 adds the morph on larger screens.

**Blocked by:** 03, 05

**Status:** ready-for-agent

Spec: "Scenes (settled by the prototype: variant A)", "Phones and motion". Port the halftone sampling and the placeholder pictures from the prototype on the branch `prototype/hero-scenes`; drop variants B and C and the Tune settings.

- [ ] Scenes appear in the Featured order, one per Featured Project, read from the content folders.
- [ ] The picture starts on the right and swaps sides each Scene; the text sits on the other side.
- [ ] Pictures: Textile Inspection uses the photo of the camera on its machine; the others use the generated placeholder from ticket 05.
- [ ] Halftone: 5 px spacing in staggered rows; largest radius 0.33 × spacing; a dot's area follows brightness.
- [ ] Night: accent-tinted dots and light lettering on near-black, bright areas get the big dots. Day: accent dots and dark ink lettering on off-white, dark areas get the big dots.
- [ ] Clicking anywhere on a Scene opens its Project. Each Scene also has a real "View project" link, reachable by keyboard. A modified click opens a new tab.
- [ ] Returning from a Project lands on the Scene the visitor left.
- [ ] The halftone drawing can be reused for other pictures (ticket 10 draws Francesca's name with it).
- [ ] Below 760 px wide: no morph, no cursor push, now and after ticket 08.
- [ ] Tests: Scenes appear in order; a click on each opens the right Project; "View project" works by keyboard; going back lands on the same Scene; no sideways scrolling on a phone.
