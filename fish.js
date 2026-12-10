/*! Foco — © 2026 Vini (github.com/Suicinivv3071). Todos os direitos reservados. Proibido copiar, alterar ou redistribuir sem autorização por escrito. Veja LICENSE. */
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
const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);LW=r.width;LH=r.height;cv.width=LW*d;cv.height=LH*d;cx.setTransform(d,0,0,d,0,0);let s=11;const rnd=()=>(s=s*16807%2147483647)/2147483647;stars=Array.from({length:90},()=>({x:rnd()*LW,y:rnd()*LH*.4,r:rnd()*1.3+.3,ph:rnd()*6}));if(!flies.length)flies=Array.from({length:26},()=>({x:Math.random()*LW,y:LH*.2+Math.random()*LH*.4,vx:0,vy:0,ph:Math.random()*6}));buildScene()};
const HZ=()=>LH*.42;
const splash=(x,y,n=10,col='rgba(191,232,255,')=>{for(let i=0;i<n;i++){const a=-Math.PI*(.15+Math.random()*.7);drops.push({x,y,vx:Math.cos(a)*(40+Math.random()*90),vy:Math.sin(a)*(80+Math.random()*120),l:.6+Math.random()*.4,c:col})}rips.push({x,y,r:4,a:.9})};
/* ---- cena viva: vento, linha com física, vara que enverga, boia com mola ---- */
let tipX=0,tipY=0,rope=[],ropeL=30,rodA=.95,rodV=0,bend=0,bendV=0,lean=0,clouds=[],reeds=[],pads=[],school=[],shoot=null,shake=0,bobS={y:0,v:0},nextNib=0,shA=0,moths=[],SPR=null;
const NR=18;
const rodTip=()=>[tipX||LW*.5+60,tipY||LH*.84-90];
const E3=k=>1-Math.pow(1-k,3),EIO=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
/* vento: soma de ondas + rajadas de vez em quando */
const WIND=t=>{const s=t/1000;return .5*Math.sin(s*.7)+.28*Math.sin(s*1.9+1.3)+.12*Math.sin(s*4.3+.4)+Math.pow(Math.max(0,Math.sin(s*.23)),6)*.9};
const hash=n=>{const x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x)};
const glowSpr=(r,rgb)=>{const c=document.createElement('canvas');c.width=c.height=r*2;const g=c.getContext('2d'),rg=g.createRadialGradient(r,r,0,r,r,r);rg.addColorStop(0,`rgba(${rgb},1)`);rg.addColorStop(.3,`rgba(${rgb},.45)`);rg.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=rg;g.fillRect(0,0,r*2,r*2);return c};
const cloudSpr=(w,h,seed)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');for(let i=0;i<9;i++){const x=w*(.15+hash(seed+i)*.7),y=h*(.45+hash(seed+i*3)*.25),r=h*(.22+hash(seed+i*7)*.25),rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,'rgba(120,140,200,.55)');rg.addColorStop(1,'rgba(120,140,200,0)');g.fillStyle=rg;g.fillRect(0,0,w,h)}
 const lg=g.createLinearGradient(0,0,0,h);lg.addColorStop(0,'rgba(244,239,214,.35)');lg.addColorStop(.5,'rgba(244,239,214,0)');g.globalCompositeOperation='source-atop';g.fillStyle=lg;g.fillRect(0,0,w,h);return c};
const buildScene=()=>{if(!SPR)SPR={fly:glowSpr(14,'255,236,140'),led:glowSpr(10,'124,255,170'),lan:glowSpr(64,'255,190,90')};
 const hz=HZ();clouds=Array.from({length:5},(_,i)=>{const w=LW*(.35+hash(i+3)*.3),h=w*.32;return{img:cloudSpr(Math.round(w),Math.round(h),i*11),x:hash(i)*LW,y:hz*(.08+hash(i+9)*.5),w,h,v:4+hash(i+5)*7,a:.5+hash(i+2)*.4}});
 reeds=[];for(let i=0;i<22;i++){const side=i%2,x=side?LW-hash(i)*LW*.17:hash(i)*LW*.17,h=LH*(.1+hash(i+40)*.14);reeds.push({x,h,ph:hash(i+7)*6,cat:hash(i+3)>.55,k:.6+hash(i+5)*.6})}
 pads=[[.1,.62],[.2,.78],[.86,.58],[.78,.72],[.92,.8],[.06,.5]].map(([x,y],i)=>({x:LW*x,y:hz+(LH*.84-hz)*y,r:10+hash(i+20)*9,ph:hash(i)*6,fl:i%2===0,rot:hash(i+4)*6}));
 school=Array.from({length:7},(_,i)=>({x:hash(i+60)*LW,y:hz+30+hash(i+61)*(LH*.84-hz-60),v:(hash(i+62)>.5?1:-1)*(10+hash(i+63)*16),len:8+hash(i+64)*8,ph:hash(i+65)*6,a:.08+hash(i+66)*.1}));
 moths=Array.from({length:3},(_,i)=>({ph:i*2.1,r:10+i*5,sp:2.2+i*.7}));rope=[]};
/* silhueta de peixe com o rabo abanando */
const sil=(x,y,ang,len,alpha,t,col='0,8,25',sp=110)=>{const wag=Math.sin(t/sp)*.5;cx.save();cx.translate(x,y);cx.rotate(ang);cx.fillStyle=`rgba(${col},${alpha})`;cx.beginPath();cx.ellipse(0,0,len,len*.34,0,0,7);cx.fill();
 cx.save();cx.translate(-len*.85,0);cx.rotate(wag);cx.beginPath();cx.moveTo(0,0);cx.quadraticCurveTo(-len*.3,-len*.1,-len*.6,-len*.42);cx.quadraticCurveTo(-len*.45,0,-len*.6,len*.42);cx.quadraticCurveTo(-len*.3,len*.1,0,0);cx.fill();cx.restore();cx.restore()};
const frame=t=>{const dt=Math.min(.05,(t-last)/1000||0);last=t;const now=performance.now(),hz=HZ(),mx=LW*.76,my=LH*.14,mr=Math.max(14,Math.min(LW,LH)*.05),w=WIND(t),wb=LH*.84;
 if(!clouds.length)buildScene();
 cx.save();if(shake>.2){cx.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);shake*=Math.pow(.02,dt)}else shake=0;
 /* céu */
 let g=cx.createLinearGradient(0,0,0,hz);g.addColorStop(0,'#050a1c');g.addColorStop(.7,'#16245a');g.addColorStop(1,'#2a3a7a');cx.fillStyle=g;cx.fillRect(-10,-10,LW+20,hz+10);
 for(const s of stars){cx.globalAlpha=.3+.7*Math.pow(Math.abs(Math.sin(t/1400+s.ph)),2);cx.fillStyle='#eef2ff';cx.fillRect(s.x,s.y,s.r,s.r)}cx.globalAlpha=1;
 if(!shoot&&Math.random()<dt*.06)shoot={x:Math.random()*LW*.6,y:Math.random()*hz*.3,k:0,s:.3+Math.random()*.3};
 if(shoot){shoot.k+=dt*1.4;const k=shoot.k,len=70+k*40,x=shoot.x+E3(k)*LW*.45,y=shoot.y+E3(k)*LW*.45*shoot.s,gr=cx.createLinearGradient(x,y,x-len,y-len*shoot.s),a=Math.sin(Math.min(1,k)*Math.PI);gr.addColorStop(0,`rgba(255,255,255,${a})`);gr.addColorStop(1,'rgba(255,255,255,0)');cx.strokeStyle=gr;cx.lineWidth=1.6;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x-len,y-len*shoot.s);cx.stroke();if(k>=1)shoot=null}
 /* lua com halo respirando */
 const hr=mr*3.4*(1+.05*Math.sin(t/1900));const mg=cx.createRadialGradient(mx,my,mr*.8,mx,my,hr);mg.addColorStop(0,'rgba(244,239,214,.38)');mg.addColorStop(1,'rgba(244,239,214,0)');cx.fillStyle=mg;cx.beginPath();cx.arc(mx,my,hr,0,7);cx.fill();cx.fillStyle='#f4efd6';cx.beginPath();cx.arc(mx,my,mr,0,7);cx.fill();cx.fillStyle='rgba(200,195,170,.5)';cx.beginPath();cx.arc(mx-mr*.3,my-mr*.2,mr*.18,0,7);cx.arc(mx+mr*.25,my+mr*.3,mr*.12,0,7);cx.fill();
 /* nuvens passando (parallax) */
 for(const c of clouds){c.x+=c.v*(1+w*.35)*dt;if(c.x>LW+10)c.x=-c.w-10;cx.globalAlpha=c.a;cx.drawImage(c.img,c.x,c.y,c.w,c.h)}cx.globalAlpha=1;
 /* montanhas em duas camadas e pinheiros balançando */
 cx.fillStyle='#121c4c';cx.beginPath();cx.moveTo(0,hz);for(let x=0;x<=LW;x+=LW/16)cx.lineTo(x,hz-38-22*Math.sin(x/LW*4+2.2)-8*Math.sin(x/LW*13));cx.lineTo(LW,hz);cx.fill();
 cx.fillStyle='#0d1640';cx.beginPath();cx.moveTo(0,hz);for(let x=0;x<=LW;x+=LW/10)cx.lineTo(x,hz-22-16*Math.sin(x/LW*6+1)-6*Math.sin(x/LW*17));cx.lineTo(LW,hz);cx.fill();
 cx.fillStyle='#081030';for(let i=0;i<13;i++){const x=i*LW/12+(i%3)*4,h=14+((i*37)%20),sw=(w*1.6+Math.sin(t/1100+i)*.6)*(h/30);cx.beginPath();cx.moveTo(x-9,hz);cx.quadraticCurveTo(x-3+sw*.4,hz-h*.6,x+sw,hz-h-10);cx.quadraticCurveTo(x+3+sw*.4,hz-h*.6,x+9,hz);cx.fill()}
 /* água */
 g=cx.createLinearGradient(0,hz,0,LH);g.addColorStop(0,'#1d3576');g.addColorStop(.35,'#12245a');g.addColorStop(1,'#050a1e');cx.fillStyle=g;cx.fillRect(-10,hz,LW+20,LH-hz+10);
 /* névoa na linha do horizonte */
 const fa=.1+.05*Math.sin(t/3100);g=cx.createLinearGradient(0,hz-24,0,hz+40);g.addColorStop(0,'rgba(160,180,240,0)');g.addColorStop(.45,`rgba(160,180,240,${fa})`);g.addColorStop(1,'rgba(160,180,240,0)');cx.fillStyle=g;cx.fillRect(0,hz-24,LW,64);
 /* peixinhos nadando lá embaixo */
 for(const f of school){f.x+=f.v*dt*(1+.3*Math.sin(t/1700+f.ph));if(f.v>0&&f.x>LW+30)f.x=-30;if(f.v<0&&f.x<-30)f.x=LW+30;const y=f.y+Math.sin(t/900+f.ph)*5;sil(f.x,y,f.v>0?Math.sin(t/900+f.ph)*.08:Math.PI-Math.sin(t/900+f.ph)*.08,f.len,f.a,t+f.ph*300,'0,6,20',140)}
 /* reflexo da lua tremulando */
 for(let i=0;i<26;i++){const k=i/25,y=hz+4+Math.pow(k,1.4)*(wb-hz-14),wd=mr*(1.2+k*2.4)*(.5+.5*Math.sin(t/(480+i*17)+i*1.7)),xo=Math.sin(t/950+i*.9)*(3+k*9);cx.fillStyle=`rgba(244,239,214,${.45*(1-k*.75)})`;cx.beginPath();cx.ellipse(mx+xo,y,wd/2,.7+k*1.4,0,0,7);cx.fill()}
 /* ondinhas com perspectiva: as de perto andam mais rápido */
 for(let i=0;i<20;i++){const k=i/19,y=hz+8+Math.pow(k,1.6)*(LH-hz-12),sp=(6+k*34)*(i%2?1:-.7),len=8+k*38,gap=len*3.4,a=.05+k*.14;cx.strokeStyle=`rgba(143,176,255,${a})`;cx.lineWidth=.7+k*1.3;cx.beginPath();const off=((t/1000*sp+i*53)%gap+gap)%gap;
  for(let x=-gap+off;x<LW+gap;x+=gap){const yy=y+Math.sin(x/60+t/800+i)*1.4*(.3+k),xx=x+hash(i*7+Math.floor((x-off)/gap))*len;cx.moveTo(xx,yy);cx.quadraticCurveTo(xx+len/2,yy-1.6*(.4+k),xx+len,yy)}cx.stroke()}
 /* brilhos na água */
 for(let i=0;i<9;i++){const b=Math.floor(t/700+i*.37),ph=(t/700+i*.37)-b,x=mx+(hash(b*13+i)-.5)*mr*5,y=hz+10+hash(b*7+i)*(wb-hz)*.6,a=Math.sin(ph*Math.PI);cx.fillStyle=`rgba(255,250,220,${a*.8})`;cx.fillRect(x-a*3,y-.5,a*6,1);cx.fillRect(x-.5,y-a*2,1,a*4)}
 /* salto de peixe no fundo, girando no arco */
 if(Math.random()<dt*.16)jumps.push({x:LW*(.1+Math.random()*.8),y:hz+20+Math.random()*(LH*.28),t:0,d:Math.random()<.5?1:-1,s:.7+Math.random()*.6});
 jumps=jumps.filter(j=>j.t<1);for(const j of jumps){const k0=j.t;j.t+=dt*1.05;const k=j.t,P=q=>[j.x+q*34*j.d*j.s,j.y-Math.sin(q*Math.PI)*30*j.s],[x,y]=P(k),[x0,y0]=P(Math.max(0,k-.04));sil(x,y,Math.atan2(y-y0,x-x0),9*j.s,.85,t,'10,20,50',60);
  if(Math.random()<dt*10)drops.push({x,y,vx:(Math.random()-.5)*20,vy:0,l:.5,c:'rgba(191,232,255,'});if(k0<=0||(k0<1&&k>=1))splash(P(Math.min(1,k))[0],j.y,5)}
 /* vitórias-régias */
 for(const p of pads){const y=p.y+Math.sin(t/1300+p.ph)*1.3,r=p.r,ry=r*.36;cx.save();cx.translate(p.x+Math.sin(t/1700+p.ph)*1.5,y);cx.fillStyle='rgba(0,0,0,.25)';cx.beginPath();cx.ellipse(1,2,r,ry,0,0,7);cx.fill();cx.fillStyle='#1d4a3a';cx.beginPath();cx.ellipse(0,0,r,ry,0,p.rot,p.rot+5.8);cx.lineTo(0,0);cx.fill();cx.strokeStyle='rgba(124,200,150,.35)';cx.lineWidth=1;cx.beginPath();cx.ellipse(0,0,r,ry,0,p.rot,p.rot+5.8);cx.stroke();
  if(p.fl){const o=.5+.5*Math.sin(t/2000+p.ph);cx.drawImage(SPR.fly,-10,-14,20,20);for(let a=0;a<6;a++){cx.save();cx.translate(0,-3);cx.rotate(-1.4+a*.56);cx.fillStyle=a%2?'#ff9fc4':'#ffc2da';cx.beginPath();cx.ellipse(0,-4-o,2.2,5+o,0,0,7);cx.fill();cx.restore()}cx.fillStyle='#ffe27a';cx.beginPath();cx.arc(0,-4,1.8,0,7);cx.fill()}cx.restore()}
 /* sombra do peixe chegando, em espiral */
 if(st==='wait'&&bob){const p=Math.min(1,(now-waitStart)/Math.max(1,biteAt-waitStart)),P=k=>{const r=110*(1-EIO(k))+14,a=shA+k*4.2+Math.sin(k*9)*.15;return[bob.x+Math.cos(a)*r,bob.y+10+Math.sin(a)*r*.32]},[a1,b1]=P(p),[a0,b0]=P(Math.max(0,p-.01));sil(a1,b1,Math.atan2(b1-b0,a1-a0),15+p*5,.12+p*.3,t,'0,4,15',90+(1-p)*80)}
 rips=rips.filter(r=>r.a>.01);for(const r of rips){r.r+=(30+r.r*.45)*dt;r.a*=Math.pow(.3,dt);cx.strokeStyle=`rgba(170,200,255,${r.a})`;cx.lineWidth=1.4;cx.beginPath();cx.ellipse(r.x,r.y,r.r,r.r*.32,0,0,7);cx.stroke();if(r.r>8){cx.strokeStyle=`rgba(170,200,255,${r.a*.5})`;cx.beginPath();cx.ellipse(r.x,r.y,r.r*.6,r.r*.19,0,0,7);cx.stroke()}}
 /* boia com mola: belisca, afunda, é arrastada */
 let tail=null,slack=1.06,bx=0,byy=0;
 if(bob){let tg=0;const pw=(now-waitStart)/Math.max(1,biteAt-waitStart);
  if(st==='wait'&&pw>.45&&now>nextNib){bobS.v+=40+Math.random()*30;rips.push({x:bob.x,y:bob.y,r:3,a:.55});nextNib=now+450+Math.random()*1400}
  if(st==='bite'){tg=10;if(Math.random()<dt*7)bobS.v+=70*(Math.random()-.25)}
  if(st==='reel'){tg=5+Math.sin(t/90)*3;if(Math.random()<dt*2)rips.push({x:bob.x,y:bob.y,r:2,a:.4})}
  bobS.v+=((tg-bobS.y)*95-bobS.v*6.5)*dt;bobS.y+=bobS.v*dt;
  const wv=Math.sin(t/650+bob.x*.03)*1.6,surf=bob.y+wv,tilt=Math.max(-.7,Math.min(.7,bobS.v*.004+Math.cos(t/650+bob.x*.03)*.14+(st==='reel'?-.45:0)));bx=bob.x;byy=surf+bobS.y-4;
  cx.strokeStyle='rgba(200,220,255,.35)';cx.lineWidth=1;cx.beginPath();cx.ellipse(bob.x,surf,9,2.4,0,0,7);cx.stroke();
  cx.save();cx.beginPath();cx.rect(bob.x-20,surf-60,40,60.5);cx.clip();cx.translate(bob.x,surf+bobS.y);cx.rotate(tilt);
  cx.strokeStyle='#ddd';cx.lineWidth=1.4;cx.beginPath();cx.moveTo(0,-8);cx.lineTo(0,-17);cx.stroke();const lp=.6+.4*Math.sin(t/300);cx.globalAlpha=lp;cx.drawImage(SPR.led,-8,-25,16,16);cx.globalAlpha=1;cx.fillStyle='#7cffaa';cx.beginPath();cx.arc(0,-17,1.6,0,7);cx.fill();
  cx.fillStyle='#fff';cx.beginPath();cx.ellipse(0,-1,5.5,6.5,0,0,7);cx.fill();cx.fillStyle='#e5321f';cx.beginPath();cx.ellipse(0,-1,5.5,6.5,0,Math.PI,0);cx.fill();cx.fillStyle='rgba(255,255,255,.55)';cx.beginPath();cx.arc(-2,-4,1.4,0,7);cx.fill();cx.restore();
  cx.fillStyle='rgba(255,255,255,.08)';cx.beginPath();cx.ellipse(bob.x,surf+5,4,7,0,0,7);cx.fill();
  tail=[bx,byy+2];slack=st==='reel'||st==='bite'?.95:1.05;
  if(st==='bite'){cx.fillStyle='#ffd23f';cx.font='900 30px Nunito,sans-serif';cx.textAlign='center';const jy=Math.abs(Math.sin(t/110))*8;cx.save();cx.translate(bob.x,byy-24-jy);cx.scale(1+.1*Math.sin(t/55),1+.1*Math.sin(t/55));cx.fillText('!',0,0);cx.restore();if(Math.random()<dt*8)splash(bob.x,surf,3)}
  if(st==='reel'&&Math.random()<dt*10)splash(bob.x+(Math.random()-.5)*16,surf,2)}
 /* píer */
 const dk=wb;cx.fillStyle='#3a2414';cx.fillRect(LW*.5-64,dk,128,LH-dk);for(let i=0;i<6;i++){cx.fillStyle=i%2?'#6b4628':'#5e3d22';cx.fillRect(LW*.5-64,dk+i*10,128,8);cx.fillStyle='rgba(0,0,0,.2)';cx.fillRect(LW*.5-64+((i*41)%110),dk+i*10+3,10,1.5)}cx.fillStyle='#2e1c0f';cx.fillRect(LW*.5-66,dk-4,8,LH);cx.fillRect(LW*.5+58,dk-4,8,LH);
 /* lampião tremulando com mariposas */
 const fl=1+.07*Math.sin(t/90)+.05*Math.sin(t/37)+.03*Math.sin(t/13),lx=LW*.5-52,ly=dk-28;cx.globalAlpha=.55*fl;cx.drawImage(SPR.lan,lx-64*fl,ly-64*fl,128*fl,128*fl);cx.globalAlpha=1;cx.fillStyle='#2e1c0f';cx.fillRect(lx-2,dk-22,4,22);cx.fillStyle='#3d2614';cx.fillRect(lx-7,ly-8,14,2);cx.fillRect(lx-7,ly+6,14,2);cx.fillStyle='#ffcf6a';cx.fillRect(lx-6,ly-6,12,12);cx.fillStyle='#fff3c4';cx.beginPath();cx.ellipse(lx,ly+1,2*fl,3.6*fl,0,0,7);cx.fill();
 for(const m of moths){const a=t/1000*m.sp+m.ph,x=lx+Math.cos(a)*m.r+Math.sin(a*2.7)*4,y=ly-4+Math.sin(a*1.3)*m.r*.6;cx.fillStyle='rgba(240,230,200,.8)';const fw=1.5+Math.abs(Math.sin(t/30+m.ph))*2;cx.fillRect(x-fw,y-.7,fw*2,1.4)}
 /* pescador: respira, inclina, arremessa, puxa */
 const px=LW*.5,py=dk;let ta=.95+Math.sin(t/1600)*.03,tb=0,tl=Math.sin(t/1800)*.015;
 if(castA){const e=now-castA.ts;if(e<castA.wu){ta=-.6;tl=-.08}else{ta=1.12;tl=.08}}
 else if(st==='wait'){ta=1.05+Math.sin(t/1400)*.03;tl=.03}
 else if(st==='bite'){ta=1.15;tb=.2+Math.sin(t/60)*.07;tl=.06}
 else if(st==='reel'){ta=holding?.5:.85;tb=(holding?.5:.3)+Math.sin(t/70)*.06*(1+cur.t*.3);tl=holding?-.16:-.06}
 else if(st==='leap'){ta=.25;tb=.08;tl=-.12}
 rodV+=((ta-rodA)*75-rodV*8.5)*dt;rodA+=rodV*dt;bendV+=((tb-bend)*130-bendV*9)*dt;bend+=bendV*dt;bend-=rodV*dt*.4;lean+=(tl-lean)*Math.min(1,dt*5);
 const RT=(x,y)=>{const dx=x-px,dy=y-py,c=Math.cos(lean),s=Math.sin(lean);return[px+dx*c-dy*s,py+dx*s+dy*c]};
 cx.save();cx.translate(px,py);cx.rotate(lean);cx.translate(-px,-py);
 cx.fillStyle='#232848';cx.beginPath();cx.roundRect(px-12,py-24,9,24,3);cx.roundRect(px+3,py-24,9,24,3);cx.fill();cx.fillStyle='#1a1d33';cx.fillRect(px-14,py-3,12,4);cx.fillRect(px+2,py-3,12,4);
 const br=Math.sin(t/900)*1.2;cx.fillStyle='#e8432e';cx.beginPath();cx.roundRect(px-15,py-54-br,30,34+br,9);cx.fill();cx.fillStyle='rgba(0,0,0,.15)';cx.fillRect(px-15,py-30,30,4);
 /* cachecol ao vento */
 cx.strokeStyle='#ffd23f';cx.lineCap='round';cx.lineJoin='round';cx.lineWidth=4;cx.beginPath();cx.moveTo(px-4,py-54-br);for(let i=1;i<7;i++){cx.lineTo(px-4-i*4.2,py-53-br+i*1.6+Math.sin(t/170-i*.9)*(.6+i*.55)*(.6+Math.max(0,w)*.5))}cx.stroke();
 const look=st==='wait'||st==='bite'?.12:st==='reel'?-.1:Math.sin(t/2600)*.08;cx.save();cx.translate(px,py-62-br);cx.rotate(look);cx.fillStyle='#f1c7a3';cx.beginPath();cx.arc(0,0,11,0,7);cx.fill();
 const blink=(t%4200)<120;cx.fillStyle='#2a1a10';if(blink)cx.fillRect(4,-2,4,1.2);else{cx.beginPath();cx.arc(6,-1,1.4,0,7);cx.fill()}cx.fillStyle='#e6c27a';cx.beginPath();cx.ellipse(0,-6,17,5,0,0,7);cx.fill();cx.beginPath();cx.ellipse(0,-10,9,7,0,Math.PI,0);cx.fill();cx.fillStyle='#c9a26b';cx.fillRect(-9,-8,18,2.5);cx.restore();
 const[hx0,hy0]=RT(px+12,py-38);cx.strokeStyle='#d0382a';cx.lineWidth=6;cx.beginPath();cx.moveTo(px+2,py-48-br);cx.quadraticCurveTo(px+12,py-48,px+12,py-38);cx.stroke();cx.restore();
 /* vara que enverga */
 const L=Math.min(86,LW*.22),a1=rodA+lean,a2=a1+bend;tipX=hx0+Math.sin(a2)*L*(1-bend*.1);tipY=hy0-Math.cos(a2)*L*(1-bend*.1);const cx1=hx0+Math.sin(a1)*L*.55,cy1=hy0-Math.cos(a1)*L*.55;
 cx.strokeStyle='#8a6a3a';cx.lineWidth=4;cx.beginPath();cx.moveTo(hx0-Math.sin(a1)*8,hy0+Math.cos(a1)*8);cx.lineTo(hx0+Math.sin(a1)*10,hy0-Math.cos(a1)*10);cx.stroke();
 cx.strokeStyle='#c9a26b';cx.lineWidth=2.6;cx.beginPath();cx.moveTo(hx0,hy0);cx.quadraticCurveTo(cx1,cy1,tipX,tipY);cx.stroke();
 const rx=hx0+Math.sin(a1)*4+Math.cos(a1)*5,ry=hy0-Math.cos(a1)*4+Math.sin(a1)*5,ra=st==='reel'&&holding?t/40:castA?-t/25:0;cx.fillStyle='#555';cx.beginPath();cx.arc(rx,ry,4,0,7);cx.fill();cx.strokeStyle='#bbb';cx.lineWidth=1.2;cx.beginPath();cx.moveTo(rx,ry);cx.lineTo(rx+Math.cos(ra)*4,ry+Math.sin(ra)*4);cx.stroke();
 cx.fillStyle='#f1c7a3';cx.beginPath();cx.arc(hx0,hy0,4,0,7);cx.fill();
 /* boia voando no arremesso */
 if(castA){const e=now-castA.ts;if(e>=castA.wu){if(castA.x0==null){castA.x0=tipX;castA.y0=tipY;note(392)}const k=Math.min(1,(e-castA.wu)/castA.d),x=castA.x0+(castA.x1-castA.x0)*E3(k),y=castA.y0+(castA.y1-castA.y0)*k-Math.sin(k*Math.PI)*LH*.16;tail=[x,y];slack=.96;
  cx.save();cx.translate(x,y);cx.rotate(k*9);cx.fillStyle='#fff';cx.beginPath();cx.arc(0,0,5,0,7);cx.fill();cx.fillStyle='#e5321f';cx.beginPath();cx.arc(0,0,5,Math.PI,0);cx.fill();cx.restore();if(k>=1){const c=castA;castA=null;land(c.x1,c.y1)}}}
 /* linha com física (corda de verlet) */
 if(!rope.length)for(let i=0;i<NR;i++)rope.push({x:tipX,y:tipY+i*2,px:tipX,py:tipY+i*2});
 const tgL=tail?Math.hypot(tail[0]-tipX,tail[1]-tipY)*slack:28;ropeL+=(tgL-ropeL)*Math.min(1,dt*(tail?25:5));const sl=ropeL/(NR-1);
 rope[0].x=tipX;rope[0].y=tipY;for(let i=1;i<NR;i++){const p=rope[i];if(i===NR-1&&tail){p.x=p.px=tail[0];p.y=p.py=tail[1];continue}const dm=tail?.9:.97,vx=(p.x-p.px)*dm,vy=(p.y-p.py)*dm;p.px=p.x;p.py=p.y;p.x+=vx+w*40*dt*dt;p.y+=vy+520*dt*dt;if(tail&&p.y>tail[1])p.y=tail[1]}
 for(let it=0;it<(tail?18:8);it++)for(let i=0;i<NR-1;i++){const a=rope[i],b=rope[i+1],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1e-3,df=(d-sl)/d;const pa=i===0,pb=i===NR-2&&tail;if(pa&&pb)continue;if(pa){b.x-=dx*df;b.y-=dy*df}else if(pb){a.x+=dx*df;a.y+=dy*df}else{a.x+=dx*df*.5;a.y+=dy*df*.5;b.x-=dx*df*.5;b.y-=dy*df*.5}}
 cx.strokeStyle=st==='reel'?'rgba(240,245,255,.75)':'rgba(230,240,255,.5)';cx.lineWidth=st==='reel'?1.4:1;cx.beginPath();cx.moveTo(rope[0].x,rope[0].y);for(let i=1;i<NR-1;i++){const a=rope[i],b=rope[i+1];cx.quadraticCurveTo(a.x,a.y,(a.x+b.x)/2,(a.y+b.y)/2)}cx.lineTo(rope[NR-1].x,rope[NR-1].y);cx.stroke();
 if(!tail&&!leap){const e=rope[NR-1];cx.strokeStyle='#ccc';cx.lineWidth=1.2;cx.beginPath();cx.moveTo(e.x,e.y);cx.lineTo(e.x,e.y+4);cx.arc(e.x-2.5,e.y+4,2.5,0,Math.PI);cx.stroke();cx.fillStyle='#777';cx.beginPath();cx.arc(e.x,e.y-3,1.8,0,7);cx.fill()}
 /* salto do peixe fisgado: arco, gira na direção do voo, rabo abanando */
 if(leap){const k=Math.min(1,(now-leap.t0)/1100),x1=LW*.5,y1=LH*.36,P=q=>{const e=E3(q);return[leap.x0+(x1-leap.x0)*e,leap.y0+(y1-leap.y0)*e-Math.sin(Math.min(1,q*1.1)*Math.PI)*LH*.15]},[x,y]=P(k),[xa,ya]=P(Math.max(0,k-.03)),dir=x>=xa?1:-1,s=40+E3(k)*120,im=leap.im;
  let ang=Math.atan2(y-ya,(x-xa)*dir)*(1-EIO(k));
  if(leap.f.t>=2){cx.globalAlpha=.6+.4*Math.sin(t/120);const gl=cx.createRadialGradient(x,y,4,x,y,s);gl.addColorStop(0,TIERS[leap.f.t].c+'aa');gl.addColorStop(1,TIERS[leap.f.t].c+'00');cx.fillStyle=gl;cx.beginPath();cx.arc(x,y,s,0,7);cx.fill();cx.globalAlpha=1}
  cx.save();cx.translate(x,y);cx.scale(dir,1);cx.rotate(ang+Math.sin(t/70)*.18*(1-k));cx.scale(1+Math.sin(t/60)*.05*(1-k),1-Math.sin(t/60)*.05*(1-k));if(im.complete&&im.naturalWidth)cx.drawImage(im,-s/2,-s*.32,s,s*.64);cx.restore();
  if(Math.random()<dt*(1-k)*30)drops.push({x:x+(Math.random()-.5)*s*.4,y:y+s*.15,vx:(Math.random()-.5)*60,vy:10,l:.6,c:'rgba(191,232,255,'});
  if(k>=1&&!leap.done){leap.done=true;reveal()}}
 /* juncos na frente balançando com o vento */
 for(const r of reeds){const b=r.x,top=(w*.7+Math.sin(t/900+r.ph)*.25)*r.h*.18*r.k,yt=LH-r.h;cx.strokeStyle='#071026';cx.lineWidth=2.4;cx.beginPath();cx.moveTo(b,LH+4);cx.quadraticCurveTo(b+top*.2,LH-r.h*.5,b+top,yt);cx.stroke();
  cx.lineWidth=1.6;cx.beginPath();cx.moveTo(b+2,LH+4);cx.quadraticCurveTo(b+8+top*.5,LH-r.h*.4,b+14+top*1.2,LH-r.h*.62);cx.stroke();
  if(r.cat){cx.save();cx.translate(b+top,yt);cx.rotate(top/r.h*1.2);cx.fillStyle='#3a2414';cx.beginPath();cx.roundRect(-2.6,2,5.2,16,3);cx.fill();cx.restore()}}
 /* vaga-lumes (seguem o toque) */
 if(lure&&t-lure.t>4000)lure=null;
 for(const f of flies){const gx=lure?lure.x:f.x+Math.sin(t/2000+f.ph)*30,gy=lure?lure.y-30:f.y+Math.cos(t/2300+f.ph)*20;f.vx+=(gx-f.x)*.0006+(Math.random()-.5)*.08+w*.004;f.vy+=(gy-f.y)*.0006+(Math.random()-.5)*.08;f.vx*=.96;f.vy*=.96;f.x+=f.vx;f.y+=f.vy;if(f.y>LH*.75)f.vy-=.2;if(f.y<20)f.vy+=.2;if(f.x<0)f.x=LW;if(f.x>LW)f.x=0;
  const a=Math.pow(Math.abs(Math.sin(t/700+f.ph)),3);cx.globalAlpha=.25+.75*a;cx.drawImage(SPR.fly,f.x-11,f.y-11,22,22);if(f.y>hz){cx.globalAlpha=(.25+.75*a)*.25;cx.drawImage(SPR.fly,f.x-8,f.y+14,16,10)}}cx.globalAlpha=1;
 drops=drops.filter(d=>d.l>0);for(const d of drops){d.l-=dt;d.vy+=300*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;const a=Math.max(0,d.l);cx.strokeStyle=d.c+a.toFixed(2)+')';cx.lineWidth=2.2;cx.lineCap='round';cx.beginPath();cx.moveTo(d.x,d.y);cx.lineTo(d.x-d.vx*.02,d.y-d.vy*.02);cx.stroke()}
 cx.restore();logic(dt,t);raf=requestAnimationFrame(frame)};
/* ---- lógica de pesca ---- */
const cast=(x,y)=>{const hz=HZ();y=Math.max(hz+24,Math.min(LH*.78,y));const[tx,ty]=rodTip();castA={x1:x,y1:y,ts:performance.now(),wu:340,d:820};st='cast';say('Lançando...');note(330);hud()};
const land=(x,y)=>{bob={x,y};bobS={y:-3,v:140};shA=Math.random()*6.28;nextNib=0;shake=1.5;splash(x,y,12);st='wait';waitStart=performance.now();biteAt=waitStart+(2200+Math.random()*5000)*(1-Math.min(.5,rod().luck*.12));say('Espere a boia afundar... a sombra está chegando.');hud()};
const reset=m=>{st='idle';bob=null;reel=null;castA=null;$('reel').classList.remove('on');if(m)say(m);hud()};
const hook=()=>{cur=pick();const w=+(cur.a+Math.pow(Math.random(),1.6)*(cur.b-cur.a)).toFixed(cur.b<1?2:1);cur={...cur,w};
 if(w>rod().max){splash(bob.x,bob.y,18);reset('Fisgou algo de '+w+' kg... a linha arrebentou! Sua vara aguenta só '+rod().max+' kg. Melhore na peixaria.');navigator.vibrate?.(200);return}
 st='reel';const T=TIERS[cur.t];reel={zy:.3,zv:0,fy:.5,ft:.5,fnext:0,prog:.3,sp:T.sp*(1+Math.min(.6,w/rod().max*.4))};$('reel').classList.add('on');$('rfish').innerHTML=fishSvg(cur,40,{sil:true});$('rzone').style.height=rod().zone*100+'%';say('Segure para subir a área verde e manter o peixe dentro.');hud()};
const logic=(dt,t)=>{const now=performance.now();
 if(st==='wait'&&now>=biteAt){st='bite';biteEnd=now+1300;shake=4;bobS.v+=160;splash(bob.x,bob.y,10);navigator.vibrate?.(80);note(700);say('Fisgou! Toque agora!');hud()}
 else if(st==='bite'&&now>biteEnd)reset('O peixe escapou. Lance de novo.');
 else if(st==='reel'){const r=reel,R=rod();r.zv+=(holding?2.6:-2.2)*dt;r.zv=Math.max(-1.4,Math.min(1.4,r.zv));r.zy+=r.zv*dt;if(r.zy<0){r.zy=0;r.zv=Math.abs(r.zv)*.3}if(r.zy>1-R.zone){r.zy=1-R.zone;r.zv=-Math.abs(r.zv)*.3}
  if(now>r.fnext){r.ft=Math.random();r.fnext=now+(400+Math.random()*1100)/r.sp}r.fy+=(r.ft-r.fy)*Math.min(1,dt*r.sp*2.2);
  const inz=r.fy>=r.zy&&r.fy<=r.zy+R.zone;r.prog+=(inz?(.26+R.pow*.03)/(1+cur.t*.12):-(.17+cur.t*.03))*dt;
  $('rzone').style.bottom=r.zy*100+'%';$('rfish').style.bottom=`calc(${r.fy*100}% - 14px)`;$('rprog').style.height=Math.max(0,Math.min(1,r.prog))*100+'%';$('rzone').classList.toggle('in',inz);
  if(bob)bob.x+=Math.sin(t/200)*.6;
  if(r.prog>=1)caught();else if(r.prog<=0)reset('Ele fugiu! Quanto mais raro, mais ele se debate.')}};
const caught=()=>{holding=false;shake=8;$('reel').classList.remove('on');st='leap';splash(bob.x,bob.y,22);leap={f:cur,im:fishImg(cur),x0:bob.x,y0:bob.y,t0:performance.now()};bob=null;note(660);setTimeout(()=>note(880),180);navigator.vibrate?.([60,40,120]);say('')};
const reveal=()=>{const f=cur,T=TIERS[f.t],nw=!FS.dex[f.id],v=price(f,f.w);FS.bag.push({id:f.id,w:f.w});const d=FS.dex[f.id]||(FS.dex[f.id]={c:0,best:0});const rec=f.w>d.best&&d.c>0;d.c++;d.best=Math.max(d.best,f.w);api.save();st='show';leap=null;
 const box=$('fcatch');box.style.setProperty('--tc',T.c);box.className='fcatch on t'+f.t;
 box.innerHTML=`<div class="fcr"><div class="rays"></div><div class="fbub">${Array.from({length:16},()=>`<i style="--x:${(Math.random()*100).toFixed(0)}%;--d:${(Math.random()*3).toFixed(2)}s;--s:${(4+Math.random()*10).toFixed(0)}px;--w:${(3+Math.random()*3).toFixed(1)}s"></i>`).join('')}</div><div class="fbig">${fishSvg(f,230,{cls:'swim'})}</div><span class="tier">${T.n}</span><h3>${f.n}</h3>${nw?'<span class="stamp">Novo na coleção!</span>':rec?'<span class="stamp">Recorde!</span>':''}<p><b>${f.w} kg</b> · vale <b>${v} moedas</b></p><div class="hold"><i></i></div><div class="cb"><button id="cv1" disabled>Vender agora</button><button id="cv2" class="pri" disabled>Guardar no cesto</button></div></div>`;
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
