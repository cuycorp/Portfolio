import { useEffect, useRef } from 'react'
import { type Paint, SPACING } from '../halftone/halftone'
import { type Box, Morph, type Point } from '../halftone/morph'
import { type Pace, sparser } from '../halftone/pace'
import { renderer } from '../halftone/render'

/** A Scene's picture, once it can paint itself, in its Project's Accent Colour. */
export type ScenePicture = { paint?: Paint; accent: string }

type Props = {
  pictures: ScenePicture[]
  /**
   * The box holding the Scenes: drawing stops while it is out of view. The dots are gone
   * by the time what follows it has its top at mid-screen.
   */
  area: React.RefObject<HTMLElement | null>
  /** The Scenes' sections, in order. */
  scenes: () => HTMLElement[]
  /** Told the index of the Scene whose dots are showing, whenever it changes. */
  onShowing: (scene: number) => void
}

/** How long the morph takes to catch up with the scrollbar: the glide's time constant. */
const GLIDE_MS = 84

/** The morph has caught up once it is this close. */
const SNAP = 0.0005

/** Share of the scroll between two Scenes spent resting at each (spec: "Rest"). */
const REST = 0.15

/** The canvas holds at most this many pixels per CSS pixel, however sharp the screen. */
const MAX_DPR = 2

/**
 * The Scenes' morph on wide screens: one fixed canvas, filling the screen behind the
 * text, where the dots rearrange from one Scene's picture into the next as the visitor
 * scrolls, and move away from the mouse cursor. Purely decorative, so hidden from screen
 * readers: each Scene says what it shows in its own text.
 */
export function SceneField({ pictures, area, scenes, onShowing }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  const showing = useRef(onShowing)
  showing.current = onShowing

  useEffect(() => {
    const canvas = ref.current!
    const draw = renderer(canvas)
    let morph: Morph | undefined
    let spacing = SPACING
    let pace: Pace = { frames: 0, ms: 0 }
    let mouse: Point | undefined
    let shown = -1
    let raf = 0
    let running = false
    let inView = false
    let last = performance.now()

    const target = () => progress(scrollY, stopsOf(scenes(), area.current?.nextElementSibling ?? null))
    let p = target()

    /** Samples the pictures for the screen as it now is: the slow part. */
    const build = () => {
      const vw = document.documentElement.clientWidth
      const vh = innerHeight
      draw.resize(vw, vh, Math.min(devicePixelRatio, MAX_DPR))
      canvas.dataset.spacing = String(spacing) // shows how far a slow machine has thinned the dots
      const ready = pictures.every((pic) => pic.paint)
      morph = ready
        ? new Morph(
            pictures.map(({ paint, accent }, k) => ({ paint: paint!, accent, box: pictureBox(k, vw, vh) })),
            vw,
            vh,
            spacing,
          )
        : undefined
      pace = { frames: 0, ms: 0 }
    }

    /** Moves the morph towards the scroll position, and draws it. */
    const step = (now: number) => {
      const dt = now - last
      last = now
      const goal = target()
      // The glide depends on the time passed, not on the number of frames: the same at any frame rate.
      p = Math.abs(goal - p) < SNAP ? goal : p + (goal - p) * (1 - Math.exp(-dt / GLIDE_MS))
      const scene = Math.min(Math.max(Math.round(p), 1), pictures.length) - 1
      if (scene !== shown) showing.current((shown = scene))
      if (!morph) return
      draw.draw(morph.layout({ p, time: now, dt, mouse }))
      // A long gap means the tab was hidden or the page busy: it says nothing about drawing.
      pace = dt > 200 ? { frames: 0, ms: 0 } : { frames: pace.frames + 1, ms: pace.ms + dt }
      const next = sparser(spacing, pace)
      if (next.spacing !== spacing) {
        spacing = next.spacing
        build()
      } else pace = next.pace
    }

    const loop = (now: number) => {
      step(now)
      raf = requestAnimationFrame(loop)
    }
    // Hidden tabs get no animation frames, so the browser itself stops drawing those.
    const start = () => {
      if (running || !inView) return
      running = true
      last = performance.now()
      p = target() // what was scrolled past unseen need not be glided through
      raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    build()
    step(performance.now())

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      if (inView) start()
      else stop()
    })
    observer.observe(area.current!)

    let timer = 0
    const resize = () => {
      clearTimeout(timer)
      timer = window.setTimeout(() => {
        build()
        step(performance.now())
      }, 120)
    }
    const move = (e: PointerEvent) => {
      mouse = e.pointerType === 'mouse' ? { x: e.clientX, y: e.clientY } : undefined
    }
    const leave = () => (mouse = undefined)
    addEventListener('resize', resize)
    addEventListener('pointermove', move)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      stop()
      observer.disconnect()
      clearTimeout(timer)
      removeEventListener('resize', resize)
      removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [pictures, area, scenes])

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />
}

/**
 * Where Scene `k`'s picture sits on a screen `vw` by `vh`: on the right for the first,
 * then swapping sides. The same box as the still picture's in Scenes.tsx.
 */
function pictureBox(k: number, vw: number, vh: number): Box {
  const w = vw * 0.52
  return { x: k % 2 ? vw * 0.04 : vw - w - vw * 0.04, y: vh * 0.12, w, h: vh * 0.7 }
}

/**
 * The scroll positions at which the morph shows a whole picture: 0 at the top (the hero),
 * and one per Scene when it fills the screen. Then, if anything follows the Scenes
 * (`next`), the one where its top is at mid-screen, by which time the dots are gone.
 * None lies beyond the page's end; if the page ends with the last Scene, so do the dots.
 */
function stopsOf(scenes: HTMLElement[], next: Element | null): number[] {
  const vh = innerHeight
  const bottom = document.documentElement.scrollHeight - vh
  const top = (el: Element) => el.getBoundingClientRect().top + scrollY
  const stops = [0, ...scenes.map((el) => top(el) + (el.clientHeight - vh) / 2)].map((s) => Math.min(Math.max(s, 0), bottom))
  const gone = next ? Math.min(top(next) - vh / 2, bottom) : 0
  if (gone > stops[stops.length - 1]) stops.push(gone)
  return stops
}

/**
 * The morph's progress at scroll position `y`: 0 at the hero, k at Scene k, N+1 after the
 * last. Between two stops it rests for the first and last REST of the way.
 */
function progress(y: number, stops: number[]): number {
  for (let i = 0; i < stops.length - 1; i++) {
    if (y < stops[i + 1]) {
      const u = Math.max(0, (y - stops[i]) / (stops[i + 1] - stops[i]))
      return i + Math.min(1, Math.max(0, (u - REST) / (1 - 2 * REST)))
    }
  }
  return stops.length - 1
}
