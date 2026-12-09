# 04: Textile Inspection's page

**What to build:** the first Project, end to end. Francesca adds a Project by adding one folder of metadata, Markdown text and media; the build turns it into a Project page in both languages and an entry in the Project index. A mistake in a folder fails the build and names the file. Textile Inspection is the first folder, because it has the most real content.

**Blocked by:** 02

**Status:** ready-for-agent

Spec: "Project page", "Content" and "Facts for the first version". The prototype's draft Story for Textile Inspection is on the branch `prototype/hero-scenes`: read it for reference, rewrite rather than copy.

- [ ] One folder per Project: typed metadata, English text, optional French text, media. The folder's name is its address.
- [ ] Metadata: Accent Colour, whether it is Featured, order, Role, Tools, Team, Year, optional Company or School, optional Links, hero media, Scene picture.
- [ ] Text is Markdown: a title, a required summary, and Story sections as headings (Problem, Constraints, Design, Build, Testing, Results). Every section but the summary may be omitted.
- [ ] An unknown heading, a missing summary or invalid metadata fails the build with a message naming the file.
- [ ] Missing French text falls back to English, per Project.
- [ ] The page follows the spec's order: header with a link back to the homepage, large rounded hero, metadata columns, name, summary and a TL;DR link to the results, Story sections with text and image alternating sides (one column on phones), then Results.
- [ ] Empty sections are left out entirely: no empty headings, no placeholders, none of the prototype's questions for Francesca.
- [ ] The Accent Colour highlights the page but is never used for body text.
- [ ] The Project index lists every Project in both languages, and the header's Projects link leads to it.
- [ ] Each Project page has its own title, description and link preview.
- [ ] Textile Inspection content: facts from the spec's table; Design, Build and Results drafted in both languages from the CV and the prototype's draft. Problem, Constraints and Testing are omitted until Francesca supplies them. No invented facts.
- [ ] Photos: copy only the chosen ones, one at a time, from the raw media folder, with location data stripped. That folder is git-ignored and exists only in Francesca's main checkout. Never commit it whole, and never use the internship report in it as a source.
- [ ] Tests: the page opens in both languages; sections appear in order and empty ones are absent; French falls back to English; building with a deliberately broken Project fails and names the file; building with an extra Project folder makes it appear in the index with its own page. The test Projects are fixtures, never shipped.
