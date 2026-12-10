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
  | `hero` | Optional: the big picture or video at the top: `{ "file": "photo.jpg", "alt": "what it shows" }` |
  | `scene` | Optional: the picture its Scene is drawn from, a file name (a picture, not a video) |
  | `gallery` | Optional: pictures and videos shown after the Results, in order: `[{ "file": "clip.mp4", "alt": "what it shows" }]` |

  Until a Project has pictures, a placeholder stands in: its name in large letters over a
  shape in its Accent Colour. Without a `hero`, the placeholder heads its page and its entry
  in the index; without a `scene`, its Scene is drawn from the placeholder. A page with no
  gallery items has no gallery.

  Any text can be the same in both languages (`"Python"`) or written per language
  (`{ "en": "Machine vision", "fr": "Vision industrielle" }`). The French may be left out.

- **`en.md`**: the Story in English. It starts with the title as a `# ` heading, then the
  summary in one paragraph. Then come the sections, as `## ` headings:
  Problem, Constraints, Design, Build, Testing, Results. Any section can be left out, and
  the page always shows them in that order. An image on a line of its own,
  `![what it shows](photo.jpg)`, appears beside its section's text. Several images,
  one per line, appear together in a grid, in the order written. A video is written the
  same way: `![what it shows](clip.mp4)`.

- **`fr.md`**: the same in French, optional (the English is shown until it exists). Its
  headings are Problème, Contraintes, Conception, Réalisation, Tests, Résultats.

- **The media files** named above: pictures (`.jpg`, `.png`, `.webp`, `.avif`, `.gif`) and
  short videos (`.mp4` or `.webm`). Strip location data from photos before adding them,
  and keep them under about 2000 pixels on their longest side. Videos play like moving
  pictures: by themselves, silently, in a loop, inside the page, without controls. Keep them
  a few seconds long and a few megabytes at most, without sound, and save them as `.mp4`
  (H.264), which every browser plays. A link preview needs a picture, so a Project whose
  hero is a video or a placeholder is shared without one.

A mistake (an unknown heading, a missing summary, a wrong field, a missing file) stops the
build with a message naming the file.
