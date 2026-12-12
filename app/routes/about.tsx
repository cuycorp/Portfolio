// Who Francesca is, after nathalytorpoco.com/about. Its text: app/content/about.ts.
import { Footer } from '../components/Footer'
import { ABOUT, ABOUT_META } from '../content/about'
import photo from '../content/francesca-camarena.jpg'
import { pageMeta } from '../meta'
import type { Route } from './+types/about'

export const meta = ({ location }: Route.MetaArgs) =>
  pageMeta({ pathname: location.pathname, ...ABOUT_META })

/**
 * Her photo beside a large opening sentence and one paragraph, then her skills and
 * languages. Her history is in her CV. The page opens on the photo, so its title is only
 * for screen readers: the header shows which page this is.
 */
export default function AboutPage() {
  return (
    <>
      <main className="px-[4vw] pt-[5svh] md:pt-[9svh]">
        <h1 className="sr-only">About</h1>
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-16">
          <img src={photo} alt="Francesca Camarena, smiling, in a dark jacket" width={800} height={988} className="h-auto w-full rounded-[2.5rem]" />
          <div className="grid gap-6">
            <p className="text-2xl leading-snug font-semibold tracking-tight text-pretty lg:text-3xl">{ABOUT.opening}</p>
            <p className="text-lg leading-relaxed text-pretty text-muted">{ABOUT.summary}</p>
          </div>
        </div>
        <div className="mt-24 grid gap-20 md:mt-36 md:gap-28">
          <Part id="skills" heading="Skills">
            <ul className="flex flex-wrap gap-2">
              {ABOUT.skills.map((skill) => (
                <li key={skill} className="rounded-full border border-muted/40 px-3 py-1">
                  {skill}
                </li>
              ))}
            </ul>
          </Part>
          <Part id="languages" heading="Languages">
            <dl>
              {ABOUT.languages.map(({ name, level }) => (
                <div key={name} className="grid grid-cols-[3fr_2fr] border-b border-muted/40 py-4 first:pt-0">
                  <dt>{name}</dt>
                  <dd className="text-muted">{level}</dd>
                </div>
              ))}
            </dl>
          </Part>
        </div>
      </main>
      <Footer />
    </>
  )
}

/** A part of the page below the photo: its heading on the left, what it holds on the right. */
function Part({ id, heading, children }: { id: string; heading: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="grid gap-6 text-lg md:grid-cols-[1fr_1.8fr]">
      <h2 id={id} className="font-semibold">
        {heading}
      </h2>
      {children}
    </section>
  )
}
