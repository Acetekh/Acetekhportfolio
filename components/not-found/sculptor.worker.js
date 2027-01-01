// turns the drawn shapes into 3D meshes off the main thread
const { hypot, min, max, abs, sin, cos, PI, ceil } = Math;
const cl = (x, a, b) => (x < a ? a : x > b ? b : x);
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * 0.25; };
const seg = (x, y, z, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], u = cl(((x - a[0]) * dx + (y - a[1]) * dy + (z - a[2]) * dz) / (dx * dx + dy * dy + dz * dz), 0, 1); return hypot(x - a[0] - dx * u, y - a[1] - dy * u, z - a[2] - dz * u) - (a[3] + (b[3] - a[3]) * u); };
const curve = (P, n = 9) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const p = [P[max(0, i - 1)], P[i], P[i + 1], P[min(P.length - 1, i + 2)]]; for (let j = 0; j < n; j++) { const t = j / n; o.push([0, 1, 2, 3].map(k => 0.5 * (2 * p[1][k] + (p[2][k] - p[0][k]) * t + (2 * p[0][k] - 5 * p[1][k] + 4 * p[2][k] - p[3][k]) * t * t + (3 * p[1][k] - p[0][k] - 3 * p[2][k] + p[3][k]) * t * t * t))); } } o.push(P[P.length - 1]); return o; };
// the two hand drawn 4s: x, y, z, thickness
const four = {
  L: [curve([[0.15, 4.75, 0, .5], [-0.75, 3.3, .02, .46], [-1.72, 1.62, .06, .45]]), curve([[-1.72, 1.52, .08, .46], [-0.9, 1.2, .2, .45], [0.5, 1.38, .28, .46], [1.95, 1.72, .22, .5]]), curve([[1.02, 3.55, -.1, .5], [.86, 2.2, -.12, .46], [.9, .9, -.1, .46], [.98, -.35, -.05, .52]])],
  R: [curve([[-.35, 4.55, 0, .52], [-1.0, 3.2, .02, .46], [-1.7, 1.75, .06, .45]]), curve([[-1.7, 1.62, .08, .46], [-.8, 1.3, .2, .45], [.6, 1.22, .28, .46], [2.0, 1.5, .22, .52]]), curve([[.92, 3.75, -.1, .5], [.84, 2.4, -.12, .46], [.78, 1.0, -.1, .46], [.66, -.2, -.05, .53]])] };
const ROOT = { L: [[-1.72, .12], [-.95, .085], [-.2, .11], [.98, .14], [1.95, .11]], R: [[-1.62, .1], [-.75, .125], [-.1, .085], [.66, .14], [1.55, .09], [2.1, .12]] };
const cap = (x, y, a, b, c, d, r) => { const dx = c - a, dy = d - b, u = cl(((x - a) * dx + (y - b) * dy) / (dx * dx + dy * dy), 0, 1); return hypot(x - a - dx * u, y - b - dy * u) - r; };
const poly = (x, y, V) => { let d = 1e9, s = 1; for (let i = 0, j = V.length - 1; i < V.length; j = i++) { const [ax, ay] = V[i], [bx, by] = V[j], ex = bx - ax, ey = by - ay, wx = x - ax, wy = y - ay, u = cl((wx * ex + wy * ey) / (ex * ex + ey * ey), 0, 1); d = min(d, hypot(wx - ex * u, wy - ey * u)); const c = [y >= ay, y < by, ex * wy > ey * wx]; if (c.every(Boolean) || c.every(v => !v)) s = -s; } return s * d; };
const slab = (d, z, hz, r) => { const a = d + r, b = abs(z) - hz + r; return hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r; };
const B = {
  cursor: (x, y) => poly(x, y, [[-.55, .85], [-.55, -.5], [-.22, -.24], [.06, -.72], [.3, -.58], [.06, -.12], [.5, -.06]]) - .22,
  star: (x, y) => { let d = hypot(x, y) - .5; for (let i = 0; i < 3; i++) { const a = PI / 2 + i * PI / 3; d = smin(d, cap(x, y, -cos(a) * .78, -sin(a) * .78, cos(a) * .78, sin(a) * .78, .27), .12); } return d; },
  hash: (x, y) => { let d = 9; for (const s of [-1, 1]) d = smin(smin(d, cap(x, y, s * .4 - .12, -.8, s * .4 + .12, .8, .25), .1), cap(x, y, -.82, s * .38, .82, s * .38, .25), .1); return d; },
  heart: (x, y) => smin(cap(x, y, -.44, .34, 0, -.5, .46), cap(x, y, .44, .34, 0, -.5, .46), .08),
  chat: (x, y) => { const a = abs(x) - .5, b = abs(y - .12) - .2; return smin(hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - .52, cap(x, y, -.4, -.4, -.72, -.84, .16), .2); },
  ask: (x, y) => { let d = 9; const P = [[-.52, .52], [-.34, .86], [0, 1], [.36, .86], [.5, .5], [.32, .14], [.03, -.08], [0, -.36]]; for (let i = 1; i < P.length; i++) d = smin(d, cap(x, y, ...P[i - 1], ...P[i], .29), .05); return min(d, hypot(x, y + .98) - .34); } };
self.onmessage = ({ data: { id, cell } }) => {
  let f, lo, hi;
  if (four[id]) {
    const S = four[id].map(c => c.slice(1).map((b, i) => [c[i], b])), body = (x, y, z) => { let m = 9; for (const c of S) { let d = 9; for (const [a, b] of c) { if (abs(x - a[0]) > 1.9 || abs(y - a[1]) > 1.9) continue; d = min(d, seg(x, y, z, a, b) - .05); } m = smin(m, d, .26); } return m; };
    const roots = ROOT[id].map(([x, r]) => { let z = .1, y = -1.6; while (body(x, y, z) > 0 && y < 4) y += .01; return [x, y, z, r]; });
    f = (x, y, z) => { let d = body(x, y, z); for (const q of roots) if (abs(x - q[0]) < .8 && abs(y - q[1]) < 1) d = smin(d, seg(x, y, z, [q[0], q[1] + .2, q[2], q[3] * 1.5], [q[0], q[1] - .2, q[2], q[3] * .9]), .34); return d; };
    lo = [-2.5, -1.3, -.85]; hi = [2.8, 5.5, 1]; f.roots = roots;
  } else if (id === 'ice') {
    f = (x, y, z) => { const a = abs(x) - 1.28, b = abs(y) - 1.5, c = abs(z) - .68; return hypot(max(a, 0), max(b, 0), max(c, 0)) + min(max(a, b, c), 0) - .42 + .05 * sin(x * 2.3 + y * 1.1 + 1) * sin(y * 2.1 - z * 1.7) + .035 * sin(x * 4.1 - y * 3.3 + 2) * sin(z * 3.7 + y * 2.9) + .07 * max(0, y - 1.2) * sin(x * 3.1 + 1); };
    lo = [-2, -2.2, -1.35]; hi = [2, 2.2, 1.35];
  } else { const g = B[id]; f = (x, y, z) => slab(g(x, y), z, .46, .4); lo = [-1.45, -1.5, -.6]; hi = [1.45, 1.5, .6]; }
  const [nx, ny, nz] = lo.map((v, i) => ceil((hi[i] - v) / cell) + 1), G = new Float32Array(nx * ny * nz);
  for (let q = 0; q < nz; q++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) G[(q * ny + j) * nx + i] = f(lo[0] + i * cell, lo[1] + j * cell, lo[2] + q * cell);
  const at = new Int32Array(nx * ny * nz).fill(-1), P = [], I = [], off = [0, 1, nx, nx + 1, nx * ny, nx * ny + 1, nx * ny + nx, nx * ny + nx + 1];
  for (let q = 0; q < nz - 1; q++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const b = (q * ny + j) * nx + i; let m = 0; for (let c = 0; c < 8; c++) if (G[b + off[c]] < 0) m |= 1 << c; if (!m || m === 255) continue;
    let X = 0, Y = 0, Z = 0, c = 0; for (let a = 0; a < 8; a++) for (const s of [1, 2, 4]) { if (a & s) continue; const A = G[b + off[a]], C = G[b + off[a | s]]; if (A < 0 === C < 0) continue; const t = A / (A - C); X += (a & 1) + (s === 1 ? t : 0); Y += ((a >> 1) & 1) + (s === 2 ? t : 0); Z += ((a >> 2) & 1) + (s === 4 ? t : 0); c++; }
    at[b] = P.length / 3; P.push(lo[0] + (i + X / c) * cell, lo[1] + (j + Y / c) * cell, lo[2] + (q + Z / c) * cell); }
  const quad = (a, b, c, d, r) => { if (min(a, b, c, d) >= 0) r ? I.push(a, c, b, a, d, c) : I.push(a, b, c, a, c, d); };
  for (let q = 1; q < nz - 1; q++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const b = (q * ny + j) * nx + i, s = G[b] < 0, X = 1, Y = nx, Z = nx * ny;
    if (s !== G[b + X] < 0) quad(at[b - Y - Z], at[b - Z], at[b], at[b - Y], !s); if (s !== G[b + Y] < 0) quad(at[b - X - Z], at[b - X], at[b], at[b - Z], !s); if (s !== G[b + Z] < 0) quad(at[b - X - Y], at[b - Y], at[b], at[b - X], !s); }
  const pos = new Float32Array(P), nor = new Float32Array(P.length), ao = new Float32Array(P.length / 3), e = cell * .5;
  for (let v = 0; v < P.length; v += 3) { const x = pos[v], y = pos[v + 1], z = pos[v + 2]; let a = f(x + e, y, z) - f(x - e, y, z), b = f(x, y + e, z) - f(x, y - e, z), c = f(x, y, z + e) - f(x, y, z - e), l = hypot(a, b, c) || 1; a /= l; b /= l; c /= l; nor[v] = a; nor[v + 1] = b; nor[v + 2] = c; let o = 0, w = 1; for (const h of [.1, .25, .5]) { o += w * max(0, h - f(x + a * h, y + b * h, z + c * h)) / h; w *= .8; } ao[v / 3] = cl(1 - o * .5, 0, 1); }
  self.postMessage({ id, pos, nor, ao, ix: new Uint32Array(I), roots: f.roots });
};
