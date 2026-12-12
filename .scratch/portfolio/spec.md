# Portfolio website

Status: ready-for-agent

Vocabulary follows `GLOSSARY.md`. The stack follows ADR-0001. The design was settled by a prototype, kept on the branch `prototype/hero-scenes`: port its settled algorithms (the halftone dot engine, the neighbour pairing, the scroll-driven morph, the word-width measurement) with their settings, and drop everything that served the exploration: the variants B and C, the other font sets, the Tune panel, settings in the address bar, and its home-made router.

## Problem Statement

Francesca is applying for robotics and software engineering jobs. A CV lists past work but cannot show it: the machine, the interface, the decisions behind them. Recruiters skim for seconds and need to see the field at once. Hiring managers want evidence of engineering depth, from problem to result. There is nowhere to send either of them, in English or in French, and no simple way to add new Projects as they are finished.

## Solution

A fast, memorable website in English and French.

It opens on "Francesca Camarena." followed by a word that keeps changing: Robotics, Automation, Software. Scrolling leads through one Scene per Featured Project, where thousands of halftone dots rearrange themselves from one Project's picture into the next. Clicking a Scene opens that Project's page, which tells its Story from problem to results. The rest of the homepage covers About, Experience and Education, and ends with a way to get in touch.

Francesca adds a Project by adding a folder of text and images. Publishing is automatic.

## User Stories

### First impression

1. As a recruiter, I want to see Francesca's name and field as soon as the page opens, so that I know within seconds whether this candidate fits my role.
2. As a recruiter, I want the changing word to show Robotics, Automation and Software, each in a different typeface, so that I grasp the candidate's range and remember the page.
3. As a visitor, I want the name to stay still while the word changes, so that the headline is comfortable to read.
4. As a French-speaking visitor, I want the words to be Robotique, Automatisation and Logiciel, so that the headline makes sense to me.
5. As a screen-reader user, I want to hear the name and all three words once, so that a changing headline does not keep interrupting me.

### Scenes

6. As a visitor, I want each Featured Project to fill the screen as a Scene, so that each one makes an impression.
7. As a visitor, I want the dots to rearrange from one Project's picture into the next as I scroll, so that moving through the Projects is memorable.
8. As a visitor, I want scrolling back up to reverse the morph, so that the page always matches where I am.
9. As a visitor, I want each Scene to rest before the next morph starts, so that I have time to read it.
10. As a visitor with a mouse, I want the dots to move away from my cursor, so that the page feels alive.
11. As a visitor, I want each Scene to show the Project's name and a one-line summary beside the picture, so that I know what I am looking at.
12. As a visitor, I want each Scene tinted in its Project's Accent Colour, so that I can tell the Projects apart.
13. As a visitor, I want to click anywhere on a Scene to open that Project, so that I do not have to aim for a small link.
14. As a visitor in the middle of a morph, I want my click to open the Project whose picture is showing, so that I never land on the wrong one.
15. As a keyboard or screen-reader user, I want a real "View project" link in every Scene, so that I can open Projects too.
16. As a visitor, I want to open a Project in a new tab with a modified click, so that I can keep my place.
17. As a visitor returning from a Project, I want to land on the Scene I left, so that I do not have to scroll again.

### Project pages

18. As a hiring manager, I want each Project on its own page with its own address, so that I can share it with colleagues.
19. As a recruiter, I want Role, Tools, Team and Year near the top, so that I can judge relevance without reading everything.
20. As a hiring manager, I want Links to the code or demo when there are any, so that I can check the work myself.
21. As a recruiter, I want a one-sentence summary and a "TL;DR" link to the results, so that I can skip to the outcome.
22. As a hiring manager, I want every Story in the same order (Problem, Constraints, Design, Build, Testing, Results), so that I can compare Projects.
23. As a hiring manager, I want text and images alternating from side to side, so that a long Story stays readable.
24. As a visitor, I want sections with no content to be left out, so that I never see empty headings or placeholders.
25. As a visitor, I want a gallery after the results, so that I can look at the finished work.
26. As a visitor, I want short silent looping videos as well as images, so that I can see machines moving.
27. As a visitor, I want previous and next Project links at the end, so that I can keep exploring.
28. As a visitor, I want Francesca's name in the header to lead to the top of the homepage, so that I can start again.
29. (Withdrawn 2026-12-10: Francesca dropped the Project index as redundant with the Scenes. A Project that is not Featured is reached through the previous and next links of the Project pages.)

### Background and contact

30. As a recruiter, I want an About page with a photo, one paragraph, skills and languages, so that I get a sense of the person.
31. (Withdrawn 2026-12-11: Francesca keeps her history in her CV; the homepage has About only.)
32. (Withdrawn 2026-12-11: Francesca keeps her history in her CV; the homepage has About only.)
33. (Withdrawn 2026-12-11: Francesca keeps her history in her CV; the homepage has About only.)
34. As a recruiter, I want to open the CV, so that I can file it or forward it. (Changed 2026-12-12: Francesca has one CV, in English. The French page links to it as "CV (en anglais)".)
35. As a recruiter, I want to send a message from a form on the Contact page, so that I can get in touch without leaving the site.
36. As a recruiter, I want a clear confirmation once my message is sent, so that I know it arrived.
37. As a recruiter whose message fails to send, I want to keep what I wrote and be offered an email link, so that I do not lose it.
38. As a recruiter, I want links to the CV, LinkedIn, GitHub and email, and the city, beside the form, so that I can choose how to get in touch.
39. As Francesca, I want spam kept out of my messages, so that I only read real ones.
40. As Francesca, I want my phone number to appear nowhere on the site, including inside the CV files, so that I do not get spam calls.

### Language and look

41. As a visitor, I want English by default, so that the page works for most employers.
42. As a French-speaking visitor, I want to switch to French and stay on the same page, so that I do not lose my place.
43. As a French-speaking visitor, I want English text wherever a translation is missing, so that no page is blank or broken.
44. As a visitor, I want the site to look the same whatever my system's light or dark setting, so that everyone sees its one, deliberate look: Night, light lettering on near-black.
45. (Withdrawn 2026-12-09: there is no Day theme to choose, see "Colours".)
46. (Withdrawn 2026-12-09: with one theme, no wrong theme can flash.)
47. (Withdrawn 2026-12-09: Day, ink dots on off-white, was dropped.)

### Navigation and devices

48. As a visitor, I want a header with About, Contact, the time in Paris and the language, so that I can reach her quickly. (Changed 2026-12-12 by Francesca, after nathalytorpoco.com: Projects and CV left the header.)
49. As a phone visitor, I want the whole header to fit my screen, so that nothing hides behind a menu. (Changed 2026-12-12: with two links left, the menu button is gone.)
50. As a phone visitor, I want still halftone pictures instead of morphing dots, so that the page is smooth and saves battery.
51. As a keyboard user, I want to see what is focused and reach everything, so that I can use the site without a mouse.
52. As a visitor with a slow computer, I want the Scenes to stay smooth, so that the site does not feel broken.

### Sharing and reliability

53. As a recruiter, I want a link pasted into LinkedIn or chat to show that page's own title and summary, so that my colleagues know what it is.
54. As a visitor, I want every address to work when opened directly, so that shared links never fail.
55. As a visitor who follows a bad link, I want a helpful "not found" page, so that I can still reach the Projects.
56. As a search engine, I want each page's text in its HTML in both languages, so that the site can be found.

### Running the site

57. As Francesca, I want to add a Project by adding one folder, so that the portfolio grows without code changes.
58. As Francesca, I want to mark a Project as Featured and set its order, so that I choose what the homepage shows.
59. As Francesca, I want the build to fail with a clear message if a Project's details are wrong, so that mistakes never go live.
60. As Francesca, I want every change on the main branch tested and published automatically, so that updating is effortless.
61. As Francesca, I want a failing test to stop publication, so that a broken site never replaces a working one.
62. As Francesca, I want visitor counts without cookies, so that I know whether employers look without needing a cookie banner.
63. As Francesca, I want to add my own domain later without a rewrite, so that I can start for free.

## Implementation Decisions

### Stack and publishing

- React, TypeScript, Vite and Tailwind CSS, prerendered to one HTML file per page and language, on GitHub Pages (ADR-0001). React Router handles routes.
- **GSAP:** ADR-0001 names it, but the prototype's scroll morph did not need it. Do not install it until a ticket does.
- The site first lives under a sub-path, because the repository is not named after the account. Every link, image and font must respect a configurable base path, so that a custom domain later is a settings change.
- Pushing to the main branch builds, tests, then publishes. Any failure stops publication.
- GoatCounter counts visits. Fonts are self-hosted and free.

### Routes and languages

- Every page exists under an English and a French prefix: homepage and one page per Project (no Project index: Francesca's decision, 2026-12-10). The bare root leads to English.
- The language switch goes to the same page in the other language.
- A missing French text falls back to English, per Project.
- Each page has its own title, description, link preview, and pointer to its other-language version.

### Homepage

Order: hero, Scenes, footer. About and Contact are pages of their own (`/en/about/`, `/en/contact/`), after nathalytorpoco.com (Francesca's decision, 2026-12-12). Header, after nathalytorpoco.com (Francesca's decision, 2026-12-12): name, About above Contact, Paris above the time there, EN/FR. The CV and LinkedIn are linked from Contact only. (Francesca's decision, 2026-12-11: Experience and Education, built in ticket 09, were dropped, as her CV has them; About is her photo, one paragraph condensed from her own text, skills and languages.)

### Hero (settled by the prototype: variant A, "Toolpath")

| Text | Typeface |
|---|---|
| Francesca Camarena. | Instrument Sans, weight 600 |
| Robotics / Robotique | Monoton |
| Automation / Automatisation | Tourney, weight 700 |
| Software / Logiciel | Sixtyfour |

- Name and word share one centred line. On phones the word sits centred below the name.
- The word changes every 1.1 s, rolling up over 0.5 s.
- The name must not move when the word changes: reserve the average width of the three words.

### Scenes (settled by the prototype: variant A)

- Order and Accent Colours: Robot Playground `#FF6A2B`, Textile Inspection `#4F5BFF`, Tokenscope `#1ED98A`.
- One fixed full-screen canvas sits behind the text, over a sparse drifting starfield. It draws with WebGL, and with stamped dots (copies of a pre-drawn circle) where a browser has no WebGL (Francesca's decision, 2026-12-11: the prototype's 2D curves ran at 2 fps on her 2.2× laptop screen, stamps at 16). The picture starts on the right and swaps sides each Scene. The text scrolls past on the other side.
- **Pictures:** each Scene is drawn from the picture at the top of its Project's page, so a visitor who opens a Scene finds the same picture (Francesca's decision, 2026-12-11). Textile Inspection: the camera on its machine. Tokenscope: its cost bar chart. Robot Playground: a drawn robot beside a simplified Devices screen. A Project without a picture, or whose top is a video, gets a generated placeholder (the Project name in large letters over an accent-coloured shape).
- **Colours:** the site has one look, Night: light lettering and accent-tinted dots on near-black, whatever the visitor's system prefers. For photos, bright areas get the big dots. (Francesca's decision, 2026-12-09: the Day theme and its switch were dropped. The prototype's Day branches need not be ported.)
- **The morph is a pure function of one number**, from the prototype: `p` is 0 at the hero, 1 to N at each Scene, and N+1 after the last. Scroll position alone sets `p`, which is what makes it reversible.
- **Pairing:** all pictures are padded to the same number of dots. Dots pair with neighbours by sorting both pictures along a Z-order curve, so they travel short distances and leave almost together (12% stagger).

| Setting | Value |
|---|---|
| Dot spacing | 5 px, in staggered rows |
| Dot size | Largest radius is 0.33 × spacing; a dot's area follows brightness |
| Cursor push | Up to 40 px, within 130 px of the cursor |
| Scroll | Follows the scrollbar with a slight glide that is the same at any frame rate |
| Rest | The first and last 15% of the scroll between two Scenes |
| Scene height | On wide screens, 1.5 screens, with the text pinned mid-screen for the extra half: it holds still while the dots rest, as in the prototype (dropped in the port, restored 2026-12-11 after the dots trailed the text) |

- **Speed:** these settings make about 16,000 dots. Drawing each colour as one huge path ran at 4 fps; drawing circles in groups of 64 ran at 31 to 52 fps in a headless browser. On a 2.2× laptop screen with built-in graphics, the curves fell to 2 fps: the graphics card, not the dots' movement, was the limit, hence WebGL. Aim for 60 fps on a typical laptop and never below 30. If a machine cannot keep up, use fewer dots. Stop drawing when the Scenes or the tab are out of view.
- **Clicking:** one link covers the screen and always targets the Project whose dots are showing. One link per section was rejected, because a section's position and the visible picture disagree mid-scroll. The hero and later sections are not covered. Each Scene also has a visible "View project" link, which is the accessible one.

### Contact page (after nathalytorpoco.com/contact)

- Links on the left (CV, LinkedIn, GitHub), beside the form; heading, a short introduction and the form on the right (name, email, message, all required). On phones: heading, introduction, links in a row, form.
- The homepage, About and Contact share a footer: name with year and city, "Send an email" (to the Contact page, Francesca's decision, 2026-12-12), and "Francesca Camarena" in halftone dots across the full width.
- The email link offered when the form fails writes to cuycorp@gmail.com (Francesca's choice, 2026-12-11). The name's dots are in Robot Playground's Accent Colour, as in the prototype.
- The last Scene's dots are gone by the time the page ends, so they never sit behind the footer.
- GitHub Pages cannot receive a form, so it posts to Francesca's form on Formspree, https://formspree.io/f/mjyryqkq (Francesca's decision, 2026-12-12; `issues/01`), which emails her each message. Without JavaScript the browser posts it directly.
- The form shows sending, sent and failed states. A failure keeps the visitor's text and offers the email link. A hidden decoy field filters out spam bots.

### Phones and motion

- Below 760 px wide, each Scene shows a still halftone with no morph and no cursor push.
- There is no special behaviour for visitors whose system asks for reduced motion (Francesca's decision).

### Project page

1. Header: name (to the top of the homepage), and a link back to the Scenes.
2. Its picture (the one its Scene is drawn from) or video, whole and rounded: never cropped, at most three quarters of the screen tall, never enlarged past its own size.
3. Metadata columns: Role, Tools, Team, Year, plus Company or School and Links when present.
4. Project name, summary, and a TL;DR link to the results.
5. Story sections, text and image alternating sides. One column on phones.
6. Results, then the gallery.
7. Back to top, previous and next Project (wrapping around).

The page uses its Project's Accent Colour for highlights, never for body text, because the colours lack contrast on some backgrounds.

### Content

- One folder per Project holds typed metadata, English text, optional French text, and media. The folder's name is its address.
- Metadata: Accent Colour, whether it is Featured, order, Role, Tools, Team, Year, optional Company or School, optional Links, and one picture (or video) heading its page, which its Scene is drawn from too.
- Text is Markdown: a title, a summary, and Story sections as headings. The summary is required, and every other section may be omitted. An unknown heading, missing summary or invalid metadata fails the build and names the file.
- Adding a Project requires no code change.
- The About text is typed content in both languages.

### Facts for the first version

| Project | Role | Team | Year | Links |
|---|---|---|---|---|
| Robot Playground | Solo | 1 | 2026–present (from its repository, 2026-12-10) | Its GitHub repository, `cuycorp/RobotPlayground` |
| Textile Inspection | System design and lead | 3 | 2021–2022, Creditex (Francesca's correction, 2026-12-10; her CV of 2026-12-12 agrees) | None |
| Tokenscope | Frontend, backend, UI design | 5 (from the repository's team table; confirmed by Francesca 2026-12-10) | 2026–present, École 42 | The team's GitHub repository, `lynyam/tokenscope` |

- (Withdrawn 2026-12-11 with the sections: the facts below stay in the CV.)
- **Experience:** Management Solutions, UN World Food Programme, Andes Technology, Creditex (from the CV). Creditex is dated **2021–2022**, both on the site and in the CV files (Francesca's correction, 2026-12-10).
- **Education:** École 42 (2024–now), Pontifical Catholic University of Peru (2017–2022), Newton College IB Diploma (2015–2016).
- **Honors:** Harvard Model UN honourable mention (2013); "Selected for a half scholarship to United World College, India: one of 500 applicants chosen across Peru" (2015).
- The agent drafts all text in both languages from the CV, the interview and the prototype's draft Stories. It must not invent facts: a section without facts is omitted. Francesca reviews the text before it goes live.

## Testing Decisions

- **One seam, agreed with Francesca: the finished site.** Tests run the production build, serve it as GitHub Pages would (including the sub-path), and use it in a real browser with Playwright, as a visitor would.
- A good test describes what a visitor can see or do, such as "clicking the second Scene opens Textile Inspection". It never refers to components, state, or drawing code, so a rewrite that behaves the same keeps every test passing.
- There are no component tests and no tests of the dot maths. The canvas is decorative: tests check where a click leads, not pixels. Francesca judges the look by eye.

What to cover:

- **Every page** in both languages opens directly by its address, with no console errors, and has its title, description and main text with JavaScript turned off.
- **Scenes:** appear in order; a click on each opens the right Project, including straight after a morph; coming back lands on the same Scene; "View project" works by keyboard.
- **Hero:** shows the name; the word changes; the name does not move.
- **Language:** switching keeps the same page; missing French falls back to English.
- **Look:** Night on both a light and a dark system.
- **Phones:** Scenes are still; no sideways scrolling; the whole header shows.
- **Contact:** required fields are enforced; success and failure are both shown, and a failure keeps the text. The form service is always faked, so tests never send real messages.
- **Project pages:** sections in order, empty ones absent, previous and next wrap around.
- **CV:** the link opens the real file, marked as English in both languages.
- **Content errors:** building with a deliberately broken Project fails and names the file. This uses the same seam, since the build is its first half.
- **Adding a Project:** building with an extra Project folder gives it its own page in both languages.

Prior art: none in the codebase yet. This suite sets the pattern.

## Out of Scope

- The prototype's variants B and C, its other font sets, and its Tune panel.
- Spanish.
- A blog, a CMS, or a search.
- Special behaviour for reduced-motion settings.
- 3D CAD viewers.
- Experience, Education and Honors sections: Francesca's CV has them (2026-12-11).
- A custom domain (the site only has to be ready for one).
- Projects beyond the first three.
- The "Modern Robot Learning" project on the CV, which is separate from Robot Playground.

## Further Notes

### Needed from Francesca

Francesca will supply these in a later session. None of this blocks building. The first item blocks publishing.

- (Supplied 2026-12-12: one CV, in English, without the phone number. There is no French one.)
- ~~A photo for About.~~ Supplied 2026-12-11.
- Robot Playground: photos or videos of the arms, and its Build, Testing and Results once they exist. (Year, tools, links and the first Story sections came from its repository on 2026-12-10, ticket 05.)
- Tokenscope: a review of the Story drafted from the team's repository (ticket 05).
- Textile Inspection: the Problem, Constraints and Testing sections.
- A GoatCounter account. (LinkedIn address and Formspree form: supplied 2026-12-12.)

### Privacy

- **Never commit the raw media folder as a whole.** It holds someone else's internship report with their contact details, and a CV with a phone number. Copy chosen photos one at a time, with location data stripped. Files stay in git's history even after deletion.
- Do not use that report as a source for the Textile Inspection Story unless Francesca confirms its author agrees.
- (Francesca's decision, 2026-12-10.) The report may be used as background only: to understand the system, described as the team's work. What Francesca did herself comes only from her CV. Its author, his contact details and his weekly tasks never appear on the site.
- The Textile Inspection demo video was uploaded by a classmate. Only pictures without people's faces are published, whether photos or frames from the video (Francesca's decision, 2026-12-10).
