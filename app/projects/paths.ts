import type { Lang } from '../i18n'

/** A Project's page, as a path inside the site: "/en/projects/<project>/". */
export const projectPath = (lang: Lang, slug: string) => `/${lang}/projects/${slug}/`

/** A section of the homepage, as a path inside the site that reaches it from any page. */
export const homeSectionPath = (lang: Lang, id: string) => `/${lang}/#${id}`

/** The id of the homepage's Scenes, the Featured Projects. */
export const SCENES_ID = 'projects'

/** The homepage's Scenes, as a path inside the site: what the navigation's "Projects" opens. */
export const scenesPath = (lang: Lang) => homeSectionPath(lang, SCENES_ID)

/** Where a Project's media files are published, inside the site. */
export const MEDIA_FOLDER = 'media'

/** A Project's media file, as a path inside the site: "/media/<project>/<file>". */
export const mediaPath = (slug: string, file: string) => `/${MEDIA_FOLDER}/${slug}/${file}`

/** The same, as the browser requests it, under the site's base path. */
export const mediaSrc = (slug: string, file: string) => import.meta.env.BASE_URL + mediaPath(slug, file).slice(1)

/** The kinds of file a Project's media can be. */
export const IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'avif', 'gif'] as const
export const VIDEO_EXTENSIONS = ['mp4', 'webm'] as const

/** Matches a plain file name with one of these extensions. */
export const fileNamed = (extensions: readonly string[]) => new RegExp(`^[\\w.-]+\\.(${extensions.join('|')})$`, 'i')

/** Whether a media file is a video, which plays silently in a loop, rather than a picture. */
export const isVideo = (file: string) => fileNamed(VIDEO_EXTENSIONS).test(file)
