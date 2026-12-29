import { readdir, readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
const forbidden = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]|lingguang|alipayobjects|antgroup|open\.lingguang|render\.lingguang/i;
const roots = ['app.js','index.html','styles.css','README.md','src','favicon.svg'];
async function files(path) { try { const info = await stat(path); if (info.isFile()) return [path]; } catch { return []; } const result=[]; for (const entry of await readdir(path,{withFileTypes:true})) result.push(...(entry.isDirectory()?await files(join(path,entry.name)):[join(path,entry.name)])); return result; }
const all=(await Promise.all(roots.map(files))).flat(); const hits=[]; for (const file of all) { const content=await readFile(file,'utf8'); if (forbidden.test(content)) hits.push(file); }
if (hits.length) { console.error(`Запрещённые строки найдены: ${hits.join(', ')}`); process.exit(1); } console.log(`Проверено файлов: ${all.length}`);

