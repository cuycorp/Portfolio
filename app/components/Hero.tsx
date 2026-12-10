import '@fontsource/monoton/latin-400.css'
import '@fontsource/tourney/latin-700.css'
import '@fontsource/sixtyfour/latin-400.css'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { HERO_WORDS } from '../content/home'
import { useLang } from '../i18n'

/**
 * Each word's typeface, in the order of HERO_WORDS (the prototype's "Toolpath" set: drawn
 * by machines). `scale` evens out typefaces that draw small or large at the same size.
 */
const FACES = [
  { family: 'Monoton', weight: 400, scale: 0.95 },
  { family: 'Tourney', weight: 700, scale: 1.1 },
  { family: 'Sixtyfour', weight: 400, scale: 0.68 },
] as const

/** How long each word stays before the next rolls up (the roll itself lasts 0.5 s, in app.css). */
const WORD_MS = 1100

/**
 * The homepage's opening line: "Francesca Camarena." and a word that keeps changing.
 * On wide screens both share one centred line; below 760px the word sits under the name.
 *
 * Screen readers hear the name and all three words once, from a hidden sentence: the
 * changing word itself is hidden from them, so they are not told every change.
 */
export function Hero() {
  const lang = useLang()
  const words = HERO_WORDS[lang]
  const i = useWordIndex()
  const { slotWidth, ruler } = useMeanWordWidth(words)

  return (
    <section className="grid min-h-[85svh] place-items-center overflow-hidden px-[4vw]">
      <h1 className="relative flex flex-col items-center text-[10vw] leading-[1.3] font-semibold md:h-[1.3em] md:flex-row md:items-baseline md:gap-[0.14em] md:text-[4.7vw]">
        <span className="tracking-[-0.045em] whitespace-nowrap">Francesca Camarena.</span>
        <span className="sr-only">{words.join(', ')}</span>
        <span
          aria-hidden
          className="min-h-[1.4em] whitespace-nowrap md:min-h-0 md:w-(--slot)"
          style={slotWidth ? ({ '--slot': `${slotWidth}px` } as React.CSSProperties) : undefined}
        >
          <Word key={i} i={i} text={words[i]} roll data-testid="hero-word" />
        </span>
        {ruler}
      </h1>
    </section>
  )
}

function Word({ i, text, roll, ...rest }: { i: number; text: string; roll?: boolean; 'data-testid'?: string }) {
  const face = FACES[i]
  return (
    <span
      {...rest}
      className={`inline-block leading-none whitespace-nowrap ${roll ? 'animate-roll' : ''}`}
      style={{ fontFamily: `"${face.family}"`, fontWeight: face.weight, fontSize: `${face.scale}em` }}
    >
      {text}
    </span>
  )
}

/** Which word shows: 0, 1, 2, 0, … one step every WORD_MS. */
function useWordIndex() {
  const [n, setN] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setN((v) => (v + 1) % FACES.length), WORD_MS)
    return () => clearInterval(id)
  }, [])
  return n
}

/**
 * The average width of the three words, measured on an invisible copy of all three.
 * Reserving it keeps the line centred without the name sliding left and right at every
 * change. A ResizeObserver re-measures when a typeface finishes loading, since that
 * changes the words' widths.
 */
function useMeanWordWidth(words: readonly string[]) {
  const ref = useRef<HTMLSpanElement>(null)
  const [slotWidth, setSlotWidth] = useState(0)
  useLayoutEffect(() => {
    const el = ref.current!
    const measure = () => {
      const widths = [...el.children].map((c) => c.getBoundingClientRect().width)
      setSlotWidth(widths.reduce((a, b) => a + b, 0) / widths.length)
    }
    measure()
    const observer = new ResizeObserver(measure)
    for (const c of el.children) observer.observe(c)
    return () => observer.disconnect()
  }, [words])
  const ruler = (
    <span ref={ref} aria-hidden className="pointer-events-none invisible absolute top-0 left-0 grid justify-items-start">
      {words.map((w, k) => (
        <Word key={k} i={k} text={w} />
      ))}
    </span>
  )
  return { slotWidth, ruler }
}
