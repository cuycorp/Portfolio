// Reads the Projects from their folders, at build time only. Each folder under
// PROJECTS_DIR is one Project, and its name is the Project's address:
//
//   project.json   metadata (see METADATA below)
//   story.md       the Story: a "# Title", a one-paragraph summary, then "## Section"
//                  headings from SECTION_HEADINGS, in any order
//   *.jpg, *.mp4…  media, referenced by file name from project.json and the Markdown
//
// Anything wrong throws a ContentError naming the file, which fails the build.
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import { marked, type Token, type Tokens } from 'marked'
import { z } from 'zod'
import { PROJECTS_DIR } from '../../site.config.ts'
import { IMAGE_EXTENSIONS, VIDEO_EXTENSIONS, fileNamed, isVideo } from './paths.ts'
import { SECTION_HEADINGS, SECTION_KEYS, type SectionKey } from './sections.ts'

export class ContentError extends Error {
  constructor(file: string, problem: string) {
    super(`${relative(process.cwd(), file)}: ${problem}`)
    this.name = 'ContentError'
  }
}

const Text = z.string().trim().min(1)

const list = (extensions: readonly string[]) => extensions.map((e) => `.${e}`).join(', ')

/** A picture or a short video in the folder: videos play silently, in a loop. */
const MediaFile = z
  .string()
  .regex(
    fileNamed([...IMAGE_EXTENSIONS, ...VIDEO_EXTENSIONS]),
    `must be the name of an image (${list(IMAGE_EXTENSIONS)}) or a video (${list(VIDEO_EXTENSIONS)}) in the folder`,
  )

/** A media file named in project.json, with what it shows. */
const MediaEntry = z.strictObject({ file: MediaFile, alt: Text })

const METADATA = z
  .strictObject({
    accent: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'must be a colour like "#4F5BFF"'),
    featured: z.boolean(),
    order: z.number().int(),
    role: Text,
    tools: z.array(Text).min(1),
    team: z.number().int().min(1),
    year: Text,
    company: Text.optional(),
    school: Text.optional(),
    links: z.array(z.strictObject({ label: Text, url: z.url() })).optional(),
    // The picture at the top of the Project's page, which its Scene is drawn from too, so a
    // visitor opening a Scene finds the same picture (Francesca's decision, 2026-12-11).
    // Without one, the Project is shown as a generated placeholder.
    hero: MediaEntry.optional(),
    gallery: z.array(MediaEntry).optional(),
  })
  .refine((m) => !(m.company && m.school), { message: 'give a company or a school, not both' })
type Metadata = z.infer<typeof METADATA>

/** A picture or a video, with what it shows. */
export type MediaItem = { file: string; alt: string }
export type Section = { key: SectionKey; html: string; media: MediaItem[] }
export type Story = { title: string; summary: string; sections: Section[] }

/** A Project as read from its folder. */
export type Project = { slug: string; dir: string; meta: Metadata; story: Story }

/** A Project as plain data, ready for a page. */
export type ProjectView = ReturnType<typeof viewOf>

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/

/** Every Project, in their chosen order. */
export function loadProjects(projectsDir = PROJECTS_DIR): Project[] {
  const root = resolve(projectsDir)
  if (!existsSync(root)) throw new ContentError(root, 'the Projects folder does not exist')
  const projects = readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => loadProject(join(root, entry.name)))
  const byOrder = new Map<number, string>()
  for (const p of projects) {
    const other = byOrder.get(p.meta.order)
    if (other) throw new ContentError(join(p.dir, 'project.json'), `"order" ${p.meta.order} is already used by ${other}`)
    byOrder.set(p.meta.order, p.slug)
  }
  return projects.sort((a, b) => a.meta.order - b.meta.order)
}

function loadProject(dir: string): Project {
  const slug = dir.split(/[/\\]/).pop()!
  if (!SLUG.test(slug)) {
    throw new ContentError(dir, 'a Project folder is its address: use lowercase letters, digits and hyphens, like "textile-inspection"')
  }
  const meta = readMetadata(join(dir, 'project.json'))
  const story = readStory(join(dir, 'story.md'))
  for (const file of mediaFiles({ meta, story })) {
    if (!existsSync(join(dir, file))) throw new ContentError(join(dir, file), 'this media file is used but missing')
  }
  return { slug, dir, meta, story }
}

function readMetadata(file: string): Metadata {
  if (!existsSync(file)) throw new ContentError(file, 'every Project needs one')
  let json: unknown
  try {
    json = JSON.parse(readFileSync(file, 'utf8'))
  } catch (e) {
    throw new ContentError(file, `not valid JSON (${(e as Error).message})`)
  }
  const parsed = METADATA.safeParse(json)
  if (!parsed.success) throw new ContentError(file, '\n' + z.prettifyError(parsed.error))
  return parsed.data
}

/** The media files a Project uses, each once. */
export function mediaFiles({ meta, story }: Pick<Project, 'meta' | 'story'>): string[] {
  const inText = story.sections.flatMap((s) => s.media.map((m) => m.file))
  const named = [meta.hero?.file, ...(meta.gallery ?? []).map((g) => g.file)].filter((f) => f !== undefined)
  return [...new Set([...named, ...inText])]
}

function readStory(file: string): Story {
  if (!existsSync(file)) throw new ContentError(file, 'every Project needs one')
  const fail = (problem: string) => new ContentError(file, problem)
  const tokens = marked.lexer(readFileSync(file, 'utf8')).filter((t) => t.type !== 'space')

  const first = tokens.shift()
  if (first?.type !== 'heading' || first.depth !== 1) throw fail('it must start with the title, as a "# " heading')
  const title = plainText(first.tokens)

  const intro = takeUntilSection(tokens)
  if (intro.length !== 1 || intro[0].type !== 'paragraph') {
    throw fail('after the title comes the summary: exactly one paragraph, before any "## " heading')
  }
  const summary = plainText((intro[0] as Tokens.Paragraph).tokens)

  const found = new Map<SectionKey, Section>()
  while (tokens.length > 0) {
    const heading = tokens.shift() as Tokens.Heading
    if (heading.depth === 1) throw fail(`there can be only one "# " title, but "# ${heading.text}" is a second one`)
    const key = SECTION_KEYS.find((k) => SECTION_HEADINGS[k].toLowerCase() === heading.text.trim().toLowerCase())
    if (!key) {
      throw fail(`unknown heading "## ${heading.text}". Story headings are: ${Object.values(SECTION_HEADINGS).join(', ')}`)
    }
    if (found.has(key)) throw fail(`the heading "## ${heading.text}" appears twice`)
    const section = readSection(key, takeUntilSection(tokens), fail)
    // A heading with nothing under it is an empty section: it is left out of the page.
    if (section.html || section.media.length > 0) found.set(key, section)
  }
  return { title, summary, sections: SECTION_KEYS.flatMap((k) => found.get(k) ?? []) }
}

/** Removes and returns the tokens before the next "#" or "##" heading. */
function takeUntilSection(tokens: Token[]): Token[] {
  const end = tokens.findIndex((t) => t.type === 'heading' && t.depth <= 2)
  return tokens.splice(0, end === -1 ? tokens.length : end)
}

/** A section's text, and the pictures and videos shown beside it: each one on a line of its own, in order. */
function readSection(key: SectionKey, body: Token[], fail: (problem: string) => Error): Section {
  const media: MediaItem[] = []
  const text = body.filter((token) => {
    // A paragraph of nothing but images, one per line, joins the images beside the text.
    const own = token.type === 'paragraph' ? token.tokens?.filter((t) => t.type !== 'br' && !(t.type === 'text' && !t.raw.trim())) : undefined
    if (!own?.length || !own.every((t) => t.type === 'image')) return true
    for (const { href, text: alt } of own as Tokens.Image[]) {
      if (!MediaFile.safeParse(href).success) throw fail(`the image "${href}" must be the name of an image or a video in the folder`)
      if (!alt.trim()) throw fail(`the image "${href}" needs a description: ![what it shows](${href})`)
      media.push({ file: href, alt: alt.trim() })
    }
    return false
  })
  marked.walkTokens(text, (t) => {
    if (t.type === 'image') throw fail(`in "${key}", put an image on a line of its own, where it is shown beside the text`)
  })
  return { key, html: marked.parser(text).trim(), media }
}

/** The words of some Markdown, without its markup: for titles, summaries and previews. */
function plainText(tokens: Token[] = []): string {
  return tokens
    .map((t) => ('tokens' in t && t.tokens ? plainText(t.tokens) : 'text' in t ? t.text : ''))
    .join('')
    .trim()
}

/** A Project as plain data, ready for a page. */
export function viewOf({ slug, meta, story }: Project) {
  return {
    slug,
    accent: meta.accent,
    role: meta.role,
    tools: meta.tools,
    team: meta.team,
    year: meta.year,
    company: meta.company,
    school: meta.school,
    links: meta.links ?? [],
    hero: meta.hero,
    // A Scene is drawn from a picture: a Project whose hero is a video gets the placeholder.
    scene: meta.hero && !isVideo(meta.hero.file) ? meta.hero.file : undefined,
    gallery: meta.gallery ?? [],
    ...story,
  }
}

/**
 * The Projects before and after this one, in their chosen order. The last one's next is
 * the first, and the first one's previous is the last. A Project with no other beside it
 * has none.
 */
export function neighboursOf(projects: Project[], slug: string) {
  const i = projects.findIndex((p) => p.slug === slug)
  if (i === -1 || projects.length < 2) return undefined
  const link = ({ slug, story }: Project) => ({ slug, title: story.title })
  return {
    previous: link(projects[(i - 1 + projects.length) % projects.length]),
    next: link(projects[(i + 1) % projects.length]),
  }
}
