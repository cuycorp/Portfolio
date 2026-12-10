import { readFileSync } from 'node:fs'
import { extname, join } from 'node:path'
import type { Plugin } from 'vite'
import { loadProjects, mediaFiles } from './content.server.ts'
import { MEDIA_FOLDER, mediaPath } from './media.ts'

const TYPES: Record<string, string> = {
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp',
  '.avif': 'image/avif', '.gif': 'image/gif', '.mp4': 'video/mp4', '.webm': 'video/webm',
}

/**
 * The Projects' side of the build:
 * - checks every Project folder as the build starts, so a mistake fails it at once,
 *   with a message naming the file;
 * - publishes the media files the Projects use at /media/<project>/<file>;
 * - serves those files while developing.
 */
export function projectContent(): Plugin {
  let base = '/'
  return {
    name: 'project-content',
    configResolved(config) {
      base = config.base
    },
    buildStart() {
      loadProjects()
    },
    generateBundle() {
      if (this.environment.name !== 'client') return
      for (const project of loadProjects()) {
        for (const file of mediaFiles(project.meta, project.stories)) {
          this.emitFile({
            type: 'asset',
            fileName: mediaPath(project.slug, file).slice(1),
            source: readFileSync(join(project.dir, file)),
          })
        }
      }
    },
    configureServer(server) {
      const prefix = `${base}${MEDIA_FOLDER}/`
      server.middlewares.use((req, res, next) => {
        const path = decodeURIComponent(req.url?.split('?')[0] ?? '')
        if (!path.startsWith(prefix)) return next()
        const [slug, file] = path.slice(prefix.length).split('/')
        const project = loadProjects().find((p) => p.slug === slug)
        if (!project || !mediaFiles(project.meta, project.stories).includes(file)) return next()
        res.setHeader('content-type', TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream')
        res.end(readFileSync(join(project.dir, file)))
      })
    },
  }
}
