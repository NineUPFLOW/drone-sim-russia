/* SKYWARD live HUD layer.
 * Adds a camera switch, real POI navigation readouts, signal quality and a
 * pause-menu sound control. Every control calls the running flight session;
 * this file never draws a button without a game action behind it. */
(() => {
  "use strict";
  const VERSION = "sw2";
  const state = { camera: "chase", sound: true, nearest: null, signal: 100 };
  let hud = null, pauseButton = null, observer = null, frame = 0, last = 0, scanTimer = 0;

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
    top.append(camera, signal);

    const panel = make("div", "skyward-poi-panel");
    const title = make("strong", "", "ТОЧКИ В ЗОНЕ");
    const list = make("div", "skyward-poi-list");
    const meta = make("div", "skyward-poi-meta");
    panel.append(title, list, meta);

    const noise = make("div", "skyward-radio-noise");
    noise.setAttribute("aria-hidden", "true");
    node.append(top, panel, noise);

    hud = { node, camera, signal, list, meta, noise, rows: new Map(), signature: "" };
  }

  function mountPause(card) {
    if (!card || card.dataset.skywardPause === VERSION) return;
    card.dataset.skywardPause = VERSION;
    let row = card.querySelector(".button-row.extras");
    if (!row) {
      row = make("div", "button-row extras");
      card.append(row);
    }
    let button = row.querySelector('[data-testid="pause-sound"]');
    if (!button) {
      button = make("button", "", "Звук: Вкл");
      button.type = "button";
      button.dataset.testid = "pause-sound";
      row.append(button);
    }
    button.addEventListener("click", () => {
      const s = session();
      if (!s) return;
      const muted = !s.muted;
      s.muted = muted;
      if (s.sound && typeof s.sound.setVolume === "function") s.sound.setVolume(muted ? 0 : Number(s.settings?.volume ?? 0.8));
      if (!muted && typeof s.unlock === "function") s.unlock();
      updateSound();
    });
    pauseButton = button;
    updateSound();
  }

  function updateSound() {
    if (!pauseButton || !pauseButton.isConnected) { pauseButton = null; return; }
    const s = session();
    const muted = !!s?.muted;
    state.sound = !muted;
    pauseButton.textContent = muted ? "Звук: Выкл" : "Звук: Вкл";
    pauseButton.setAttribute("aria-pressed", String(!muted));
    pauseButton.classList.toggle("is-muted", muted);
  }

  function rowFor(key, label) {
    let row = hud.rows.get(key);
    if (row && row.isConnected) return row;
    row = make("button", "skyward-poi-row");
    row.type = "button";
    row.dataset.poi = key;
    row.innerHTML = '<i class="skyward-poi-arrow" aria-hidden="true">▲</i><span class="skyward-poi-name"></span><b class="skyward-poi-dist"></b>';
    row.addEventListener("click", () => navigate(row.dataset.poi));
    hud.rows.set(key, row);
    hud.list.append(row);
    return row;
  }

  function navigate(key) {
    const s = session();
    if (!s || !s.sim) return;
    const sim = s.sim, poi = sim.poi;
    if (!poi) return;
    let target = null, label = "";
    if (key === "charge") { target = poi.charge; label = "Зарядная площадка"; }
    else if (key === "cargo") { target = poi.cargo; label = "Зона сброса груза"; }
    else if (key.startsWith("ring")) {
      const index = Number(key.slice(4));
      target = poi.rings[index]; label = "Кольцо " + String(index + 1);
    }
    if (!target) return;
    if (sim.result) return;
    if (sim.assisted) { sim.toast("Сначала выйдите из автоматического режима", true, 2.6); return; }
    if (sim.mission.mode !== "free") { sim.toast("Маршрут к точке доступен в свободном полёте", true, 2.8); return; }
    sim.pinLocation(target.x, target.z, label);
    sim.toast("Маршрут: " + label, false, 2.4);
  }

  function paintRow(row, entry, statusText, tone) {
    const name = row.querySelector(".skyward-poi-name");
    const dist = row.querySelector(".skyward-poi-dist");
    const arrow = row.querySelector(".skyward-poi-arrow");
    if (name) name.textContent = entry.label;
    if (dist) dist.textContent = fmt(entry.d) + " м";
    if (arrow) arrow.style.transform = "rotate(" + String(((entry.rel || 0) + 360) % 360) + "deg)";
    row.classList.toggle("is-near", entry.d <= 12);
    row.classList.toggle("is-done", tone === "done");
    row.classList.toggle("is-active", tone === "active");
    row.setAttribute("aria-label", entry.label + ", " + fmt(entry.d) + " метров" + (statusText ? ", " + statusText : ""));
  }

  function refresh() {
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
    state.camera = st.fpv ? "fpv" : "chase";

    const quality = Number.isFinite(st.signal) ? st.signal : 100;
    state.signal = quality;
    hud.signal.textContent = "Связь " + fmt(quality) + "%";
    hud.signal.classList.toggle("weak", quality < 55);
    hud.signal.classList.toggle("lost", quality < 30);
    hud.noise.classList.toggle("active", quality < 42);

    const poi = st.poi;
    if (!poi) {
      hud.list.replaceChildren();
      hud.rows.clear();
      hud.meta.textContent = "Корпус " + fmt(100 - (st.damage || 0)) + "%";
      return;
    }
    const entries = [
      { key: "charge", label: "Зарядная площадка", data: poi.charge, tone: poi.charge.active ? "active" : "" },
      ...poi.rings.map((ring) => ({ key: "ring" + ring.index, label: "Кольцо " + (ring.index + 1), data: ring, tone: ring.hit ? "done" : "" })),
      { key: "cargo", label: "Зона сброса", data: poi.cargo, tone: poi.cargo.delivered ? "done" : "" }
    ];
    const signature = entries.map((entry) => entry.key).join("|");
    if (signature !== hud.signature) {
      hud.signature = signature;
      hud.list.replaceChildren();
      hud.rows.clear();
      for (const entry of entries) rowFor(entry.key, entry.label);
    }
    for (const entry of entries) {
      const row = rowFor(entry.key, entry.label);
      paintRow(row, { ...entry.data, label: entry.label }, entry.tone === "done" ? "выполнено" : entry.tone === "active" ? "активно" : "", entry.tone);
    }
    const nearest = poi.nearest;
    state.nearest = nearest || null;
    const heading = nearest ? (Math.abs(nearest.up) > 4 ? (nearest.up > 0 ? " · выше " + fmt(nearest.up) + " м" : " · ниже " + fmt(-nearest.up) + " м") : "") : "";
    hud.meta.textContent = "Корпус " + fmt(100 - (st.damage || 0)) + "% · Кольца " + fmt(poi.ringsHit) + "/" + fmt(poi.ringTotal) + (nearest ? "\n" + nearest.label + " · " + fmt(nearest.d) + " м" + heading : "");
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
    syncFlightClass();
    document.querySelectorAll(".hud").forEach(mountHud);
    document.querySelectorAll(".overlay .pause-card").forEach(mountPause);
    if (hud && !hud.node.isConnected) { hud = null; if (frame) cancelAnimationFrame(frame); frame = 0; }
    if (pauseButton && !pauseButton.isConnected) pauseButton = null;
    ensureLoop();
  }

  function scheduleScan() {
    clearTimeout(scanTimer);
    scanTimer = setTimeout(scan, 120);
  }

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
