// Halftone: a picture redrawn as dots on a staggered grid, like a print screen, ported
// from the prototype (branch prototype/hero-scenes) with its settled settings.
//
// 1. A Paint draws the picture small, offscreen, in "data colours": red is the dot's
//    size, green is how light the dot is (lettering), black is no dot at all.
// 2. sample() reads one value per grid cell, giving a list of dots.
// 3. drawDots() draws them in the Accent Colour, lightened where the picture is lettered.
//
// Nothing here knows about Scenes: anything that can paint itself can be drawn as dots.

/** Paints a picture in data colours onto a canvas `w` by `h`, already filled with black. */
export type Paint = (c: CanvasRenderingContext2D, w: number, h: number) => void

/** One dot, in the drawing's own pixels. `r` (size) and `ink` (lightness) run from 0 to 1. */
export type Dot = { x: number; y: number; r: number; ink: number }

/** Distance between dots, in CSS pixels (spec: "Dot spacing"). */
export const SPACING = 5

/** The largest dot's radius, as a share of the spacing (spec: "Dot size"). */
export const MAX_RADIUS = 0.33

/** Rows are this much closer than columns, and every other row shifts half a step. */
const ROW = Math.sqrt(3) / 2

/** Offscreen pixels painted per dot, averaged into one value. */
const CELL = 4

/** Below this size a cell gets no dot: the picture's darkest areas stay empty. */
const SMALLEST = 0.06

/** The lettering colour, matching the site's --color-ink. */
export const LIGHT: RGB = [243, 244, 242]

/** How many shades between the Accent Colour and LIGHT a dot can take. */
export const SHADES = 5

/** Dots drawn per path. One path for thousands of dots is far slower (spec: "Speed"). */
export const BATCH = 64

export type RGB = [number, number, number]

/** The dots of a picture `w` by `h` pixels. */
export function sample(paint: Paint, w: number, h: number, spacing = SPACING): Dot[] {
  const rowH = spacing * ROW
  const cols = Math.max(1, Math.floor(w / spacing))
  const rows = Math.max(1, Math.floor(h / rowH))
  const canvas = document.createElement('canvas')
  canvas.width = cols * CELL
  canvas.height = Math.round(rows * CELL * ROW)
  const c = canvas.getContext('2d', { willReadFrequently: true })!
  c.fillStyle = '#000'
  c.fillRect(0, 0, canvas.width, canvas.height)
  paint(c, canvas.width, canvas.height)
  const { data } = c.getImageData(0, 0, canvas.width, canvas.height)

  const dots: Dot[] = []
  for (let j = 0; j < rows; j++) {
    const shift = j % 2 ? 0.5 : 0
    for (let i = 0; i < cols; i++) {
      const px = Math.floor((i + shift) * CELL)
      const py = Math.floor(j * CELL * ROW)
      let red = 0
      let green = 0
      let n = 0
      for (let v = 0; v < CELL; v++) {
        for (let u = 0; u < CELL; u++) {
          if (px + u >= canvas.width || py + v >= canvas.height) continue
          const k = ((py + v) * canvas.width + px + u) * 4
          red += data[k]
          green += data[k + 1]
          n++
        }
      }
      const r = n ? red / n / 255 : 0
      if (r < SMALLEST) continue
      dots.push({ x: (i + shift + 0.5) * spacing, y: (j + 0.5) * rowH, r, ink: green / n / 255 })
    }
  }
  return dots
}

/** Draws dots onto a canvas, in shades from `accent` (a colour like "#4F5BFF") to light. */
export function drawDots(c: CanvasRenderingContext2D, dots: Dot[], accent: string, spacing = SPACING) {
  const base = rgb(accent)
  const maxR = spacing * MAX_RADIUS
  for (let shade = 0; shade < SHADES; shade++) {
    const t = shade / (SHADES - 1)
    c.fillStyle = `rgb(${base.map((v, k) => Math.round(v + (LIGHT[k] - v) * t)).join(',')})`
    let path = new Path2D()
    let count = 0
    for (const d of dots) {
      if (Math.round(d.ink * (SHADES - 1)) !== shade) continue
      const radius = Math.sqrt(d.r) * maxR // the square root: brightness sets the dot's area
      path.moveTo(d.x + radius, d.y)
      path.arc(d.x, d.y, radius, 0, 2 * Math.PI)
      if (++count === BATCH) {
        c.fill(path)
        path = new Path2D()
        count = 0
      }
    }
    c.fill(path)
  }
}

export const rgb = (hex: string): RGB => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as RGB

/**
 * A photo, cropped to fill the drawing. Bright areas get the big dots, and only the
 * brightest turn light: the site is light on near-black (Night).
 */
export const photo =
  (img: HTMLImageElement): Paint =>
  (c, w, h) => {
    const k = Math.max(w / img.naturalWidth, h / img.naturalHeight)
    c.drawImage(img, (w - img.naturalWidth * k) / 2, (h - img.naturalHeight * k) / 2, img.naturalWidth * k, img.naturalHeight * k)
    const im = c.getImageData(0, 0, w, h)
    const px = im.data
    for (let i = 0; i < px.length; i += 4) {
      // Grey, then contrast raised by half (as CSS's grayscale(1) contrast(1.5) would).
      const grey = 0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2]
      const v = Math.min(255, Math.max(0, (grey - 128) * 1.5 + 128))
      px[i] = v * 0.9
      px[i + 1] = v > 150 ? Math.min(255, (v - 150) * 2.4) : 0
      px[i + 2] = 0
    }
    c.putImageData(im, 0, 0)
  }

/**
 * Stands in for a Project's picture until it has one, laid out like the Placeholder of
 * app/projects/Media.tsx: an accent-coloured disc on the right, lit from its upper left,
 * and the Project's name in large letters at the bottom left, in `family` and `weight`,
 * which must already be loaded.
 */
export const placeholder =
  (title: string, family: string, weight: number): Paint =>
  (c, w, h) => {
    const r = w * 0.31
    const cx = w * 0.89
    const cy = h / 2
    const light = c.createRadialGradient(cx - r * 0.4, cy - r * 0.4, r * 0.1, cx, cy, r)
    light.addColorStop(0, dotSize(0.75))
    light.addColorStop(0.75, dotSize(0.28))
    light.addColorStop(1, dotSize(0.12))
    c.fillStyle = light
    c.beginPath()
    c.arc(cx, cy, r, 0, 2 * Math.PI)
    c.fill()

    // The name: 11% of the width tall, wrapped to the width less its margins, and
    // ringed in black so the letters stand apart from the disc behind them.
    const fontSize = w * 0.11
    c.font = `${weight} ${fontSize}px "${family}"`
    c.textBaseline = 'bottom'
    c.lineJoin = 'round'
    c.lineWidth = fontSize * 0.16
    c.strokeStyle = '#000'
    c.fillStyle = 'rgb(255,255,0)' // full size, lettered
    const lines = wrap(c, title, w * 0.88)
    lines.forEach((line, i) => {
      const y = h * 0.92 - (lines.length - 1 - i) * fontSize * 0.9
      c.strokeText(line, w * 0.06, y)
      c.fillText(line, w * 0.06, y)
    })
  }

/** The typeface of lettered pictures: the site's headings'. */
export const HEADING_FACE = { family: 'Instrument Sans', weight: 600 }

/**
 * Settles once HEADING_FACE has loaded, or failed to: lettering then falls back to
 * another typeface rather than not being drawn.
 */
export const headingFaceLoaded = (): Promise<void> =>
  document.fonts.load(`${HEADING_FACE.weight} 1em "${HEADING_FACE.family}"`).then(
    () => {},
    () => {},
  )

/**
 * A line of text, as large as fits the drawing and centred in it, in light full-size
 * dots. `family` and `weight` must already be loaded.
 */
export const lettering =
  (text: string, family: string, weight: number): Paint =>
  (c, w, h) => {
    c.font = `${weight} 100px "${family}"`
    const m = c.measureText(text)
    const tw = m.actualBoundingBoxLeft + m.actualBoundingBoxRight
    const th = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent
    const k = Math.min(w / tw, h / th)
    c.font = `${weight} ${100 * k}px "${family}"`
    c.fillStyle = 'rgb(255,255,0)' // full size, lettered
    c.textBaseline = 'alphabetic'
    c.fillText(text, (w - tw * k) / 2 + m.actualBoundingBoxLeft * k, (h - th * k) / 2 + m.actualBoundingBoxAscent * k)
  }

/** Words in lines no wider than `width`, in the canvas's current font. */
function wrap(c: CanvasRenderingContext2D, text: string, width: number): string[] {
  const lines: string[] = []
  for (const word of text.split(/\s+/)) {
    const last = lines.at(-1)
    if (last !== undefined && c.measureText(`${last} ${word}`).width <= width) lines[lines.length - 1] = `${last} ${word}`
    else lines.push(word)
  }
  return lines
}

/** A data colour: a dot of this size (0 to 1), not lettered. */
const dotSize = (v: number) => `rgb(${Math.round(v * 255)},0,0)`
