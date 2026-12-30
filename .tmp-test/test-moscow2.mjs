import fs from 'fs';
import ly from './parser.js';
const tile = fs.readFileSync('../drone-sim-work/moscow.tile.txt', 'utf8');
try {
  const T = ly(tile);
  console.log('PARSE OK');
  console.log('lon/lat:', T.geo.lon, T.geo.lat);
  console.log('buildings:', T.geo.b.length, 'roads:', T.geo.r.length, 'water:', T.geo.w.length);
  console.log('bridges:', T.bridges.length, 'ramparts:', T.ramparts.length);
  console.log('usage sample:', Array.from(T.usage.slice(0,10)));
  console.log('roadInfo sample:', Array.from(T.roadInfo.slice(0,10)));
  console.log('arch sample:', Array.from(T.arch.slice(0,10)));
} catch (e) {
  console.error('PARSE FAIL:', e.message);
  process.exit(1);
}
