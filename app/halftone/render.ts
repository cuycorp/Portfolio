// Drawing the morph (morph.ts) on the Scenes' canvas, as fast as the machine allows
// (spec: "Speed").
//
// - WebGL: every dot goes to the graphics card in one call, as a point it rounds off
//   itself. Measured on a 2.2x laptop screen with built-in graphics, drawing each dot as a
//   2D curve ran at 2 fps; the graphics card was the bottleneck, not the dots' movement.
// - Stamps, where WebGL is missing: each dot is a copy of a small pre-drawn circle. 16 fps
//   on that laptop: slower, but far better than curves.
//
// Both draw the same picture: stars in white at half strength, then the dots, each in
// its shade between the Accent Colour and the lettering colour.

import { LIGHT, type RGB, SHADES } from './halftone'
import type { Layout } from './morph'

/** How the stars look: white, at half strength. */
const STAR: RGB = [255, 255, 255]
const STAR_ALPHA = 0.5

export type Renderer = {
  /** Fits the canvas to a screen `vw` by `vh` CSS pixels, at `dpr` canvas pixels each; clears it. */
  resize(vw: number, vh: number, dpr: number): void
  /** Draws one moment of the morph, in place of the last. */
  draw(frame: Layout): void
}

/** Draws on `canvas` with WebGL where the browser has it, otherwise with stamps. */
export function renderer(canvas: HTMLCanvasElement): Renderer {
  return webgl(canvas) ?? stamped(canvas)
}

const VERTEX = `
attribute vec4 a_dot; // x, y, radius in CSS pixels, then shade from 0 to 1
uniform vec2 u_screen; // the screen in CSS pixels
uniform float u_dpr;
uniform vec3 u_dark; // shade 0: the Accent Colour
uniform vec3 u_light; // shade 1: the lettering colour
varying vec3 v_colour;
varying float v_size;
void main() {
  vec2 clip = a_dot.xy / u_screen * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
  v_size = 2.0 * a_dot.z * u_dpr + 1.0; // the diameter in canvas pixels, and one for a soft edge
  gl_PointSize = v_size;
  v_colour = mix(u_dark, u_light, a_dot.w);
}`

const FRAGMENT = `
precision mediump float;
uniform float u_alpha;
varying vec3 v_colour;
varying float v_size;
void main() {
  float d = length(gl_PointCoord - 0.5) * v_size; // canvas pixels from the centre
  float a = clamp(v_size * 0.5 - d, 0.0, 1.0) * u_alpha; // a one-pixel soft edge
  gl_FragColor = vec4(v_colour * a, a);
}`

function webgl(canvas: HTMLCanvasElement): Renderer | undefined {
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false })
  if (!gl) return undefined

  let vw = 1
  let vh = 1
  let dpr = 1
  let ready = setUp(gl)
  // A graphics card reset loses the context: draw nothing until it comes back.
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    ready = undefined
  })
  canvas.addEventListener('webglcontextrestored', () => (ready = setUp(gl)))
  if (!ready) console.warn('The Scenes cannot draw their dots: WebGL failed to set up.')

  const points = (s: NonNullable<typeof ready>, data: Float32Array, count: number, dark: RGB, light: RGB, alpha: number) => {
    if (!count) return
    gl.uniform3f(s.dark, dark[0] / 255, dark[1] / 255, dark[2] / 255)
    gl.uniform3f(s.light, light[0] / 255, light[1] / 255, light[2] / 255)
    gl.uniform1f(s.alpha, alpha)
    gl.bufferData(gl.ARRAY_BUFFER, data.subarray(0, count * 4), gl.STREAM_DRAW)
    gl.drawArrays(gl.POINTS, 0, count)
  }

  return {
    resize(w, h, ratio) {
      ;[vw, vh, dpr] = [w, h, ratio]
      canvas.width = Math.round(vw * dpr)
      canvas.height = Math.round(vh * dpr)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
    },
    draw(frame) {
      if (!ready) return
      gl.uniform2f(ready.screen, vw, vh)
      gl.uniform1f(ready.dpr, dpr)
      gl.clear(gl.COLOR_BUFFER_BIT)
      points(ready, frame.stars, frame.stars.length / 4, STAR, STAR, STAR_ALPHA)
      points(ready, frame.dots, frame.count, frame.accent, LIGHT, 1)
    },
  }
}

/** Compiles the shaders and readies the one buffer they read; undefined if that fails. */
function setUp(gl: WebGLRenderingContext) {
  const shader = (type: number, source: string) => {
    const s = gl.createShader(type)!
    gl.shaderSource(s, source)
    gl.compileShader(s)
    return s
  }
  const program = gl.createProgram()!
  gl.attachShader(program, shader(gl.VERTEX_SHADER, VERTEX))
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAGMENT))
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return undefined
  gl.useProgram(program)

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  const dot = gl.getAttribLocation(program, 'a_dot')
  gl.enableVertexAttribArray(dot)
  gl.vertexAttribPointer(dot, 4, gl.FLOAT, false, 0, 0)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA) // the colours are premultiplied

  const at = (name: string) => gl.getUniformLocation(program, name)
  return { screen: at('u_screen'), dpr: at('u_dpr'), dark: at('u_dark'), light: at('u_light'), alpha: at('u_alpha') }
}

function stamped(canvas: HTMLCanvasElement): Renderer {
  const c = canvas.getContext('2d')!
  let vw = 1
  let vh = 1
  let dpr = 1
  return {
    resize(w, h, ratio) {
      ;[vw, vh, dpr] = [w, h, ratio]
      canvas.width = Math.round(vw * dpr)
      canvas.height = Math.round(vh * dpr)
      c.setTransform(dpr, 0, 0, dpr, 0, 0)
    },
    draw({ stars, dots, count, accent, maxRadius }) {
      c.clearRect(0, 0, vw, vh)
      c.fillStyle = `rgba(${STAR.join(',')},${STAR_ALPHA})`
      c.beginPath()
      for (let k = 0; k < stars.length; k += 4) {
        c.moveTo(stars[k] + stars[k + 2], stars[k + 1])
        c.arc(stars[k], stars[k + 1], stars[k + 2], 0, 2 * Math.PI)
      }
      c.fill()

      // One stamp per shade, at the largest dot's size: copies of it shrink to fit.
      const shades = Array.from({ length: SHADES }, (_, k) =>
        circle(accent.map((v, i) => v + (LIGHT[i] - v) * (k / (SHADES - 1))) as RGB, maxRadius * dpr),
      )
      for (let k = 0; k < count * 4; k += 4) {
        const r = dots[k + 2]
        c.drawImage(shades[Math.round(dots[k + 3] * (SHADES - 1))], dots[k] - r, dots[k + 1] - r, 2 * r, 2 * r)
      }
    },
  }
}

/** A circle of `radius` canvas pixels in `colour`, filling its own small canvas. */
function circle(colour: RGB, radius: number): OffscreenCanvas {
  const size = Math.max(2, Math.ceil(2 * radius))
  const canvas = new OffscreenCanvas(size, size)
  const c = canvas.getContext('2d')!
  c.fillStyle = `rgb(${colour.map(Math.round).join(',')})`
  c.beginPath()
  c.arc(size / 2, size / 2, size / 2, 0, 2 * Math.PI)
  c.fill()
  return canvas
}
