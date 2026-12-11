// Keeping the morph smooth on slow machines (spec: "Speed"): aim for 60 frames a second
// on a typical laptop, never fewer than 30, and draw fewer dots on a machine that cannot
// keep up. Wider spacing means fewer dots: 5 px makes about 16,000; 7 px about half that.
//
// A safety net: with WebGL, a 2.2x laptop screen with built-in graphics already reaches
// 60 fps at 5 px. It catches what is slower still (Francesca's decision, 2026-12-11).

/** Frames drawn since the dots last changed, and the milliseconds they took in all. */
export type Pace = { frames: number; ms: number }

/** How long the frames are counted before judging the pace. */
const WINDOW_MS = 2000

/** Fewer frames a second than this, over a whole window, is too slow. */
const MIN_FPS = 30

/** The widest the spacing goes: about 40% of the dots at 5 px. */
const WIDEST = 8

/**
 * Called after every frame drawn, with the dots' current spacing in CSS pixels (5 to
 * start with) and the pace since that spacing was chosen. Returns the spacing to draw
 * with from now on: a wider one makes the morph rebuild with fewer dots, and start a new
 * count. Returning the same spacing keeps `pace` counting.
 *
 * Every two seconds of drawing, the pace is judged and the count starts again: below 30
 * frames a second, the dots spread 1 px wider, up to 8 px. They never close up again:
 * a machine slow once is likely slow again, and every change rebuilds the morph.
 */
export function sparser(spacing: number, pace: Pace): { spacing: number; pace: Pace } {
  if (pace.ms < WINDOW_MS) return { spacing, pace }
  const fps = (pace.frames * 1000) / pace.ms
  const next = fps < MIN_FPS ? Math.min(spacing + 1, WIDEST) : spacing
  return { spacing: next, pace: { frames: 0, ms: 0 } }
}
