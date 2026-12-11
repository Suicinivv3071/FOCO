import * as THREE from 'three';
/* Monta o carro 3D a partir dos mesmos dados do jogo (BODY/BO de cars.js chegam em "shape"). Sem arquivo de modelo: geometria gerada no código. */
export function carDims(shape){const L=4.4*(shape.L?shape.L/4.4:1);return{L,W:L*.42,H:L*(shape.rh||.3)}}
export function makeCar(shape,color,opts){opts=opts||{};const L=shape.L||4.4,Wd=L*.4,g=new THREE.Group();
 const lo=.07,tail=shape.tail||.2,hood=shape.hood||.19,nose=shape.nose||.15,rh=shape.rh||.3,ra=shape.ra||.36,rb=shape.rb||.58,wx=shape.wx||.75,belt=shape.belt||Math.max(tail,hood)+.01;
 const P=[[0,lo],[0,tail],[ra*.7,tail+.01],[ra,rh],[rb,rh],[wx,hood+.01],[.96,hood],[1,nose],[1,lo]];
 const sh=new THREE.Shape();P.forEach((p,i)=>i?sh.lineTo(p[0]*L,p[1]*L):sh.moveTo(p[0]*L,p[1]*L));
 const mat=new THREE.MeshStandardMaterial({color,metalness:.55,roughness:.35});
 const bd=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:Wd,bevelEnabled:true,bevelSize:.07,bevelThickness:.07,bevelSegments:1}),mat);bd.position.set(-L/2,0,-Wd/2);g.add(bd);
 // vidros: faixa escura da cabine
 const gl=new THREE.Shape();[[ra*1.02,belt],[ra*1.02+.03,rh-.012],[rb-.01,rh-.012],[wx-.02,belt]].forEach((p,i)=>i?gl.lineTo(p[0]*L,p[1]*L):gl.moveTo(p[0]*L,p[1]*L));
 const gm=new THREE.Mesh(new THREE.ExtrudeGeometry(gl,{depth:Wd+.06,bevelEnabled:false}),new THREE.MeshStandardMaterial({color:0x0b1018,metalness:.9,roughness:.08}));gm.position.set(-L/2,0,-Wd/2-.03);g.add(gm);
 // faróis e lanternas
 const hl=new THREE.MeshBasicMaterial({color:0xfff3c0}),tl=new THREE.MeshBasicMaterial({color:0xff2a2a});
 [-1,1].forEach(s=>{const a=new THREE.Mesh(new THREE.BoxGeometry(.12,.1,.34),hl);a.position.set(L/2+.02,nose*L*.85,s*Wd*.33);g.add(a);const b=new THREE.Mesh(new THREE.BoxGeometry(.1,.1,.4),tl);b.position.set(-L/2-.02,tail*L*.85,s*Wd*.33);g.add(b)});
 // rodas
 const R=(shape.rad||.09)*L*1.2,wg=new THREE.CylinderGeometry(R,R,.28,18),wm=new THREE.MeshStandardMaterial({color:0x111111,roughness:.9}),rm=new THREE.MeshStandardMaterial({color:0xc9ced6,metalness:.9,roughness:.25}),rg=new THREE.CylinderGeometry(R*.62,R*.62,.3,10);
 const wheels=[];[[shape.wr||.17,-1],[shape.wr||.17,1],[shape.wf||.82,-1],[shape.wf||.82,1]].forEach(([x,s],i)=>{const w=new THREE.Group();const t=new THREE.Mesh(wg,wm),r=new THREE.Mesh(rg,rm);t.rotation.x=r.rotation.x=Math.PI/2;w.add(t,r);w.position.set(-L/2+x*L,R,s*(Wd/2+.02));g.add(w);wheels.push({g:w,front:i>1})});
 g.userData={wheels,R,L,W:Wd};return g}
