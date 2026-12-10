// Serves the built site the way GitHub Pages does, so tests see what visitors will:
// the site lives under a sub-path, "dir" redirects to "dir/", "dir/" serves
// dir/index.html, and anything missing gets the site's 404.html with status 404.
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'
import { BASE_PATH, PREVIEW_PORT } from '../site.config.ts'

const root = process.argv[2] ?? 'build/client'
const port = Number(process.argv[3] ?? PREVIEW_PORT)
const base = BASE_PATH

const CONTENT_TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.pdf': 'application/pdf', '.data': 'text/x-script',
}

const isFile = (p) => stat(p).then((s) => s.isFile(), () => false)
const isDir = (p) => stat(p).then((s) => s.isDirectory(), () => false)

async function send(res, status, file) {
  res.writeHead(status, { 'content-type': CONTENT_TYPES[extname(file)] ?? 'application/octet-stream' })
  res.end(await readFile(file))
}

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x')
  const path = decodeURIComponent(url.pathname)
  if (!path.startsWith(base) && path + '/' !== base) {
    res.writeHead(404, { 'content-type': 'text/plain' })
    return res.end('Not under the site path')
  }
  const rel = normalize(path.slice(base.length - 1)).replace(/^(\.\.[/\\])+/, '')
  const file = join(root, rel)
  if (!path.endsWith('/') && (await isDir(file))) {
    res.writeHead(301, { location: path + '/' + url.search })
    return res.end()
  }
  const target = path.endsWith('/') ? join(file, 'index.html') : file
  if (await isFile(target)) return send(res, 200, target)
  if (!path.endsWith('/') && (await isFile(file + '.html'))) return send(res, 200, file + '.html')
  const notFound = join(root, '404.html')
  if (await isFile(notFound)) return send(res, 404, notFound)
  res.writeHead(404, { 'content-type': 'text/plain' })
  res.end('Not found')
}).listen(port, () => console.log(`Serving ${root} at http://localhost:${port}${base}`))
