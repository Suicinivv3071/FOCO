/* Racha · Mundo aberto 3D: carrega o módulo pesado (Three.js) só quando o jogador entra. */
(function(){
'use strict';
let mod=null,cur=null;
const N=()=>window.CarGame&&window.CarGame.net;
async function open(){const n=N();if(!n||cur)return;const V=window.RachaVehicles;
 const c=n.car(),up=n.ups(c.id),P=V.spec(c,up);P.dist=804;const et8=n.myET(804),et4=n.myET(402),pace=804/et8;
 const vmax=Math.min(88,Math.max(30,(120+(pace-26)*5.2)/3.6)),acc=vmax/(5+et4*.28);
 const msg=document.createElement('div');msg.style.cssText='position:fixed;inset:0;z-index:94;background:#0b1020;color:#fff;display:flex;align-items:center;justify-content:center;font:900 18px system-ui';msg.textContent='Carregando a cidade...';document.body.appendChild(msg);
 try{mod=mod||await import('./world3d.js?v=4');n.stopEng&&n.stopEng();
  cur=await mod.start({V,spec:P,shape:n.bodyOf(c),color:n.paint(c),vmax,acc,vehicle:{id:c.id,hp:P.hp,kg:P.kg},debug:/[?&]fps/.test(location.search),onExit:()=>{cur=null;n.render()},onEnter:p=>{if(p.go)n.go(p.go);else n.api().toast('Ponto de encontro: aqui os amigos vão se reunir quando o online 3D chegar.')}})}
 catch(e){console.error(e);n.api().toast('Não foi possível abrir o mundo 3D neste aparelho.')}
 msg.remove()}
function scene(x,w,h){const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#74b4f0');g.addColorStop(1,'#d6ecff');x.fillStyle=g;x.fillRect(0,0,w,h);
 let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<12;i++){const bw=w*(.06+r()*.07),bh=h*(.25+r()*.5),bx=i*w/11-bw/2;x.fillStyle=['#5b6b86','#47556f','#7a8aa6'][i%3];x.fillRect(bx,h*.78-bh,bw,bh);x.fillStyle='rgba(255,255,255,.35)';for(let j=0;j<bh/10;j++)for(let k=0;k<bw/10;k++)if(r()<.5)x.fillRect(bx+3+k*10,h*.78-bh+4+j*10,4,5)}
 x.fillStyle='#2b2f38';x.fillRect(0,h*.78,w,h*.22);x.fillStyle='#fff';for(let i=0;i<8;i++)x.fillRect(i*w/7+6,h*.88,w/14,3);
 x.fillStyle='#fff';x.font='900 '+Math.round(h*.13)+'px system-ui';x.textAlign='right';x.fillText('MUNDO 3D',w-14,h*.2)}
window.RachaWorld={open,scene,_cur:()=>cur};
})();
