import { cp, mkdir } from 'node:fs/promises';
await mkdir('dist',{recursive:true});
for (const file of ['index.html','styles.css','app.js','favicon.svg']) await cp(file, `dist/${file}`);
await mkdir('dist/src/core',{recursive:true}); await cp('src/core/locations.js','dist/src/core/locations.js');
console.log('Production-сборка создана в dist');
