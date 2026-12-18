// Runs after `vite build`: renders <App> into dist/index.html so crawlers get real text, not an empty div.
import { readFile, writeFile } from 'node:fs/promises'
import { createElement, StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx')
  const app = renderToString(createElement(StrictMode, null, createElement(App)))
  const html = await readFile('dist/index.html', 'utf8')
  const out = html.replace('<div id="root"></div>', () => `<div id="root">${app}</div>`)
  if (out === html || !app.includes('<h1')) throw new Error('prerender: nothing was injected into dist/index.html')
  await writeFile('dist/index.html', out)
} finally {
  await vite.close()
}
