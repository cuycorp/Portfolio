# 06: Hero

**What to build:** the homepage opens on "Francesca Camarena." followed by a word that keeps changing (Robotics, Automation, Software, or Robotique, Automatisation, Logiciel in French), each word in its own typeface. The name stays still while the word changes.

**Blocked by:** 02

**Status:** ready-for-agent

Spec: "Hero (settled by the prototype: variant A, 'Toolpath')". Port the word-width measurement and the roll from the prototype on the branch `prototype/hero-scenes`; drop the other font sets, the swap and type modes, and the Tune settings.

- [ ] Typefaces, self-hosted: Instrument Sans 600 for the name; Monoton, Tourney 700 and Sixtyfour for the three words, scaled so they look the same size.
- [ ] Name and word share one centred line; on phones the word sits centred below the name.
- [ ] The word changes every 1.1 s, rolling up over 0.5 s.
- [ ] The name does not move when the word changes: the line reserves the average width of the three words, re-measured once fonts load.
- [ ] A screen reader hears the name and all three words once, not every change.
- [ ] Tests: the name is shown; the word changes; the name's position does not change between words; the accessible text contains all three words in each language.
