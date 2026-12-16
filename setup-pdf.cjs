const fs = require('node:fs'), path = require('node:path');
const root = path.join(__dirname, 'node_modules', 'pdfjs-dist'), vendor = path.join(__dirname, 'vendor');
try {
    fs.mkdirSync(vendor, { recursive: true });
    for (const f of ['pdf.min.mjs', 'pdf.worker.min.mjs'])
        fs.copyFileSync(path.join(root, 'build', f), path.join(vendor, f));
    for (const d of ['cmaps', 'standard_fonts'])
        if (fs.existsSync(path.join(root, d)))
            fs.cpSync(path.join(root, d), path.join(vendor, d), { recursive: true });
    if (fs.existsSync(path.join(root, 'LICENSE')))
        fs.copyFileSync(path.join(root, 'LICENSE'), path.join(vendor, 'PDFJS-LICENSE'));
    console.log('Leitor PDF instalado localmente. Execute INICIAR.bat.');
}
catch (e) {
    console.error('Não foi possível instalar PDF.js:', e.message);
    process.exitCode = 1;
}
