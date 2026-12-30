import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const read = (file) => readFileSync(join(root, file), "utf8");

test("fictional city builder owns every launch location and preview", () => {
  const js = read("assets/skyward-cities.js");
  for (const id of ["moscow", "spb", "kazan", "sochi", "kaliningrad", "murmansk", "ekb", "novosibirsk", "vladivostok", "nizhny", "neon", "canyon", "cosmodrome"]) {
    assert.ok(js.includes(id + ":"), "missing fictional plan: " + id);
  }
  assert.ok(js.includes("window.SkywardCityBuilder"));
  assert.ok(js.includes("satellite(plan, geo)"));
  assert.ok(js.includes("preview(id)"));
  assert.ok(!/OpenStreetMap|Geofabrik|ODbL/.test(js));
});

test("landmarks and free-flight POI build solid volumes, not torus placeholders", () => {
  const js = read("assets/scene-CJL7qNUR.js");
  for (const name of ["SkywardPoiLayer", "SkywardLandmarkLayer"]) {
    const start = js.indexOf("function " + name);
    const end = js.indexOf("\nfunction ", start + 10);
    const body = js.slice(start, end < 0 ? js.length : end);
    assert.ok(start >= 0, name + " must exist");
    assert.ok(!body.includes("new ce("), name + " must not use torus geometry for boxes and pads");
    assert.ok(body.includes("new ys("), name + " must use cylinder/volume geometry");
  }
});

test("3D city adds fictional landmarks, streets, markings and traffic", () => {
  const js = read("assets/scene-CJL7qNUR.js");
  for (const token of ["SkywardLandmarkLayer", "SkywardStreetLayer", "SkywardTrafficLayer", "put(asphalt", "T.white", "SkywardTrafficLayer"]) {
    assert.ok(js.includes(token), token);
  }
});

test("free flight keeps the session alive after a landing", () => {
  const js = read("assets/index-BtKCJCSw.js");
  assert.ok(js.includes("Посадка · свободный полёт продолжается"));
  assert.ok(js.includes("grounded=!0"));
});

test("HUD and pause expose working sound and camera controls", () => {
  const hud = read("assets/skyward-enhancements.js");
  assert.ok(hud.includes('"sky-sound"'));
  assert.ok(hud.includes("toggleSound"));
  assert.ok(hud.includes("skyward-landing-success"));
  const css = read("menu-backdrop.css");
  assert.ok(css.includes(".skyward-sound"));
  assert.ok(css.includes(".skyward-landing-success"));
});

test("portrait sheets and flight HUD are explicitly decluttered", () => {
  const css = read("menu-backdrop.css");
  assert.ok(css.includes(".stage .sheet.page-city .place-info"));
  assert.ok(css.includes(".stage .sheet.page-mode .mode-summary{display:none"));
  assert.ok(css.includes(".skyward-map-panel,.skyward-poi-panel{display:none"));
});

test("new sectors have local test tracks and all free-flight POI objects", () => {
  const js = read("assets/index-BtKCJCSw.js");
  for (const token of ["neon:zt(", "canyon:zt(", "cosmodrome:zt("]) assert.ok(js.includes(token), token);
  assert.ok(!js.includes("rings=free?[]"), "free flight must keep training rings");
  assert.ok(!js.includes("cargo=free?null"), "free flight must keep the cargo zone");
  const catalog = JSON.parse(read("data/fictional-locations.json"));
  assert.equal(catalog.locations.length, 13);
});

test("menu artwork is generated from the fictional city plan, not remote photos", () => {
  const js = read("assets/skyward-enhancements.js");
  for (const token of ["cityArt", "refreshArtwork", "skyward-night", "Панорама вымышленного города SKYWARD"]) assert.ok(js.includes(token), token);
  assert.ok(js.includes("SkywardCityBuilder"));
});
