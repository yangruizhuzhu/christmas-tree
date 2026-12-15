import { a as e, i as t, r as n, t as r } from "./gl.js";
var i = Math.PI * 2,
  a = Math.PI * (3 - Math.sqrt(5));
function o(e) {
  return () => {
    e = (e + 0x6d2b79f5) | 0;
    let t = Math.imul(e ^ (e >>> 15), 1 | e);
    return (
      (t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t),
      ((t ^ (t >>> 14)) >>> 0) / 4294967296
    );
  };
}
var s = (e) => Math.min(1, Math.max(0, e)),
  c = (e) => e * e * (3 - 2 * e),
  l = (e) => 1 - (1 - e) ** 3 * (1 - 3.2 * e),
  u = (e) => {
    let t = 1 - e;
    return 1 - (t * t * t * (t * (t * 6 - 15) + 10) - 0.35 * t * e ** 3);
  },
  d = (e, t, n) => e + (t - e) * n,
  f = (e, t, n, r) => e + (t - e) * (1 - Math.exp(-n * r)),
  p = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]],
  m = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]],
  h = (e, t) => [e[0] * t, e[1] * t, e[2] * t],
  g = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2],
  _ = (e, t, n) => p(e, h(m(t, e), n)),
  v = (e, t) => [
    e[1] * t[2] - e[2] * t[1],
    e[2] * t[0] - e[0] * t[2],
    e[0] * t[1] - e[1] * t[0],
  ];
function y(e, t = [0, 1, 0]) {
  let n = Math.hypot(...e);
  return n < 1e-6 ? t : h(e, 1 / n);
}
function b([e, t, n], r) {
  let i = Math.cos(r),
    a = Math.sin(r);
  return [i * e + a * n, t, -a * e + i * n];
}
function x(e, t, n) {
  let r = Math.cos(n),
    i = Math.sin(n);
  return p(p(h(e, r), h(v(t, e), i)), h(t, g(t, e) * (1 - r)));
}
function ee(e, t, n, r, i) {
  let a = 1 / Math.tan(t / 2);
  (e.fill(0),
    (e[0] = a / n),
    (e[5] = a),
    (e[10] = (i + r) / (r - i)),
    (e[11] = -1),
    (e[14] = (2 * i * r) / (r - i)));
}
function te(e, t, n, r) {
  let i = y(m(t, n)),
    a = y(v(r, i), [1, 0, 0]),
    o = v(i, a);
  e.set([
    a[0],
    o[0],
    i[0],
    0,
    a[1],
    o[1],
    i[1],
    0,
    a[2],
    o[2],
    i[2],
    0,
    -g(a, t),
    -g(o, t),
    -g(i, t),
    1,
  ]);
}
function ne(e, t, n) {
  for (let r = 0; r < 4; r++)
    for (let i = 0; i < 4; i++) {
      let a = 0;
      for (let e = 0; e < 4; e++)
        a += (t[e * 4 + i] ?? 0) * (n[r * 4 + e] ?? 0);
      e[r * 4 + i] = a;
    }
}
function re(e, [t, n, r], i, a) {
  let o = (t) => e[t] ?? 0,
    s = o(3) * t + o(7) * n + o(11) * r + o(15);
  if (s <= 0) return null;
  let c = (o(0) * t + o(4) * n + o(8) * r + o(12)) / s,
    l = (o(1) * t + o(5) * n + o(9) * r + o(13)) / s;
  return [(c * 0.5 + 0.5) * i, (0.5 - l * 0.5) * a, s];
}
const S = { width: 1, height: 1 },
  C = S;
var N = { base: -4.1, height: 9.8, radius: 3.8, tiers: 6, trunk: 1.8 },
  P = N.base - N.trunk,
  F = [0, N.base + N.height + 0.35, 0],
  Ae = 4.5,
  je = 6.35,
  I = {
    foliage: 0,
    garland: 1,
    glint: 2,
    star: 3,
    ground: 4,
    snow: 5,
    flare: 6,
    bokeh: 7,
    spark: 8,
    dust: 9,
    trunk: 10,
    pearl: 11,
    ornament: 12,
  },
  Me = 5.5,
  Ne = 0.075,
  L = { center: -0.6, radius: 8.2, far: 12.5, spokes: 130 };
function R(e) {
  let t = (e * N.tiers) % 1;
  return N.radius * Math.max(0, 1 - e) * (1 - 0.17 * Math.sqrt(t));
}
function z(e, t, n) {
  return [
    Math.cos(t) * n,
    N.base + e * N.height - 0.3 * (n / N.radius),
    Math.sin(t) * n,
  ];
}
var Pe = (e) => 0.03 + 0.92 * e;
function Fe(e, t, n, r, a, o) {
  let s = Pe(e);
  return z(s, e * n * i + r, N.radius * (1 - s) * a + o + t);
}
function Ie() {
  let e = [],
    t = [];
  for (let n = 0; n < N.tiers - 1; n++) {
    let r = (n + 0.002) / N.tiers,
      a = R(r) + 0.05,
      o = Math.max(5, Math.round(a * 3.2)),
      s = 0.12 + 0.06 * a,
      c = n * 0.9;
    for (let n = 0; n < o; n++) {
      let l = c + (n / o) * i;
      t.push({ point: z(r, l, a), h: r, reach: a });
      let u = Math.round(((i / o) * a + s) / Ne);
      for (let t = 1; t < u; t++) {
        let n = t / u,
          c = Math.sin(Math.PI * n),
          d = z(r, l + (n * i) / o, a + 0.04 * c);
        ((d[1] -= s * c), e.push({ point: d, h: r }));
      }
    }
  }
  return { pearls: e, hooks: t };
}
function Le(e) {
  let { pearls: t, hooks: n } = Ie(),
    r = o(1225),
    s = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(i * r()),
    c = (t) => Math.round(t * e),
    l = {
      shell: c(9e3),
      volume: c(5200),
      garland: c(1500),
      glint: c(560),
      pearl: t.length,
      hook: n.length,
      bauble: c(130),
      star: c(280),
      trunk: c(360),
      ground: c(3200),
      snow: c(420),
      flare: 1,
      bokeh: 0,
      spark: c(2e3),
      dust: c(950),
    },
    u = new Float32Array(Object.values(l).reduce((e, t) => e + t) * 10),
    d = 0,
    f = (e, t, n, r, i, a) => {
      (u.set([...e, ...t, n, r, i, a], d), (d += 10));
    },
    p = (e, t, n) => e + (t - e) * r() ** n,
    m = (e) => Math.min(1, (1 - e) * 0.75 + r() * 0.25),
    h = (e) => 1 - Math.sqrt(1 - e),
    g = () => [r() * 2 - 1, r() * i],
    _ = (e, t, n) => [Math.sqrt(1 - e * e) * n, t, L.center + e * n],
    v = Array.from({ length: L.spokes }, () => ({
      heading: g(),
      length: L.radius * (0.3 + 0.7 * r() ** 0.7),
    })),
    y = () => {
      let e = r();
      if (e < 0.46) return _(...g(), 1 + (L.far - 1) * r() ** 0.8);
      let { heading: t, length: n } = v[Math.floor(r() * v.length)],
        i = e > 0.88,
        a = i ? 0.05 : 0.016,
        o = Math.max(-0.999, Math.min(0.999, t[0] + s() * a)),
        c = t[1] + (s() * a) / Math.sqrt(1 - o * o);
      return _(o, c, i ? n + s() * 0.22 : 0.5 + (n - 0.5) * r() ** 0.6);
    },
    b = (e, t, n, r, i) => f(e, y(), t, n, r, i);
  for (let e = 0; e < l.shell; e++) {
    let t = h((e + 0.5) / l.shell),
      n = R(t) * (1.02 - 0.16 * r() ** 2),
      i = (t * N.tiers) % 1 < 0.085 && r() < 0.75,
      o = r(),
      s = i ? 1 : o < 0.1 ? 2 : o < 0.3 ? 3 : 0,
      c = 1 - 0.48 * t;
    b(z(t, e * a, n), s + r(), m(t), p(0.036, 0.11, 2.4) * c, I.foliage);
  }
  for (let e = 0; e < l.volume; e++) {
    let e = h(r()),
      t = R(e) * r() ** 0.4,
      n = 1 - 0.48 * e;
    b(z(e, r() * i, t), r(), m(e), p(0.04, 0.12, 2.2) * n, I.foliage);
  }
  let x = Math.round(l.garland * 0.62);
  for (let e = 0; e < l.garland; e++) {
    let t = r(),
      n = Pe(t),
      i = 1 - 0.45 * n,
      a = e < x,
      o = a
        ? Fe(t, s() * 0.045, Me, 0, 0.97, 0.12)
        : Fe(t, s() * 0.045, -3.5, 1.2, 1.03, 0.18);
    ((o[1] += s() * 0.035),
      b(
        o,
        +!a + t,
        m(n),
        (a ? p(0.068, 0.19, 1.8) : p(0.058, 0.16, 1.9)) * i,
        I.garland,
      ));
  }
  for (let e = 0; e < l.glint; e++) {
    let e = 0.04 + 0.92 * h(r()),
      t = R(e) * (0.98 + r() * 0.08);
    b(z(e, r() * i, t), r(), m(e), p(0.065, 0.15, 1.8), I.glint);
  }
  for (let { point: e, h: n } of t)
    b(e, r(), m(n), 0.058 + r() * 0.018, I.pearl);
  let ee = { first: d / 10, count: l.hook + l.bauble };
  n.forEach(({ point: e, h: t, reach: n }, i) => {
    let a = 0.26 + 0.02 * n;
    b([e[0], e[1] - a * 0.42, e[2]], (i % 2) * 2 + r(), m(t), a, I.ornament);
  });
  for (let e = 0; e < l.bauble; e++) {
    let e = 0.06 + 0.84 * h(r()),
      t = R(e) * 0.97 + 0.06,
      n = r(),
      a = n < 0.3 ? 0 : n < 0.55 ? 1 : n < 0.8 ? 2 : 3;
    b(z(e, r() * i, t), a + r(), m(e), p(0.2, 0.3, 2), I.ornament);
  }
  for (let e = 0; e < l.star; e++) {
    let e = r() * 2 - 1,
      t = r() * i,
      n = Math.sqrt(1 - e * e),
      a = 0.1 + Math.abs(s()) * 0.55;
    f(
      [F[0] + Math.cos(t) * n * a, F[1] + e * a, F[2] + Math.sin(t) * n * a],
      [Math.abs(s()) * 0.6, r() * i, L.center + s() * 0.4],
      r(),
      0,
      p(0.045, 0.14, 2),
      I.star,
    );
  }
  for (let e = 0; e < l.trunk; e++) {
    let e = r(),
      t = P + e * (N.base + 0.6 - P),
      n = (0.16 - 0.05 * e) * (0.6 + 0.4 * Math.sqrt(r())),
      a = r() * i;
    b(
      [Math.cos(a) * n, t, Math.sin(a) * n],
      r(),
      m(0),
      p(0.045, 0.13, 2.2),
      I.trunk,
    );
  }
  for (let e = 0; e < l.ground; e++) {
    let e = r(),
      t = e < 0.2 ? 1 : e < 0.36 ? 2 : 0,
      n =
        t === 1
          ? Ae + s() * 0.035
          : t === 2
            ? je + s() * 0.045
            : 0.25 + 7.5 * r() ** 1.45,
      a = r() * i,
      o = [Math.cos(a) * n, P + 0.02, Math.sin(a) * n],
      c = t > 0 ? p(0.045, 0.11, 1.8) : p(0.05, 0.16, 2.2);
    f(
      o,
      _(...g(), 2 + (L.far - 2) * r()),
      t + r(),
      0.6 + r() * 0.4,
      c,
      I.ground,
    );
  }
  for (let e = 0; e < l.snow; e++)
    f(
      [(r() - 0.5) * 38, (r() - 0.5) * 20, -16 + r() * 23],
      [0, 0, 0],
      r(),
      0,
      0.07 + r() ** 2 * 0.1,
      I.snow,
    );
  f(F, [0, 0, L.center], 0, 0, 6.2, I.flare);
  for (let e = 0; e < l.spark; e++) {
    let t = r() * 2 - 1,
      n = r() * i,
      a = Math.sqrt(1 - t * t),
      o = 2.2 + r() * 5.2;
    f(
      [Math.cos(n) * a * o, t * o + 0.7, Math.sin(n) * a * o],
      [e % 2, 2.8 + r() * 2.8, r()],
      r(),
      0,
      p(0.055, 0.16, 1.7),
      I.spark,
    );
  }
  for (let e = 0; e < l.dust; e++) {
    let t = +(e % 3 == 0);
    f(
      [r() * i, 0.018 + r() * 0.032, 0.2 + r() * 1.65],
      [0, 0, 0],
      t + r(),
      0,
      p(0.065, 0.2, 2),
      I.dust,
    );
  }
  return { data: u, solid: ee };
}
var B = [
    ...Object.entries(I).map(
      ([e, t]) => `const int ${e.toUpperCase()} = ${t};`,
    ),
    `const float BASE = ${N.base.toFixed(3)};`,
    `const float HEIGHT = ${N.height.toFixed(3)};`,
    `const float RADIUS = ${N.radius.toFixed(3)};`,
    `const float TIERS = ${N.tiers.toFixed(1)};`,
    `const float BLAST_Y = ${L.center.toFixed(3)};`,
    `const float BLAST_R = ${L.radius.toFixed(3)};`,
    `const float REACH = ${L.far.toFixed(3)};`,
    `const float FLOOR = ${P.toFixed(3)};`,
    `const vec3 TOP = vec3(${F.map((e) => e.toFixed(3)).join(`, `)});`,
    `const float SPIKES = 5.8;`,
    `const float PI = 3.14159265;`,
    `const float TAU = 6.28318531;`,
  ].join(`
`),
  V = `
layout(std140) uniform Palette {
  vec4 uPalette[17];
  vec4 SURFACE[11];
};
#define GOLD uPalette[0].rgb
#define CHAMPAGNE uPalette[1].rgb
#define IVORY uPalette[2].rgb
#define PLATINUM uPalette[3].rgb
#define SAPPHIRE uPalette[4].rgb
#define AURORA uPalette[5].rgb
#define ROSE uPalette[6].rgb
#define BLUSH uPalette[7].rgb
#define NEBULA uPalette[8].rgb
#define BAUBLE uPalette[9].rgb
#define BAUBLE_SOFT uPalette[10].rgb
#define BULB_A uPalette[11].rgb
#define BULB_B uPalette[12].rgb
#define NIGHT_LOW uPalette[13].rgb
#define NIGHT_HIGH uPalette[14].rgb
#define GRADE_LOW uPalette[15].rgb
#define GRADE_HIGH uPalette[16].rgb
`,
  Re = `
vec3 spinY(vec3 p, float a) {
  float c = cos(a);
  float s = sin(a);
  return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
}`,
  ze = {
    lacquer: [0.012, 0.011, 0.01, 0.9, 0, 0],
    blush: [0.86, 0.4, 0.48, 0.4, 0, 0],
    ivory: [0.6, 0.53, 0.43, 0.3, 0, 0],
    champagne: [0.72, 0.55, 0.34, 0.65, 0.35, 0],
    gold: [0.95, 0.66, 0.32, 0.8, 1, 0],
    rose: [0.55, 0.07, 0.16, 0.55, 0, 0.5],
    plush: [0.36, 0.24, 0.14, 0.05, 0, 1],
    suede: [0.55, 0.42, 0.29, 0.05, 0, 1],
    onyx: [0.004, 0.004, 0.004, 1, 0, 0],
    porcelain: [0.66, 0.56, 0.46, 0.55, 0, 0],
    fleece: [0.7, 0.68, 0.64, 0.05, 0, 1],
  },
  xmT = {
    rose: {
      c: [
        [1, 0.56, 0.18],
        [1, 0.8, 0.48],
        [1, 0.95, 0.86],
        [0.82, 0.88, 1],
        [0.08, 0.34, 0.96],
        [0.16, 0.66, 1],
        [0.94, 0.24, 0.6],
        [1, 0.5, 0.62],
        [0.46, 0.16, 0.86],
        [0.94, 0.24, 0.6],
        [1, 0.5, 0.62],
        [1, 0.5, 0.62],
        [0.94, 0.24, 0.6],
        [0.0022, 0.001, 0.004],
        [0.0003, 0.0004, 0.002],
        [0.9, 0.92, 1.12],
        [1.04, 1, 0.95],
      ],
      s: {},
      card: {
        ink: "#f4ead8",
        soft: "rgb(244 234 216 / 0.6)",
        gold: "#d9b77e",
        glow: "rgb(230 190 120 / 0.45)",
        paper: ["#4a1d33", "#210d19"],
        frame: "rgb(217 183 126 / 0.5)",
      },
    },
    pine: {
      c: [
        [1, 0.6, 0.22],
        [1, 0.82, 0.52],
        [1, 0.95, 0.84],
        [0.84, 0.96, 0.9],
        [0.03, 0.3, 0.4],
        [0.16, 0.86, 0.62],
        [0.05, 0.5, 0.28],
        [0.4, 0.84, 0.54],
        [0.08, 0.24, 0.52],
        [0.82, 0.05, 0.08],
        [1, 0.36, 0.28],
        [1, 0.3, 0.22],
        [1, 0.66, 0.3],
        [0.0011, 0.0024, 0.0017],
        [0.0002, 0.0008, 0.0011],
        [0.9, 1.02, 1.02],
        [1.04, 1, 0.94],
      ],
      s: {
        blush: [0.6, 0.08, 0.1],
        rose: [0.04, 0.26, 0.14],
        porcelain: [0.62, 0.6, 0.52],
      },
      card: {
        ink: "#eef2e6",
        soft: "rgb(238 242 230 / 0.6)",
        gold: "#d8b878",
        glow: "rgb(220 190 120 / 0.42)",
        paper: ["#173a2a", "#08180f"],
        frame: "rgb(216 184 120 / 0.5)",
      },
    },
    frost: {
      c: [
        [0.78, 0.86, 1],
        [0.86, 0.92, 1],
        [0.96, 0.98, 1],
        [0.86, 0.92, 1],
        [0.08, 0.28, 0.9],
        [0.3, 0.82, 1],
        [0.28, 0.54, 1],
        [0.64, 0.82, 1],
        [0.4, 0.34, 0.96],
        [0.32, 0.6, 1],
        [0.86, 0.92, 1],
        [0.62, 0.84, 1],
        [0.76, 0.66, 1],
        [0.0007, 0.0014, 0.0036],
        [0.0002, 0.0005, 0.0022],
        [0.92, 0.96, 1.12],
        [0.98, 1, 1.04],
      ],
      s: {
        blush: [0.68, 0.78, 0.92],
        rose: [0.14, 0.24, 0.52],
        gold: [0.8, 0.83, 0.88],
        champagne: [0.74, 0.78, 0.86],
        ivory: [0.7, 0.74, 0.8],
        porcelain: [0.72, 0.76, 0.82],
      },
      card: {
        ink: "#eef3fb",
        soft: "rgb(238 243 251 / 0.6)",
        gold: "#c5d3e8",
        glow: "rgb(180 205 240 / 0.45)",
        paper: ["#1d2c4a", "#0a1022"],
        frame: "rgb(197 211 232 / 0.5)",
      },
    },
    dream: {
      c: [
        [0.86, 0.7, 1],
        [0.92, 0.84, 1],
        [0.98, 0.95, 1],
        [0.86, 0.88, 1],
        [0.22, 0.18, 0.96],
        [0.42, 0.62, 1],
        [0.52, 0.22, 0.95],
        [0.8, 0.62, 1],
        [0.74, 0.22, 0.92],
        [0.36, 0.42, 1],
        [0.94, 0.74, 1],
        [0.5, 0.86, 1],
        [1, 0.52, 0.88],
        [0.0018, 0.001, 0.0042],
        [0.0004, 0.0004, 0.0026],
        [0.96, 0.9, 1.14],
        [1.02, 0.98, 1.02],
      ],
      s: {
        blush: [0.66, 0.56, 0.9],
        rose: [0.26, 0.16, 0.56],
        gold: [0.8, 0.74, 0.92],
        champagne: [0.76, 0.7, 0.88],
        ivory: [0.74, 0.7, 0.82],
        porcelain: [0.72, 0.68, 0.82],
      },
      card: {
        ink: "#f1edfb",
        soft: "rgb(241 237 251 / 0.6)",
        gold: "#cbb8f0",
        glow: "rgb(190 165 245 / 0.45)",
        paper: ["#2c1f55", "#110a26"],
        frame: "rgb(203 184 240 / 0.5)",
      },
    },
    champagne: {
      c: [
        [1, 0.62, 0.24],
        [1, 0.84, 0.56],
        [1, 0.96, 0.88],
        [1, 0.95, 0.88],
        [0.28, 0.2, 0.1],
        [1, 0.8, 0.52],
        [0.82, 0.52, 0.24],
        [1, 0.8, 0.56],
        [0.48, 0.32, 0.18],
        [0.96, 0.7, 0.32],
        [1, 0.92, 0.8],
        [1, 0.86, 0.62],
        [1, 0.7, 0.4],
        [0.0023, 0.0017, 0.0011],
        [0.0006, 0.0005, 0.0004],
        [1, 0.96, 0.94],
        [1.05, 1, 0.92],
      ],
      s: {
        blush: [0.84, 0.72, 0.56],
        rose: [0.5, 0.34, 0.18],
        porcelain: [0.72, 0.66, 0.56],
      },
      card: {
        ink: "#f6eedf",
        soft: "rgb(246 238 223 / 0.6)",
        gold: "#e2c58c",
        glow: "rgb(235 205 140 / 0.45)",
        paper: ["#3a2c1c", "#150f08"],
        frame: "rgb(226 197 140 / 0.5)",
      },
    },
  },
  xmK = (e) => {
    let t = String(e ?? ``).split(`,`);
    if (t.length !== 4 || !t.every((e) => /^#[0-9a-f]{6}$/i.test(e)))
      return null;
    let h = (e) => [1, 3, 5].map((t) => parseInt(e.slice(t, t + 2), 16) / 255),
      m = (e, t, n) => e.map((e, r) => e + (t[r] - e) * n),
      u = (e) => {
        let t = Math.max(...e, 0.02);
        return e.map((e) => e / t);
      },
      k = (e, t) => e.map((e) => e * t),
      q = (e) => e.map((e) => e * e),
      g = (e, t) => {
        let n = (e[0] + e[1] + e[2]) / 3;
        return e.map((e) => 1 + (e - n) * t);
      },
      x = (e) =>
        `#` +
        e
          .map((e) =>
            Math.round(Math.min(1, Math.max(0, e)) * 255)
              .toString(16)
              .padStart(2, `0`),
          )
          .join(``),
      W = [1, 1, 1],
      [T, L, A, S] = t.map(h),
      Tn = u(T),
      Ln = u(L),
      An = u(A),
      Sn = u(S),
      CH = m(Ln, W, 0.35),
      IV = m(Ln, W, 0.8);
    return {
      c: [
        Ln,
        CH,
        IV,
        m(Sn, W, 0.75),
        q(Sn),
        Sn,
        m(T, Tn, 0.45),
        m(Tn, W, 0.3),
        k(u(m(q(Sn), q(Tn), 0.5)), 0.86),
        A,
        m(An, CH, 0.45),
        m(An, W, 0.15),
        m(An, Ln, 0.5),
        u(m(q(Tn), q(Sn), 0.5)).map((e) => 6e-4 + e * 0.0034),
        u(q(Sn)).map((e) => 2e-4 + e * 0.0018),
        g(Sn, 0.3),
        g(Ln, 0.1),
      ],
      s: {
        blush: k(m(Tn, W, 0.25), 0.8),
        rose: k(T, 0.55),
        gold: k(Ln, 0.95),
        champagne: k(CH, 0.72),
        ivory: k(IV, 0.62),
      },
      card: {
        ink: x(m(W, Ln, 0.08)),
        soft: `rgb(${m(W, Ln, 0.08)
          .map((e) => Math.round(e * 255))
          .join(` `)} / 0.6)`,
        gold: x(k(m(Ln, W, 0.45), 0.86)),
        glow: `rgb(${k(m(Ln, W, 0.3), 255)
          .map(Math.round)
          .join(` `)} / 0.45)`,
        paper: [x(k(T, 0.3)), x(k(T, 0.1))],
        frame: `rgb(${k(m(Ln, W, 0.45), 220)
          .map(Math.round)
          .join(` `)} / 0.5)`,
      },
      css: {
        "--gold": x(k(m(Ln, W, 0.45), 0.88)),
        "--sky-a": x(Sn) + `24`,
        "--sky-b": x(Tn) + `1a`,
      },
    };
  },
  xmP = (e, r) => {
    let t = (e === `custom` && xmK(r)) || xmT[e] || xmT.rose,
      n = new Float32Array((17 + 11) * 4);
    (t.c.forEach((e, t) => n.set(e, t * 4)),
      Object.entries(ze).forEach(([e, r], i) =>
        n.set([...(t.s[e] ?? r.slice(0, 3)), r[3]], (17 + i) * 4),
      ));
    return { data: n, card: t.card, css: t.css };
  },
  Be = Object.fromEntries(Object.keys(ze).map((e, t) => [e, t])),
  Ve = (e, t, n) =>
    `const ${e} ${t}[${Object.keys(ze).length}] = ${e}[](${Object.values(ze)
      .map(
        (t) =>
          `${e}(${n(t)
            .map((e) => e.toFixed(3))
            .join(`, `)})`,
      )
      .join(`, `)});`,
  He = Ve(`vec2`, `FINISH`, (e) => e.slice(4)),
  Ue = `#version 300 es
precision highp float;
precision highp int;

layout(location = 0) in vec3 aTree;
layout(location = 1) in vec3 aGalaxy;
layout(location = 2) in vec4 aData;

uniform mat4 uView;
uniform mat4 uProj;
uniform float uTime;
uniform float uMorph;
uniform float uBlast;
uniform float uYaw;
uniform float uPixelScale;
uniform float uFocus;
uniform float uAperture;
uniform float uMaxBlur;
uniform float uMaxPoint;
uniform float uDim;
uniform float uGlow;
uniform float uIgnite;
uniform vec2 uBursts;
uniform vec4 uPointer;
uniform float uPulse;
uniform float uReflect;

out vec3 vColor;
out float vSharp;
out float vScale;
flat out int vKind;
flat out int vVariant;

${B}
${V}
${Re}

float hash(float n) {
  return fract(sin(n * 91.3458) * 47453.5453);
}

/** 炸开后的位置：跟着树一起转，各自再轻轻漂浮 */
vec3 galaxy(vec3 g) {
  vec3 drift = vec3(sin(uTime * 0.31 + g.y * 7.0), cos(uTime * 0.27 + g.y * 13.0), sin(uTime * 0.23 + g.y * 19.0));
  return spinY(vec3(cos(g.y) * g.x, g.z, sin(g.y) * g.x), uYaw) + drift * 0.22;
}

float heightOf(vec3 p) {
  return clamp((p.y - BASE) / HEIGHT, 0.0, 1.0);
}

/** 光随点亮的波前从下往上亮起，波前经过时迸发一道暖金流光 */
float lit(float h) {
  float front = uIgnite * 1.25 - 0.08 - h;
  return mix(0.08, 1.0, clamp(front / 0.08, 0.0, 1.0)) + 1.55 * exp(-front * front / 0.004);
}

/** 正弦的波峰收窄成一下一下的闪光；底数先钳到非负，负底数的 pow 在 D3D 上是 NaN */
float flash(float x, float sharpness) {
  return pow(max(0.5 + 0.5 * sin(x), 0.0), sharpness);
}

vec3 tint(int kind, float phase, float seed) {
  float h = heightOf(aTree);
  int variant = int(phase);
  if (kind == FOLIAGE) {
    float inner = 1.0 - clamp(length(aTree.xz) / max(RADIUS * (1.0 - h), 0.25), 0.0, 1.0);
    // 外层在香槟与腮红粉之间，内芯沉成暖琥珀金，伴随一道螺旋光波向上流转
    // 树脚偏玫瑰金，越往上越接近香槟与暖白，像被树顶的星照亮
    vec3 outer = mix(mix(BLUSH, ROSE, 0.3), mix(CHAMPAGNE, IVORY, 0.35), clamp(h * 1.15 + (seed - 0.5) * 0.7, 0.0, 1.0));
    vec3 c = mix(outer, GOLD * 0.9, inner) * (0.45 + 0.55 * seed) * (1.0 - 0.55 * inner) * 0.9;
    // 每层裙摆的上半截藏在上一层底下，压暗一些，一层一层才分得出来
    c *= 1.0 - 0.5 * smoothstep(0.5, 1.0, fract(h * TIERS)) * (1.0 - h);
    c = c * 1.6 + mix(GOLD, BLUSH, 0.4) * 0.3 * (1.0 - smoothstep(0.0, 0.3, h)) * (0.4 + 0.6 * seed);
    // 裙摆边缘一圈暖白光珠勾勒层次，两成粉色小灯缓缓呼吸，一成蓝粉极光微闪呼应天穹
    if (variant == 1) c = IVORY * (0.6 + 0.5 * seed);
    else if (variant == 3) c = mix(BULB_A, BULB_B, 0.3 * seed) * (0.75 + 0.55 * flash(uTime * 0.5 + phase * TAU, 3.0));
    else if (variant == 2) c = mix(PLATINUM, mix(AURORA, ROSE, seed), 0.65) * (0.52 + 0.58 * flash(uTime * 0.75 + phase * TAU, 6.0));
    float wave = 0.80 + 0.32 * sin(h * 14.0 - uTime * 1.5 + atan(aTree.z, aTree.x + 1e-5) * 2.0 + phase * TAU);
    return c * wave * (0.3 + 0.7 * uIgnite);
  }
  if (kind == GARLAND) {
    float s = fract(phase);
    float apexCalm = 1.0 - 0.35 * h * h;
    if (variant == 0) {
      float chase = flash(s * TAU * 4.0 - uTime * 0.95, 11.0);
      return (CHAMPAGNE * 0.58 + IVORY * 1.25 * chase) * lit(h) * apexCalm;
    }
    float chase = flash(s * TAU * 3.0 + uTime * 0.85, 11.0);
    vec3 ribbonHue = mix(AURORA, ROSE, 0.5 + 0.5 * sin(s * TAU * 2.0 - uTime * 0.4));
    return (ribbonHue * 0.65 + IVORY * 1.10 * chase) * lit(h) * apexCalm;
  }
  if (kind == PEARL) {
    // 珍珠链：饱满暖白珠光，错落闪烁
    return IVORY * (0.32 + 0.90 * flash(uTime * (0.25 + seed * 0.4) + phase * TAU, 26.0)) * lit(h) * (1.0 - 0.25 * h * h);
  }
  // 球饰本身不发光，这里给的是照到它身上的树光，颜色由片元按材质决定
  if (kind == ORNAMENT) return IVORY * 0.85 * (0.25 + 0.75 * uIgnite);
  if (kind == GLINT) {
    // 钻石般的闪光，随时间和转动角度点亮纤细十字星芒
    float twinkle = flash(uTime * (0.35 + seed * 0.65) + uYaw * 5.0 + phase * TAU, 12.0);
    return mix(IVORY, mix(PLATINUM, ROSE, seed * 0.35), 0.45) * (0.16 + 2.15 * twinkle) * lit(h);
  }
  if (kind == STAR) return mix(CHAMPAGNE, IVORY, seed) * (0.38 + 0.95 * flash(uTime * (0.45 + seed * 0.9) + phase * TAU, 5.0)) * uGlow * (1.0 - 0.55 * smoothstep(0.1, 0.7, uMorph));
  if (kind == TRUNK) return mix(GOLD * 0.48, CHAMPAGNE, seed * seed) * 0.72 * (0.3 + 0.7 * uIgnite);
  if (kind == GROUND) {
    float r = length(aTree.xz);
    float glint = flash(uTime * (0.35 + seed * 0.65) + phase * 40.0, 22.0);
    float wave = 0.5 + 0.5 * sin(r * 2.4 - uTime * 1.2);
    float burstAge = min(uBursts.x, uBursts.y);
    float surge = exp(-pow(r - burstAge * 3.2, 2.0) * 0.8) * exp(-burstAge * 0.9);
    // 内圈光环：暖光绕树巡行；外圈星轨：蓝粉极光反向扫过
    if (variant == 1) {
      float sweep = flash(atan(aTree.z, aTree.x + 1e-5) - uTime * 0.28, 4.0);
      return CHAMPAGNE * (0.34 + 0.88 * sweep + 0.55 * glint + 0.75 * surge) * uIgnite;
    }
    if (variant >= 2) {
      float ang = atan(aTree.z, aTree.x + 1e-5);
      float sweep = flash(-ang - uTime * 0.2, 4.0);
      return mix(AURORA, ROSE, 0.5 + 0.5 * sin(ang * 2.0 + uTime * 0.3)) * (0.28 + 0.78 * sweep + 0.48 * glint + 0.6 * surge) * uIgnite;
    }
    // 树脚下的光毯被树映成香槟色，往外渐融进蓝粉极光星尘
    return mix(CHAMPAGNE, mix(AURORA, ROSE, 0.45), smoothstep(1.4, 5.8, r)) *
      ((0.5 + 0.25 * wave) * exp(-r * 0.4) + 0.1 * exp(-r * 0.15) + 1.05 * glint + 0.8 * surge) *
      (0.35 + 0.65 * uIgnite);
  }
  if (kind == SNOW) return vec3(0.9, 0.94, 1.0) * (0.5 + 0.4 * seed) * (1.0 - smoothstep(0.0, 0.35, uMorph));
  if (kind == BOKEH) return vec3(0.0);
  return mix(CHAMPAGNE, IVORY, 0.6) * 1.45 * uGlow * (1.0 - 0.6 * smoothstep(0.15, 0.75, uMorph));
}

/** 金粉从星星散开，略带螺旋卷曲，悬停空气中末段明灭着熄掉 */
vec3 spark(float seed, out vec3 position) {
  float t = aGalaxy.x < 0.5 ? uBursts.x : uBursts.y;
  float morph = smoothstep(0.0, 1.0, clamp(uMorph / 0.6, 0.0, 1.0));
  float curl = t * (0.8 + seed * 1.2);
  vec3 vel = spinY(aTree, curl);
  position = mix(TOP, vec3(0.0), morph) + vel * (1.0 - exp(-2.0 * t)) / 2.0 - vec3(0.0, 0.22 * t * t, 0.0);
  float life = aGalaxy.y;
  if (t > life) return vec3(0.0);
  float fade = exp(-0.68 * t) * (1.0 - smoothstep(life * 0.5, life, t));
  float flicker = t > life * 0.35 ? 0.35 + 0.65 * step(0.28, hash(seed * 7.0 + floor(t * 14.0))) : 1.0;
  vec3 tintSpark = seed > 0.78 ? mix(AURORA, ROSE, fract(seed * 7.3)) : mix(GOLD, IVORY, aGalaxy.z);
  return tintSpark * 2.6 * fade * flicker + IVORY * 1.6 * exp(-8.5 * t);
}

/** 光尘沿螺旋从树脚升到树顶，散成星河时仍在星云中轻轻流转 */
vec3 dust(float phase, float seed, out vec3 position) {
  float h = fract(phase + uTime * aTree.y);
  float angle = aTree.x + h * TAU * 1.6;
  float radius = mix(RADIUS * (1.0 - h) * 1.08 + aTree.z, 3.5 + aTree.z * 4.5, uMorph);
  float y = mix(BASE + h * HEIGHT, (h - 0.5) * 4.5, uMorph);
  position = spinY(vec3(cos(angle) * radius, y, sin(angle) * radius), uYaw);
  float shimmer = 0.65 + 0.35 * sin(uTime * (0.7 + seed * 1.4) + phase * TAU);
  vec3 hue = int(phase) >= 1 ? mix(AURORA, ROSE, seed) : mix(CHAMPAGNE, IVORY, seed);
  return hue * 1.15 * sin(h * PI) * shimmer * uIgnite * mix(1.0, 0.42, smoothstep(0.0, 0.6, uMorph));
}

void main() {
  int kind = int(aData.w + 0.5);
  float phase = aData.x;
  float seed = hash(fract(phase) * 13.7 + aData.z * 101.0 + aTree.x);
  vec3 position;
  vec3 color;
  float morphed = 0.0;
  vVariant = int(phase);

  if (kind == SPARK) {
    color = spark(seed, position);
  } else if (kind == DUST) {
    color = dust(phase, seed, position);
  } else if (kind == SNOW) {
    float y = mod(aTree.y - uTime * (0.45 + seed * 0.55) + 10.0, 20.0) - 10.0;
    position = vec3(
      aTree.x + sin(uTime * 0.5 + phase * TAU) * 0.5 + sin(uTime * 0.17 + seed * 9.0) * 0.4,
      y,
      aTree.z + cos(uTime * 0.14 + phase * TAU) * 0.5
    );
    color = tint(kind, phase, seed) * smoothstep(10.0, 6.8, abs(position.y));
  } else if (kind == BOKEH) {
    position = aTree + vec3(sin(uTime * 0.05 + phase * TAU) * 1.8, cos(uTime * 0.04 + phase * 9.0) * 1.0, 0.0);
    color = tint(kind, phase, seed);
  } else {
    vec3 tree = spinY(aTree, uYaw);
    vec3 far = galaxy(aGalaxy);
    // 每个光点按自己的延迟出发，走同一条变速曲线（与 math.ts 的 blastOut、gatherIn 一致）：
    // 炸开时起手极快、冲过头再收回；聚拢时先微微一胀，再猛地收拢、轻轻落定
    float q = clamp((uMorph - aData.y * 0.3) / 0.7, 0.0, 1.0);
    float s = 1.0 - q;
    float travel = uBlast > 0.5
      ? 1.0 - s * s * s * (1.0 - 3.2 * q)
      : 1.0 - (s * s * s * (s * (s * 6.0 - 15.0) + 10.0) - 0.35 * s * q * q * q);
    float p = clamp(travel, 0.0, 1.0);
    // 从树上径直飞向落点，不绕圈
    position = mix(tree, far, travel);
    color = tint(kind, phase, seed);
    // 音乐响一下，灯串、珍珠链、星芒和粉色小灯跟着亮一下；树身只是微微起伏
    bool lamp = kind == GARLAND || kind == PEARL || kind == GLINT || (kind == FOLIAGE && vVariant == 3);
    color *= 1.0 + uPulse * (lamp ? 0.9 : 0.18);
    // 朝着镜头的一面亮，背面与侧面沉下去，树才有体积；散成星河后不再区分
    if (kind == FOLIAGE || kind == GARLAND || kind == PEARL || kind == GLINT) {
      float facing = tree.z / max(length(tree.xz), 0.2);
      color *= mix(1.0, mix(0.34, 1.12, smoothstep(-0.9, 0.75, facing)), 1.0 - p);
    }
    // 炸开后由内到外染成暖白、香槟金、腮红粉、极光蓝，像烟花一层层烧出去；球饰保持原色
    if (kind != ORNAMENT) {
      float out01 = length(vec2(aGalaxy.x, aGalaxy.z - BLAST_Y)) / BLAST_R;
      vec3 hue = mix(mix(IVORY, CHAMPAGNE, smoothstep(0.0, 0.35, out01)), mix(BLUSH, AURORA, smoothstep(0.75, 1.3, out01)), smoothstep(0.3, 0.8, out01));
      color = mix(color, hue * (0.7 + 1.4 * dot(color, vec3(0.3, 0.5, 0.2))), 0.7 * p);
    }
    // 每颗光点各自明灭
    color *= mix(1.0, 0.7 + 0.75 * flash(uTime * (0.6 + seed * 1.6) + seed * 40.0, 2.5), p);
    // 离镜头近的亮、远的沉下去，前后才分得开
    color *= mix(1.0, mix(0.16, 1.5, smoothstep(-REACH * 0.8, REACH * 0.8, position.z)), p);
    morphed = p;
  }
  // 尺寸归一化：大颗的压暗一些，免得在树锥内叠成白斑
  if (kind == FOLIAGE || kind == TRUNK || kind == GROUND) color *= min(1.0, 0.072 / max(aData.z, 0.03));
  if (kind == DUST || kind == STAR) color *= min(1.0, sqrt(0.095 / max(aData.z, 0.04)));
  color *= uDim;
  // 第二遍画倒影：只有贴近地面的树身、灯串与光尘照进地面，越高越淡，像一层磨过的暗镜
  if (uReflect > 0.5) {
    float height = position.y - FLOOR;
    bool mirrored = kind == FOLIAGE || kind == GARLAND || kind == PEARL || kind == GLINT || kind == TRUNK || kind == DUST;
    color *= mirrored && height < 5.0 ? 0.3 * exp(-height * 0.5) * (1.0 - morphed) * (1.0 - uMorph) : 0.0;
    position.y = FLOOR - height;
  }
  vKind = kind;
  vScale = 1.0;

  // 不亮的点整个裁掉，不占填充
  if (color == vec3(0.0)) {
    gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    vColor = color;
    vSharp = 1.0;
    return;
  }

  vec4 view = uView * vec4(position, 1.0);
  vec4 clip = uProj * view;
  float depth = max(-view.z, 0.05);
  // 炸开后镜头在烟花里面：擦着镜头飞过的光点淡出，不糊成一块圆斑
  color *= mix(1.0, smoothstep(2.0, 7.0, depth), morphed);
  float swell = 1.0;

  // 指针星尘力场：指针周围的发光光珠体积膨大并产生流光涡旋，亮度克制不刺眼
  if (kind != ORNAMENT && kind != FLARE && uPointer.z > 0.01 && clip.w > 0.1) {
    vec2 ndc = clip.xy / clip.w;
    float aspect = uProj[1][1] / max(uProj[0][0], 1e-4);
    vec2 dp = (ndc - uPointer.xy) * vec2(aspect, 1.0);
    float wake = exp(-dot(dp, dp) / 0.055) * uPointer.z;
    if (wake > 0.002) {
      vec2 swirlDir = normalize(vec2(-dp.y, dp.x) + dp * 0.35 + 1e-5);
      view.xy += swirlDir * wake * (0.12 + 0.24 * uPointer.w) * clamp(depth * 0.08, 0.25, 1.5);
      clip = uProj * view;
      color *= 1.0 + wake * (0.35 + 0.55 * uPointer.w);
      color += mix(CHAMPAGNE, mix(AURORA, ROSE, 0.5), 0.55) * wake * 0.12 * (0.4 + uPointer.w);
      swell = 1.0 + wake * (0.28 + 0.25 * uPointer.w);
    }
  }

  gl_Position = clip;
  // 炸开后光点大一圈，离得远也看得清
  float px = aData.z * swell * (1.0 + 0.2 * morphed) * uPixelScale / depth;

  // 球饰是实心的：不做景深，拿起照片时多暗一层
  if (kind == ORNAMENT) {
    gl_PointSize = min(aData.z * swell * uPixelScale / depth, uMaxPoint);
    vSharp = 1.0;
    vColor = color * uDim;
    return;
  }

  // 树顶的星自己画形状；远处的灯始终是失焦的圆斑
  if (kind == FLARE || kind == BOKEH) {
    gl_PointSize = min(px, uMaxPoint);
    vSharp = kind == FLARE ? 1.0 : 0.0;
    vColor = max(color, 0.0);
    return;
  }

  float sharp = max(px, 1.0);
  float blur = min(uAperture * uPixelScale * abs(1.0 / uFocus - 1.0 / depth), uMaxBlur);
  float size = sqrt(sharp * sharp + blur * blur);
  float coverage = min(px, 1.0);
  vSharp = sharp / size;
  vColor = max(color, 0.0) * coverage * coverage * vSharp * vSharp;
  // 对上焦的闪光点把精灵放大，留出画星芒的地方；失焦的不放大，免得白白填充
  float sprite = kind == GLINT && vSharp > 0.5 ? min(size * SPIKES, uMaxPoint) : size;
  vScale = sprite / size;
  gl_PointSize = sprite;
}`,
  We = `#version 300 es
precision highp float;
precision highp int;

in vec3 vColor;
in float vSharp;
in float vScale;
flat in int vKind;
flat in int vVariant;
out vec4 outColor;

${B}
${V}

/** 清晰时是一颗边缘利落的实心亮点，外面几乎不带光晕；失焦后是无边框柔雾 */
float spot(float d2) {
  float core = 1.0 - smoothstep(0.17, 0.3, d2);
  float halo = pow(max(1.0 - d2, 0.0), 3.0);
  float sharpGlow = 0.95 * core + 0.05 * halo;
  float softMist = pow(max(1.0 - d2, 0.0), 3.0) * 0.48;
  return mix(softMist, sharpGlow, smoothstep(0.25, 0.85, vSharp));
}

/** 一道从中心向两端收尖的细光芒，reach 是长度，越往外越细越淡 */
float ray(vec2 c, float angle, float reach) {
  vec2 dir = vec2(cos(angle), sin(angle));
  float t = max(1.0 - abs(dot(c, dir)) / reach, 0.0);
  float across = abs(dot(c, vec2(-dir.y, dir.x))) / (0.2 + 0.8 * t);
  return t * t * t * (exp(-across * 160.0) + 0.14 * exp(-across * 28.0));
}

void main() {
  vec2 c = gl_PointCoord * 2.0 - 1.0;
  float d2 = dot(c, c);

  if (vKind == FLARE) {
    // 温润璀璨的冠顶八芒星：细核 + 柔光日冕 + 纤细星芒
    float r = sqrt(d2);
    float light = 1.45 * exp(-r * 68.0) + 0.32 * exp(-r * 15.0) + 0.065 * exp(-r * 3.8);
    light += 1.05 * ray(c, 0.5 * PI, 1.0) + 0.86 * ray(c, 0.0, 0.76);
    light += 0.48 * (ray(c, 0.25 * PI, 0.4) + ray(c, 0.75 * PI, 0.4));
    outColor = vec4(vColor * light, 1.0);
    return;
  }

  if (vKind == SNOW) {
    // 雪片是一小团没有硬核的绒，和树上颗粒分明的光点区分开
    outColor = vec4(vColor * exp(-d2 * 4.5) * (1.0 - smoothstep(0.7, 1.0, d2)), 1.0);
    return;
  }

  if (vKind == ORNAMENT) {
    // 单色的圣诞球，顶上一个金色小帽；另有一种是鼓鼓的心。透明度交给多重采样的覆盖率，边缘平滑
    vec2 p = vec2(c.x, -c.y);
    vec2 b;
    float alpha;
    if (vVariant == 3) {
      vec2 q = vec2(p.x, p.y + 0.1) * 1.3;
      float a = dot(q, q) - 1.0;
      float f = a * a * a - q.x * q.x * q.y * q.y * q.y;
      if (f > 0.0) discard;
      b = q * 0.72;
      alpha = 1.0 - smoothstep(-0.06, 0.0, f);
    } else {
      b = (p - vec2(0.0, -0.08)) / 0.88;
      float cap = max(abs(p.x) - 0.12, abs(p.y - 0.84) - 0.08);
      if (dot(b, b) > 1.0 && cap > 0.0) discard;
      if (dot(b, b) > 0.92 && cap < 0.0) {
        outColor = vec4(GOLD * vColor * (0.3 + 0.9 * (1.0 - abs(p.x) / 0.12)), 1.0);
        return;
      }
      alpha = 1.0 - smoothstep(0.88, 1.0, dot(b, b));
    }
    float r2 = min(dot(b, b), 1.0);
    vec3 n = vec3(b, sqrt(1.0 - r2));
    float key = max(dot(n, normalize(vec3(-0.45, 0.55, 0.7))), 0.0);
    float fresnel = pow(max(1.0 - n.z, 0.0), 3.0);
    // 左上一块柔光、一颗锐利的亮点，右下映着树里的暖光，外缘接一抹蓝粉极光反光
    vec2 soft = (b - vec2(-0.34, 0.36)) * vec2(1.0, 0.7);
    vec2 point = b - vec2(-0.3, 0.42);
    vec2 bounce = b - vec2(0.4, -0.5);
    float sheen = exp(-dot(soft, soft) * 18.0);
    float spark = exp(-dot(point, point) * 500.0);
    float warm = exp(-dot(bounce, bounce) * 14.0);
    vec3 skyRim = mix(AURORA, ROSE, 0.38);
    vec3 color;
    if (vVariant == 0) {
      // 香槟金属：几乎没有漫反射，明暗全靠反射
      color = GOLD * (0.1 + 0.3 * key + 1.4 * sheen + 1.1 * warm + 0.5 * fresnel) + skyRim * 0.28 * fresnel + IVORY * 2.2 * spark;
    } else if (vVariant == 1) {
      // 珍珠：柔和的漫反射，一层宽宽的光泽
      color = IVORY * (0.14 + 0.55 * key + 0.45 * sheen + 1.1 * spark) + CHAMPAGNE * 0.3 * warm + mix(PLATINUM, skyRim, 0.4) * 0.28 * fresnel;
    } else if (vVariant == 2) {
      // 玫瑰玻璃：通透的深玫瑰色球身，边缘一圈腮红粉与极光交织的反光
      color = BAUBLE * (0.16 + 0.42 * key + 0.5 * sheen) + BAUBLE_SOFT * (0.6 * fresnel + 0.7 * warm) + skyRim * 0.3 * fresnel + IVORY * (0.35 * sheen + 2.4 * spark);
    } else {
      // 心：腮红粉的珠光漆面
      color = BAUBLE_SOFT * (0.22 + 0.6 * key + 0.7 * sheen + 0.5 * warm) + IVORY * (0.3 * fresnel + 2.0 * spark);
    }
    outColor = vec4(color * vColor, alpha);
    return;
  }

  if (vScale > 1.0) {
    // 放大过的闪光点：中心光核 + 十字主星芒 + 45° 细微斜芒
    vec2 a = abs(c);
    vec2 reach = pow(max(1.0 - a, 0.0), vec2(2.0));
    float spikes = exp(-a.x * 42.0) * reach.y + exp(-a.y * 42.0) * reach.x;
    vec2 diag = abs(vec2(c.x + c.y, c.x - c.y)) * 0.7071;
    vec2 dReach = pow(max(1.0 - diag * 1.4, 0.0), vec2(2.0));
    float crossDiag = exp(-diag.x * 46.0) * dReach.y + exp(-diag.y * 46.0) * dReach.x;
    float q2 = d2 * vScale * vScale;
    float body = q2 < 1.0 ? spot(q2) : 0.0;
    outColor = vec4(vColor * (body + (0.52 * spikes + 0.24 * crossDiag) * smoothstep(0.5, 0.88, vSharp)), 1.0);
    return;
  }

  if (d2 > 1.0) discard;
  outColor = vec4(vColor * spot(d2), 1.0);
}`,
  Ge = `#version 300 es
precision highp float;
precision highp int;

layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in float aMaterial;

uniform mat4 uViewProj;
uniform float uYaw;
uniform float uPresence;

out vec3 vWorld;
out vec3 vNormal;
flat out int vMaterial;
${Re}

void main() {
  vMaterial = int(aMaterial + 0.5);
  vWorld = spinY(aPosition, uYaw) - vec3(0.0, (1.0 - uPresence) * 1.8, 0.0);
  vNormal = spinY(aNormal, uYaw);
  gl_Position = uViewProj * vec4(vWorld, 1.0);
}`,
  Ke = `#version 300 es
precision highp float;
precision highp int;

uniform vec3 uEye;
uniform float uIgnite;
uniform float uDim;

in vec3 vWorld;
in vec3 vNormal;
flat in int vMaterial;
out vec4 outColor;

${B}
${V}
${He}
const vec3 SPOT = vec3(2.0, 9.0, 16.0);
const vec3 TREE_LIGHT = vec3(0.0, BASE + 1.0, 0.0);

void main() {
  if (vWorld.y < FLOOR - 0.01) discard;
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uEye - vWorld);
  vec4 surface = SURFACE[vMaterial];
  vec2 finish = FINISH[vMaterial];
  float gloss = surface.a;
  float facing = max(dot(n, v), 0.0);
  float shininess = mix(6.0, 220.0, gloss * gloss);
  vec3 diffuse = surface.rgb * (1.0 - finish.x);
  vec3 reflectance = mix(vec3(0.04), surface.rgb, finish.x);

  vec3 color = diffuse * mix(PLATINUM, SAPPHIRE, 0.45) * 0.04;
  for (int i = 0; i < 2; i++) {
    vec3 toLight = (i == 0 ? SPOT : TREE_LIGHT) - vWorld;
    float dist = length(toLight);
    vec3 l = toLight / max(dist, 1e-4);
    vec3 radiance = i == 0 ? IVORY * 0.9 * (0.2 + 0.8 * uIgnite) : CHAMPAGNE * 8.0 / (1.0 + dist * dist * 0.14) * uIgnite;
    float lambert = max(dot(n, l), 0.0);
    float spec = pow(max(dot(n, normalize(l + v)), 0.0), shininess) * (shininess + 8.0) / 32.0;
    color += radiance * lambert * (diffuse + reflectance * spec * gloss);
  }

  vec3 r = reflect(-v, n);
  vec3 toTree = normalize(vec3(-vWorld.x, BASE + 2.0 - vWorld.y, -vWorld.z));
  vec3 environment = CHAMPAGNE * 1.25 * pow(max(dot(r, toTree), 0.0), 4.0) + IVORY * 0.6 * pow(max(r.y, 0.0), 40.0);
  color += environment * mix(reflectance, vec3(1.0), pow(max(1.0 - facing, 0.0), 5.0)) * gloss * uIgnite;
  // 蓝粉极光天光在轮廓边缘勾出一道柔美冷调反光
  color += mix(AURORA, ROSE, 0.38) * 0.24 * pow(max(1.0 - facing, 0.0), 3.0) * (0.4 + 0.6 * max(n.y, 0.0));
  // 绒毛与缎面：掠射角处泛一层柔光
  color += surface.rgb * finish.y * pow(max(1.0 - facing, 0.0), 2.0) * CHAMPAGNE * 0.72 * uIgnite;
  // 实心的东西没有景深，拿起照片时再多暗一层，退到虚化的树后面去
  outColor = vec4(max(color, 0.0) * uDim * uDim, 1.0);
}`,
  qe = `#version 300 es
precision highp float;

layout(location = 0) in vec3 aCenter;
layout(location = 1) in vec3 aRight;
layout(location = 2) in vec3 aUp;
layout(location = 3) in vec4 aMeta;

uniform mat4 uViewProj;

out vec2 vUv;
out vec3 vWorld;
out vec3 vNormal;
flat out vec4 vMeta;

void main() {
  vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) - 0.5;
  vWorld = aCenter + aRight * corner.x + aUp * corner.y;
  vUv = vec2(corner.x + 0.5, 0.5 - corner.y);
  vNormal = cross(aRight, aUp);
  vMeta = aMeta;
  gl_Position = uViewProj * vec4(vWorld, 1.0);
}`,
  Je = `#version 300 es
precision highp float;
precision highp sampler2DArray;

uniform sampler2DArray uFaces;
uniform sampler2D uFocusFace;
uniform vec3 uEye;

in vec2 vUv;
in vec3 vWorld;
in vec3 vNormal;
flat in vec4 vMeta;
out vec4 outColor;

const vec3 KEY = vec3(-0.35, 0.75, 0.6);
/** 卡片 4:5，以高为 1 量圆角、边框与背面的细线 */
const vec2 HALF = vec2(0.4, 0.5);
const float CORNER = 0.016;
const float INLAY = 0.04;
const vec3 TRIM = vec3(0.78, 0.58, 0.3);
/** 相纸的暖白，线性光，对应 cards.ts 的 TONES.card */
const vec3 PAPER = vec3(0.84, 0.78, 0.69);

/** 圆角矩形的有向距离，里面为负 */
float roundedBox(vec2 p) {
  vec2 q = abs(p) - HALF + CORNER;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - CORNER;
}

void main() {
  vec2 p = (vUv - 0.5) * vec2(HALF.x * 2.0, 1.0);
  float d = roundedBox(p);
  float aa = max(fwidth(d), 1e-5);
  float alpha = clamp(0.5 - d / aa, 0.0, 1.0);
  if (alpha <= 0.0) discard;

  vec3 n = normalize(vNormal);
  vec3 base;
  if (gl_FrontFacing) {
    base = vMeta.z > 0.5 ? texture(uFocusFace, vUv).rgb : texture(uFaces, vec3(vUv, vMeta.x)).rgb;
  } else {
    n = -n;
    base = mix(PAPER, TRIM * 0.7, 1.0 - smoothstep(0.0015, 0.0015 + aa, abs(d + INLAY)));
  }
  base *= 1.0 - 0.16 * exp(d / 0.01);
  vec3 key = normalize(KEY);
  vec3 view = normalize(uEye - vWorld);
  float light = 0.74 + 0.26 * max(dot(n, key), 0.0);
  float gloss = 0.16 * pow(max(dot(n, normalize(key + view)), 0.0), 80.0);
  outColor = vec4((base * light + gloss) * vMeta.y, alpha);
}`,
  Ye = `#version 300 es
precision highp float;

layout(location = 0) in vec4 aPoint;
uniform mat4 uViewProj;
out float vAlpha;

void main() {
  vAlpha = aPoint.w;
  gl_Position = uViewProj * vec4(aPoint.xyz, 1.0);
}`,
  Xe = `#version 300 es
precision highp float;

in float vAlpha;
out vec4 outColor;
${V}
void main() {
  outColor = vec4(CHAMPAGNE * 0.35 * vAlpha, 1.0);
}`,
  Ze = (e) => `#version 300 es
precision highp float;
${e ? `#define PREFILTER` : ``}

in vec2 vUv;
uniform sampler2D uSource;
uniform vec2 uHalf;
uniform float uThreshold;
out vec4 outColor;

void main() {
  vec3 c = texture(uSource, vUv).rgb * 4.0;
  c += texture(uSource, vUv - uHalf).rgb;
  c += texture(uSource, vUv + uHalf).rgb;
  c += texture(uSource, vUv + vec2(uHalf.x, -uHalf.y)).rgb;
  c += texture(uSource, vUv - vec2(uHalf.x, -uHalf.y)).rgb;
  c /= 8.0;
#ifdef PREFILTER
  c = max(c, 0.0);
  float peak = max(c.r, max(c.g, c.b));
  float knee = uThreshold * 0.45;
  float soft = clamp(peak - uThreshold + knee, 0.0, 2.0 * knee);
  soft = soft * soft / (4.0 * knee + 1e-4);
  c *= max(soft, peak - uThreshold) / max(peak, 1e-4);
#endif
  outColor = vec4(max(c, 0.0), 1.0);
}`,
  Qe = `#version 300 es
precision highp float;

in vec2 vUv;
uniform sampler2D uSource;
uniform vec2 uHalf;
out vec4 outColor;

void main() {
  vec2 h = uHalf;
  vec3 c = texture(uSource, vUv + vec2(-h.x * 2.0, 0.0)).rgb;
  c += texture(uSource, vUv + vec2(-h.x, h.y)).rgb * 2.0;
  c += texture(uSource, vUv + vec2(0.0, h.y * 2.0)).rgb;
  c += texture(uSource, vUv + vec2(h.x, h.y)).rgb * 2.0;
  c += texture(uSource, vUv + vec2(h.x * 2.0, 0.0)).rgb;
  c += texture(uSource, vUv + vec2(h.x, -h.y)).rgb * 2.0;
  c += texture(uSource, vUv + vec2(0.0, -h.y * 2.0)).rgb;
  c += texture(uSource, vUv + vec2(-h.x, -h.y)).rgb * 2.0;
  outColor = vec4(c / 12.0, 1.0);
}`,
  $e = `#version 300 es
precision highp float;

in vec2 vUv;
uniform float uAspect;
uniform float uTime;
uniform float uIgnite;
uniform float uYaw;
uniform float uMorph;
uniform float uBurst;
uniform vec2 uBase;
uniform vec2 uStar;
uniform float uDim;
uniform vec4 uPointer;
uniform float uPulse;
out vec4 outColor;
${B}
${V}

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

/** 一团椭圆的柔光，size 是两个方向的半径 */
float bloom(vec2 p, vec2 at, vec2 size) {
  vec2 q = (p - at) / max(size, vec2(1e-4));
  return exp(-dot(q, q));
}

void main() {
  vec2 p = vec2((vUv.x - 0.5) * uAspect, vUv.y);
  // 近黑的暮夜，自底向上更深，把亮度让给树
  vec3 c = mix(NIGHT_LOW, NIGHT_HIGH, smoothstep(0.0, 0.9, vUv.y));

  // 蓝粉极光只留很淡的一层，给夜空一点冷暖变化；散成星河时浓一些
  vec2 q = vec2(p.x * 0.82 + uYaw * 0.07, vUv.y * 1.05);
  q += 0.28 * vec2(
    sin(q.y * 2.1 + uTime * 0.055 + 0.5),
    cos(q.x * 1.75 - uTime * 0.045)
  );
  q += 0.14 * vec2(
    cos(q.y * 3.3 - uTime * 0.07),
    sin(q.x * 2.7 + uTime * 0.05)
  );

  float skyMask = smoothstep(0.06, 0.48, vUv.y) * smoothstep(1.12, 0.58, vUv.y);
  float fold = 0.72 + 0.28 * sin(q.x * 3.1 + q.y * 1.8 - uTime * 0.09);
  float blueArc = exp(-pow((q.y - 0.64 - 0.16 * sin(q.x * 1.4 + 0.4)) / 0.34, 2.0)) *
    smoothstep(-1.05, 0.55, -p.x * 0.52 + 0.32);
  float pinkArc = exp(-pow((q.y - 0.50 + 0.19 * sin(q.x * 1.35 - 0.7)) / 0.32, 2.0)) *
    smoothstep(-0.95, 0.65, p.x * 0.52 + 0.28);
  float ribbon = pow(max(0.5 + 0.5 * sin(q.x * 3.6 - q.y * 1.4 - uTime * 0.11), 0.0), 2.4);

  float auroraBoost = 1.0 + 0.6 * uMorph;
  c += mix(SAPPHIRE, AURORA, 0.5 + 0.5 * sin(q.x * 1.6)) * (0.009 * blueArc * blueArc * fold) * skyMask * auroraBoost;
  c += mix(NEBULA, ROSE, 0.58 + 0.32 * cos(q.y * 2.0 - uTime * 0.04)) * (0.011 * pinkArc * pinkArc * fold) * skyMask * auroraBoost;
  c += mix(AURORA, ROSE, 0.5 + 0.5 * sin(q.x * 1.3 + uTime * 0.06)) * (0.004 * ribbon) * skyMask * auroraBoost;

  // 斜跨上空的一道银河：一条很淡的星云带，带里的星更密
  float band = exp(-pow((p.y - 0.8 - 0.2 * p.x + 0.035 * sin(p.x * 5.0 + 1.0)) / 0.12, 2.0));
  float grain = 0.6 + 0.4 * sin(p.x * 23.0 + p.y * 31.0) * sin(p.x * 13.0 - p.y * 17.0);
  c += mix(PLATINUM, mix(NEBULA, ROSE, 0.4), 0.55) * 0.006 * band * grain;

  // 三层视差星空：越往上越密，大小亮度各不相同，最亮的几颗带十字星芒
  float high = smoothstep(0.12, 0.8, vUv.y);
  for (int layer = 0; layer < 3; layer++) {
    float fl = float(layer);
    float scale = layer == 0 ? 36.0 : layer == 1 ? 68.0 : 118.0;
    vec2 grid = (p + vec2(uYaw * (0.02 + fl * 0.018) + fl * 11.7, fl * 5.3)) * scale;
    vec2 cell = floor(grid);
    float h = hash(cell + fl * 37.0);
    float density = mix(0.003, 0.03, high) + 0.05 * band;
    if (h > 1.0 - density) {
      vec2 at = cell + 0.5 + (vec2(hash(cell + 3.1), hash(cell + 7.7)) - 0.5) * 0.5;
      vec2 d = grid - at;
      float magnitude = 0.2 + 0.8 * pow(hash(cell + 5.5), 4.0);
      float twinkle = 0.55 + 0.45 * sin(uTime * (0.5 + h * 1.4) + h * 60.0);
      float tintPick = hash(cell + 1.3);
      vec3 starHue = tintPick > 0.8 ? BLUSH : tintPick > 0.45 ? PLATINUM : IVORY;
      float light = exp(-dot(d, d) * 70.0);
      if (layer == 0 && magnitude > 0.6) {
        vec2 a = abs(d);
        light += 0.55 * (exp(-a.x * 30.0 - a.y * 4.5) + exp(-a.y * 30.0 - a.x * 4.5));
      }
      c += starHue * light * magnitude * (0.42 - fl * 0.1) * twinkle;
    }
  }

  // 流星：三条轨道错开周期，从高空斜着划下，头亮尾长
  if (uTime > 0.0) {
    for (int slot = 0; slot < 3; slot++) {
      float fs = float(slot);
      float period = 5.3 + fs * 2.3;
      float phaseTime = uTime + fs * 3.9;
      float id = floor(phaseTime / period);
      float local = fract(phaseTime / period);
      if (local < 0.2) {
        float t = local / 0.2;
        float r0 = hash(vec2(id, fs + 1.7));
        float r1 = hash(vec2(id + 9.3, fs + 4.1));
        vec2 start = vec2((r0 - 0.5) * uAspect * 0.9, 0.8 + r1 * 0.2);
        vec2 dir = normalize(vec2(r0 > 0.5 ? -0.82 : 0.82, -0.36 - 0.2 * r1));
        vec2 head = start + dir * (t * 0.85);
        vec2 rel = p - head;
        float along = dot(rel, -dir);
        float perp = abs(dot(rel, vec2(-dir.y, dir.x)));
        float tail = step(0.0, along) * exp(-along * 9.0);
        float core = (exp(-perp * 520.0) + 0.06 * exp(-perp * 90.0)) * tail + 0.9 * exp(-dot(rel, rel) * 22000.0);
        c += mix(IVORY, mix(AURORA, BLUSH, r1), 0.35) * core * sin(t * 3.14159265) * 1.1;
      }
    }
  }

  // 树身体积辉光、丁达尔辐射光束、舞台蓝粉极光反射与指针互动天光
  float span = max(uStar.y - uBase.y, 0.2);
  vec2 base = vec2((uBase.x - 0.5) * uAspect, uBase.y);
  vec2 star = vec2((uStar.x - 0.5) * uAspect, uStar.y);
  float treeMask = uIgnite * (1.0 - 0.65 * uMorph) * (1.0 + 0.4 * uPulse);
  c += mix(ROSE, NEBULA, 0.45) * 0.005 * bloom(p, mix(base, star, 0.45), vec2(0.55, 0.66) * span) * treeMask;
  c += mix(CHAMPAGNE, BLUSH, 0.45) * 0.01 * bloom(p, mix(base, star, 0.4), vec2(0.27, 0.48) * span) * treeMask;

  float rayAngle = atan(p.y - star.y, p.x - star.x + 1e-5);
  // 从树顶的星放出两组光束，一组慢慢顺转、一组反着转，交错时明暗流动
  float rayWave = (0.6 + 0.4 * sin(rayAngle * 7.0 + uTime * 0.22)) * (0.6 + 0.4 * sin(rayAngle * 11.0 - uTime * 0.31));
  c += mix(CHAMPAGNE, mix(BLUSH, IVORY, 0.5), 0.5) * 0.025 * rayWave * bloom(p, mix(base, star, 0.58), vec2(0.24, 0.62) * span) * treeMask;

  // 树脚一池暖光贴着地面铺开，再往上托起一层，像底下的光点把树照亮
  float footlight = uIgnite * (1.0 - uMorph) * (1.0 + 0.5 * uPulse);
  c += mix(CHAMPAGNE, BLUSH, 0.3) * 0.07 * bloom(p, base, vec2(0.72, 0.075) * span) * footlight;
  c += mix(GOLD, BLUSH, 0.45) * 0.012 * bloom(p, base + vec2(0.0, 0.1 * span), vec2(0.42, 0.2) * span) * footlight;
  c += mix(AURORA, ROSE, 0.5 + 0.4 * sin(p.x * 1.5)) * 0.012 * bloom(p, base, vec2(1.25, 0.16) * span);

  if (uPointer.z > 0.01) {
    vec2 cp = vec2(uPointer.x * 0.5 * uAspect, uPointer.y * 0.5 + 0.5);
    c += mix(AURORA, ROSE, 0.55) * exp(-dot(p - cp, p - cp) / 0.09) * 0.035 * uPointer.z;
  }

  if (uBurst < 2.2) {
    float ringR = uBurst * 0.55;
    float ring = exp(-pow((length(p - star) - ringR) / 0.075, 2.0)) * exp(-uBurst * 1.7);
    c += mix(CHAMPAGNE, mix(AURORA, ROSE, 0.45), 0.4) * ring * 0.085;
  }

  outColor = vec4(max(c, 0.0) * uDim, 1.0);
}`,
  et = `#version 300 es
precision highp float;

in vec2 vUv;
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform vec2 uResolution;
uniform float uBloomStrength;
uniform vec2 uStar;
uniform float uStarGlow;
uniform float uBurst;
out vec4 outColor;
${V}
const float SHOULDER = 0.8;

void main() {
  vec2 d = vUv - 0.5;
  vec2 shift = d * dot(d, d) * 0.004;
  vec3 bloom = vec3(
    texture(uBloom, vUv + shift).r,
    texture(uBloom, vUv).g,
    texture(uBloom, vUv - shift).b
  );
  vec3 color = texture(uScene, vUv).rgb + bloom * uBloomStrength;

  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 s = (vUv - uStar) * vec2(aspect, 1.0);
  float pulse = 1.0 + 0.5 * exp(-uBurst * 2.2);
  float flareCore = exp(-length(s) * 7.0) * 0.07;
  float anamorphic = exp(-abs(s.y) * 260.0) * exp(-abs(s.x) * 4.2) * 0.12;
  color += (IVORY * flareCore + mix(CHAMPAGNE, PLATINUM, 0.35) * anamorphic) * uStarGlow * pulse;

  float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
  color *= mix(GRADE_LOW, GRADE_HIGH, smoothstep(0.01, 0.5, luma));

  float edge = length(d * vec2(aspect, 1.0)) / length(vec2(aspect, 1.0) * 0.5);
  color *= 1.0 - 0.78 * smoothstep(0.26, 1.0, edge);

  // 压一压暗部、提一提亮部：光点之间是干净的黑，亮处才亮得起来
  color = pow(max(color, 0.0), vec3(1.22)) * 1.18;
  float peak = max(color.r, max(color.g, color.b));
  if (peak > SHOULDER) {
    float compressed = SHOULDER + (1.0 - SHOULDER) * (1.0 - exp(-(peak - SHOULDER) / (1.0 - SHOULDER)));
    color *= compressed / peak;
    color = mix(color, vec3(compressed), smoothstep(1.8, 6.0, peak) * 0.28);
  }

  float dither = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;
  outColor = vec4(pow(max(color, 0.0), vec3(1.0 / 2.2)) + dither / 255.0, 1.0);
}`,
  tt = (e) => e,
  nt = [0, 1, 0],
  rt = class {
    data = [];
    #e = [0, 0, 0];
    #t = 0;
    place(e, t) {
      ((this.#e = e), (this.#t = t));
    }
    #n(e, t, n, r) {
      let i = Be[r];
      for (let r = 0; r < e.length - 1; r++)
        for (let a = 0; a < t.length - 1; a++) {
          let o = n(e[r], t[a]),
            s = n(e[r + 1], t[a]),
            c = n(e[r + 1], t[a + 1]),
            l = n(e[r], t[a + 1]);
          for (let [e, t] of [o, s, c, o, c, l])
            this.data.push(...p(b(e, this.#t), this.#e), ...b(t, this.#t), i);
        }
    }
    #r(e, t, n, r) {
      let i = (e) => Array.from({ length: e + 1 }, (t, n) => n / e);
      this.#n(i(e), i(t), n, r);
    }
    ellipsoid(e, [t, n, r], a, o = tt) {
      this.#r(
        24,
        14,
        (a, s) => {
          let c = a * i,
            l = s * Math.PI,
            u = [
              Math.sin(l) * Math.cos(c),
              -Math.cos(l),
              Math.sin(l) * Math.sin(c),
            ];
          return [
            p(e, o([u[0] * t, u[1] * n, u[2] * r])),
            o(y([u[0] / t, u[1] / n, u[2] / r])),
          ];
        },
        a,
      );
    }
    cylinder(e, t, n, r) {
      this.#r(
        28,
        1,
        (r, a) => {
          let o = [Math.cos(r * i), 0, Math.sin(r * i)];
          return [p(e, [o[0] * t, a * n, o[2] * t]), o];
        },
        r,
      );
      for (let [a, o] of [
        [n, 1],
        [0, -1],
      ])
        this.#r(
          28,
          1,
          (n, r) => [
            p(e, [Math.cos(n * i) * t * r, a, Math.sin(n * i) * t * r]),
            [0, o, 0],
          ],
          r,
        );
    }
    box(e, t, n, r) {
      let i = t.map((e) => e - n),
        a = (e) => [
          -e,
          -e + n * 0.3,
          -e + n * 0.7,
          -e + n,
          e - n,
          e - n * 0.7,
          e - n * 0.3,
          e,
        ];
      for (let o of [0, 1, 2]) {
        let [s, c] = [(o + 1) % 3, (o + 2) % 3];
        for (let l of [-1, 1])
          this.#n(
            a(t[s]),
            a(t[c]),
            (r, a) => {
              let u = [0, 0, 0];
              ((u[o] = l * t[o]), (u[s] = r), (u[c] = a));
              let d = u.map((e, t) => Math.max(-i[t], Math.min(i[t], e))),
                f = y(m(u, d));
              return [p(e, p(d, h(f, n))), f];
            },
            r,
          );
      }
    }
    band(e, t, n, [r, a], o, s, c) {
      let l = y(v(t, n));
      this.#r(
        36,
        8,
        (c, u) => {
          let d = c * i,
            f = u * i,
            m = y(p(h(t, Math.cos(d) / r), h(n, Math.sin(d) / a)));
          return [
            p(
              p(e, p(h(t, r * Math.cos(d)), h(n, a * Math.sin(d)))),
              p(h(m, s * Math.cos(f)), h(l, o * Math.sin(f))),
            ),
            y(p(h(m, Math.cos(f) / s), h(l, Math.sin(f) / o))),
          ];
        },
        c,
      );
    }
    bow(e, t, n, r) {
      for (let i of [-1, 1]) {
        let a = y(p(h(t, i), h(nt, 0.55))),
          o = y(m(nt, h(a, g(nt, a))));
        this.band(
          p(e, h(a, n * 0.95)),
          a,
          o,
          [n, n * 0.55],
          n * 0.36,
          n * 0.06,
          r,
        );
      }
      this.ellipsoid(e, [n * 0.4, n * 0.32, n * 0.36], r);
    }
  };
function it(e, t, [n, r, i], a, o, s = !0) {
  let c = t + r * 2 + 0.02,
    l = 0.032;
  (e.box([0, t + r, 0], [n, r, i], 0.02, a),
    e.box([0, c - 0.04, 0], [n + 0.012, 0.04, i + 0.012], 0.015, a));
  let u = (t + c) / 2,
    d = (c - t) / 2 + 0.004;
  return (
    e.box([0, u, 0], [n + 0.016, d, l], 0.004, o),
    e.box([0, u, 0], [l, d, i + 0.016], 0.004, o),
    s && e.bow([0, c + 0.03, 0], y([1, 0, 0.6]), Math.min(n, i) * 0.4, o),
    c + 0.004
  );
}
function at(e, t, n, r, i) {
  let a = 0.07;
  (e.cylinder([0, 0, 0], t, n - a * 0.5, r),
    e.cylinder([0, n - a, 0], t + 0.012, a, r),
    e.band(
      [0, n - a / 2, 0],
      [1, 0, 0],
      [0, 0, 1],
      [t + 0.016, t + 0.016],
      a * 0.36,
      0.004,
      i,
    ),
    e.bow([0, n + 0.025, 0], y([1, 0, -0.4]), t * 0.4, i));
}
function ot(e) {
  (e.ellipsoid([0, 0.36, 0], [0.27, 0.34, 0.24], `plush`),
    e.ellipsoid([0, 0.33, 0.1], [0.17, 0.21, 0.15], `suede`),
    e.ellipsoid([0, 0.86, 0.03], [0.22, 0.2, 0.2], `plush`),
    e.ellipsoid([0, 0.8, 0.19], [0.1, 0.075, 0.08], `suede`),
    e.ellipsoid([0, 0.84, 0.265], [0.035, 0.024, 0.022], `onyx`));
  for (let t of [-1, 1])
    (e.ellipsoid([t * 0.075, 0.92, 0.19], [0.025, 0.028, 0.02], `onyx`),
      e.ellipsoid([t * 0.16, 1.03, 0], [0.075, 0.075, 0.035], `plush`),
      e.ellipsoid([t * 0.16, 1.03, 0.022], [0.045, 0.045, 0.02], `suede`),
      e.ellipsoid([t * 0.28, 0.46, 0.08], [0.085, 0.19, 0.085], `plush`, (e) =>
        x(x(e, [0, 0, 1], t * 0.35), [1, 0, 0], -0.6),
      ),
      e.ellipsoid([t * 0.15, 0.12, 0.2], [0.11, 0.11, 0.2], `plush`),
      e.ellipsoid([t * 0.15, 0.12, 0.39], [0.08, 0.085, 0.025], `suede`));
  (e.band(
    [0, 0.66, 0.02],
    [1, 0, 0],
    [0, 0, 1],
    [0.2, 0.18],
    0.035,
    0.01,
    `gold`,
  ),
    e.bow([0, 0.66, 0.2], [1, 0, 0], 0.07, `gold`));
}
function st(e) {
  e.cylinder([0, 0, 0], 0.24, 0.07, `gold`);
  for (let t of [-1, 1])
    (e.cylinder([t * 0.075, 0.07, 0], 0.065, 0.2, `lacquer`),
      e.cylinder([t * 0.075, 0.27, 0], 0.058, 0.25, `ivory`),
      e.ellipsoid([t * 0.17, 0.92, 0], [0.07, 0.03, 0.07], `gold`),
      e.cylinder([t * 0.205, 0.58, 0], 0.048, 0.34, `rose`),
      e.cylinder([t * 0.205, 0.58, 0], 0.052, 0.04, `gold`),
      e.ellipsoid([t * 0.205, 0.55, 0], [0.045, 0.045, 0.045], `porcelain`),
      e.ellipsoid([t * 0.045, 1.06, 0.115], [0.016, 0.02, 0.01], `onyx`));
  (e.cylinder([0, 0.5, 0], 0.16, 0.42, `rose`),
    e.cylinder([0, 0.55, 0], 0.165, 0.045, `gold`));
  for (let t of [0.67, 0.76, 0.85])
    e.ellipsoid([0, t, 0.158], [0.018, 0.018, 0.012], `gold`);
  (e.cylinder([0, 0.92, 0], 0.12, 0.2, `porcelain`),
    e.ellipsoid([0, 1.02, 0.13], [0.02, 0.03, 0.025], `porcelain`),
    e.ellipsoid([0, 0.95, 0.09], [0.1, 0.07, 0.06], `fleece`),
    e.ellipsoid([0, 0.995, 0.125], [0.06, 0.018, 0.02], `fleece`),
    e.ellipsoid([0, 1.04, -0.06], [0.12, 0.09, 0.07], `fleece`),
    e.cylinder([0, 1.12, 0], 0.14, 0.32, `lacquer`),
    e.cylinder([0, 1.12, 0], 0.145, 0.05, `gold`),
    e.cylinder([0, 1.42, 0], 0.145, 0.02, `gold`),
    e.ellipsoid([0, 1.14, 0.1], [0.1, 0.015, 0.07], `lacquer`),
    e.ellipsoid([0, 1.5, 0], [0.04, 0.06, 0.04], `gold`));
}
function H(e, { angle: t, radius: n, turn: r }) {
  e.place([Math.cos(t) * n, P, Math.sin(t) * n], Math.PI / 2 - t + r);
}
var ct = [
    {
      angle: 1.25,
      radius: 2.55,
      turn: 0.3,
      size: [0.3, 0.22, 0.28],
      paper: `blush`,
      ribbon: `gold`,
      topper: [0.18, 0.12, 0.17],
    },
    {
      angle: 2.2,
      radius: 2.3,
      turn: -0.5,
      size: [0.24, 0.3, 0.24],
      paper: `champagne`,
      ribbon: `rose`,
    },
    {
      angle: 2.75,
      radius: 3.05,
      turn: 0.2,
      size: [0.36, 0.16, 0.26],
      paper: `blush`,
      ribbon: `gold`,
    },
    {
      angle: 3.6,
      radius: 2.4,
      turn: 0.7,
      size: [0.26, 0.26, 0.26],
      paper: `ivory`,
      ribbon: `gold`,
    },
    {
      angle: 4.4,
      radius: 2.7,
      turn: -0.2,
      size: [0.3, 0.2, 0.22],
      paper: `blush`,
      ribbon: `gold`,
    },
    {
      angle: 5.2,
      radius: 2.2,
      turn: 0.4,
      size: [0.22, 0.32, 0.22],
      paper: `champagne`,
      ribbon: `rose`,
    },
    {
      angle: 5.9,
      radius: 2.9,
      turn: -0.6,
      size: [0.3, 0.18, 0.3],
      paper: `ivory`,
      ribbon: `rose`,
    },
    {
      angle: 0.1,
      radius: 1.6,
      turn: 0.9,
      size: [0.25, 0.2, 0.25],
      paper: `champagne`,
      ribbon: `gold`,
    },
  ],
  lt = [
    {
      angle: 0.6,
      radius: 2.9,
      turn: 0,
      size: [0.26, 0.36],
      paper: `ivory`,
      ribbon: `rose`,
    },
    {
      angle: 4.9,
      radius: 3.2,
      turn: 0,
      size: [0.2, 0.5],
      paper: `blush`,
      ribbon: `gold`,
    },
  ];
function ut() {
  let e = new rt();
  for (let t of ct) {
    H(e, t);
    let n = it(e, 0, t.size, t.paper, t.ribbon, !t.topper);
    t.topper &&
      (H(e, { ...t, turn: t.turn + 0.5 }), it(e, n, t.topper, `ivory`, `rose`));
  }
  for (let t of lt) (H(e, t), at(e, ...t.size, t.paper, t.ribbon));
  return (
    H(e, { angle: 1.85, radius: 3.15, turn: -0.25 }),
    ot(e),
    H(e, { angle: 3.95, radius: 3.2, turn: 0.2 }),
    st(e),
    new Float32Array(e.data)
  );
}
var dt = 4,
  ft = 0.92,
  pt = 0.5,
  mt = {
    background: [r, $e],
    decor: [Ge, Ke],
    particles: [Ue, We],
    cards: [qe, Je],
    threads: [Ye, Xe],
    prefilter: [r, Ze(!0)],
    down: [r, Ze(!1)],
    up: [r, Qe],
    composite: [r, et],
  },
  ht = (t, n) => ({
    background: e(t, n.background, [
      `uAspect`,
      `uIgnite`,
      `uTime`,
      `uYaw`,
      `uMorph`,
      `uBurst`,
      `uBase`,
      `uStar`,
      `uDim`,
      `uPointer`,
      `uPulse`,
    ]),
    decor: e(t, n.decor, [
      `uViewProj`,
      `uYaw`,
      `uPresence`,
      `uEye`,
      `uIgnite`,
      `uDim`,
    ]),
    particles: e(t, n.particles, [
      `uView`,
      `uProj`,
      `uTime`,
      `uMorph`,
      `uBlast`,
      `uYaw`,
      `uPixelScale`,
      `uFocus`,
      `uAperture`,
      `uMaxBlur`,
      `uMaxPoint`,
      `uDim`,
      `uGlow`,
      `uIgnite`,
      `uBursts`,
      `uPointer`,
      `uPulse`,
      `uReflect`,
    ]),
    cards: e(t, n.cards, [`uViewProj`, `uEye`, `uFaces`, `uFocusFace`]),
    threads: e(t, n.threads, [`uViewProj`]),
    prefilter: e(t, n.prefilter, [`uSource`, `uHalf`, `uThreshold`]),
    down: e(t, n.down, [`uSource`, `uHalf`]),
    up: e(t, n.up, [`uSource`, `uHalf`]),
    composite: e(t, n.composite, [
      `uScene`,
      `uBloom`,
      `uResolution`,
      `uBloomStrength`,
      `uStar`,
      `uStarGlow`,
      `uBurst`,
    ]),
  }),
  gt = class e {
    #palette;
    #e;
    #t;
    #n;
    #r;
    #i;
    #a;
    #o;
    #s;
    #c;
    #l;
    #u;
    #d;
    #f;
    #p = 0;
    #m = 0;
    #h = { faces: !1, focus: !1 };
    #g = null;
    #_ = null;
    #v = [];
    constructor(e, t, { data: n, solid: r }) {
      ((this.#e = e), (this.#t = t));
      let i = r.first + r.count;
      ((this.#r = r),
        (this.#n = [
          [0, r.first],
          [i, n.length / 10 - i],
        ]),
        (this.#a = e.getExtension(`EXT_color_buffer_float`) !== null),
        (this.#o = Math.min(
          4,
          ...(this.#a
            ? e.getInternalformatParameter(
                e.RENDERBUFFER,
                e.R11F_G11F_B10F,
                e.SAMPLES,
              )
            : [e.getParameter(e.MAX_SAMPLES)]),
        )),
        (this.#s = e.getParameter(e.ALIASED_POINT_SIZE_RANGE)[1] ?? 64),
        (this.#f = ht(e, t)),
        (this.#palette = e.createBuffer()),
        e.bindBuffer(e.UNIFORM_BUFFER, this.#palette),
        e.bufferData(e.UNIFORM_BUFFER, xmP(`rose`).data, e.DYNAMIC_DRAW),
        e.bindBufferBase(e.UNIFORM_BUFFER, 0, this.#palette));
      for (let n of Object.values(t)) {
        let r = e.getUniformBlockIndex(n, `Palette`);
        r !== e.INVALID_INDEX && e.uniformBlockBinding(n, r, 0);
      }
      let a = e.createBuffer();
      (e.bindBuffer(e.ARRAY_BUFFER, a),
        e.bufferData(e.ARRAY_BUFFER, n, e.STATIC_DRAW));
      let o = ut();
      this.#i = o.length / 7;
      let s = e.createBuffer();
      (e.bindBuffer(e.ARRAY_BUFFER, s),
        e.bufferData(e.ARRAY_BUFFER, o, e.STATIC_DRAW),
        (this.#l = { cards: e.createBuffer(), threads: e.createBuffer() }),
        (this.#c = {
          particles: this.#x(a, 10, [3, 3, 4], 0),
          decor: this.#x(s, 7, [3, 3, 1], 0),
          cards: this.#x(this.#l.cards, 13, [3, 3, 3, 4], 1, 24),
          threads: this.#x(this.#l.threads, 4, [4], 0, 48),
        }),
        (this.#u = this.#S(e.TEXTURE_2D_ARRAY, S, 24)),
        (this.#d = this.#S(e.TEXTURE_2D, C, 1)),
        e.useProgram(t.cards),
        e.uniform1i(this.#f.cards.uFaces, 0),
        e.uniform1i(this.#f.cards.uFocusFace, 1),
        e.useProgram(t.composite),
        e.uniform1i(this.#f.composite.uScene, 0),
        e.uniform1i(this.#f.composite.uBloom, 1),
        e.useProgram(t.prefilter),
        e.uniform1f(this.#f.prefilter.uThreshold, ft));
    }
    palette(e) {
      let t = this.#e;
      (t.bindBuffer(t.UNIFORM_BUFFER, this.#palette),
        t.bufferSubData(t.UNIFORM_BUFFER, 0, e));
    }
    static async create(r, i) {
      let a = r.getContext(`webgl2`, {
        alpha: !1,
        antialias: !1,
        depth: !1,
        stencil: !1,
        powerPreference: `high-performance`,
      });
      if (!a) return null;
      let o = Object.fromEntries(
        Object.entries(mt).map(([e, [t, r]]) => [e, n(a, t, r)]),
      );
      return (await t(a, Object.values(o), `圣诞树`)) ? new e(a, o, i) : null;
    }
    resize(e, t) {
      if (e === this.#p && t === this.#m) return;
      ((this.#p = e), (this.#m = t));
      let n = this.#e;
      ((n.canvas.width = e), (n.canvas.height = t), this.#w());
      let r = this.#a ? n.R11F_G11F_B10F : n.RGBA8,
        i = this.#a ? n.HALF_FLOAT : n.UNSIGNED_BYTE;
      if (this.#o > 1) {
        let i = n.createFramebuffer();
        n.bindFramebuffer(n.FRAMEBUFFER, i);
        let a = [
          [r, n.COLOR_ATTACHMENT0],
          [n.DEPTH_COMPONENT24, n.DEPTH_ATTACHMENT],
        ].map(([r, i]) => {
          let a = n.createRenderbuffer();
          return (
            n.bindRenderbuffer(n.RENDERBUFFER, a),
            n.renderbufferStorageMultisample(n.RENDERBUFFER, this.#o, r, e, t),
            n.framebufferRenderbuffer(n.FRAMEBUFFER, i, n.RENDERBUFFER, a),
            a
          );
        });
        this.#g = { framebuffer: i, renderbuffers: a };
      }
      let a = this.#C(e, t, r, i),
        o = null;
      (this.#g ||
        ((o = n.createRenderbuffer()),
        n.bindRenderbuffer(n.RENDERBUFFER, o),
        n.renderbufferStorage(n.RENDERBUFFER, n.DEPTH_COMPONENT24, e, t),
        n.framebufferRenderbuffer(
          n.FRAMEBUFFER,
          n.DEPTH_ATTACHMENT,
          n.RENDERBUFFER,
          o,
        )),
        (this.#_ = { ...a, depth: o }),
        (this.#v = []));
      for (let n = 1; n <= dt; n++) {
        let a = Math.max(1, Math.round(e / 2 ** n)),
          o = Math.max(1, Math.round(t / 2 ** n));
        this.#v.push(this.#C(a, o, r, i));
      }
    }
    setFace(e, t) {
      let n = this.#e;
      (n.bindTexture(n.TEXTURE_2D_ARRAY, this.#u),
        n.texSubImage3D(
          n.TEXTURE_2D_ARRAY,
          0,
          0,
          0,
          e,
          S.width,
          S.height,
          1,
          n.RGBA,
          n.UNSIGNED_BYTE,
          t,
        ),
        (this.#h.faces = !0));
    }
    setFocusFace(e) {
      let t = this.#e;
      (t.bindTexture(t.TEXTURE_2D, this.#d),
        t.texSubImage2D(
          t.TEXTURE_2D,
          0,
          0,
          0,
          C.width,
          C.height,
          t.RGBA,
          t.UNSIGNED_BYTE,
          e,
        ),
        (this.#h.focus = !0));
    }
    draw(e) {
      let t = this.#e,
        n = this.#_;
      if (!n) return;
      let { width: r, height: i } = n;
      (t.bindFramebuffer(t.FRAMEBUFFER, this.#g?.framebuffer ?? n.framebuffer),
        t.viewport(0, 0, r, i),
        t.depthMask(!0),
        t.clear(t.DEPTH_BUFFER_BIT),
        t.disable(t.DEPTH_TEST),
        t.disable(t.BLEND));
      let a = this.#f.background;
      if (
        (t.useProgram(this.#t.background),
        t.uniform1f(a.uAspect, r / i),
        t.uniform1f(a.uIgnite, e.ignite),
        t.uniform1f(a.uTime, e.time),
        t.uniform1f(a.uYaw, e.yaw),
        t.uniform1f(a.uMorph, e.morph),
        t.uniform1f(a.uBurst, e.sinceBurst),
        t.uniform2fv(a.uBase, e.base),
        t.uniform2fv(a.uStar, e.star),
        t.uniform1f(a.uDim, e.dim),
        t.uniform4fv(a.uPointer, e.pointer),
        t.uniform1f(a.uPulse, e.pulse),
        t.bindVertexArray(null),
        t.drawArrays(t.TRIANGLES, 0, 3),
        t.enable(t.DEPTH_TEST),
        e.presence > 0.01)
      ) {
        let n = this.#f.decor;
        (t.useProgram(this.#t.decor),
          t.uniformMatrix4fv(n.uViewProj, !1, e.viewProj),
          t.uniform1f(n.uYaw, e.yaw),
          t.uniform1f(n.uPresence, e.presence),
          t.uniform3fv(n.uEye, e.eye),
          t.uniform1f(n.uIgnite, e.ignite),
          t.uniform1f(n.uDim, e.dim),
          t.bindVertexArray(this.#c.decor),
          t.drawArrays(t.TRIANGLES, 0, this.#i));
      }
      let o = this.#f.particles;
      if (
        (t.useProgram(this.#t.particles),
        t.uniformMatrix4fv(o.uView, !1, e.view),
        t.uniformMatrix4fv(o.uProj, !1, e.proj),
        t.uniform1f(o.uTime, e.time),
        t.uniform1f(o.uMorph, e.morph),
        t.uniform1f(o.uBlast, e.blast),
        t.uniform1f(o.uYaw, e.yaw),
        t.uniform1f(o.uPixelScale, e.pixelScale),
        t.uniform1f(o.uFocus, e.focus),
        t.uniform1f(o.uAperture, e.aperture),
        t.uniform1f(o.uMaxBlur, e.maxBlur),
        t.uniform1f(o.uMaxPoint, this.#s),
        t.uniform1f(o.uDim, e.dim),
        t.uniform1f(o.uGlow, e.glow),
        t.uniform1f(o.uIgnite, e.ignite),
        t.uniform2fv(o.uBursts, e.bursts),
        t.uniform4fv(o.uPointer, e.pointer),
        t.uniform1f(o.uPulse, e.pulse),
        t.bindVertexArray(this.#c.particles),
        t.enable(t.SAMPLE_ALPHA_TO_COVERAGE),
        t.drawArrays(t.POINTS, this.#r.first, this.#r.count),
        t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),
        e.cardCount > 0)
      ) {
        this.#y();
        let n = this.#f.cards;
        (t.useProgram(this.#t.cards),
          t.uniformMatrix4fv(n.uViewProj, !1, e.viewProj),
          t.uniform3fv(n.uEye, e.eye),
          t.activeTexture(t.TEXTURE0),
          t.bindTexture(t.TEXTURE_2D_ARRAY, this.#u),
          t.activeTexture(t.TEXTURE1),
          t.bindTexture(t.TEXTURE_2D, this.#d),
          t.bindVertexArray(this.#c.cards),
          t.bindBuffer(t.ARRAY_BUFFER, this.#l.cards),
          t.bufferSubData(t.ARRAY_BUFFER, 0, e.cards, 0, e.cardCount * 13),
          t.enable(t.SAMPLE_ALPHA_TO_COVERAGE),
          t.drawArraysInstanced(t.TRIANGLE_STRIP, 0, 4, e.cardCount),
          t.disable(t.SAMPLE_ALPHA_TO_COVERAGE));
      }
      (t.depthMask(!1),
        t.enable(t.BLEND),
        t.blendFunc(t.ONE, t.ONE),
        e.cardCount > 0 &&
          (t.useProgram(this.#t.threads),
          t.uniformMatrix4fv(this.#f.threads.uViewProj, !1, e.viewProj),
          t.bindVertexArray(this.#c.threads),
          t.bindBuffer(t.ARRAY_BUFFER, this.#l.threads),
          t.bufferSubData(t.ARRAY_BUFFER, 0, e.threads, 0, e.cardCount * 8),
          t.drawArrays(t.LINES, 0, e.cardCount * 2)),
        t.useProgram(this.#t.particles),
        t.bindVertexArray(this.#c.particles));
      for (let n of e.morph < 1 ? [1, 0] : [0]) {
        t.uniform1f(o.uReflect, n);
        for (let [e, n] of this.#n) t.drawArrays(t.POINTS, e, n);
      }
      (t.disable(t.DEPTH_TEST),
        t.disable(t.BLEND),
        t.bindVertexArray(null),
        this.#g &&
          (t.bindFramebuffer(t.READ_FRAMEBUFFER, this.#g.framebuffer),
          t.bindFramebuffer(t.DRAW_FRAMEBUFFER, n.framebuffer),
          t.blitFramebuffer(
            0,
            0,
            r,
            i,
            0,
            0,
            r,
            i,
            t.COLOR_BUFFER_BIT,
            t.NEAREST,
          )),
        this.#b(n),
        t.bindFramebuffer(t.FRAMEBUFFER, null),
        t.viewport(0, 0, r, i));
      let s = this.#f.composite;
      (t.useProgram(this.#t.composite),
        t.uniform2f(s.uResolution, r, i),
        t.uniform1f(s.uBloomStrength, pt),
        t.uniform2fv(s.uStar, e.star),
        t.uniform1f(s.uStarGlow, e.glow * e.dim),
        t.uniform1f(s.uBurst, e.sinceBurst),
        t.activeTexture(t.TEXTURE0),
        t.bindTexture(t.TEXTURE_2D, n.texture),
        t.activeTexture(t.TEXTURE1),
        t.bindTexture(t.TEXTURE_2D, this.#v[0]?.texture ?? null),
        t.drawArrays(t.TRIANGLES, 0, 3));
    }
    #y() {
      let e = this.#e;
      (this.#h.faces &&
        (e.bindTexture(e.TEXTURE_2D_ARRAY, this.#u),
        e.generateMipmap(e.TEXTURE_2D_ARRAY)),
        this.#h.focus &&
          (e.bindTexture(e.TEXTURE_2D, this.#d),
          e.generateMipmap(e.TEXTURE_2D)),
        (this.#h = { faces: !1, focus: !1 }));
    }
    #b(e) {
      let t = this.#e,
        n = (e, n, r, i) => {
          (t.useProgram(e),
            t.bindFramebuffer(t.FRAMEBUFFER, i.framebuffer),
            t.viewport(0, 0, i.width, i.height),
            t.activeTexture(t.TEXTURE0),
            t.bindTexture(t.TEXTURE_2D, r.texture));
          let a = r.width < i.width ? r : i;
          (t.uniform2f(n, 0.5 / a.width, 0.5 / a.height),
            t.drawArrays(t.TRIANGLES, 0, 3));
        },
        [r, ...i] = this.#v;
      if (r) {
        (n(this.#t.prefilter, this.#f.prefilter.uHalf, e, r),
          i.forEach((e, t) =>
            n(this.#t.down, this.#f.down.uHalf, this.#v[t], e),
          ),
          t.enable(t.BLEND),
          t.blendFunc(t.ONE, t.ONE));
        for (let e = this.#v.length - 1; e > 0; e--)
          n(this.#t.up, this.#f.up.uHalf, this.#v[e], this.#v[e - 1]);
        t.disable(t.BLEND);
      }
    }
    #x(e, t, n, r, i) {
      let a = this.#e,
        o = a.createVertexArray();
      (a.bindVertexArray(o),
        a.bindBuffer(a.ARRAY_BUFFER, e),
        i && a.bufferData(a.ARRAY_BUFFER, i * t * 4, a.DYNAMIC_DRAW));
      let s = 0;
      return (
        n.forEach((e, n) => {
          (a.enableVertexAttribArray(n),
            a.vertexAttribPointer(n, e, a.FLOAT, !1, t * 4, s * 4),
            a.vertexAttribDivisor(n, r),
            (s += e));
        }),
        a.bindVertexArray(null),
        o
      );
    }
    #S(e, t, n) {
      let r = this.#e,
        i = r.createTexture(),
        a = Math.floor(Math.log2(Math.max(t.width, t.height))) + 1;
      (r.bindTexture(e, i),
        e === r.TEXTURE_2D_ARRAY
          ? r.texStorage3D(e, a, r.SRGB8_ALPHA8, t.width, t.height, n)
          : r.texStorage2D(e, a, r.SRGB8_ALPHA8, t.width, t.height),
        r.texParameteri(e, r.TEXTURE_MIN_FILTER, r.LINEAR_MIPMAP_LINEAR),
        r.texParameteri(e, r.TEXTURE_MAG_FILTER, r.LINEAR),
        r.texParameteri(e, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE),
        r.texParameteri(e, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE));
      let o = r.getExtension(`EXT_texture_filter_anisotropic`);
      return (o && r.texParameterf(e, o.TEXTURE_MAX_ANISOTROPY_EXT, 4), i);
    }
    #C(e, t, n, r) {
      let i = this.#e,
        a = i.createTexture();
      (i.bindTexture(i.TEXTURE_2D, a),
        i.texImage2D(
          i.TEXTURE_2D,
          0,
          n,
          e,
          t,
          0,
          n === i.R11F_G11F_B10F ? i.RGB : i.RGBA,
          r,
          null,
        ),
        i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, i.LINEAR),
        i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MAG_FILTER, i.LINEAR),
        i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_S, i.CLAMP_TO_EDGE),
        i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_T, i.CLAMP_TO_EDGE));
      let o = i.createFramebuffer();
      return (
        i.bindFramebuffer(i.FRAMEBUFFER, o),
        i.framebufferTexture2D(
          i.FRAMEBUFFER,
          i.COLOR_ATTACHMENT0,
          i.TEXTURE_2D,
          a,
          0,
        ),
        { framebuffer: o, texture: a, width: e, height: t }
      );
    }
    #w() {
      let e = this.#e;
      for (let t of [this.#_, ...this.#v])
        t && (e.deleteFramebuffer(t.framebuffer), e.deleteTexture(t.texture));
      (this.#_?.depth && e.deleteRenderbuffer(this.#_.depth),
        this.#g &&
          (e.deleteFramebuffer(this.#g.framebuffer),
          this.#g.renderbuffers.forEach((t) => e.deleteRenderbuffer(t))),
        (this.#g = null),
        (this.#_ = null),
        (this.#v = []));
    }
  };
var Ct = (40 * Math.PI) / 180,
  U = { height: 8.4, width: 5.2 },
  wt = -1,
  W = { width: 0.82, height: 1.025 },
  G = [0, 1, 0],
  Tt = 0.105,
  Et = { galaxy: 1.7, tree: 2.6 },
  Dt = 5.5,
  Ot = 2,
  kt = 5.2,
  At = { near: 0.42, far: 1.25 },
  jt = 1.05;
function Mt(e, t, n) {
  if (n <= 0) return e;
  if (n >= 1) return t;
  let r = y(_(e.up, t.up, n), t.up),
    i = _(e.right, t.right, n);
  return {
    center: _(e.center, t.center, n),
    right: y(m(i, h(r, g(i, r))), t.right),
    up: r,
    size: d(e.size, t.size, n),
  };
}
var Nt = (e) => 1 + 2.7 * (e - 1) ** 3 + 1.7 * (e - 1) ** 2;
function Pt(e, t, n) {
  let r = 0;
  for (let i = 0; i < e.length; i++) {
    let [a, o] = e[i],
      [s, c] = e[(i + 1) % e.length],
      l = Math.sign((s - a) * (n - o) - (c - o) * (t - a));
    if (l !== 0) {
      if (r !== 0 && l !== r) return !1;
      r = l;
    }
  }
  return !0;
}
var Ft = class {
  mode = `tree`;
  hold = !1;
  focused = -1;
  sharpFace = !1;
  #e;
  #t = 0;
  #n = 0;
  #r;
  #i = 0;
  #a = 0.12;
  #o;
  #s = null;
  #c = !1;
  #l = 0;
  #u = 0;
  #d = -1;
  #f = 1;
  #p = 1;
  #m = 0;
  #h = 0;
  #g = U.height;
  #_;
  #v = 0;
  #y = 0;
  #b;
  #x;
  #S = [-1e4, -1e4];
  #C = new Float32Array(2);
  #w = 0;
  #T = [0, 0];
  #E = [0, 0];
  #D = [0, 0];
  #O = [0, 0];
  #k = 0;
  #A = 0;
  #j = 0;
  #M = new Float32Array(4);
  #N = [];
  #P = [];
  #F = [0, 0, 1];
  #I = 1;
  #L = 1;
  #R = new Float32Array(16);
  #z = new Float32Array(16);
  #B = new Float32Array(16);
  #V = new Float32Array(312);
  #H = new Float32Array(192);
  constructor(e) {
    ((this.#e = e),
      (this.#r = +!e),
      (this.#o = e ? 0 : Tt),
      (this.#_ = +!!e),
      (this.#b = +!!e),
      (this.#x = +!!e));
  }
  get count() {
    return this.#N.length;
  }
  layerOf(e) {
    return this.#N[e]?.layer;
  }
  add(e) {
    this.#N.push({ layer: e, born: this.#t, focus: 0, hover: 0 });
  }
  remove(e) {
    ((this.#d = -1),
      e === this.focused ? this.release() : e < this.focused && this.focused--,
      this.#N.splice(e, 1));
  }
  clear() {
    ((this.#d = -1), this.release(), (this.#N = []));
  }
  setMode(e) {
    let t = this.mode !== e;
    if (t) {
      let t = s(this.#G(this.#r));
      this.mode = e;
      let n = 0,
        r = 1;
      for (let e = 0; e < 16; e++) {
        let e = (n + r) / 2;
        this.#G(e) < t ? (n = e) : (r = e);
      }
      this.#r = (n + r) / 2;
    }
    return t;
  }
  focus(e) {
    ((this.focused = e), (this.sharpFace = !1), (this.#E = [0, 0]));
  }
  release() {
    ((this.focused = -1), (this.sharpFace = !1));
  }
  grab() {
    ((this.#c = !0), (this.#l = 0));
  }
  drag(e, t, n) {
    let r = e * 3.2;
    ((this.#i += r),
      (this.#a = Math.min(0.5, Math.max(-0.12, this.#a + t * 1.2))),
      n > 0 && (this.#l = d(this.#l, r / n, 0.6)));
  }
  letGo(e) {
    ((this.#c = !1),
      (this.#o = e > 0.08 ? 0 : Math.min(6, Math.max(-6, this.#l))));
  }
  zoom(e, t = 0) {
    let n = Math.min(At.far, Math.max(At.near, this.#p * e)),
      r = this.#g * Math.max(0, 1 - n),
      i = this.#h + t * this.#g * (this.#p - n);
    ((this.#h = Math.min(r, Math.max(-r, i))), (this.#p = n));
  }
  beat(e) {
    this.#y = this.#e ? 0 : e;
  }
  steer(e) {
    this.#s = e;
  }
  nudge(e) {
    this.#o += e;
  }
  burst() {
    this.#e || ((this.#S[this.#w] = this.#t), (this.#w = 1 - this.#w));
  }
  point(e) {
    this.#d = e;
  }
  tiltTowards(e, t) {
    this.#E = [e, t];
  }
  hover(e, t) {
    let n = Math.hypot(e - this.#O[0], t - this.#O[1]);
    (this.#e || (this.#j = Math.min(1.5, this.#j + n * 2.2)),
      (this.#O = [e, t]),
      (this.#A = 1));
  }
  hoverLeave() {
    this.#A = 0;
  }
  step(e) {
    ((this.#t += e),
      this.#e || (this.#n += e),
      (this.#x = Math.min(1, this.#x + e / kt)));
    let t = +(this.mode === `galaxy`),
      n = this.#e ? 0.8 : Et[this.mode],
      r = t - this.#r;
    if (((this.#r += Math.sign(r) * Math.min(Math.abs(r), e / n)), !this.#c)) {
      let t = this.#e ? 0 : Tt * (1 + 0.7 * this.#r);
      ((this.#o = f(this.#o, this.#s ?? t, this.#s === null ? 1.2 : 4, e)),
        (this.#i += this.#o * e));
    }
    (this.#N.forEach((t, n) => {
      ((t.focus = f(t.focus, +(n === this.focused), 5, e)),
        (t.hover = f(t.hover, +(n === this.#d && this.focused < 0), 12, e)));
    }),
      (this.#u = f(this.#u, +(this.focused >= 0), 4, e)),
      (this.#v = f(this.#v, this.#y, this.#y > this.#v ? 30 : 5, e)),
      (this.#f = f(this.#f, this.#p, 8, e)),
      (this.#m = f(this.#m, this.#h, 8, e)),
      (this.#T = [
        f(this.#T[0], this.#E[0], 6, e),
        f(this.#T[1], this.#E[1], 6, e),
      ]),
      (this.#D = [
        f(this.#D[0], this.#O[0], 8, e),
        f(this.#D[1], this.#O[1], 8, e),
      ]),
      (this.#k = f(this.#k, this.#A, 3.5, e)),
      (this.#j = f(this.#j, 0, 2.8, e)),
      this.#b < 1 &&
        this.#r < 0.05 &&
        !this.hold &&
        ((this.#b = Math.min(1, this.#b + e / Ot)),
        this.#b === 1 && this.burst()));
    let i = 1 - c(s(this.#r / 0.25)),
      a = this.#b === 1 ? 1 : 0.12;
    this.#_ = f(this.#_, (0.35 + 0.65 * i) * a, 2.5, e);
  }
  frame(e, t, n) {
    ((this.#I = e), (this.#L = t));
    let r = e / t,
      i = Math.tan(Ct / 2),
      a = this.#G(this.#r),
      o = Math.max(U.height / i, U.width / (i * r)),
      l = 1 - c(this.#x);
    this.#g = o * i;
    let u = o * (1 - 0.24 * a + 0.5 * l) * this.#f,
      f = c(this.#u),
      p = this.#c || this.#e ? 0 : this.#k * (1 - f * 0.7),
      h = this.#D[0] * 0.055 * p,
      g = this.#a + 0.28 * a - 0.1 * l + this.#D[1] * 0.03 * p,
      _ = [0, wt + (o * i - U.height) * 0.8 + 2.4 * l + this.#m, 0],
      v = Math.cos(g) * u,
      b = [Math.sin(h) * v, wt + Math.sin(g) * u + this.#m, Math.cos(h) * v];
    ((this.#F = b),
      te(this.#R, b, _, G),
      ee(this.#z, Ct, r, 0.1, 200),
      ne(this.#B, this.#z, this.#R),
      this.#q(y(m(_, b)), i, r),
      this.#S.forEach((e, t) => (this.#C[t] = this.#t - e)));
    let x = Math.min(...this.#C);
    return (
      this.#M.set([
        this.#D[0],
        this.#D[1],
        this.#e ? 0 : this.#k,
        this.#e ? 0 : this.#j,
      ]),
      {
        width: e,
        height: t,
        view: this.#R,
        proj: this.#z,
        viewProj: this.#B,
        eye: b,
        time: this.#n,
        morph: this.#r,
        blast: +(this.mode === `galaxy`),
        yaw: this.#i,
        glow: this.#_ * (1 + 0.45 * this.#v) + jt * Math.exp(-x * 2.5),
        pulse: this.#v,
        ignite: this.#b,
        bursts: this.#C,
        sinceBurst: x,
        pointer: this.#M,
        dim: 1 - 0.55 * f,
        base: this.#W([0, P, 0]),
        star: this.#W(this.#K()),
        presence: 1 - c(s(this.#r / 0.5)),
        focus: d(u, Dt, f),
        aperture: d(0.012, 0.6, f),
        maxBlur: n,
        pixelScale: t / (2 * i),
        cards: this.#V,
        threads: this.#H,
        cardCount: this.#N.length,
      }
    );
  }
  hit(e, t) {
    let n = -1,
      r = 1 / 0;
    return (
      this.#P.forEach((i, a) => {
        let o = (W.width * i.size) / 2,
          s = (W.height * i.size) / 2,
          c = [
            [-1, -1],
            [1, -1],
            [1, 1],
            [-1, 1],
          ].map(([e = 0, t = 0]) =>
            this.#U(p(i.center, p(h(i.right, e * o), h(i.up, t * s)))),
          );
        if (!c.every((e) => e !== null) || !Pt(c, e, t)) return;
        let l = Math.min(...c.map((e) => e[2]));
        l < r && ((r = l), (n = a));
      }),
      n
    );
  }
  hitsStar(e, t, n) {
    let r = this.#U(this.#K());
    return r !== null && Math.hypot(r[0] - e, r[1] - t) < n;
  }
  nearest(e, t, n) {
    let r = -1,
      i = n;
    return (
      this.#P.forEach((n, a) => {
        let o = this.#U(n.center);
        if (!o) return;
        let s = Math.hypot(o[0] - e, o[1] - t);
        s < i && ((i = s), (r = a));
      }),
      r
    );
  }
  #U(e) {
    return re(this.#B, e, this.#I, this.#L);
  }
  #W(e) {
    let t = this.#U(e);
    return t ? [t[0] / this.#I, 1 - t[1] / this.#L] : [0.5, -1];
  }
  #G(e) {
    return this.mode === `galaxy` ? l(e) : u(e);
  }
  #K() {
    return _(F, [0, L.center, 0], s(this.#G(this.#r)));
  }
  #q(e, t, n) {
    let r = this.#N.length,
      i = this.#X(e, t, n);
    this.#P = this.#N.map((e, t) => {
      let n = s(this.#G(s((this.#r - (t / r) * 0.25) / 0.75))),
        a = Nt(s((this.#t - e.born) / 0.9)),
        o = this.#J(t, r),
        l = Mt(Mt(o, this.#Y(t, r), n), i, c(e.focus)),
        u = c(e.hover) * (1 - e.focus),
        f = {
          ...l,
          center: p(l.center, h(y(m(this.#F, l.center)), 0.5 * u)),
          size: l.size * a * (1 + 0.16 * u),
        },
        g = 1 - 0.6 * this.#u * (1 - e.focus),
        _ = (d(d(0.5, 0.56, n), 0.66, e.focus) + 0.1 * u) * g,
        v = t === this.focused && this.sharpFace ? 1 : 0;
      this.#V.set(
        [
          ...f.center,
          ...h(f.right, W.width * f.size),
          ...h(f.up, W.height * f.size),
          e.layer,
          _,
          v,
          0,
        ],
        t * 13,
      );
      let b = p(f.center, h(f.up, (W.height * f.size) / 2)),
        x = (1 - s(Math.max(n, e.focus) * 3)) * a;
      return (this.#H.set([...b, x, ...o.anchor, x], t * 8), f);
    });
  }
  #J(e, t) {
    let n = 0.14 + 0.62 * ((e + 0.5) / t),
      r = e * a + 0.9,
      i = N.base + n * N.height,
      o = Math.max(0, n - (W.height + 0.35) / N.height),
      s = Math.max(R(o), R(n)) + 0.3,
      c = Math.sin(this.#n * 0.35 + e * 2.3) * 0.1,
      l = Math.sin(this.#n * 0.7 + e * 1.7) * 0.04,
      u = [Math.cos(r + c), 0, Math.sin(r + c)],
      d = x([u[2], 0, -u[0]], u, l),
      f = x(G, u, l),
      p = [Math.cos(r) * s, i, Math.sin(r) * s],
      g = R(Math.min(1, n + 0.05)) * 0.85,
      _ = [Math.cos(r) * g, i + 0.45, Math.sin(r) * g];
    return {
      center: b(m(p, h(f, W.height / 2 + 0.05)), this.#i),
      right: b(d, this.#i),
      up: b(f, this.#i),
      size: 1,
      anchor: b(_, this.#i),
    };
  }
  #Y(e, t) {
    let n = L.radius * (0.52 + 0.16 * ((e * 0.618034) % 1)),
      r = (e / t) * i + this.#i,
      a =
        (((e * 0.381966 + 0.25) % 1) - 0.5) * 6.4 +
        Math.sin(this.#n * 0.6 + e * 1.7) * 0.25,
      o = [Math.sin(r) * n, L.center + a, Math.cos(r) * n],
      s = y(m(this.#F, o)),
      c = y(v(G, s), [1, 0, 0]),
      l = Math.sin(this.#n * 0.45 + e * 2.3) * 0.07;
    return { center: o, right: x(c, s, l), up: x(v(s, c), s, l), size: 1.3 };
  }
  #X(e, t, n) {
    let r = y(v(e, G), [1, 0, 0]),
      i = v(r, e),
      a = 2 * Dt * t,
      o = Math.min((a * 0.62) / W.height, (a * n * 0.84) / W.width),
      s = Math.sin(this.#n * 0.8) * 0.04,
      c = p(p(this.#F, h(e, Dt)), h(i, a * 0.03 + s)),
      l = x(r, i, this.#T[0] * 0.3);
    return { center: c, right: l, up: x(i, l, this.#T[1] * 0.25), size: o };
  }
};
var [Rt, K, q, J, Y] = [72, 74, 76, 77, 79],
  X = (e, t) => [e, 4, t],
  zt = [
    [q, 1],
    [q, 1],
    [q, 2],
    [q, 1],
    [q, 1],
    [q, 2],
    [q, 1],
    [Y, 1],
    [Rt, 1.5],
    [K, 0.5],
    [q, 4],
  ],
  Bt = [
    [J, 1],
    [J, 1],
    [J, 1.5],
    [J, 0.5],
    [J, 1],
    [q, 1],
    [q, 1],
    [q, 0.5],
    [q, 0.5],
  ],
  Vt = [
    {
      bpm: 152,
      sleigh: !0,
      melody: [
        ...zt,
        ...Bt,
        [q, 1],
        [K, 1],
        [K, 1],
        [q, 1],
        [K, 2],
        [Y, 2],
        ...zt,
        ...Bt,
        [Y, 1],
        [Y, 1],
        [J, 1],
        [K, 1],
        [Rt, 4],
      ],
      chords: [
        X(48, 16),
        X(53, 4),
        X(48, 4),
        X(50, 4),
        X(55, 4),
        X(48, 16),
        X(53, 4),
        X(48, 4),
        X(55, 4),
        X(48, 4),
      ],
    },
    {
      bpm: 132,
      sleigh: !1,
      melody: [
        [74, 1],
        [79, 1],
        [79, 0.5],
        [81, 0.5],
        [79, 0.5],
        [78, 0.5],
        [76, 1],
        [76, 1],
        [76, 1],
        [81, 1],
        [81, 0.5],
        [83, 0.5],
        [81, 0.5],
        [79, 0.5],
        [78, 1],
        [74, 1],
        [74, 1],
        [83, 1],
        [83, 0.5],
        [84, 0.5],
        [83, 0.5],
        [81, 0.5],
        [79, 1],
        [76, 1],
        [74, 0.5],
        [74, 0.5],
        [76, 1],
        [81, 1],
        [78, 1],
        [79, 2],
      ],
      chords: [
        [0, 0, 1],
        X(55, 3),
        X(48, 3),
        X(57, 3),
        X(50, 3),
        X(59, 3),
        [52, 3, 3],
        X(48, 1),
        X(50, 2),
        X(55, 2),
      ],
    },
  ],
  Ht = 2,
  Ut = 4,
  Wt = 0.3,
  Gt = 80,
  Kt = [
    [1, 1, 1],
    [2, 0.45, 0.6],
    [3.01, 0.22, 0.4],
    [4.17, 0.1, 0.25],
  ],
  Z = (e) => 440 * 2 ** ((e - 69) / 12);
function qt(e, t, n, r, i, a) {
  for (let [o, s, c] of Kt) {
    let l = r + a * c,
      u = new OscillatorNode(e, { frequency: n * o }),
      d = new GainNode(e, { gain: 0 });
    (d.gain.setValueAtTime(0, r),
      d.gain.linearRampToValueAtTime(i * s, r + 0.004),
      d.gain.exponentialRampToValueAtTime(1e-4, l),
      u.connect(d).connect(t),
      u.start(r),
      u.stop(l + 0.02));
  }
}
function xb(e, t, n, r, i, a, o) {
  let s = e.createStereoPanner ? new StereoPannerNode(e, { pan: o }) : null;
  (s && s.connect(t), qt(e, s ?? t, n, r, i, a));
}
function xa(e, t, n, r, i, a, o, s, c, l, h = 0.35) {
  let u = new AudioBufferSourceNode(e, { buffer: n, loop: !0 }),
    d = new BiquadFilterNode(e, { type: `bandpass`, Q: c }),
    f = new GainNode(e, { gain: 0 }),
    p = e.createStereoPanner ? new StereoPannerNode(e, { pan: l }) : null;
  (d.frequency.setValueAtTime(a, r),
    d.frequency.exponentialRampToValueAtTime(o, r + i),
    f.gain.setValueAtTime(0, r),
    f.gain.linearRampToValueAtTime(s, r + i * h),
    f.gain.exponentialRampToValueAtTime(1e-4, r + i),
    u.connect(d).connect(f),
    p ? (f.connect(p), p.connect(t)) : f.connect(t),
    u.start(r, Math.random() * 0.5),
    u.stop(r + i + 0.05));
}
var xp = [84, 86, 88, 91, 93, 96, 98, 100, 103, 105, 108],
  xi = (e) => xp[Math.max(0, Math.min(10, Math.round(e)))];
function xg(c, o, w, d, n, f) {
  let r = c.sampleRate,
    b = c.createBuffer(2, Math.ceil(d * r), r),
    L = b.getChannelData(0),
    R = b.getChannelData(1);
  for (let i = 0; i < n; i++) {
    let [t, m, l, a, p] = f(),
      s = (t * r) | 0,
      k = Math.min((l * r) | 0, L.length - s),
      q = (2 * Math.PI * Z(xi(m)) * (1 + (Math.random() - 0.5) * 0.006)) / r,
      gl = a * Math.sqrt((1 - p) / 2),
      gr = a * Math.sqrt((1 + p) / 2),
      z = l * r * 0.22;
    for (let j = 0; j < k; j++) {
      let v = Math.min(1, j / 48) * Math.exp(-j / z) * Math.sin(q * j);
      ((L[s + j] += v * gl), (R[s + j] += v * gr));
    }
  }
  let x = new AudioBufferSourceNode(c, { buffer: b });
  (x.connect(o), x.start(w));
}
function Jt(e, t, n, r, i, a) {
  let o = new AudioBufferSourceNode(e, { buffer: n, loop: !0 }),
    s = new BiquadFilterNode(e, { type: `highpass`, Q: 0.8 });
  (s.frequency.setValueAtTime(6500, r),
    s.frequency.exponentialRampToValueAtTime(7500, r + i));
  let c = new GainNode(e, { gain: 0 });
  (c.gain.setValueAtTime(0, r),
    c.gain.linearRampToValueAtTime(a, r + 0.005),
    c.gain.exponentialRampToValueAtTime(1e-4, r + i),
    o.connect(s).connect(c).connect(t),
    o.start(r, Math.random()),
    o.stop(r + i + 0.05));
}
function Yt(e) {
  let t = [],
    n = 0;
  for (let [r, i] of e.melody)
    (t.push({
      beat: n,
      pitch: r + 12,
      gain: 0.16,
      decay: 1.1 + i * 0.5,
      pulse: !1,
    }),
      (n += i));
  let r = n;
  n = 0;
  for (let [r, i, a] of e.chords) {
    for (let e = 0; r > 0 && e < a; e++)
      e === 0
        ? t.push({ beat: n, pitch: r, gain: 0.13, decay: 2.2, pulse: !0 })
        : (t.push({
            beat: n + e,
            pitch: r + 12 + i,
            gain: 0.05,
            decay: 1,
            pulse: !0,
          }),
          t.push({
            beat: n + e,
            pitch: r + 19,
            gain: 0.05,
            decay: 1,
            pulse: !1,
          }));
    n += a;
  }
  return { beats: t.sort((e, t) => e.beat - t.beat), length: r };
}
var Xt = Vt.map((e) => ({ ...e, ...Yt(e) })),
  Zt = class {
    #e;
    #t;
    #n;
    #r = 0;
    #i = 0;
    #a = 0;
    #o = 0;
    #s = 0;
    constructor(e, t, n) {
      ((this.#e = e), (this.#t = t), (this.#n = n));
    }
    start() {
      this.#r ||=
        ((this.#o = 0),
        (this.#s = this.#e.currentTime + 0.15),
        this.#c(),
        window.setInterval(() => this.#c(), Gt));
    }
    stop() {
      (clearInterval(this.#r), (this.#r = 0));
    }
    #c() {
      let e = Xt[this.#i];
      if (!e) return;
      let t = this.#e.currentTime + Wt,
        n = 60 / e.bpm;
      for (;;) {
        let r = e.beats[this.#o];
        if (!r) break;
        let i = this.#s + r.beat * n;
        if (i > t) return;
        (qt(this.#e, this.#t, Z(r.pitch), i, r.gain, r.decay),
          e.sleigh && r.pulse && Jt(this.#e, this.#t, this.#n, i, 0.09, 0.035),
          this.#o++);
      }
      ((this.#o = 0),
        (this.#s += e.length * n),
        ++this.#a < Ht ||
          ((this.#a = 0),
          (this.#i = (this.#i + 1) % Xt.length),
          (this.#s += Ut * n)));
    }
  },
  Qt = { full: 0.9, ducked: 0.18 },
  Q = { window: 256, floor: 0.02, forget: 0.995 },
  $t = class {
    context = new AudioContext();
    music;
    effects;
    carol;
    noise;
    #e;
    #t = new Float32Array(Q.window);
    #n = Q.floor;
    constructor() {
      let e = this.context,
        t = new BiquadFilterNode(e, { type: `lowpass`, frequency: 7500 }),
        n = new ConvolverNode(e, { buffer: this.#r(3.2, 3.2) }),
        r = new GainNode(e, { gain: 0.42 });
      ((this.#e = new AnalyserNode(e, { fftSize: Q.window })),
        (this.music = new GainNode(e, { gain: 0 })),
        (this.effects = new GainNode(e, { gain: 0.9 })),
        (this.noise = this.#r(1, 0)),
        this.music.connect(this.#e));
      for (let e of [this.music, this.effects]) (e.connect(t), e.connect(r));
      (r.connect(n).connect(t).connect(e.destination),
        (this.carol = new Zt(e, this.music, this.noise)));
    }
    level() {
      this.#e.getFloatTimeDomainData(this.#t);
      let e = 0;
      for (let t of this.#t) e += t * t;
      let t = Math.sqrt(e / this.#t.length);
      return (
        (this.#n = Math.max(Q.floor, t, this.#n * Q.forget)),
        t / this.#n
      );
    }
    #r(e, t) {
      let { sampleRate: n } = this.context,
        r = Math.round(n * e),
        i = new AudioBuffer({ length: r, numberOfChannels: 2, sampleRate: n });
      for (let e = 0; e < 2; e++) {
        let n = i.getChannelData(e);
        for (let e = 0; e < r; e++)
          n[e] = (Math.random() * 2 - 1) * (1 - e / r) ** t;
      }
      return i;
    }
  },
  en = class {
    #e = null;
    #n = !1;
    #i = !1;
    async start(signal) {
      const audio = await this.#o();
      if (signal.aborted || audio.context.state !== "running") return false;
      if (!this.#n) {
        audio.carol.start();
        this.#n = true;
        this.#s(audio, 0.3);
      }
      return true;
    }
    stop() {
      this.#e?.carol.stop();
      this.#n = false;
      if (this.#e) this.#s(this.#e, 0.12);
    }
    suspend(hidden) {
      const ctx = this.#e?.context;
      if (ctx) (hidden ? ctx.suspend() : ctx.resume()).catch(() => {});
    }
    duck(e) {
      ((this.#i = e), this.#e && this.#s(this.#e, 0.2));
    }
    level() {
      return this.#n && this.#e ? this.#e.level() : 0;
    }
    chime(e) {
      this.#a(({ context: t, effects: n, noise: r }, i) => {
        if (e) {
          (xb(t, n, Z(96), i, 0.05, 1.4, 0),
            xb(t, n, Z(84), i, 0.04, 1.8, 0),
            xa(t, n, r, i, 1.3, 600, 6500, 0.045, 0.8, 0, 0.12),
            xg(t, n, i + 0.02, 1.8, 220, () => {
              let e = Math.random() ** 2;
              return [
                e * 1.45,
                (1 - e) * (8 + Math.random() * 2) + e * Math.random() * 10,
                0.02 + 0.06 * e,
                0.036 * (1 - e) ** 1.2,
                (Math.random() * 2 - 1) * Math.min(1, 0.15 + e * 1.3),
              ];
            }));
        } else {
          (xa(t, n, r, i, 1.3, 5200, 700, 0.045, 0.8, 0, 0.85),
            xg(t, n, i, 1.4, 240, () => {
              let e = Math.sqrt(Math.random());
              return [
                e * 1.2,
                (1 - e) * Math.random() * 10 + e * (8 + Math.random() * 2),
                0.03 + 0.05 * (1 - e),
                0.03 * (0.3 + 0.7 * e),
                (Math.random() * 2 - 1) * (1 - e) ** 1.3,
              ];
            }),
            xb(t, n, Z(48), i + 1.22, 0.08, 1.6, 0));
          for (let [e, a] of [72, 76, 79, 84].entries())
            xb(t, n, Z(a), i + 1.22 + e * 0.03, 0.05, 2.6, (e - 1.5) * 0.2);
        }
      });
    }
    sparkle() {
      this.#a(({ context: e, effects: t, noise: n }, r) => {
        (xb(e, t, Z(72), r, 0.06, 2.8, 0),
          xb(e, t, Z(79), r + 0.02, 0.035, 2.4, 0),
          xa(e, t, n, r + 0.05, 1.9, 9e3, 3200, 0.02, 0.7, 0));
        for (let i = 0; i < 10; i++) {
          let a = i / 10;
          xb(
            e,
            t,
            Z(xi((1 - a) * 10 + (Math.random() * 2 - 1))),
            r + 0.06 + 1.5 * a ** 1.35 + Math.random() * 0.03,
            0.045 * (1 - a * 0.7),
            0.6 + Math.random() * 0.5,
            Math.random() * 1.4 - 0.7,
          );
        }
        xg(e, t, r + 0.04, 2.3, 150, () => {
          let a = Math.random() ** 1.4;
          return [
            a * 1.9,
            (1 - a) * 10 + (Math.random() * 2 - 1) * 1.5,
            0.02 + 0.04 * Math.random(),
            0.02 * (1 - a * 0.8),
            Math.random() * 1.6 - 0.8,
          ];
        });
      });
    }
    tick() {
      this.#a(({ context: e, effects: t, noise: n }, r) => {
        (xa(e, t, n, r, 0.2, 1700, 3400, 0.05, 1.4, 0),
          xb(e, t, Z(96), r + 0.05, 0.05, 0.9, 0.15),
          xb(e, t, Z(91), r + 0.1, 0.03, 0.8, -0.15));
      });
    }
    drop() {
      this.#a(({ context: e, effects: t, noise: n }, r) => {
        (xa(e, t, n, r, 0.22, 3200, 1400, 0.04, 1.4, 0),
          xb(e, t, Z(84), r + 0.06, 0.045, 1.1, 0));
      });
    }
    #a(e) {
      let t = this.#e;
      if (t && t.context.state === `running`)
        return e(t, t.context.currentTime);
      (navigator.userActivation && !navigator.userActivation.isActive) ||
        this.#o().then(
          (t) => t.context.state === `running` && e(t, t.context.currentTime),
          () => void 0,
        );
    }
    async #o() {
      return ((this.#e ??= new $t()), await this.#e.context.resume(), this.#e);
    }
    #s(e, t) {
      let n = this.#n ? (this.#i ? Qt.ducked : Qt.full) : 0;
      e.music.gain.setTargetAtTime(n, e.context.currentTime, t);
    }
  };
export {
  gt as Renderer,
  Ft as Scene,
  Le as particles,
  en as Sound,
  xmP as palette,
};
