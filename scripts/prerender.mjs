import fs from 'node:fs'
import path from 'node:path'
import { createServer } from 'vite'

const root = process.cwd()
const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom',
  logLevel: 'error',
  optimizeDeps: { noDiscovery: true, include: [] },
})

try {
  const mod = await vite.ssrLoadModule('/src/entry-server.tsx')
  const appHtml = mod.render()
  if (!appHtml.includes('scale profitably')) {
    throw new Error('Prerender did not include the homepage H1')
  }

  const indexPath = path.join(root, 'dist/index.html')
  const html = fs.readFileSync(indexPath, 'utf8')
  const marker = '<div id="root"></div>'
  if (!html.includes(marker)) {
    throw new Error('dist/index.html is missing an empty #root')
  }
  fs.writeFileSync(indexPath, html.replace(marker, `<div id="root">${appHtml}</div>`))
  console.log(`Prerendered homepage (${appHtml.length} chars) into dist/index.html`)
} finally {
  await vite.close()
}
