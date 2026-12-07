/* Lago noturno com pesca: 50 peixes, 8 varas, peixaria e coleção. */
(()=>{
const TIERS=[{n:'Comum',c:'#b8c4d6',w:60,b:4,sp:.7},{n:'Incomum',c:'#5cd67c',w:25,b:15,sp:1},{n:'Raro',c:'#4fa3ff',w:10,b:45,sp:1.3},{n:'Épico',c:'#b57cff',w:3.5,b:140,sp:1.65},{n:'Lendário',c:'#ffb020',w:1.2,b:450,sp:2},{n:'Mítico',c:'#ff4fa3',w:.3,b:1500,sp:2.4}];
/* nome, nível, peso mín, peso máx (kg), cor, cor 2, padrão (0 liso, 1 listras, 2 pintas, 3 brilho) */
const FISH=[
['Lambari',0,.05,.3,'#c9d3dc','#f2c230',0],['Tilápia',0,.3,2,'#8a9aa8','#c9a26b',1],['Carpa',0,.8,3,'#c99a4c','#8a5a2a',0],['Bagre',0,.5,3,'#6b6258','#a09484',0],['Piaba',0,.03,.15,'#dfe8ee','#e5321f',0],['Traíra',0,.4,2.5,'#5a6b3a','#2c3a1a',2],['Acará',0,.1,.8,'#7fa86a','#3c6e8f',1],
['Cascudo',0,.2,1.5,'#4a4038','#2a221c',2],['Mandi',0,.1,.9,'#c4c0a8','#6b6258',2],['Corvina',0,.4,2.8,'#b8b0a0','#8a8270',0],['Sardinha',0,.05,.25,'#9fb8d0','#4f6f8f',0],['Curimbatá',0,.5,2.5,'#a8a8a0','#707068',1],['Pacu',0,.6,3,'#3d3a38','#e8432e',0],['Jundiá',0,.3,2,'#8a7a5a','#5a4a2a',2],
['Tucunaré',1,1,6,'#d8c43a','#2c3a1a',1],['Pintado',1,3,14,'#a8a8b8','#2a2f57',2],['Dourado',1,2,12,'#f2b51d','#e86a1a',0],['Truta-arco-íris',1,1,5,'#9fb8a0','#ff6fa8',2],['Pirarara',1,4,15,'#3d3a38','#ef7426',0],['Matrinxã',1,1,4,'#c0c8d0','#e5321f',0],
['Piauçu',1,1,5,'#c8b890','#3d3a38',2],['Robalo',1,2,10,'#c9d3dc','#3d3a38',1],['Tambaqui',1,3,15,'#4a4a4a','#e8c87a',0],['Salmão',1,2,9,'#e88a6a','#8a9aa8',0],['Bicuda',1,1,6,'#b0b8a0','#506040',0],['Cachara',1,3,14,'#b8b8a8','#3d3a38',1],
['Pirarucu',2,20,80,'#5a6b4a','#c8321f',0],['Arraia-de-fogo',2,8,30,'#8a5a3a','#ffb020',2],['Peixe-dragão',2,5,20,'#2f7d4a','#ffd23f',1],['Esturjão',2,15,60,'#6f7c8e','#c0c8d0',0],['Enguia elétrica',2,5,20,'#3d4a3a','#7cf0ff',3],
['Peixe-lanterna',2,5,15,'#2a2f57','#fff6b0',3],['Bagre-albino',2,10,40,'#f4efe6','#ff8fab',0],['Peixe-cristal',2,5,18,'#bfe8ff','#ffffff',3],['Koi dourada',2,8,25,'#f2b51d','#ffffff',2],['Piranha-negra',2,5,12,'#2a2a2a','#e5321f',0],
['Espadarte lunar',3,40,140,'#9aa7c8','#f4efd6',3],['Tubarão-de-rio',3,60,200,'#6f7c8e','#3d4a5a',0],['Celacanto',3,40,100,'#3b4bc8','#f4efd6',2],['Peixe-aurora',3,30,90,'#ff6fa8','#7cf0a8',3],['Moreia-estelar',3,30,110,'#2a2f57','#fff6b0',2],
['Bagre-gigante',3,80,250,'#8a8a80','#4a4a40',0],['Peixe-fantasma',3,30,80,'#e8f0ff','#b0c0ff',3],
['Rei do Lago',4,150,400,'#ffd23f','#c8321f',3],['Peixe-cometa',4,100,300,'#7cf0ff','#ffffff',3],['Carpa-dragão',4,200,500,'#e5321f','#ffd23f',1],['Leviatã-mirim',4,250,600,'#16b3a6','#0b1430',2],['Guardião das Águas',4,200,550,'#2f63c9','#bfe8ff',3],
['Serpente Celestial',5,500,1200,'#7b5cc9','#ffd23f',3],['Baleia das Estrelas',5,800,1500,'#1d2a5a','#fff6b0',3]
].map(([n,t,a,b,c1,c2,pt],i)=>({id:i,n,t,a,b,c1,c2,pt}));
const RODS=[{n:'Vara de bambu',max:3,cost:0,zone:.32,pow:0,luck:0},{n:'Vara de madeira',max:8,cost:60,zone:.34,pow:1,luck:.2},{n:'Vara de fibra',max:20,cost:180,zone:.36,pow:2,luck:.4},{n:'Vara de carbono',max:60,cost:450,zone:.38,pow:3,luck:.7},
 {n:'Vara de titânio',max:150,cost:1100,zone:.4,pow:4,luck:1},{n:'Vara lunar',max:350,cost:2600,zone:.42,pow:5,luck:1.4},{n:'Vara abissal',max:700,cost:6000,zone:.44,pow:6,luck:1.8},{n:'Vara das Marés Míticas',max:1600,cost:14000,zone:.48,pow:7,luck:2.4}];
const $=id=>document.getElementById(id);
let api,S,FS,cv,cx,LW=0,LH=0,raf=0,last=0,stars=[],flies=[],rips=[],lure=null,snd=null,st='idle',bob=null,biteAt=0,biteEnd=0,cur=null,reel=null,holding=false,splash=[];
const rod=()=>RODS[FS.rod];
const fishSvg=(f,w=64)=>{const g=f.pt===1?`<path d="M28 14v20M36 13v22M44 15v18" stroke="${f.c2}" stroke-width="3" opacity=".7"/>`:f.pt===2?`<g fill="${f.c2}" opacity=".8"><circle cx="26" cy="20" r="2.2"/><circle cx="34" cy="28" r="2"/><circle cx="42" cy="19" r="2.2"/><circle cx="46" cy="28" r="1.6"/><circle cx="30" cy="30" r="1.6"/></g>`:'';
 const glow=f.pt===3?`<ellipse cx="34" cy="24" rx="30" ry="18" fill="${f.c2}" opacity=".25"/>`:'';
 return `<svg viewBox="0 0 70 48" width="${w}" height="${w*48/70}" aria-hidden="true">${glow}<path d="M12 24L2 12v24z" fill="${f.c2}"/><path d="M30 10q8-8 14 0z" fill="${f.c2}"/><ellipse cx="36" cy="24" rx="26" ry="13" fill="${f.c1}"/>${g}<path d="M30 34q6 8 12 0z" fill="${f.c2}" opacity=".9"/><circle cx="52" cy="21" r="3.2" fill="#fff"/><circle cx="53" cy="21" r="1.7" fill="#111"/><path d="M60 27q-3 2-6 1" stroke="rgba(0,0,0,.4)" stroke-width="1.4" fill="none"/></svg>`};
const price=(f,w)=>Math.max(1,Math.round(TIERS[f.t].b*(.7+.6*(w-f.a)/(f.b-f.a))));
const pick=()=>{const r=rod(),L=r.luck;const ws=TIERS.map((t,i)=>t.w*Math.pow(1+L,i*.9));let pool=FISH.filter(f=>f.a<=r.max);const tot=pool.reduce((a,f)=>a+ws[f.t]/FISH.filter(x=>x.t===f.t).length,0);let x=Math.random()*tot;
 for(const f of pool){x-=ws[f.t]/FISH.filter(q=>q.t===f.t).length;if(x<=0)return f}return pool[0]};
const say=t=>{$('fmsg').textContent=t};
const hud=()=>{$('frod').textContent=rod().n+' · até '+rod().max+' kg';$('fbag').textContent=FS.bag.length+' no cesto';$('fdex').textContent=Object.keys(FS.dex).length+'/50';const b=$('fbtn');b.textContent=st==='idle'?'Lançar':st==='wait'||st==='bite'?'Fisgar':st==='reel'?'Segure para puxar':'Lançar';b.classList.toggle('hot',st==='bite');api.coins()};
/* ---- cena ---- */
const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);LW=r.width;LH=r.height;cv.width=LW*d;cv.height=LH*d;cx.setTransform(d,0,0,d,0,0);let s=11;const rnd=()=>(s=s*16807%2147483647)/2147483647;stars=Array.from({length:90},()=>({x:rnd()*LW,y:rnd()*LH*.4,r:rnd()*1.3+.3,ph:rnd()*6}));if(!flies.length)flies=Array.from({length:26},()=>({x:Math.random()*LW,y:LH*.2+Math.random()*LH*.4,vx:0,vy:0,ph:Math.random()*6}))};
const HZ=()=>LH*.42;
const rodTip=()=>[LW*.5+34,LH*.84-70];
const frame=t=>{const dt=Math.min(.05,(t-last)/1000||0);last=t;const hz=HZ(),mx=LW*.76,my=LH*.14,mr=Math.max(14,Math.min(LW,LH)*.05);
 let g=cx.createLinearGradient(0,0,0,hz);g.addColorStop(0,'#060b1f');g.addColorStop(1,'#1b2a63');cx.fillStyle=g;cx.fillRect(0,0,LW,hz);
 for(const s of stars){cx.globalAlpha=.4+.6*Math.abs(Math.sin(t/1400+s.ph));cx.fillStyle='#eef2ff';cx.fillRect(s.x,s.y,s.r,s.r)}cx.globalAlpha=1;
 cx.fillStyle='rgba(244,239,214,.12)';cx.beginPath();cx.arc(mx,my,mr*2.2,0,7);cx.fill();cx.fillStyle='#f4efd6';cx.beginPath();cx.arc(mx,my,mr,0,7);cx.fill();
 cx.fillStyle='#0a1233';cx.beginPath();cx.moveTo(0,hz);for(let x=0;x<=LW;x+=LW/8)cx.lineTo(x,hz-16-12*Math.sin(x/LW*5+1));cx.lineTo(LW,hz);cx.fill();
 g=cx.createLinearGradient(0,hz,0,LH);g.addColorStop(0,'#13245a');g.addColorStop(1,'#070d26');cx.fillStyle=g;cx.fillRect(0,hz,LW,LH-hz);
 cx.fillStyle='rgba(244,239,214,.5)';for(let i=0;i<12;i++){const y=hz+8+i*9,w=(mr*1.6-i*2)*(.7+.3*Math.sin(t/700+i));if(w>2)cx.fillRect(mx-w/2+Math.sin(t/900+i)*4,y,w,1.6)}
 /* sombras de peixes */
 for(let i=0;i<5;i++){const x=(LW*.1+((t/40+i*170)%(LW*1.2)))-LW*.1,y=hz+LH*.12+i*LH*.07;cx.fillStyle='rgba(0,0,0,.22)';cx.beginPath();cx.ellipse(x,y,14+i*2,4,0,0,7);cx.fill()}
 rips=rips.filter(r=>r.a>.01);for(const r of rips){r.r+=60*dt;r.a*=Math.pow(.4,dt);cx.strokeStyle=`rgba(143,176,255,${r.a})`;cx.lineWidth=1.5;cx.beginPath();cx.ellipse(r.x,r.y,r.r,r.r*.32,0,0,7);cx.stroke()}
 /* píer e pescador */
 const dk=LH*.84;cx.fillStyle='#5a3a22';cx.fillRect(LW*.5-60,dk,120,LH-dk);cx.fillStyle='#6b4628';for(let i=0;i<5;i++)cx.fillRect(LW*.5-60,dk+i*10,120,7);cx.fillStyle='#3d2614';cx.fillRect(LW*.5-62,dk-4,8,LH);cx.fillRect(LW*.5+54,dk-4,8,LH);
 const px=LW*.5,py=dk;cx.fillStyle='#2a2f57';cx.fillRect(px-12,py-22,9,22);cx.fillRect(px+3,py-22,9,22);cx.fillStyle='#e8432e';cx.beginPath();cx.roundRect(px-15,py-52,30,32,7);cx.fill();cx.fillStyle='#f1c7a3';cx.beginPath();cx.arc(px,py-62,11,0,7);cx.fill();cx.fillStyle='#e6c27a';cx.beginPath();cx.ellipse(px,py-68,17,5,0,0,7);cx.fill();cx.fillRect(px-9,py-80,18,12);
 const[tx,ty]=rodTip(),bend=st==='reel'?10+Math.sin(t/80)*4:0;cx.strokeStyle='#c9a26b';cx.lineWidth=3;cx.beginPath();cx.moveTo(px+10,py-40);cx.quadraticCurveTo(px+26,py-60-bend,tx,ty+bend);cx.stroke();
 cx.fillStyle='#f1c7a3';cx.beginPath();cx.arc(px+12,py-40,4,0,7);cx.fill();
 if(bob){const by=bob.y+(st==='bite'?4+Math.sin(t/40)*3:Math.sin(t/400)*2);cx.strokeStyle='rgba(255,255,255,.6)';cx.lineWidth=1;cx.beginPath();cx.moveTo(tx,ty+bend);cx.quadraticCurveTo((tx+bob.x)/2,Math.max(ty,by)+30,bob.x,by);cx.stroke();
  cx.fillStyle='#fff';cx.beginPath();cx.arc(bob.x,by,5,0,7);cx.fill();cx.fillStyle='#e5321f';cx.beginPath();cx.arc(bob.x,by-2,5,Math.PI,0);cx.fill();
  if(st==='bite'){cx.fillStyle='#ffd23f';cx.font='900 26px Nunito,sans-serif';cx.textAlign='center';cx.fillText('!',bob.x,by-14)}}
 if(lure&&t-lure.t>4000)lure=null;
 for(const f of flies){const gx=lure?lure.x:f.x+Math.sin(t/2000+f.ph)*30,gy=lure?lure.y-30:f.y+Math.cos(t/2300+f.ph)*20;f.vx+=(gx-f.x)*.0006+(Math.random()-.5)*.08;f.vy+=(gy-f.y)*.0006+(Math.random()-.5)*.08;f.vx*=.96;f.vy*=.96;f.x+=f.vx;f.y+=f.vy;if(f.y>LH*.75)f.vy-=.2;if(f.y<20)f.vy+=.2;if(f.x<0)f.x=LW;if(f.x>LW)f.x=0;
  const a=.35+.65*Math.abs(Math.sin(t/600+f.ph)),rg=cx.createRadialGradient(f.x,f.y,0,f.x,f.y,10);rg.addColorStop(0,`rgba(255,236,140,${a})`);rg.addColorStop(1,'rgba(255,236,140,0)');cx.fillStyle=rg;cx.beginPath();cx.arc(f.x,f.y,10,0,7);cx.fill()}
 logic(dt,t);raf=requestAnimationFrame(frame)};
/* ---- lógica de pesca ---- */
const cast=(x,y)=>{const hz=HZ();y=Math.max(hz+24,Math.min(LH*.78,y));bob={x,y};rips.push({x,y,r:4,a:.9});st='wait';biteAt=performance.now()+(2200+Math.random()*5000)*(1-Math.min(.5,rod().luck*.12));say('Espere a boia afundar...');note(400);hud()};
const reset=m=>{st='idle';bob=null;reel=null;$('reel').classList.remove('on');if(m)say(m);hud()};
const hook=()=>{cur=pick();const w=+(cur.a+Math.pow(Math.random(),1.6)*(cur.b-cur.a)).toFixed(cur.b<1?2:1);cur={...cur,w};
 if(w>rod().max){reset('Fisgou algo de '+w+' kg... a linha arrebentou! Sua vara aguenta só '+rod().max+' kg. Melhore na peixaria.');navigator.vibrate?.(200);return}
 st='reel';const T=TIERS[cur.t];reel={zy:.3,zv:0,fy:.5,ft:.5,fnext:0,prog:.3,sp:T.sp*(1+Math.min(.6,w/rod().max*.4))};$('reel').classList.add('on');$('rfish').innerHTML=fishSvg({c1:'#cfd8ea',c2:'#8a94a6',pt:0},34);$('rzone').style.height=rod().zone*100+'%';say('Segure o botão para subir a área verde e manter o peixe dentro.');hud()};
const logic=(dt,t)=>{const now=performance.now();
 if(st==='wait'&&now>=biteAt){st='bite';biteEnd=now+1300;rips.push({x:bob.x,y:bob.y,r:3,a:1});navigator.vibrate?.(80);note(700);say('Fisgou! Toque agora!');hud()}
 else if(st==='bite'&&now>biteEnd)reset('O peixe escapou. Lance de novo.');
 else if(st==='reel'){const r=reel,R=rod();r.zv+=(holding?2.6:-2.2)*dt;r.zv=Math.max(-1.4,Math.min(1.4,r.zv));r.zy+=r.zv*dt;if(r.zy<0){r.zy=0;r.zv=Math.abs(r.zv)*.3}if(r.zy>1-R.zone){r.zy=1-R.zone;r.zv=-Math.abs(r.zv)*.3}
  if(now>r.fnext){r.ft=Math.random();r.fnext=now+(400+Math.random()*1100)/r.sp}r.fy+=(r.ft-r.fy)*Math.min(1,dt*r.sp*2.2);
  const inz=r.fy>=r.zy&&r.fy<=r.zy+R.zone;r.prog+=(inz?(.26+R.pow*.03)/(1+cur.t*.12):-(.17+cur.t*.03))*dt;
  $('rzone').style.bottom=r.zy*100+'%';$('rfish').style.bottom=`calc(${r.fy*100}% - 12px)`;$('rprog').style.height=Math.max(0,Math.min(1,r.prog))*100+'%';$('rzone').classList.toggle('in',inz);
  if(bob)bob.x+=Math.sin(t/200)*.6;
  if(r.prog>=1)caught();else if(r.prog<=0)reset('Ele fugiu! Quanto mais raro, mais ele se debate.')}};
const caught=()=>{const f=cur,T=TIERS[f.t],nw=!FS.dex[f.id],v=price(f,f.w);FS.bag.push({id:f.id,w:f.w});const d=FS.dex[f.id]||(FS.dex[f.id]={c:0,best:0});d.c++;d.best=Math.max(d.best,f.w);api.save();reset('Boa pesca!');note(880);
 api.modal(`<div class="catch" style="--tc:${T.c}">${fishSvg(f,150)}<span class="tier">${T.n}</span><h3>${f.n}${nw?' <small class="new">Novo!</small>':''}</h3><p><b>${f.w} kg</b> · vale <b>${v} moedas</b></p></div><div class="row"><button id="mv2">Vender agora</button><button id="mc" class="pri">Guardar no cesto</button></div>`);
 $('mc').onclick=api.close;$('mv2').onclick=()=>{FS.bag.pop();S.coins+=v;api.save();api.close();hud();api.toast('Vendeu por '+v+' moedas')}};
const press=()=>{if(st==='idle'){cast(LW*(.3+Math.random()*.4),HZ()+LH*(.1+Math.random()*.25));return}if(st==='wait'){reset('Cedo demais, o peixe se assustou.');return}if(st==='bite'){hook();return}};
/* ---- peixaria e coleção ---- */
const shop=()=>{const tot=FS.bag.reduce((a,b)=>a+price(FISH[b.id],b.w),0),nx=RODS[FS.rod+1];
 const rows=FS.bag.slice().sort((a,b)=>price(FISH[b.id],b.w)-price(FISH[a.id],a.w)).slice(0,30).map(b=>{const f=FISH[b.id];return `<div class="mrow"><span>${f.n} · ${b.w} kg</span><b>${price(f,b.w)}</b></div>`}).join('');
 api.modal(`<h3>Peixaria</h3><p class="meta">Você tem ${S.coins} moedas.</p>${FS.bag.length?rows+(FS.bag.length>30?`<p class="meta">e mais ${FS.bag.length-30}...</p>`:''):'<p>Cesto vazio. Vá pescar!</p>'}
 <button class="pri wide" id="sv" ${tot?'':'disabled'}>Vender ${FS.bag.length} peixes por ${tot} moedas</button>
 <h4>Varas</h4><div class="mrow"><span>Atual: <b>${rod().n}</b> (até ${rod().max} kg)</span></div>
 ${nx?`<div class="mrow"><span>${nx.n}: aguenta ${nx.max} kg, área maior e mais sorte com raros</span><button class="chip" id="br2">${nx.cost} moedas</button></div>`:'<p>Você tem a melhor vara do lago.</p>'}
 <div class="row"><button id="dx">Coleção (${Object.keys(FS.dex).length}/50)</button><button id="mx" class="pri">Fechar</button></div>`);
 $('mx').onclick=api.close;$('dx').onclick=dex;
 if($('sv'))$('sv').onclick=()=>{S.coins+=tot;FS.bag=[];api.save();hud();api.toast('Vendeu tudo por '+tot+' moedas');shop()};
 if($('br2'))$('br2').onclick=()=>{if(S.coins<nx.cost)return api.toast('Faltam '+(nx.cost-S.coins)+' moedas');S.coins-=nx.cost;FS.rod++;api.save();hud();api.toast('Nova vara: '+nx.n+'!');shop()}};
const dex=()=>{api.modal(`<h3>Coleção de peixes</h3><p class="meta">${Object.keys(FS.dex).length} de 50 descobertos</p><div class="dex">${FISH.map(f=>{const d=FS.dex[f.id],T=TIERS[f.t];return `<div class="dx${d?'':' unk'}" style="--tc:${T.c}">${d?fishSvg(f,54):fishSvg({c1:'#3d3a38',c2:'#2a2a2a',pt:0},54)}<b>${d?f.n:'???'}</b><span>${T.n}${d?' · '+d.best+' kg':' · '+f.a+'-'+f.b+' kg'}</span></div>`}).join('')}</div><div class="row"><button id="bk">Voltar</button></div>`);$('bk').onclick=shop};
/* ---- som ---- */
const PENTA=[261.6,293.7,329.6,392,440,523.3,587.3,659.3];
const note=f=>{if(!snd)return;const a=snd.ctx,o=a.createOscillator(),gn=a.createGain();o.type='sine';o.frequency.value=f;gn.gain.setValueAtTime(0,a.currentTime);gn.gain.linearRampToValueAtTime(.1,a.currentTime+.03);gn.gain.exponentialRampToValueAtTime(.001,a.currentTime+2);o.connect(gn).connect(snd.out);o.start();o.stop(a.currentTime+2.1)};
const soundOn=()=>{try{const a=new (window.AudioContext||window.webkitAudioContext)(),out=a.createGain();out.gain.value=.8;out.connect(a.destination);const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=700;lp.connect(out);
 [130.8,196,329.6].forEach(f=>{const o=a.createOscillator(),gn=a.createGain();o.frequency.value=f;gn.gain.value=.03;o.connect(gn).connect(lp);o.start()});
 const buf=a.createBuffer(1,a.sampleRate*2,a.sampleRate),d=buf.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.5}const n=a.createBufferSource();n.buffer=buf;n.loop=true;const ng=a.createGain();ng.gain.value=.22;n.connect(ng).connect(out);n.start();snd={ctx:a,out}}catch(e){snd=null}};
const soundOff=()=>{if(snd){try{snd.ctx.close()}catch(e){}snd=null}$('lsnd').classList.remove('on')};
/* ---- ligação ---- */
let bound=false,ro;
const bind=()=>{cv=$('cv');cx=cv.getContext('2d');ro=new ResizeObserver(()=>{if(raf)size()});ro.observe(cv);
 cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;lure={x,y,t:performance.now()};if(st==='reel'){holding=true;return}if(y>HZ()&&st==='idle')return cast(x,y);if(y>HZ())rips.push({x,y,r:4,a:.7});press()});
 cv.addEventListener('pointerup',()=>holding=false);cv.addEventListener('pointercancel',()=>holding=false);
 const b=$('fbtn');b.addEventListener('pointerdown',e=>{e.preventDefault();if(st==='reel')holding=true;else press()});b.addEventListener('pointerup',()=>holding=false);b.addEventListener('pointerleave',()=>holding=false);
 window.addEventListener('keydown',e=>{if(!raf||e.key!==' ')return;e.preventDefault();if(st==='reel')holding=true;else if(!e.repeat)press()});window.addEventListener('keyup',e=>{if(e.key===' ')holding=false});
 $('fshop').onclick=shop;
 $('lsnd').onclick=()=>{if(snd)soundOff();else{soundOn();$('lsnd').classList.toggle('on',!!snd)}};
 $('lbr').onclick=()=>{const on=$('br').classList.toggle('on');$('lbr').classList.toggle('on',on)};
 setInterval(()=>{if($('br').classList.contains('on')){const s=(performance.now()%10000)/10000;$('br').textContent=s<.4?'Inspira':s<.5?'Segura':'Solta'}},250)};
window.FishGame={FISH,
 init(s){if(!s.fish)s.fish={rod:0,bag:[],dex:{}}},
 open(a){api=a;S=a.S;FS=S.fish;if(!bound){bind();bound=true}size();reset('Toque em Lançar ou toque na água para jogar a linha.');cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(frame)},
 close(){cancelAnimationFrame(raf);raf=0;holding=false;if(st!=='idle')reset();soundOff()}};
})();
