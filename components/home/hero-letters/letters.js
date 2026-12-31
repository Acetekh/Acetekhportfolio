import * as T from "three";

// the 3D AceTekh wordmark in the hero. Hero.tsx imports this after the page loads.
export function makeLetters(canvas,{calm,small,onReady}){
const R=new T.WebGLRenderer({canvas,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,small?1.75:2));R.setClearColor('#070707');R.toneMapping=T.NeutralToneMapping;R.toneMappingExposure=1.1;
const S=new T.Scene(),cam=new T.PerspectiveCamera(22,1,1,200);

// studio made of softboxes, so gold and balloon have something to reflect
{const E=new T.Scene();E.background=new T.Color('#0b0a10');const box=(c,i,w,h,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);E.add(m)};
 box('#ffffff',9,9,3.4,0,9,4);box('#fff3e2',7,2.2,10,-9,2,4);box('#ffffff',5,1.2,9,9,1,5);box('#ff5c8a',3,7,3,5,-7,3);box('#5a7bff',4,4,8,8,3,-6);box('#ffb070',2,6,2,-5,-6,5);box('#ffffff',2,5,2.2,-1,3.5,10);box('#ffe9c8',1.2,9,1.6,1,-2.5,10);
 S.environment=new T.PMREMGenerator(R).fromScene(E,.015).texture}
const key=new T.DirectionalLight('#fff',1.6);key.position.set(-4,8,9);const rim=new T.DirectionalLight('#8fa2ff',2.4);rim.position.set(7,3,-6);const rim2=new T.DirectionalLight('#ff4f86',2);rim2.position.set(-8,1,-5);S.add(key,rim,rim2);

// every letter shares one twist, so the wave runs through the whole word
const TW=`uniform float uTw;vec3 tw(vec3 p,float y){float a=uTw*(y-1.9),c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,c*p.z-s*p.x);}`;
const NOISE=`float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(0,1);return mix(mix(mix(h31(i),h31(i+e.yxx),f.x),mix(h31(i+e.xyx),h31(i+e.yyx),f.x),f.y),mix(mix(h31(i+e.xxy),h31(i+e.yxy),f.x),mix(h31(i+e.xyy),h31(i+e.yyy),f.x),f.y),f.z);}`;
const time={value:0};
function patch(m,u,frag=''){m.onBeforeCompile=s=>{Object.assign(s.uniforms,u,{uTime:time});
  s.vertexShader='attribute float ao;varying float vAo;varying vec3 vP;'+TW+'\n'+s.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nobjectNormal=tw(objectNormal,position.y);').replace('#include <begin_vertex>','vec3 transformed=tw(position,position.y);vAo=ao;vP=position;');
  s.fragmentShader='varying float vAo;varying vec3 vP;uniform float uAct,uTime;'+NOISE+'\n'+s.fragmentShader.replace('#include <aomap_fragment>',`float o=mix(.25,1.,vAo);reflectedLight.indirectDiffuse*=o;reflectedLight.directDiffuse*=o;reflectedLight.indirectSpecular*=mix(.45,1.,vAo);`).replace('#include <emissivemap_fragment>',frag)};m.customProgramCacheKey=()=>frag+m.type;return m}

const filmV=`varying vec3 vN,vV,vP;varying float vS;uniform float uTime,uAct;${TW}
#ifdef INST
attribute vec4 seed;
#endif
void main(){vec3 p=position,n=normal;float ty=p.y;vP=p;vS=0.;
#ifdef INST
vec3 c=instanceMatrix[3].xyz;float sc=length(instanceMatrix[0].xyz);vec3 d=normalize(vec3(c.x*.8,c.y-1.6,c.z*2.)+seed.xyz*1.4);
c+=d*uAct*(1.5+2.5*seed.w)+vec3(0,uAct*uAct*1.6*seed.w,0);c+=.025*sin(uTime*(1.+seed.w)+seed.xyz*20.);p=c+position*sc*(1.+uAct*.8);ty=c.y;vS=seed.w*9.+1.;vP=position*1.3+seed.xyz*4.;
#else
p+=n*.035*sin(uTime*1.7+p.y*2.6+p.x*1.7);
#endif
p=tw(p,ty);n=tw(n,ty);vec4 m=modelViewMatrix*vec4(p,1.);vV=-m.xyz;vN=normalMatrix*n;gl_Position=projectionMatrix*m;}`;
const filmF=`varying vec3 vN,vV,vP;varying float vS;uniform float uTime,uAct;${NOISE}
void main(){vec3 N=normalize(vN),V=normalize(vV);if(!gl_FrontFacing)N=-N;float c=clamp(dot(N,V),0.,1.),F=pow(1.-c,2.2);
vec3 q=vP*.75;float w=ns(q+vec3(0,-uTime*.12,uTime*.07));w+=.6*ns(q*1.9+w*2.2+vec3(uTime*.09));
float th=w*1.5+vP.y*.22+(1.-c)*1.1;vec3 col=.5+.5*cos(6.283*(th*vec3(1.,1.17,1.36)+vec3(.0,.35,.62)));col=mix(vec3(dot(col,vec3(.33))),col,1.35);
float band=pow(.5+.5*sin(w*13.+vP.y*1.2),7.);vec3 r=reflect(-V,N);
float win=smoothstep(.30,.42,r.y)*smoothstep(.86,.74,r.y)*smoothstep(.62,.5,abs(r.x));float win2=smoothstep(-.42,-.52,r.y)*smoothstep(-.8,-.7,r.y)*smoothstep(.45,.35,abs(r.x));
float b=gl_FrontFacing?1.:.4;vec3 o=col*(.035+F*1.05+band*.5*smoothstep(.35,.75,ns(q*1.3+5.)))+vec3(.75,.85,1.)*pow(1.-c,6.)*.9+(win*.5+win2*.28)*mix(vec3(.9,.85,1.),col,.45);
o*=b;if(vS<.5)o*=1.-smoothstep(0.,.25,uAct);else o*=1.-smoothstep(.75,1.,uAct);gl_FragColor=vec4(o,1.);
#include <colorspace_fragment>
}`;
const cloudV=`attribute float ao;varying vec3 vN,vV,vW;varying float vAo;uniform float uTime;${TW}void main(){vec3 p=position+normal*.02*sin(uTime*1.1+position.x*4.+position.y*3.);vN=normalize(mat3(modelMatrix)*tw(normal,p.y));p=tw(p,p.y);vec4 w=modelMatrix*vec4(p,1.);vW=position;vV=cameraPosition-w.xyz;vAo=ao;gl_Position=projectionMatrix*viewMatrix*w;}`;
const cloudF=`varying vec3 vN,vV,vW;varying float vAo;uniform float uAct,uTime;${NOISE}void main(){vec3 N=normalize(vN);float n=ns(vW*9.)*.5+ns(vW*21.)*.3;N=normalize(N+(n-.4)*.12);float l=clamp(dot(N,normalize(vec3(-.45,.8,.5)))*.55+.5,0.,1.);l*=mix(.35,1.,vAo);float f=pow(1.-clamp(dot(N,normalize(vV)),0.,1.),2.);
vec3 c=mix(vec3(.10,.17,.36),vec3(.42,.55,.82),smoothstep(.05,.45,l));c=mix(c,vec3(1.,.985,.96),smoothstep(.24,.68,l));c+=f*vec3(.16,.2,.32);float dark=smoothstep(0.,.3,uAct);c=mix(c,c*vec3(.42,.47,.62),dark);float z=step(.93,fract(uTime*1.3))*step(.5,uAct);c+=z*vec3(.6,.7,1.)*(.4+.6*vAo);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`;
const furV=`attribute vec3 root,dir;attribute vec4 rnd;varying float vT,vL,vR,vO;uniform float uTime,uAct;${TW}${NOISE}
void main(){float t=position.y;vec3 n=dir;vec3 q=root*1.7;vec3 comb=vec3(ns(q+3.),ns(q+17.),ns(q+31.))-.5;vec3 cl=vec3(ns(root*6.),ns(root*6.+9.),ns(root*6.+21.))-.5;
vec3 wind=vec3(sin(uTime*1.6+root.y*2.+root.x),.3*sin(uTime*2.1+root.x*3.),.4*cos(uTime*1.3+root.y*3.))*.13;wind+=uAct*vec3(sin(uTime*26.+root.y*5.),cos(uTime*23.+root.x*5.),0.)*.75;
vec3 d=normalize(n+comb*2.1+cl*1.5+(rnd.xyz-.5)*.45+vec3(0,-.22,0));float L=.25+.2*rnd.w;
#ifdef WOOL
L=.03+.07*rnd.w*rnd.w*rnd.w;wind*=.1;vO=rnd.y;d=normalize(n+comb*.5+cl*.5+(rnd.xwz-.5)*.9);
#endif
L*=1.+uAct*.25;
vec3 p=root+(n*.6+d*.4)*L*t*.62+(d+wind+vec3(0,-.3,0))*L*t*t*.6;vec3 wn=normalize(mat3(modelMatrix)*tw(normalize(mix(n,d,NM)),root.y));p=tw(p,root.y);
vec4 m=modelViewMatrix*vec4(p,1.);vec3 dv=(modelViewMatrix*vec4(tw(d,root.y),0.)).xyz;vec2 s=normalize(vec2(-dv.y,dv.x)+1e-4);m.xy+=s*position.x*(1.-t*.85)*WD;
vT=t;vR=rnd.x;vL=clamp(dot(wn,normalize(vec3(-.4,.75,.6)))*.55+.45,0.,1.)+.35*pow(1.-abs(wn.z),3.);gl_Position=projectionMatrix*m;}`;
const furF=`varying float vT,vL,vR,vO;void main(){vec3 c=mix(vec3(.42,.04,.14),vec3(.88,.2,.4),smoothstep(0.,.55,vT));c=mix(c,vec3(1.,.62,.76),smoothstep(.45,1.,vT)*(.55+.45*vR));c*=.28+.95*vL;
#ifdef WOOL
float q=mix(.08,1.,smoothstep(.05,1.,vO))*vL;c=mix(vec3(.012,.10,.035),vec3(.22,.60,.02),smoothstep(.05,.5,q));c=mix(c,vec3(.62,.93,.12),smoothstep(.4,.85,q));c=mix(c,vec3(.93,1.,.62),smoothstep(.85,1.2,q)*.8);c*=.92+.16*vT+.1*(vR-.5);
#endif
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`;

// E is the second e
const word='AceTEkh'.split(''),L=[];
const rand=(()=>{let s=7;return()=>(s=Math.imul(s,48271)%2147483647,(s>>>0)%100000/100000)})();
const PHY=o=>new T.MeshPhysicalMaterial(o);
function dress(id,g,u,geo){
  const sh=(v,f,o={})=>new T.ShaderMaterial({vertexShader:v,fragmentShader:f,uniforms:{...u,uTime:time},...o}),add=m=>{m.frustumCulled=false;g.add(m);return m},P=geo.attributes.position,N=geo.attributes.normal,n=P.count;
  if(id==='A'){const o={transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide};add(new T.Mesh(geo,sh(filmV,filmF,o)));
    const B=[[-1.33,.52,.12,.34],[1.33,.5,.12,.33],[1.18,1.35,.2,.17],[1.33,1.02,.25,.12]];while(B.length<(small?90:170)){const i=rand()*n|0,x=P.getX(i),y=P.getY(i),low=y<1.5||rand()<.22;if(!low)continue;const r=.022+.075*rand()**2.6;B.push([x*(1-r*.3),y,P.getZ(i)*.85,r])}
    const sg=new T.SphereGeometry(1,20,14),seed=new Float32Array(B.length*4).map(()=>rand()*2-1);for(let i=3;i<seed.length;i+=4)seed[i]=Math.abs(seed[i]);sg.setAttribute('seed',new T.InstancedBufferAttribute(seed,4));
    const im=new T.InstancedMesh(sg,sh(filmV,filmF,{...o,side:T.FrontSide,defines:{INST:1}}),B.length),m=new T.Matrix4();B.forEach((b,i)=>im.setMatrixAt(i,m.makeScale(b[3],b[3],b[3]).setPosition(b[0],b[1],b[2])));add(im)}
  if(id==='c'){add(new T.Mesh(geo,sh(cloudV,cloudF)));
    // wisps soften the edge
    const k=small?160:320,p=new Float32Array(k*3),s=new Float32Array(k);for(let i=0;i<k;i++){const j=rand()*n|0,o=.02+rand()*.06;p.set([P.getX(j)+N.getX(j)*o,P.getY(j)+N.getY(j)*o,P.getZ(j)+N.getZ(j)*o],i*3);s[i]=.28+rand()*.4}
    const wg=new T.BufferGeometry();wg.setAttribute('position',new T.BufferAttribute(p,3));wg.setAttribute('sz',new T.BufferAttribute(s,1));u.uH={value:1};
    add(new T.Points(wg,sh(`attribute float sz;uniform float uH,uTime;varying float vS,vY;${TW}void main(){vec3 p=tw(position,position.y);p.x+=.03*sin(uTime*.7+sz*40.);vec4 m=modelViewMatrix*vec4(p,1.);vS=sz*50.;vY=position.y;gl_Position=projectionMatrix*m;gl_PointSize=sz*uH*projectionMatrix[1][1]*.5/-m.z;}`,
      `varying float vS,vY;uniform float uAct;${NOISE}void main(){vec2 q=gl_PointCoord-.5;float d=length(q)*2.;float a=smoothstep(1.,.1,d+(ns(vec3(q*7.,vS))-.5)*.8)*.17;vec3 c=mix(vec3(.55,.67,.95),vec3(1.),smoothstep(.2,2.4,vY-q.y));c*=1.-.5*smoothstep(0.,.3,uAct);gl_FragColor=vec4(c,a);
#include <colorspace_fragment>
}`,{transparent:true,depthWrite:false})));
    const rn=90,rp=new Float32Array(rn*6),rs=new Float32Array(rn*4);for(let i=0;i<rn;i++){const x=(rand()-.5)*2.4,z=(rand()-.5)*.7,o=rand(),v=1+rand();rp.set([x,0,z,x,-.22,z],i*6);rs.set([o,v,o,v],i*4)}const rg=new T.BufferGeometry();rg.setAttribute('position',new T.BufferAttribute(rp,3));rg.setAttribute('s',new T.BufferAttribute(rs,2));
    add(new T.LineSegments(rg,sh(`attribute vec2 s;uniform float uTime;varying float vA;void main(){float f=fract(s.x+uTime*s.y*.9);vec3 p=position;p.y+=.7-f*3.4;vA=1.-f;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,`varying float vA;uniform float uAct;void main(){gl_FragColor=vec4(.5,.75,1.,vA*smoothstep(.15,.5,uAct));}`,{transparent:true,depthWrite:false})))}
  if(id==='e')add(new T.Mesh(geo,patch(PHY({color:'#ff3a78',roughness:.09,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.15}),u,'totalEmissiveRadiance+=vec3(.16,.0,.03)*(.35+.65*vAo);')));
  if(id==='T')add(new T.Mesh(geo,patch(PHY({color:'#ffc859',metalness:1,roughness:.15,envMapIntensity:1.9}),u,'totalEmissiveRadiance+=vec3(.2,.095,.012)*(.4+.6*vAo)+vec3(1.,.8,.4)*pow(max(0.,1.-abs(vP.x+vP.y-mod(uTime*3.2,16.)+4.)*2.2),3.)*.7;')));
  if(id==='E')add(new T.Mesh(geo,patch(PHY({color:'#3f8df5',roughness:.62,sheen:1,sheenRoughness:.4,sheenColor:'#b8d8ff',envMapIntensity:.55}),u,'float wv=sin(vP.x*150.)*sin(vP.y*150.);diffuseColor.rgb*=1.+wv*.05;')));
  if(id==='k'||id==='h'){const wool=id==='h',A=geo.attributes.ao,df={WD:wool?'.0075':'.017',NM:wool?'.12':'.45'};if(wool)df.WOOL=1;
    add(new T.Mesh(geo,wool?sh(`attribute float ao;varying float vO,vL;${TW}void main(){vec3 n=normalize(mat3(modelMatrix)*tw(normal,position.y));vO=ao;vL=clamp(dot(n,normalize(vec3(-.4,.75,.6)))*.55+.45,0.,1.);gl_Position=projectionMatrix*modelViewMatrix*vec4(tw(position,position.y),1.);}`,`varying float vO,vL;void main(){float q=mix(.08,1.,smoothstep(.05,1.,vO))*vL;vec3 c=mix(vec3(.012,.10,.035),vec3(.22,.60,.02),smoothstep(.05,.5,q));c=mix(c,vec3(.62,.93,.12),smoothstep(.4,.85,q));c=mix(c,vec3(.93,1.,.62),smoothstep(.85,1.2,q)*.8);gl_FragColor=vec4(c*.92,1.);
#include <colorspace_fragment>
}`):sh(TW+'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(tw(position,position.y),1.);}','void main(){gl_FragColor=vec4(.62,.17,.32,1.);}')));
    const k=(small?18000:62000)*(wool?1.7:1)|0,ro=new Float32Array(k*3),di=new Float32Array(k*3),rn=new Float32Array(k*4);for(let i=0;i<k;i++){const j=rand()*n|0;for(let a=0;a<3;a++){ro[i*3+a]=P.array[j*3+a]+(rand()-.5)*.045;di[i*3+a]=N.array[j*3+a]}for(let a=0;a<4;a++)rn[i*4+a]=rand();if(wool)rn[i*4+1]=A.array[j]}
    const sg=new T.InstancedBufferGeometry(),v=[],ix=[],q=wool?2:5;for(let i=0;i<=q;i++){v.push(-1,i/q,0,1,i/q,0);if(i<q){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}}sg.setAttribute('position',new T.Float32BufferAttribute(v,3));sg.setIndex(ix);sg.setAttribute('root',new T.InstancedBufferAttribute(ro,3));sg.setAttribute('dir',new T.InstancedBufferAttribute(di,3));sg.setAttribute('rnd',new T.InstancedBufferAttribute(rn,4));sg.instanceCount=k;
    add(new T.Mesh(sg,sh(furV,furF,{side:T.DoubleSide,defines:df})))}
}
word.forEach((id,i)=>{const g=new T.Group();g.visible=false;S.add(g);const hit=new T.Mesh(new T.BoxGeometry(2.7,id==='c'||id.toLowerCase()==='e'?3.2:4,1.2),new T.MeshBasicMaterial({visible:false}));hit.position.y=id==='c'||id.toLowerCase()==='e'?1.6:2;hit.userData.i=i;g.add(hit);
  L.push({id,g,hit,u:{uTw:{value:0},uAct:{value:0}},x:0,y:0,born:-1,act:-1,yaw:0,pitch:0,sq:0,sv:0})});

// one line on wide screens, Ace over Tekh on tall ones
const wid={A:3.55,c:2.75,e:3.2,T:3.5,E:3.2,k:3.6,h:3.45};let view={w:24,h:10};
function size(){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;const rows=w/h<1.25?[[0,1,2],[3,4,5,6]]:[[0,1,2,3,4,5,6]];let W=0;
  rows.forEach((r,k)=>{const t=r.reduce((a,i)=>a+wid[L[i].id],0);W=Math.max(W,t);let x=-t/2;for(const i of r){const q=wid[L[i].id];L[i].x=x+q/2;L[i].y=(rows.length-1)*2.45-k*4.9-1.9;x+=q}});
  const t=Math.tan(cam.fov*Math.PI/360),H=rows.length*4.9+1.6,D=Math.max((W+1.6)/(2*t*cam.aspect),H/(2*t));cam.position.set(0,.5,D);cam.lookAt(0,0,0);cam.updateProjectionMatrix();view={w:2*t*D*cam.aspect,h:2*t*D};for(const l of L)if(l.u.uH)l.u.uH.value=h*R.getPixelRatio()}
const ro=new ResizeObserver(size);ro.observe(canvas);size();

const mouse=new T.Vector2(99,99),ray=new T.Raycaster();let over=-1;
const aim=e=>{const r=canvas.getBoundingClientRect();mouse.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(mouse,cam);const h=ray.intersectObjects(L.filter(l=>l.g.visible).map(l=>l.hit))[0];return h?h.object.userData.i:-1};
const onMove=e=>{const i=aim(e);if(i!==over&&i>=0&&e.pointerType==='mouse')L[i].sv+=2.2;over=i;canvas.style.cursor=i>=0?'pointer':''};
const onLeave=()=>{mouse.set(99,99);over=-1};
const onClick=e=>{const i=aim(e);if(i>=0&&L[i].act<0){L[i].act=0;L[i].sv+=3}};
canvas.addEventListener('pointermove',onMove);canvas.addEventListener('pointerleave',onLeave);canvas.addEventListener('click',onClick);

const LEN={A:2.6,c:3.4,e:2.4,T:1.7,E:1.5,k:1.3,h:2},sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},bump=(t,a,b)=>sm(0,a,t)*(1-sm(b,1,t));
function pose(l,i,dt){const now=time.value,a=(now-l.born)/.9,inn=calm?1:Math.min(1,a),ease=calm?1:1-Math.pow(1-inn,3)*Math.cos(inn*7);
  let y=0,sx=1,sy=1,yaw=calm?-.18:Math.sin(now*.9-i*.62)*.34,tw=calm?0:Math.sin(now*.9-i*.62-.7)*.13,act=0;
  const mx=mouse.x*view.w/2,my=mouse.y*view.h/2,near=mouse.x<9?Math.exp(-((mx-l.x)**2)/30):0,ty=near*Math.max(-.7,Math.min(.7,(mx-l.x)*.16)),tp=near*Math.max(-.35,Math.min(.35,(l.y+1.9-my)*.1));
  l.yaw+=(ty-l.yaw)*Math.min(1,dt*6);l.pitch+=(tp-l.pitch)*Math.min(1,dt*6);
  if(l.act>=0){l.act+=dt/LEN[l.id];const t=l.act;if(t>=1)l.act=-1;else{
    if(l.id==='A')act=t<.62?1-Math.pow(1-t/.62,2.2):0,(t>=.62&&(sx=sy=.2+.8*(1-Math.pow(1-(t-.62)/.38,3)*Math.cos((t-.62)*24))));
    if(l.id==='c'){act=bump(t,.18,.82);y=act*1.25}
    if(l.id==='e'){const b=bump(t,.4,.62);y=b*1.5+Math.sin(t*20)*.08*b;sx=sy=1+b*.2;if(t>.94&&!l.k){l.sv-=5;l.k=1}if(t<.5)l.k=0;yaw*=1-b}
    if(l.id==='T'){yaw+=sm(0,1,1-(1-t)**2)*Math.PI*4;y=Math.sin(t*Math.PI)*.9}
    if(l.id==='E'){const q=Math.sin(t*17)*Math.exp(-t*3.6)*.42;sy=1-q;sx=1+q*.55}
    if(l.id==='k'){act=bump(t,.12,.5);yaw+=Math.sin(t*46)*.2*act}
    if(l.id==='h'){const q=t<.4?sm(0,.4,t):Math.cos((t-.4)*26)*Math.exp(-(t-.4)*6.5);tw+=q*.95;sx=1-.1*Math.abs(q);sy=1+.07*q}}}
  l.sv+=(-l.sq*170-l.sv*8)*dt;l.sq+=l.sv*dt;const q=calm?0:l.sq;
  l.u.uAct.value=act;l.u.uTw.value=tw;l.g.position.set(l.x,l.y+y+(1-ease)*7,0);l.g.rotation.set(l.pitch,yaw+l.yaw,0);l.g.scale.set(sx*(1+q*.5),sy*(1-q),sx*(1+q*.5))}

let prev=0,seen=true,raf=0;
function tick(t){if(!seen)return;raf=requestAnimationFrame(tick);const dt=Math.min((t-prev)/1000||.016,.04);prev=t;if(!calm)time.value+=dt;L.forEach((l,i)=>{if(l.g.visible)pose(l,i,dt||.016)});R.render(S,cam)}
const io=new IntersectionObserver(([e])=>{const w=seen;seen=e.isIntersecting;if(seen&&!w)raf=requestAnimationFrame(tick)});io.observe(canvas);raf=requestAnimationFrame(tick);

// letters are built on a few workers at once, the slow ones cut into slices, and still drop in left to right
const cells={c:.033,E:.032,k:.06,h:.03},slices={h:3,c:2,E:2},order=['A','h','E','c','e','k','T'];
const jobs=order.flatMap(id=>[...Array(slices[id]||1)].map((_,part)=>({id,part,parts:slices[id]||1,cell:(cells[id]||.038)*(small?1.35:1)})));
const pool=[...Array(Math.min(4,Math.max(2,(navigator.hardwareConcurrency||4)-1)))].map(()=>new Worker(new URL("./sculptor.worker.js",import.meta.url)));
const got={},meshes=[];let shown=0,revealT=0;
const join=ps=>{let v=0,t=0;for(const p of ps){v+=p.pos.length;t+=p.ix.length}const pos=new Float32Array(v),N=new Float32Array(v),ao=new Float32Array(v/3),ix=new Uint32Array(t);let o=0,q=0;
  for(const p of ps){pos.set(p.pos,o);N.set(p.N,o);ao.set(p.ao,o/3);for(let i=0;i<p.ix.length;i++)ix[q+i]=p.ix[i]+o/3;o+=p.pos.length;q+=p.ix.length}return{pos,N,ao,ix}};
const reveal=()=>{revealT=0;const i=shown;if(i>=word.length||!meshes[i])return;const d=meshes[i],l=L[i],g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(d.pos,3));g.setAttribute('normal',new T.BufferAttribute(d.N,3));g.setAttribute('ao',new T.BufferAttribute(d.ao,1));g.setIndex(new T.BufferAttribute(d.ix,1));
  dress(l.id,l.g,l.u,g);size();l.born=time.value;l.g.visible=true;shown++;onReady?.();if(meshes[shown])revealT=setTimeout(reveal,110)};
const built=w=>({data:d})=>{const ps=(got[d.id]??=[]);ps[d.part]=d;if(ps.filter(Boolean).length===d.parts){meshes[word.indexOf(d.id)]=d.parts>1?join(ps):d;if(!revealT)reveal()}const j=jobs.shift();if(j)w.postMessage(j)};
for(const w of pool){w.onerror=e=>console.error('sculptor',e.message);w.onmessage=built(w);const j=jobs.shift();if(j)w.postMessage(j)}
return{dispose(){cancelAnimationFrame(raf);seen=false;io.disconnect();ro.disconnect();clearTimeout(revealT);pool.forEach(w=>w.terminate());
  canvas.removeEventListener('pointermove',onMove);canvas.removeEventListener('pointerleave',onLeave);canvas.removeEventListener('click',onClick);
  S.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});S.environment?.dispose();R.dispose()}};
}
