const fs = require('fs');
const path = require('path');

const directory = './';

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');
  let originalContent = content;

  // Replace "Dari Relawan Untuk UMKM Naik Kelas"
  content = content.replace(/Dari Relawan Untuk UMKM Naik Kelas/gi, 'eKatalog dan eKosistem Digital UMKM');
  
  // Replace PlazaDayeuhluhur.com -> Dayeuhluhur.co.id
  content = content.replace(/PlazaDayeuhluhur\.com/gi, 'Dayeuhluhur.co.id');
  
  // Special casing for email
  content = content.replace(/info@Dayeuhluhur\.co\.id/gi, 'info@dayeuhluhur.co.id');

  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log(`Updated ${filePath}`);
  }
}

function walkDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    if (file === 'node_modules' || file === '.next' || file === '.git' || file === 'replace.js' || file === 'package-lock.json') continue;
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      walkDir(fullPath);
    } else if (fullPath.endsWith('.js') || fullPath.endsWith('.jsx') || fullPath.endsWith('.html') || fullPath.endsWith('.json')) {
      replaceInFile(fullPath);
    }
  }
}

walkDir(directory);
