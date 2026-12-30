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
