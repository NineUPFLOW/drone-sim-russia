import { readFile } from 'node:fs/promises';
const html = await readFile('index.html','utf8'); const app = await readFile('app.js','utf8');
for (const value of ['lang="ru"','SKYWARD','localStorage','canvas','Российские локации']) if (!html.includes(value) && !app.includes(value)) throw new Error(`Нет обязательного признака: ${value}`);
if (/fetch\s*\(|XMLHttpRequest|navigator\.sendBeacon/.test(app)) throw new Error('Обнаружен внешний сетевой вызов');
console.log('Базовые проверки приложения пройдены');
