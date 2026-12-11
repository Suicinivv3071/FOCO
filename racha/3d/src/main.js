import * as THREE from 'three';
import {makeCar} from './carmesh.js';
import {buildCity,POIS,CELL} from './city.js';
/* Mundo aberto 3D do Racha. Etapa 2: cena mínima com um carro dirigível (física simples). A cidade vem na etapa 3 e a física Rapier na 4. */
export function start(o){
 const host=document.createElement('div');host.id='w3host';host.style.cssText='position:fixed;inset:0;z-index:95;background:#7fb2e6;touch-action:none;user-select:none';
 host.innerHTML='<button id="w3q" class="w3b" style="position:absolute;left:10px;top:10px;width:auto;height:auto;padding:8px 14px;border-radius:99px;font-size:14px">✕ Sair</button><div id="w3h" style="position:absolute;right:14px;top:10px;color:#fff;font:900 22px system-ui;text-shadow:0 2px 4px #000;text-align:right"></div>'+
 '<div style="position:absolute;left:12px;bottom:14px;display:flex;gap:10px"><button class="w3b" id="w3l">◀</button><button class="w3b" id="w3r">▶</button></div>'+
 '<div style="position:absolute;right:12px;bottom:14px;display:flex;gap:10px"><button class="w3b" id="w3b" style="background:#7f1d1d">FREIO<br>RÉ</button><button class="w3b" id="w3g" style="background:#166534;width:112px">ACELERAR</button></div>';
 const st=document.createElement('style');st.textContent='.w3b{width:78px;height:78px;border-radius:20px;background:rgba(30,30,40,.7);color:#fff;font-weight:900;font-size:15px;border:2px solid rgba(255,255,255,.35)}.w3b.dn{background:#ffd23f!important;color:#000}';host.appendChild(st);
 document.body.appendChild(host);
 const R=new THREE.WebGLRenderer({antialias:false,powerPreference:'high-performance'});R.setPixelRatio(Math.min(window.devicePixelRatio||1,o.maxDpr||1.5));host.insertBefore(R.domElement,host.firstChild);R.domElement.style.cssText='position:absolute;inset:0;width:100%;height:100%';
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x7fb2e6);scene.fog=new THREE.Fog(0x7fb2e6,90,330);
 const cam=new THREE.PerspectiveCamera(62,1,.5,420);
 scene.add(new THREE.HemisphereLight(0xdfeeff,0x3a4a3a,1.0));const sun=new THREE.DirectionalLight(0xfff1d0,1.6);sun.position.set(80,120,40);scene.add(sun);
 const city=buildCity(scene,7);
 const car=makeCar(o.shape||{},o.color||'#e8432e');const body=new THREE.Group();body.add(car);scene.add(body);
 const S={x:150,z:200,h:0,vx:0,vz:0,steer:0},ctl={l:0,r:0,g:0,b:0},vmax=o.vmax||35,acc=o.acc||4,keys={};
 const bind=(id,k)=>{const b=host.querySelector('#'+id),dn=e=>{e.preventDefault();ctl[k]=1;b.classList.add('dn');try{b.setPointerCapture(e.pointerId)}catch(z){}},up=()=>{ctl[k]=0;b.classList.remove('dn')};b.addEventListener('pointerdown',dn);b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.addEventListener('lostpointercapture',up)};
 bind('w3l','l');bind('w3r','r');bind('w3g','g');bind('w3b','b');
 const kd=e=>{keys[e.key.toLowerCase()]=1},ku=e=>{keys[e.key.toLowerCase()]=0};addEventListener('keydown',kd);addEventListener('keyup',ku);
 const fit=()=>{const w=host.clientWidth,h=host.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};fit();addEventListener('resize',fit);
 let near=null;const enter=document.createElement('button');enter.className='w3b';enter.style.cssText='position:absolute;left:50%;top:60%;transform:translateX(-50%);width:auto;height:auto;padding:14px 22px;border-radius:99px;background:#ffd23f;color:#000;font-size:18px;display:none';host.appendChild(enter);enter.onclick=()=>{if(!near)return;const p=near;dispose();o.onEnter&&o.onEnter(p)};
 let gone=0,raf=0,last=performance.now(),fps=60,fa=0,wspin=0;const hud=host.querySelector('#w3h');
 function step(dt){const l=ctl.l||keys.arrowleft||keys.a,r=ctl.r||keys.arrowright||keys.d,g=ctl.g||keys.arrowup||keys.w,b=ctl.b||keys.arrowdown||keys.s||keys[' '];
  const fx=Math.cos(S.h),fz=Math.sin(S.h);let vf=S.vx*fx+S.vz*fz;
  let a=0;if(g)a=acc*Math.max(0,1-vf/vmax);if(b){a=vf>.5?-vmax*.6:-acc*.5*Math.max(0,1+vf/(vmax*.25))}
  vf+=a*dt;const target=(r?1:0)-(l?1:0);S.steer+=(target-S.steer)*Math.min(1,dt*7);
  const sp=Math.abs(vf);S.h+=S.steer*Math.min(1,(sp+1)/9)*(2.1/(1+sp/24))*dt*(vf>=0?1:-1)*(sp>.3?1:0);
  const fx2=Math.cos(S.h),fz2=Math.sin(S.h);const lat=-S.vx*fz2+S.vz*fx2;const grip=Math.min(1,dt*(b?2.6:4.4));
  let nvx=fx2*vf-(-fz2)*lat*(1-grip)*0,nvz=fz2*vf;// velocidade ao longo do carro
  const sx=-fz2*lat*(1-grip),sz=fx2*lat*(1-grip);// deslize residual
  S.vx=nvx+sx;S.vz=nvz+sz;const drag=(g||b?.05:.35);S.vx-=S.vx*drag*dt;S.vz-=S.vz*drag*dt;S.x+=S.vx*dt;S.z+=S.vz*dt;const hit=city.collide(S,1.9);if(hit>6){S.vx*=.5;S.vz*=.5}wspin+=vf*dt/(car.userData.R||.3);return vf}
 function frame(now){if(gone)return;const dt=Math.min(.05,(now-last)/1000);last=now;fa+=(1/dt-fa)*.05;const vf=step(dt);city.update(S.x,S.z,360);near=null;city.pois.forEach(p=>{if(Math.hypot(S.x-p.x,S.z-p.z)<11)near=p});enter.style.display=near&&Math.abs(vf)<9?'block':'none';if(near)enter.textContent='Entrar: '+near.n;
  body.position.set(S.x,0,S.z);body.rotation.y=-S.h;car.userData.wheels.forEach(w=>{w.g.children.forEach(c=>c.rotation.z=0);w.g.rotation.z=0;w.g.rotation.order='YXZ';w.g.rotation.y=w.front?-S.steer*.45:0;w.g.children.forEach(c=>{c.rotation.x=Math.PI/2});});
  const back=8+Math.min(5,Math.abs(vf)*.12),cx=S.x-Math.cos(S.h)*back,cz=S.z-Math.sin(S.h)*back;cam.position.x+=(cx-cam.position.x)*Math.min(1,dt*5);cam.position.z+=(cz-cam.position.z)*Math.min(1,dt*5);cam.position.y=3.6+Math.min(1.5,Math.abs(vf)*.03);
  cam.lookAt(S.x+Math.cos(S.h)*4,1.1,S.z+Math.sin(S.h)*4);R.render(scene,cam);hud.textContent=Math.round(Math.abs(vf)*3.6)+' km/h'+(o.debug?'\n'+Math.round(fa)+' fps':'');hud.style.whiteSpace='pre';raf=requestAnimationFrame(frame)}
 cam.position.set(-8,3.6,0);raf=requestAnimationFrame(frame);
 const dispose=()=>{gone=1;cancelAnimationFrame(raf);removeEventListener('keydown',kd);removeEventListener('keyup',ku);removeEventListener('resize',fit);R.dispose();host.remove();o.onExit&&o.onExit()};
 host.querySelector('#w3q').onclick=dispose;
 return {dispose,state:S,renderer:R,scene,fps:()=>fa}}
