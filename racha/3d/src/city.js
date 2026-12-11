import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
/* Cidade procedural em grade: cada quadra tem 100 m. Ruas de 16 m, calçadas de 4 m. Prédios fundidos em blocos (chunks) criados aos poucos e escondidos pela distância. */
export const CELL=100,ROAD=16,WALK=4,N=10;
export const POIS=[
 {id:'garagem',n:'Garagem',ci:3,cj:5,col:'#2f63c9',go:'mine'},
 {id:'oficina',n:'Oficina',ci:5,cj:4,col:'#e8742a',go:'parts'},
 {id:'conc',n:'Concessionária',ci:6,cj:6,col:'#16a34a',go:'shop'},
 {id:'meet',n:'Ponto de encontro',ci:4,cj:3,col:'#7c3aed',go:null}];
function rng(seed){let s=seed>>>0||1;return()=>(s=(s*1664525+1013904223)>>>0)/4294967296}
function groundTex(){const S=256,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d'),k=S/CELL;x.fillStyle='#7d8087';x.fillRect(0,0,S,S);// quadra (concreto)
 x.fillStyle='#9a9ea6';const w=(ROAD/2+WALK)*k;x.fillRect(w,w,S-2*w,S-2*w);x.fillStyle='#8a8e96';x.fillRect(w+3,w+3,S-2*w-6,S-2*w-6);
 x.fillStyle='#2a2d34';const r=ROAD/2*k;x.fillRect(0,0,S,r);x.fillRect(0,S-r,S,r);x.fillRect(0,0,r,S);x.fillRect(S-r,0,r,S);// ruas
 x.fillStyle='#e8d34a';for(let i=0;i<S;i+=18){x.fillRect(i,-1,9,2);x.fillRect(i,S-1,9,2);x.fillRect(-1,i,2,9);x.fillRect(S-1,i,2,9)}
 x.fillStyle='#fff';x.fillRect(r+1,r*.15,2,r*.7);// faixa de pedestre simples nas esquinas
 for(let i=0;i<5;i++){x.fillRect(r+4+i*5,0,3,r);x.fillRect(S-r-8-i*5,S-r,3,r);x.fillRect(0,r+4+i*5,r,3);x.fillRect(S-r,S-r-8-i*5,r,3)}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=2;t.colorSpace=THREE.SRGBColorSpace;return t}
function wallTex(){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#ffffff';x.fillRect(0,0,64,64);x.fillStyle='#35465f';x.fillRect(10,10,44,36);x.fillStyle='rgba(255,255,255,.35)';x.fillRect(10,10,44,8);x.fillStyle='#d8dde6';x.fillRect(8,8,48,2);x.fillRect(8,46,48,3);
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t}
function signTex(txt,col){const c=document.createElement('canvas');c.width=512;c.height=128;const x=c.getContext('2d');x.fillStyle=col;x.fillRect(0,0,512,128);x.strokeStyle='#fff';x.lineWidth=8;x.strokeRect(6,6,500,116);x.fillStyle='#fff';x.font='900 64px system-ui';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,256,68);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
function box(w,h,d,x,y,z,col,walls){const g=new THREE.BoxGeometry(w,h,d);// UV de janelas por face
 const uv=g.attributes.uv,rep=(f,u,v)=>{for(let i=f*4;i<f*4+4;i++)uv.setXY(i,uv.getX(i)*u,uv.getY(i)*v)};rep(0,d/4.2,h/3.6);rep(1,d/4.2,h/3.6);rep(4,w/4.2,h/3.6);rep(5,w/4.2,h/3.6);
 // sem teto e sem fundo (o teto é outra malha)
 const idx=g.index.array,keep=[];for(let f=0;f<6;f++)if(f!==2&&f!==3)for(let k=0;k<6;k++)keep.push(idx[f*6+k]);g.setIndex(keep);
 g.translate(x,y+h/2,z);const c=new THREE.Color(col),n=g.attributes.position.count,ca=new Float32Array(n*3);for(let i=0;i<n;i++){ca[i*3]=c.r;ca[i*3+1]=c.g;ca[i*3+2]=c.b}g.setAttribute('color',new THREE.BufferAttribute(ca,3));
 const roof=new THREE.PlaneGeometry(w,d);roof.rotateX(-Math.PI/2);roof.translate(x,y+h+.02,z);walls.roofs.push(roof);walls.push(g)}
export function buildCity(scene,seed){
 const rnd=rng(seed||7),gt=groundTex();gt.repeat.set(N+2,N+2);
 const gnd=new THREE.Mesh(new THREE.PlaneGeometry((N+2)*CELL,(N+2)*CELL),new THREE.MeshStandardMaterial({map:gt,roughness:1}));gnd.rotation.x=-Math.PI/2;gnd.position.set(N*CELL/2,0,N*CELL/2);scene.add(gnd);
 // borda fora da cidade
 const out=new THREE.Mesh(new THREE.PlaneGeometry(4000,4000),new THREE.MeshStandardMaterial({color:0x3f6b3a,roughness:1}));out.rotation.x=-Math.PI/2;out.position.set(N*CELL/2,-.05,N*CELL/2);scene.add(out);
 const wm=new THREE.MeshStandardMaterial({map:wallTex(),vertexColors:true,roughness:.85}),rm=new THREE.MeshStandardMaterial({color:0x4a4f58,roughness:1});
 const aabb=[],pois=[],chunks=[];const palette=['#c9b79c','#b5c0cc','#d6c2a8','#a9b4a0','#c7a9a0','#9fb1c9','#dcdcdc','#bfae8f'];
 const CH=2;for(let ci=0;ci<N;ci+=CH)for(let cj=0;cj<N;cj+=CH){const list=[];chunks.push({ci,cj,cx:(ci+CH/2)*CELL,cz:(cj+CH/2)*CELL,list,mesh:null})}
 // gera as parcelas (dados), construção da malha é feita depois, chunk a chunk
 const centerD=(i,j)=>Math.hypot(i-N/2+.5,j-N/2+.5);
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){const poi=POIS.find(p=>p.ci===i&&p.cj===j),ch=chunks.find(c=>i>=c.ci&&i<c.ci+CH&&j>=c.cj&&j<c.cj+CH);
  const x0=i*CELL+ROAD/2+WALK,z0=j*CELL+ROAD/2+WALK,sz=CELL-ROAD-2*WALK;
  if(poi){const w=44,d=30,h=11,cx=x0+sz/2,cz=z0+sz/2;ch.list.push({k:'poi',poi,w,h,d,x:cx,z:cz,col:poi.col});aabb.push([cx-w/2,cz-d/2,cx+w/2,cz+d/2]);
   pois.push({...poi,x:cx,z:z0-WALK-1.5,bx:cx,bz:cz,h});continue}
  const tall=Math.max(.25,1.2-centerD(i,j)*.17),par=[[0,0],[1,0],[0,1],[1,1]];const half=sz/2-2;
  par.forEach(([a,b])=>{if(rnd()<.16)return;const w=half-3-rnd()*6,d=half-3-rnd()*6,h=10+rnd()*60*tall*(rnd()<.3?1.6:.8)+rnd()*10,cx=x0+a*sz/2+sz/4,cz=z0+b*sz/2+sz/4;
   ch.list.push({k:'b',w,h,d,x:cx,z:cz,col:palette[Math.floor(rnd()*palette.length)]});aabb.push([cx-w/2,cz-d/2,cx+w/2,cz+d/2])})}
 // postes de luz e placas nas esquinas (instanciados: 1 chamada de desenho cada)
 const pole=mergeGeometries([(()=>{const g=new THREE.CylinderGeometry(.12,.16,8,6);g.translate(0,4,0);return g})(),(()=>{const g=new THREE.BoxGeometry(2.2,.18,.4);g.translate(1,8,0);return g})()]);
 const lm=new THREE.InstancedMesh(pole,new THREE.MeshStandardMaterial({color:0x2d3138,roughness:.6}),(N+1)*(N+1)*4);let li=0;const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler();
 const sign=new THREE.CylinderGeometry(.45,.45,.06,8);sign.rotateZ(Math.PI/2);const sm=new THREE.InstancedMesh(sign,new THREE.MeshStandardMaterial({color:0xd32121,roughness:.5}),(N+1)*(N+1)*4);let si=0;
 const spole=new THREE.CylinderGeometry(.05,.05,2.6,5);spole.translate(0,1.3,0);const spm=new THREE.InstancedMesh(spole,new THREE.MeshStandardMaterial({color:0x888888}),(N+1)*(N+1)*4);
 for(let i=0;i<=N;i++)for(let j=0;j<=N;j++)[[1,1],[-1,1],[1,-1],[-1,-1]].forEach(([a,b],k)=>{const px=i*CELL+a*(ROAD/2+1.2),pz=j*CELL+b*(ROAD/2+1.2);E.set(0,Math.atan2(-b,-a)+Math.PI/2*0,0);Q.setFromEuler(E);M.compose(new THREE.Vector3(px,0,pz),Q,new THREE.Vector3(1,1,1));lm.setMatrixAt(li++,M);
  E.set(0,k*Math.PI/2,0);Q.setFromEuler(E);const sx=i*CELL+a*(ROAD/2+.6),sz2=j*CELL+b*(ROAD/2-3.5);M.compose(new THREE.Vector3(sx,0,sz2),Q,new THREE.Vector3(1,1,1));spm.setMatrixAt(si,M);M.compose(new THREE.Vector3(sx,2.4,sz2),Q,new THREE.Vector3(1,1,1));sm.setMatrixAt(si++,M)});
 lm.count=li;sm.count=si;spm.count=si;[lm,sm,spm].forEach(m=>{m.frustumCulled=false;scene.add(m)});
 // marcadores dos pontos
 const bm=new THREE.MeshBasicMaterial({transparent:true,opacity:.28,depthWrite:false,blending:THREE.AdditiveBlending});
 pois.forEach(p=>{const m=bm.clone();m.color=new THREE.Color(p.col);const b=new THREE.Mesh(new THREE.CylinderGeometry(4.5,4.5,36,16,1,true),m);b.position.set(p.x,18,p.z);scene.add(b);p.beam=b});
 function build(ch){const walls=[],roofs=[];walls.roofs=roofs;const extra=[];
  ch.list.forEach(b=>{if(b.k==='b')box(b.w,b.h,b.d,b.x,0,b.z,b.col,walls);else{box(b.w,b.h,b.d,b.x,0,b.z,'#e9edf3',walls);
    const sp=new THREE.Mesh(new THREE.PlaneGeometry(b.w*.8,b.w*.2),new THREE.MeshBasicMaterial({map:signTex(b.poi.n.toUpperCase(),b.col)}));sp.position.set(b.x,b.h+3.5,b.z-b.d/2-.2);sp.rotation.y=Math.PI;ch.sign=sp;extra.push(sp);
    const sb=new THREE.Mesh(new THREE.BoxGeometry(b.w*.85,.6,.6),new THREE.MeshStandardMaterial({color:b.col}));sb.position.set(b.x,b.h-.6,b.z-b.d/2-.3);extra.push(sb)}});
  const g=new THREE.Group();if(walls.length){g.add(new THREE.Mesh(mergeGeometries(walls),wm));g.add(new THREE.Mesh(mergeGeometries(roofs),rm))}extra.forEach(e=>g.add(e));ch.mesh=g;scene.add(g)}
 const queue=chunks.slice();
 return {aabb,pois,chunks,gnd,
  /* chamado a cada quadro: constrói 1 chunk por vez (do mais perto) e esconde os distantes */
  update(px,pz,far){if(queue.length){queue.sort((a,b)=>Math.hypot(a.cx-px,a.cz-pz)-Math.hypot(b.cx-px,b.cz-pz));build(queue.shift())}
   chunks.forEach(c=>{if(c.mesh)c.mesh.visible=Math.hypot(c.cx-px,c.cz-pz)<far})},
  ready:()=>queue.length===0,
  collide(S,r){let hit=0;for(const b of aabb){if(S.x<b[0]-r||S.x>b[2]+r||S.z<b[1]-r||S.z>b[3]+r)continue;const cx=Math.max(b[0],Math.min(S.x,b[2])),cz=Math.max(b[1],Math.min(S.z,b[3]));let dx=S.x-cx,dz=S.z-cz,d=Math.hypot(dx,dz);
    if(d<r){if(d<1e-4){dx=S.x-(b[0]+b[2])/2;dz=S.z-(b[1]+b[3])/2;d=Math.hypot(dx,dz)||1}const nx=dx/d,nz=dz/d;S.x=cx+nx*r;S.z=cz+nz*r;const vn=S.vx*nx+S.vz*nz;if(vn<0){S.vx-=vn*nx*1.3;S.vz-=vn*nz*1.3;hit=Math.max(hit,-vn)}}}
   const lo=-30,hi=N*CELL+30;if(S.x<lo){S.x=lo;S.vx=Math.abs(S.vx)*.3}if(S.x>hi){S.x=hi;S.vx=-Math.abs(S.vx)*.3}if(S.z<lo){S.z=lo;S.vz=Math.abs(S.vz)*.3}if(S.z>hi){S.z=hi;S.vz=-Math.abs(S.vz)*.3}return hit}}}
