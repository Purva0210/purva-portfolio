// After `vite build`: replace /works/<name>.jpg and /works/<name>-cert.jpg paths with embedded images,
// so dist/index.html is one self-contained file you can upload anywhere.
import fs from 'node:fs'
const file = 'dist/index.html'
let html = fs.readFileSync(file, 'utf8')
const b64 = (p) => 'data:image/jpeg;base64,' + fs.readFileSync(p).toString('base64')
html = html.replace(/\/works\/([a-z0-9]+)-cert\.jpg/g, (m, n) => b64(`works-media/certs/${n}-cert.jpg`))
html = html.replace(/\/works\/([a-z0-9]+)\.jpg/g, (m, n) => b64(`works-media/banners/${n}.jpg`))
html = html.replace(/\uFFFD/g, '\\uFFFD') // keep the file valid UTF-8 for hosts that check
fs.writeFileSync(file, html)
console.log('inlined media ->', file, (html.length / 1024 / 1024).toFixed(1) + ' MB')
