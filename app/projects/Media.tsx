// How a Project's pictures and videos appear on a page.
import type { MediaItem } from './content.server'
import { isVideo, mediaSrc } from './paths'

/**
 * A picture, or a short video that plays like one: silently, in a loop, inside the page
 * on phones too (never full screen), with no controls.
 */
export function Media({ slug, item, className, lazy = true }: { slug: string; item: MediaItem; className?: string; lazy?: boolean }) {
  const src = mediaSrc(slug, item.file)
  if (!isVideo(item.file)) return <img src={src} alt={item.alt} loading={lazy ? 'lazy' : undefined} className={className} />
  // React leaves `muted` out of prerendered HTML, and browsers only start a video on their
  // own when it is muted, so the attribute is written here by hand.
  return (
    <video
      src={src}
      aria-label={item.alt}
      autoPlay
      loop
      playsInline
      preload={lazy ? 'metadata' : 'auto'}
      className={className}
      ref={(video) => {
        if (video) video.muted = true
      }}
      {...{ muted: true }}
    />
  )
}

/**
 * Stands in for a Project's picture until it has one: its name in large letters over a
 * shape in its Accent Colour. Purely decorative, since the name is written on the page too.
 */
export function Placeholder({ title, className }: { title: string; className?: string }) {
  return (
    <div aria-hidden="true" className={`@container relative overflow-hidden bg-surface ${className ?? ''}`}>
      <div className="absolute top-1/2 left-[58%] aspect-square w-[62%] -translate-y-1/2 rounded-full bg-(--accent)" />
      <p className="absolute inset-x-[6%] bottom-[8%] text-[11cqw] leading-[0.9] font-semibold tracking-tight text-balance text-ink">
        {title}
      </p>
    </div>
  )
}

/**
 * A Project's main picture or video, or its placeholder until it has one. A picture or
 * video keeps its own shape, whole, as its Scene shows it: centred, at most three quarters
 * of the screen tall, and never enlarged past its own size, which would blur it.
 * `frame` sizes the placeholder; `className` applies to either, e.g. to round its corners.
 */
export function Cover({ slug, title, hero, frame, className, lazy }: { slug: string; title: string; hero?: MediaItem; frame: string; className: string; lazy?: boolean }) {
  return hero ? (
    <Media slug={slug} item={hero} lazy={lazy} className={`mx-auto block max-h-[75svh] w-auto max-w-full ${className}`} />
  ) : (
    <Placeholder title={title} className={`${frame} ${className}`} />
  )
}
