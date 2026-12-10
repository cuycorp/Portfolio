import type { Lang } from '../i18n'

/** A Project's page, as a path inside the site: "/en/projects/<project>/". */
export const projectPath = (lang: Lang, slug: string) => `/${lang}/projects/${slug}/`

/** The Project index, as a path inside the site. */
export const projectsPath = (lang: Lang) => `/${lang}/projects/`

/** Where a Project's media files are published, inside the site. */
export const MEDIA_FOLDER = 'media'

/** A Project's media file, as a path inside the site: "/media/<project>/<file>". */
export const mediaPath = (slug: string, file: string) => `/${MEDIA_FOLDER}/${slug}/${file}`

/** The same, as the browser requests it, under the site's base path. */
export const mediaSrc = (slug: string, file: string) => import.meta.env.BASE_URL + mediaPath(slug, file).slice(1)

/** Whether a media file is a video, which plays silently in a loop, rather than a picture. */
export const isVideo = (file: string) => /\.(mp4|webm)$/i.test(file)
