/* SKYWARD fictional city plans.
 * Every district is generated from a local plan: no OSM tiles, no real-world
 * coordinates and no downloaded map imagery. The renderer receives the same
 * lightweight grid/building/road format it already understands. */
(function () {
  "use strict";

  const PLANS = {
    moscow: {
      name: "Вышнегорск", sector: "Сектор 01 · Квартал Восхождения", from: [0, 0], height: 220,
      water: { kind: "river", x: -330, w: 260 }, style: "capital", seed: 1101,
      landmarks: [
        ["Собор Восхождения", 90, 150, 78, 26, "cathedral"],
        ["Башня Первого Света", -90, -180, 148, 18, "tower"],
        ["Городской Музей", 250, -40, 42, 24, "hall"],
        ["Мост Восхождения", -330, 260, 16, 70, "bridge"]
      ]
    },
    spb: {
      name: "Северодольск", sector: "Сектор 02 · Северная Гавань", from: [0, 40], height: 180,
      water: { kind: "river", x: 320, w: 300 }, style: "harbor", seed: 2202,
      landmarks: [
        ["Адмиралтейская Игла", 70, -120, 132, 16, "spire"],
        ["Дворцовая Площадь", -80, 80, 46, 40, "hall"],
        ["Канальный Мост", 320, 180, 14, 80, "bridge"],
        ["Морской Форт", 600, -420, 40, 55, "fort"]
      ]
    },
    kazan: {
      name: "Златогорье", sector: "Сектор 03 · Белая Крепость", from: [-20, 60], height: 190,
      water: { kind: "river", x: -300, w: 230 }, style: "fortress", seed: 3303,
      landmarks: [
        ["Белая Крепость", -60, -140, 58, 52, "fort"],
        ["Минарет Золотого Света", 100, 60, 92, 12, "minaret"],
        ["Купеческий Двор", 210, 220, 34, 30, "hall"],
        ["Соборная Башня", -120, 250, 70, 16, "tower"]
      ]
    },
    sochi: {
      name: "Теплобережье", sector: "Сектор 04 · Южная Гавань", from: [0, -30], height: 170,
      water: { kind: "bay", side: "south" }, style: "resort", seed: 4404,
      landmarks: [
        ["Морской Вокзал", 30, -430, 38, 44, "hall"],
        ["Маяк Тёплого Берега", 300, -520, 66, 10, "lighthouse"],
        ["Канатная Станция", -250, 250, 34, 28, "station"],
        ["Курортный Павильон", 180, 160, 30, 34, "hall"]
      ]
    },
    nizhny: {
      name: "Крутоложье", sector: "Сектор 05 · Старая Крепость", from: [30, -20], height: 195,
      water: { kind: "river", x: 280, w: 270 }, style: "fortress", seed: 5505,
      landmarks: [
        ["Крутоложский Кремль", -80, 160, 60, 58, "fort"],
        ["Смотровая Башня", 130, -120, 108, 14, "tower"],
        ["Стадион Волны", -300, -300, 32, 58, "stadium"],
        ["Речной Вокзал", 330, 260, 28, 36, "hall"]
      ]
    },
    vladivostok: {
      name: "Восточноморск", sector: "Сектор 06 · Утёсный Мост", from: [0, 0], height: 200,
      water: { kind: "bay", side: "east" }, style: "coast", seed: 6606,
      landmarks: [
        ["Утёсный Мост", 380, 40, 96, 110, "bridge"],
        ["Маяк Восточной Гавани", 520, -360, 54, 10, "lighthouse"],
        ["Портовый Кран", 540, 180, 48, 18, "crane"],
        ["Морская Батарея", -180, -260, 36, 44, "fort"]
      ]
    },
    ekb: {
      name: "Рудногорск", sector: "Сектор 07 · Старая Плотина", from: [-40, 30], height: 185,
      water: { kind: "lake", x: 340, z: -340, r: 300 }, style: "industrial", seed: 7707,
      landmarks: [
        ["Старая Плотина", 340, -650, 30, 120, "dam"],
        ["Рудная Башня", -120, -160, 122, 15, "tower"],
        ["Заводской Двор", 210, 200, 26, 54, "factory"],
        ["Дом Инженера", -260, 260, 28, 22, "hall"]
      ]
    },
    novosibirsk: {
      name: "Широтогорск", sector: "Сектор 08 · Главный Проспект", from: [0, 0], height: 205,
      water: { kind: "river", x: -260, w: 250 }, style: "capital", seed: 8808,
      landmarks: [
        ["Оперный Дом", 80, 140, 48, 42, "hall"],
        ["Радиобашня", -110, -210, 136, 13, "tower"],
        ["Широтный Мост", -260, 250, 22, 95, "bridge"],
        ["Научный Квартал", 300, -80, 34, 40, "hall"]
      ]
    },
    kaliningrad: {
      name: "Янтарногорск", sector: "Сектор 09 · Старый Собор", from: [20, -20], height: 175,
      water: { kind: "river", x: 300, w: 240 }, style: "historic", seed: 9909,
      landmarks: [
        ["Старый Собор", -40, 120, 72, 28, "cathedral"],
        ["Янтарная Башня", 120, -140, 88, 13, "tower"],
        ["Рыбный Порт", 360, 280, 24, 44, "hall"],
        ["Городские Ворота", -220, -260, 32, 22, "gate"]
      ]
    },
    murmansk: {
      name: "Полярная Гавань", sector: "Сектор 10 · Северный Порт", from: [0, 30], height: 180,
      water: { kind: "bay", side: "north" }, style: "arctic", seed: 10110,
      landmarks: [
        ["Полярный Маяк", -120, -480, 62, 11, "lighthouse"],
        ["Северный Порт", 240, -350, 30, 64, "crane"],
        ["Ледовый Дворец", -260, 180, 34, 40, "hall"],
        ["Арктическая Башня", 90, -120, 112, 14, "tower"]
      ]
    },
    neon: {
      name: "Неонград", sector: "Сектор 11 · Ночная Волна", from: [0, 0], height: 245,
      water: { kind: "river", x: -360, w: 210 }, style: "capital", seed: 11111,
      landmarks: [
        ["Башня Ноль", 120, -120, 190, 16, "tower"],
        ["Неоновый Мост", -360, 240, 18, 96, "bridge"],
        ["Зал Света", 260, 190, 48, 34, "hall"],
        ["Игла Горизонта", -110, 330, 142, 12, "spire"]
      ]
    },
    canyon: {
      name: "Ветрогорье", sector: "Сектор 12 · Каньон Ветров", from: [-30, 20], height: 210,
      water: { kind: "lake", x: 380, z: -360, r: 280 }, style: "industrial", seed: 12212,
      landmarks: [
        ["Плотина Ветров", 380, -640, 34, 120, "dam"],
        ["Ветряная Башня", -150, -170, 128, 14, "tower"],
        ["Каменный Мост", 120, 320, 22, 90, "bridge"],
        ["Станция Ветра", -300, 210, 34, 42, "station"]
      ]
    },
    cosmodrome: {
      name: "Аврора", sector: "Сектор 13 · Космопорт", from: [20, -10], height: 195,
      water: { kind: "bay", side: "east" }, style: "coast", seed: 13313,
      landmarks: [
        ["Стартовый Комплекс", -160, -180, 160, 16, "tower"],
        ["Ангар Аврора", 220, 180, 34, 54, "factory"],
        ["Кран Полярной", 430, -260, 54, 20, "crane"],
        ["Диспетчерская", -310, 260, 32, 34, "hall"]
      ]
    }
  };

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function rng(seed) {
    let t = seed | 0;
    return () => (t = Math.imul(t, 1664525) + 1013904223 | 0, (t >>> 0) / 4294967296);
  }
  const rect = (x, z, w, d, rot = 0) => {
    const c = Math.cos(rot), s = Math.sin(rot);
    return [[-1, -1], [1, -1], [1, 1], [-1, 1]].flatMap(([sx, sz]) => [
      x + (sx * w * .5 * c - sz * d * .5 * s), z + (sx * w * .5 * s + sz * d * .5 * c)
    ]);
  };
  function waterAt(plan, x, z) {
    const w = plan.water;
    if (w.kind === "river") return Math.abs(x - w.x) < w.w * .5;
    if (w.kind === "lake") return Math.hypot(x - w.x, z - w.z) < w.r;
    if (w.kind === "bay") {
      if (w.side === "south") return z > 520 + Math.sin(x * .0022) * 120;
      if (w.side === "north") return z < -520 - Math.sin(x * .002) * 120;
      return x > 520 + Math.sin(z * .0022) * 120;
    }
    return false;
  }
  function waterPolygon(plan) {
    const w = plan.water;
    if (w.kind === "river") return [w.x - w.w * .5, -1800, w.x + w.w * .5, -1800, w.x + w.w * .5, 1800, w.x - w.w * .5, 1800];
    if (w.kind === "lake") {
      const out = [];
      for (let i = 0; i < 36; i++) {
        const a = i / 36 * Math.PI * 2;
        out.push(w.x + Math.cos(a) * w.r, w.z + Math.sin(a) * w.r);
      }
      return out;
    }
    if (w.side === "south") return [-1800, 520, 1800, 520, 1800, 1800, -1800, 1800];
    if (w.side === "north") return [-1800, -1800, 1800, -1800, 1800, -520, -1800, -520];
    return [520, -1800, 1800, -1800, 1800, 1800, 520, 1800];
  }
  function parkPolygons(plan) {
    const p = plan.style === "resort" ? [[-620, 380, 240, 160], [-240, 420, 210, 130]] :
      plan.style === "arctic" ? [[-520, 420, 260, 160]] :
      plan.style === "industrial" ? [[-620, -520, 220, 150]] :
      [[-620, 420, 250, 170], [520, 260, 210, 150]];
    return p.map(([x, z, w, d]) => rect(x, z, w, d));
  }

  function build(id) {
    const plan = PLANS[id];
    if (!plan) return null;
    const random = rng(plan.seed);
    const geo = { lon: 0, lat: 0, w: [waterPolygon(plan)], b: [], r: [], g: parkPolygons(plan) };
    const usage = [], bridges = [], marks = [];
    const grid = new Float32Array(113 * 113);
    const addRoad = (width, pts, kind = 0) => {
      const row = [width, ...pts];
      const index = geo.r.length;
      geo.r.push(row);
      // A straight bridge over the water keeps the road readable and gives the
      // flight layer a real raised span to clear.
      if (plan.water.kind === "river" && pts.some((v, i) => i % 2 === 0 && waterAt(plan, v, pts[i + 1]))) {
        const xs = pts.filter((_, i) => i % 2 === 0), zs = pts.filter((_, i) => i % 2 === 1);
        const minX = Math.min(...xs), maxX = Math.max(...xs), minZ = Math.min(...zs), maxZ = Math.max(...zs);
        if (Math.abs(minX - plan.water.x) < plan.water.w * .8 || Math.abs(maxX - plan.water.x) < plan.water.w * .8)
          bridges.push([index, width, minX, minZ, maxX, maxZ]);
      }
      return index;
    };
    const roadDistance = (x, z) => {
      let best = 1e9;
      for (const road of geo.r) {
        for (let i = 1; i < road.length - 2; i += 2) {
          const ax = road[i], az = road[i + 1], bx = road[i + 2], bz = road[i + 3];
          const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1;
          const t = clamp(((x - ax) * dx + (z - az) * dz) / l2, 0, 1);
          best = Math.min(best, Math.hypot(x - (ax + dx * t), z - (az + dz * t)) - (road[0] || 0) * .5);
        }
      }
      return best;
    };
    const addBuilding = (x, z, w, d, h, rot, use = 1) => {
      if (Math.hypot(x, z) < 80 || waterAt(plan, x, z) || roadDistance(x, z) < 7) return false;
      geo.b.push([Math.round(h), ...rect(x, z, w, d, rot)]);
      usage.push(use);
      return true;
    };

    // Arterial grid: wide central avenue, secondary streets and a ring road.
    for (let v = -1440; v <= 1440; v += 180) {
      const major = Math.abs(v) < 40;
      addRoad(major ? 34 : 15, [-1600, v, 1600, v], major ? 1 : 0);
      addRoad(major ? 34 : 15, [v, -1600, v, 1600], major ? 1 : 0);
    }
    addRoad(24, [-1500, -900, -900, -1500, 0, -1600, 900, -1500, 1500, -900]);
    addRoad(24, [-1500, 900, -900, 1500, 0, 1600, 900, 1500, 1500, 900]);

    // Fictional landmarks are real 3D features: keep their footprints open and
    // let the scene layer add a unique silhouette for each city.
    for (const [name, x, z, h, r, kind] of plan.landmarks) {
      marks.push([kind, name, x, z, h, r]);
    }

    // Blocks between streets. Height bands create a readable skyline instead of
    // a uniform field of boxes.
    for (let bx = -1440; bx <= 1440; bx += 180) {
      for (let bz = -1440; bz <= 1440; bz += 180) {
        const cx = bx + 90, cz = bz + 90;
        if (Math.hypot(cx, cz) < 120) continue;
        if (plan.landmarks.some(([, x, z, , r]) => Math.hypot(cx - x, cz - z) < r + 30)) continue;
        const dist = Math.hypot(cx, cz);
        const nearPark = geo.g.some((poly) => {
          for (let i = 0; i < poly.length; i += 2) if (Math.hypot(cx - poly[i], cz - poly[i + 1]) < 50) return true;
          return false;
        });
        if (nearPark) continue;
        if (waterAt(plan, cx, cz)) continue;
        const downtown = dist < 520, old = dist >= 520 && dist < 900, outer = dist >= 900;
        const base = downtown ? (plan.style === "capital" ? 78 : 58) : old ? 30 : 20;
        const count = downtown ? 3 + Math.floor(random() * 3) : 2 + Math.floor(random() * 3);
        for (let i = 0; i < count; i++) {
          const ox = (random() - .5) * 92, oz = (random() - .5) * 92;
          const w = 26 + random() * 40, d = 24 + random() * 38;
          const h = Math.round(base + random() * (downtown ? 105 : old ? 34 : 24));
          const rot = (random() - .5) * .2;
          addBuilding(cx + ox, cz + oz, w, d, h, rot, downtown ? 2 : old ? 1 : 3);
        }
        if (downtown && random() > .72) {
          addBuilding(cx, cz, 42 + random() * 20, 42 + random() * 20, 150 + random() * 80, (random() - .5) * .3, 2);
        }
      }
    }

    // Water and terrain grid.
    for (let j = 0; j < 113; j++) for (let i = 0; i < 113; i++) {
      const x = (i - 56) * 75, z = (j - 56) * 75;
      const hills = plan.style === "coast" || plan.style === "fortress" ? Math.sin(x * .0019) * 8 + Math.cos(z * .0023) * 6 : 0;
      grid[j * 113 + i] = waterAt(plan, x, z) ? 0 : Math.max(0, hills);
    }

    return {
      geo, grid, bridges, extra: [], layer: { matched: [], suppressed: [], roofs: [] }, usage,
      satellite: satellite(plan, geo),
      plan: { name: plan.name, sector: plan.sector, style: plan.style, landmarks: plan.landmarks }
    };
  }

  function satellite(plan, geo) {
    if (typeof document === "undefined") return "";
    const c = document.createElement("canvas");
    c.width = c.height = 1024;
    const g = c.getContext("2d");
    if (!g) return "";
    const palette = plan.style === "arctic" ? ["#26313b", "#dbe8ed", "#8ea6b3"] : plan.style === "resort" ? ["#3d3a2f", "#e5cf9d", "#9f8458"] : plan.style === "industrial" ? ["#2e3337", "#c6b7a3", "#8b6e55"] : ["#242d34", "#d9cbb2", "#9c876e"];
    g.fillStyle = palette[0]; g.fillRect(0, 0, 1024, 1024);
    const to = (x, z) => [512 + x / 1600 * 480, 512 + z / 1600 * 480];
    g.strokeStyle = "rgba(160,205,220,.14)"; g.lineWidth = 1;
    for (let i = 0; i < 20; i++) { const p = 32 + i * 48; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, 1024); g.moveTo(0, p); g.lineTo(1024, p); g.stroke(); }
    for (const poly of geo.g) {
      g.beginPath();
      for (let i = 0; i < poly.length; i += 2) { const p = to(poly[i], poly[i + 1]); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }
      g.closePath(); g.fillStyle = "rgba(70,112,76,.9)"; g.fill();
    }
    for (const poly of geo.w) {
      g.beginPath();
      for (let i = 0; i < poly.length; i += 2) { const p = to(poly[i], poly[i + 1]); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }
      g.closePath(); g.fillStyle = "rgba(30,92,126,.96)"; g.fill();
    }
    for (const road of geo.r) {
      g.beginPath();
      for (let i = 1; i < road.length; i += 2) { const p = to(road[i], road[i + 1]); i === 1 ? g.moveTo(p[0], p[1]) : g.lineTo(p[0], p[1]); }
      g.strokeStyle = "rgba(30,38,43,.96)"; g.lineWidth = Math.max(3, road[0] * .16); g.stroke();
      g.strokeStyle = "rgba(188,204,208,.44)"; g.lineWidth = Math.max(1, road[0] * .025); g.stroke();
    }
    geo.b.forEach((row, index) => {
      g.beginPath();
      for (let i = 1; i < row.length; i += 2) { const p = to(row[i], row[i + 1]); i === 1 ? g.moveTo(p[0], p[1]) : g.lineTo(p[0], p[1]); }
      g.closePath();
      g.fillStyle = "rgba(0,0,0,.28)"; g.save(); g.translate(4, 5); g.fill(); g.restore();
      g.fillStyle = index % 3 === 0 ? palette[1] : index % 3 === 1 ? palette[2] : "rgba(148,157,160,.72)"; g.globalAlpha = .62; g.fill(); g.globalAlpha = 1;
    });
    for (const [name, x, z, h, r, kind] of plan.landmarks || []) {
      const p = to(x, z);
      g.beginPath(); g.arc(p[0], p[1], Math.max(4, r / 9), 0, Math.PI * 2);
      g.fillStyle = kind === "water" ? "#54d8d2" : "#ffc36b"; g.fill();
      g.strokeStyle = "rgba(7,18,27,.8)"; g.lineWidth = 2; g.stroke();
    }
    const vignette = g.createRadialGradient(512, 512, 120, 512, 512, 620);
    vignette.addColorStop(0, "rgba(0,0,0,0)"); vignette.addColorStop(1, "rgba(2,10,18,.62)");
    g.fillStyle = vignette; g.fillRect(0, 0, 1024, 1024);
    return c.toDataURL("image/jpeg", .86);
  }
  function marks(id) {
    const p = PLANS[id];
    if (!p) return [];
    return p.landmarks.map(([name, x, z, h, r, kind]) => [kind, name, x, z, h, r]);
  }
  function plan(id) {
    const p = PLANS[id];
    return p ? { from: p.from.slice(), height: p.height, sector: p.sector, name: p.name, style: p.style } : null;
  }
  const previews = new Map();
  function preview(id) {
    if (!previews.has(id)) { const b = build(id); previews.set(id, b ? b.satellite : ""); }
    return previews.get(id);
  }
  window.SkywardCityBuilder = { build, marks, plan, preview, plans: PLANS, isCity: (id) => !!PLANS[id] };
})();
