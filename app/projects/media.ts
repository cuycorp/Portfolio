/** Where a Project's media files are published, inside the site. */
export const MEDIA_FOLDER = 'media'

/** A Project's media file, as a path inside the site: "/media/<project>/<file>". */
export const mediaPath = (slug: string, file: string) => `/${MEDIA_FOLDER}/${slug}/${file}`

/** The same, as the browser requests it, under the site's base path. */
export const mediaSrc = (slug: string, file: string) => import.meta.env.BASE_URL + mediaPath(slug, file).slice(1)
