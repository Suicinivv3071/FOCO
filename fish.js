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
let api,S,FS,cv,cx,LW=0,LH=0,raf=0,last=0,stars=[],flies=[],rips=[],lure=null,snd=null,st='idle',bob=null,biteAt=0,biteEnd=0,cur=null,reel=null,holding=false,drops=[],castA=null,leap=null,jumps=[],shadow=null,waitStart=0;
const rod=()=>RODS[FS.rod];
const SHAPE=n=>/Enguia|Moreia|Serpente/.test(n)?'long':/Arraia/.test(n)?'flat':/Tubarão/.test(n)?'shark':/Espadarte|Bicuda/.test(n)?'sword':/Baleia/.test(n)?'whale':/Pacu|Tambaqui|Acará|Piranha|Piauçu|Rei do Lago/.test(n)?'round':/Bagre|Mandi|Jundiá|Pintado|Cachara|Pirarara|Cascudo/.test(n)?'cat':/dragão|Dragão|Leviatã/.test(n)?'dragon':'fish';
FISH.forEach(f=>f.sh=SHAPE(f.n));
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>'#'+hx(a).map((v,i)=>Math.round(v+(hx(b)[i]-v)*t).toString(16).padStart(2,'0')).join('');
let gid=0;
const BODY={fish:'M12 30Q30 9 62 12Q86 16 94 30Q86 44 62 48Q30 51 12 30Z',round:'M16 30Q28 3 62 6Q90 13 93 30Q90 47 62 54Q28 57 16 30Z',long:'M6 31Q18 20 34 28T64 29Q80 24 95 30Q81 37 64 35T34 35Q18 43 6 32Z',flat:'M50 8Q88 24 97 31Q72 40 50 52Q28 40 3 31Q12 24 50 8Z',
 shark:'M8 32Q30 15 70 16Q92 20 98 30Q90 39 70 42Q30 46 8 32Z',sword:'M12 30Q30 11 60 13Q80 16 88 28L100 27.5L100 29.5L88 32Q80 44 60 47Q30 49 12 30Z',whale:'M10 34Q14 10 52 10Q88 12 96 34Q90 52 52 54Q20 54 10 34Z',cat:'M12 31Q30 13 62 14Q90 18 95 31Q88 43 62 46Q30 49 12 31Z',dragon:'M12 30Q30 9 62 12Q86 16 94 30Q86 44 62 48Q30 51 12 30Z'};
const fishSvg=(f,w=64,o={})=>{const id='f'+(gid++),sh=f.sh||'fish',c1=f.c1,c2=f.c2,dk=mix(c1,'#000000',.38),lt=mix(c1,'#ffffff',.6),body=BODY[sh],sil=o.sil;
 const fill=sil?'#0b1430':`url(#${id}g)`,fin=sil?'#0b1430':c2,eyeX=sh==='flat'?0:sh==='long'?88:sh==='whale'?80:sh==='shark'?84:84,eyeY=sh==='whale'?34:sh==='long'?29:27;
 let tail=sh==='flat'?'<path d="M50 50Q54 58 47 60" stroke="FIN" stroke-width="3" fill="none"/>':sh==='long'?'<path d="M7 31L1 26L2 36Z" fill="FIN"/>':sh==='shark'?'<path d="M12 32L0 9L6 31L0 54Z" fill="FIN"/>':sh==='whale'?'<path d="M12 32L0 18Q6 30 2 33L0 46Z" fill="FIN"/>':'<path d="M14 30L1 13Q8 30 1 47Z" fill="FIN"/>';
 let fins=sh==='flat'?'':sh==='long'?'<path d="M22 27Q46 16 80 25" stroke="FIN" stroke-width="3" fill="none" opacity=".9"/>':sh==='shark'?'<path d="M44 17L55 0L63 17Z" fill="FIN"/><path d="M58 40L50 54L66 42Z" fill="FIN"/>':sh==='whale'?'<path d="M50 48Q44 60 60 52Z" fill="FIN"/>':
  sh==='round'?'<path d="M34 9Q50-4 70 9Z" fill="FIN"/><path d="M38 51Q50 64 66 51Z" fill="FIN"/>':sh==='dragon'?'<path d="M30 15L36 3L42 13L48 1L54 12L60 2L66 13Z" fill="FIN"/><path d="M40 47Q50 60 60 47Z" fill="FIN"/>':'<path d="M36 13Q50 0 66 13Z" fill="FIN"/><path d="M42 46Q52 57 62 46Z" fill="FIN"/>';
 tail=tail.replace(/FIN/g,fin);fins=fins.replace(/FIN/g,fin);
 let pat='';if(!sil){if(f.pt===1)pat=[34,46,58,70].map(x=>`<path d="M${x} 10Q${x-5} 30 ${x} 50" stroke="${c2}" stroke-width="4.5" fill="none" opacity=".55"/>`).join('');
  if(f.pt===2)pat=[[32,22],[44,30],[56,20],[66,32],[38,38],[74,22],[50,40]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="${c2}" opacity=".8"/>`).join('');
  pat+=`<g stroke="${dk}" stroke-width=".8" fill="none" opacity=".35">${[0,1,2,3].map(r=>[0,1,2,3,4].map(k=>`<path d="M${30+k*10+(r%2)*5} ${17+r*7}q4 3 0 6"/>`).join('')).join('')}</g>`}
 const glow=!sil&&f.t>=3?`<ellipse cx="52" cy="30" rx="54" ry="34" fill="${c2}" opacity="${f.t>=5?.5:.35}" filter="url(#${id}b)"/>`:'';
 const spk=!sil&&f.t>=4?[[18,8],[86,6],[92,52],[24,54]].map(([x,y])=>`<path d="M${x} ${y-4}l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2z" fill="#fff8c0"/>`).join(''):'';
 const eye=sh==='flat'?`<circle cx="42" cy="24" r="2.6" fill="#fff"/><circle cx="58" cy="24" r="2.6" fill="#fff"/><circle cx="42" cy="24" r="1.3" fill="#111"/><circle cx="58" cy="24" r="1.3" fill="#111"/>`:sil?'':`<circle cx="${eyeX}" cy="${eyeY}" r="${sh==='long'?2.4:3.6}" fill="#fff"/><circle cx="${eyeX+.8}" cy="${eyeY}" r="${sh==='long'?1.3:2}" fill="#111"/><circle cx="${eyeX+1.6}" cy="${eyeY-1}" r=".7" fill="#fff"/>`;
 const extra=sil?'':(sh==='cat'?`<path d="M93 33q8 3 7 12M91 34q3 8-2 14M93 31q6-2 7-8" stroke="${dk}" stroke-width="1.4" fill="none"/>`:sh==='dragon'?`<path d="M93 31q10-6 6-16M92 33q10 4 6 16" stroke="${c2}" stroke-width="1.6" fill="none"/>`:sh==='shark'?`<path d="M72 24v12M75 24v12M78 25v10" stroke="${dk}" stroke-width="1" opacity=".6"/>`:sh==='whale'?`<path d="M50 44h34M52 48h28M54 52h20" stroke="${lt}" stroke-width="1" opacity=".7"/>`:sh!=='flat'&&sh!=='long'?`<path d="M${eyeX-10} ${eyeY-8}q-5 9 0 18" stroke="${dk}" stroke-width="1.3" fill="none" opacity=".7"/>`:'');
 const pec=sil||sh==='flat'||sh==='long'?'':`<path d="M62 32q-10 6-6 12q8-4 6-12z" fill="${c2}" opacity=".85"/>`;
 const mouth=sil||sh==='flat'?'':`<path d="M${sh==='sword'?88:94} ${eyeY+5}q-3 2-6 1" stroke="${dk}" stroke-width="1.3" fill="none"/>`;
 return `<svg viewBox="-6 -6 112 72" width="${w}" height="${(w*72/112).toFixed(0)}" aria-hidden="true" class="${o.cls||''}"><defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${dk}"/><stop offset=".45" stop-color="${c1}"/><stop offset="1" stop-color="${lt}"/></linearGradient><clipPath id="${id}c"><path d="${body}"/></clipPath><filter id="${id}b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter></defs>${glow}${tail}${fins}<path d="${body}" fill="${fill}"/><g clip-path="url(#${id}c)">${pat}${sil?'':`<path d="M10 22Q50 14 96 26" stroke="#fff" stroke-width="2" opacity=".25" fill="none"/>`}</g>${pec}${extra}${eye}${mouth}${spk}</svg>`};
const imgs={};const fishImg=f=>{if(!imgs[f.id]){const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(fishSvg(f,224).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));imgs[f.id]=im}return imgs[f.id]};
const price=(f,w)=>Math.max(1,Math.round(TIERS[f.t].b*(.7+.6*(w-f.a)/(f.b-f.a))));
const pick=()=>{const r=rod(),L=r.luck;const ws=TIERS.map((t,i)=>t.w*Math.pow(1+L,i*.9));let pool=FISH.filter(f=>f.a<=r.max);const tot=pool.reduce((a,f)=>a+ws[f.t]/FISH.filter(x=>x.t===f.t).length,0);let x=Math.random()*tot;
 for(const f of pool){x-=ws[f.t]/FISH.filter(q=>q.t===f.t).length;if(x<=0)return f}return pool[0]};
const say=t=>{$('fmsg').textContent=t};
const hud=()=>{if(!$('frod'))return;$('frod').textContent=rod().n+' · até '+rod().max+' kg';$('fbag').textContent=FS.bag.length+' no cesto';$('fdex').textContent=Object.keys(FS.dex).length+'/50';const b=$('fbtn');b.textContent=st==='idle'?'Lançar':st==='wait'||st==='bite'?'Fisgar':st==='reel'?'Segure para puxar':st==='cast'?'...':'Lançar';b.classList.toggle('hot',st==='bite');api.coins()};
/* ---- cena ---- */
const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);LW=r.width;LH=r.height;cv.width=LW*d;cv.height=LH*d;cx.setTransform(d,0,0,d,0,0);let s=11;const rnd=()=>(s=s*16807%2147483647)/2147483647;stars=Array.from({length:90},()=>({x:rnd()*LW,y:rnd()*LH*.4,r:rnd()*1.3+.3,ph:rnd()*6}));if(!flies.length)flies=Array.from({length:26},()=>({x:Math.random()*LW,y:LH*.2+Math.random()*LH*.4,vx:0,vy:0,ph:Math.random()*6}))};
const HZ=()=>LH*.42;
const rodTip=()=>[LW*.5+34,LH*.84-70];
const splash=(x,y,n=10,col='rgba(191,232,255,')=>{for(let i=0;i<n;i++){const a=-Math.PI*(.15+Math.random()*.7);drops.push({x,y,vx:Math.cos(a)*(40+Math.random()*90),vy:Math.sin(a)*(80+Math.random()*120),l:.6+Math.random()*.4,c:col})}rips.push({x,y,r:4,a:.9})};
const frame=t=>{const dt=Math.min(.05,(t-last)/1000||0);last=t;const hz=HZ(),mx=LW*.76,my=LH*.14,mr=Math.max(14,Math.min(LW,LH)*.05);
 let g=cx.createLinearGradient(0,0,0,hz);g.addColorStop(0,'#050a1c');g.addColorStop(.7,'#16245a');g.addColorStop(1,'#2a3a7a');cx.fillStyle=g;cx.fillRect(0,0,LW,hz);
 for(const s of stars){cx.globalAlpha=.35+.65*Math.abs(Math.sin(t/1400+s.ph));cx.fillStyle='#eef2ff';cx.fillRect(s.x,s.y,s.r,s.r)}cx.globalAlpha=1;
 const mg=cx.createRadialGradient(mx,my,mr*.8,mx,my,mr*3.2);mg.addColorStop(0,'rgba(244,239,214,.35)');mg.addColorStop(1,'rgba(244,239,214,0)');cx.fillStyle=mg;cx.beginPath();cx.arc(mx,my,mr*3.2,0,7);cx.fill();cx.fillStyle='#f4efd6';cx.beginPath();cx.arc(mx,my,mr,0,7);cx.fill();cx.fillStyle='rgba(200,195,170,.5)';cx.beginPath();cx.arc(mx-mr*.3,my-mr*.2,mr*.18,0,7);cx.arc(mx+mr*.25,my+mr*.3,mr*.12,0,7);cx.fill();
 cx.fillStyle='#0d1640';cx.beginPath();cx.moveTo(0,hz);for(let x=0;x<=LW;x+=LW/10)cx.lineTo(x,hz-22-16*Math.sin(x/LW*6+1)-6*Math.sin(x/LW*17));cx.lineTo(LW,hz);cx.fill();
 cx.fillStyle='#081030';for(let i=0;i<9;i++){const x=i*LW/8,h=14+((i*37)%18);cx.beginPath();cx.moveTo(x-10,hz);cx.lineTo(x,hz-h-10);cx.lineTo(x+10,hz);cx.fill()}
 g=cx.createLinearGradient(0,hz,0,LH);g.addColorStop(0,'#1a2f6e');g.addColorStop(1,'#050a1e');cx.fillStyle=g;cx.fillRect(0,hz,LW,LH-hz);
 for(let i=0;i<14;i++){const y=hz+8+i*9,w=(mr*1.8-i*2)*(.7+.3*Math.sin(t/700+i));if(w>2){cx.fillStyle=`rgba(244,239,214,${.55-i*.03})`;cx.fillRect(mx-w/2+Math.sin(t/900+i)*4,y,w,1.6)}}
 cx.strokeStyle='rgba(143,176,255,.12)';cx.lineWidth=1;for(let i=0;i<10;i++){const y=hz+20+i*(LH-hz)/10;cx.beginPath();for(let x=0;x<=LW;x+=20)cx.lineTo(x,y+Math.sin(x/40+t/900+i)*2);cx.stroke()}
 /* saltos de peixes no fundo */
 if(Math.random()<dt*.18)jumps.push({x:LW*(.1+Math.random()*.8),y:hz+20+Math.random()*(LH*.3),t:0});
 jumps=jumps.filter(j=>j.t<1);for(const j of jumps){j.t+=dt*1.1;const k=j.t,yy=j.y-Math.sin(k*Math.PI)*28;cx.save();cx.translate(j.x+k*30,yy);cx.rotate((k-.5)*1.6);cx.fillStyle='rgba(10,20,50,.85)';cx.beginPath();cx.ellipse(0,0,10,4,0,0,7);cx.fill();cx.beginPath();cx.moveTo(-9,0);cx.lineTo(-15,-5);cx.lineTo(-15,5);cx.fill();cx.restore();if(k<dt*1.2||Math.abs(k-1)<dt*1.2)splash(j.x+k*30,j.y,4)}
 /* sombra do peixe chegando */
 if(st==='wait'&&bob){const now=performance.now(),p=Math.min(1,(now-waitStart)/Math.max(1,biteAt-waitStart)),ang=t/700,rad=70*(1-p)+10;const sx=bob.x+Math.cos(ang)*rad,sy=bob.y+Math.sin(ang)*rad*.35;cx.fillStyle=`rgba(0,0,0,${.15+p*.25})`;cx.beginPath();cx.ellipse(sx,sy,16,5,ang+Math.PI/2,0,7);cx.fill()}
 rips=rips.filter(r=>r.a>.01);for(const r of rips){r.r+=60*dt;r.a*=Math.pow(.35,dt);cx.strokeStyle=`rgba(143,176,255,${r.a})`;cx.lineWidth=1.5;cx.beginPath();cx.ellipse(r.x,r.y,r.r,r.r*.32,0,0,7);cx.stroke()}
 /* píer e pescador */
 const dk=LH*.84;cx.fillStyle='#4a2f1a';cx.fillRect(LW*.5-64,dk,128,LH-dk);cx.fillStyle='#6b4628';for(let i=0;i<5;i++)cx.fillRect(LW*.5-64,dk+i*10,128,7);cx.fillStyle='#3d2614';cx.fillRect(LW*.5-66,dk-4,8,LH);cx.fillRect(LW*.5+58,dk-4,8,LH);
 const lan=cx.createRadialGradient(LW*.5-52,dk-26,2,LW*.5-52,dk-26,60);lan.addColorStop(0,'rgba(255,200,90,.45)');lan.addColorStop(1,'rgba(255,200,90,0)');cx.fillStyle=lan;cx.beginPath();cx.arc(LW*.5-52,dk-26,60,0,7);cx.fill();cx.fillStyle='#3d2614';cx.fillRect(LW*.5-54,dk-22,4,22);cx.fillStyle='#ffcf6a';cx.fillRect(LW*.5-58,dk-34,12,12);
 const px=LW*.5,py=dk,pull=st==='reel'?Math.sin(t/90)*2:0;cx.fillStyle='#2a2f57';cx.fillRect(px-12,py-22,9,22);cx.fillRect(px+3,py-22,9,22);cx.fillStyle='#e8432e';cx.beginPath();cx.roundRect(px-15+pull,py-52,30,32,7);cx.fill();cx.fillStyle='#f1c7a3';cx.beginPath();cx.arc(px+pull,py-62,11,0,7);cx.fill();cx.fillStyle='#e6c27a';cx.beginPath();cx.ellipse(px+pull,py-68,17,5,0,0,7);cx.fill();cx.fillRect(px-9+pull,py-80,18,12);cx.fillStyle='#c8642f';cx.fillRect(px-9+pull,py-71,18,3);
 const[tx,ty]=rodTip(),bend=st==='reel'?14+Math.sin(t/80)*5:st==='bite'?8:0;cx.strokeStyle='#c9a26b';cx.lineWidth=3;cx.beginPath();cx.moveTo(px+10,py-40);cx.quadraticCurveTo(px+26,py-60-bend,tx,ty+bend);cx.stroke();cx.fillStyle='#f1c7a3';cx.beginPath();cx.arc(px+12+pull,py-40,4,0,7);cx.fill();
 /* boia em voo e na água */
 if(castA){const k=Math.min(1,(performance.now()-castA.t0)/castA.d),x=castA.x0+(castA.x1-castA.x0)*k,y=castA.y0+(castA.y1-castA.y0)*k-Math.sin(k*Math.PI)*90;cx.strokeStyle='rgba(255,255,255,.55)';cx.lineWidth=1;cx.beginPath();cx.moveTo(tx,ty);cx.lineTo(x,y);cx.stroke();cx.fillStyle='#fff';cx.beginPath();cx.arc(x,y,5,0,7);cx.fill();if(k>=1){const c=castA;castA=null;land(c.x1,c.y1)}}
 if(bob){const by=bob.y+(st==='bite'?5+Math.sin(t/40)*4:st==='reel'?Math.sin(t/60)*4:Math.sin(t/400)*2);cx.strokeStyle='rgba(255,255,255,.6)';cx.lineWidth=st==='reel'?1.6:1;cx.beginPath();cx.moveTo(tx,ty+bend);if(st==='reel')cx.lineTo(bob.x,by);else cx.quadraticCurveTo((tx+bob.x)/2,Math.max(ty,by)+30,bob.x,by);cx.stroke();
  cx.fillStyle='#fff';cx.beginPath();cx.arc(bob.x,by,5,0,7);cx.fill();cx.fillStyle='#e5321f';cx.beginPath();cx.arc(bob.x,by-2,5,Math.PI,0);cx.fill();
  if(st==='bite'){cx.fillStyle='#ffd23f';cx.font='900 30px Nunito,sans-serif';cx.textAlign='center';cx.fillText('!',bob.x,by-16-Math.abs(Math.sin(t/80))*6);if(Math.random()<dt*8)splash(bob.x,by,3)}
  if(st==='reel'&&Math.random()<dt*10)splash(bob.x+(Math.random()-.5)*16,by,2)}
 /* salto do peixe fisgado */
 if(leap){const k=Math.min(1,(performance.now()-leap.t0)/900),x=leap.x0+(LW*.5-leap.x0)*k,y=leap.y0+(LH*.36-leap.y0)*k-Math.sin(k*Math.PI)*LH*.18,s=40+k*120,im=leap.im;
  if(leap.f.t>=2){const gl=cx.createRadialGradient(x,y,4,x,y,s);gl.addColorStop(0,TIERS[leap.f.t].c+'aa');gl.addColorStop(1,TIERS[leap.f.t].c+'00');cx.fillStyle=gl;cx.beginPath();cx.arc(x,y,s,0,7);cx.fill()}
  cx.save();cx.translate(x,y);cx.rotate((1-k)*-.9+Math.sin(t/60)*.15*(1-k));if(im.complete&&im.naturalWidth)cx.drawImage(im,-s/2,-s*.32,s,s*.64);cx.restore();if(Math.random()<dt*14)drops.push({x,y:y+s*.2,vx:(Math.random()-.5)*60,vy:20,l:.5,c:'rgba(191,232,255,'});
  if(k>=1&&!leap.done){leap.done=true;reveal()}}
 drops=drops.filter(d=>d.l>0);for(const d of drops){d.l-=dt;d.vy+=260*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;cx.fillStyle=d.c+Math.max(0,d.l).toFixed(2)+')';cx.beginPath();cx.arc(d.x,d.y,2,0,7);cx.fill()}
 if(lure&&t-lure.t>4000)lure=null;
 for(const f of flies){const gx=lure?lure.x:f.x+Math.sin(t/2000+f.ph)*30,gy=lure?lure.y-30:f.y+Math.cos(t/2300+f.ph)*20;f.vx+=(gx-f.x)*.0006+(Math.random()-.5)*.08;f.vy+=(gy-f.y)*.0006+(Math.random()-.5)*.08;f.vx*=.96;f.vy*=.96;f.x+=f.vx;f.y+=f.vy;if(f.y>LH*.75)f.vy-=.2;if(f.y<20)f.vy+=.2;if(f.x<0)f.x=LW;if(f.x>LW)f.x=0;
  const a=.35+.65*Math.abs(Math.sin(t/600+f.ph)),rg=cx.createRadialGradient(f.x,f.y,0,f.x,f.y,10);rg.addColorStop(0,`rgba(255,236,140,${a})`);rg.addColorStop(1,'rgba(255,236,140,0)');cx.fillStyle=rg;cx.beginPath();cx.arc(f.x,f.y,10,0,7);cx.fill()}
 logic(dt,t);raf=requestAnimationFrame(frame)};
/* ---- lógica de pesca ---- */
const cast=(x,y)=>{const hz=HZ();y=Math.max(hz+24,Math.min(LH*.78,y));const[tx,ty]=rodTip();castA={x0:tx,y0:ty,x1:x,y1:y,t0:performance.now(),d:600};st='cast';say('Lançando...');note(330);hud()};
const land=(x,y)=>{bob={x,y};splash(x,y,12);st='wait';waitStart=performance.now();biteAt=waitStart+(2200+Math.random()*5000)*(1-Math.min(.5,rod().luck*.12));say('Espere a boia afundar... a sombra está chegando.');hud()};
const reset=m=>{st='idle';bob=null;reel=null;castA=null;$('reel').classList.remove('on');if(m)say(m);hud()};
const hook=()=>{cur=pick();const w=+(cur.a+Math.pow(Math.random(),1.6)*(cur.b-cur.a)).toFixed(cur.b<1?2:1);cur={...cur,w};
 if(w>rod().max){splash(bob.x,bob.y,18);reset('Fisgou algo de '+w+' kg... a linha arrebentou! Sua vara aguenta só '+rod().max+' kg. Melhore na peixaria.');navigator.vibrate?.(200);return}
 st='reel';const T=TIERS[cur.t];reel={zy:.3,zv:0,fy:.5,ft:.5,fnext:0,prog:.3,sp:T.sp*(1+Math.min(.6,w/rod().max*.4))};$('reel').classList.add('on');$('rfish').innerHTML=fishSvg(cur,40,{sil:true});$('rzone').style.height=rod().zone*100+'%';say('Segure para subir a área verde e manter o peixe dentro.');hud()};
const logic=(dt,t)=>{const now=performance.now();
 if(st==='wait'&&now>=biteAt){st='bite';biteEnd=now+1300;splash(bob.x,bob.y,10);navigator.vibrate?.(80);note(700);say('Fisgou! Toque agora!');hud()}
 else if(st==='bite'&&now>biteEnd)reset('O peixe escapou. Lance de novo.');
 else if(st==='reel'){const r=reel,R=rod();r.zv+=(holding?2.6:-2.2)*dt;r.zv=Math.max(-1.4,Math.min(1.4,r.zv));r.zy+=r.zv*dt;if(r.zy<0){r.zy=0;r.zv=Math.abs(r.zv)*.3}if(r.zy>1-R.zone){r.zy=1-R.zone;r.zv=-Math.abs(r.zv)*.3}
  if(now>r.fnext){r.ft=Math.random();r.fnext=now+(400+Math.random()*1100)/r.sp}r.fy+=(r.ft-r.fy)*Math.min(1,dt*r.sp*2.2);
  const inz=r.fy>=r.zy&&r.fy<=r.zy+R.zone;r.prog+=(inz?(.26+R.pow*.03)/(1+cur.t*.12):-(.17+cur.t*.03))*dt;
  $('rzone').style.bottom=r.zy*100+'%';$('rfish').style.bottom=`calc(${r.fy*100}% - 14px)`;$('rprog').style.height=Math.max(0,Math.min(1,r.prog))*100+'%';$('rzone').classList.toggle('in',inz);
  if(bob)bob.x+=Math.sin(t/200)*.6;
  if(r.prog>=1)caught();else if(r.prog<=0)reset('Ele fugiu! Quanto mais raro, mais ele se debate.')}};
const caught=()=>{holding=false;$('reel').classList.remove('on');st='leap';splash(bob.x,bob.y,22);leap={f:cur,im:fishImg(cur),x0:bob.x,y0:bob.y,t0:performance.now()};bob=null;note(660);setTimeout(()=>note(880),180);navigator.vibrate?.([60,40,120]);say('')};
const reveal=()=>{const f=cur,T=TIERS[f.t],nw=!FS.dex[f.id],v=price(f,f.w);FS.bag.push({id:f.id,w:f.w});const d=FS.dex[f.id]||(FS.dex[f.id]={c:0,best:0});const rec=f.w>d.best&&d.c>0;d.c++;d.best=Math.max(d.best,f.w);api.save();st='show';leap=null;
 const box=$('fcatch');box.style.setProperty('--tc',T.c);box.className='fcatch on t'+f.t;
 box.innerHTML=`<div class="fcr"><div class="rays"></div><div class="fbig">${fishSvg(f,230,{cls:'swim'})}</div><span class="tier">${T.n}</span><h3>${f.n}</h3>${nw?'<span class="stamp">Novo na coleção!</span>':rec?'<span class="stamp">Recorde!</span>':''}<p><b>${f.w} kg</b> · vale <b>${v} moedas</b></p><div class="hold"><i></i></div><div class="cb"><button id="cv1" disabled>Vender agora</button><button id="cv2" class="pri" disabled>Guardar no cesto</button></div></div>`;
 setTimeout(()=>{if(!$('cv1'))return;$('cv1').disabled=false;$('cv2').disabled=false;box.classList.add('ready')},2000);
 const done=m=>{box.className='fcatch';box.innerHTML='';reset(m);hud()};
 $('cv2').onclick=()=>done('Guardado no cesto. Venda na peixaria.');$('cv1').onclick=()=>{FS.bag.pop();S.coins+=v;api.save();done('Vendido por '+v+' moedas!')}};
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
const dex=()=>{api.modal(`<h3>Coleção de peixes</h3><p class="meta">${Object.keys(FS.dex).length} de 50 descobertos</p><div class="dex">${FISH.map(f=>{const d=FS.dex[f.id],T=TIERS[f.t];return `<div class="dx${d?'':' unk'}" style="--tc:${T.c}">${d?fishSvg(f,54):fishSvg(f,54,{sil:true})}<b>${d?f.n:'???'}</b><span>${T.n}${d?' · '+d.best+' kg':' · '+f.a+'-'+f.b+' kg'}</span></div>`}).join('')}</div><div class="row"><button id="bk">Voltar</button></div>`);$('bk').onclick=shop};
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
 cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;lure={x,y,t:performance.now()};if(st==='leap'||st==='show'||st==='cast')return;if(st==='reel'){holding=true;return}if(y>HZ()&&st==='idle')return cast(x,y);if(y>HZ())rips.push({x,y,r:4,a:.7});press()});
 cv.addEventListener('pointerup',()=>holding=false);cv.addEventListener('pointercancel',()=>holding=false);
 const b=$('fbtn');b.addEventListener('pointerdown',e=>{e.preventDefault();if(st==='leap'||st==='show'||st==='cast')return;if(st==='reel')holding=true;else press()});b.addEventListener('pointerup',()=>holding=false);b.addEventListener('pointerleave',()=>holding=false);
 window.addEventListener('keydown',e=>{if(!raf||e.key!==' ')return;e.preventDefault();if(st==='leap'||st==='show'||st==='cast')return;if(st==='reel')holding=true;else if(!e.repeat)press()});window.addEventListener('keyup',e=>{if(e.key===' ')holding=false});
 $('fshop').onclick=shop;
 $('lsnd').onclick=()=>{if(snd)soundOff();else{soundOn();$('lsnd').classList.toggle('on',!!snd)}};
 $('lbr').onclick=()=>{const on=$('br').classList.toggle('on');$('lbr').classList.toggle('on',on)};
 setInterval(()=>{if($('br').classList.contains('on')){const s=(performance.now()%10000)/10000;$('br').textContent=s<.4?'Inspira':s<.5?'Segura':'Solta'}},250)};
window.FishGame={FISH,
 init(s){if(!s.fish)s.fish={rod:0,bag:[],dex:{}}},
 open(a){api=a;S=a.S;FS=S.fish;if(!bound){bind();bound=true}size();reset('Toque em Lançar ou toque na água para jogar a linha.');cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(frame)},
 close(){cancelAnimationFrame(raf);raf=0;holding=false;if(st==='show'||st==='leap'){if(st==='leap')reveal();$('fcatch').className='fcatch';$('fcatch').innerHTML=''}if(st!=='idle')reset();soundOff()}};
})();
