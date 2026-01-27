const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;

// Trouver le fichier APK le plus récent
function findLatestAPK() {
  const buildDir = path.join(__dirname, 'builds');
  if (!fs.existsSync(buildDir)) {
    return null;
  }
  
  const files = fs.readdirSync(buildDir);
  const apkFiles = files.filter(f => f.endsWith('.apk'));
  
  if (apkFiles.length === 0) {
    return null;
  }
  
  // Trier par date de modification
  apkFiles.sort((a, b) => {
    const statA = fs.statSync(path.join(buildDir, a));
    const statB = fs.statSync(path.join(buildDir, b));
    return statB.mtime - statA.mtime;
  });
  
  return path.join(buildDir, apkFiles[0]);
}

const server = http.createServer((req, res) => {
  if (req.url === '/' || req.url === '/download') {
    const apkPath = findLatestAPK();
    
    if (!apkPath) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(`
        <html>
          <head><title>APK non trouvé</title></head>
          <body>
            <h1>APK non trouvé</h1>
            <p>Aucun fichier APK trouvé dans le dossier builds/</p>
            <p>Veuillez d'abord générer un build avec: npm run build:android:local</p>
          </body>
        </html>
      `);
      return;
    }
    
    const stat = fs.statSync(apkPath);
    const fileSize = stat.size;
    const fileName = path.basename(apkPath);
    
    res.writeHead(200, {
      'Content-Type': 'application/vnd.android.package-archive',
      'Content-Disposition': `attachment; filename="${fileName}"`,
      'Content-Length': fileSize
    });
    
    const fileStream = fs.createReadStream(apkPath);
    fileStream.pipe(res);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});

server.listen(PORT, () => {
  const apkPath = findLatestAPK();
  console.log(`\n🚀 Serveur démarré sur http://localhost:${PORT}`);
  console.log(`\n📱 Pour télécharger l'APK:`);
  console.log(`   http://localhost:${PORT}/download`);
  console.log(`\n📲 Sur votre téléphone Android:`);
  console.log(`   1. Connectez-vous au même réseau WiFi`);
  console.log(`   2. Ouvrez: http://[VOTRE_IP_LOCALE]:${PORT}/download`);
  console.log(`   3. Ou scannez le QR code si disponible\n`);
  
  if (apkPath) {
    console.log(`✅ APK trouvé: ${path.basename(apkPath)}\n`);
  } else {
    console.log(`⚠️  Aucun APK trouvé. Générez d'abord un build.\n`);
  }
});
