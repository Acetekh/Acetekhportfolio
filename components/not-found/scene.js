import * as T from 'three';
import * as C from 'cannon-es';

const NOISE = `float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(0,1);return mix(mix(mix(h31(i),h31(i+e.yxx),f.x),mix(h31(i+e.xyx),h31(i+e.yyx),f.x),f.y),mix(mix(h31(i+e.xxy),h31(i+e.yxy),f.x),mix(h31(i+e.xyy),h31(i+e.yyy),f.x),f.y),f.z);}`;
/* liquid surface: slow waves, plus a dent and rings where it is touched */
const LIQ = `uniform float uTime;uniform vec4 uPoke;float liq(vec3 p){float h=.022*sin(p.x*2.1+uTime*1.3)*sin(p.y*1.9-uTime*1.1)+.012*sin(p.y*4.3+p.x*2.+uTime*1.9);float d=length(p.xy-uPoke.xy);h-=uPoke.z*.2*exp(-d*d*3.);h+=uPoke.w*.11*sin(d*7.-uTime*12.)*exp(-d*.9);return h;}`;

const ICE_V = `varying vec3 vP,vN,vE;void main(){vP=position;vN=normal;vE=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const ICE_F = `varying vec3 vP,vN,vE;uniform mat3 uRot;uniform float uTime;uniform vec3 uRed;${NOISE}
const vec3 H=vec3(1.68,1.9,1.08);
float zero(vec3 p){vec2 q=p.xy/vec2(1.,1.32);float d=(abs(length(q)-.82)-.25);vec2 w=vec2(d+.06,abs(p.z)-.5);return (length(max(w,0.))+min(max(w.x,w.y),0.)-.06)*.8;}
vec3 zn(vec3 p){vec2 e=vec2(.01,0);return normalize(vec3(zero(p+e.xyy)-zero(p-e.xyy),zero(p+e.yxy)-zero(p-e.yxy),zero(p+e.yyx)-zero(p-e.yyx)));}
vec3 env(vec3 o){vec3 d=uRot*o;float g=smoothstep(-.9,.9,d.y+.25*d.x);vec3 c=mix(vec3(.10,.15,.21),vec3(.78,.87,.95),g);
c=mix(c,vec3(1.35),smoothstep(.12,.2,d.y)*smoothstep(.75,.6,d.y)*smoothstep(.55,.42,abs(d.x+.35)));c=mix(c,vec3(.03,.05,.08),smoothstep(.16,.06,abs(d.x-.45+d.y*.3))*.75);c+=vec3(1.)*smoothstep(.9,.97,d.y);return c;}
vec3 wob(vec3 p,float s){return vec3(ns(p*s),ns(p*s+17.),ns(p*s+41.))-.5;}
void main(){vec3 V=normalize(vP-vE),N=normalize(vN);N=normalize(N+wob(vP,1.5)*.2+wob(vP,4.)*.1);
/* beads of meltwater on the surface */
vec3 an=abs(vN);vec2 uv=an.z>an.x&&an.z>an.y?vP.xy:an.x>an.y?vP.zy:vP.xz;float bead=0.;for(int k=0;k<2;k++){float s=k==0?3.2:6.5;vec2 q=uv*s+float(k)*7.3;vec2 c=floor(q);float r=h31(vec3(c,3.+float(k)));vec2 o=vec2(h31(vec3(c,9.)),h31(vec3(c,21.)))*.5+.25;vec2 d=(fract(q)-o)*vec2(1.15,.9);float R=.07+.15*r;if(r>.5){float l=length(d)/R;if(l<1.){vec3 t=an.z>an.x&&an.z>an.y?vec3(d,0.):an.x>an.y?vec3(0.,d.y,d.x):vec3(d.x,0.,d.y);N=normalize(N+t/R*1.1*l);bead=1.-l;}}}
float c=clamp(-dot(N,V),0.,1.),F=.03+.97*pow(1.-c,5.);vec3 rd=refract(V,N,1./1.28),p=vP,T=vec3(1.),col=vec3(0.);
for(int b=0;b<3;b++){vec3 m=1./(abs(rd)+1e-4),t3=(H*sign(rd)-p)*sign(rd)*m;float te=max(.02,min(t3.x,min(t3.y,t3.z))),t=.01;bool hit=false;for(int i=0;i<34;i++){float d=zero(p+rd*t);if(d<.004){hit=true;break;}t+=max(d,.006);if(t>te)break;}
if(hit){vec3 q=p+rd*t,n=normalize(zn(q)+wob(q,3.)*.16);vec3 wn=uRot*n;float l=.34+.66*clamp(dot(wn,normalize(vec3(-.45,.6,.8))),0.,1.);vec3 k=uRed*l*1.25+vec3(1.,.5,.5)*pow(clamp(dot(reflect(rd,n),normalize(transpose(uRot)*vec3(-.3,.55,.8))),0.,1.),22.)*.38+uRed*env(reflect(rd,n))*.28;col+=T*k*exp(-t*vec3(.10,.06,.04));T=vec3(0.);break;}
p+=rd*te;T*=exp(-te*vec3(.13,.07,.045));vec3 n=te==t3.x?vec3(sign(rd.x),0,0):te==t3.y?vec3(0,sign(rd.y),0):vec3(0,0,sign(rd.z));vec3 e=p/H;n=normalize(n+e*e*e*e*e*.8+wob(p,1.9)*.6+wob(p,5.)*.16);vec3 o=refract(rd,-n,1.28);if(dot(o,o)>.01){col+=T*env(o)*.86;T*=.14;}rd=normalize(reflect(rd,n));p-=.01*n;p=clamp(p,-H+.01,H-.01);}
col+=T*vec3(.35,.45,.55);
/* milky core and cracks */
float fog=smoothstep(.45,.9,ns(vP*1.3+5.))*.3*smoothstep(.9,1.7,length(vP.xy));col=mix(col,vec3(.86,.93,1.),fog);vec3 r=reflect(V,N);col=mix(col,env(r)*1.15,F);float s=pow(clamp(dot(uRot*r,normalize(vec3(-.35,.62,.7))),0.,1.),90.);col+=s*1.5+bead*.08;
gl_FragColor=vec4(col,1.);
#include <colorspace_fragment>
}`;

const FUR_V = `attribute vec3 root,dir;attribute vec4 rnd;varying float vT,vL,vR,vS;uniform float uTime,uSc;uniform vec3 uVel;uniform vec4 uSpot;${NOISE}
void main(){float t=position.y;vec3 q=root*2.6,comb=vec3(ns(q+3.),ns(q+17.),ns(q+31.))-.5,cl=vec3(ns(root*9.),ns(root*9.+9.),ns(root*9.+21.))-.5;
vec3 wind=vec3(sin(uTime*1.6+root.y*3.),.3*sin(uTime*2.1+root.x*3.),.3*cos(uTime*1.3+root.y*3.))*.08-uVel;
vec3 d=normalize(dir+comb*1.5+cl*1.1+(rnd.xyz-.5)*.5+vec3(0,-.15,0));float L=.13+.10*rnd.w;
vec3 p=root+(dir*.6+d*.4)*L*t*.6+(d+wind+vec3(0,-.2,0))*L*t*t*.6;vec3 wn=normalize(mat3(modelMatrix)*normalize(mix(dir,d,.4)));
vec4 m=modelViewMatrix*vec4(p,1.);vec3 dv=(modelViewMatrix*vec4(d,0.)).xyz;vec2 s=normalize(vec2(-dv.y,dv.x)+1e-4);m.xy+=s*position.x*(1.-t*.85)*.0125*uSc;
vT=t;vR=rnd.x;vS=uSpot.w*smoothstep(.62,.3,length((root-uSpot.xyz)*vec3(1.,.8,.7))+(ns(root*7.)-.5)*.4);vL=clamp(dot(wn,normalize(vec3(-.4,.75,.6)))*.55+.45,0.,1.)+.3*pow(1.-abs(wn.z),3.);gl_Position=projectionMatrix*m;}`;
const FUR_F = `varying float vT,vL,vR,vS;uniform vec3 uCol;void main(){vec3 k=uCol*uCol*.55;vec3 c=mix(k*.5,uCol*.85,smoothstep(0.,.6,vT));c=mix(c,mix(uCol,vec3(1.),.34),smoothstep(.45,1.,vT)*(.45+.55*vR));c=mix(c,vec3(.55+.5*vT),vS);c*=.3+.92*vL;gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`;

const CREW = [
  { id: 'cursor', col: '#ffc21a', eye: [-.3, .02, .17], ball: [[-.3, .35, .5], [-.25, -.25, .5], [.2, -.1, .45], [.15, -.55, .34]] },
  { id: 'heart', col: '#ff4f93', eye: [0, .2, .2], ball: [[-.42, .32, .6], [.42, .32, .6], [0, -.4, .6]] },
  { id: 'hash', col: '#3d7bff', eye: [0, .1, .23], ball: [[-.5, .5, .52], [.55, .5, .52], [-.55, -.5, .52], [.5, -.5, .52]] },
  { id: 'star', col: '#ff6a2b', eye: [0, .04, .2], ball: [[0, 0, .8], [0, .75, .34], [0, -.75, .34], [-.66, .38, .34], [.66, .38, .34], [-.66, -.38, .34], [.66, -.38, .34]] },
  { id: 'chat', col: '#27b866', eye: [0, .16, .25], ball: [[-.45, .1, .78], [.45, .1, .78], [-.66, -.72, .3]] },
  { id: 'ask', col: '#9a7bff', eye: [.02, .84, .19], ball: [[0, .62, .7], [.05, -.1, .4], [0, -.98, .44]] },
];

export function mount404(canvas) {
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, small = Math.min(innerWidth, innerHeight) < 600;
  const R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true }); R.setPixelRatio(Math.min(devicePixelRatio, small ? 1.75 : 2)); R.setClearColor(0, 0); R.toneMapping = T.NeutralToneMapping;
  const S = new T.Scene(), cam = new T.PerspectiveCamera(22, 1, 1, 200), word = new T.Group(); S.add(word);
  const rnd = (() => { let s = 11; return () => ((s = Math.imul(s, 48271) % 2147483647), (s >>> 0) % 100000 / 100000); })();
  { const E = new T.Scene(); E.background = new T.Color('#08080a'); const box = (i, w, h, x, y, z) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(i, i, i * 1.02), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); E.add(m); };
    box(7, 8, 3, -1, 9, 4); box(6, 1.6, 7, -9, 3, 5); box(2.4, 1, 9, 9, 1, 4); box(.7, 12, 5, 0, -8, 6); box(3, 4.5, 1.6, -2, 4.5, 10); S.environment = new T.PMREMGenerator(R).fromScene(E, .01).texture; }
  const key = new T.DirectionalLight('#fff', 2); key.position.set(-4, 8, 10); S.add(key);

  const time = { value: 0 }, bp = CREW.map(() => new T.Vector3(0, -99, 0)), bc = CREW.map(c => new T.Color(c.col));
  const liquid = (poke, drip) => { const m = new T.MeshPhysicalMaterial({ color: '#f6f6fa', roughness: .16, clearcoat: 1, clearcoatRoughness: .03, envMapIntensity: .8 });
    m.onBeforeCompile = s => { Object.assign(s.uniforms, { uTime: time, uPoke: { value: poke }, bp: { value: bp }, bc: { value: bc } });
      const head = drip ? `attribute vec4 iD;attribute float iR,iZ;float prof(float e,float L){float B=iD.w,n=mix(B*.34,iR,smoothstep(.35,1.05,e/L*1.05));n=mix(n,iR,smoothstep(.5,0.,L));if(e<B*.8)return sqrt(max(0.,B*B-(B-e)*(B-e)));float s=(e-B*.8)/B;return mix(n,B*.98,exp(-s*s*.55));}` : 'attribute float ao;' + LIQ;
      s.vertexShader = 'varying float vAo;varying vec3 vW,vWN;' + head + '\n' + s.vertexShader
        .replace('#include <beginnormal_vertex>', drip ? 'float L=iD.z,e=(1.-position.y)*L;float ee=position.y>.98?0.:e;float r0=prof(ee,L),dr=(prof(ee+.004,L)-prof(max(0.,ee-.004),L))/.008;vec3 objectNormal=normalize(vec3(normal.x,-dr,normal.z));if(position.y>.995)objectNormal=vec3(0,-1,0);'.replace('-dr', '-clamp(dr,-9.,9.)') : 'vec3 objectNormal=normal;float h0=liq(position);vec3 gr=vec3(liq(position+vec3(.02,0,0))-h0,liq(position+vec3(0,.02,0))-h0,0.)/.02;objectNormal=normalize(normal-(gr-normal*dot(gr,normal)));')
        .replace('#include <begin_vertex>', drip ? 'vec3 transformed=vec3(iD.x+position.x*r0,iD.y-position.y*L,iZ+position.z*r0);vAo=1.;' : 'vec3 transformed=position+normal*h0;vAo=ao;')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;vWN=normalize(mat3(modelMatrix)*objectNormal);');
      s.fragmentShader = 'varying float vAo;varying vec3 vW,vWN;uniform vec3 bp[6],bc[6];\n' + s.fragmentShader
        .replace('#include <aomap_fragment>', 'float o=mix(.2,1.,vAo)*mix(.38,1.,smoothstep(-.95,.3,vWN.y+.35*vWN.z));reflectedLight.indirectDiffuse*=o;reflectedLight.directDiffuse*=o;reflectedLight.indirectSpecular*=mix(.4,1.,vAo);')
        .replace('#include <emissivemap_fragment>', 'for(int i=0;i<6;i++){vec3 d=bp[i]-vW;float l=length(d);totalEmissiveRadiance+=bc[i]*max(0.,dot(normalize(vWN),d/l))*.5*exp(-l*l*.22);}'); };
    m.customProgramCacheKey = () => 'liq' + !!drip; return m; };

  /* the word: 4, ice 0, 4 */
  const DIG = ['L', 'ice', 'R'].map((id, i) => { const g = new T.Group(); g.visible = false; word.add(g); return { id, g, x: [-4.05, .05, 4.0][i], y: [0, 2.3, 0][i], poke: new T.Vector4(0, 0, 0, 0), to: 0, sq: 0, sv: 0, spin: 0, born: 0 }; });
  const iceU = { uRot: { value: new T.Matrix3() }, uTime: time, uRed: { value: new T.Color('#a50f2c') } };
  const drips = [];
  function addDrips(d, roots) {
    const n = roots.length, g = new T.InstancedBufferGeometry(), v = [], nn = [], ix = [], A = 20, H = 46;
    for (let j = 0; j <= H; j++) { const y = 1 - Math.pow(1 - j / H, 1.7); for (let i = 0; i <= A; i++) { const a = i / A * Math.PI * 2; v.push(Math.cos(a), y, Math.sin(a)); nn.push(Math.cos(a), 0, Math.sin(a)); if (j < H && i < A) { const k = j * (A + 1) + i; ix.push(k, k + 1, k + A + 1, k + 1, k + A + 2, k + A + 1); } } }
    g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nn, 3)); g.setIndex(ix); g.instanceCount = n;
    const iD = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4), iR = new T.InstancedBufferAttribute(new Float32Array(n), 1), iZ = new T.InstancedBufferAttribute(new Float32Array(n), 1); iD.setUsage(T.DynamicDrawUsage); g.setAttribute('iD', iD); g.setAttribute('iR', iR); g.setAttribute('iZ', iZ);
    const m = new T.Mesh(g, d.id === 'ice' ? water : liquid(d.poke, true)); m.frustumCulled = false; d.g.add(m);
    roots.forEach(([x, y, z, r], i) => { iR.setX(i, r * .92); iZ.setX(i, z); drips.push({ d, iD, i, x, y: y + .02, z, r, max: [2.1, 1, 1.5, 2.5][(i * 3 + (d.id === 'R' ? 1 : 0)) % 4] * (d.id === 'ice' ? .35 : 1), t: rnd() * .9, sp: 1 / (3.6 + rnd() * 3.4), rec: 0, L: .3 }); });
  }
  const water = new T.MeshPhysicalMaterial({ color: '#cfe6f6', roughness: .04, clearcoat: 1, transparent: true, opacity: .62, envMapIntensity: 1.3 });
  { const t = liquid(new T.Vector4(), true); water.onBeforeCompile = t.onBeforeCompile; water.customProgramCacheKey = () => 'water'; }

  /* loose drops and splats */
  const MAX = 90, ball = new T.SphereGeometry(1, 22, 16), dm = new T.MeshPhysicalMaterial({ color: '#f6f6fa', roughness: .14, clearcoat: 1, clearcoatRoughness: .03, envMapIntensity: .9 }), IM = new T.InstancedMesh(ball, dm, MAX); IM.frustumCulled = false; IM.instanceMatrix.setUsage(T.DynamicDrawUsage); S.add(IM);
  const drops = Array.from({ length: MAX }, () => ({ on: 0, p: new T.Vector3(), v: new T.Vector3(), r: 0, big: 0, age: 0 })), M = new T.Matrix4(), Q = new T.Quaternion(), V3 = new T.Vector3(), UP = new T.Vector3(0, 1, 0);
  const drop = (p, v, r, big) => { const d = drops.find(q => !q.on); if (d) { d.on = 1; d.p.copy(p); d.v.copy(v); d.r = r; d.big = big; d.age = 0; } };
  const burst = (p, r, n) => { for (let i = 0; i < n; i++) { const a = rnd() * 6.28; drop(p, V3.set(Math.cos(a) * (1 + rnd() * 2.2), 2 + rnd() * 3, Math.sin(a) * 1.4 + .8).clone(), r * (.22 + rnd() * .28), 0); } };

  /* the fuzzy crew */
  const W = new C.World({ gravity: new C.Vec3(0, -24, 0) }); W.solver.iterations = 14; W.defaultContactMaterial.friction = .5; W.defaultContactMaterial.restitution = .32;
  const plane = (x, y, z) => { const b = new C.Body({ mass: 0, shape: new C.Plane() }); b.quaternion.setFromVectors(new C.Vec3(0, 0, 1), new C.Vec3(x, y, z)); W.addBody(b); return b; }, floor = plane(0, 1, 0), wl = plane(1, 0, 0), wr = plane(-1, 0, 0);
  const eyeM = new T.MeshPhysicalMaterial({ color: '#fff', roughness: .12, clearcoat: 1 }), pupM = new T.MeshPhysicalMaterial({ color: '#0a0a0c', roughness: .08, clearcoat: 1 }), eyeG = new T.SphereGeometry(1, 28, 20);
  const crew = CREW.map((c, i) => { const g = new T.Group(), u = { uTime: time, uSc: { value: small ? 1.35 : 1 }, uCol: { value: bc[i] }, uVel: { value: new T.Vector3() }, uSpot: { value: new T.Vector4(0, 9, 0, 0) } }; g.visible = false; S.add(g);
    const eyes = [-1, 1].map(s => { const e = new T.Group(), w = new T.Mesh(eyeG, eyeM), p = new T.Mesh(eyeG, pupM), r = c.eye[2]; w.scale.set(r, r, r * .6); p.scale.setScalar(r * .56); e.add(w, p); e.position.set(c.eye[0] + s * r * 1.02, c.eye[1], .6); g.add(e); e.userData = { p, r }; return e; });
    return { ...c, i, g, u, eyes, blink: 1 + rnd() * 3, ouch: 0, lv: new T.Vector3(), look: new T.Vector2() }; });
  let view = { w: 16, h: 10 }, k = 1, baseY = 0;
  function bodies(fresh) { crew.forEach((c, i) => { const old = c.b; if (old) W.removeBody(old); const b = new C.Body({ mass: 1, linearDamping: .05, angularDamping: .35 }); c.ball.forEach(([x, y, r]) => b.addShape(new C.Sphere(r * k), new C.Vec3(x * k, y * k, 0))); b.linearFactor.set(1, 1, 0); b.angularFactor.set(0, 0, 1); b.updateMassProperties();
    if (old && !fresh) { b.position.copy(old.position); b.quaternion.copy(old.quaternion); b.position.x = Math.max(-view.w / 2 + k, Math.min(view.w / 2 - k, b.position.x)); } else place(b, i); b.position.z = 1.9; W.addBody(b); c.b = b; c.g.scale.setScalar(k); }); }
  const place = (b, i) => { const n = CREW.length, sp = Math.min(view.w - 2.6 * k, 2.55 * k * (n - 1)); b.position.set((i / (n - 1) - .5) * sp, view.h / 2 + 2 + [0, 2.6, 1.1, 3.6, .6, 2.1][i] * k, 1.9); b.quaternion.setFromEuler(0, 0, (rnd() - .5) * .9); b.velocity.set(0, 0, 0); b.angularVelocity.set(0, 0, (rnd() - .5) * 3); };
  const again = () => crew.forEach((c, i) => { place(c.b, i); c.u.uSpot.value.w = 0; });

  function size() { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; R.setSize(w, h, false); cam.aspect = w / h; const t = Math.tan(cam.fov * Math.PI / 360), D = Math.max(13.9 / (2 * t * cam.aspect), 10 / (2 * t)); cam.position.set(0, 0, D); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix(); view = { w: 2 * t * (D - 1.9) * cam.aspect, h: 2 * t * (D - 1.9) };
    k = Math.min(.84, view.w / 15) * (cam.aspect < .8 ? 1.5 : 1); baseY = cam.aspect < .8 ? -view.h * .09 : -2.3; word.position.y = baseY; floor.position.set(0, -view.h / 2 + .42, 0); wl.position.set(-view.w / 2 + .35, 0, 0); wr.position.set(view.w / 2 - .35, 0, 0); bodies(!crew[0].b); }
  const ro = new ResizeObserver(size); ro.observe(canvas); size();

  /* pointer: poke the paint, spin the ice, throw the crew */
  const mouse = new T.Vector2(9, 9), ray = new T.Raycaster(), P = new T.Vector3(), flat = new T.Plane(new T.Vector3(0, 0, 1), 0); let held = null, grab = [0, 0];
  const on = z => { flat.constant = -z; return ray.ray.intersectPlane(flat, P); };
  const aim = e => { const r = canvas.getBoundingClientRect(); mouse.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(mouse, cam); };
  const buddy = () => { on(1.9); let best = null, bd = 1.05 * k; for (const c of crew) { const d = Math.hypot(P.x - c.b.position.x, P.y - c.b.position.y); if (d < bd) { bd = d; best = c; } } return best; };
  const digit = () => { on(.4); for (const d of DIG) { const x = P.x - d.x, y = P.y - baseY; if (Math.abs(x) < (d.id === 'ice' ? 1.75 : 2.3) && y > -.6 && y < 5.1) return [d, x, y]; } };
  const move = e => { aim(e); if (held) { on(1.9); grab = [P.x, P.y]; return; } const b = buddy(), q = !b && digit(); canvas.style.cursor = b ? 'grab' : q ? 'pointer' : ''; DIG.forEach(d => (d.to = 0)); if (q) { q[0].to = 1; q[0].poke.x += (q[1] - q[0].poke.x) * .5; q[0].poke.y += (q[2] - q[0].poke.y) * .5; } };
  const down = e => { aim(e); const b = buddy(); if (b) { held = b; on(1.9); grab = [P.x, P.y]; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing'; e.preventDefault(); return; } const q = digit(); if (q) hit(...q); };
  const hit = (d, x, y) => { d.sv += 3.2; if (d.id === 'ice') { if (d.spin <= 0) d.spin = 1; } else { d.poke.set(x, y, d.poke.z, 1); for (const s of drips) if (s.d === d) s.t = Math.max(s.t, .8); } };
  const up = () => { if (held) { const v = held.b.velocity, l = Math.hypot(v.x, v.y); if (l > 22) v.scale(22 / l, v); held = null; canvas.style.cursor = ''; } };
  const leave = () => { mouse.set(9, 9); DIG.forEach(d => (d.to = 0)); };
  const EV = [['pointermove', move], ['pointerdown', down], ['pointerup', up], ['pointercancel', up], ['pointerleave', leave]]; EV.forEach(([n, f]) => canvas.addEventListener(n, f));

  const lp = new T.Vector3(), tip = new T.Vector3(), inv = new T.Quaternion(), ease = x => 1 - Math.pow(1 - x, 3);
  function step(dt) {
    time.value += dt; const now = time.value, mx = mouse.x < 2 ? mouse.x : 0, my = mouse.x < 2 ? mouse.y : 0;
    word.rotation.y += ((calm ? 0 : mx * .1) - word.rotation.y) * Math.min(1, dt * 4); word.rotation.x += ((calm ? 0 : -my * .05) - word.rotation.x) * Math.min(1, dt * 4);
    DIG.forEach(d => { if (!d.g.visible) return; d.poke.z += (d.to - d.poke.z) * Math.min(1, dt * 9); d.poke.w *= Math.exp(-dt * 2.2); d.sv += (-d.sq * 150 - d.sv * 7) * dt; d.sq += d.sv * dt; const a = calm ? 1 : Math.min(1, (now - d.born) / .9), q = calm ? 0 : d.sq * .5, ic = d.id === 'ice';
      d.g.position.set(d.x, d.y + (calm ? 0 : (1 - ease(a)) * 8 + (ic ? .05 * Math.sin(now * .9) : 0)), ic ? .1 : 0); d.g.scale.set(1 + q * .5, 1 - q, 1 + q * .5);
      if (ic) { if (d.spin > 0) d.spin = Math.max(0, d.spin - dt / 1.5); const s = d.spin > 0 ? 1 - d.spin : 0, e = s * s * (3 - 2 * s); d.g.rotation.set(.05, .15 + (calm ? 0 : .14 * Math.sin(now * .5) + mx * .35) + e * Math.PI * 2, -.07); d.g.updateMatrixWorld(); iceU.uRot.value.setFromMatrix4(d.g.matrixWorld); const E = iceU.uRot.value.elements; for (let c = 0; c < 3; c++) { const l = Math.hypot(E[c * 3], E[c * 3 + 1], E[c * 3 + 2]); for (let r = 0; r < 3; r++) E[c * 3 + r] /= l; } } });
    word.updateMatrixWorld();
    for (const s of drips) { if (!calm) s.t += dt * s.sp * (s.t > .8 ? 2.6 : 1); const t = calm ? .7 : Math.min(1, s.t), lo = .24; s.rec *= Math.exp(-dt * 7); const grow = t < .8 ? t / .8 * .62 : .62 + .38 * Math.pow((t - .8) / .2, 2), L = lo + (s.max - lo) * Math.max(grow, s.rec) + .02 * Math.sin(now * 2 + s.x * 5), B = s.r * (.78 + .5 * Math.min(1, t * 1.2)) * (s.rec > .05 ? .75 : 1);
      s.iD.setXYZW(s.i, s.x, s.y, L, B); s.iD.needsUpdate = true;
      if (!calm && s.t >= 1) { tip.set(s.x, s.y - L + B, s.z); s.d.g.localToWorld(tip); drop(tip, V3.set(0, -1.2, 0), B, s.d.id === 'ice' ? 1 : 2); s.t = 0; s.rec = 1; } }
    if (held) { held.b.velocity.set((grab[0] - held.b.position.x) * 13, (grab[1] - held.b.position.y) * 13, 0); }
    for (const c of crew) { const b = c.b, z = 2 * Math.atan2(b.quaternion.z, b.quaternion.w), a = Math.atan2(Math.sin(z), Math.cos(z)); b.angularVelocity.z += (-a * 16 - b.angularVelocity.z * 1.6) * dt; if (b.position.y < -view.h || Math.abs(b.position.x) > view.w) place(b, c.i); }
    W.step(1 / 90, dt, 5);
    for (const c of crew) { const b = c.b; c.g.position.copy(b.position); c.g.quaternion.copy(b.quaternion); bp[c.i].copy(b.position); inv.copy(c.g.quaternion).invert(); lp.set(b.velocity.x, b.velocity.y, 0).multiplyScalar(.09).clampLength(0, 1.1).applyQuaternion(inv); c.lv.lerp(lp, Math.min(1, dt * 10)); c.u.uVel.value.copy(c.lv); if (c.ouch > 0) { c.ouch -= dt; } const sp = c.u.uSpot.value; sp.w = Math.max(0, sp.w - dt * .22);
      c.blink -= dt; if (c.blink < -.14) c.blink = 1.5 + rnd() * 4; const sh = c.ouch > 0 ? .16 : c.blink < 0 ? .1 : 1; let tx = mx * view.w / 2 - b.position.x, ty = my * view.h / 2 - b.position.y; if (mouse.x > 2 || held === c) { tx = Math.sin(now * .5 + c.i * 2); ty = 1.2; } const l = Math.hypot(tx, ty) || 1, m = Math.min(1, l / 2.5); lp.set(tx / l * m, ty / l * m, 0).applyQuaternion(inv); c.look.x += (lp.x - c.look.x) * Math.min(1, dt * 9); c.look.y += (lp.y - c.look.y) * Math.min(1, dt * 9);
      for (const e of c.eyes) { const { p, r } = e.userData; e.scale.y += (sh - e.scale.y) * Math.min(1, dt * 26); p.position.set(c.look.x * r * .42, c.look.y * r * .42, r * .3); } }
    let n = 0; const fl = -view.h / 2 + .42;
    for (const d of drops) { if (d.on === 1) { d.v.y -= 15 * dt; d.p.addScaledVector(d.v, dt); d.age += dt; if (d.big) d.p.z += (1.9 - d.p.z) * Math.min(1, dt * 4); let dead = false;
        if (d.big) for (const c of crew) { const o = c.ball.some(([x, y, r]) => { lp.set(x * k, y * k, 0).applyQuaternion(c.g.quaternion).add(c.g.position); return Math.hypot(lp.x - d.p.x, lp.y - d.p.y) < r * k + d.r * .5; }); if (o) { lp.copy(d.p); lp.z = 1.9 + .45 * k; c.g.worldToLocal(lp); if (d.big === 2) c.u.uSpot.value.set(lp.x, lp.y - .1, lp.z * .8, 1); c.ouch = .5; c.b.angularVelocity.z += (rnd() - .5) * 5; c.b.velocity.y += 1.6; burst(d.p, d.r, 5); dead = true; break; } }
        if (!dead && d.p.y < fl + d.r * .3) { if (d.big) { burst(d.p, d.r, 4); d.on = 2; d.age = 0; d.p.y = fl; } else dead = true; } if (dead) { d.on = 0; continue; }
        const s = d.v.length(), st = Math.min(1.7, 1 + s * .045); Q.setFromUnitVectors(UP, lp.copy(d.v).normalize()); M.compose(d.p, Q, V3.set(d.r / Math.sqrt(st), d.r * st, d.r / Math.sqrt(st))); if (d.on === 1) IM.setMatrixAt(n++, M); }
      if (d.on === 2) { d.age += dt; const a = Math.min(1, d.age / .18), f = Math.max(0, 1 - d.age / 3.2); if (!f) { d.on = 0; continue; } M.compose(d.p, Q.identity(), V3.set(d.r * 3.4 * ease(a) * Math.sqrt(f), d.r * .34 * f, d.r * 2 * f)); IM.setMatrixAt(n++, M); } }
    IM.count = n; IM.instanceMatrix.needsUpdate = true;
  }

  function fit(d) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(d.pos, 3)); g.setAttribute('normal', new T.BufferAttribute(d.nor, 3)); g.setAttribute('ao', new T.BufferAttribute(d.ao, 1)); g.setIndex(new T.BufferAttribute(d.ix, 1)); const D = DIG.find(q => q.id === d.id);
    if (D) { const m = new T.Mesh(g, d.id === 'ice' ? new T.ShaderMaterial({ vertexShader: ICE_V, fragmentShader: ICE_F, uniforms: iceU }) : liquid(D.poke)); m.frustumCulled = false; D.g.add(m); addDrips(D, d.roots || [[-1.1, -1.78, .3, .07], [.35, -1.84, .4, .085], [1.25, -1.74, .2, .06]]); D.born = time.value; D.g.visible = true; }
    else { const c = crew.find(q => q.id === d.id), n = d.pos.length / 3, N = small ? 15000 : 34000, ro = new Float32Array(N * 3), di = new Float32Array(N * 3), rn = new Float32Array(N * 4).map(() => rnd());
      for (let i = 0; i < N; i++) { const j = (rnd() * n) | 0; for (let a = 0; a < 3; a++) { ro[i * 3 + a] = d.pos[j * 3 + a] + (rnd() - .5) * .04; di[i * 3 + a] = d.nor[j * 3 + a]; } }
      const f = new T.InstancedBufferGeometry(), v = [], ix = []; for (let i = 0; i <= 4; i++) { v.push(-1, i / 4, 0, 1, i / 4, 0); if (i < 4) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); } f.setAttribute('position', new T.Float32BufferAttribute(v, 3)); f.setIndex(ix); f.setAttribute('root', new T.InstancedBufferAttribute(ro, 3)); f.setAttribute('dir', new T.InstancedBufferAttribute(di, 3)); f.setAttribute('rnd', new T.InstancedBufferAttribute(rn, 4)); f.instanceCount = N;
      const skin = new T.Mesh(g, new T.MeshBasicMaterial({ color: new T.Color(c.col).multiplyScalar(.28) })), fur = new T.Mesh(f, new T.ShaderMaterial({ vertexShader: FUR_V, fragmentShader: FUR_F, uniforms: c.u, side: T.DoubleSide })); fur.frustumCulled = false; c.g.add(skin, fur); c.ok = 1; }
    if (++got === 9) { crew.forEach(c => (c.g.visible = true)); again(); } }
  let got = 0, prev = 0, seen = true, raf = 0, dead = false; const wk = new Worker(new URL('./sculptor.worker.js', import.meta.url)); wk.onmessage = e => { if (!dead) fit(e.data); };
  for (const id of ['L', 'ice', 'R', ...CREW.map(c => c.id)]) wk.postMessage({ id, cell: (id === 'ice' ? .06 : id.length === 1 ? .055 : .05) * (small ? 1.25 : 1) });
  const tick = t => { if (!seen || dead) return; raf = requestAnimationFrame(tick); const dt = Math.min((t - prev) / 1000 || .016, .04); prev = t; step(dt); R.render(S, cam); };
  const io = new IntersectionObserver(([e]) => { const w = seen; seen = e.isIntersecting; if (seen && !w) raf = requestAnimationFrame(tick); }); io.observe(canvas); raf = requestAnimationFrame(tick);
  return { again, destroy() { dead = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); wk.terminate(); EV.forEach(([n, f]) => canvas.removeEventListener(n, f)); S.traverse(o => { o.geometry?.dispose(); [].concat(o.material || []).forEach(m => m.dispose()); }); S.environment?.dispose(); R.dispose(); } };
}
