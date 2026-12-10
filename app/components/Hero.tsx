import '@fontsource/monoton/latin-400.css'
import '@fontsource/tourney/latin-700.css'
import '@fontsource/sixtyfour/latin-400.css'
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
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
  // Each word with its typeface, paired by position: HERO_WORDS and FACES both hold three.
  const words = useMemo(() => HERO_WORDS[lang].map((text, k) => ({ text, face: FACES[k] })), [lang])
  const shown = useTakingTurns(words.length)
  const [slotWidth, setSlotWidth] = useState(0)

  return (
    <section className="grid min-h-[calc(100svh-var(--header-height))] place-items-center px-[4vw]">
      <h1 className="relative flex flex-col items-center text-[10vw] leading-[1.3] font-semibold md:h-[1.3em] md:flex-row md:items-baseline md:gap-[0.14em] md:text-[4.7vw]">
        <span className="tracking-[-0.045em] whitespace-nowrap">Francesca Camarena.</span>
        <span className="sr-only">{words.map((w) => w.text).join(', ')}</span>
        <span
          aria-hidden
          className="min-h-[1.4em] whitespace-nowrap md:min-h-0 md:w-(--slot)"
          style={slotWidth ? ({ '--slot': `${slotWidth}px` } as React.CSSProperties) : undefined}
        >
          {/* A new key for each word starts its roll afresh. */}
          <Word key={shown} word={words[shown]} className="animate-roll" />
        </span>
        <WordRuler words={words} onMeasure={setSlotWidth} />
      </h1>
    </section>
  )
}

type HeroWord = { text: string; face: (typeof FACES)[number] }

function Word({ word: { text, face }, className = '' }: { word: HeroWord; className?: string }) {
  return (
    <span
      className={`inline-block leading-none whitespace-nowrap ${className}`}
      style={{ fontFamily: `"${face.family}"`, fontWeight: face.weight, fontSize: `${face.scale}em` }}
    >
      {text}
    </span>
  )
}

/** Which of `count` words shows: 0, 1, 2, 0, … one step every WORD_MS. */
function useTakingTurns(count: number) {
  const [shown, setShown] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setShown((v) => (v + 1) % count), WORD_MS)
    return () => clearInterval(id)
  }, [count])
  return shown
}

/**
 * An invisible copy of every word, which reports their average width. Reserving that
 * width keeps the line centred without the name sliding left and right at every change.
 * A ResizeObserver re-measures when a typeface finishes loading, since that changes the
 * words' widths.
 */
function WordRuler({ words, onMeasure }: { words: HeroWord[]; onMeasure: (meanWidth: number) => void }) {
  const ref = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    const el = ref.current!
    const measure = () => {
      const widths = [...el.children].map((c) => c.getBoundingClientRect().width)
      onMeasure(widths.reduce((a, b) => a + b, 0) / widths.length)
    }
    measure()
    const observer = new ResizeObserver(measure)
    for (const c of el.children) observer.observe(c)
    return () => observer.disconnect()
  }, [words, onMeasure])
  return (
    <span ref={ref} aria-hidden className="pointer-events-none invisible absolute top-0 left-0 grid justify-items-start">
      {words.map((w) => (
        <Word key={w.text} word={w} />
      ))}
    </span>
  )
}
