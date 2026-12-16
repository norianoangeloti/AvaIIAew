/* Servidor estático sem dependências, apenas para testes locais. */
const http = require('node:http'), fs = require('node:fs'), path = require('node:path');
const root = __dirname, port = Number(process.env.PORT || 4180);
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.json': 'application/json; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.md': 'text/plain; charset=utf-8', '.bcmap': 'application/octet-stream', '.pfb': 'application/octet-stream', '.ttf': 'font/ttf' };
const allowed = new Set(['index.html', 'css', 'js', 'assets', 'vendor', 'examples']);
http.createServer((req, res) => { try {
    if (!['GET', 'HEAD'].includes(req.method)) {
        res.writeHead(405);
        return res.end();
    }
    let name = decodeURIComponent(new URL(req.url, 'http://localhost').pathname).replace(/^\/+/, '') || 'index.html';
    if (!allowed.has(name.split('/')[0]) || name.split('/').some(p => p === '..' || p.startsWith('.')) || name.includes('\\')) {
        res.writeHead(404);
        return res.end('Não encontrado');
    }
    const f = path.resolve(root, name);
    if (!f.startsWith(root + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) {
        res.writeHead(404);
        return res.end('Não encontrado');
    }
    res.writeHead(200, { 'Content-Type': mime[path.extname(f)] || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' });
    if (req.method === 'HEAD')
        return res.end();
    fs.createReadStream(f).pipe(res);
}
catch {
    res.writeHead(400);
    res.end('Requisição inválida');
} }).listen(port, '127.0.0.1', () => console.log(`AvaIIAew: http://127.0.0.1:${port} (Ctrl+C para encerrar)`));
