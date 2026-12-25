// Poster art for each day, drawn as SVG so it is small and works offline.
const scenes = (() => {
  // Repeatable "random" numbers, so the skyline looks the same on every visit.
  const seeded = (n) => () => ((n = (n * 16807) % 2147483647) - 1) / 2147483646;

  const sky = (id, ...stops) =>
    `<defs><linearGradient id="${id}" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient></defs><rect width="400" height="300" fill="url(#${id})"/>`;

  function city(seed, base, min, max, fill, light) {
    const r = seeded(seed);
    let x = -6, out = "";
    while (x < 400) {
      const w = 16 + r() * 20, h = min + r() * (max - min), top = base - h;
      out += `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${w.toFixed(1)}" height="${(h + 1).toFixed(1)}" fill="${fill}"/>`;
      if (light) {
        for (let wy = top + 6; wy < base - 5; wy += 7)
          for (let wx = x + 4; wx < x + w - 4; wx += 6)
            if (r() > 0.52) out += `<rect x="${wx.toFixed(1)}" y="${wy.toFixed(1)}" width="2.6" height="3.4" fill="${light}" opacity="${(0.45 + r() * 0.55).toFixed(2)}"/>`;
      }
      x += w + (r() > 0.7 ? 3 : 0);
    }
    return out;
  }

  function stars(seed, count, maxY) {
    const r = seeded(seed);
    return Array.from({ length: count }, () =>
      `<circle cx="${(r() * 400).toFixed(1)}" cy="${(r() * maxY).toFixed(1)}" r="${(0.5 + r() * 0.8).toFixed(1)}" fill="#fff" opacity="${(0.35 + r() * 0.5).toFixed(2)}"/>`).join("");
  }

  function burst(x, y, size, color) {
    let out = "";
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      out += `<path d="M${(x + c * size * 0.35).toFixed(1)} ${(y + s * size * 0.35).toFixed(1)}L${(x + c * size).toFixed(1)} ${(y + s * size).toFixed(1)}"/>`;
    }
    return `<g class="glow" stroke="${color}" stroke-width="2" stroke-linecap="round">${out}</g>`;
  }

  const cloud = (x, y, k, o) =>
    `<path transform="translate(${x} ${y}) scale(${k})" d="M0 20a12 12 0 0 1 5-23 20 20 0 0 1 37-7 15 15 0 0 1 22 12 10 10 0 0 1 2 18z" fill="#fff" opacity="${o}"/>`;

  const cabin = (x, y, color) =>
    `<g transform="translate(${x} ${y})"><path d="M0 0v9" stroke="#17393a" stroke-width="2"/><rect x="-11" y="9" width="22" height="18" rx="5" fill="${color}"/><rect x="-8" y="12" width="16" height="7" rx="2" fill="#dff1ea"/></g>`;

  const lantern = (x, y, k) =>
    `<g transform="translate(${x} ${y})"><path d="M0 0v12" stroke="#f2c14e" stroke-width="1.5"/><g transform="translate(0 12) scale(${k})"><rect x="-9" width="18" height="5" rx="1" fill="#f2c14e"/><ellipse cy="24" rx="25" ry="20" fill="#d8342b"/><path d="M-10 6q-9 18 0 36M10 6q9 18 0 36M0 5v38" stroke="#a81f1c" stroke-width="2" fill="none"/><rect x="-9" y="43" width="18" height="5" rx="1" fill="#f2c14e"/><path d="M-4 48v14M0 48v18M4 48v14" stroke="#f2c14e" stroke-width="2"/></g></g>`;

  const tower = (x, base, w, h, roof) =>
    `<rect x="${x - w / 2}" y="${base - h}" width="${w}" height="${h}" fill="#d9c6ee"/><rect x="${x}" y="${base - h}" width="${w / 2}" height="${h}" fill="#b79bd6"/><path d="M${x - w / 2 - 3} ${base - h}L${x} ${base - h - roof}L${x + w / 2 + 3} ${base - h}z" fill="#3f6fb5"/><rect x="${x - 2}" y="${base - h + 8}" width="4" height="8" rx="2" fill="#ffd978"/>`;

  return {
    // Harbour at night, with a Star Ferry
    27: sky("s27", [0, "#101a44"], [0.5, "#37306f"], [0.85, "#b1527f"]) + stars(7, 45, 150) +
      city(11, 226, 40, 82, "#2b2a63") + city(42, 232, 22, 92, "#141a40", "#ffd27a") +
      `<rect y="231" width="400" height="69" fill="#1a2154"/>` +
      `<g stroke-width="2" stroke-linecap="round" opacity=".6"><path stroke="#ffd27a" d="M24 242h26M96 248h34M178 240h22M262 246h40M344 241h30M60 262h18M320 266h30"/><path stroke="#e07aa0" d="M140 258h24M220 256h16M20 278h36M370 284h20"/></g>` +
      `<g class="drift"><g transform="translate(210 243)"><path d="M0 18h112l-10 18H10z" fill="#1c7a55"/><rect x="8" y="6" width="96" height="12" fill="#f6f1e2"/><rect x="18" y="-6" width="76" height="11" fill="#f6f1e2"/><rect x="14" y="-9" width="84" height="4" fill="#1c7a55"/><rect x="50" y="-20" width="12" height="11" fill="#f6f1e2"/><path d="M14 10h84M24 0h64" stroke="#e0a63a" stroke-width="4" stroke-dasharray="7 4"/></g></g>`,

    // Lantau hills, cable car and the Big Buddha
    28: sky("s28", [0, "#0c4f58"], [0.5, "#3c9488"], [0.85, "#f3d9a0"]) +
      `<circle cx="92" cy="176" r="24" fill="#fff0c4"/>` +
      `<path d="M0 214q50-42 100-20t96-22 96 14 108-26v140H0z" fill="#5ba38c"/>` +
      `<path d="M170 300q40-92 118-108t112 38v70z" fill="#2f7d69"/>` +
      `<g transform="translate(296 136) scale(.9)"><path d="M-40 66h80l8 12h-96z" fill="#d9c79a"/><path d="M-37 54h74q4 8-4 13h-66q-8-5-4-13z" fill="#6f5330"/><path d="M-12 14q-11 3-13 23-13 5-13 13 0 5 6 5h64q6 0 6-5 0-8-13-13-2-20-13-23z" fill="#8f6d3f"/><path d="M0 12q14 2 14 25 11 4 24 10 0 8-6 8H0z" fill="#765833"/><circle cy="3" r="10" fill="#8f6d3f"/><circle cy="-8" r="4.5" fill="#765833"/></g>` +
      `<path d="M0 262q70-46 150-22t130 30 120-10v40H0z" fill="#17574c"/>` +
      `<path d="M-5 158L405 222" stroke="#17393a" stroke-width="1.6"/><g class="ride">${cabin(60, 168, "#d8432f")}${cabin(190, 188.5, "#f0b33c")}</g>`,

    // Sunset from The Peak, with the tram climbing
    29: sky("s29", [0, "#43205a"], [0.45, "#b43e62"], [0.85, "#f9a65a"]) +
      `<circle cx="296" cy="188" r="36" fill="#ffe0a0"/>` +
      `<path d="M0 226q60-26 120-12t130-10 150 10v86H0z" fill="#a04468" opacity=".7"/>` +
      city(23, 262, 30, 96, "#5d2552", "#ffc873") +
      `<path d="M-5 300V282L405 168V300z" fill="#2a1638"/><path d="M-5 276L405 162" stroke="#f3c08a" stroke-width="2.5"/>` +
      `<g class="climb"><g transform="translate(120 241) rotate(-15.5)"><rect x="-50" y="-37" width="100" height="33" rx="6" fill="#b3272d"/><rect x="-50" y="-14" width="100" height="5" fill="#f6e7c8"/><g fill="#ffe3a0"><rect x="-43" y="-32" width="15" height="14" rx="2"/><rect x="-24" y="-32" width="15" height="14" rx="2"/><rect x="-5" y="-32" width="15" height="14" rx="2"/><rect x="14" y="-32" width="15" height="14" rx="2"/><rect x="33" y="-32" width="11" height="14" rx="2"/></g></g></g>`,

    // A castle with fireworks
    30: sky("s30", [0, "#2a1552"], [0.55, "#6a3594"], [1, "#d983b4"]) + stars(19, 40, 170) +
      burst(76, 164, 32, "#ffd978") + burst(334, 152, 38, "#ff9fc4") + burst(130, 212, 17, "#9fe3f2") + burst(286, 212, 14, "#ffd978") +
      `<path d="M0 262q100-26 200-14t200-6v58H0z" fill="#44246b"/>` +
      tower(152, 268, 20, 58, 26) + tower(256, 268, 20, 58, 26) + tower(178, 268, 18, 84, 30) + tower(230, 268, 18, 84, 30) + tower(204, 268, 24, 106, 38) +
      `<rect x="142" y="232" width="124" height="38" fill="#e8daf6"/><path d="M142 232v-6h9v6h9v-6h9v6h9v-6h9v6h9v-6h9v6h9v-6h9v6h9v-6h9v6h9v-6h8v6z" fill="#e8daf6"/><path d="M190 270v-14a14 14 0 0 1 28 0v14z" fill="#4a2a72"/>` +
      `<path d="M0 270q110-12 200-2t200-2v34H0z" fill="#2c1650"/>`,

    // Flying home above the clouds
    31: sky("s31", [0, "#1a4a80"], [0.5, "#5e9fcd"], [0.9, "#fbdcb4"]) +
      `<circle cx="78" cy="226" r="32" fill="#fff1c9"/>` + cloud(20, 186, 0.9, 0.55) + cloud(296, 152, 0.8, 0.5) +
      `<g class="fly"><g transform="translate(222 196) rotate(-12)"><path d="M-74 0q0-10 14-10H46q24 0 34 11-8 9-28 9h-108q-18 0-18-10z" fill="#fff"/><path d="M-74 0q0 10 18 10H52q20 0 28-9z" fill="#dfe8ef"/><path d="M-70-6l-14-26h15l20 23z" fill="#e2572b"/><path d="M10 3l-34 36h15L36 3z" fill="#b9c9d6"/><path d="M8-9l-22-20h10L28-9z" fill="#cfdbe4"/><path d="M-46-2h84" stroke="#3b6f9c" stroke-width="4" stroke-dasharray="4 5"/><path d="M58-6h10l6 5H58z" fill="#3b6f9c"/></g></g>` +
      cloud(-20, 254, 2, 0.95) + cloud(110, 266, 1.8, 0.9) + cloud(222, 256, 2, 0.95) + cloud(330, 262, 1.8, 0.9) + `<rect y="284" width="400" height="16" fill="#fff" opacity=".95"/>`,

    // Lanterns for the cost page
    cost: sky("sinfo", [0, "#17322c"], [1, "#3c7461"]) + stars(3, 30, 200) +
      `<path d="M-5 122Q100 176 200 146T405 112" stroke="#f2c14e" stroke-width="1.5" fill="none"/>` +
      lantern(48, 142, 0.95) + lantern(124, 153, 1.2) + lantern(204, 145, 0.95) + lantern(280, 127, 1.2) + lantern(358, 117, 0.95),
  };
})();

const iconPaths = {
  plane: '<path d="M21 15v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V8l-8 5v2l8-2.5V18l-2 1.5V21l3.500-1 3.500 1v-1.500L13 18v-5.500z" fill="currentColor" stroke="none"/>',
  train: '<rect x="5" y="3" width="14" height="13" rx="3"/><path d="M5 10h14M9 16l-2 5M15 16l2 5"/>',
  bus: '<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/>',
  cable: '<path d="M3 5l18-3M12 4v4"/><rect x="5" y="8" width="14" height="12" rx="3"/><path d="M5 14h14"/>',
  food: '<path d="M5 3v5a2.500 2.500 0 0 0 5 0V3M7.500 10.500V21M17 21V3c-2.500 1-3.500 5-3.500 9H17"/>',
  shop: '<path d="M5 8h14l-1 12H6zM9 8V7a3 3 0 0 1 6 0v1"/>',
  bed: '<path d="M3 5v14M3 16h18v3M21 16v-2a4 4 0 0 0-4-4h-7v6"/><circle cx="6.500" cy="11.500" r="1.500"/>',
  star: '<path d="M12 2l2.500 7.500L22 12l-7.500 2.500L12 22l-2.500-7.500L2 12l7.500-2.500z" fill="currentColor" stroke="none"/>',
  sight: '<path d="M2 19L9 6l5 9 2-3 6 7z"/>',
  bag: '<rect x="6" y="7" width="12" height="13" rx="2"/><path d="M9 7V3h6v4M10 11v5M14 11v5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.500v.1"/>',
};
const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]}</svg>`;
