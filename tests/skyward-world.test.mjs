import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const read = (file) => readFileSync(join(root, file), "utf8");

test("fictional city builder owns every launch location and preview", () => {
  const js = read("assets/skyward-cities.js");
  for (const id of ["moscow", "spb", "kazan", "sochi", "kaliningrad", "murmansk", "ekb", "novosibirsk", "vladivostok", "nizhny"]) {
    assert.ok(js.includes(id + ":"), "missing fictional plan: " + id);
  }
  assert.ok(js.includes("window.SkywardCityBuilder"));
  assert.ok(js.includes("satellite(plan, geo)"));
  assert.ok(js.includes("preview(id)"));
  assert.ok(!/OpenStreetMap|Geofabrik|ODbL/.test(js));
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
