# 09: About, Experience and Education

**What to build:** after the Scenes and the link to all Projects, the homepage gives a sense of the person and their history: About, an Experience timeline, and an Education timeline ending with Honors, in both languages.

**Blocked by:** 03

**Status:** ready-for-agent

Spec: "Background and contact" user stories, "Content", "Facts for the first version".

- [ ] About: a photo (a placeholder until Francesca supplies one), a short paragraph, skills and languages.
- [ ] Experience timeline, each with company, dates and key contributions: Management Solutions, UN World Food Programme, Andes Technology, Creditex. Creditex is dated 2021–2022, not the CV’s 2019–2020 (Francesca’s correction, 2026-12-10).
- [ ] Education timeline: École 42 (2024–now), Pontifical Catholic University of Peru (2017–2022), Newton College IB Diploma (2015–2016).
- [ ] Honors listed after Education, visibly separate from it: Harvard Model UN honourable mention (2013); "Selected for a half scholarship to United World College, India: one of 500 applicants chosen across Peru" (2015).
- [ ] Experience, Education and Honors are typed content in both languages. Entries do not link to Projects.
- [ ] Text drafted from the CV (in the git-ignored raw media folder, only in Francesca's main checkout) without inventing facts. Never copy the phone number anywhere.
- [ ] The header gains About and Education links that scroll to these sections, from any page.
- [ ] Tests: the three sections appear in both languages with JavaScript off; the header links reach them from a Project page.

## Comments

**2026-12-09, Francesca's own About text.** Use it for the About paragraph, edited lightly for length and English ("planified" → "planned", "Ecole 42" → "École 42"), and translate it for French. The homepage's link-preview description was condensed from it.

> I’m a mechatronics engineer building at the intersection of robotics, software, and AI. My background spans automation, consulting, and innovation projects, where I learned to approach complex systems from both a technical and user-centered perspective.
>
> I’m building a modern robot learning platform, and a collaborative platform that seeks to help engineering teams understand their LLM spending and optimize its usage. I’m particularly interested in robot learning, sim-to-real deployment, and building systems that can move from experimentation to reliable execution in the real world.
>
> My engineering background taught me to understand systems deeply, leverage the state of the art, and design planified solutions. Software and robotics have taught me to execute, deploy, and use failure as feedback. I enjoy working on technical problems while collaborating with people from different backgrounds. I’ve learned through my education in Ecole 42 and open-source communities how much further a project can go when knowledge and complementary skills are shared.
>
> Now I’m living in Paris, building in the software and embodied AI space and continuously learning along the way.

**2026-12-11, drafting choices for Francesca's review** (text in `app/content/background.ts`):

- Experience runs most recent first, so Creditex (2021–2022, corrected) comes before Andes Technology (2020–2021), not after it as on the CV.
- The CV dates the WFP internship "2022" and gives no city, so the site shows neither month nor city for it.
- Each role keeps three or four of the CV's bullets, shortened. Left out from Management Solutions: the covenant-clause catalog, and the Bitbucket set-up and PySpark refactoring.
- École 42 is placed in "France", as on the CV. The PUCP degree stays "BSc" in French too, since a French *licence* would undersell it: to confirm.
- The UWC honor uses the ticket's wording and year (2015), not the CV's (2018). "Honorable mention" follows the site's American "Honors".
- Skills are the CV's "Programming" list; its "Fields of Interest" are left out.
- About keeps all four of Francesca's paragraphs, lightly edited; nothing of hers is dropped.

**2026-12-11, Francesca's decision after seeing it.** Only About stays: her photo (`media/profile_picture.jpg`, copied without metadata), one paragraph condensed from her text, skills and languages. Experience, Education and Honors are removed, as her CV has them, and so is the header's Education link. The drafting notes above are kept for the record. Same day: each Project page now opens on the picture its Scene is drawn from (`hero` in project.json; the separate `scene` field is gone).
