import ly from './parser.js';
async function info(name, path) {
  const mod = await import(path);
  const t = ly(mod.default, {});
  console.log(name, {
    blocks: t.geo.b.length, roads: t.geo.r.length, water: t.geo.w.length,
    green: t.geo.g.length, bridges: t.bridges.length, route: t.extra.length,
    layer: t.layer ? t.layer.matched.length : 'none',
    plots: t.plots ? t.plots.length : 'none',
    sculpt: t.sculpt ? t.sculpt.levels : 'none'
  });
}
await info('moscow', './moscow.mjs');
await info('beijing', './beijing.mjs');
