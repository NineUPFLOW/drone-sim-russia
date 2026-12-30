import fs from 'fs';
import ly from './parser.js';
const src = fs.readFileSync('assets/moscow-Ru5sia.js', 'utf8');
const m = src.match(/^const \$="(.*)";export\{\$ as default\};\n?$/);
if (!m) { console.error('BAD WRAPPER'); process.exit(1); }
const tile = m[1].replace(/\\n/g, '\n').replace(/\\"/g, '"').replace(/\\\\/g, '\\');
const T = ly(tile);
console.log('DEPLOYED TILE OK — buildings:', T.geo.b.length, 'roads:', T.geo.r.length, 'ramparts:', T.ramparts.length);
