// Turns each letter's strokes into a 3D mesh off the main thread.

const {hypot,min,max,abs,sin,cos,PI,floor,exp,sqrt,pow}=Math;
const cl=(x,a,b)=>x<a?a:x>b?b:x, ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const smin=(a,b,k)=>{const h=max(k-abs(a-b),0)/k;return min(a,b)-h*h*k*.25}, smax=(a,b,k)=>-smin(-a,-b,k);
const h3=(x,y,z)=>{let n=Math.imul(x,374761393)^Math.imul(y,668265263)^Math.imul(z,2147483647-61);n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296};
const arc=(cx,cy,rx,ry,a,b,n=30)=>[...Array(n+1)].map((_,i)=>{const t=(a+(b-a)*i/n)*PI/180;return[cx+cos(t)*rx,cy+sin(t)*ry]});
const eShape=(R,cy)=>[[[-R,cy],[R,cy]],arc(0,cy,R,R,0,318,36)];
const S={
  A:[[[-1.3,.5],[-.24,3.5]],[[1.3,.5],[.24,3.5]],[[-.24,3.5],[.24,3.5]],[[-.95,1.42],[.95,1.42]]],
  c:[arc(0,1.55,1.02,1.05,48,312)], e:eShape(1.17,1.6), E:eShape(1.24,1.66).map(l=>l.map(([x,y])=>{const a=.36,Y=y-1.66;return[x*cos(a)-Y*sin(a),1.66+x*sin(a)+Y*cos(a)]})),
  k:[[[-1.05,.4],[-1.05,3.6]],[[-.8,1.4],[.95,2.85]],[[-.2,1.9],[1.12,.4]]],
  h:[[[-1,.42],[-1,3.55]],[[-.9,1.5],...arc(0,1.72,1,1.02,165,0,40),[1,.42]]], T:[]};
// distance to strokes, plus position along the nearest one
function skel(st,x,y,k){let best=9,bt=0,bs=0,off=0,res=9;for(const L of st){let d=9,t=0,s=0,len=0;for(let i=1;i<L.length;i++){const a=L[i-1],b=L[i],dx=b[0]-a[0],dy=b[1]-a[1],l2=dx*dx+dy*dy,u=cl(((x-a[0])*dx+(y-a[1])*dy)/l2,0,1),q=hypot(x-a[0]-dx*u,y-a[1]-dy*u),l=sqrt(l2);if(q<d){d=q;t=len+u*l;s=dx*(y-a[1])-dy*(x-a[0])>0?1:-1}len+=l}
    if(d<best){best=d;bt=off+t;bs=s}res=k?smin(res,d,k):min(res,d);off+=len+7}return[res,bt,bs]}
const slab=(d,z,hz,r)=>{const a=d+r,b=abs(z)-hz+r;return hypot(max(a,0),max(b,0))+min(max(a,b),0)-r};
const n1=x=>{const i=floor(x),f=x-i,u=f*f*(3-2*f);return h3(i,7,3)*(1-u)+h3(i+1,7,3)*u};
function worley(x,y,z){const X=floor(x),Y=floor(y),Z=floor(z);let m=9;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(let k=-1;k<2;k++){const a=X+i,b=Y+j,c=Z+k,dx=a+h3(a,b,c)-x,dy=b+h3(b+31,c,a)-y,dz=c+h3(c+57,a,b)-z,d=dx*dx+dy*dy+dz*dz;if(d<m)m=d}return sqrt(m)}
const box=(x,y,cx,cy,hx,hy,r)=>{const a=abs(x-cx)-hx+r,b=abs(y-cy)-hy+r;return hypot(max(a,0),max(b,0))+min(max(a,b),0)-r};
// h: three fat strands of wool twisted around each stroke
function rope(L,x,y,z,ph,turn){let d=9,t=0,u=0,len=0;for(let i=1;i<L.length;i++){const a=L[i-1],b=L[i],dx=b[0]-a[0],dy=b[1]-a[1],l=hypot(dx,dy),q=cl(((x-a[0])*dx+(y-a[1])*dy)/(l*l),0,1),e=hypot(x-a[0]-dx*q,y-a[1]-dy*q);if(e<d){d=e;t=len+q*l;u=(dx*(y-a[1])-dy*(x-a[0]))/l}len+=l}
  const w=sqrt(max(0,d*d-u*u));let m=9;for(let i=0;i<3;i++){const g=t*turn+ph+i*2*PI/3;m=smin(m,hypot(u-cos(g)*.32,z-sin(g)*.32,w*.9)-.3,.012)}return m*.85}
const F={
  A:(k,x,y,z)=>slab(k[0]-.5,z,.44,.3),
  c:(k,x,y,z)=>{const t=hypot(k[0],z*1.05)-.36;if(t>.6||t<-.45)return t-.15;return t-.62*(1-worley(x*1.6,y*1.6,z*1.6+4)**2)-.2*(1-worley(x*3.6,y*3.6,z*3.6)**2)-.05*(1-worley(x*7.5,y*7.5,z*7.5)**2)+.5},
  e:(k,x,y,z)=>hypot(k[0],z*.94)-.485,
  T:(k,x,y,z)=>slab(k[0],z,.5-.12*ss(.14,.22,-k[0])+.2*sqrt(cl((-k[0]-.22)/.32,0,1)*(2-cl((-k[0]-.22)/.32,0,1))),.15),
  E:(k,x,y,z)=>{const r=.43,d=k[0]/r,a=abs(z)/.5;let f=(sqrt(pow(d,2.5)+pow(a,1.9))-1)*r*.85;
    const e=ss(.12,1,d)*ss(.3,.75,hypot(x-1.16,y-2.1)),n=n1(k[1]*4.6+k[2]*20),m=n1(k[1]*10+k[2]*40+9);f+=e*(.1*pow(abs(2*n-1),.7)+.035*m)*(k[2]>0?1:.6)-.03*e;
    f+=.05*exp(-z*z/.0016)*e+.014*sin(k[1]*42)*exp(-z*z/.012)*e;return f},
  k:(k,x,y,z)=>hypot(k[0],z)-.33,
  h:(k,x,y,z)=>{const r=hypot(k[0],z);if(r>.8)return(r-.62)*.85;return smin(rope(S.h[0],x,y,z,.4,2.5),rope(S.h[1],x,y,z,1.6,2.5),.05)}};
const col={A:.12,k:.14,h:.12};
self.onmessage=({data:{id,cell,part=0,parts=1}})=>{
  const st=S[id],f=F[id],K=id==='T'?(x,y)=>[min(box(x,y,0,3.48,1.72,.52,.16),box(x,y,0,1.9,.54,1.9,.16)),0,1]:(x,y)=>skel(st,x,y,col[id]);
  const lo=[-2.15,-.35,-.95],n=[4.3,4.75,1.9].map(v=>Math.ceil(v/cell)+1),[,ny,nz]=n;
  // a letter can be cut into slices along x and built on several workers, slices share one column so the seam closes
  const i0=part?floor(n[0]*part/parts)-1:0,i1=part<parts-1?floor(n[0]*(part+1)/parts)+1:n[0],nx=i1-i0,G=new Float32Array(nx*ny*nz);
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=lo[0]+(i0+i)*cell,y=lo[1]+j*cell,k=K(x,y);for(let q=0;q<nz;q++)G[(q*ny+j)*nx+i]=k[0]>1.1?1:f(k,x,y,lo[2]+q*cell)}
  // surface nets
  const id3=new Int32Array(nx*ny*nz).fill(-1),P=[],I=[],off=[0,1,nx,nx+1,nx*ny,nx*ny+1,nx*ny+nx,nx*ny+nx+1];
  for(let q=0;q<nz-1;q++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const b=(q*ny+j)*nx+i;let m=0;for(let c=0;c<8;c++)if(G[b+off[c]]<0)m|=1<<c;if(m===0||m===255)continue;let X=0,Y=0,Z=0,c=0;
    for(let a=0;a<8;a++)for(const s of[1,2,4]){if(a&s)continue;const e=a|s,A=G[b+off[a]],B=G[b+off[e]];if((A<0)===(B<0))continue;const t=A/(A-B);X+=(a&1)+(s===1?t:0);Y+=(a>>1&1)+(s===2?t:0);Z+=(a>>2&1)+(s===4?t:0);c++}
    id3[b]=P.length/3;P.push(lo[0]+(i0+i+X/c)*cell,lo[1]+(j+Y/c)*cell,lo[2]+(q+Z/c)*cell)}
  const quad=(a,b,c,d,fl)=>{if(a<0||b<0||c<0||d<0)return;fl?I.push(a,c,b,a,d,c):I.push(a,b,c,a,c,d)};
  for(let q=1;q<nz-1;q++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const b=(q*ny+j)*nx+i,s=G[b]<0,X=1,Y=nx,Z=nx*ny;
    if(s!==G[b+X]<0)quad(id3[b-Y-Z],id3[b-Z],id3[b],id3[b-Y],!s);
    if(s!==G[b+Y]<0)quad(id3[b-X-Z],id3[b-X],id3[b],id3[b-Z],!s);
    if(s!==G[b+Z]<0)quad(id3[b-X-Y],id3[b-Y],id3[b],id3[b-X],!s)}
  const pos=new Float32Array(P),N=new Float32Array(P.length),ao=new Float32Array(P.length/3),fe=(x,y,z)=>f(K(x,y),x,y,z),e=cell*(id==='c'?.7:.45);
  for(let v=0;v<P.length;v+=3){let x=pos[v],y=pos[v+1],z=pos[v+2],a,b,c,l;for(let it=0;it<2;it++){a=fe(x+e,y,z)-fe(x-e,y,z);b=fe(x,y+e,z)-fe(x,y-e,z);c=fe(x,y,z+e)-fe(x,y,z-e);l=hypot(a,b,c)||1;if(it===0&&id!=='c'){const d=cl(fe(x,y,z)/(l/(2*e)),-cell*.5,cell*.5);x-=a/l*d;y-=b/l*d;z-=c/l*d}}
    pos[v]=x;pos[v+1]=y;pos[v+2]=z;a/=l;b/=l;c/=l;N[v]=a;N[v+1]=b;N[v+2]=c;let o=0,w=1;for(const h of[.07,.16,.32,.55]){o+=w*max(0,h-fe(x+a*h,y+b*h,z+c*h))/h;w*=.8}ao[v/3]=cl(1-o*.5,0,1)}
  const ix=new Uint32Array(I);postMessage({id,part,parts,pos,N,ao,ix},[pos.buffer,N.buffer,ao.buffer,ix.buffer])}
