import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Halftone } from '../halftone/Halftone'
import { type Paint, photo, placeholder } from '../halftone/halftone'
import { useLang } from '../i18n'
import type { ProjectView } from '../projects/content.server'
import { mediaSrc, projectPath, projectsPath } from '../projects/paths'

/** What a Scene shows of its Project, read from the Project's folder at build time. */
export type SceneProject = Pick<ProjectView, 'slug' | 'accent' | 'title' | 'summary' | 'scene' | 'textLang'>

const LABELS = {
  en: { view: 'View project', all: 'All projects' },
  fr: { view: 'Voir le projet', all: 'Tous les projets' },
} as const

/**
 * One Scene per Featured Project, each filling the screen: its picture on one side, and
 * its name, summary and "View project" link on the other. The picture starts on the
 * right and swaps sides each Scene. A link to every Project follows.
 *
 * Clicking anywhere on a Scene opens its Project: the "View project" link stretches an
 * invisible layer over the whole Scene, so every click on it is a click on a real link.
 * A modified click opens a new tab and a right click offers "Open link in new tab", as on
 * any link, and the keyboard and screen readers meet one link per Scene, with its name.
 */
export function Scenes({ projects }: { projects: SceneProject[] }) {
  const lang = useLang()
  const t = LABELS[lang]
  return (
    <>
      {projects.map((p, k) => {
        const pictureOnLeft = k % 2 === 1
        return (
          <section
            key={p.slug}
            aria-labelledby={`scene-${p.slug}`}
            style={{ '--accent': p.accent } as React.CSSProperties}
            className="group relative flex min-h-svh flex-col justify-center gap-8 px-[4vw] py-[8svh] md:h-svh md:px-[5vw] md:py-0"
          >
            <ScenePicture project={p} onLeft={pictureOnLeft} />
            <div
              lang={p.textLang === lang ? undefined : p.textLang}
              className={`grid gap-6 md:w-[34vw] ${pictureOnLeft ? 'md:ml-auto' : ''}`}
            >
              <h2 id={`scene-${p.slug}`} className="text-4xl leading-none font-semibold tracking-tight md:text-[clamp(2.2rem,4vw,4.4rem)]">
                {p.title}
              </h2>
              <p className="max-w-[36ch] text-lg leading-snug text-muted text-pretty md:text-[clamp(1.05rem,1.4vw,1.4rem)]">{p.summary}</p>
              <Link
                to={projectPath(lang, p.slug)}
                aria-label={`${t.view}: ${p.title}`}
                className="justify-self-start font-semibold underline decoration-(--accent) decoration-2 underline-offset-[0.3em] group-hover:decoration-4 after:absolute after:inset-0 md:text-[clamp(1rem,1.3vw,1.25rem)]"
              >
                {t.view}
              </Link>
            </div>
          </section>
        )
      })}
      <p className="px-[4vw] py-[16svh] text-center md:px-[5vw]">
        <Link to={projectsPath(lang)} className="text-2xl font-semibold underline decoration-2 underline-offset-[0.3em] md:text-3xl">
          {t.all} →
        </Link>
      </p>
    </>
  )
}

/** A Scene's picture, as a still halftone: above the text on phones, beside it on wider screens. */
function ScenePicture({ project, onLeft }: { project: SceneProject; onLeft: boolean }) {
  const paint = useScenePaint(project)
  return (
    <Halftone
      paint={paint}
      accent={project.accent}
      className={[
        'h-[42svh] w-full md:absolute md:top-[12svh] md:h-[70svh] md:w-[52vw]',
        onLeft ? 'md:left-[4vw]' : 'md:right-[4vw]',
      ].join(' ')}
    />
  )
}

/** The lettering of a placeholder picture: the site's headings. */
const PLACEHOLDER_FACE = { family: 'Instrument Sans', weight: 600 }

/**
 * How a Scene's picture paints itself, once what it needs has loaded: its photo, or the
 * placeholder's typeface. Until then, nothing. A photo that fails to load is replaced by
 * the placeholder.
 */
function useScenePaint({ slug, title, scene }: SceneProject): Paint | undefined {
  const [paint, setPaint] = useState<Paint>()
  useEffect(() => {
    let current = true
    const { family, weight } = PLACEHOLDER_FACE
    // Without its typeface (it failed to load), the lettering falls back to another.
    const lettered = () => document.fonts.load(`${weight} 1em "${family}"`).catch(() => {}).then(() => placeholder(title, family, weight))
    const loaded: Promise<Paint> = scene ? loadImage(mediaSrc(slug, scene)).then(photo, lettered) : lettered()
    // A function is stored as itself, not called as a state updater.
    loaded.then((p) => current && setPaint(() => p))
    return () => {
      current = false
    }
  }, [slug, title, scene])
  return paint
}

function loadImage(src: string): Promise<HTMLImageElement> {
  const img = new Image()
  img.src = src
  return img.decode().then(() => img)
}
