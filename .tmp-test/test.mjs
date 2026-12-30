import ly from './parser.js';
async function tryTile(name, path) {
  try {
    const mod = await import(path);
    const data = mod.default;
    console.log(name, 'header:', JSON.stringify(data.slice(0, 40)));
    const t = ly(data, {});
    console.log(name, 'OK', Object.keys(t));
  } catch (e) {
    console.log(name, 'FAIL:', e.message);
  }
}
await tryTile('moscow', './moscow.mjs');
await tryTile('beijing', './beijing.mjs');
