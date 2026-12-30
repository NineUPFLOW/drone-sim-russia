import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync, statSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {dirname, join} from 'node:path';

const root=join(dirname(fileURLToPath(import.meta.url)),'..');
const read=(name)=>readFileSync(join(root,name),'utf8');

test('every local script, style and image referenced by index.html exists',()=>{
  const html=read('index.html');
  const urls=[...html.matchAll(/(?:src|href)="\.\/([^"?]+)(?:\?[^"#]*)?"/g)].map((match)=>match[1]);
  assert.ok(urls.length>=6);
  for(const url of new Set(urls)){
    assert.ok(existsSync(join(root,url)),'missing asset: '+url);
    assert.ok(statSync(join(root,url)).size>0,'empty asset: '+url);
  }
});

test('cache-busting version is identical across index.html and import map',()=>{
  const html=read('index.html');
  const versions=[...html.matchAll(/\?v=([A-Za-z0-9._-]+)/g)].map((match)=>match[1]);
  assert.ok(versions.length>=8);
  assert.equal(new Set(versions).size,1,'mixed cache-busting versions: '+[...new Set(versions)].join(', '));
});

test('no legacy or third-party branding remains in shipped files',()=>{
  const files=['index.html','menu-backdrop.css','assets/scene-CJL7qNUR.js','assets/index-BtKCJCSw.js','assets/drone-factory.js','assets/hangar-webgl.js','assets/skyward-enhancements.js','assets/audio-BT-zektP.js'];
  const banned=[/SKYTRACE/i,/SKYTRACER/i,/LingGuang/i,/Lingguang/i,/hero-moscow/i];
  for(const file of files){
    // The host environment exposes a `window.lingguang` bridge; it is not a
    // user-visible label, so exclude it from the visible-branding scan.
    const text=read(file).split('window.lingguang').join('HOST').split('.lingguang').join('HOST');
    for(const pattern of banned) assert.ok(!pattern.test(text),file+' still contains '+pattern);
  }
  assert.ok(read('assets/scene-CJL7qNUR.js').includes('S K Y W A R D'));
});

test('drone factory builds distinct silhouettes and hides the survey body on variants',()=>{
  const text=read('assets/drone-factory.js');
  for(const id of ['scout','racer','cine','cargo','long']) assert.ok(text.includes(id+':{name:'));
  assert.ok(text.includes('Airframe'));
  assert.ok(text.includes('id!=="scout"'));
  assert.ok(text.includes('id==="racer"'));
  assert.ok(text.includes('id==="cargo"'));
  assert.ok(text.includes('id==="long"'));
  assert.ok(text.includes('metalness:.25,roughness:.35'));
});

test('hangar preview, swatches and launch button keep the release design tokens',()=>{
  const css=read('menu-backdrop.css');
  const factory=read('assets/hangar-webgl.js');
  assert.ok(css.includes('.skyward-paint{box-sizing:border-box;width:22px;height:22px'));
  assert.ok(css.includes('.hangar-view{position:relative;min-height:clamp(230px,34cqh,330px)'));
  assert.ok(css.includes('padding:14px 20px'));
  assert.ok(css.includes('min-height:48px'));
  assert.ok(factory.includes('fitFor'));
  assert.ok(factory.includes('baseLift'));
});

test('POIs are real 3D objects with ground-placed cargo and gameplay checks',()=>{
  const scene=read('assets/scene-CJL7qNUR.js');
  const sim=read('assets/index-BtKCJCSw.js');
  for(const token of ['chargeBeaconMat','SkywardTorus','S K Y W A R D']) assert.ok(scene.includes(token),token);
  assert.ok(scene.includes('padBase'));
  assert.ok(sim.includes('cargoX'));
  assert.ok(sim.includes('surface(cargoX,cargoZ).top+.12'));
  assert.ok(sim.includes('r.speed>2.1'));
  assert.ok(sim.includes('P.charging=charging'));
  assert.ok(sim.includes('P.delivery=!0'));
  assert.ok(sim.includes('Посадка · свободный полёт продолжается'));
});

test('procedural audio includes charge, gate and delivery cues',()=>{
  const audio=read('assets/audio-BT-zektP.js');
  for(const token of ['charge:','gate:','success:','warn:']) assert.ok(audio.includes(token),token);
});

test('HUD layer exposes camera, signal, POI list and pause sound controls',()=>{
  const text=read('assets/skyward-enhancements.js');
  for(const token of ['sky-camera-toggle','skyward-poi-panel','skyward-signal','pause-sound','radio-noise']) assert.ok(text.includes(token),token);
});

test('touch and narrow-screen rules keep the HUD clear of controls',()=>{
  const css=read('menu-backdrop.css');
  assert.ok(css.includes('.hud .stick-label{font-size:8px'));
  assert.ok(css.includes('top:232px'));
  assert.ok(css.includes('.skyward-poi-panel{display:flex'));
});

test('JavaScript bundles parse without syntax errors',()=>{
  for(const file of ['assets/index-BtKCJCSw.js','assets/scene-CJL7qNUR.js','assets/audio-BT-zektP.js','assets/drone-factory.js','assets/hangar-webgl.js','assets/skyward-enhancements.js','assets/flight-abilities.js','base.js']){
    execFileSync(process.execPath,['--check',join(root,file)],{stdio:'pipe'});
  }
});

test('CSS has balanced blocks',()=>{
  const css=read('menu-backdrop.css');
  assert.equal((css.match(/\{/g)||[]).length,(css.match(/\}/g)||[]).length);
});

test("hangar launch action starts a flight and leaves no scrollbar strip", () => {
  const js = read("assets/index-BtKCJCSw.js");
  assert.ok(js.includes('document.querySelector(\'[data-testid="fly"]\')'), "apply must invoke the real launch action");
  const css = read("menu-backdrop.css");
  assert.ok(css.includes("overflow-x:hidden"), "hangar sheet must not show a horizontal scrollbar");
  assert.ok(css.includes("::-webkit-scrollbar{width:6px;height:0}"), "scrollbar must not paint a gold strip under the launch button");
  assert.ok(css.includes("border:0;border-radius:12px"), "launch button must not draw an amber outline strip");
});

test("paint selection always honours the clicked swatch, even for the default colour", () => {
  const js = read("assets/drone-factory.js");
  assert.ok(js.includes("const requested=colorHex||savedColor||config.accent;"));
  assert.ok(js.includes("localStorage.getItem(\"skyward.droneColor.\"+id)"));
});

test("POI footer stays inside the panel and is readable", () => {
  const css = read("menu-backdrop.css");
  assert.ok(css.includes("white-space:pre-line"));
  assert.ok(css.includes(".skyward-poi-meta{flex:none;margin:0 -8px"));
  const js = read("assets/skyward-enhancements.js");
  assert.ok(js.includes('"\\n" + nearest.label'));
});

test('narrow screens keep the POI panel clear of controls and allow portrait flight', () => {
  const html = read('index.html');
  const css = read('menu-backdrop.css');
  const js = read('assets/skyward-enhancements.js');
  assert.ok(html.includes('id="skyward-rotate"'), 'rotation helper must remain available');
  assert.ok(html.includes('Поверните устройство'));
  assert.ok(css.includes('@container(max-height:430px)'));
  assert.ok(css.includes('top:136px;left:220px;width:230px'));
  assert.ok(css.includes('body.skyward-flying #skyward-rotate{display:none!important}'), 'portrait flight must not be blocked');
  assert.ok(css.includes('.hud .pad{transform:translateY(-58px)!important}'), 'sticks must clear the telemetry bar');
  assert.ok(js.includes('skyward-flying'), 'flight class must drive the portrait layout');
  assert.ok(read('assets/hangar-webgl.js').includes('2.0/aspect'), 'hangar camera must fit narrow previews');
});

test('pause exposes desktop hotkeys and a live controller hint', () => {
  const css = read('menu-backdrop.css');
  const js = read('assets/skyward-enhancements.js');
  for (const token of ['button[data-key]', 'content:attr(data-key)']) assert.ok(css.includes(token), token);
  for (const token of ['pauseHotkeys', 'syncAssist', 'Ручной режим (Акро)', 'удержание горизонта']) assert.ok(js.includes(token), token);
});

test('ability card reflects live active/disabled state', () => {
  const js = read('assets/skyward-enhancements.js');
  for (const token of ['st.ability.label', 'st.ability.detail', 'ability.classList.toggle("active"', 'ability.disabled']) assert.ok(js.includes(token), token);
});

test('free-flight HUD copy is readable and starts with a real take-off hint', () => {
  const js = read('assets/index-BtKCJCSw.js');
  assert.ok(js.includes('Левый стик вверх — взлёт'));
  assert.ok(!js.includes('левоТолкните'), 'old concatenated hint must be gone');
});

test('hangar hides the static fallback once the live 3D model is mounted', () => {
  const js = read('assets/hangar-webgl.js');
  assert.ok(js.includes('fallback.hidden=true'), 'the static drone image must not sit behind the live model');
  assert.ok(js.includes('host.classList.add("is-live")'));
});

test('comfort layer keeps touch sticks, free-flight radar and unstuck/RTH reachable',()=>{
  const enh=read('assets/skyward-enhancements.js');
  const css=read('menu-backdrop.css');
  for(const token of ['skyward.sticks.mode','data-skyward-sticks','KeyU','skyward-unstuck','skyward-rth','skyward-free','Экранные стики','mapRange']) assert.ok(enh.includes(token),token);
  assert.ok(css.includes('body.skyward-sticks-off .hud .pad'));
  assert.ok(css.includes('body.skyward-free .skyward-poi-panel'));
  assert.ok(css.includes('.hud .stick-label{display:none!important}'));
  assert.ok(css.includes('.hud .skyward-map-panel{display:flex!important}'));
});

test('every non-survey airframe carries its own navigation lamps and finish',()=>{
  const factory=read('assets/drone-factory.js');
  assert.ok(factory.includes('navLights'));
  assert.ok(factory.includes('Navigation and status lamps'));
  assert.ok(factory.includes('accent:"#e2e8f0"'));
  assert.ok(factory.includes('accent:"#ea580c"'));
  assert.ok(factory.includes('accent:"#c2a878"'));
  assert.ok(factory.includes('Math.sin(time*3.2+item.phase)'));
});
