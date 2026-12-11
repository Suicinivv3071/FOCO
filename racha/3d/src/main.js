import * as THREE from 'three';
import {makeCar} from './carmesh.js';
import {buildCity} from './city.js';
import {initPhysics,createWorld,createVehicle} from './physics.js';
/* Mundo aberto 3D do Racha. Etapa 4: física Rapier com motor, câmbio, pneus e peso vindos de vehicles.js. */
export async function start(o){
 await initPhysics();const V=o.V,P=o.spec;
 const host=document.createElement('div');host.id='w3host';host.style.cssText='position:fixed;inset:0;z-index:95;background:#7fb2e6;touch-action:none;user-select:none';
 host.innerHTML='<button id="w3q" class="w3b" style="position:absolute;left:10px;top:10px;width:auto;height:auto;padding:8px 14px;border-radius:99px;font-size:14px">✕ Sair</button><div id="w3h" style="position:absolute;right:14px;top:10px;color:#fff;font:900 22px system-ui;text-shadow:0 2px 4px #000;text-align:right;white-space:pre"></div>'+
 '<div style="position:absolute;left:12px;bottom:14px;display:flex;gap:10px"><button class="w3b" id="w3l">◀</button><button class="w3b" id="w3r">▶</button></div>'+
 '<div style="position:absolute;right:12px;bottom:14px;display:flex;gap:10px">'+(P.nc?'<button class="w3b" id="w3n" style="background:#1d4ed8">NITRO</button>':'')+'<button class="w3b" id="w3b" style="background:#7f1d1d">FREIO<br>RÉ</button><button class="w3b" id="w3g" style="background:#166534;width:112px">ACELERAR</button></div>';
 const st=document.createElement('style');st.textContent='.w3b{width:78px;height:78px;border-radius:20px;background:rgba(30,30,40,.7);color:#fff;font-weight:900;font-size:15px;border:2px solid rgba(255,255,255,.35)}.w3b.dn{background:#ffd23f!important;color:#000}';host.appendChild(st);
 document.body.appendChild(host);
 const R=new THREE.WebGLRenderer({antialias:false,powerPreference:'high-performance'});R.setPixelRatio(Math.min(window.devicePixelRatio||1,o.maxDpr||1.5));host.insertBefore(R.domElement,host.firstChild);R.domElement.style.cssText='position:absolute;inset:0;width:100%;height:100%';
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x7fb2e6);scene.fog=new THREE.Fog(0x7fb2e6,90,330);
 const cam=new THREE.PerspectiveCamera(62,1,.5,420);
 scene.add(new THREE.HemisphereLight(0xdfeeff,0x3a4a3a,1.0));const sun=new THREE.DirectionalLight(0xfff1d0,1.6);sun.position.set(80,120,40);scene.add(sun);
 const city=buildCity(scene,7);
 const shape=o.shape||{},car=makeCar(shape,o.color||'#e8432e');const body=new THREE.Group();body.add(car);scene.add(body);
 const world=createWorld(city),veh=createVehicle(world,V,P,shape,{x:150,z:200,h:0});
 car.position.y=(veh.connY-veh.rest)-(car.userData.R||.3);
 const ctl={l:0,r:0,g:0,b:0,nitro:0},keys={};
 const bind=(id,k)=>{const b=host.querySelector('#'+id);if(!b)return;const dn=e=>{e.preventDefault();ctl[k]=1;b.classList.add('dn');try{b.setPointerCapture(e.pointerId)}catch(z){}},up=()=>{ctl[k]=0;b.classList.remove('dn')};b.addEventListener('pointerdown',dn);b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.addEventListener('lostpointercapture',up)};
 bind('w3l','l');bind('w3r','r');bind('w3g','g');bind('w3b','b');bind('w3n','nitro');
 const kd=e=>{keys[e.key.toLowerCase()]=1},ku=e=>{keys[e.key.toLowerCase()]=0};addEventListener('keydown',kd);addEventListener('keyup',ku);
 const fit=()=>{const w=host.clientWidth,h=host.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};fit();addEventListener('resize',fit);
 let near=null;const enter=document.createElement('button');enter.className='w3b';enter.style.cssText='position:absolute;left:50%;top:60%;transform:translateX(-50%);width:auto;height:auto;padding:14px 22px;border-radius:99px;background:#ffd23f;color:#000;font-size:18px;display:none';host.appendChild(enter);enter.onclick=()=>{if(!near)return;const p=near;dispose();o.onEnter&&o.onEnter(p)};
 let gone=0,raf=0,last=performance.now(),fps=60,fa=0,acc=0;const hud=host.querySelector('#w3h');const cp=new THREE.Vector3(),Sx={x:150,z:200};
 function frame(now){if(gone)return;const dt=Math.min(.05,(now-last)/1000);last=now;fa+=(1/dt-fa)*.05;acc+=dt;
  const c={l:ctl.l||keys.arrowleft||keys.a,r:ctl.r||keys.arrowright||keys.d,g:ctl.g||keys.arrowup||keys.w,b:ctl.b||keys.arrowdown||keys.s||keys[' '],nitro:ctl.nitro||keys.n};
  let n=0;while(acc>=1/60&&n<3){veh.step(1/60,c);acc-=1/60;n++}if(n===3)acc=0;
  const ps=veh.pose();body.position.set(ps.p.x,ps.p.y,ps.p.z);body.quaternion.set(ps.q.x,ps.q.y,ps.q.z,ps.q.w);
  car.userData.wheels.forEach((w,i)=>{const k=[2,3,0,1][i]!==undefined?i:i,pw=ps.wheels[i===0?2:i===1?3:i===2?0:1]||ps.wheels[i];w.g.position.y=(veh.connY-pw.len)-(car.position.y)-0;w.g.rotation.order='YXZ';w.g.rotation.y=w.front?-pw.steer:0;w.g.children.forEach(ch=>{ch.rotation.set(Math.PI/2,0,0)});w.g.rotation.z=-pw.rot*(w.side||1)});
  Sx.x=ps.p.x;Sx.z=ps.p.z;const vf=veh.S.vf,h=ps.h,back=8+Math.min(5,Math.abs(vf)*.12),cx=ps.p.x-Math.cos(h)*back,cz=ps.p.z-Math.sin(h)*back;
  cam.position.x+=(cx-cam.position.x)*Math.min(1,dt*5);cam.position.z+=(cz-cam.position.z)*Math.min(1,dt*5);cam.position.y=Math.max(2.6,ps.p.y+3.1+Math.min(1.5,Math.abs(vf)*.03));
  cam.lookAt(ps.p.x+Math.cos(h)*4,ps.p.y+.9,ps.p.z+Math.sin(h)*4);
  city.update(ps.p.x,ps.p.z,360);near=null;city.pois.forEach(p=>{if(Math.hypot(ps.p.x-p.x,ps.p.z-p.z)<11)near=p});enter.style.display=near&&Math.abs(vf)<9?'block':'none';if(near)enter.textContent='Entrar: '+near.n;
  R.render(scene,cam);const S=veh.S;hud.textContent=Math.round(Math.abs(vf)*3.6)+' km/h\n'+(vf<-.5?'R':(S.gi+1)+'ª')+' · '+Math.round(S.rpm)+' rpm'+(P.nc?'\nNitro '+S.nos+(S.nosT>0?' ⚡':''):'')+(o.debug?'\n'+Math.round(fa)+' fps':'');
  raf=requestAnimationFrame(frame)}
 cam.position.set(140,3.6,200);raf=requestAnimationFrame(frame);
 const dispose=()=>{gone=1;cancelAnimationFrame(raf);removeEventListener('keydown',kd);removeEventListener('keyup',ku);removeEventListener('resize',fit);R.dispose();try{world.free()}catch(e){}host.remove();o.onExit&&o.onExit()};
 host.querySelector('#w3q').onclick=dispose;
 return {dispose,state:Sx,veh,world,renderer:R,scene,fps:()=>fa}}
