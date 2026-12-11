import RAPIER from '@dimforge/rapier3d-compat';
/* Física com Rapier: cidade como colisores fixos e carro como veículo de raios (suspensão + atrito dos pneus).
   Motor, câmbio, pneus e peso vêm de spec() (vehicles.js), a mesma fonte da arrancada: os upgrades valem nos dois modos. */
let ready=null;
export const initPhysics=()=>ready||(ready=RAPIER.init().then(()=>RAPIER));
export function createWorld(city){const w=new RAPIER.World({x:0,y:-9.81,z:0});w.timestep=1/60;
 const g=w.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(1000,-1,1000));w.createCollider(RAPIER.ColliderDesc.cuboid(3000,1,3000).setFriction(1),g);
 const sb=w.createRigidBody(RAPIER.RigidBodyDesc.fixed());
 city.aabb.forEach(b=>{const hx=(b[2]-b[0])/2,hz=(b[3]-b[1])/2;w.createCollider(RAPIER.ColliderDesc.cuboid(hx,25,hz).setTranslation((b[0]+b[2])/2,25,(b[1]+b[3])/2).setFriction(.3),sb)});
 return w}
export function createVehicle(world,V,P,shape,start){const L=shape.L||4.4,Wd=L*.4,R=Math.max(.28,Math.min(.4,(shape.rad||.09)*L*1.2));
 const body=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(start.x,1.1,start.z).setRotation({x:0,y:Math.sin(-start.h/2),z:0,w:Math.cos(-start.h/2)}).setCanSleep(false).setLinearDamping(.01).setAngularDamping(.6));
 world.createCollider(RAPIER.ColliderDesc.cuboid(L/2,.42,Wd/2).setTranslation(0,.3,0).setMass(P.kg).setFriction(.2).setRestitution(.05),body);
 const vc=world.createVehicleController(body);vc.indexUpAxis=1;vc.setIndexForwardAxis=0;
 const connY=.05,rest=.32;const W=[];[[shape.wf||.82,-1],[shape.wf||.82,1],[shape.wr||.17,-1],[shape.wr||.17,1]].forEach(([x,s],i)=>{
  vc.addWheel({x:-L/2+x*L,y:connY,z:s*(Wd/2-.02)},{x:0,y:-1,z:0},{x:0,y:0,z:-1},rest,R);vc.setWheelSuspensionStiffness(i,34);vc.setWheelSuspensionCompression(i,3.2);vc.setWheelSuspensionRelaxation(i,2.6);vc.setWheelMaxSuspensionForce(i,P.kg*30);vc.setWheelMaxSuspensionTravel(i,.35);vc.setWheelFrictionSlip(i,6.5*P.mu);vc.setWheelSideFrictionStiffness(i,1.1);W.push(i)});
 const driven=P.awd?[0,1,2,3]:[2,3];
 const S={gi:0,rpm:P.idle,shift:0,steer:0,nos:P.nc,nosT:0,nosBtn:0,flip:0,vf:0,Te:0};
 const fwd=()=>{const q=body.rotation();return {x:1-2*(q.y*q.y+q.z*q.z),y:2*(q.x*q.y+q.w*q.z),z:2*(q.x*q.z-q.w*q.y)}};
 const up=()=>{const q=body.rotation();return {x:2*(q.x*q.y-q.w*q.z),y:1-2*(q.x*q.x+q.z*q.z),z:2*(q.y*q.z+q.w*q.x)}};
 function step(dt,ctl){const f=fwd(),v=body.linvel(),vf=v.x*f.x+v.y*f.y+v.z*f.z;S.vf=vf;const sp=Math.abs(vf);
  // direção
  const tgt=((ctl.r?1:0)-(ctl.l?1:0))*(.6/(1+sp/16));S.steer+=(tgt-S.steer)*Math.min(1,dt*8);for(let i=0;i<2;i++)vc.setWheelSteering(i,-S.steer);
  // câmbio automático com os dados reais do carro
  const wr=Math.abs(vf)/V.RW*P.g[S.gi]*P.fd*30/Math.PI;let thr=ctl.g?1:0;
  if(S.shift>0){S.shift-=dt;thr=0;if(S.shift<=0&&S.gi<P.g.length-1&&S._up){S.gi++}}
  const x0=P.red;S.rpm+=(Math.max(wr,thr?P.red*.38:P.idle)-S.rpm)*Math.min(1,dt*10);if(S.rpm>P.red)S.rpm=P.red;
  if(S.shift<=0&&S.gi<P.g.length-1&&wr>P.red*.93&&thr){S.shift=P.shift;S._up=1}
  if(S.gi>0&&wr<P.red*.38&&sp>1)S.gi--;
  let force=0;const rev=ctl.b&&vf<1.2;
  if(thr&&vf>-.5){const x=Math.min(1,S.rpm/P.red),nos=S.nosT>0?1+P.nb:1,Te=P.T*V.tq(x,P.tb)*nos*(P.tb?.8:1);S.Te=Te;force=Te*P.g[S.gi]*P.fd*V.EFF/V.RW;if(S.nosT>0)S.nosT-=dt}
  if(ctl.nitro&&!S.nosT&&S.nos>0&&S.gi>=1){S.nos--;S.nosT=P.nd}
  let brake=0;if(ctl.b&&vf>1.2)brake=P.kg*9*P.mu*.9;else if(rev){force=-P.T*P.g[0]*P.fd*V.EFF/V.RW*.45}else if(!thr&&sp<1)brake=P.kg*1.5;
  const nd=driven.length;driven.forEach(i=>vc.setWheelEngineForce(i,-force/nd));[0,1,2,3].forEach(i=>vc.setWheelBrake(i,brake/4));
  // sem sair do chão: agarra mais no arranque com embreagem/suspensão
  const lf=sp<10?P.launch:1;[0,1,2,3].forEach(i=>vc.setWheelFrictionSlip(i,6.5*P.mu*lf));
  vc.updateVehicle(dt);world.step();
  // arrasto aerodinâmico e resistência de rolamento
  const v2=body.linvel(),s2=Math.hypot(v2.x,v2.y,v2.z);if(s2>.1){const Fr=(.5*1.2*P.cda*s2*s2+.012*P.kg*9.81)*dt/P.kg;const k=Math.max(0,1-Fr/s2);body.setLinvel({x:v2.x*k,y:v2.y,z:v2.z*k},true)}
  // desvirar se capotar
  const u=up();if(u.y<.25&&s2<3){S.flip+=dt;if(S.flip>2){const p=body.translation(),fq=fwd();body.setTranslation({x:p.x,y:p.y+1.5,z:p.z},true);const h=Math.atan2(fq.z,fq.x);body.setRotation({x:0,y:Math.sin(-h/2),z:0,w:Math.cos(-h/2)},true);body.setLinvel({x:0,y:0,z:0},true);body.setAngvel({x:0,y:0,z:0},true);S.flip=0}}else S.flip=0}
 const pose=()=>{const p=body.translation(),q=body.rotation(),f=fwd();return{p,q,h:Math.atan2(f.z,f.x),wheels:W.map(i=>({len:vc.wheelSuspensionLength(i)||rest,rot:vc.wheelRotation(i)||0,steer:vc.wheelSteering(i)||0}))}};
 return {body,vc,S,step,pose,R,connY,rest,fwd}}
