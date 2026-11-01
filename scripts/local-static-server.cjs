const fs = require('node:fs')
const path = require('node:path')
const http = require('node:http')

module.exports = async function localStaticServer(port = 3100) {
  const root = path.resolve('out')
  const server = http.createServer((req, res) => {
    let file
    try { file = path.resolve(root, '.' + decodeURIComponent(new URL(req.url, 'http://localhost').pathname)) }
    catch { res.writeHead(400); return res.end() }
    if (file !== root && !file.startsWith(root + path.sep)) { res.writeHead(403); return res.end() }
    if (file === root) file = path.join(root, 'index.html')
    else if (!path.extname(file)) file += '.html'
    if (!fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); return res.end() }
    res.setHeader('Content-Type', ({ '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webp': 'image/webp', '.avif': 'image/avif' })[path.extname(file)] || 'application/octet-stream')
    fs.createReadStream(file).pipe(res)
  })
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(port, '127.0.0.1', resolve) })
  return server
}
