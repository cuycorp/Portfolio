// The Scenes' morph: thousands of halftone dots rearranging from one picture into the
// next, ported from the prototype (branch prototype/hero-scenes, variant A) with its
// settled settings.
//
// 1. Every picture is sampled into dots (halftone.ts) and padded to the same count.
// 2. Each picture's dots are paired with the previous one's by their neighbours.
// 3. layout() is a pure function of one number, p: 0 is the hero (no dots), 1 to N each
//    picture, and N+1 the end (no dots again). Whatever sets p, scrolling back to the
//    same p shows the same picture.
// 4. A Renderer (render.ts) draws what layout() gives.

import { type Dot, MAX_RADIUS, type Paint, type RGB, SHADES, rgb, sample } from './halftone'

/** A rectangle on screen, in CSS pixels. */
export type Box = { x: number; y: number; w: number; h: number }

/** A picture as the morph shows it: what it paints, where, and in which Accent Colour. */
export type Picture = { paint: Paint; box: Box; accent: string }

/** A point on screen, in CSS pixels. */
export type Point = { x: number; y: number }

/** The moment to draw: how far the morph has gone, and when. */
export type Moment = {
  /** 0 at the hero, k at picture k, N+1 at the end. */
  p: number
  /** Milliseconds since some fixed start, which moves the stars. */
  time: number
  /** Milliseconds since the last frame, which eases the push. */
  dt: number
  /** The mouse cursor, if there is one on the page. */
  mouse?: Point
}

/** Share of the morph a dot may wait before leaving: low, so they leave almost together. */
const STAGGER = 0.12

/** How far a dot's path bows sideways, so that paths do not look ruled. */
const BOW = 0.12

/** The mouse cursor pushes dots up to this far, from within this distance (spec: "Cursor push"). */
const PUSH = 40
const PUSH_RADIUS = 130

/** Share of the way to its pushed place a dot moves each 60th of a second. */
const PUSH_FOLLOW = 0.16

/** The sparse starfield behind the dots. */
const STAR_COUNT = 130

type Frame = { dots: Dot[]; accent: RGB }

/**
 * One moment of the morph as plain numbers, ready for a Renderer (render.ts) to draw:
 * where things are, not what they look like. Morph reuses it from frame to frame, so it
 * is only good until the next call to layout().
 */
export type Layout = {
  /** Each star's x, y, radius and 1, in CSS pixels: `stars.length / 4` of them. */
  stars: Float32Array
  /**
   * The first `count` dots' x, y, radius (CSS pixels) and shade: 0 is the Accent Colour,
   * 1 the lettering colour, in SHADES steps.
   */
  dots: Float32Array
  count: number
  /** The Accent Colour of the moment, mixing from one picture's into the next. */
  accent: RGB
  /** The largest radius a dot can have. */
  maxRadius: number
}

export class Morph {
  /** The hero (no dots), each picture, then the end (no dots): N+2 frames, all of `n` dots. */
  private readonly frames: Frame[]
  readonly n: number
  /** When each dot leaves, as a share of the stagger. */
  private readonly delay: Float32Array
  /** Each dot's current push away from the mouse cursor. */
  private readonly ox: Float32Array
  private readonly oy: Float32Array
  private readonly stars = Array.from({ length: STAR_COUNT }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.4 + Math.random() * 1.1,
    v: 0.2 + Math.random() * 0.8,
  }))
  private readonly result: Layout

  /** `pictures` in Scene order, on a screen `vw` by `vh`, with dots `spacing` apart. */
  constructor(
    pictures: Picture[],
    private readonly vw: number,
    private readonly vh: number,
    spacing: number,
  ) {
    const shown = pictures.map(({ paint, box, accent }) => ({
      dots: sample(paint, box.w, box.h, spacing).map((d) => ({ ...d, x: d.x + box.x, y: d.y + box.y })),
      accent: rgb(accent),
    }))
    const none = (accent: RGB): Frame => ({ dots: [], accent })
    const frames = [none(shown[0].accent), ...shown, none(shown[shown.length - 1].accent)]
    const n = Math.max(...frames.map((f) => f.dots.length))
    for (const f of frames) f.dots = pad(f.dots, n, vw, vh)
    for (let i = 1; i < frames.length; i++) frames[i].dots = pairByNeighbours(frames[i - 1].dots, frames[i].dots)

    this.frames = frames
    this.n = n
    this.delay = Float32Array.from({ length: n }, () => Math.random())
    this.ox = new Float32Array(n)
    this.oy = new Float32Array(n)
    this.result = {
      stars: new Float32Array(STAR_COUNT * 4),
      dots: new Float32Array(n * 4),
      count: 0,
      accent: [0, 0, 0],
      maxRadius: spacing * MAX_RADIUS,
    }
  }

  /** Where the stars and the dots are at `moment`. */
  layout({ p, time, dt, mouse }: Moment): Layout {
    const { vw, vh } = this
    const out = this.result

    // The stars drift sideways with time, and rise a little as the morph goes on.
    this.stars.forEach((s, k) => {
      out.stars[k * 4] = (s.x * vw + time * 0.006 * s.v) % vw
      out.stars[k * 4 + 1] = (((s.y * vh - p * 60 * s.v) % vh) + vh) % vh
      out.stars[k * 4 + 2] = s.r
      out.stars[k * 4 + 3] = 1
    })

    out.count = 0
    const last = this.frames.length - 2
    const seg = Math.min(Math.max(0, Math.floor(p)), last)
    const t = clamp(p - seg)
    if ((seg === 0 && t === 0) || (seg === last && t === 1)) return out // the hero or the end: no dots

    const A = this.frames[seg]
    const B = this.frames[seg + 1]
    for (let k = 0; k < 3; k++) out.accent[k] = mix(A.accent[k], B.accent[k], t)
    const follow = 1 - (1 - PUSH_FOLLOW) ** (dt / (1000 / 60)) // the same at any frame rate
    const mx = mouse?.x ?? -1e6
    const my = mouse?.y ?? -1e6
    const dots = out.dots
    let count = 0

    for (let i = 0; i < this.n; i++) {
      const a = A.dots[i]
      const b = B.dots[i]
      const e = ease(clamp(t * (1 + STAGGER) - STAGGER * this.delay[i]))
      const bow = Math.sin(Math.PI * e) * BOW
      let x = mix(a.x, b.x, e) - (b.y - a.y) * bow
      let y = mix(a.y, b.y, e) + (b.x - a.x) * bow

      const dx = x - mx
      const dy = y - my
      const d = Math.hypot(dx, dy)
      let px = 0
      let py = 0
      if (d < PUSH_RADIUS && d > 0.01) {
        const f = ((1 - d / PUSH_RADIUS) ** 2 * PUSH) / d
        px = dx * f
        py = dy * f
      }
      this.ox[i] += (px - this.ox[i]) * follow
      this.oy[i] += (py - this.oy[i]) * follow
      x += this.ox[i]
      y += this.oy[i]

      const radius = Math.sqrt(mix(a.r, b.r, e)) * out.maxRadius // the square root: brightness sets the dot's area
      if (radius < 0.25 || x < -20 || y < -20 || x > vw + 20 || y > vh + 20) continue
      dots[count * 4] = x
      dots[count * 4 + 1] = y
      dots[count * 4 + 2] = radius
      dots[count * 4 + 3] = Math.round(clamp(mix(a.ink, b.ink, e)) * (SHADES - 1)) / (SHADES - 1)
      count++
    }
    out.count = count
    return out
  }
}

/**
 * `dots`, with hidden spare dots (size 0) added up to `n`. Spares sit on real dots, so
 * they seem to split off when the next picture needs more; a picture with no dots
 * spreads its spares over the screen.
 */
function pad(dots: Dot[], n: number, vw: number, vh: number): Dot[] {
  const out = dots.slice()
  while (out.length < n) {
    const d = dots.length ? dots[Math.floor(Math.random() * dots.length)] : { x: Math.random() * vw, y: Math.random() * vh, ink: 0 }
    out.push({ ...d, r: 0 })
  }
  return out
}

/**
 * `to`, reordered so that each dot of `from` becomes a dot of `to` nearby: both are sorted
 * along a Z-order curve and matched rank for rank. The dots then travel short distances,
 * and the picture seems to flow into the next.
 */
function pairByNeighbours(from: Dot[], to: Dot[]): Dot[] {
  const a = from.map((d, i) => [zOrder(d), i] as const).sort((p, q) => p[0] - q[0])
  const b = to.map((d) => [zOrder(d), d] as const).sort((p, q) => p[0] - q[0])
  const out = new Array<Dot>(from.length)
  a.forEach(([, i], rank) => (out[i] = b[rank][1]))
  return out
}

/**
 * A dot's place along a Z-order curve: the bits of x and y interleaved into one number,
 * so that dots with close numbers are usually close on screen. Positions are taken in
 * steps of 4 px, from 512 px beyond the top left.
 */
function zOrder({ x, y }: Dot) {
  const ix = Math.max(0, x + 512) >> 2
  const iy = Math.max(0, y + 512) >> 2
  let z = 0
  for (let bit = 0; bit < 12; bit++) z += ((ix >> bit) & 1) * 4 ** bit + ((iy >> bit) & 1) * 2 * 4 ** bit
  return z
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t
const clamp = (t: number) => Math.min(1, Math.max(0, t))
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
