/* SKYWARD live HUD layer.
 * A compact, live city radar replaces the old quest list. Every control calls
 * the running flight session; no decorative button is created without an action. */
(() => {
  "use strict";
  const VERSION = "sw3";
  const state = { camera: "chase", sound: true, signal: 100, mode: "free", mapRange: 560 };
  let hud = null, pauseButton = null, soundButton = null, observer = null, frame = 0, last = 0, scanTimer = 0, warnAt = 0;

  const session = () => {
    const s = window.__skywardSession;
    return s && !s.closed ? s : null;
  };
  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const fmt = (value) => Math.max(0, Math.round(Number(value) || 0));
  const STICK_KEY = "skyward.sticks.mode";
  function readStickMode() {
    try {
      const value = localStorage.getItem(STICK_KEY);
      if (value === "on" || value === "off") return value;
    } catch (error) {}
    return "auto";
  }
  function applyStickMode(mode = readStickMode()) {
    document.body.classList.toggle("skyward-sticks-on", mode === "on");
    document.body.classList.toggle("skyward-sticks-off", mode === "off");
    document.querySelectorAll("[data-skyward-sticks]").forEach((button) => {
      const active = button.dataset.skywardSticks === mode;
      button.classList.toggle("on", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }
  function setStickMode(mode) {
    try { localStorage.setItem(STICK_KEY, mode); } catch (error) {}
    applyStickMode(mode);
  }

  const artCache = new Map();
  function readFlight() {
    try { return JSON.parse(localStorage.getItem("skyward.flight.v1") || "{}") || {}; }
    catch (error) { return {}; }
  }
  function cityFromDom() {
    const name = document.querySelector(".destination.browsing strong, .place-info .pick-scene span")?.textContent?.trim();
    const plans = window.SkywardCityBuilder?.plans || {};
    if (name) for (const [id, plan] of Object.entries(plans)) if (plan.name === name) return id;
    return readFlight().city || "moscow";
  }
  function clamp01(value) { return Math.max(0, Math.min(1, value)); }
  function hashSeed(text) {
    let hash = 2166136261;
    for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 16777619);
    return hash >>> 0;
  }
  function cityArt(city, sky, weather) {
    const key = `${city}:${sky}:${weather}`;
    if (artCache.has(key)) return artCache.get(key);
    const builder = window.SkywardCityBuilder;
    const plan = builder?.plans?.[city] || builder?.plans?.moscow;
    const built = builder?.build?.(city);
    if (!plan || !built) return "";
    const canvas = document.createElement("canvas");
    canvas.width = 1600; canvas.height = 900;
    const ctx = canvas.getContext("2d");
    if (!ctx) return "";
    const night = sky === "blue";
    const dawn = sky === "dawn";
    const golden = sky === "golden";
    const rain = weather === "rain";
    const palette = {
      top: night ? "#07101f" : dawn ? "#536a91" : golden ? "#2b3b5d" : "#5f9fc3",
      mid: night ? "#10233a" : dawn ? "#bd8d8a" : golden ? "#b45f45" : "#a7c8d4",
      low: night ? "#172b42" : dawn ? "#f2c79c" : golden ? "#f0a45e" : "#e5ece8",
      ink: night ? "#060d17" : "#0a1822",
      window: night ? "#7be7ff" : golden ? "#ffd27b" : "#f7e4b0"
    };
    const skyGradient = ctx.createLinearGradient(0, 0, 0, 650);
    skyGradient.addColorStop(0, palette.top);
    skyGradient.addColorStop(.58, palette.mid);
    skyGradient.addColorStop(1, palette.low);
    ctx.fillStyle = skyGradient; ctx.fillRect(0, 0, 1600, 900);
    const random = (() => { let t = hashSeed(key); return () => (t = Math.imul(t, 1664525) + 1013904223 | 0) >>> 0; })();
    const rnd = () => random() / 4294967296;

    if (night) {
      for (let i = 0; i < 130; i++) {
        const x = rnd() * 1600, y = rnd() * 470, r = rnd() * 1.35 + .2;
        ctx.fillStyle = `rgba(205,235,255,${.18 + rnd() * .72})`;
        ctx.fillRect(x, y, r, r);
      }
    }
    const sunX = dawn ? 300 : golden ? 1230 : 1260;
    const sunY = dawn ? 365 : golden ? 300 : 170;
    const glow = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, night ? 150 : 260);
    glow.addColorStop(0, night ? "rgba(205,232,255,.7)" : dawn ? "rgba(255,227,176,.95)" : golden ? "rgba(255,181,87,.9)" : "rgba(255,249,216,.72)");
    glow.addColorStop(.24, night ? "rgba(170,215,255,.2)" : "rgba(255,218,160,.28)");
    glow.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = glow; ctx.fillRect(0, 0, 1600, 900);
    ctx.beginPath(); ctx.arc(sunX, sunY, night ? 38 : 62, 0, Math.PI * 2);
    ctx.fillStyle = night ? "#d8ecff" : dawn ? "#ffe1a3" : golden ? "#ffc477" : "#fff4c9"; ctx.fill();

    // Layered haze and distant hills.
    ctx.fillStyle = night ? "rgba(12,27,44,.5)" : "rgba(228,238,236,.25)";
    ctx.beginPath(); ctx.moveTo(0, 470);
    for (let x = 0; x <= 1600; x += 40) ctx.lineTo(x, 430 + Math.sin(x * .006 + 1.4) * 24 + Math.cos(x * .002) * 18);
    ctx.lineTo(1600, 620); ctx.lineTo(0, 620); ctx.fill();

    const buildings = (built.geo?.b || []).map((row, index) => {
      const xs = row.slice(1).filter((_, i) => i % 2 === 0);
      const zs = row.slice(1).filter((_, i) => i % 2 === 1);
      const x = xs.reduce((a, b) => a + b, 0) / Math.max(1, xs.length);
      const z = zs.reduce((a, b) => a + b, 0) / Math.max(1, zs.length);
      const width = Math.max(...xs) - Math.min(...xs);
      const depth = Math.max(...zs) - Math.min(...zs);
      return { h: row[0], x, z, width, depth, index };
    }).filter((b) => Math.abs(b.x) < 1500 && Math.abs(b.z) < 1500)
      .sort((a, b) => (Math.abs(b.x) + Math.abs(b.z)) - (Math.abs(a.x) + Math.abs(a.z)));
    const horizon = 555;
    for (let i = 0; i < 8; i++) {
      const cx = 120 + rnd() * 1360, cy = 130 + rnd() * 240;
      ctx.fillStyle = night ? "rgba(123,173,203,.045)" : "rgba(255,255,255,.07)";
      ctx.beginPath(); ctx.ellipse(cx, cy, 120 + rnd() * 180, 14 + rnd() * 24, 0, 0, Math.PI * 2); ctx.fill();
    }
    for (const b of buildings) {
      const distance = Math.hypot(b.x, b.z);
      const scale = clamp01(1.15 - distance / 2400) * .85 + .16;
      const sx = 800 + (b.x * .78 - b.z * .42) * .86;
      const sy = horizon + distance * .026;
      const bh = Math.max(7, b.h * 1.38 * scale);
      const bw = Math.max(8, (b.width + b.depth) * .48 * scale);
      if (sx < -120 || sx > 1720) continue;
      const tint = b.index % 5;
      const fade = clamp01(1.22 - distance / 2100) * .55 + .32;
      ctx.globalAlpha = fade;
      ctx.fillStyle = night ? ["#0c1928", "#102236", "#132a3f", "#0b1a2a", "#162f45"][tint]
        : ["#2b3a44", "#35454d", "#405159", "#31464f", "#3b5059"][tint];
      ctx.fillRect(sx - bw / 2, sy - bh, bw, bh);
      ctx.globalAlpha = 1;
      ctx.fillStyle = night ? "rgba(125,214,244,.16)" : "rgba(236,245,239,.2)";
      ctx.fillRect(sx - bw / 2, sy - bh, bw, Math.max(2, bh * .08));
      if (bh > 28) {
        const cols = Math.max(1, Math.min(5, Math.floor(bw / 13)));
        const rows = Math.max(1, Math.min(10, Math.floor(bh / 17)));
        for (let row = 0; row < rows; row++) for (let col = 0; col < cols; col++) {
          if (rnd() < .42) continue;
          const wx = sx - bw / 2 + 5 + col * ((bw - 10) / cols);
          const wy = sy - bh + 7 + row * ((bh - 10) / rows);
          ctx.fillStyle = rnd() < .22 ? "rgba(255,196,109,.75)" : `rgba(${night ? "110,210,244" : "234,239,224"},${.28 + rnd() * .5})`;
          ctx.fillRect(wx, wy, Math.max(1.5, bw / cols * .34), Math.max(1.2, bh / rows * .22));
        }
      }
      if (b.h > 130) {
        ctx.strokeStyle = night ? "rgba(126,221,255,.45)" : "rgba(255,220,164,.3)";
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(sx, sy - bh); ctx.lineTo(sx, sy - bh - 18 * scale); ctx.stroke();
        ctx.beginPath(); ctx.arc(sx, sy - bh - 18 * scale, 2.2, 0, Math.PI * 2); ctx.fillStyle = "#ff6d5f"; ctx.fill();
      }
    }

    // Water plane and reflected light.
    const waterTop = plan.water?.kind === "bay" ? 650 : 690;
    const water = ctx.createLinearGradient(0, waterTop, 0, 900);
    water.addColorStop(0, night ? "#0b2034" : golden ? "#744d3c" : "#335d70");
    water.addColorStop(1, night ? "#050e19" : "#071522");
    ctx.fillStyle = water; ctx.fillRect(0, waterTop, 1600, 900 - waterTop);
    for (let i = 0; i < 60; i++) {
      const x = rnd() * 1600, y = waterTop + rnd() * 210, len = 12 + rnd() * 95;
      ctx.fillStyle = night ? "rgba(103,191,221,.16)" : "rgba(255,210,155,.13)";
      ctx.fillRect(x, y, len, 1);
    }
    const reflect = ctx.createLinearGradient(0, waterTop, 0, 900);
    reflect.addColorStop(0, night ? "rgba(81,176,210,.18)" : "rgba(255,196,126,.2)");
    reflect.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = reflect; ctx.fillRect(0, waterTop, 1600, 210);

    // Landmarks as unmistakable silhouettes on the skyline.
    const landmarkColor = night ? "#e8fbff" : "#ffe0a4";
    for (const [name, x, z, h, r, kind] of plan.landmarks || []) {
      const sx = 800 + (x * .78 - z * .42) * .86;
      const sy = 620;
      const scale = clamp01(1.15 - Math.hypot(x, z) / 2400) * .85 + .16;
      const bh = Math.max(28, h * 1.75 * scale);
      ctx.save();
      const glowColor = night ? "rgba(99,226,255,.55)" : "rgba(255,199,110,.35)";
      ctx.shadowColor = glowColor;
      ctx.shadowBlur = 20;
      const bodyColor = night ? "#10283a" : "#192c38";
      const edgeColor = night ? "rgba(141,235,255,.8)" : "rgba(255,213,143,.78)";
      ctx.fillStyle = bodyColor;
      ctx.strokeStyle = edgeColor;
      ctx.lineWidth = Math.max(1, 1.6 * scale);
      if (kind === "bridge") {
        ctx.strokeStyle = edgeColor; ctx.lineWidth = 4 * scale;
        ctx.beginPath(); ctx.moveTo(sx - 150 * scale, sy); ctx.quadraticCurveTo(sx, sy - 70 * scale, sx + 150 * scale, sy); ctx.stroke();
        for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(sx + i * 35 * scale, sy); ctx.lineTo(sx + i * 35 * scale, sy - 36 * scale); ctx.stroke(); }
      } else if (kind === "dam") {
        ctx.fillRect(sx - 150 * scale, sy - 18 * scale, 300 * scale, 18 * scale);
        for (let i = 0; i < 7; i++) ctx.fillRect(sx - 140 * scale + i * 42 * scale, sy - 46 * scale, 3 * scale, 30 * scale);
      } else if (kind === "crane") {
        ctx.fillRect(sx - 4 * scale, sy - bh, 8 * scale, bh);
        ctx.fillRect(sx - 75 * scale, sy - bh, 150 * scale, 6 * scale);
        ctx.beginPath(); ctx.moveTo(sx - 75 * scale, sy - bh); ctx.lineTo(sx - 20 * scale, sy); ctx.lineTo(sx - 10 * scale, sy); ctx.closePath(); ctx.fill();
      } else if (kind === "spire" || kind === "tower") {
        ctx.beginPath(); ctx.moveTo(sx - 15 * scale, sy); ctx.lineTo(sx - 6 * scale, sy - bh); ctx.lineTo(sx, sy - bh - 30 * scale); ctx.lineTo(sx + 6 * scale, sy - bh); ctx.lineTo(sx + 15 * scale, sy); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillRect(sx - 20 * scale, sy - bh * .24, 40 * scale, bh * .24); ctx.strokeRect(sx - 20 * scale, sy - bh * .24, 40 * scale, bh * .24);
        for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(sx, sy - bh * (.18 + i * .15)); ctx.lineTo(sx + 12 * scale, sy - bh * (.18 + i * .15)); ctx.stroke(); }
      } else if (kind === "cathedral") {
        ctx.fillRect(sx - 42 * scale, sy - bh * .75, 84 * scale, bh * .75);
        ctx.beginPath(); ctx.moveTo(sx - 42 * scale, sy - bh * .75); ctx.lineTo(sx, sy - bh); ctx.lineTo(sx + 42 * scale, sy - bh * .75); ctx.fill();
        ctx.fillRect(sx - 8 * scale, sy - bh - 24 * scale, 16 * scale, 24 * scale);
      } else {
        ctx.fillRect(sx - 35 * scale, sy - bh * .7, 70 * scale, bh * .7);
      }
      ctx.restore();
      if (kind === "lighthouse") {
        ctx.beginPath(); ctx.arc(sx, sy - bh - 20 * scale, 4, 0, Math.PI * 2);
        ctx.fillStyle = "#ffca69"; ctx.fill();
      }
    }

    // Road light trails and aircraft beacons.
    for (let i = 0; i < 24; i++) {
      const y = 610 + rnd() * 80, x = rnd() * 1600;
      ctx.strokeStyle = rnd() < .5 ? "rgba(255,206,122,.45)" : "rgba(114,224,246,.38)";
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 20 + rnd() * 60, y); ctx.stroke();
    }
    if (rain) {
      ctx.strokeStyle = "rgba(183,220,238,.2)"; ctx.lineWidth = 1;
      for (let i = 0; i < 260; i++) {
        const x = rnd() * 1600, y = rnd() * 700;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 6, y + 22); ctx.stroke();
      }
      ctx.fillStyle = "rgba(7,16,28,.18)"; ctx.fillRect(0, 0, 1600, 900);
    }
    const vignette = ctx.createRadialGradient(800, 420, 180, 800, 420, 940);
    vignette.addColorStop(0, "rgba(0,0,0,0)");
    vignette.addColorStop(1, "rgba(1,7,13,.72)");
    ctx.fillStyle = vignette; ctx.fillRect(0, 0, 1600, 900);
    const image = canvas.toDataURL("image/jpeg", .84);
    if (artCache.size > 7) artCache.delete(artCache.keys().next().value);
    artCache.set(key, image);
    return image;
  }

  function refreshArtwork() {
    const flight = readFlight();
    const city = cityFromDom();
    const sky = flight.sky || "day";
    const weather = flight.weather || "breeze";
    const image = cityArt(city, sky, weather);
    if (!image) return;
    const key = `${city}:${sky}:${weather}`;
    document.querySelectorAll(".cinema img, .scenery img").forEach((img) => {
      if (img.dataset.skywardArt === key) return;
      img.dataset.skywardArt = key;
      img.removeAttribute("srcset");
      img.src = image;
      img.alt = "Панорама вымышленного города SKYWARD";
    });
    document.body.classList.toggle("skyward-night", sky === "blue");
    document.body.classList.toggle("skyward-rain", weather === "rain");
  }


  function formatClock(seconds) {
    const total = Math.max(0, Math.round(Number(seconds) || 0));
    return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
  }
  function flightStats() {
    const data = readFlight();
    return {
      flights: Number(data.flights) || 0,
      meters: Number(data.meters) || 0,
      seconds: Number(data.seconds) || 0,
      records: Object.keys(data.best || {}).length,
      recent: Array.isArray(data.recent) ? data.recent.slice(0, 3) : []
    };
  }
  function statCard(label, value, note) {
    const card = make("div", "skyward-stat");
    card.append(make("span", "", label), make("strong", "", value));
    if (note) card.append(make("small", "", note));
    return card;
  }
  function mountStats() {
    const stats = flightStats();
    const strip = make("div", "skyward-stat-strip");
    strip.append(
      statCard("Полётов", String(stats.flights), stats.flights ? "в журнале" : "пока нет"),
      statCard("Дистанция", (stats.meters / 1000).toFixed(2) + " км", "общий налёт"),
      statCard("В воздухе", formatClock(stats.seconds), "чистое время"),
      statCard("Рекордов", String(stats.records), "личные результаты")
    );
    for (const page of document.querySelectorAll(".sheet.page-ranking .sheet-body, .sheet.page-profile .sheet-body")) {
      if (page.querySelector(".skyward-stat-strip")) continue;
      page.prepend(strip.cloneNode(true));
      if (!stats.flights && !page.querySelector(".skyward-start-cta")) {
        const cta = make("button", "skyward-start-cta", "Начать первый полёт");
        cta.type = "button";
        cta.dataset.testid = "stats-start";
        cta.addEventListener("click", () => {
          document.querySelector("[data-testid='sheet-close']")?.click();
          setTimeout(() => document.querySelector("[data-testid='fly']")?.click(), 80);
        });
        page.append(cta);
      }
    }
  }
  function mountGuide() {
    const body = document.querySelector(".sheet.page-guide .sheet-body");
    if (!body || body.querySelector(".skyward-guide-hero")) return;
    const hero = make("div", "skyward-guide-hero");
    for (const [index, title, text] of [
      ["01", "Два стика", "Левый — высота и рыскание. Правый — движение вперёд, назад и вбок."],
      ["02", "Мягкий газ", "Отпускайте стик плавно: дрон тормозит и удерживает высоту."],
      ["03", "Дом и зарядка", "Жёлтый H — дом. Бирюзовый контур на крыше восстанавливает батарею."]
    ]) {
      const card = make("div", "skyward-guide-card");
      card.append(make("span", "", index), make("strong", "", title), make("p", "", text));
      hero.append(card);
    }
    body.prepend(hero);
    const keys = make("div", "skyward-key-row");
    for (const [key, label] of [["C", "камера"], ["E", "способность"], ["R", "возврат"], ["U", "подъём"], ["Esc", "пауза"]]) {
      const item = make("span", "skyward-key");
      const kbd = make("kbd", "", key);
      item.append(kbd, document.createTextNode(label));
      keys.append(item);
    }
    body.prepend(keys);
  }




  function readStatus() {
    const s = session();
    if (!s || !s.sim || typeof s.sim.status !== "function") return null;
    try { return s.sim.status(s.settings, 0); } catch (error) { return null; }
  }

  function mountHud(node) {
    if (!node || node.dataset.skywardHud === VERSION) return;
    node.dataset.skywardHud = VERSION;

    const top = make("div", "skyward-life-top");
    const camera = make("button", "skyward-camera", "Камера · 3-е лицо");
    camera.type = "button";
    camera.dataset.testid = "sky-camera-toggle";
    camera.setAttribute("aria-label", "Переключить вид камеры");
    camera.setAttribute("aria-pressed", "false");
    camera.addEventListener("click", () => {
      const s = session();
      if (!s || !s.sim) return;
      s.action("view");
      refresh();
    });
    const signal = make("span", "skyward-signal", "Связь 100%");
    const sound = make("button", "skyward-sound", "Звук");
    sound.type = "button";
    sound.dataset.testid = "sky-sound";
    sound.setAttribute("aria-label", "Включить или выключить звук");
    sound.addEventListener("click", toggleSound);
    soundButton = sound;
    const lift = make("button", "skyward-unstuck", "U · Подъём");
    lift.type = "button";
    lift.dataset.testid = "sky-unstuck";
    lift.setAttribute("aria-label", "Поднять дрон на два метра и выровнять");
    lift.addEventListener("click", () => { if (unstuck()) refresh(); });
    const rth = make("button", "skyward-rth", "R · Возврат");
    rth.type = "button";
    rth.dataset.testid = "sky-rth";
    rth.setAttribute("aria-label", "Вернуть дрон к точке взлёта");
    rth.addEventListener("click", () => {
      const s = session();
      if (!s?.sim) return;
      if (s.sim.grounded) { s.sim.toast?.("Сначала взлетите", true, 2); return; }
      s.action("rth");
      refresh();
    });
    top.append(camera, signal, sound, rth, lift);

    const panel = make("div", "skyward-map-panel");
    const title = make("strong", "", "КАРТА РАЙОНА");
    const map = make("canvas", "skyward-minimap");
    map.setAttribute("aria-label", "Живая карта города: дом, дрон, дороги и водоёмы");
    map.setAttribute("role", "img");
    map.title = "Нажмите, чтобы изменить масштаб карты";
    map.addEventListener("click", () => {
      state.mapRange = state.mapRange === 560 ? 900 : state.mapRange === 900 ? 300 : 560;
      map.setAttribute("aria-label", "Живая карта города · масштаб " + state.mapRange + " м");
      drawMap(readStatus());
    });
    const legend = make("div", "skyward-map-legend", "Дом · зарядная площадка");
    panel.append(title, map, legend);
    const poi = make("div", "skyward-poi-panel");
    const poiTitle = make("strong", "", "БЛИЖАЙШИЙ ОБЪЕКТ");
    const poiMeta = make("div", "skyward-poi-meta", "Поиск объекта…");
    poi.append(poiTitle, poiMeta);

    const noise = make("div", "skyward-radio-noise");
    noise.setAttribute("aria-hidden", "true");
    node.append(top, panel, poi, noise);

    hud = { node, camera, signal, sound, panel, map, legend, poi, poiMeta, noise, mode: "" };
  }

  function toggleSound() {
    const s = session();
    if (!s) return;
    const muted = !s.muted;
    s.muted = muted;
    if (s.sound && typeof s.sound.setVolume === "function") s.sound.setVolume(muted ? 0 : Number(s.settings?.volume ?? 0.8));
    if (!muted && typeof s.unlock === "function") s.unlock();
    updateSound();
  }

  function mountSettings() {
    const list = document.querySelector(".sheet.page-settings .settings-list");
    if (!list) return;
    let row = list.querySelector(".skyward-sticks-setting");
    if (!row) {
      row = make("div", "row-setting skyward-sticks-setting");
      const label = make("span", "", "Экранные стики");
      const switches = make("div", "switches");
      for (const [mode, text] of [["auto", "Авто"], ["on", "Вкл"], ["off", "Выкл"]]) {
        const button = make("button", "", text);
        button.type = "button";
        button.dataset.skywardSticks = mode;
        button.addEventListener("click", () => setStickMode(mode));
        switches.append(button);
      }
      row.append(label, switches);
      const scheme = list.querySelector('[data-testid="sticks-2"]')?.closest(".row-setting");
      if (scheme?.nextSibling) list.insertBefore(row, scheme.nextSibling); else list.append(row);
    }
    applyStickMode();
  }

  function unstuck() {
    const sim = session()?.sim;
    if (!sim?.body?.pos) return false;
    const body = sim.body;
    body.pos.y = Math.max(Number(body.pos.y) || 0, 0) + 2;
    if (body.vel?.set) body.vel.set(0, 0, 0);
    body.bank = 0;
    body.pitch = 0;
    body.yawRate = 0;
    sim.toast?.("Дрон поднят на 2 м · управление восстановлено", false, 3);
    return true;
  }

  function mountPause(card) {
    if (!card || card.dataset.skywardPause === VERSION) return;
    card.dataset.skywardPause = VERSION;
    let row = card.querySelector(".button-row.extras");
    if (!row) {
      row = make("div", "button-row extras");
      card.append(row);
    }
    let repeat = row.querySelector('[data-testid="open-review"]');
    if (!repeat) {
      repeat = make("button", "", "Повтор");
      repeat.type = "button";
      repeat.dataset.testid = "pause-replay";
      repeat.addEventListener("click", () => {
        const s = session();
        if (!s) return;
        s.restart();
        card.querySelector('[data-testid="resume"]')?.click();
      });
      row.append(repeat);
    }
    let button = row.querySelector('[data-testid="pause-sound"]');
    if (!button) {
      button = make("button", "", "Звук: Вкл");
      button.type = "button";
      button.dataset.testid = "pause-sound";
      row.append(button);
    }
    button.addEventListener("click", toggleSound);
    pauseButton = button;
    updateSound();

    const hints = {
      resume: "Esc", retry: "Enter", exit: "H", "pause-settings": "S",
      "pause-guide": "F1", "pause-replay": "Y", "pause-sound": "M"
    };
    for (const [testid, key] of Object.entries(hints)) {
      const target = card.querySelector(`[data-testid="${testid}"]`);
      if (target) target.dataset.key = key;
    }
    syncAssist(card);
    card.addEventListener("click", (event) => {
      if (event.target.closest?.('[data-testid="hold-mode"],[data-testid="atti-mode"]')) {
        setTimeout(() => syncAssist(card), 0);
      }
    });
  }

  function syncAssist(card) {
    const hold = card.querySelector('[data-testid="hold-mode"]');
    const text = card.querySelector(".assist > div > span");
    if (!text || !hold) return;
    const stabilized = hold.getAttribute("aria-pressed") === "true";
    text.textContent = stabilized
      ? "Отпускание — автоматическое торможение и удержание горизонта"
      : "Ручной режим (Акро) — без автовыравнивания и торможения";
  }

  function flightHotkeys(event) {
    if (event.code !== "KeyU" || event.metaKey || event.ctrlKey || event.altKey) return;
    const tag = event.target?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (!document.querySelector(".hud") || document.querySelector(".overlay .pause-card")) return;
    if (unstuck()) { event.preventDefault(); refresh(); }
  }

  function pauseHotkeys(event) {
    if (!document.querySelector(".overlay .pause-card")) return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const tag = event.target?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    const map = { Enter: "retry", KeyH: "exit", KeyS: "pause-settings", F1: "pause-guide", KeyY: "pause-replay", KeyM: "pause-sound" };
    const testid = map[event.code];
    if (!testid) return;
    const target = document.querySelector(`.overlay .pause-card [data-testid="${testid}"]`);
    if (!target) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    target.click();
  }

  function updatePoi(st) {
    if (!hud?.poiMeta) return;
    const s = session(), sim = s?.sim;
    if (!sim?.poi || !sim.body) { hud.poiMeta.textContent = "Нет данных о зоне"; return; }
    const p = sim.body.pos, items = [];
    const add = (kind, label, x, z, y) => items.push({ kind, label, x, z, y });
    if (sim.poi.charge) add("charge", "Дом · зарядная площадка", sim.poi.charge.x, sim.poi.charge.z, sim.poi.charge.y);
    if (sim.poi.cargo) add("cargo", "Зона сброса груза", sim.poi.cargo.x, sim.poi.cargo.z, sim.poi.cargo.y);
    for (const ring of sim.poi.rings || []) add("ring", `Кольцо ${(ring.index ?? 0) + 1}`, ring.x, ring.z, ring.y);
    if (!items.length) { hud.poiMeta.textContent = "Свободный полёт · объектов нет"; return; }
    let nearest = items[0], best = Infinity;
    for (const item of items) { const d = Math.hypot(item.x - p.x, item.z - p.z); if (d < best) { best = d; nearest = item; } }
    const bearing = Math.atan2(nearest.x - p.x, nearest.z - p.z) * 180 / Math.PI;
    const delta = ((bearing - (Number(st?.heading) || 0)) % 360 + 540) % 360 - 180;
    const dir = Math.abs(delta) < 22 ? "↑" : Math.abs(delta) > 158 ? "↓" : delta > 0 ? "→" : "←";
    const state = nearest.kind === "charge" ? "зарядка" : nearest.kind === "cargo" ? "сброс" : "кольцо";
    hud.poiMeta.textContent = `${Math.round(best)} м · ${dir} ${state}` + "\n" + nearest.label;
  }

  function updateSound() {
    const s = session();
    const muted = !!s?.muted;
    state.sound = !muted;
    if (pauseButton?.isConnected) {
      pauseButton.textContent = muted ? "Звук: Выкл" : "Звук: Вкл";
      pauseButton.setAttribute("aria-pressed", String(!muted));
      pauseButton.classList.toggle("is-muted", muted);
    }
    if (soundButton?.isConnected) {
      soundButton.textContent = muted ? "Звук выкл" : "Звук вкл";
      soundButton.setAttribute("aria-pressed", String(!muted));
      soundButton.classList.toggle("is-muted", muted);
    }
  }

  function mapPoint(ctx, x, z, pos, heading, range, size) {
    const dx = x - pos.x, dz = z - pos.z;
    const c = Math.cos(-heading), s = Math.sin(-heading);
    const px = (dx * c - dz * s) / range * (size / 2);
    const py = (dx * s + dz * c) / range * (size / 2);
    return [size / 2 + px, size / 2 + py];
  }

  function drawMap(st) {
    if (!hud || !hud.map) return;
    const canvas = hud.map, rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(1, Math.round(rect.width * dpr)), h = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const size = Math.min(rect.width, rect.height);
    const s = session(), sim = s?.sim, world = sim?.world;
    const pos = sim?.body?.pos || { x: 0, z: 0 };
    const heading = (Number(st?.heading) || 0) * Math.PI / 180;
    const range = state.mapRange || 560;
    ctx.clearRect(0, 0, rect.width, rect.height);
    ctx.save();
    ctx.beginPath();
    ctx.arc(rect.width / 2, rect.height / 2, size / 2 - 1, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = "#071521";
    ctx.fillRect(0, 0, rect.width, rect.height);

    const data = world?.data;
    const water = data?.geo?.w || [];
    ctx.fillStyle = "rgba(26,88,116,.58)";
    for (const poly of water) {
      if (!poly || poly.length < 6) continue;
      ctx.beginPath();
      for (let i = 0; i < poly.length; i += 2) {
        const p = mapPoint(ctx, poly[i], poly[i + 1], pos, heading, range, size);
        if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);
      }
      ctx.closePath(); ctx.fill();
    }

    const blocks = world?.blocks || [];
    ctx.fillStyle = "rgba(113,139,154,.42)";
    ctx.strokeStyle = "rgba(172,199,214,.28)";
    ctx.lineWidth = .6;
    for (const block of blocks) {
      if (!block?.p || block.p.length < 6) continue;
      if (Math.abs(block.x - pos.x) > range || Math.abs(block.z - pos.z) > range) continue;
      ctx.beginPath();
      for (let i = 0; i < block.p.length; i += 2) {
        const p = mapPoint(ctx, block.p[i], block.p[i + 1], pos, heading, range, size);
        if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }

    const roads = data?.geo?.r || [];
    ctx.strokeStyle = "rgba(208,225,232,.48)";
    for (const road of roads) {
      if (!road || road.length < 5) continue;
      ctx.lineWidth = Math.max(.8, Math.min(2.4, (road[0] || 7) * .16));
      ctx.beginPath();
      for (let i = 1; i < road.length; i += 2) {
        const p = mapPoint(ctx, road[i], road[i + 1], pos, heading, range, size);
        if (i === 1) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);
      }
      ctx.stroke();
    }

    const poi = st?.poi;
    const marker = (point, color, radius, label) => {
      if (!point) return;
      const p = mapPoint(ctx, point.x, point.z, pos, heading, range, size);
      if (p[0] < -12 || p[0] > rect.width + 12 || p[1] < -12 || p[1] > rect.height + 12) return;
      ctx.beginPath(); ctx.arc(p[0], p[1], radius, 0, Math.PI * 2);
      ctx.fillStyle = color; ctx.fill();
      if (label) { ctx.fillStyle = "#071521"; ctx.font = "700 8px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(label, p[0], p[1] + .3); }
    };
    marker(world?.home, "#ffd178", 5.2, "H");
    if (poi?.charge) marker(poi.charge, "#58f4d0", 3.8, "");
    if (poi?.cargo) marker(poi.cargo, "#ffae45", 3.8, "");
    for (const ring of poi?.rings || []) marker(ring, ring.hit ? "#6bf2a8" : "#7adfff", 3.1, "");

    ctx.beginPath();
    ctx.moveTo(rect.width / 2, rect.height / 2 - 7);
    ctx.lineTo(rect.width / 2 - 5, rect.height / 2 + 5);
    ctx.lineTo(rect.width / 2 + 5, rect.height / 2 + 5);
    ctx.closePath();
    ctx.fillStyle = "#ffffff"; ctx.fill();
    ctx.strokeStyle = "#071521"; ctx.lineWidth = 1; ctx.stroke();

    ctx.restore();
    ctx.beginPath();
    ctx.arc(rect.width / 2, rect.height / 2, size / 2 - 1.5, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(155,215,237,.42)"; ctx.lineWidth = 1; ctx.stroke();
  }

  function refresh() {
    const current = readStatus();
    if (current) updatePoi(current);
    if (!hud || !hud.node.isConnected) { hud = null; return; }
    const st = readStatus();
    if (!st) {
      hud.camera.disabled = true;
      hud.camera.textContent = "Камера недоступна";
      return;
    }
    hud.camera.disabled = false;
    hud.camera.textContent = st.fpv ? "Камера · FPV" : "Камера · 3-е лицо";
    hud.camera.setAttribute("aria-pressed", String(!!st.fpv));
    const ability = document.querySelector('[data-testid="flight-ability"]');
    if (ability && st.ability) {
      const label = ability.querySelector("strong");
      const detail = ability.querySelector("small");
      if (label) label.textContent = st.ability.label;
      if (detail) detail.textContent = st.ability.detail;
      ability.classList.toggle("active", !!st.ability.active);
      ability.setAttribute("aria-pressed", String(!!st.ability.active));
      ability.disabled = !!st.ability.disabled;
    }
    state.camera = st.fpv ? "fpv" : "chase";
    state.mode = st.mode || session()?.sim?.mission?.mode || "free";

    const quality = Number.isFinite(st.signal) ? st.signal : 100;
    state.signal = quality;
    const low = Number(st.agl) < 3 && Math.abs(Number(st.climb) || 0) > 1.1;
    const warning = low ? " · низко" : st.edge ? " · граница" : "";
    hud.signal.textContent = "Связь " + fmt(quality) + "%" + warning;
    hud.signal.classList.toggle("weak", quality < 55 || low || st.edge);
    hud.signal.classList.toggle("lost", quality < 30);
    if ((low || st.edge) && Date.now() - warnAt > 5000) {
      warnAt = Date.now();
      session()?.sound?.cue?.("warn");
    }
    hud.noise.classList.toggle("active", quality < 42);

    const free = state.mode === "free";
    hud.panel.classList.toggle("is-free", free);
    document.body.classList.toggle("skyward-free", free);
    if (free) {
      hud.legend.textContent = "Дом · зарядная площадка";
    } else {
      const nearest = st.poi?.nearest;
      hud.legend.textContent = nearest ? nearest.label + " · " + fmt(nearest.d) + " м" : "Дом · маршрут";
    }
    drawMap(st);
  }

  function tick(now) {
    frame = 0;
    if (!hud && !pauseButton) return;
    if (!now || now - last >= 220) { last = now || 0; refresh(); updateSound(); }
    frame = requestAnimationFrame(tick);
  }

  function ensureLoop() {
    if (!frame && (hud || pauseButton)) frame = requestAnimationFrame(tick);
  }

  function syncFlightClass() {
    const flying = !!document.querySelector(".hud") && !document.querySelector(".overlay .pause-card");
    document.body.classList.toggle("skyward-flying", flying);
  }

  function scan() {
    const sim = session()?.sim;
    const free = sim?.mission?.mode === "free";
    document.body.classList.toggle("skyward-free", free);
    document.querySelectorAll(".hud .skyward-map-panel").forEach((panel) => panel.classList.toggle("is-free", free));
    const resultTitle = document.querySelector(".overlay .inter h2");
    if (resultTitle && /заверш/i.test(resultTitle.textContent || "") && !document.querySelector(".skyward-landing-success")) {
      const badge = make("div", "skyward-landing-success", "✓ Посадка выполнена");
      badge.setAttribute("role", "status");
      resultTitle.after(badge);
    }
    syncFlightClass();
    document.querySelectorAll(".hud").forEach(mountHud);
    document.querySelectorAll(".overlay .pause-card").forEach(mountPause);
    mountSettings();
    mountStats();
    mountGuide();
    refreshArtwork();
    if (hud && !hud.node.isConnected) { hud = null; if (frame) cancelAnimationFrame(frame); frame = 0; }
    if (pauseButton && !pauseButton.isConnected) pauseButton = null;
    ensureLoop();
  }

  function scheduleScan() {
    clearTimeout(scanTimer);
    scanTimer = setTimeout(scan, 120);
  }

  window.addEventListener("keydown", flightHotkeys, true);
  window.addEventListener("keydown", pauseHotkeys, true);
  observer = new MutationObserver(scheduleScan);
  observer.observe(document.documentElement, { subtree: true, childList: true });
  scan();
  window.addEventListener("pagehide", () => {
    observer?.disconnect();
    observer = null;
    clearTimeout(scanTimer);
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  }, { once: true });
  window.skywardEnhancements = { state, refresh, version: VERSION };
})();
