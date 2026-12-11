# 08: Morphing Scenes

**What to build:** on screens 760 px wide and up, the Scenes come alive: thousands of halftone dots rearrange from one Project's picture into the next as the visitor scrolls, reverse when they scroll back, rest at each Scene, and move away from the mouse cursor. A click always opens the Project whose picture is showing.

**Blocked by:** 06, 07

**Status:** ready-for-agent

Spec: "Scenes (settled by the prototype: variant A)". Port the prototype's dot engine, neighbour pairing and scroll-to-`p` mapping from the branch `prototype/hero-scenes`, with the settings above; drop the variants, the trigger morph, the other pairings, the Tune panel and the frame-rate readout.

- [ ] One fixed full-screen canvas (WebGL, stamped dots without it) behind the text, over a sparse drifting starfield.
- [ ] The morph is a pure function of one number `p`, set by scroll position alone: 0 at the hero, 1 to N at each Scene, N+1 after the last. That is what makes it reversible.
- [ ] Each Scene rests for the first and last 15% of the scroll between two Scenes.
- [ ] The scroll follows the scrollbar with a slight glide that is the same at any frame rate.
- [ ] All pictures are padded to the same number of dots. Dots pair with neighbours by sorting both pictures along a Z-order curve, and leave almost together (12% stagger).
- [ ] Cursor push: up to 40 px, within 130 px of a mouse cursor; none for touch.
- [ ] One link covers the screen during the Scenes and always targets the Project whose dots are showing. The hero and later sections are not covered. The visible "View project" links remain the accessible ones.
- [ ] The last Scene's dots are gone by the time the next section reaches mid-screen.
- [ ] Speed: aim for 60 fps on a typical laptop and never below 30; use fewer dots on a machine that cannot keep up. Stop drawing when the Scenes or the tab are out of view.
- [ ] No special behaviour for reduced-motion settings (Francesca's decision).
- [ ] Tests (no pixel checks): a click on each Scene opens the right Project, including straight after a morph; scrolling to a later Scene and back, then clicking, opens the earlier one; a click on the hero is not captured; no console errors.
