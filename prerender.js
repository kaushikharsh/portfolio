// Puts the rendered page into dist/index.html, so it reads without JavaScript.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { render } from './dist-ssr/entry-server.js'

const file = 'dist/index.html'
const html = readFileSync(file, 'utf8')
if (!html.includes('<!--app-->')) throw new Error(`${file} has no <!--app--> placeholder`)
writeFileSync(file, html.replace('<!--app-->', () => render()))
rmSync('dist-ssr', { recursive: true })
