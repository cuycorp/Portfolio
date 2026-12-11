import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { Link } from 'react-router'
import { Halftone } from '../halftone/Halftone'
import { type Paint, photo, placeholder } from '../halftone/halftone'
import { useLang } from '../i18n'
import type { ProjectView } from '../projects/content.server'
import { SCENES_ID, mediaSrc, projectPath } from '../projects/paths'
import { SceneField } from './SceneField'

/** What a Scene shows of its Project, read from the Project's folder at build time. */
export type SceneProject = Pick<ProjectView, 'slug' | 'accent' | 'title' | 'summary' | 'scene' | 'textLang'>

const LABELS = {
  en: { view: 'View project' },
  fr: { view: 'Voir le projet' },
} as const

/**
 * One Scene per Featured Project, each filling the screen: its picture on one side, and
 * its name, summary and "View project" link on the other. The picture starts on the
 * right and swaps sides each Scene. The navigation's "Projects" leads here.
 *
 * Clicking anywhere on a Scene opens a Project through a real link, so modified clicks
 * open a new tab and a right click offers "Open link in new tab". The keyboard and screen
 * readers meet one link per Scene, its "View project", with the Project's name.
 *
 * - Below 760 px wide, each picture is a still halftone, and each "View project" link
 *   stretches an invisible layer over its whole Scene.
 * - From 760 px, the pictures are one morph that follows the scroll (SceneField), and one
 *   link covers the Scenes, opening the Project whose picture is showing: mid-scroll, a
 *   Scene's position and the picture on screen disagree. It covers neither the hero nor
 *   what follows, and is hidden from the keyboard and screen readers, which have the
 *   "View project" links.
 */
export function Scenes({ projects }: { projects: SceneProject[] }) {
  const lang = useLang()
  const t = LABELS[lang]
  const wide = useWide()
  const paints = useScenePaints(projects)
  const pictures = useMemo(() => projects.map((p, k) => ({ paint: paints[k], accent: p.accent })), [projects, paints])
  const [showing, setShowing] = useState(0)
  const area = useRef<HTMLDivElement>(null)
  // None while the page is leaving: React detaches it before the morph's last frame has run.
  const scenes = useCallback(() => [...(area.current?.querySelectorAll<HTMLElement>(':scope > section') ?? [])], [])
  const shown = projects[Math.min(showing, projects.length - 1)]

  return (
    <div ref={area} id={SCENES_ID} className="relative">
        {wide && shown && (
          <>
            <SceneField pictures={pictures} area={area} scenes={scenes} onShowing={setShowing} />
            <Link to={projectPath(lang, shown.slug)} tabIndex={-1} aria-hidden="true" data-cover className="absolute inset-0" />
          </>
        )}
        {projects.map((p, k) => {
          const pictureOnLeft = k % 2 === 1
          return (
            <section
              key={p.slug}
              aria-labelledby={`scene-${p.slug}`}
              style={{ '--accent': p.accent } as React.CSSProperties}
              className={[
                // Wide screens: a screen and a half tall, its text holding still in the
                // middle of the screen for the extra half, while the dots morph and rest.
                'group relative flex min-h-svh flex-col justify-center gap-8 px-[4vw] py-[8svh] md:block md:h-[150svh] md:px-[5vw] md:py-0',
                wide ? 'pointer-events-none' : '', // clicks reach the link covering the Scenes
              ].join(' ')}
            >
              {!wide && <StillPicture paint={paints[k]} accent={p.accent} onLeft={pictureOnLeft} />}
              <div
                lang={p.textLang === lang ? undefined : p.textLang}
                className={`grid gap-6 md:sticky md:top-0 md:h-svh md:w-[34vw] md:content-center ${pictureOnLeft ? 'md:ml-auto' : ''}`}
              >
                <h2 id={`scene-${p.slug}`} className="text-4xl leading-none font-semibold tracking-tight md:text-[clamp(2.2rem,4vw,4.4rem)]">
                  {p.title}
                </h2>
                <p className="max-w-[36ch] text-lg leading-snug text-muted text-pretty md:text-[clamp(1.05rem,1.4vw,1.4rem)]">{p.summary}</p>
                <Link
                  to={projectPath(lang, p.slug)}
                  aria-label={`${t.view}: ${p.title}`}
                  className={[
                    'justify-self-start font-semibold underline decoration-(--accent) decoration-2 underline-offset-[0.3em] md:text-[clamp(1rem,1.3vw,1.25rem)]',
                    wide
                      ? 'pointer-events-auto hover:decoration-4 [[data-cover]:hover~section_&]:decoration-4'
                      : 'group-hover:decoration-4 after:absolute after:inset-0',
                  ].join(' ')}
                >
                  {t.view}
                </Link>
              </div>
            </section>
          )
        })}
    </div>
  )
}

/** A Scene's picture as a still halftone, on screens too narrow for the morph: above the text. */
function StillPicture({ paint, accent, onLeft }: { paint?: Paint; accent: string; onLeft: boolean }) {
  return (
    <Halftone
      paint={paint}
      accent={accent}
      // The same box as the morph's pictures in SceneField.tsx, should a still picture
      // ever show on a wide screen: before the page's script runs, nothing paints it.
      className={[
        'h-[42svh] w-full md:absolute md:top-[12svh] md:h-[70svh] md:w-[52vw]',
        onLeft ? 'md:left-[4vw]' : 'md:right-[4vw]',
      ].join(' ')}
    />
  )
}

/** The width from which the Scenes morph: the site's `md` breakpoint (app.css). */
const WIDE = '(min-width: 47.5rem)'

/** Whether the screen is wide enough for the morph. Never, when the page is prerendered. */
function useWide() {
  return useSyncExternalStore(
    (changed) => {
      const query = matchMedia(WIDE)
      query.addEventListener('change', changed)
      return () => query.removeEventListener('change', changed)
    },
    () => matchMedia(WIDE).matches,
    () => false,
  )
}

/** The lettering of a placeholder picture: the site's headings. */
const PLACEHOLDER_FACE = { family: 'Instrument Sans', weight: 600 }

/**
 * How each Scene's picture paints itself, once what it needs has loaded: its photo, or
 * the placeholder's typeface. Until then, nothing. A photo that fails to load is replaced
 * by the placeholder.
 */
function useScenePaints(projects: SceneProject[]): (Paint | undefined)[] {
  const [paints, setPaints] = useState<(Paint | undefined)[]>([])
  useEffect(() => {
    let current = true
    setPaints([])
    projects.forEach((project, k) =>
      loadPaint(project).then((paint) => {
        if (current) setPaints((all) => Object.assign([...all], { [k]: paint }))
      }),
    )
    return () => {
      current = false
    }
  }, [projects])
  return paints
}

function loadPaint({ slug, title, scene }: SceneProject): Promise<Paint> {
  const { family, weight } = PLACEHOLDER_FACE
  // Without its typeface (it failed to load), the lettering falls back to another.
  const lettered = () => document.fonts.load(`${weight} 1em "${family}"`).catch(() => {}).then(() => placeholder(title, family, weight))
  return scene ? loadImage(mediaSrc(slug, scene)).then(photo, lettered) : lettered()
}

function loadImage(src: string): Promise<HTMLImageElement> {
  const img = new Image()
  img.src = src
  return img.decode().then(() => img)
}
