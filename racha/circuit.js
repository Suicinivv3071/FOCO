/* Racha · Circuitos: direção livre vista de cima, voltas, até 6 pilotos e polícia */
(function(){
'use strict';
const N=()=>window.CarGame&&window.CarGame.net;
const TR={
 vila:{n:'Circuito da Vila',w:15,k:2.2,pts:[[0,0],[210,-30],[420,10],[560,130],[520,300],[360,380],[170,340],[40,400],[-110,320],[-140,160],[-70,50]]},
 porto:{n:'Circuito do Cais',w:15,k:2.2,pts:[[0,0],[300,-20],[520,80],[600,260],[470,360],[260,300],[130,420],[-80,400],[-190,260],[-120,90]]},
 centro:{n:'Circuito Centro',w:14,k:2.2,pts:[[0,0],[250,0],[330,120],[250,220],[400,320],[300,460],[40,430],[-60,300],[60,200],[-110,110]]},
 serra:{n:'Circuito da Serra',w:13,k:2.2,pts:[[0,0],[200,-80],[380,-20],[520,-120],[690,-40],[640,140],[470,200],[560,340],[380,420],[190,330],[20,420],[-120,290],[-90,110]]},
 topo:{n:'Circuito do Topo',w:13,k:2.2,pts:[[0,0],[260,-60],[520,-10],[700,120],[640,300],[430,260],[330,380],[470,520],[200,560],[-40,470],[-200,300],[-170,100]]}
};
function build(def){const P=def.pts,n=P.length,S=[];const cr=(a,b,c,d,t)=>.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t);
 for(let i=0;i<n;i++){const a=P[(i+n-1)%n],b=P[i],c=P[(i+1)%n],d=P[(i+2)%n];const len=Math.hypot(c[0]-b[0],c[1]-b[1]),m=Math.max(6,Math.round(len/12));for(let j=0;j<m;j++){const t=j/m;S.push([cr(a[0],b[0],c[0],d[0],t),cr(a[1],b[1],c[1],d[1],t)])}}
 const L=[0];for(let i=1;i<=S.length;i++){const a=S[i-1],b=S[i%S.length];L.push(L[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]))}
 const cv=S.map((p,i)=>{const a=S[(i+S.length-3)%S.length],c=S[(i+3)%S.length];const a1=Math.atan2(p[1]-a[1],p[0]-a[0]),a2=Math.atan2(c[1]-p[1],c[0]-p[0]);let d=a2-a1;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return Math.abs(d)/(((L[(i+3)%S.length]-L[(i+S.length-3)%S.length]+L[S.length])%L[S.length])||1)});
 return {S,L,len:L[S.length],cv,w:def.w,n:def.n}}
const NM=['Juninho','Tati','Marcão','Bianca','Duda','Chico','Nanda','Rafa','Pietro','Lia','Bruno','Cacá'];
function start(o){const n=N();if(!n)return;const T=build(TR[o.track]||TR.vila),S=T.S,NS=S.length,W=T.w;
 const c=n.car(),et8=n.myET(804),et4=n.myET(402);const pace=804/et8;const vmax=Math.min(88,Math.max(30,(120+(pace-26)*5.2)/3.6));const acc=vmax/(5+et4*.28);
 const spd=(et)=>{const p=804/et;return Math.min(88,Math.max(30,(120+(p-26)*5.2)/3.6))};
 const col=n.paint(c);
 // dono da tela
 const host=document.createElement('div');host.id='cchost';host.style.cssText='position:fixed;inset:0;z-index:90;background:#0c1a10;touch-action:none;user-select:none';
 host.innerHTML='<canvas id="cccv" style="position:absolute;inset:0;width:100%;height:100%"></canvas><button id="ccqt" style="position:absolute;left:10px;top:10px;padding:8px 14px;border-radius:99px;background:rgba(0,0,0,.6);color:#fff;font-weight:900">✕ Sair</button>'+
 '<div style="position:absolute;left:12px;bottom:14px;display:flex;gap:10px"><button class="ccb" id="cbl">◀</button><button class="ccb" id="cbr">▶</button></div>'+
 '<div style="position:absolute;right:12px;bottom:14px;display:flex;gap:10px"><button class="ccb" id="cbb" style="background:#7f1d1d">FREIO</button><button class="ccb" id="cbg" style="background:#166534;width:110px">ACELERAR</button></div>';
 const st=document.createElement('style');st.textContent='.ccb{width:78px;height:78px;border-radius:20px;background:rgba(30,30,40,.75);color:#fff;font-weight:900;font-size:16px;border:2px solid rgba(255,255,255,.3)}.ccb.dn{background:#ffd23f!important;color:#000}';host.appendChild(st);
 document.body.appendChild(host);const cv=host.querySelector('#cccv'),x=cv.getContext('2d');
 const fit=()=>{const d=Math.min(2,window.devicePixelRatio||1);cv.width=cv.clientWidth*d;cv.height=cv.clientHeight*d};fit();window.addEventListener('resize',fit);
 // corredores
 const laps=o.laps||3,nb=Math.max(1,Math.min(5,o.bots||5)),cars=n.CARS,pool=cars.filter(z=>z.p<=(o.maxP||99999));
 const R=[],start0=S[0],ang0=Math.atan2(S[3][1]-S[0][1],S[3][0]-S[0][0]);
 const me={me:1,n:'Você',x:0,y:0,a:ang0,vx:0,vy:0,v:0,lap:0,s:0,idx:0,fin:0,col,off:0};
 const slot=(i)=>{const row=Math.floor(i/2),side=i%2?1:-1;return {s:60-row*11,d:side*W*.38}};
 const posAt=(s,d)=>{s=((s%T.len)+T.len)%T.len;let i=0;while(i<NS-1&&T.L[i+1]<=s)i++;const a=S[i],b=S[(i+1)%NS],f=(s-T.L[i])/((T.L[i+1]-T.L[i])||1);const px=a[0]+(b[0]-a[0])*f,py=a[1]+(b[1]-a[1])*f,an=Math.atan2(b[1]-a[1],b[0]-a[0]);return {x:px-Math.sin(an)*d,y:py+Math.cos(an)*d,a:an,i}};
 const s0=slot(0);{const q=posAt(s0.s,s0.d);me.x=q.x;me.y=q.y;me.a=q.a;me.s0=s0.s;me.idx=q.i;me.s=me.progS=T.L[q.i]}
 R.push(me);
 const base=o.base804||28;
 for(let i=0;i<nb;i++){const sl=slot(i+1),q=posAt(sl.s,sl.d);const isB=o.boss&&i===0;const cc=isB?o.boss.car:pool[Math.floor(Math.random()*pool.length)];
  const et=isB?o.boss.t804:base*(.93+Math.random()*.16);R.push({bot:1,boss:isB?1:0,n:isB?o.boss.n:NM[(i*3+Math.floor(Math.random()*4))%NM.length],car:cc,x:q.x,y:q.y,a:q.a,s:sl.s,d:sl.d,v:0,vmax:spd(et)*(isB?1:.97+Math.random()*.06),lap:0,fin:0,col:n.PAINTS[(i*5+2)%n.PAINTS.length],tgtD:sl.d,progS:sl.s})}
 // polícia
 const cops=[];for(let i=0;i<(o.cops||0);i++){const q=posAt(-40-i*18,(i%2?1:-1)*4);cops.push({x:q.x,y:q.y,a:q.a,v:0,col:'#e5e7eb',cop:1})}
 let busted=0,tm=0,cd=3.6,over=0,fin=[],tmin=0;const keys={};const tch={};
 const bind=(id,k)=>{const b=host.querySelector('#'+id);const dn=e=>{e.preventDefault();tch[k]=1;b.classList.add('dn');try{b.setPointerCapture(e.pointerId)}catch(z){}},up=()=>{tch[k]=0;b.classList.remove('dn')};b.addEventListener('pointerdown',dn);b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.addEventListener('lostpointercapture',up)};
 bind('cbl','l');bind('cbr','r');bind('cbg','g');bind('cbb','b');
 const kd=e=>{keys[e.key.toLowerCase()]=1},ku=e=>{keys[e.key.toLowerCase()]=0};window.addEventListener('keydown',kd);window.addEventListener('keyup',ku);
 const near=(px,py,hint)=>{let best=hint,bd=1e12;for(let k=-14;k<=14;k++){const i=((hint+k)%NS+NS)%NS,dx=S[i][0]-px,dy=S[i][1]-py,d=dx*dx+dy*dy;if(d<bd){bd=d;best=i}}return {i:best,d:Math.sqrt(bd)}};
 let last=performance.now(),raf=0,gone=0;
 const msg=(t)=>{me.msg=t;me.mt=1.6};
 function endRace(why){if(over)return;over=1;const order=R.slice().sort((a,b)=>(b.fin?1e9-b.fin:b.lap*T.len+b.progS)-(a.fin?1e9-a.fin:a.lap*T.len+a.progS));
  // o jogador terminou: pos entre quem já terminou + quem estava na frente
  let pos=order.indexOf(me)+1;let win=pos<=3;if(o.boss){const bb=R.find(z=>z.boss);win=pos<order.indexOf(bb)+1}
  if(why){win=false}
  setTimeout(()=>{if(gone)return;o.onEnd({win,pos,why,time:me.fin||tm,total:R.length,order:order.map(z=>z.n)})},900)}
 function dispose(){gone=1;cancelAnimationFrame(raf);window.removeEventListener('keydown',kd);window.removeEventListener('keyup',ku);window.removeEventListener('resize',fit);host.remove()}
 host.querySelector('#ccqt').onclick=()=>{dispose();o.onQuit&&o.onQuit()};
 const ctl=()=>({st:(keys.arrowright||keys.d||tch.r?1:0)-(keys.arrowleft||keys.a||tch.l?1:0),g:keys.arrowup||keys.w||tch.g?1:0,b:keys.arrowdown||keys.s||tch.b||keys[' ']?1:0});
 window.RachaCircuit.state=()=>({me,R,over,tm,busted});
 function stepMe(dt){let k=ctl();if(window.RachaCircuit._auto){const q=posAt(me.s+22+me.v*.55,0),dx=q.x-me.x,dy=q.y-me.y;let d=Math.atan2(dy,dx)-me.a;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;k={st:Math.max(-1,Math.min(1,d*2.2)),g:1,b:0}}
  const nr=near(me.x,me.y,me.idx);me.idx=nr.i;const lat=nr.d,offroad=lat>W+4;
  const sp=Math.hypot(me.vx,me.vy);const vm=vmax*(offroad?.5:1);
  const fwx=Math.cos(me.a),fwy=Math.sin(me.a);
  let a=0;if(k.g&&!me.fin)a=acc*Math.max(0,1-sp/vm);if(k.b)a=-vmax*.55;
  const turn=k.st*Math.min(1,(sp+2)/10)*(2.4/(1+sp/22));me.a+=turn*dt*(sp>.5?1:0);
  me.vx+=fwx*a*dt;me.vy+=fwy*a*dt;
  const grip=Math.min(1,dt*(k.b?2.5:4.2));const vf=me.vx*fwx+me.vy*fwy;me.vx+=(fwx*vf-me.vx)*grip;me.vy+=(fwy*vf-me.vy)*grip;
  const drag=(offroad?.9:.03)+(me.fin?1.2:0);me.vx-=me.vx*drag*dt;me.vy-=me.vy*drag*dt;
  me.x+=me.vx*dt;me.y+=me.vy*dt;me.v=Math.hypot(me.vx,me.vy);me.off=offroad;
  // progresso
  let s=T.L[me.idx];const pre=me.s%T.len;if(pre>T.len*.8&&s<T.len*.2){me.lap++;if(me.lap>=laps&&!me.fin){me.fin=tm;fin.push(me);msg('CHEGOU!');endRace()}else if(!me.fin)msg('Volta '+(me.lap+1)+'/'+laps)}else if(pre<T.len*.2&&s>T.len*.8&&me.lap>0){me.lap--}
  me.s=s;me.progS=s}
 function stepBot(b,dt){const q=posAt(b.progS+26+b.v*.4,0);// alvo
  b.progS=((b.progS%T.len)+T.len)%T.len;const i=Math.floor(((b.progS)/T.len)*NS)%NS;let cvm=0;for(let k=0;k<8;k++)cvm=Math.max(cvm,T.cv[(i+k*2)%NS]);
  const vc=cvm>0?Math.sqrt(n_lat/Math.max(cvm,1e-4)):b.vmax;const tv=Math.min(b.vmax,vc);
  b.v+=(tv>b.v?acc*1.0:-vmax*.5)*dt*(tv>b.v?Math.max(.15,1-b.v/b.vmax):1);if(b.v<0)b.v=0;
  const prev=b.progS;b.progS+=b.v*dt;if(prev>T.len*.9&&b.progS>=T.len){b.progS-=T.len;b.lap++;if(b.lap>=laps&&!b.fin){b.fin=tm;fin.push(b)}}
  // desvio lateral para não empilhar
  let dd=b.tgtD;R.forEach(z=>{if(z===b)return;const ds=(z.progS||z.s)-b.progS;if(ds>0&&ds<14&&Math.abs((z.d||0)-dd)<4)dd=(dd>0?-1:1)*W*.4});b.d+=(dd-b.d)*Math.min(1,dt*1.5);
  const p=posAt(b.progS,b.d);b.x=p.x;b.y=p.y;b.a=p.a}
 const n_lat=34;
 function stepCops(dt){cops.forEach(c=>{const dx=me.x-c.x,dy=me.y-c.y,dist=Math.hypot(dx,dy);let d=Math.atan2(dy,dx)-c.a;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;c.a+=Math.max(-2.2*dt,Math.min(2.2*dt,d));const tv=Math.min(vmax*(o.copSpd||.93),dist*1.2+8);c.v+=((tv>c.v)?acc*.9:-vmax*.5)*dt;if(c.v<0)c.v=0;c.x+=Math.cos(c.a)*c.v*dt;c.y+=Math.sin(c.a)*c.v*dt;if(dist<5.5&&!me.fin){busted+=dt;me.vx*=1-Math.min(1,dt*1.5);me.vy*=1-Math.min(1,dt*1.5);c.v*=.9}})
  if(!me.fin&&cops.some(c=>Math.hypot(c.x-me.x,c.y-me.y)>=5.5)===false&&busted>0){} if(busted>0&&!cops.some(c=>Math.hypot(c.x-me.x,c.y-me.y)<5.5))busted=Math.max(0,busted-dt*.8);if(busted>2.4&&!over){me.fin=0;endRace('A polícia te cercou.');}}
 function collide(){const all=R.filter(z=>true).concat(cops);for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){const a=all[i],b=all[j];if(!a.me&&!b.me)continue;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d>0&&d<4.4){const o2=me,oth=a.me?b:a,nx=(o2.x-oth.x)/(d||1),ny=(o2.y-oth.y)/(d||1);o2.x+=nx*(4.4-d)*.5;o2.y+=ny*(4.4-d)*.5;o2.vx*=.985;o2.vy*=.985;if(oth.bot)oth.v*=.97}}}
 const POSLBL=()=>{const o2=R.slice().sort((a,b)=>(b.fin?1e9-b.fin:b.lap*T.len+(b.progS||0))-(a.fin?1e9-a.fin:a.lap*T.len+(a.progS||0)));return o2.indexOf(me)+1};
 function drawCar(c,col,cop,t){x.save();x.translate(c.x,c.y);x.rotate(c.a);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(-2.1,-1.2,4.5,2.6);x.fillStyle=col;x.beginPath();x.roundRect?x.roundRect(-2.2,-1,4.4,2,.5):x.rect(-2.2,-1,4.4,2);x.fill();x.fillStyle='rgba(15,20,30,.85)';x.fillRect(-.6,-.8,1.5,1.6);x.fillStyle='rgba(255,240,180,.95)';x.fillRect(2,-.8,.3,.5);x.fillRect(2,.3,.3,.5);x.fillStyle='#ff3b30';x.fillRect(-2.2,-.8,.2,.5);x.fillRect(-2.2,.3,.2,.5);
  if(cop){const f=Math.floor(t*8)%2;x.fillStyle=f?'#ff2d2d':'#2d6bff';x.fillRect(-.2,-.9,.7,.9);x.fillStyle=f?'#2d6bff':'#ff2d2d';x.fillRect(-.2,0,.7,.9)}x.restore()}
 function draw(){const W2=cv.width,H2=cv.height,d=cv.width/cv.clientWidth;x.setTransform(1,0,0,1,0,0);x.fillStyle='#16311d';x.fillRect(0,0,W2,H2);
  const sc=(4.4-Math.min(1.8,me.v/45))*d*Math.min(1,cv.clientWidth/420+.55);x.setTransform(sc,0,0,sc,W2/2-me.x*sc,H2/2-me.y*sc);
  // quarteirões
  const bx=Math.floor(me.x/70),by=Math.floor(me.y/70);for(let i=bx-9;i<=bx+9;i++)for(let j=by-9;j<=by+9;j++){const h=((i*73856093)^(j*19349663))>>>0;if(h%5===0)continue;const px=i*70+10,py=j*70+10;const nr=near(px+25,py+25,Math.floor(((h%NS))));let md=1e9;for(let k=0;k<NS;k+=6){const dx=S[k][0]-(px+25),dy=S[k][1]-(py+25);md=Math.min(md,dx*dx+dy*dy)}if(md<(W+40)*(W+40))continue;x.fillStyle=['#243a2a','#2b3a45','#3a3328','#2a2f3f'][h%4];x.fillRect(px,py,50,50);x.fillStyle='rgba(255,210,120,.35)';x.fillRect(px+6,py+6,10,8);x.fillRect(px+30,py+30,10,8)}
  const path=()=>{x.beginPath();x.moveTo(S[0][0],S[0][1]);for(let i=1;i<NS;i++)x.lineTo(S[i][0],S[i][1]);x.closePath()};
  x.lineJoin='round';path();x.strokeStyle='#e8432e';x.lineWidth=W*2+3;x.stroke();path();x.strokeStyle='#fff';x.setLineDash([6,6]);x.lineWidth=W*2+3;x.stroke();x.setLineDash([]);path();x.strokeStyle='#2a2d34';x.lineWidth=W*2-2;x.stroke();path();x.strokeStyle='rgba(255,255,255,.35)';x.setLineDash([8,10]);x.lineWidth=.6;x.stroke();x.setLineDash([]);
  // linha de largada
  {const a=Math.atan2(S[3][1]-S[0][1],S[3][0]-S[0][0]);x.save();x.translate(S[0][0],S[0][1]);x.rotate(a);for(let k=0;k<8;k++){x.fillStyle=k%2?'#fff':'#111';x.fillRect(-1,-W+k*(W*2/8),2,W*2/8)}x.restore()}
  R.filter(z=>z.bot).forEach(b=>drawCar(b,b.col));cops.forEach(c=>drawCar(c,c.col,1,tm));x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=.35;x.beginPath();x.arc(me.x,me.y,3.6,0,7);x.stroke();drawCar(me,me.col);
  x.setTransform(d,0,0,d,0,0);const w=cv.clientWidth;x.textAlign='center';x.fillStyle='#fff';x.font='900 20px system-ui';x.strokeStyle='rgba(0,0,0,.7)';x.lineWidth=4;
  const hud=(t,xx,yy,f)=>{x.font='900 '+f+'px system-ui';x.strokeText(t,xx,yy);x.fillText(t,xx,yy)};
  hud(POSLBL()+'º/'+R.length,w/2,34,26);hud('Volta '+Math.min(laps,me.lap+1)+'/'+laps,w/2,58,15);hud(Math.round(me.v*3.6)+' km/h',w-60,34,18);
  if(cops.length){const dm=Math.min(...cops.map(c=>Math.hypot(c.x-me.x,c.y-me.y)));hud('🚨 '+Math.round(dm)+' m',w-60,58,15);if(busted>0){x.fillStyle='#ff3b30';x.fillRect(w/2-60,66,120*Math.min(1,busted/2.4),6);x.strokeStyle='#fff';x.lineWidth=1;x.strokeRect(w/2-60,66,120,6)}}
  if(me.off)hud('Fora da pista!',w/2,96,14);
  if(cd>0){hud(cd>3?'Prepare...':String(Math.ceil(cd)),w/2,cv.clientHeight*.4,64)}else if(tm<1.2)hud('VAI!',w/2,cv.clientHeight*.4,64);
  if(me.mt>0)hud(me.msg,w/2,cv.clientHeight*.3,26)}
 function loop(now){if(gone)return;const dt=Math.min(.05,(now-last)/1000);last=now;
  if(cd>0){cd-=dt}else{tm+=dt;if(!over||me.fin){stepMe(dt)}R.filter(z=>z.bot).forEach(b=>stepBot(b,dt));if(cops.length&&!over)stepCops(dt);collide();me.mt-=dt;
   // fim por tempo: se todos terminaram ou 25 s depois do jogador
   if(me.fin&&!over)endRace();if(over&&me.fin){me.vx*=.98;me.vy*=.98}}
  draw();raf=requestAnimationFrame(loop)}
 raf=requestAnimationFrame(loop);return {dispose}}
window.RachaCircuit={start,TR,_auto:0};
})();
