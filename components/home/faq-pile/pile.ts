/**
 * 3D toy pile for the FAQ, ported from the "Acetekh FAQ playground" prototype.
 * Changes from the prototype: no glow (the floor light pool and the coloured rim lights are gone),
 * screens are plain unlit textures, objects are linked to the site's 7 questions, and keycaps use the real stack.
 * Loaded on demand (three.js is heavy), see FaqPile.tsx.
 */
import * as T from "three";
import * as C from "cannon-es";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const P = {
  pink: "#ff2f6b",
  blue: "#2a3bff",
  yellow: "#ffce00",
  orange: "#ff5a14",
  lime: "#9be815",
  cream: "#fff1dc",
  ink: "#17171c",
};

const SKILLS = [
  "React",
  "Next.js",
  "TypeScript",
  "React Native",
  "Figma",
  "JavaScript",
  "Tailwind",
  "HTML",
  "CSS",
  "Supabase",
  "Firebase",
  "GitHub",
  "Vercel",
  "Jira",
  "MongoDB",
  "Postgres",
];

/* Which question (index in faq-data) each object answers.
   -1: always in the pile from the start. -2: fixed stands. */
const Q = { work: 0, time: 1, needs: 2, design: 3, team: 4, price: 5, available: 6 } as const;
const LAST_DROP = 6;

/** Let the browser breathe between heavy setup steps so scrolling never stalls */
const breathe = () =>
  new Promise<void>((r) =>
    "requestIdleCallback" in window ? requestIdleCallback(() => r(), { timeout: 120 }) : setTimeout(r, 16),
  );

export type Pile = {
  say: (m: string) => void;
  feature: (i: number) => void;
  drop: (i: number) => void;
  start: () => void;
  settle: () => void;
  dispose: () => void;
};

type Item = {
  tag: number;
  g: T.Group;
  inner: T.Group;
  b: C.Body;
  home: [number, number, number];
  rot?: [number, number, number];
  cap?: number;
  wob: number;
  wv: number;
  live: boolean;
  hit: boolean;
  kick?: number;
};

type Opts = {
  small: boolean;
  calm: boolean;
  /** Spoken lines per question, in question order */
  lines: string[];
  /** What the monitor types when nothing is open */
  idle: string;
  /** Tapping an object linked to a question */
  onSelect: (i: number) => void;
};

export async function makePile(canvas: HTMLCanvasElement, { small, calm, lines, idle, onSelect }: Opts): Promise<Pile> {
  const css = getComputedStyle(document.documentElement);
  const sans = css.getPropertyValue("--font-inter").trim() || "Inter, sans-serif";
  const mono = css.getPropertyValue("--font-jetbrains").trim() || "monospace";
  await Promise.race([
    Promise.all([document.fonts.load(`800 60px ${sans}`), document.fonts.load(`700 60px ${mono}`)]),
    new Promise((r) => setTimeout(r, 2500)),
  ]);

  const R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  R.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2));
  R.shadowMap.enabled = true;
  R.shadowMap.type = T.PCFSoftShadowMap;
  R.toneMapping = T.NeutralToneMapping;
  R.toneMappingExposure = 1.05;
  const S = new T.Scene();
  const cam = new T.PerspectiveCamera(26, 1, 1, 120);
  const pm = new T.PMREMGenerator(R);
  S.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  await breathe();
  S.environmentIntensity = 0.85;
  const key = new T.DirectionalLight("#fff4e6", 2.6);
  key.position.set(-5, 13, 9);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(small ? 1024 : 2048);
  key.shadow.radius = 5;
  key.shadow.bias = -0.0012;
  key.shadow.normalBias = 0.06;
  Object.assign(key.shadow.camera, { left: -8, right: 8, top: 10, bottom: -8, near: 1, far: 34 });
  // Neutral fill from the right in place of the prototype's coloured rim lights
  const fill = new T.DirectionalLight("#ffffff", 0.8);
  fill.position.set(7, 6, 4);
  S.add(key, fill);

  const W = new C.World({ gravity: new C.Vec3(0, -22, 0) });
  W.allowSleep = true;
  (W.solver as C.GSSolver).iterations = 14;
  W.defaultContactMaterial.friction = 0.45;
  W.defaultContactMaterial.restitution = 0.28;
  // The monitor slides along the invisible walls with no friction, otherwise it can get pinned up in the air
  const wallMat = new C.Material("wall");
  const monMat = new C.Material("monitor");
  W.addContactMaterial(new C.ContactMaterial(monMat, wallMat, { friction: 0, restitution: 0.1 }));
  const plane = (x: number, y: number, z: number, rx: number, ry: number) => {
    const b = new C.Body({ mass: 0, shape: new C.Plane(), material: wallMat });
    b.position.set(x, y, z);
    b.quaternion.setFromEuler(rx, ry, 0);
    W.addBody(b);
  };
  plane(0, 0, 0, -Math.PI / 2, 0);
  plane(0, 0, -2.3, 0, 0);
  plane(0, 0, 2.5, 0, Math.PI);
  plane(-4.05, 0, 0, 0, Math.PI / 2);
  plane(4.05, 0, 0, 0, -Math.PI / 2);

  const cv = (w: number, h: number, f: (g: CanvasRenderingContext2D, w: number, h: number) => void) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    f(c.getContext("2d")!, w, h);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  };

  /* materials and shape helpers */
  const clay = (c: string, o: T.MeshPhysicalMaterialParameters = {}) =>
    new T.MeshPhysicalMaterial({ color: c, roughness: 0.48, clearcoat: 0.45, clearcoatRoughness: 0.35, ...o });
  const glass = (c: string) =>
    small
      ? clay(c, { roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.05, transparent: true, opacity: 0.75 })
      : new T.MeshPhysicalMaterial({
          color: "#fff",
          transmission: 1,
          thickness: 1.1,
          ior: 1.4,
          roughness: 0.1,
          attenuationColor: c,
          attenuationDistance: 1.15,
          clearcoat: 1,
          clearcoatRoughness: 0.04,
          envMapIntensity: 2.4,
        });
  const M = Object.fromEntries(Object.entries(P).map(([k, v]) => [k, clay(v)])) as unknown as Record<keyof typeof P, T.Material>;
  const mesh = (g: T.BufferGeometry, m: T.Material, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
    const o = new T.Mesh(g, m);
    o.position.set(x, y, z);
    o.rotation.set(rx, ry, rz);
    o.castShadow = o.receiveShadow = true;
    return o;
  };
  const rb = (w: number, h: number, d: number, r = 0.15) => new RoundedBoxGeometry(w, h, d, 5, Math.min(r, w / 2, h / 2, d / 2) * 0.999);
  const cap = (r: number, l: number) => new T.CapsuleGeometry(r, l, 10, 24);
  const puck = (r: number, h: number, b = 0.12) => {
    const p = [new T.Vector2(0, -h / 2)];
    for (let i = 0; i <= 8; i++) {
      const a = -Math.PI / 2 + (i / 8) * (Math.PI / 2);
      p.push(new T.Vector2(r - b + Math.cos(a) * b, -h / 2 + b + Math.sin(a) * b));
    }
    for (let i = 0; i <= 8; i++) {
      const a = (i / 8) * (Math.PI / 2);
      p.push(new T.Vector2(r - b + Math.cos(a) * b, h / 2 - b + Math.sin(a) * b));
    }
    p.push(new T.Vector2(0, h / 2));
    return new T.LatheGeometry(p, 56);
  };
  const rrect = <S extends T.Shape | T.Path>(s: S, w: number, h: number, r: number): S => {
    const x = -w / 2;
    const y = -h / 2;
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y);
    s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r);
    s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h);
    s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r);
    s.quadraticCurveTo(x, y, x + r, y);
    return s;
  };
  const ext = (s: T.Shape, d: number, b: number) => {
    const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 7, curveSegments: 20 });
    g.translate(0, 0, -d / 2);
    return g;
  };
  type V = [number, number, number];
  const tube = (pts: V[], r: number, n = 80) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))), n, r, 16);

  const items: Item[] = [];
  /* shapes: [hx,hy,hz, x,y,z] box, or [r, x,y,z] sphere */
  function item(
    tag: number,
    parts: T.Object3D[],
    shapes: number[][],
    mass: number,
    home: V,
    o: { rot?: V; cap?: number; body?: Partial<C.BodyOptions> } = {},
  ) {
    const g = new T.Group();
    const inner = new T.Group();
    inner.add(...parts);
    g.add(inner);
    g.visible = false;
    S.add(g);
    const b = new C.Body({ mass, angularDamping: 0.25, linearDamping: 0.04, sleepSpeedLimit: 0.25, sleepTimeLimit: 0.6, ...o.body });
    for (const s of shapes)
      if (s.length === 6) b.addShape(new C.Box(new C.Vec3(s[0], s[1], s[2])), new C.Vec3(s[3], s[4], s[5]));
      else b.addShape(new C.Sphere(s[0]), new C.Vec3(s[1], s[2], s[3]));
    if (tag >= 0 && !o.cap) b.angularFactor.set(0, 0, 1); /* big toys always face the visitor */
    const it: Item = { tag, g, inner, b, home, rot: o.rot, cap: o.cap, wob: 0, wv: 0, live: false, hit: false };
    inner.traverse((m) => (m.userData.it = it));
    b.addEventListener("collide", (e: { contact: C.ContactEquation }) => {
      const v = Math.abs(e.contact.getImpactVelocityAlongNormal());
      if (v > 3) it.wv += Math.min(v, 14) * 0.09 * (Math.random() < 0.5 ? -1 : 1);
      if (!it.hit && v > 5) {
        it.hit = true;
        if (mass > 1.5)
          for (const k of items)
            if (k !== it && k.live && k.tag > -2) {
              k.b.wakeUp();
              k.kick = (1 + Math.random()) * 1.1;
            }
      }
    });
    items.push(it);
    return it;
  }

  /* monitor */
  const scr = document.createElement("canvas");
  scr.width = 640;
  scr.height = 480;
  const sg = scr.getContext("2d")!;
  const sTex = new T.CanvasTexture(scr);
  sTex.colorSpace = T.SRGBColorSpace;
  const frame = rrect(new T.Shape(), 3.2, 2.5, 0.34);
  frame.holes.push(rrect(new T.Path(), 2.5, 1.82, 0.26));
  const back = rb(2.7, 2.1, 1.3, 0.4);
  const bp = back.attributes.position;
  for (let i = 0; i < bp.count; i++) {
    const k = 1 - (0.24 * (0.65 - bp.getZ(i))) / 1.3;
    bp.setXY(i, bp.getX(i) * k, bp.getY(i) * k);
  }
  back.computeVertexNormals();
  const sp = new T.PlaneGeometry(2.62, 1.96, 20, 16);
  const q = sp.attributes.position;
  for (let i = 0; i < q.count; i++) q.setZ(i, 0.14 * (1 - (q.getX(i) / 1.31) ** 2 * 0.5 - (q.getY(i) / 0.98) ** 2 * 0.5));
  sp.computeVertexNormals();
  // Unlit screen: shows the text as is, no emissive glow
  const screenMat = new T.MeshBasicMaterial({ map: sTex, toneMapped: false });
  const mon = item(
    -1,
    [
      mesh(ext(frame, 0.42, 0.09), M.orange, 0, 0.42, 0.55),
      mesh(rb(3.1, 2.42, 0.5, 0.24), clay("#d93a06"), 0, 0.42, 0.18),
      mesh(back, M.orange, 0, 0.42, -0.6),
      mesh(sp, screenMat, 0, 0.42, 0.47),
      mesh(new T.CylinderGeometry(0.5, 0.66, 0.4, 32), M.cream, 0, -1.05, 0),
      mesh(puck(1.05, 0.32), M.cream, 0, -1.3, 0),
      mesh(puck(0.09, 0.1, 0.03), M.lime, 1.36, -0.72, 0.86, Math.PI / 2),
      mesh(puck(0.09, 0.1, 0.03), M.cream, 1.1, -0.72, 0.86, Math.PI / 2),
      mesh(tube([[-0.7, 1.6, -0.3], [-0.95, 2.1, -0.35], [-1.3, 2.55, -0.4]], 0.045, 12), M.cream),
      mesh(new T.SphereGeometry(0.15, 20, 16), M.pink, -1.3, 2.6, -0.4),
    ],
    [
      [1.68, 1.32, 0.75, 0, 0.42, 0.05],
      [1, 0.3, 0.8, 0, -1.16, 0],
    ],
    7,
    [-1.5, 3, -1.05],
    { rot: [0, 0.26, 0], body: { fixedRotation: true, material: monMat } },
  );

  await breathe();

  /* chunky stands that lift the monitor and the question mark above the pile */
  const knob = (x: number) => mesh(new T.SphereGeometry(0.14, 20, 16), M.yellow, x, 0, 1.02);
  item(
    -2,
    [mesh(rb(3, 1.7, 1.9, 0.28), M.blue), mesh(rb(2.5, 1.2, 0.14, 0.07), clay("#4d5cff"), 0, 0, 0.92), knob(-0.3), knob(0.3)],
    [[1.5, 0.85, 0.95, 0, 0, 0]],
    0,
    [-1.5, 0.85, -1.1],
    { rot: [0, 0.12, 0], body: { type: C.Body.KINEMATIC, allowSleep: false } },
  );
  item(-2, [mesh(puck(1, 1.3, 0.24), M.lime)], [[0.85, 0.65, 0.85, 0, 0, 0]], 0, [2.3, 0.65, -1.2], {
    rot: [0, 0, 0],
    body: { type: C.Body.KINEMATIC, allowSleep: false },
  });

  /* question mark: "what do you need from me" */
  const qp: V[] = [];
  for (let i = 0; i <= 14; i++) {
    const a = Math.PI * 0.98 - (i / 14) * Math.PI * 1.38;
    qp.push([Math.cos(a) * 0.62, 0.62 + Math.sin(a) * 0.62, 0]);
  }
  qp.push([0.08, -0.22, 0], [0, -0.62, 0]);
  item(
    Q.needs,
    [
      mesh(tube(qp, 0.27), M.pink),
      mesh(new T.SphereGeometry(0.27, 24, 20), M.pink, ...qp[0]),
      mesh(new T.SphereGeometry(0.27, 24, 20), M.pink, 0, -0.62, 0),
      mesh(new T.SphereGeometry(0.32, 28, 22), M.pink, 0, -1.3, 0),
    ],
    [
      [0.86, 0.75, 0.27, 0, 0.65, 0],
      [0.45, 0.81, 0.4, 0, -0.81, 0],
    ],
    3,
    [2.3, 3, -1.2],
    { rot: [0, -0.22, -0.06], body: { fixedRotation: true } },
  );

  /* loose balls: "how much do you charge" (they land like coins) */
  (
    [
      [0.42, glass("#ffb300"), -3.3, 0.9],
      [0.34, M.lime, 0.9, 1.6],
      [0.3, M.blue, 3.3, 1.4],
      [0.38, glass("#ff2f6b"), 1.9, 1.7],
    ] as [number, T.Material, number, number][]
  ).forEach(([r, m, x, z]) =>
    // Extra damping so the balls stop rolling instead of drifting around forever
    item(Q.price, [mesh(new T.SphereGeometry(r, 36, 28), m)], [[r, 0, 0, 0]], 0.5, [x, 2, z], { body: { angularDamping: 0.7, linearDamping: 0.2 } }),
  );

  /* keycaps with the real stack: "can you join an existing team or codebase" */
  const kc = [
    [P.yellow, P.ink],
    [P.cream, P.ink],
    [P.pink, "#fff"],
    [P.blue, "#fff"],
    [P.lime, P.ink],
    [P.orange, "#fff"],
  ];
  SKILLS.forEach((s, i) => {
    const [bg, fg] = kc[(i * 5 + (i >> 2)) % 6];
    const tex = cv(256, 256, (g) => {
      g.fillStyle = bg;
      g.fillRect(0, 0, 256, 256);
      g.fillStyle = fg;
      g.textAlign = "center";
      g.textBaseline = "middle";
      const L = s.split(" ");
      let z = 78;
      do g.font = `800 ${z--}px ${sans}`;
      while (Math.max(...L.map((l) => g.measureText(l).width)) > 192);
      L.forEach((l, k) => g.fillText(l, 128, 130 + (k - (L.length - 1) / 2) * z * 1.05));
    });
    const w = 1.14;
    const h = 0.94;
    const geo = rb(w, h, w, 0.17);
    const p = geo.attributes.position;
    for (let k = 0; k < p.count; k++) {
      const f = 1 - 0.13 * (p.getY(k) / h + 0.5);
      p.setX(k, p.getX(k) * f);
      p.setZ(k, p.getZ(k) * f);
    }
    geo.computeVertexNormals();
    item(Q.team, [mesh(geo, clay("#fff", { map: tex }))], [[w * 0.47, h / 2, w * 0.47, 0, 0, 0]], 0.8, [
      -3.1 + (i % 6) * 1.22,
      ((i / 6) | 0) * 1.6 + (i % 2) * 0.5,
      0.7 + (i % 3) * 0.5,
    ], { cap: 1 });
  });

  await breathe();

  /* alarm clock showing the visitor's real time: "how long does a project take" */
  const hh = mesh(cap(0.075, 0.42), M.pink);
  const mm = mesh(cap(0.06, 0.68), M.ink);
  const hp = new T.Group();
  const mp = new T.Group();
  hh.position.y = 0.25;
  mm.position.y = 0.36;
  hp.add(hh);
  mp.add(mm);
  hp.position.z = 0.5;
  mp.position.z = 0.58;
  const ticks = [...Array(12)].map((_, i) =>
    mesh(cap(0.035, i % 3 ? 0.05 : 0.14), M.ink, Math.sin((i * Math.PI) / 6) * 0.9, Math.cos((i * Math.PI) / 6) * 0.9, 0.43, 0, 0, (-i * Math.PI) / 6),
  );
  const bell = (x: number) => mesh(new T.SphereGeometry(0.42, 30, 16, 0, 7, 0, Math.PI / 2), M.yellow, x, 1.13, 0, 0, 0, -x * 0.75);
  item(
    Q.time,
    [
      mesh(puck(1.3, 0.8, 0.24), M.blue, 0, 0, 0, Math.PI / 2),
      mesh(puck(1.08, 0.2, 0.05), M.cream, 0, 0, 0.33, Math.PI / 2),
      ...ticks,
      hp,
      mp,
      mesh(new T.SphereGeometry(0.13, 20, 16), M.yellow, 0, 0, 0.56),
      bell(-0.72),
      bell(0.72),
      mesh(cap(0.09, 0.3), M.cream, 0, 1.42, 0),
      mesh(cap(0.14, 0.3), M.yellow, -0.75, -1.2, 0, 0, 0, -0.5),
      mesh(cap(0.14, 0.3), M.yellow, 0.75, -1.2, 0, 0, 0, 0.5),
    ],
    [
      [1.2, 0.85, 0.42, 0, 0, 0],
      [0.85, 1.22, 0.42, 0, 0, 0],
      [0.36, -0.75, 1.25, 0],
      [0.36, 0.75, 1.25, 0],
    ],
    2.4,
    [2.3, 0, 0.5],
    { rot: [-0.1, -0.35, 0.12] },
  );

  await breathe();

  /* phone with a curly cord: "are you open to new work" */
  const coil: V[] = [];
  for (let i = 0; i <= 190; i++) {
    const t = i / 190;
    const a = t * Math.PI * 2 * 15;
    const c = new T.Vector3(-1.2 - Math.sin(t * Math.PI) * 0.62, 0.75 - t * 1.2, 0.1 + Math.sin(t * Math.PI) * 0.4);
    coil.push([c.x + Math.cos(a) * 0.15, c.y + Math.cos(a) * 0.06, c.z + Math.sin(a) * 0.15]);
  }
  const baseG = rb(2.2, 1.15, 1.7, 0.3);
  const bq = baseG.attributes.position;
  for (let i = 0; i < bq.count; i++) {
    const f = 1 - 0.24 * (bq.getY(i) / 1.15 + 0.5);
    bq.setX(i, bq.getX(i) * f);
    bq.setZ(i, bq.getZ(i) * f);
  }
  baseG.computeVertexNormals();
  const dial = new T.Group();
  dial.position.set(0, -0.1, 0.73);
  dial.rotation.x = -0.17;
  dial.add(
    mesh(puck(0.46, 0.14, 0.05), M.cream, 0, 0, 0.02, Math.PI / 2),
    mesh(puck(0.17, 0.2, 0.05), M.yellow, 0, 0, 0.06, Math.PI / 2),
    ...[...Array(9)].map((_, i) => mesh(new T.SphereGeometry(0.06, 12, 10), M.ink, Math.cos(i * 0.62 - 0.9) * 0.31, Math.sin(i * 0.62 - 0.9) * 0.31, 0.09)),
  );
  item(
    Q.available,
    [
      mesh(baseG, M.pink, 0, -0.3, 0),
      dial,
      mesh(cap(0.1, 0.2), M.cream, -0.5, 0.36, 0),
      mesh(cap(0.1, 0.2), M.cream, 0.5, 0.36, 0),
      mesh(tube([[-1.15, 0.72, 0], [-0.7, 0.93, 0], [0, 1, 0], [0.7, 0.93, 0], [1.15, 0.72, 0]], 0.21, 40), M.orange),
      mesh(puck(0.4, 0.42, 0.14), M.orange, -1.1, 0.62, 0, 0, 0, 0.2),
      mesh(puck(0.4, 0.42, 0.14), M.orange, 1.1, 0.62, 0, 0, 0, -0.2),
      mesh(new T.TubeGeometry(new T.CatmullRomCurve3(coil.map((p) => new T.Vector3(...p))), small ? 420 : 760, 0.055, 8), M.cream),
    ],
    [
      [1.05, 0.57, 0.8, 0, -0.3, 0],
      [1.4, 0.24, 0.35, 0, 0.78, 0],
    ],
    2.4,
    [-2.1, 0, 1.2],
    { rot: [0, 0.3, 0] },
  );

  await breathe();

  /* mobile: "how do we work together" (web and mobile, start to finish) */
  const ui = cv(300, 600, (g) => {
    const r = (x: number, y: number, w: number, h: number, k: number, c: string) => {
      g.fillStyle = c;
      g.beginPath();
      g.roundRect(x, y, w, h, k);
      g.fill();
    };
    g.fillStyle = "#fff1dc";
    g.fillRect(0, 0, 300, 600);
    r(100, 18, 100, 24, 12, P.ink);
    r(24, 66, 252, 190, 34, P.pink);
    g.fillStyle = P.yellow;
    g.beginPath();
    g.arc(208, 176, 52, 0, 7);
    g.fill();
    r(46, 92, 104, 20, 10, "#fff");
    r(46, 122, 70, 14, 7, "#ffc0d2");
    r(24, 276, 120, 120, 30, P.blue);
    r(156, 276, 120, 120, 30, P.lime);
    r(24, 416, 252, 58, 24, "#fff");
    r(42, 434, 120, 20, 10, "#cfc3b2");
    r(70, 506, 160, 58, 29, P.ink);
    r(112, 528, 76, 14, 7, "#fff");
  });
  const face = new T.ShapeGeometry(rrect(new T.Shape(), 1.12, 2.24, 0.2), 12);
  const fp = face.attributes.position;
  const fu = face.attributes.uv;
  for (let i = 0; i < fp.count; i++) fu.setXY(i, fp.getX(i) / 1.12 + 0.5, fp.getY(i) / 2.24 + 0.5);
  item(
    Q.work,
    [
      mesh(ext(rrect(new T.Shape(), 1.2, 2.32, 0.26), 0.2, 0.07), M.lime),
      mesh(face, new T.MeshBasicMaterial({ map: ui, toneMapped: false }), 0, 0, 0.176),
      mesh(rb(0.62, 0.62, 0.12, 0.06), M.cream, -0.22, 0.72, -0.18),
      mesh(puck(0.15, 0.1, 0.03), M.ink, -0.22, 0.86, -0.25, Math.PI / 2),
      mesh(puck(0.15, 0.1, 0.03), M.ink, -0.22, 0.55, -0.25, Math.PI / 2),
    ],
    [[0.67, 1.23, 0.2, 0, 0, 0]],
    1.6,
    [1.2, 0, 1.3],
    { rot: [-0.15, -0.25, -0.18] },
  );

  /* pencil and glass cursor: "can you do both the design and the code" */
  item(
    Q.design,
    [
      mesh(new T.CylinderGeometry(0.3, 0.3, 2.3, 6), clay(P.yellow, { flatShading: true })),
      mesh(new T.CylinderGeometry(0.3, 0.09, 0.6, 32), clay("#ffd9a8"), 0, -1.45, 0),
      mesh(new T.ConeGeometry(0.115, 0.26, 24), M.blue, 0, -1.83, 0, Math.PI),
      mesh(new T.CylinderGeometry(0.31, 0.31, 0.28, 32), M.cream, 0, 1.28, 0),
      mesh(puck(0.29, 0.42, 0.12), M.pink, 0, 1.6, 0),
    ],
    [[0.27, 1.75, 0.27, 0, 0, 0]],
    1.2,
    [-0.4, 0, 1.5],
    { rot: [0.1, 0, 0.9] },
  );
  const ar = new T.Shape(
    [
      [-0.75, 1.25],
      [1, -0.2],
      [0.22, -0.32],
      [0.62, -1.16],
      [0.18, -1.36],
      [-0.2, -0.52],
      [-0.75, -0.98],
    ].map(([x, y]) => new T.Vector2(x, y)),
  );
  item(Q.design, [mesh(ext(ar, 0.2, 0.1), glass("#5b86ff"))], [[0.7, 0.85, 0.3, -0.05, 0, 0]], 1.4, [2.2, 1, 1.4], { rot: [0, -0.2, 0.1] });

  await breathe();

  /* cable: a little physics rope from the monitor, ending in a plug */
  const N = 22;
  const nodes: C.Body[] = [];
  const SP = 0.36;
  for (let i = 0; i < N; i++)
    nodes.push(new C.Body({ mass: 0.09, shape: new C.Sphere(0.12), linearDamping: 0.45, sleepSpeedLimit: 0.3, sleepTimeLimit: 1, collisionFilterGroup: 2, collisionFilterMask: 1 }));
  const cable = mesh(new T.BufferGeometry(), M.lime);
  cable.visible = false;
  S.add(cable);
  const plug = new T.Group();
  plug.add(mesh(rb(0.34, 0.62, 0.24, 0.08), M.cream, 0, 0.3, 0), mesh(rb(0.22, 0.3, 0.1, 0.02), clay("#c9ced8", { metalness: 0.9, roughness: 0.25 }), 0, 0.72, 0));
  plug.visible = false;
  S.add(plug);
  let roped = false;
  const v3 = new T.Vector3();
  const up = new T.Vector3(0, 1, 0);
  function rope() {
    poke();
    const o = mon.b.position;
    nodes.forEach((b, i) => {
      b.position.set(o.x + 1.75 + Math.min(i, 9) * 0.2, o.y + 0.3 + i * 0.3, o.z + 0.5 + Math.min(i, 9) * 0.26);
      b.velocity.setZero();
      if (!roped) W.addBody(b);
    });
    if (!roped) {
      W.addConstraint(new C.PointToPointConstraint(mon.b, new C.Vec3(1.7, -0.25, 0.3), nodes[0], new C.Vec3()));
      for (let i = 1; i < N; i++) W.addConstraint(new C.DistanceConstraint(nodes[i - 1], nodes[i], SP));
    }
    roped = cable.visible = plug.visible = true;
  }

  /* screen typing */
  let msg = "";
  let shown = 0;
  let tAcc = 0;
  let blink = true;
  let last = "";
  const say = (m: string) => {
    msg = m;
    shown = calm ? m.length : 0;
  };
  function drawScreen(): boolean {
    const s = msg.slice(0, shown | 0);
    const k = s + blink;
    if (k === last) return false;
    last = k;
    sg.fillStyle = "#0b0713";
    sg.fillRect(0, 0, 640, 480);
    sg.fillStyle = "rgba(255,255,255,.025)";
    for (let y = 0; y < 480; y += 6) sg.fillRect(0, y, 640, 2);
    sg.font = `700 34px ${mono}`;
    sg.fillStyle = P.pink;
    sg.fillText("acetekh ~", 62, 112);
    sg.font = `700 68px ${mono}`;
    sg.fillStyle = "#fff6e6";
    const L = s.split("\n");
    L.forEach((l, i) => sg.fillText(l, 62, 218 + i * 86));
    if (blink) {
      sg.fillStyle = P.lime;
      sg.fillRect(66 + sg.measureText(L.at(-1) ?? "").width, 218 + (L.length - 1) * 86 - 54, 34, 64);
    }
    sTex.needsUpdate = true;
    return true;
  }

  /* sizing: always ~9 world units wide, floor pinned near the bottom */
  // World units the camera looks right of centre, which shifts the pile left under the headline.
  // As far as it goes without clipping the toys against the wall at the left edge.
  const SHIFT_X = small ? 0.45 : 0.7;
  let topY = 14;
  let needsRender = true;
  function size() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    R.setSize(w, h, false);
    cam.aspect = w / h;
    const t = Math.tan((cam.fov * Math.PI) / 360);
    const D = 4.5 / (t * cam.aspect) + 2.2;
    const H = 2 * t * D;
    const cy = H / 2 - 1.15;
    topY = H;
    // Looking slightly right of centre moves the pile left, so it lines up under the headline
    cam.position.set(SHIFT_X, cy + D * 0.15, D);
    cam.lookAt(SHIFT_X, cy, 0);
    needsRender = true;
    cam.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(size);
  ro.observe(canvas);
  size();

  function spawn(it: Item, extra = 0) {
    const b = it.b;
    const h = it.home;
    b.position.set(h[0], topY + 2.5 + h[1] + extra, h[2]);
    b.velocity.set(0, -7, 0);
    b.angularVelocity.set(0, 0, 0);
    it.hit = false;
    const r: V = it.rot || it.cap ? [0.1, Math.random() * 0.8 - 0.4, Math.random() * 0.3 - 0.15] : [0, 0, 0];
    b.quaternion.setFromEuler(...r);
    if (!it.live) W.addBody(b);
    it.live = it.g.visible = true;
    b.wakeUp();
  }
  let feat: { k: Item; t: number; x: number }[] = [];
  let clearT = 0;
  function clear() {
    items.forEach((i) => {
      if (i.live) W.removeBody(i.b);
      i.live = i.g.visible = false;
    });
    feat = [];
  }
  const dropped = new Set<number>();
  /* Drops wait in a queue until the stands and monitor have landed (in physics time, so it also holds
     while the pile is off screen), then come in one by one. Landing on falling stands flings things. */
  const waiting: number[] = [];
  let gap = 0;
  const drop = (i: number) => {
    if (dropped.has(i)) return;
    dropped.add(i);
    waiting.push(i);
  };
  const baseLanded = () =>
    items.every((k) => k.tag !== -2 || !k.live || (k.b.velocity.y === 0 && k.b.position.y <= k.home[1])) &&
    mon.live &&
    mon.b.position.y < mon.home[1] + 1 &&
    mon.b.velocity.length() < 1;
  const release = (dt: number) => {
    if (!waiting.length || !baseLanded()) return;
    gap -= dt;
    if (gap > 0) return;
    gap = 0.45;
    land(waiting.shift()!);
  };
  const land = (i: number) => {
    poke();
    // Keycaps start at different heights already; everything else stacks a little so it doesn't collide on spawn
    items.filter((k) => k.tag === i).forEach((k, n) => spawn(k, k.cap ? 0 : n));
    if (i === LAST_DROP) {
      if (calm) rope();
      else setTimeout(rope, 900);
      clearT = 5;
    }
  };

  /* opening a question: its object leaps forward, spins, then falls back */
  const fq = new T.Quaternion();
  const tq = new T.Quaternion();
  function feature(i: number) {
    poke();
    say(lines[i] ?? idle);
    if (calm) return;
    clearT = 3;
    letGo();
    feat = [];
    const its = items.filter((k) => k.tag === i && k.live);
    if (i === Q.team || i === Q.price)
      its.forEach((k) => {
        k.b.wakeUp();
        k.b.velocity.set((Math.random() - 0.5) * 4, 8 + Math.random() * 6, (Math.random() - 0.3) * 2);
        k.b.angularVelocity.set(Math.random() * 12 - 6, Math.random() * 8 - 4, Math.random() * 12 - 6);
      });
    else
      its.forEach((k, n) => {
        k.b.wakeUp();
        feat.push({ k, t: 0, x: (n - (its.length - 1) / 2) * 2.6 });
      });
    if (i === Q.work) mon.wv += 1.6;
  }

  /* drag, throw, tap */
  const ray = new T.Raycaster();
  const pt = new T.Vector2();
  const pl = new T.Plane();
  const hitP = new T.Vector3();
  const grab = new C.Body({ mass: 0, collisionFilterGroup: 0, collisionFilterMask: 0 });
  W.addBody(grab);
  let held: { k: Item; c: C.PointToPointConstraint } | null = null;
  let downAt: [number, number, Item] | null = null;
  const aim = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    pt.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
    ray.setFromCamera(pt, cam);
  };
  const pick = () =>
    ray.intersectObjects(
      items.filter((i) => i.live).map((i) => i.g),
      true,
    )[0];
  function letGo() {
    if (held) {
      W.removeConstraint(held.c);
      held.k.b.angularDamping = 0.25;
      held = null;
    }
    canvas.classList.remove("held");
  }
  const onDown = (e: PointerEvent) => {
    poke();
    aim(e);
    const h = pick();
    if (!h) return;
    const k = h.object.userData.it as Item;
    if (k.tag === -2) return;
    feat = feat.filter((f) => f.k !== k);
    downAt = [e.clientX, e.clientY, k];
    canvas.setPointerCapture(e.pointerId);
    k.b.wakeUp();
    pl.setFromNormalAndCoplanarPoint(new T.Vector3(0, 0, 1), h.point);
    grab.position.set(h.point.x, h.point.y, h.point.z);
    const c = new C.PointToPointConstraint(k.b, k.b.pointToLocalFrame(grab.position), grab, new C.Vec3(), k.b.mass * 220);
    W.addConstraint(c);
    k.b.angularDamping = 0.9;
    held = { k, c };
    canvas.classList.add("held");
  };
  const onMove = (e: PointerEvent) => {
    aim(e);
    if (held) {
      poke();
      if (ray.ray.intersectPlane(pl, hitP)) {
        grab.position.set(T.MathUtils.clamp(hitP.x, -3.7, 3.7), Math.max(0.3, hitP.y), hitP.z);
        held.k.b.wakeUp();
      }
    } else if (e.pointerType === "mouse") canvas.classList.toggle("hot", !!pick());
  };
  const onUp = (e: PointerEvent) => {
    letGo();
    if (downAt && Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) < 6) {
      const k = downAt[2];
      if (k.tag >= 0) onSelect(k.tag);
      else {
        k.b.velocity.y = 7;
        k.b.angularVelocity.set(2, 5, 1);
      }
    }
    downAt = null;
  };
  const onCancel = () => {
    letGo();
    downAt = null;
  };
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onCancel);

  function step(dt: number) {
    release(dt);
    /* nudge anything that blocks the monitor's screen off to the side */
    if (clearT > 0) {
      clearT -= dt;
      const m = mon.b.position;
      for (const k of items) {
        const p = k.b.position;
        const dx = p.x - m.x;
        if (k === mon || !k.live || held?.k === k || feat.some((f) => f.k === k) || k.tag === -2 || Math.abs(dx) > 1.9 || p.y < m.y - 0.9 || (p.z < m.z + 0.7 && p.y < m.y + 1.6))
          continue;
        k.b.wakeUp();
        k.b.velocity.x += (dx < -0.9 ? -1 : 1) * 34 * dt;
      }
    }
    for (const f of feat) {
      f.t += dt;
      const b = f.k.b;
      const e = Math.min(f.t / 1.5, 1);
      const s = 1 - (1 - e) ** 3;
      b.wakeUp();
      b.velocity.set((f.x - b.position.x) * 6, (Math.min(7.4, topY * 0.6) - b.position.y) * 6, (1.6 - b.position.z) * 5);
      b.angularVelocity.setZero();
      tq.setFromAxisAngle(up, s * Math.PI * 2 - 0.25);
      fq.set(b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w).slerp(tq, 1 - Math.exp(-dt * 9));
      b.quaternion.set(fq.x, fq.y, fq.z, fq.w);
    }
    feat = feat.filter((f) => f.t < 2.1);
    /* safety net: if the monitor ever stalls up high, put it back over its stand and let it fall */
    if (mon.live && held?.k !== mon && mon.b.position.y > 6 && Math.abs(mon.b.velocity.y) < 0.5) {
      mon.b.position.x = mon.home[0];
      mon.b.position.z = mon.home[2];
      mon.b.velocity.set(0, -4, 0);
      mon.b.wakeUp();
    }
    /* the monitor always finds its way back onto its stand */
    if (mon.live && held?.k !== mon) {
      const b = mon.b;
      const h = mon.home;
      const dx = h[0] - b.position.x;
      const dz = h[2] - b.position.z;
      const off = Math.hypot(dx, dz);
      if (off > 0.03) {
        b.wakeUp();
        const low = off > 0.5 && b.position.y < 4.4;
        b.velocity.x = low ? 0 : dx * 5;
        b.velocity.z = low ? 0 : dz * 5;
        if (off > 0.5) b.velocity.y = (4.6 - b.position.y) * 5;
      }
    }
    /* stands fall on a fixed track so they always land in the same spot */
    for (const k of items)
      if (k.tag === -2 && k.live) {
        const b = k.b;
        if (b.position.y <= k.home[1] && b.velocity.y <= 0) {
          b.position.y = k.home[1];
          if (b.velocity.y < -3) {
            k.wv += 1.6;
            b.velocity.y *= -0.22;
          } else b.velocity.y = 0;
        } else b.velocity.y -= 22 * dt;
      }
    for (const k of items) {
      if (k.kick) {
        k.b.velocity.y += k.kick;
        k.kick = 0;
      }
      const v = k.b.velocity;
      const l = v.length();
      if (l > 26) v.scale(26 / l, v);
      k.wv += (-k.wob * 190 - k.wv * 7) * dt;
      k.wob += k.wv * dt;
    }
    W.step(1 / 60, dt, 4);
  }
  function sync() {
    for (const k of items)
      if (k.live) {
        k.g.position.set(k.b.position.x, k.b.position.y, k.b.position.z);
        k.g.quaternion.set(k.b.quaternion.x, k.b.quaternion.y, k.b.quaternion.z, k.b.quaternion.w);
        const w = T.MathUtils.clamp(k.wob, -0.16, 0.16);
        k.inner.scale.set(1 + w * 0.7, 1 - w, 1 + w * 0.7);
      }
    if (cable.visible) {
      const pts = nodes.map((b) => new T.Vector3(b.position.x, b.position.y, b.position.z));
      cable.geometry.dispose();
      cable.geometry = new T.TubeGeometry(new T.CatmullRomCurve3(pts), 70, 0.105, 10);
      plug.position.copy(pts[N - 1]);
      plug.quaternion.setFromUnitVectors(up, v3.copy(pts[N - 1]).sub(pts[N - 3]).normalize());
    }
    const d = new Date();
    const m = d.getMinutes() + d.getSeconds() / 60;
    mp.rotation.z = (-m / 60) * Math.PI * 2;
    hp.rotation.z = (-((d.getHours() % 12) + m / 60) / 12) * Math.PI * 2;
  }

  // Compile every shader now, off the main thread where supported, so the first frame doesn't freeze the page
  const hidden = [...items.map((k) => k.g), cable, plug];
  hidden.forEach((o) => (o.visible = true));
  try {
    await R.compileAsync(S, cam);
  } catch {
    /* older browsers: shaders compile on first render instead */
  }
  hidden.forEach((o) => (o.visible = false));
  await breathe();

  // Only render while the canvas is on screen
  let prev = 0;
  let seen = false;
  let raf = 0;
  function tick(now: number) {
    if (!seen) return;
    raf = requestAnimationFrame(tick);
    const dt = Math.min((now - prev) / 1000 || 0.016, 0.05);
    prev = now;
    tAcc += dt;
    if (shown < msg.length) shown = Math.min(msg.length, shown + dt * 22);
    blink = calm || tAcc % 1 < 0.55;
    const screenChanged = drawScreen();
    if (busy()) {
      step(dt);
      sync();
      R.render(S, cam);
      settleCheck(dt);
    } else if (screenChanged || needsRender) {
      // Settled pile: only redraw when the cursor blinks (about twice a second), not 60 times
      sync();
      R.render(S, cam);
    }
    needsRender = false;
  }
  /* Physics engines rarely reach perfect rest (balls roll, the cable twitches). Once everything has been
     nearly still for a second, put it all to sleep. Any drop, tap or open question wakes it again. */
  let stillFor = 0;
  /** Seconds since the last drop, tap or opened question */
  let sinceEvent = 0;
  const poke = () => (sinceEvent = 0);
  function settleCheck(dt: number) {
    sinceEvent += dt;
    const slow =
      !held &&
      !feat.length &&
      clearT <= 0 &&
      !waiting.length &&
      items.every((k) => !k.live || k.tag === -2 || (k.b.velocity.length() < 0.25 && k.b.angularVelocity.length() < 0.5)) &&
      (!roped || nodes.every((n) => n.velocity.length() < 0.4));
    // Never freeze within 2.5s of an event: things like the cable start still and only then topple over
    stillFor = slow && sinceEvent > 2.5 ? stillFor + dt : 0;
    // Also freeze 4s after the last event even if something is wedged and still twitching
    const quiet = !held && !feat.length && clearT <= 0 && !waiting.length && sinceEvent > 4;
    if (stillFor < 1 && !quiet) return;
    stillFor = 0;
    items.forEach((k) => k.live && k.tag !== -2 && k.b.sleep());
    if (roped) nodes.forEach((n) => n.sleep());
  }
  /** Anything still moving? When not, physics and rendering pause until something changes. */
  function busy() {
    if (held || feat.length || clearT > 0 || shown < msg.length || waiting.length) return true;
    for (const k of items) {
      if (!k.live) continue;
      if (Math.abs(k.wob) > 0.002 || Math.abs(k.wv) > 0.02) return true;
      if (k.tag === -2) {
        if (k.b.velocity.y !== 0 || k.b.position.y > k.home[1]) return true;
      } else if (k.b.sleepState !== C.Body.SLEEPING) return true;
    }
    if (roped) for (const n of nodes) if (n.sleepState !== C.Body.SLEEPING) return true;
    return false;
  }
  const io = new IntersectionObserver(([e]) => {
    const was = seen;
    seen = e.isIntersecting;
    if (seen && !was) {
      prev = performance.now();
      raf = requestAnimationFrame(tick);
    }
  });
  io.observe(canvas);

  const start = () => {
    poke();
    clear();
    dropped.clear();
    waiting.length = 0;
    gap = 0;
    say(idle);
    items.filter((k) => k.tag < 0).forEach((k) => spawn(k, k === mon ? 1 : 0));
    cable.visible = plug.visible = false;
    needsRender = true;
  };
  const settle = () => {
    for (let i = 0; i < 500; i++) step(1 / 60);
    sync();
    R.render(S, cam);
  };

  function dispose() {
    cancelAnimationFrame(raf);
    seen = false;
    io.disconnect();
    ro.disconnect();
    canvas.removeEventListener("pointerdown", onDown);
    canvas.removeEventListener("pointermove", onMove);
    canvas.removeEventListener("pointerup", onUp);
    canvas.removeEventListener("pointercancel", onCancel);
    S.traverse((o) => {
      if (o instanceof T.Mesh) {
        o.geometry.dispose();
        (Array.isArray(o.material) ? o.material : [o.material]).forEach((m: T.Material) => m.dispose());
      }
    });
    S.environment?.dispose();
    pm.dispose();
    R.dispose();
  }

  return { say, feature, drop, start, settle, dispose };
}
