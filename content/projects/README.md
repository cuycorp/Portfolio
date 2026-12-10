# Projects

Each folder here is one Project, and its name is the Project's address:
`textile-inspection/` becomes `/en/projects/textile-inspection/` and `/fr/projects/textile-inspection/`.
Adding a folder adds the Project to the index and gives it its own pages; no code changes.

A folder holds:

- **`project.json`**: the metadata.

  | Field | What it is |
  |---|---|
  | `accent` | The Accent Colour, like `"#4F5BFF"` |
  | `featured` | `true` to show it as a Scene on the homepage |
  | `order` | Its place among the Projects: 1 comes first. Each number once. |
  | `role`, `year` | Text |
  | `tools` | A list of texts |
  | `team` | How many people, counting Francesca |
  | `company` or `school` | Optional text, one or the other |
  | `links` | Optional: `[{ "label": "Code", "url": "https://…" }]` |
  | `hero` | The big picture at the top: `{ "file": "photo.jpg", "alt": "what it shows" }` |
  | `scene` | The picture its Scene is drawn from, a file name |

  Any text can be the same in both languages (`"Python"`) or written per language
  (`{ "en": "Machine vision", "fr": "Vision industrielle" }`). The French may be left out.

- **`en.md`**: the Story in English. It starts with the title as a `# ` heading, then the
  summary in one paragraph. Then come the sections, as `## ` headings:
  Problem, Constraints, Design, Build, Testing, Results. Any section can be left out, and
  the page always shows them in that order. An image on a line of its own,
  `![what it shows](photo.jpg)`, appears beside its section's text. Several images,
  one per line, appear together in a grid, in the order written.

- **`fr.md`**: the same in French, optional (the English is shown until it exists). Its
  headings are Problème, Contraintes, Conception, Réalisation, Tests, Résultats.

- **The media files** named above. Strip location data from photos before adding them,
  and keep them under about 2000 pixels on their longest side.

A mistake (an unknown heading, a missing summary, a wrong field, a missing file) stops the
build with a message naming the file.
