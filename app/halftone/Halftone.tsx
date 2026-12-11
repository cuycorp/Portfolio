import { useEffect, useRef } from 'react'
import { type Paint, SPACING, drawDots, sample } from './halftone'

/**
 * A still halftone: the picture `paint` draws, as dots in `accent`, `spacing` CSS pixels
 * apart, filling the canvas's box (which `className` sizes). It is redrawn whenever the
 * box changes size, and stays blank until there is something to paint. Purely
 * decorative, so hidden from screen readers: whatever it shows must be said on the page too.
 */
export function Halftone({
  paint,
  accent,
  spacing = SPACING,
  className,
}: {
  paint?: Paint
  accent: string
  spacing?: number
  className?: string
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!
    if (!paint) return
    const draw = () => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (!w || !h) return
      const dpr = Math.min(devicePixelRatio, 2)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      const c = canvas.getContext('2d')!
      c.scale(dpr, dpr)
      drawDots(c, sample(paint, w, h, spacing), accent, spacing)
    }
    const observer = new ResizeObserver(draw)
    observer.observe(canvas) // which also draws it for the first time
    return () => observer.disconnect()
  }, [paint, accent, spacing])
  return <canvas ref={ref} aria-hidden="true" className={className} />
}
