/*! Foco — © 2026 Vini (github.com/Suicinivv3071). Todos os direitos reservados. Proibido copiar, alterar ou redistribuir sem autorização por escrito. Veja LICENSE. */
/* Pesca: 90 peixes em 7 raridades, 7 locais (fases) com cenário próprio, pescador editável que briga com o peixe, fichas dos peixes, varas que evoluem até o nível 10. */
(()=>{
const TIERS=[{n:'Comum',c:'#b8c4d6',w:60,b:4,sp:.7,st:1},{n:'Incomum',c:'#5cd67c',w:25,b:15,sp:1,st:2},{n:'Raro',c:'#4fa3ff',w:10,b:45,sp:1.3,st:3},{n:'Épico',c:'#b57cff',w:3.5,b:140,sp:1.65,st:4},{n:'Lendário',c:'#ffb020',w:1.2,b:450,sp:2,st:5},{n:'Mítico',c:'#ff4fa3',w:.3,b:1500,sp:2.4,st:6},{n:'Cósmico',c:'#7cf0ff',w:.08,b:5000,sp:2.8,st:7}];
/* nome, raridade, peso mín, peso máx (kg), cor, cor 2, padrão (0 liso, 1 faixas, 2 pintas, 3 brilho, 4 marmorizado, 5 listra lateral, 6 olho falso, 7 duas cores), formato.
   A ordem não muda: a coleção salva usa a posição de cada peixe. Novos peixes entram sempre no fim. */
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
['Serpente Celestial',5,500,1200,'#7b5cc9','#ffd23f',3],['Baleia das Estrelas',5,800,1500,'#1d2a5a','#fff6b0',3],
/* novos (dez/2026) */
['Peixe-zebra',0,.02,.08,'#d8dee8','#2a4a9a',5,'fish'],['Barrigudinho',0,.02,.1,'#9fb0a0','#ff7a3a',7,'fish'],['Baiacu-de-rio',0,.1,.6,'#c8b878','#5a4a2a',2,'puffer'],['Tetra-neon',0,.01,.05,'#2a4a9a','#e5321f',5,'fish'],['Peixe-sol',0,.1,.7,'#e8a040','#3c6e8f',1,'round'],['Cará-açu',0,.2,1,'#8aa86a','#2c3a1a',6,'round'],
['Acará-disco',1,.3,1.2,'#e86a1a','#3c6e8f',1,'tall'],['Peixe-anjo',1,.2,1,'#f4efe6','#2a2a2a',1,'tall'],['Aruanã',1,2,7,'#c0c8d0','#e8c87a',0,'aro'],['Pirambeba',1,.3,1.5,'#a8b0b8','#e5321f',2,'round'],['Peixe-cachorro',1,1,6,'#c0c8d0','#506040',5,'aro'],['Peixe-leão',1,.5,2,'#f4efe6','#c8321f',1,'lion'],['Baiacu-pintado',1,.5,3,'#e8d8a0','#3d3a38',2,'puffer'],['Peixe-borboleta',1,.2,1,'#ffd23f','#2a2a2a',6,'tall'],
['Aruanã-negro',2,4,12,'#2a2a2a','#ffd23f',3,'aro'],['Tamboril',2,6,25,'#5a4a3a','#fff6b0',4,'angler'],['Pirarucu-rubi',2,20,70,'#5a3a3a','#ff3a3a',7,'aro'],['Peixe-vidro',2,3,10,'#bfe8ff','#7cf0ff',3,'tall'],['Peixe-tigre',2,6,20,'#e8a040','#1a1a1a',1,'fish'],['Arraia-pintada',2,6,25,'#3d3a38','#f4efe6',2,'flat'],['Baiacu-espinhoso',2,3,12,'#c8b878','#5a3a1a',4,'puffer'],['Peixe-mandarim',2,2,8,'#2f63c9','#ff9f2e',4,'fish'],
['Tamboril abissal',3,30,90,'#1a1a2a','#7cf0ff',3,'angler'],['Peixe-leão real',3,25,80,'#ff6f3a','#fff6b0',1,'lion'],['Arraia-manta',3,50,150,'#2a2f57','#f4efe6',7,'flat'],['Peixe-coral',3,30,90,'#ff6fa8','#ffd23f',4,'tall'],['Aruanã-esmeralda',3,30,100,'#16b3a6','#ffd23f',3,'aro'],['Tubarão-tigre',3,60,180,'#8a9aa8','#3d4a5a',1,'shark'],
['Fênix-d\'água',4,150,450,'#ff6f3a','#ffd23f',3,'dragon'],['Peixe-relâmpago',4,120,380,'#ffd23f','#7cf0ff',3,'long'],['Tamboril Rei',4,200,500,'#2a1a3a','#ff4fa3',3,'angler'],['Manta Aurora',4,200,520,'#7b5cc9','#7cf0a8',7,'flat'],['Esturjão Ancião',4,180,480,'#6f7c8e','#ffd23f',4,'shark'],
['Hidra do Pântano',5,500,1100,'#2f7d4a','#ff4fa3',3,'dragon'],['Leviatã Abissal',5,600,1300,'#0b2a3a','#7cf0ff',2,'whale'],['Koi Imperial',5,400,1000,'#ffffff','#e5321f',2,'fish'],['Peixe-sol Nascente',5,450,1150,'#ffb020','#ff4fa3',3,'tall'],
['Devorador de Estrelas',6,900,1600,'#0b0b2a','#b57cff',3,'angler'],['Nebulosa Viva',6,700,1500,'#ff4fa3','#7cf0ff',3,'tall'],['Dragão do Infinito',6,1000,1600,'#1d2a5a','#ffd23f',3,'dragon']
].map(([n,t,a,b,c1,c2,pt,sh],i)=>({id:i,n,t,a,b,c1,c2,pt,sh}));
/* varas: base de cada uma; cada vara evolui do nível 1 ao 10 */
const RODS=[{n:'Vara de bambu',max:3,cost:0,zone:.32,pow:0,luck:0,col:'#d8c078',acc:'#8a6a3a',hd:'#a07a40'},{n:'Vara de madeira',max:8,cost:60,zone:.34,pow:1,luck:.2,col:'#8a5a2a',acc:'#c9a26b',hd:'#5e3d22'},{n:'Vara de fibra',max:20,cost:180,zone:.36,pow:2,luck:.4,col:'#3c9a5a',acc:'#d0d8e0',hd:'#2a2a2a'},{n:'Vara de carbono',max:60,cost:450,zone:.38,pow:3,luck:.7,col:'#2a2a2e',acc:'#e5321f',hd:'#1a1a1a'},
 {n:'Vara de titânio',max:150,cost:1100,zone:.4,pow:4,luck:1,col:'#c0c8d0',acc:'#2f63c9',hd:'#3d4a5a'},{n:'Vara lunar',max:350,cost:2600,zone:.42,pow:5,luck:1.4,col:'#bfe8ff',acc:'#f4efd6',hd:'#2a2f57',gl:'#bfe8ff'},{n:'Vara abissal',max:700,cost:6000,zone:.44,pow:6,luck:1.8,col:'#6a3aa0',acc:'#7cf0ff',hd:'#1a1030',gl:'#7cf0ff'},{n:'Vara das Marés Míticas',max:1600,cost:14000,zone:.48,pow:7,luck:2.4,col:'#ffd23f',acc:'#ff4fa3',hd:'#7b2a1a',gl:'#ffd23f'}];
const MAXLV=10;
const rodLv=i=>Math.max(1,Math.min(MAXLV,(FS.rlv||{})[i]||1));
const rodAt=(i,lv)=>{const b=RODS[i];lv=lv||rodLv(i);const k=lv-1;return{...b,i,lv,max:Math.round(b.max*(1+.12*k)*10)/10,zone:Math.min(.6,b.zone+.007*k),pow:b.pow+.35*k,luck:b.luck+.05*k}};
const lvCost=(i,lv)=>Math.round(Math.max(40,RODS[i].cost)*(.25+.2*(lv-1))/5)*5;
const $=id=>document.getElementById(id);
let api,S,FS,cv,cx,LW=0,LH=0,raf=0,last=0,stars=[],flies=[],rips=[],lure=null,st='idle',bob=null,biteAt=0,biteEnd=0,cur=null,reel=null,holding=false,drops=[],castA=null,leap=null,jumps=[],shadow=null,waitStart=0;
const rod=()=>rodAt(FS.rod);
const SHAPE=n=>/Enguia|Moreia|Serpente/.test(n)?'long':/Arraia/.test(n)?'flat':/Tubarão/.test(n)?'shark':/Espadarte|Bicuda/.test(n)?'sword':/Baleia/.test(n)?'whale':/Pacu|Tambaqui|Acará|Piranha|Piauçu|Rei do Lago/.test(n)?'round':/Bagre|Mandi|Jundiá|Pintado|Cachara|Pirarara|Cascudo/.test(n)?'cat':/dragão|Dragão|Leviatã/.test(n)?'dragon':'fish';
FISH.forEach(f=>f.sh=f.sh||SHAPE(f.n));
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>'#'+hx(a).map((v,i)=>Math.round(v+(hx(b)[i]-v)*t).toString(16).padStart(2,'0')).join('');
let gid=0;
const hh=n=>{const x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x)};
const BODY={fish:'M12 30Q30 9 62 12Q86 16 94 30Q86 44 62 48Q30 51 12 30Z',round:'M16 30Q28 3 62 6Q90 13 93 30Q90 47 62 54Q28 57 16 30Z',long:'M6 31Q18 20 34 28T64 29Q80 24 95 30Q81 37 64 35T34 35Q18 43 6 32Z',flat:'M50 8Q88 24 97 31Q72 40 50 52Q28 40 3 31Q12 24 50 8Z',
 shark:'M8 32Q30 15 70 16Q92 20 98 30Q90 39 70 42Q30 46 8 32Z',sword:'M12 30Q30 11 60 13Q80 16 88 28L100 27.5L100 29.5L88 32Q80 44 60 47Q30 49 12 30Z',whale:'M10 34Q14 10 52 10Q88 12 96 34Q90 52 52 54Q20 54 10 34Z',cat:'M12 31Q30 13 62 14Q90 18 95 31Q88 43 62 46Q30 49 12 31Z',dragon:'M12 30Q30 9 62 12Q86 16 94 30Q86 44 62 48Q30 51 12 30Z',
 puffer:'M18 30Q20 5 54 5Q86 7 92 30Q86 53 54 55Q20 55 18 30Z',tall:'M16 30Q28 4 58 5Q84 9 94 30Q84 51 58 55Q28 56 16 30Z',lion:'M12 30Q30 12 62 13Q86 17 94 30Q86 43 62 47Q30 48 12 30Z',angler:'M16 33Q20 8 54 8Q88 10 96 32Q90 52 56 55Q22 57 16 33Z',aro:'M6 31Q22 19 58 18Q86 19 97 25Q90 38 60 43Q22 44 6 31Z'};
const EYE={fish:[84,27],round:[82,24],long:[88,29],flat:null,shark:[84,27],sword:[80,26],whale:[80,34],cat:[84,27],dragon:[84,26],puffer:[78,23],tall:[82,24],lion:[84,26],angler:[78,20],aro:[88,24]};
/* barbatana com raios: base (x1,y1)-(x2,y2), ponta curva (ax,ay) */
const fin=(x1,y1,ax,ay,x2,y2,col,dk,n=6,op=.9)=>{let r='';for(let i=1;i<n;i++){const t=i/n,bx=x1+(x2-x1)*t,by=y1+(y2-y1)*t,ex=(1-t)*(1-t)*x1+2*(1-t)*t*ax+t*t*x2,ey=(1-t)*(1-t)*y1+2*(1-t)*t*ay+t*t*y2;r+=`M${bx.toFixed(1)} ${by.toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}`}
 return `<path d="M${x1} ${y1}Q${ax} ${ay} ${x2} ${y2}Z" fill="${col}" opacity="${op}"/><path d="${r}" stroke="${dk}" stroke-width=".7" opacity=".5" fill="none"/>`};
/* rabo em leque com raios saindo de (bx,by) até a borda curva (x1,y1)->(x2,y2) */
const tailFan=(bx,by,x1,y1,cx_,cy_,x2,y2,col,dk,n=7)=>{let r='';for(let i=1;i<n;i++){const t=i/n,ex=(1-t)*(1-t)*x1+2*(1-t)*t*cx_+t*t*x2,ey=(1-t)*(1-t)*y1+2*(1-t)*t*cy_+t*t*y2;r+=`M${bx} ${by}L${ex.toFixed(1)} ${ey.toFixed(1)}`}
 return `<path d="M${bx} ${by}L${x1} ${y1}Q${cx_} ${cy_} ${x2} ${y2}Z" fill="${col}"/><path d="${r}" stroke="${dk}" stroke-width=".7" opacity=".5" fill="none"/>`};
const fishSvg=(f,w=64,o={})=>{const id='f'+(gid++),sh=f.sh||'fish',sil=o.sil,shiny=o.shiny&&!sil,c1=shiny?mix(f.c1,'#ffd23f',.45):f.c1,c2=shiny?mix(f.c2,'#ffffff',.25):f.c2,dk=mix(c1,'#000000',.42),lt=mix(c1,'#ffffff',.62),body=BODY[sh]||BODY.fish,R=k=>hh(f.id*31+k);
 const fill=sil?'#0b1430':`url(#${id}g)`,F=sil?'#0b1430':`url(#${id}f)`,FD=sil?'#0b1430':mix(c2,'#000000',.4),[ex,ey]=EYE[sh]||[84,27];
 /* rabo */
 let tail;
 if(sh==='flat')tail=`<path d="M50 50Q54 60 46 64" stroke="${sil?FD:c2}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
 else if(sh==='long')tail=`<path d="M8 31L0 25L1 37Z" fill="${F}"/>`;
 else if(sh==='shark')tail=`<path d="M12 32L0 8L7 31L1 54Z" fill="${F}"/>`;
 else if(sh==='whale')tail=`<path d="M12 33L-2 18Q6 31 1 34L-2 48Z" fill="${F}"/>`;
 else if(sh==='tall'||sh==='puffer'||sh==='angler'||sh==='lion')tail=tailFan(18,31,3,16,-4,31,3,46,F,FD,8);
 else tail=tailFan(15,30,1,12,9,30,1,48,F,FD,8);
 /* barbatanas */
 let fins='';
 if(sh==='long')fins=`<path d="M22 27Q46 14 82 24" stroke="${F}" stroke-width="3.4" fill="none" opacity=".9"/><path d="M26 35Q50 44 78 35" stroke="${F}" stroke-width="2.4" fill="none" opacity=".8"/>`;
 else if(sh==='flat')fins='';
 else if(sh==='shark')fins=`<path d="M42 17L54 -1L63 17Z" fill="${F}"/><path d="M58 40L48 56L68 42Z" fill="${F}"/><path d="M26 22L30 16L34 22Z" fill="${F}"/>`;
 else if(sh==='whale')fins=`<path d="M50 48Q42 62 62 52Z" fill="${F}"/>`;
 else if(sh==='round')fins=fin(32,9,50,-12,72,8,F,FD,7)+fin(36,51,50,70,68,52,F,FD,6);
 else if(sh==='tall')fins=fin(24,14,46,-22,76,8,F,FD,9)+fin(24,46,46,80,76,52,F,FD,9);
 else if(sh==='puffer')fins=fin(42,6,52,-4,62,6,F,FD,4);
 else if(sh==='angler')fins=fin(40,10,50,0,60,9,F,FD,4)+fin(36,52,48,64,62,54,F,FD,5);
 else if(sh==='lion')fins=Array.from({length:10},(_,i)=>`<path d="M${28+i*5} 15L${22+i*5.4} ${-4+(i%2)*4}" stroke="${sil?FD:c2}" stroke-width="1.5" stroke-linecap="round"/>`).join('')+fin(28,15,40,-2,76,15,F,FD,2,.45)+fin(40,46,52,62,64,46,F,FD,5);
 else if(sh==='dragon')fins=`<path d="M28 15L34 1L40 12L46 -2L52 11L58 0L64 12L70 4L72 14Z" fill="${F}"/>`+fin(42,46,52,60,62,46,F,FD,5);
 else if(sh==='aro')fins=fin(16,26,20,14,34,22,F,FD,5)+fin(16,36,22,48,36,40,F,FD,5);
 else fins=fin(36,13,50,-4,68,13,F,FD,7)+fin(44,46,54,60,64,46,F,FD,5);
 /* desenhos do corpo */
 let pat='';
 if(!sil){
  if(f.pt===1)pat=[30,40,50,60,70].map((x,i)=>`<path d="M${x} 4Q${x-6} 30 ${x} 58" stroke="${c2}" stroke-width="${i%2?3:5}" fill="none" opacity=".6"/>`).join('');
  if(f.pt===2)pat=Array.from({length:14},(_,i)=>`<circle cx="${(24+R(i)*62).toFixed(1)}" cy="${(14+R(i+40)*32).toFixed(1)}" r="${(1.4+R(i+80)*2.2).toFixed(1)}" fill="${c2}" opacity=".85"/>`).join('');
  if(f.pt===3)pat=`<path d="M10 52L40 0L52 0L22 60Z" fill="#fff" opacity=".18"/><path d="M48 60L78 0L84 0L54 60Z" fill="#fff" opacity=".12"/><rect x="0" y="0" width="110" height="66" fill="url(#${id}i)" opacity=".55"/>`;
  if(f.pt===4)pat=Array.from({length:7},(_,i)=>`<ellipse cx="${(22+R(i)*66).toFixed(1)}" cy="${(14+R(i+20)*30).toFixed(1)}" rx="${(4+R(i+50)*7).toFixed(1)}" ry="${(2.5+R(i+70)*4).toFixed(1)}" transform="rotate(${(R(i+9)*90-45).toFixed(0)} ${(22+R(i)*66).toFixed(1)} ${(14+R(i+20)*30).toFixed(1)})" fill="${c2}" opacity=".6"/>`).join('');
  if(f.pt===5)pat=`<path d="M4 29Q50 23 98 28L98 33Q50 29 4 35Z" fill="${c2}" opacity=".85"/>`;
  if(f.pt===6)pat=`<circle cx="30" cy="28" r="6.5" fill="${dk}" opacity=".85"/><circle cx="30" cy="28" r="4.6" fill="${c2}"/><circle cx="30" cy="28" r="2" fill="#111"/>`;
  if(f.pt===7)pat=`<rect x="0" y="0" width="110" height="66" fill="url(#${id}t)"/>`;
  if(f.t===6)pat+=Array.from({length:18},(_,i)=>`<circle cx="${(18+R(i+100)*76).toFixed(1)}" cy="${(8+R(i+130)*44).toFixed(1)}" r="${(.4+R(i+160)*.9).toFixed(2)}" fill="#fff" opacity="${(.5+R(i+190)*.5).toFixed(2)}"/>`).join('');
  pat+=`<rect x="0" y="0" width="110" height="66" fill="url(#${id}s)" opacity="${sh==='shark'||sh==='whale'||sh==='long'||sh==='cat'?.12:.4}"/>`;
  pat+=`<path d="M20 31Q55 ${sh==='flat'?31:27} ${ex-6} ${ey+1}" stroke="${lt}" stroke-width="1" stroke-dasharray="1.5 2.5" fill="none" opacity=".55"/>`;
  pat+=`<ellipse cx="56" cy="${sh==='flat'?28:18}" rx="30" ry="5" fill="#fff" opacity=".22"/>`;
 }
 const tier=f.t;
 const aura=!sil&&tier>=3?`<ellipse cx="50" cy="30" rx="56" ry="36" fill="${c2}" opacity="${tier>=5?.55:.35}" filter="url(#${id}b)"/>`:'';
 const ring=!sil&&tier>=5?`<ellipse cx="50" cy="30" rx="52" ry="32" fill="none" stroke="${tier===6?'#fff':c2}" stroke-width=".8" stroke-dasharray="2 5" opacity=".7"/>`:'';
 const spk=!sil&&(tier>=4||shiny)?[[16,6],[88,4],[94,54],[22,56],[60,-2]].slice(0,tier>=5||shiny?5:4).map(([x,y])=>`<path d="M${x} ${y-4.5}l1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3z" fill="${shiny?'#fff6b0':'#fff8c0'}"/>`).join(''):'';
 let extra='';
 if(!sil){
  if(sh==='cat')extra=`<path d="M93 33q8 3 7 12M91 34q3 8-2 14M93 31q6-2 7-8" stroke="${dk}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
  else if(sh==='dragon')extra=`<path d="M93 31q10-6 6-16M92 33q10 4 6 16" stroke="${c2}" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M80 17l4-8 2 8z" fill="${c2}"/>`;
  else if(sh==='shark')extra=`<path d="M72 24v12M75 24v12M78 25v10" stroke="${dk}" stroke-width="1" opacity=".6"/><path d="M30 38Q60 44 92 33" stroke="${lt}" stroke-width="5" opacity=".35" fill="none"/>`;
  else if(sh==='whale')extra=`<path d="M50 44h34M52 48h28M54 52h20" stroke="${lt}" stroke-width="1" opacity=".7"/>`;
  else if(sh==='puffer')extra=Array.from({length:16},(_,i)=>{const a=-2.6+i*.33,x=54+Math.cos(a)*38,y=30+Math.sin(a)*25;return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(a)*5).toFixed(1)} ${(Math.sin(a)*5).toFixed(1)}" stroke="${dk}" stroke-width="1.3" stroke-linecap="round"/>`}).join('')+`<path d="M60 34q-8 6-4 12q8-3 4-12z" fill="${c2}" opacity=".8"/>`;
  else if(sh==='angler')extra=`<path d="M70 10Q76 -8 92 -2" stroke="${dk}" stroke-width="1.6" fill="none"/><circle cx="92" cy="0" r="6" fill="${c2}" opacity=".45" filter="url(#${id}b)"/><circle cx="92" cy="0" r="3" fill="${c2}"/><path d="M96 32l-3 3-2-3-3 3-2-3-3 3-2-3" stroke="#fff" stroke-width="1.1" fill="none"/>`;
  else if(sh==='lion')extra=`<path d="M60 32q-14 4-18 20M62 33q-8 10-6 24M64 33q0 10 6 20" stroke="${c2}" stroke-width="1.4" fill="none" opacity=".85"/>`;
  if(sh!=='flat'&&sh!=='long'&&sh!=='whale')extra+=`<path d="M${ex-9} ${ey-8}q-5 9 0 18" stroke="${dk}" stroke-width="1.4" fill="none" opacity=".7"/>`;
 }
 const pec=sil||sh==='flat'||sh==='long'||sh==='puffer'||sh==='lion'?'':fin(64,31,52,40,62,38,F,FD,4,.85);
 const eye=sh==='flat'?(sil?'':`<circle cx="42" cy="24" r="2.8" fill="#fff"/><circle cx="58" cy="24" r="2.8" fill="#fff"/><circle cx="42.4" cy="24" r="1.4" fill="#111"/><circle cx="58.4" cy="24" r="1.4" fill="#111"/>`):sil?'':(()=>{const r=sh==='long'?2.6:sh==='puffer'?5:sh==='angler'?3:3.8;return `<circle cx="${ex}" cy="${ey}" r="${r+.8}" fill="${dk}" opacity=".5"/><circle cx="${ex}" cy="${ey}" r="${r}" fill="${tier>=3?c2:'#f8f4e0'}"/><circle cx="${ex+.6}" cy="${ey}" r="${(r*.56).toFixed(2)}" fill="#111"/><circle cx="${ex+1.6}" cy="${ey-1.2}" r="${(r*.22).toFixed(2)}" fill="#fff"/>`})();
 const mouth=sil||sh==='flat'||sh==='angler'?'':`<path d="M${sh==='sword'?88:sh==='aro'?96:94} ${sh==='aro'?ey-1:ey+5}q-3 2-6 1" stroke="${dk}" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;
 const defs=`<defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${dk}"/><stop offset=".42" stop-color="${c1}"/><stop offset=".78" stop-color="${mix(c1,'#ffffff',.35)}"/><stop offset="1" stop-color="${lt}"/></linearGradient>
<linearGradient id="${id}f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c2}"/><stop offset="1" stop-color="${mix(c2,'#ffffff',.35)}" stop-opacity=".75"/></linearGradient>
<linearGradient id="${id}t" x1="0" y1="0" x2="1" y2="0"><stop offset=".35" stop-color="${c2}" stop-opacity="0"/><stop offset=".7" stop-color="${c2}" stop-opacity=".9"/></linearGradient>
<linearGradient id="${id}i" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c2}" stop-opacity="0"/><stop offset=".5" stop-color="${c2}" stop-opacity=".7"/><stop offset="1" stop-color="#ffffff" stop-opacity=".2"/></linearGradient>
<pattern id="${id}s" width="7" height="6" patternUnits="userSpaceOnUse"><path d="M0 3Q3.5 -1 7 3M-3.5 6Q0 2 3.5 6M3.5 6Q7 2 10.5 6" stroke="${dk}" stroke-width=".7" fill="none"/></pattern>
<clipPath id="${id}c"><path d="${body}"/></clipPath><filter id="${id}b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter></defs>`;
 const sheen=shiny?`<rect x="0" y="0" width="110" height="66" fill="url(#${id}i)" opacity=".5"/>`:'';
 return `<svg viewBox="-8 -14 116 92" width="${w}" height="${(w*92/116).toFixed(0)}" aria-hidden="true" class="${o.cls||''}">${defs}${aura}${ring}${tail}${fins}<path d="${body}" fill="${fill}"${sil?'':` stroke="${dk}" stroke-width=".8"`}/><g clip-path="url(#${id}c)">${pat}${sheen}</g>${pec}${extra}${eye}${mouth}${spk}</svg>`};
/* imagem pronta (data URL) para canvas, cesto e coleção: guarda em cache */
const urls={},imgs={};
const fishURL=(f,o={})=>{const k=f.id+(o.sil?'s':'')+(o.shiny?'b':'');return urls[k]||(urls[k]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(fishSvg(f,224,o).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ')))};
const fishImg=(f,shiny)=>{const k=f.id+(shiny?'b':'');if(!imgs[k]){const im=new Image();im.src=fishURL(f,{shiny});imgs[k]=im}return imgs[k]};
const fimg=(f,w,o={})=>`<img src="${fishURL(f,o)}" width="${w}" height="${Math.round(w*92/116)}" alt="" loading="lazy" decoding="async">`;
const price=(f,w,s)=>Math.max(1,Math.round(TIERS[f.t].b*(.7+.6*(w-f.a)/(f.b-f.a))*(s?3:1)));
/* ---- locais de pesca (fases): cada um tem cenário e peixes próprios ---- */
const WOOD=['#3a2414','#6b4628','#5e3d22','#2e1c0f'];
const LOCS=[
 {n:'Lago noturno',d:'Lua cheia, vaga-lumes e vitórias-régias.',need:0,cost:0,
  th:{sky:['#050a1c','#16245a','#2a3a7a'],body:'moon',bodyC:'#f4efd6',stars:1,cloud:'120,140,200',mt:['#121c4c','#0d1640'],tr:'pine',trc:'#081030',wa:['#1d3576','#12245a','#050a1e'],rip:'143,176,255',fog:'160,180,240',fx:[],fly:'255,236,140',pad:'lily',dock:WOOD,lamp:1,reed:'#071026',sc:'0,6,20',refl:'244,239,214'},
  fish:['Lambari','Tilápia','Carpa','Piaba','Acará','Peixe-sol','Barrigudinho','Cará-açu','Tetra-neon','Matrinxã','Piauçu','Acará-disco','Peixe-anjo','Truta-arco-íris','Koi dourada','Bagre-albino','Peixe-lanterna','Peixe-cristal','Espadarte lunar','Moreia-estelar','Peixe-fantasma','Rei do Lago','Carpa-dragão','Guardião das Águas','Serpente Celestial','Koi Imperial']},
 {n:'Rio da Mata',d:'Manhã de sol na floresta, borboletas e água verde.',need:8,cost:0,
  th:{sky:['#4fa8e8','#9fd6f2','#e4f4dc'],body:'sun',bodyC:'#fff3b8',stars:0,cloud:'255,255,255',mt:['#6aa878','#4a8a5a'],tr:'jungle',trc:'#2a6a40',wa:['#4aa090','#2f7a6a','#123a32'],rip:'225,255,240',fog:'235,250,240',fx:[],fly:'butter',pad:'leaf',dock:['#6b4a2a','#a07a4a','#8a6a3a','#4a3018'],lamp:0,reed:'#1f4a2a',sc:'10,40,30',refl:'255,250,220',day:1},
  fish:['Lambari','Piaba','Mandi','Bagre','Cascudo','Pacu','Jundiá','Curimbatá','Tucunaré','Pintado','Dourado','Pirarara','Tambaqui','Cachara','Bicuda','Aruanã','Pirambeba','Peixe-cachorro','Pirarucu','Arraia-de-fogo','Piranha-negra','Peixe-tigre','Arraia-pintada','Pirarucu-rubi','Aruanã-negro','Bagre-gigante','Aruanã-esmeralda','Tubarão-de-rio','Peixe-relâmpago','Leviatã-mirim']},
 {n:'Mar do pôr do sol',d:'Píer na praia, gaivotas e o sol se pondo no mar.',need:16,cost:300,
  th:{sky:['#2a1a4a','#c8506a','#ffb070'],body:'set',bodyC:'#ffb347',stars:.15,cloud:'255,150,130',mt:['#6a2a4a','#4a1a3a'],mh:.45,tr:'palm',trc:'#2a1020',wa:['#d0705a','#5a2a4a','#1a0a2a'],rip:'255,205,175',fog:'255,180,160',fx:['gulls'],fly:null,pad:'rock',dock:['#3a2414','#7a5030','#6b4628','#2e1c0f'],lamp:1,reed:null,sc:'30,10,30',refl:'255,200,120'},
  fish:['Sardinha','Corvina','Peixe-zebra','Baiacu-de-rio','Robalo','Salmão','Peixe-leão','Baiacu-pintado','Peixe-borboleta','Peixe-anjo','Peixe-mandarim','Baiacu-espinhoso','Peixe-dragão','Arraia-pintada','Arraia-manta','Tubarão-tigre','Peixe-coral','Peixe-leão real','Peixe-cometa','Leviatã-mirim','Peixe-sol Nascente']},
 {n:'Lago congelado',d:'Pesca no gelo debaixo da aurora boreal.',need:26,cost:700,
  th:{sky:['#02101c','#0a2a3a','#2a5a6a'],body:'moon',bodyC:'#e8f6ff',stars:.8,cloud:'170,200,225',mt:['#cfe6f2','#8ab8cc'],tr:'snow',trc:'#0a2030',wa:['#2a5a70','#123448','#041420'],rip:'200,240,255',fog:'200,230,250',fx:['aurora','snow'],aur:['124,255,170','100,220,255','170,140,255'],fly:null,pad:'ice',dock:['#5a8aa0','#b8dcea','#a4cce0','#3a6a80'],lamp:1,reed:null,sc:'0,20,30',refl:'220,240,255'},
  fish:['Carpa','Corvina','Mandi','Peixe-zebra','Truta-arco-íris','Salmão','Robalo','Esturjão','Peixe-cristal','Peixe-vidro','Bagre-albino','Peixe-aurora','Peixe-fantasma','Celacanto','Esturjão Ancião','Manta Aurora','Baleia das Estrelas']},
 {n:'Pântano das brumas',d:'Névoa, árvores secas e luzes verdes na água.',need:36,cost:1500,
  th:{sky:['#0a140a','#1a2a1a','#3a4a2a'],body:'moon',bodyC:'#d8e8a0',stars:.4,cloud:'90,110,80',mt:['#1a2a18','#121e10'],tr:'dead',trc:'#0a120a',wa:['#2a3a1a','#1a2610','#060a04'],rip:'160,200,120',fog:'140,170,120',fx:['mist'],fly:'160,255,120',pad:'lily',dock:['#2a1a0a','#4a3a20','#3e301a','#20140a'],lamp:1,reed:'#0a140a',sc:'0,10,0',refl:'216,232,160'},
  fish:['Traíra','Jundiá','Bagre','Cascudo','Tilápia','Barrigudinho','Pirarara','Cachara','Piauçu','Matrinxã','Enguia elétrica','Tamboril','Piranha-negra','Peixe-tigre','Bagre-gigante','Moreia-estelar','Leviatã-mirim','Fênix-d\'água','Hidra do Pântano']},
 {n:'Caverna abissal',d:'Um lago escondido sob a terra, com cristais que brilham.',need:48,cost:3000,
  th:{sky:['#05040a','#0a0818','#141030'],body:null,stars:0,cloud:null,mt:['#120e22','#0c0918'],tr:'cave',trc:'#07050e',wa:['#10204a','#081030','#02040c'],rip:'120,220,255',fog:'80,160,220',fx:['cave'],fly:'124,240,255',pad:'rock',dock:['#2a2a34','#4a4a58','#3e3e4a','#1a1a22'],lamp:1,reed:null,sc:'0,10,30',refl:'124,240,255'},
  fish:['Cascudo','Mandi','Tetra-neon','Peixe-zebra','Baiacu-pintado','Peixe-leão','Peixe-lanterna','Tamboril','Peixe-vidro','Enguia elétrica','Bagre-albino','Tamboril abissal','Celacanto','Moreia-estelar','Tamboril Rei','Guardião das Águas','Leviatã Abissal','Devorador de Estrelas']},
 {n:'Lago das Estrelas',d:'Um lago no meio do céu, com planetas e nebulosas.',need:60,cost:6000,
  th:{sky:['#0a0220','#2a0a5a','#6a2a8a'],body:'planet',bodyC:'#ffb0e0',stars:1,cloud:'200,120,255',mt:['#2a0a4a','#1a0636'],tr:'crystal',trc:'#7cf0ff',wa:['#4a1a7a','#1a0a4a','#05021a'],rip:'220,180,255',fog:'220,160,255',fx:['nebula','aurora'],aur:['255,120,220','120,200,255','180,255,200'],fly:'255,170,240',pad:'lotus',dock:['#2a1a4a','#5a3a8a','#4a2a7a','#1a0a3a'],lamp:1,reed:null,sc:'20,0,40',refl:'255,190,240'},
  fish:['Piaba','Tetra-neon','Lambari','Peixe-borboleta','Acará-disco','Peixe-cristal','Peixe-lanterna','Koi dourada','Peixe-aurora','Espadarte lunar','Peixe-fantasma','Peixe-cometa','Fênix-d\'água','Peixe-relâmpago','Serpente Celestial','Baleia das Estrelas','Koi Imperial','Peixe-sol Nascente','Nebulosa Viva','Dragão do Infinito','Devorador de Estrelas']}
];
LOCS.forEach(l=>{l.ids=new Set();l.fish.forEach(n=>{const f=FISH.find(x=>x.n===n);if(f)l.ids.add(f.id);else console.warn('Pesca: peixe não achado',n)});l.tc=TIERS.map((_,i)=>FISH.filter(f=>f.t===i&&l.ids.has(f.id)).length)});
const LOC=()=>LOCS[Math.max(0,Math.min(LOCS.length-1,FS.loc||0))];
const locsOf=f=>LOCS.filter(l=>l.ids.has(f.id));
const poolAt=(r,l)=>FISH.filter(f=>l.ids.has(f.id)&&f.a<=r.max);
const tierWs=r=>TIERS.map((t,i)=>t.w*Math.pow(1+r.luck,i*.9));
const wOf=(f,ws,l)=>ws[f.t]/(l.tc[f.t]||1);
const tierW=(r,l=LOC())=>{const ws=tierWs(r),out=TIERS.map(()=>0);poolAt(r,l).forEach(f=>out[f.t]+=wOf(f,ws,l));return out};
const pick=()=>{const r=rod(),l=LOC(),ws=tierWs(r),pool=poolAt(r,l);if(!pool.length)return FISH.filter(f=>l.ids.has(f.id)).sort((a,b)=>a.a-b.a)[0];const tot=pool.reduce((a,f)=>a+wOf(f,ws,l),0);let x=Math.random()*tot;
 for(const f of pool){x-=wOf(f,ws,l);if(x<=0)return f}return pool[0]};
const fishChance=(f,l=LOC())=>{const r=rod();if(!l.ids.has(f.id)||f.a>r.max)return 0;const ws=tierWs(r);return wOf(f,ws,l)/poolAt(r,l).reduce((a,x)=>a+wOf(x,ws,l),0)};
const fmtP=p=>p>=1?p.toFixed(0):p>=.1?p.toFixed(1):p>0?p.toFixed(2):'0';
/* formatos que brigam mais */
const SHB={long:.12,shark:.15,dragon:.15,sword:.1,aro:.06,angler:.05,whale:.08};
const diff=f=>Math.max(1,Math.min(10,Math.round(1+(TIERS[f.t].sp*(1+(SHB[f.sh]||0))-.7)/2.6*9)));
/* desenho da vara (muda com a vara e com o nível) */
const rodSvg=(i,lv,w=220)=>{const r=RODS[i],id='r'+(gid++),g=r.gl||(lv>=7?r.acc:null),wraps=lv>=4?[64,74,84].slice(0,lv>=6?3:lv>=5?2:1):[],guides=[84,112,138,162,182];
 return `<svg viewBox="0 0 210 44" width="${w}" height="${Math.round(w*44/210)}" aria-hidden="true"><defs><linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(r.hd,'#ffffff',.25)}"/><stop offset="1" stop-color="${mix(r.hd,'#000000',.3)}"/></linearGradient><linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(r.col,'#ffffff',.45)}"/><stop offset=".5" stop-color="${r.col}"/><stop offset="1" stop-color="${mix(r.col,'#000000',.35)}"/></linearGradient><filter id="${id}f" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="2.5"/></filter></defs>
 ${lv>=MAXLV?`<ellipse cx="110" cy="18" rx="100" ry="14" fill="${g||r.acc}" opacity=".25" filter="url(#${id}f)"/>`:''}
 ${g?`<path d="M58 16L200 16" stroke="${g}" stroke-width="5" opacity="${lv>=7?.6:.35}" filter="url(#${id}f)"/>`:''}
 <path d="M56 13.6L200 15.6L200 16.4L56 18.4Z" fill="url(#${id}b)"/>
 ${i===0?[90,124,158,188].map(x=>`<rect x="${x}" y="${14.4+(x-56)*.012}" width="2" height="${3.6-(x-56)*.02}" fill="${r.acc}"/>`).join(''):''}
 ${wraps.map(x=>`<rect x="${x}" y="13.4" width="4" height="5.2" rx="1" fill="${r.acc}"/>`).join('')}
 ${guides.map((x,k)=>`<path d="M${x} 17v3.5" stroke="#9aa" stroke-width=".9"/><circle cx="${x}" cy="${21.5}" r="${2-k*.25}" fill="none" stroke="${lv>=7?r.acc:'#ccd'}" stroke-width=".9"/>`).join('')}
 <rect x="4" y="11" width="42" height="10" rx="4" fill="url(#${id}h)"/>${[12,20,28,36].map(x=>`<path d="M${x} 11.5v9" stroke="#000" stroke-opacity=".18" stroke-width=".8"/>`).join('')}
 <rect x="44" y="12.5" width="14" height="7" rx="2" fill="${mix(r.acc,'#000000',.2)}"/><path d="M51 19v4" stroke="#777" stroke-width="2"/><circle cx="51" cy="29" r="7" fill="#4a4f5a" stroke="${r.acc}" stroke-width="2"/><circle cx="51" cy="29" r="2.4" fill="${r.acc}"/><path d="M51 29l6 5" stroke="#ccc" stroke-width="1.4"/><circle cx="57.5" cy="34.5" r="1.8" fill="#eee"/>
 ${lv>=7?`<circle cx="200" cy="16" r="3.5" fill="${g}" opacity=".9" filter="url(#${id}f)"/><circle cx="200" cy="16" r="1.4" fill="#fff"/>`:''}
 ${lv>=MAXLV?[[120,4],[160,30],[180,5],[96,30]].map(([x,y])=>`<path d="M${x} ${y-3.5}l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z" fill="#fff6b0"/>`).join(''):''}
 <path d="M200 16.4Q204 26 202 40" stroke="#dde" stroke-width=".6" fill="none" opacity=".7"/></svg>`};
const say=t=>{$('fmsg').textContent=t};
const hud=()=>{if(!$('frod'))return;const r=rod();$('frod').innerHTML=`${rodSvg(r.i,r.lv,74)}<span>${r.n} · Nv ${r.lv} · até ${r.max} kg</span>`;$('fbag').textContent=FS.bag.length+' no cesto';$('fdex').textContent=Object.keys(FS.dex).length+'/'+FISH.length;if($('fbask'))$('fbask').textContent='Cesto ('+FS.bag.length+')';const b=$('fbtn');b.textContent=st==='idle'?'Lançar':st==='wait'||st==='bite'?'Fisgar':st==='reel'?'Segure para puxar':st==='cast'?'...':'Lançar';b.classList.toggle('hot',st==='bite');if($("flname"))$("flname").textContent=LOC().n;api.coins()};
/* ---- personagem (aparência editável) ---- */
const SKINS=['#f6d7bd','#f1c7a3','#e0b088','#c68a5c','#9a6440','#6a4128'];
const COLS=['#e8432e','#ff7a1f','#ffd23f','#5cd67c','#16b3a6','#2f63c9','#7b5cc9','#ff6fa8','#f4efe6','#8a9aa8','#3d3a38','#232848','#1a1d33','#6b4628','#e6c27a'];
const HCOLS=['#2a1a10','#5a3a1a','#a0602a','#e6c27a','#d0382a','#e8e8e8','#2f63c9','#ff6fa8','#5cd67c'];
const HAIRS=[['curto','Curto'],['longo','Longo'],['cacheado','Cacheado'],['moicano','Moicano'],['coque','Coque'],['rabo','Rabo de cavalo'],['careca','Careca']];
const HATS=[['palha','Chapéu de palha'],['pescador','Pescador'],['bone','Boné'],['gorro','Gorro'],['nenhum','Sem chapéu'],['cartola','Cartola',300],['pirata','Pirata',800],['coroa','Coroa',1500]];
const TOPS=[['jaqueta','Jaqueta'],['colete','Colete de pesca'],['moletom','Moletom'],['havaiana','Camisa florida'],['macacao','Macacão']];
const FACES=[['nada','Nada'],['oculos','Óculos escuros'],['barba','Barba'],['bigode','Bigode'],['barbaoc','Barba e óculos']];
const NECKS=[['cachecol','Cachecol'],['nada','Nada'],['capa','Capa de herói',1000]];
const LOOK0={sk:'#f1c7a3',hr:'curto',hc:'#2a1a10',hat:'palha',htc:'#e6c27a',top:'jaqueta',tc:'#e8432e',pc:'#232848',bc:'#1a1d33',face:'nada',nk:'cachecol',nc:'#ffd23f'};
/* desenha o pescador de lado (olhando para a água). P: lean, cr (agachar), face, look, w (vento), st (passo). Devolve onde fica a mão da vara. */
const drawAngler=(g,px,py,P,L,t)=>{const cr=P.cr||0,br=Math.sin(t/900)*1.2*(1-cr*.5),hip=py-24+cr*7,sh=hip-26-br,hy=sh-12,lean=P.lean||0,c=Math.cos(lean),s=Math.sin(lean),w=P.w||0,st=P.st||0,
 RT=(x,y)=>{const dx=x-px,dy=y-py;return[px+dx*c-dy*s,py+dx*s+dy*c]},mac=L.top==='macacao',shirt=mac?L.pc:L.tc,pants=mac?L.tc:L.pc,dk=mix(L.tc,'#000000',.3),arm=mix(shirt,'#000000',.1),HC=L.hc;
 g.save();g.translate(px,py);g.rotate(lean);g.translate(-px,-py);g.lineCap='round';g.lineJoin='round';
 /* capa atrás do corpo */
 if(L.nk==='capa'){const fl=Math.sin(t/230)*3+Math.max(0,w)*7+(P.run||0)*6;g.fillStyle=L.nc;g.beginPath();g.moveTo(px-11,sh+3);g.quadraticCurveTo(px-24-fl*.5,hip-4,px-28-fl,py-4+Math.sin(t/170)*2);g.lineTo(px-12-fl*.4,py-2);g.quadraticCurveTo(px-4,hip,px+2,sh+3);g.fill();g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.moveTo(px-11,sh+3);g.quadraticCurveTo(px-18-fl*.3,hip,px-18-fl*.6,py-3);g.lineTo(px-12-fl*.4,py-2);g.quadraticCurveTo(px-4,hip,px-2,sh+3);g.fill()}
 /* pernas: dobram quando ele faz força */
 const km=(hip+py)/2,leg=(hx,kx,ky,fx)=>{g.strokeStyle=pants;g.lineWidth=8.5;g.beginPath();g.moveTo(hx,hip);g.lineTo(kx,ky);g.lineTo(fx,py-4);g.stroke();g.fillStyle=L.bc;g.beginPath();g.roundRect(fx-5,py-5,13,6,3);g.fill()};
 leg(px-5,px-7-cr*5,km+1,px-9-cr*7-st*.5);leg(px+5,px+8+cr*9,km-cr*3,px+8+cr*8+st*.4);
 /* tronco */
 g.fillStyle=mac?shirt:L.tc;g.beginPath();g.roundRect(px-15,sh,30,hip-sh+6,9);g.fill();
 if(mac){g.fillStyle=L.tc;g.beginPath();g.roundRect(px-13,sh+12,26,hip-sh-6,5);g.fill();g.strokeStyle=L.tc;g.lineWidth=3;g.beginPath();g.moveTo(px-9,sh+13);g.lineTo(px-7,sh+1);g.moveTo(px+9,sh+13);g.lineTo(px+7,sh+1);g.stroke();g.fillStyle='#ffd23f';g.beginPath();g.arc(px-8,sh+13,1.5,0,7);g.arc(px+8,sh+13,1.5,0,7);g.fill();g.fillStyle=mix(L.tc,'#000000',.2);g.fillRect(px-5,sh+16,10,6)}
 else if(L.top==='jaqueta'){g.strokeStyle=dk;g.lineWidth=1.3;g.beginPath();g.moveTo(px+7,sh+5);g.lineTo(px+7,hip+4);g.stroke();g.fillStyle=dk;g.beginPath();g.moveTo(px+2,sh);g.lineTo(px+8,sh+7);g.lineTo(px+12,sh);g.fill()}
 else if(L.top==='colete'){g.fillStyle=mix(L.tc,'#ffffff',.65);g.fillRect(px+6,sh+2,7,hip-sh);g.fillStyle=dk;[[px-11,sh+10],[px-1,sh+10],[px-11,sh+19],[px-1,sh+19]].forEach(([x,y])=>{g.beginPath();g.roundRect(x,y,8,6,1.5);g.fill()})}
 else if(L.top==='moletom'){g.fillStyle=dk;g.beginPath();g.ellipse(px-8,sh+3,9,6,-.3,0,7);g.fill();g.beginPath();g.roundRect(px-4,hip-10,16,8,3);g.fill();g.strokeStyle='#f4efe6';g.lineWidth=1;g.beginPath();g.moveTo(px+6,sh+3);g.lineTo(px+6,sh+11);g.moveTo(px+9,sh+3);g.lineTo(px+9,sh+10);g.stroke()}
 else if(L.top==='havaiana'){const fc=['#fff6b0','#ffffff',mix(L.tc,'#ffffff',.6)];[[px-9,sh+8],[px+3,sh+6],[px-3,sh+17],[px+9,sh+16],[px-10,sh+24],[px+4,sh+26]].forEach(([x,y],i)=>{g.fillStyle=fc[i%3];for(let a=0;a<5;a++){g.beginPath();g.arc(x+Math.cos(a*1.26)*2,y+Math.sin(a*1.26)*2,1.4,0,7);g.fill()}});g.fillStyle=dk;g.beginPath();g.moveTo(px+2,sh);g.lineTo(px+7,sh+8);g.lineTo(px+12,sh);g.fill()}
 g.fillStyle='rgba(0,0,0,.16)';g.fillRect(px-15,hip-4,30,4);
 /* cachecol ao vento */
 if(L.nk==='cachecol'){g.strokeStyle=L.nc;g.lineWidth=4;g.beginPath();g.moveTo(px-4,sh);for(let i=1;i<7;i++)g.lineTo(px-4-i*4.2,sh+1+i*1.6+Math.sin(t/170-i*.9)*(.6+i*.55)*(.6+Math.max(0,w)*.5+(P.run||0)));g.stroke();g.lineWidth=5;g.beginPath();g.moveTo(px-9,sh+1);g.lineTo(px+9,sh+1);g.stroke()}
 /* cabeça */
 g.save();g.translate(px,hy);g.rotate(P.look||0);
 if(L.hr==='longo'){g.fillStyle=HC;g.beginPath();g.moveTo(-10,-5);g.quadraticCurveTo(-17,8,-13,18+Math.sin(t/300));g.lineTo(-3,13);g.lineTo(2,-6);g.fill()}
 if(L.hr==='rabo'){g.strokeStyle=HC;g.lineWidth=5;g.beginPath();g.moveTo(-9,-5);g.quadraticCurveTo(-18-w*3,0+Math.sin(t/250)*2,-17-w*4-(P.run||0)*3,13);g.stroke()}
 g.fillStyle=L.sk;g.beginPath();g.arc(0,0,11,0,7);g.fill();g.fillStyle=mix(L.sk,'#000000',.12);g.beginPath();g.ellipse(-2,1,2.4,3.4,0,0,7);g.fill();
 const cap=()=>{g.fillStyle=HC;g.beginPath();g.arc(0,0,11.7,Math.PI*.78,Math.PI*1.9);g.quadraticCurveTo(3,-6,-5,-3);g.lineTo(-9,5);g.closePath();g.fill()};
 if(L.hr==='curto'||L.hr==='longo'||L.hr==='rabo'||L.hr==='coque')cap();
 if(L.hr==='coque'){g.fillStyle=HC;g.beginPath();g.arc(-8,-11,5,0,7);g.fill()}
 if(L.hr==='cacheado'){g.fillStyle=HC;for(let a=Math.PI*.7;a<=Math.PI*1.9;a+=.32){g.beginPath();g.arc(Math.cos(a)*10.5,Math.sin(a)*10.5,4.6,0,7);g.fill()}}
 if(L.hr==='moicano'&&L.hat==='nenhum'){g.fillStyle=HC;for(let i=0;i<5;i++){const x=-9+i*4;g.beginPath();g.moveTo(x-2.5,-9+Math.abs(i-2)*.8);g.lineTo(x+(w*1.5),-19+Math.abs(i-2)*1.6);g.lineTo(x+2.5,-9+Math.abs(i-2)*.8);g.fill()}}
 if(L.hr==='careca'){g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.ellipse(-2,-7,4,2,-.3,0,7);g.fill()}
 /* rosto */
 const f=P.face||'calm',ey=-1,ex=6,dkk='#2a1a10';g.fillStyle=dkk;g.strokeStyle=dkk;g.lineWidth=1.3;
 if(L.face==='barba'||L.face==='barbaoc'){g.fillStyle=HC;g.beginPath();g.moveTo(-5,1);g.quadraticCurveTo(-2,13,8,9);g.quadraticCurveTo(11,7,10.5,4);g.quadraticCurveTo(5,6,2,4);g.closePath();g.fill();g.fillStyle=dkk}
 if(f==='strain'){g.beginPath();g.moveTo(4,ey-2.4);g.lineTo(7.6,ey);g.lineTo(4,ey+2.2);g.stroke();g.beginPath();g.moveTo(3,ey-5);g.lineTo(8.5,ey-3.4);g.stroke();g.fillStyle='#fff';g.beginPath();g.roundRect(4,4.2,5.5,2.8,1);g.fill();g.stroke();g.fillStyle='rgba(255,90,90,.35)';g.beginPath();g.arc(4,3,2.4,0,7);g.fill()}
 else if(f==='surp'){g.fillStyle='#fff';g.beginPath();g.arc(ex,ey,2.4,0,7);g.fill();g.fillStyle=dkk;g.beginPath();g.arc(ex+.5,ey,1.2,0,7);g.fill();g.beginPath();g.arc(7.2,5.4,1.8,0,7);g.fill();g.beginPath();g.moveTo(3.5,ey-5);g.lineTo(8.5,ey-5.6);g.stroke()}
 else if(f==='happy'){g.beginPath();g.arc(ex,ey+.8,2,Math.PI*1.1,Math.PI*1.9);g.stroke();g.beginPath();g.arc(6,3.6,3.2,.1,Math.PI-.3);g.fill();g.fillStyle='rgba(255,90,90,.35)';g.beginPath();g.arc(3.5,3,2.4,0,7);g.fill()}
 else if(f==='sad'){g.beginPath();g.arc(ex,ey+.5,1.3,0,7);g.fill();g.beginPath();g.moveTo(3.5,ey-4.4);g.lineTo(8.5,ey-2.6);g.stroke();g.beginPath();g.arc(6.4,7.4,2.4,Math.PI*1.15,Math.PI*1.9);g.stroke();g.fillStyle='rgba(150,200,255,.9)';g.beginPath();g.ellipse(5,3+(t/40%6),1,1.6,0,0,7);g.fill()}
 else{if(f==='focus'){g.beginPath();g.moveTo(3.5,ey-4);g.lineTo(8.5,ey-3.4);g.stroke()}if((t%4200)<120)g.fillRect(4,ey-.6,4,1.2);else{g.beginPath();g.arc(ex,ey,1.4,0,7);g.fill()}g.beginPath();g.moveTo(4,5);g.quadraticCurveTo(6.5,6.4,9,4.6);g.stroke()}
 if(L.face==='bigode'){g.fillStyle=HC;g.beginPath();g.ellipse(7.5,3.2,3.4,1.4,-.1,0,7);g.fill()}
 if(L.face==='oculos'||L.face==='barbaoc'){g.fillStyle='#111';g.beginPath();g.roundRect(2.6,-3.6,8,4.4,2);g.fill();g.fillStyle='rgba(255,255,255,.35)';g.fillRect(4,-3,2.5,1);g.strokeStyle='#111';g.lineWidth=1.1;g.beginPath();g.moveTo(2.8,-2);g.lineTo(-4,-2.6);g.stroke()}
 /* chapéu */
 const hc=L.htc,hd=mix(hc,'#000000',.25);
 if(L.hat==='palha'){g.fillStyle=hc;g.beginPath();g.ellipse(0,-6,17,5,0,0,7);g.fill();g.beginPath();g.ellipse(0,-10,9,7,0,Math.PI,0);g.fill();g.fillStyle=hd;g.fillRect(-9,-8,18,2.5)}
 else if(L.hat==='pescador'){g.fillStyle=hc;g.beginPath();g.moveTo(-9,-6);g.lineTo(-7,-16);g.quadraticCurveTo(0,-19,7,-16);g.lineTo(9,-6);g.fill();g.fillStyle=hd;g.beginPath();g.moveTo(-15,-3);g.quadraticCurveTo(0,-9,15,-3);g.quadraticCurveTo(0,-6,-15,-3);g.fill();g.fillRect(-8,-9,16,2)}
 else if(L.hat==='bone'){g.fillStyle=hc;g.beginPath();g.arc(0,-4,11.3,Math.PI,0);g.fill();g.fillStyle=hd;g.beginPath();g.ellipse(11,-4,9,2.4,.05,0,7);g.fill();g.beginPath();g.arc(0,-15,1.6,0,7);g.fill()}
 else if(L.hat==='gorro'){g.fillStyle=hc;g.beginPath();g.arc(0,-3,11.8,Math.PI,0);g.fill();g.fillStyle=hd;g.beginPath();g.roundRect(-12,-6,24,5,2);g.fill();g.fillStyle='#f4efe6';g.beginPath();g.arc(-2+Math.sin(t/300)*1.2,-16,3.6,0,7);g.fill()}
 else if(L.hat==='cartola'){g.fillStyle='#16161c';g.beginPath();g.ellipse(0,-7,14,3,0,0,7);g.fill();g.fillRect(-8,-27,16,20);g.fillStyle=hc;g.fillRect(-8,-12,16,3)}
 else if(L.hat==='pirata'){g.fillStyle='#16161c';g.beginPath();g.moveTo(-16,-5);g.quadraticCurveTo(-6,-27,0,-22);g.quadraticCurveTo(6,-27,16,-5);g.quadraticCurveTo(0,-11,-16,-5);g.fill();g.strokeStyle='#ffd23f';g.lineWidth=1.2;g.beginPath();g.moveTo(-15,-5.5);g.quadraticCurveTo(0,-11.5,15,-5.5);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(0,-14,2.4,0,7);g.fill();g.fillRect(-1.6,-12.6,3.2,2)}
 else if(L.hat==='coroa'){g.fillStyle='#ffd23f';g.beginPath();g.moveTo(-9,-7);g.lineTo(-10,-17);g.lineTo(-5,-12);g.lineTo(0,-19);g.lineTo(5,-12);g.lineTo(10,-17);g.lineTo(9,-7);g.closePath();g.fill();g.fillStyle='#e5321f';g.beginPath();g.arc(0,-10,1.8,0,7);g.fill();g.fillStyle='#4fa3ff';g.beginPath();g.arc(-5.5,-9.5,1.3,0,7);g.arc(5.5,-9.5,1.3,0,7);g.fill();const sp=Math.abs(Math.sin(t/400));g.fillStyle=`rgba(255,255,220,${sp})`;g.fillRect(-.5,-23,1,4);g.fillRect(-2,-21.5,4,1)}
 g.restore();
 /* braço da vara */
 g.strokeStyle=arm;g.lineWidth=6;g.beginPath();g.moveTo(px+2,sh+2);g.quadraticCurveTo(px+12,sh+2,px+12,hip-14);g.stroke();
 g.restore();
 return{hand:RT(px+12,hip-14),sho:RT(px-5,sh+6),head:RT(px,hy),arm,sk:L.sk}};
/* braço de trás (gira a manivela) e as mãos */
const drawHands=(g,A,rx,ry,ra,crank)=>{const hx=crank?rx+Math.cos(ra)*5:rx-1,hy=crank?ry+Math.sin(ra)*5:ry+3,[sx,sy]=A.sho;g.lineCap='round';g.strokeStyle=A.arm;g.lineWidth=5.5;g.beginPath();g.moveTo(sx,sy);g.quadraticCurveTo((sx+hx)/2-3,Math.max(sy,hy)+9,hx,hy);g.stroke();g.fillStyle=A.sk;g.beginPath();g.arc(hx,hy,3.4,0,7);g.fill();g.beginPath();g.arc(A.hand[0],A.hand[1],4,0,7);g.fill()};
/* ---- cena ---- */
let TH=LOCS[0].th,built=false,snow=[],gulls=[],mists=[],stal=[],crys=[],dripsC=[],NEB=null,banner=null,mood=null,leanV=0,crS=0;
const fight={tug:0,run:0,runT:0,stepX:0,stepV:0,strain:0,dir:1,brk:null,brkNext:0,x0:0,y0:0};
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
const cloudSpr=(w,h,seed,tint='120,140,200',hi='244,239,214')=>{const c=document.createElement('canvas');c.width=Math.max(1,w);c.height=Math.max(1,h);const g=c.getContext('2d');for(let i=0;i<9;i++){const x=w*(.15+hash(seed+i)*.7),y=h*(.45+hash(seed+i*3)*.25),r=h*(.22+hash(seed+i*7)*.25),rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,`rgba(${tint},.55)`);rg.addColorStop(1,`rgba(${tint},0)`);g.fillStyle=rg;g.fillRect(0,0,w,h)}
 const lg=g.createLinearGradient(0,0,0,h);lg.addColorStop(0,`rgba(${hi},.35)`);lg.addColorStop(.5,`rgba(${hi},0)`);g.globalCompositeOperation='source-atop';g.fillStyle=lg;g.fillRect(0,0,w,h);return c};
const fx=k=>TH.fx.includes(k);
const buildScene=()=>{const th=TH;built=true;if(!SPR)SPR={fly:glowSpr(14,'255,236,140'),led:glowSpr(10,'124,255,170'),lan:glowSpr(64,'255,190,90')};SPR.th=glowSpr(14,th.fly&&th.fly!=='butter'?th.fly:'255,236,140');SPR.cr=glowSpr(24,th.refl);
 const hz=HZ();clouds=th.cloud?Array.from({length:5},(_,i)=>{const w=LW*(.35+hash(i+3)*.3),h=w*.32;return{img:cloudSpr(Math.round(w),Math.round(h),i*11,th.cloud,th.day?'255,255,255':'244,239,214'),x:hash(i)*LW,y:hz*(.08+hash(i+9)*.5),w,h,v:4+hash(i+5)*7,a:th.day?.85:.5+hash(i+2)*.4}}):[];
 reeds=[];if(th.reed)for(let i=0;i<22;i++){const side=i%2,x=side?LW-hash(i)*LW*.17:hash(i)*LW*.17,h=LH*(.1+hash(i+40)*.14);reeds.push({x,h,ph:hash(i+7)*6,cat:hash(i+3)>.55,k:.6+hash(i+5)*.6})}
 pads=[[.1,.62],[.2,.78],[.86,.58],[.78,.72],[.92,.8],[.06,.5]].map(([x,y],i)=>({x:LW*x,y:hz+(LH*.84-hz)*y,r:10+hash(i+20)*9,ph:hash(i)*6,fl:th.pad==='lotus'||i%2===0,rot:hash(i+4)*6}));
 if(th.pad==='leaf')pads=Array.from({length:8},(_,i)=>({x:hash(i+80)*LW,y:hz+20+hash(i+81)*(LH*.84-hz-40),r:5+hash(i+82)*4,ph:hash(i+83)*6,rot:hash(i+84)*6,c:i%3?'#3c8a3a':'#d0a23a'}));
 school=Array.from({length:7},(_,i)=>({x:hash(i+60)*LW,y:hz+30+hash(i+61)*(LH*.84-hz-60),v:(hash(i+62)>.5?1:-1)*(10+hash(i+63)*16),len:8+hash(i+64)*8,ph:hash(i+65)*6,a:.08+hash(i+66)*.1}));
 snow=fx('snow')?Array.from({length:80},(_,i)=>({x:hash(i+200)*LW,y:hash(i+300)*LH,r:.6+hash(i+400)*1.8,v:14+hash(i+500)*26,ph:hash(i+600)*6})):[];
 gulls=fx('gulls')?Array.from({length:4},(_,i)=>({x:hash(i+700)*LW,y:hz*(.2+hash(i+701)*.5),v:(12+hash(i+702)*16)*(i%2?1:-1),s:.7+hash(i+703)*.6,ph:hash(i+704)*6})):[];
 mists=fx('mist')?Array.from({length:5},(_,i)=>{const w=LW*(.6+hash(i+800)*.5),h=w*.22;return{img:cloudSpr(Math.round(w),Math.round(h),i*17+5,th.fog,th.fog),x:hash(i+801)*LW-w/2,y:hz-h*.4+hash(i+802)*(LH*.5),w,h,v:(5+hash(i+803)*8)*(i%2?1:-1)}}):[];
 stal=fx('cave')?Array.from({length:16},(_,i)=>({x:(i+hash(i+900)*.8)*LW/15,len:hz*(.06+hash(i+901)*.16),w:6+hash(i+902)*10})):[];
 crys=fx('cave')||th.tr==='crystal'?Array.from({length:12},(_,i)=>({x:hash(i+950)*LW,h:12+hash(i+951)*34,c:i%3===0?'255,124,220':i%3===1?'124,240,255':'170,140,255',ph:hash(i+952)*6})):[];
 dripsC=[];
 if(fx('nebula')){const c=document.createElement('canvas'),W=320,H=160;c.width=W;c.height=H;const g=c.getContext('2d');[['255,90,200',.3,.5,70],['90,160,255',.62,.35,80],['170,90,255',.45,.7,60],['255,170,120',.8,.6,40],['120,255,220',.15,.3,45]].forEach(([col,x,y,r])=>{const rg=g.createRadialGradient(W*x,H*y,0,W*x,H*y,r);rg.addColorStop(0,`rgba(${col},.45)`);rg.addColorStop(1,`rgba(${col},0)`);g.fillStyle=rg;g.fillRect(0,0,W,H)});NEB=c}
 moths=Array.from({length:3},(_,i)=>({ph:i*2.1,r:10+i*5,sp:2.2+i*.7}));rope=[]};
/* silhueta de peixe com o rabo abanando */
const sil=(x,y,ang,len,alpha,t,col='0,8,25',sp=110)=>{const wag=Math.sin(t/sp)*.5;cx.save();cx.translate(x,y);cx.rotate(ang);cx.fillStyle=`rgba(${col},${alpha})`;cx.beginPath();cx.ellipse(0,0,len,len*.34,0,0,7);cx.fill();
 cx.save();cx.translate(-len*.85,0);cx.rotate(wag);cx.beginPath();cx.moveTo(0,0);cx.quadraticCurveTo(-len*.3,-len*.1,-len*.6,-len*.42);cx.quadraticCurveTo(-len*.45,0,-len*.6,len*.42);cx.quadraticCurveTo(-len*.3,len*.1,0,0);cx.fill();cx.restore();cx.restore()};
const aurora=(t,hz,cols)=>{cx.save();cx.globalCompositeOperation='lighter';for(let b=0;b<3;b++){const base=hz*(.2+b*.13),col=cols[b%cols.length],gr=cx.createLinearGradient(0,base-70,0,base+20);gr.addColorStop(0,`rgba(${col},0)`);gr.addColorStop(.75,`rgba(${col},${.2-b*.04})`);gr.addColorStop(1,`rgba(${col},0)`);cx.fillStyle=gr;
 const Y=x=>base+Math.sin(x/LW*5+t/2400+b*2)*14+Math.sin(x/LW*13-t/1700+b)*6;cx.beginPath();cx.moveTo(-10,Y(-10)-60);for(let x=-10;x<=LW+10;x+=LW/24)cx.lineTo(x,Y(x)-60-Math.sin(x/LW*7+t/3000+b)*18);for(let x=LW+10;x>=-10;x-=LW/24)cx.lineTo(x,Y(x)+20);cx.fill()}cx.restore()};
/* árvores/formas do horizonte de cada lugar */
const horizon=(th,t,w,hz)=>{const tc=th.trc;
 if(th.tr==='pine'||th.tr==='snow'){for(let i=0;i<13;i++){const x=i*LW/12+(i%3)*4,h=14+((i*37)%20),sw=(w*1.6+Math.sin(t/1100+i)*.6)*(h/30);cx.fillStyle=tc;cx.beginPath();cx.moveTo(x-9,hz);cx.quadraticCurveTo(x-3+sw*.4,hz-h*.6,x+sw,hz-h-10);cx.quadraticCurveTo(x+3+sw*.4,hz-h*.6,x+9,hz);cx.fill();
  if(th.tr==='snow'){cx.fillStyle='#e8f6ff';cx.beginPath();cx.moveTo(x-4+sw*.6,hz-h*.55);cx.quadraticCurveTo(x+sw*.8,hz-h*.8,x+sw,hz-h-10);cx.quadraticCurveTo(x+sw*.9,hz-h*.75,x+4+sw*.6,hz-h*.5);cx.fill()}}
  if(th.tr==='snow'){cx.fillStyle='#dceef8';cx.beginPath();cx.moveTo(0,hz);for(let x=0;x<=LW;x+=LW/20)cx.lineTo(x,hz-3-2*Math.sin(x/30));cx.lineTo(LW,hz);cx.fill()}}
 else if(th.tr==='jungle'){for(let row=0;row<2;row++){cx.fillStyle=row?tc:mix(tc,th.sky[2],.35);for(let i=0;i<12;i++){const x=i*LW/11+(row?14:0)+(i%3)*6,h=(row?24:34)+((i*29)%20),sw=(w*1.2+Math.sin(t/1300+i+row)*.5)*(h/40),r=8+((i*13)%6);cx.fillRect(x-1.5,hz-h*.7,3,h*.7);cx.beginPath();cx.arc(x+sw,hz-h,r+3,0,7);cx.arc(x-8+sw*.8,hz-h*.72,r,0,7);cx.arc(x+8+sw*.8,hz-h*.75,r,0,7);cx.fill()}}}
 else if(th.tr==='palm'){cx.fillStyle=tc;cx.beginPath();cx.ellipse(LW*.1,hz+2,LW*.16,10,0,Math.PI,0);cx.ellipse(LW*.92,hz+2,LW*.12,8,0,Math.PI,0);cx.fill();
  [[.05,60,1],[.13,48,-1],[.18,38,1],[.9,52,-1],[.95,40,1]].forEach(([fx_,h,d],i)=>{const x=LW*fx_,sw=(w*2+Math.sin(t/1200+i)*.8)*(h/50),tx=x+d*10+sw,ty=hz-h;cx.strokeStyle=tc;cx.lineWidth=3;cx.beginPath();cx.moveTo(x,hz);cx.quadraticCurveTo(x+d*2,hz-h*.5,tx,ty);cx.stroke();cx.lineWidth=2.2;for(let k=0;k<6;k++){const a=-Math.PI/2+(k-2.5)*.55+Math.sin(t/700+k+i)*.08+w*.1,L=16+(k%2)*5;cx.beginPath();cx.moveTo(tx,ty);cx.quadraticCurveTo(tx+Math.cos(a)*L*.6,ty+Math.sin(a)*L*.6-4,tx+Math.cos(a)*L,ty+Math.sin(a)*L+8);cx.stroke()}})}
 else if(th.tr==='dead'){cx.strokeStyle=tc;for(let i=0;i<8;i++){const x=(i+.3+hash(i+30)*.4)*LW/8,h=26+hash(i+31)*34,sw=Math.sin(t/1600+i)*1.2+w*.8;cx.lineWidth=3;cx.beginPath();cx.moveTo(x,hz);cx.lineTo(x+sw,hz-h);cx.stroke();cx.lineWidth=1.4;for(let k=0;k<3;k++){const yy=hz-h*(.45+k*.18),d=k%2?1:-1;cx.beginPath();cx.moveTo(x+sw*(.45+k*.18),yy);cx.quadraticCurveTo(x+d*8+sw,yy-6,x+d*14+sw,yy-12-hash(i+k)*6);cx.stroke()}cx.strokeStyle='rgba(90,120,70,.5)';cx.lineWidth=1;cx.beginPath();cx.moveTo(x+sw*.7,hz-h*.7);cx.lineTo(x+sw*.7+Math.sin(t/900+i)*2,hz-h*.7+14);cx.stroke();cx.strokeStyle=tc}}
 else if(th.tr==='cave'){cx.fillStyle=tc;for(let i=0;i<14;i++){const x=(i+hash(i+40)*.6)*LW/13,h=10+hash(i+41)*30,wd=5+hash(i+42)*8;cx.beginPath();cx.moveTo(x-wd,hz);cx.lineTo(x,hz-h);cx.lineTo(x+wd,hz);cx.fill()}}
 if(crys.length&&(th.tr==='crystal'||th.tr==='cave')){for(const c of crys){const p=.6+.4*Math.sin(t/900+c.ph),x=c.x,h=th.tr==='crystal'?c.h:c.h*.5;cx.globalAlpha=.5*p;cx.drawImage(SPR.th,x-h*.6,hz-h*.9,h*1.2,h*1.2);cx.globalAlpha=1;cx.fillStyle=`rgba(${c.c},${.55+.3*p})`;cx.beginPath();cx.moveTo(x-4,hz);cx.lineTo(x-1,hz-h);cx.lineTo(x+4,hz-h*.7);cx.lineTo(x+5,hz);cx.fill();cx.fillStyle='rgba(255,255,255,.35)';cx.beginPath();cx.moveTo(x-1,hz-h);cx.lineTo(x+1,hz-h*.2);cx.lineTo(x-2.5,hz);cx.fill()}}};
const frame=t=>{if(LW<20||LH<20){if(cv&&cv.clientWidth>=20)size();raf=requestAnimationFrame(frame);return}const dt=Math.min(.05,(t-last)/1000||0);last=t;const now=performance.now(),th=TH,hz=HZ(),bd=th.body,mr0=Math.max(14,Math.min(LW,LH)*.05),mr=mr0*(bd==='set'?1.9:bd==='sun'?1.1:bd==='planet'?1.3:1),mx=bd==='set'?LW*.62:LW*.76,my=bd==='set'?hz-mr*.35:LH*.14,w=WIND(t),wb=LH*.84;
 if(!built)buildScene();
 cx.save();if(shake>.2){cx.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);shake*=Math.pow(.02,dt)}else shake=0;
 /* céu */
 let g=cx.createLinearGradient(0,0,0,hz);g.addColorStop(0,th.sky[0]);g.addColorStop(.7,th.sky[1]);g.addColorStop(1,th.sky[2]);cx.fillStyle=g;cx.fillRect(-10,-10,LW+20,hz+10);
 if(th.stars){for(const s of stars){cx.globalAlpha=th.stars*(.3+.7*Math.pow(Math.abs(Math.sin(t/1400+s.ph)),2));cx.fillStyle='#eef2ff';cx.fillRect(s.x,s.y,s.r,s.r)}cx.globalAlpha=1}
 if(NEB&&fx('nebula')){cx.globalAlpha=.9;cx.drawImage(NEB,-LW*.1+Math.sin(t/9000)*12,-hz*.05,LW*1.2,hz*1.05);cx.globalAlpha=1}
 if(fx('aurora'))aurora(t,hz,th.aur||['124,255,170','124,200,255','200,124,255']);
 if(th.stars>.5){if(!shoot&&Math.random()<dt*.06)shoot={x:Math.random()*LW*.6,y:Math.random()*hz*.3,k:0,s:.3+Math.random()*.3};
  if(shoot){shoot.k+=dt*1.4;const k=shoot.k,len=70+k*40,x=shoot.x+E3(k)*LW*.45,y=shoot.y+E3(k)*LW*.45*shoot.s,gr=cx.createLinearGradient(x,y,x-len,y-len*shoot.s),a=Math.sin(Math.min(1,k)*Math.PI);gr.addColorStop(0,`rgba(255,255,255,${a})`);gr.addColorStop(1,'rgba(255,255,255,0)');cx.strokeStyle=gr;cx.lineWidth=1.6;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x-len,y-len*shoot.s);cx.stroke();if(k>=1)shoot=null}}
 /* lua, sol, sol se pondo ou planeta */
 if(bd){const hr=mr*(bd==='sun'?4.2:bd==='set'?3:3.4)*(1+.05*Math.sin(t/1900)),[r0,g0,b0]=hx(th.bodyC),mg=cx.createRadialGradient(mx,my,mr*.8,mx,my,hr);mg.addColorStop(0,`rgba(${r0},${g0},${b0},${bd==='sun'?.55:.4})`);mg.addColorStop(1,`rgba(${r0},${g0},${b0},0)`);cx.fillStyle=mg;cx.beginPath();cx.arc(mx,my,hr,0,7);cx.fill();
  if(bd==='planet'){cx.save();cx.translate(mx,my);cx.rotate(-.35);cx.strokeStyle='rgba(255,220,250,.7)';cx.lineWidth=3;cx.beginPath();cx.ellipse(0,0,mr*1.9,mr*.45,0,Math.PI,0);cx.stroke();const pg=cx.createLinearGradient(0,-mr,0,mr);pg.addColorStop(0,'#ffd0f0');pg.addColorStop(1,'#7b3cc9');cx.fillStyle=pg;cx.beginPath();cx.arc(0,0,mr,0,7);cx.fill();cx.fillStyle='rgba(255,255,255,.15)';cx.fillRect(-mr,-mr*.3,mr*2,mr*.18);cx.fillRect(-mr,mr*.15,mr*2,mr*.12);cx.beginPath();cx.ellipse(0,0,mr*1.9,mr*.45,0,0,Math.PI);cx.stroke();cx.restore();cx.fillStyle='#bfe8ff';cx.beginPath();cx.arc(mx-mr*2.6,my+mr*.9,mr*.25,0,7);cx.fill()}
  else if(bd==='set'){const sg=cx.createLinearGradient(0,my-mr,0,my+mr);sg.addColorStop(0,'#fff2b0');sg.addColorStop(1,th.bodyC);cx.fillStyle=sg;cx.beginPath();cx.arc(mx,my,mr,0,7);cx.fill();cx.fillStyle=th.sky[2];cx.globalAlpha=.55;for(let i=0;i<3;i++)cx.fillRect(mx-mr*1.3,my+mr*(.05+i*.22),mr*2.6,1.5+i);cx.globalAlpha=1}
  else{cx.fillStyle=th.bodyC;cx.beginPath();cx.arc(mx,my,mr,0,7);cx.fill();if(bd==='moon'){cx.fillStyle='rgba(0,0,0,.12)';cx.beginPath();cx.arc(mx-mr*.3,my-mr*.2,mr*.18,0,7);cx.arc(mx+mr*.25,my+mr*.3,mr*.12,0,7);cx.fill()}}}
 /* nuvens passando (parallax) */
 for(const c of clouds){c.x+=c.v*(1+w*.35)*dt;if(c.x>LW+10)c.x=-c.w-10;cx.globalAlpha=c.a;cx.drawImage(c.img,c.x,c.y,c.w,c.h)}cx.globalAlpha=1;
 /* gaivotas */
 cx.strokeStyle='#2a1020';cx.lineWidth=1.6;cx.lineCap='round';for(const b of gulls){b.x+=b.v*dt;if(b.x>LW+30)b.x=-30;if(b.x<-30)b.x=LW+30;const f=Math.sin(t/160+b.ph)*5*b.s,y=b.y+Math.sin(t/1300+b.ph)*6,s=8*b.s;cx.beginPath();cx.moveTo(b.x-s,y-f);cx.quadraticCurveTo(b.x-s*.4,y-f*.4-3,b.x,y);cx.quadraticCurveTo(b.x+s*.4,y-f*.4-3,b.x+s,y-f);cx.stroke()}
 /* montanhas em duas camadas */
 const mh=th.mh||1;cx.fillStyle=th.mt[0];cx.beginPath();cx.moveTo(0,hz);for(let x=0;x<=LW;x+=LW/16)cx.lineTo(x,hz-(38+22*Math.sin(x/LW*4+2.2)+8*Math.sin(x/LW*13))*mh);cx.lineTo(LW,hz);cx.fill();
 if(th.tr==='snow'){cx.fillStyle='rgba(255,255,255,.55)';cx.beginPath();cx.moveTo(0,hz-30*mh);for(let x=0;x<=LW;x+=LW/16)cx.lineTo(x,hz-(38+22*Math.sin(x/LW*4+2.2)+8*Math.sin(x/LW*13))*mh);for(let x=LW;x>=0;x-=LW/16)cx.lineTo(x,hz-(30+18*Math.sin(x/LW*4+2.2))*mh);cx.fill()}
 cx.fillStyle=th.mt[1];cx.beginPath();cx.moveTo(0,hz);for(let x=0;x<=LW;x+=LW/10)cx.lineTo(x,hz-(22+16*Math.sin(x/LW*6+1)+6*Math.sin(x/LW*17))*mh);cx.lineTo(LW,hz);cx.fill();
 horizon(th,t,w,hz);
 /* teto da caverna com estalactites e cristais */
 if(stal.length){const cy0=hz*.3,cg=cx.createLinearGradient(0,0,0,cy0+20);cg.addColorStop(0,'#0e0b1c');cg.addColorStop(1,'#2e2748');cx.fillStyle=cg;cx.beginPath();cx.moveTo(-10,-10);cx.lineTo(LW+10,-10);for(let x=LW+10;x>=-10;x-=LW/20)cx.lineTo(x,cy0+Math.sin(x/37)*8+Math.sin(x/13)*4);cx.fill();
  for(const s of stal){cx.beginPath();cx.moveTo(s.x-s.w,cy0);cx.lineTo(s.x,cy0+s.len);cx.lineTo(s.x+s.w,cy0);cx.fill();cx.strokeStyle='rgba(150,130,220,.3)';cx.lineWidth=1;cx.beginPath();cx.moveTo(s.x-s.w*.6,cy0+2);cx.lineTo(s.x,cy0+s.len);cx.stroke()}
  for(let i=0;i<crys.length;i+=2){const c=crys[i],x=c.x,y=cy0+4,p=.6+.4*Math.sin(t/700+c.ph);cx.globalAlpha=.6*p;cx.drawImage(SPR.th,x-16,y-10,32,32);cx.globalAlpha=1;cx.fillStyle=`rgba(${c.c},${.6+.3*p})`;cx.beginPath();cx.moveTo(x-4,y-4);cx.lineTo(x,y+10+c.h*.2);cx.lineTo(x+4,y-4);cx.fill()}
  if(Math.random()<dt*1.4&&stal.length){const s=stal[Math.floor(Math.random()*stal.length)];dripsC.push({x:s.x,y:cy0+s.len,vy:0,ty:hz+10+Math.random()*(LH*.4)})}
  dripsC=dripsC.filter(d=>{d.vy+=500*dt;d.y+=d.vy*dt;if(d.y>=d.ty){rips.push({x:d.x,y:d.ty,r:2,a:.6});return false}cx.fillStyle='rgba(150,230,255,.8)';cx.fillRect(d.x-.8,d.y,1.6,4);return true})}
 /* água */
 g=cx.createLinearGradient(0,hz,0,LH);g.addColorStop(0,th.wa[0]);g.addColorStop(.35,th.wa[1]);g.addColorStop(1,th.wa[2]);cx.fillStyle=g;cx.fillRect(-10,hz,LW+20,LH-hz+10);
 /* névoa na linha do horizonte */
 const fa=.1+.05*Math.sin(t/3100);g=cx.createLinearGradient(0,hz-24,0,hz+40);g.addColorStop(0,`rgba(${th.fog},0)`);g.addColorStop(.45,`rgba(${th.fog},${fa})`);g.addColorStop(1,`rgba(${th.fog},0)`);cx.fillStyle=g;cx.fillRect(0,hz-24,LW,64);
 /* peixinhos nadando lá embaixo */
 for(const f of school){f.x+=f.v*dt*(1+.3*Math.sin(t/1700+f.ph));if(f.v>0&&f.x>LW+30)f.x=-30;if(f.v<0&&f.x<-30)f.x=LW+30;const y=f.y+Math.sin(t/900+f.ph)*5;sil(f.x,y,f.v>0?Math.sin(t/900+f.ph)*.08:Math.PI-Math.sin(t/900+f.ph)*.08,f.len,f.a,t+f.ph*300,th.sc,140)}
 /* reflexo do céu tremulando */
 if(bd)for(let i=0;i<26;i++){const k=i/25,y=hz+4+Math.pow(k,1.4)*(wb-hz-14),wd=mr0*(1.2+k*2.4)*(bd==='set'?1.6:1)*(.5+.5*Math.sin(t/(480+i*17)+i*1.7)),xo=Math.sin(t/950+i*.9)*(3+k*9);cx.fillStyle=`rgba(${th.refl},${.45*(1-k*.75)})`;cx.beginPath();cx.ellipse(mx+xo,y,wd/2,.7+k*1.4,0,0,7);cx.fill()}
 else for(const c of crys){const k=.6+.4*Math.sin(t/900+c.ph);cx.fillStyle=`rgba(${c.c},${.12*k})`;cx.beginPath();cx.ellipse(c.x+Math.sin(t/800+c.ph)*3,hz+8+c.h*.4,5,c.h*.5,0,0,7);cx.fill()}
 /* ondinhas com perspectiva: as de perto andam mais rápido */
 for(let i=0;i<20;i++){const k=i/19,y=hz+8+Math.pow(k,1.6)*(LH-hz-12),sp=(6+k*34)*(i%2?1:-.7),len=8+k*38,gap=len*3.4,a=.05+k*.14;cx.strokeStyle=`rgba(${th.rip},${a})`;cx.lineWidth=.7+k*1.3;cx.beginPath();const off=((t/1000*sp+i*53)%gap+gap)%gap;
  for(let x=-gap+off;x<LW+gap;x+=gap){const yy=y+Math.sin(x/60+t/800+i)*1.4*(.3+k),xx=x+hash(i*7+Math.floor((x-off)/gap))*len;cx.moveTo(xx,yy);cx.quadraticCurveTo(xx+len/2,yy-1.6*(.4+k),xx+len,yy)}cx.stroke()}
 /* brilhos na água */
 for(let i=0;i<9;i++){const b=Math.floor(t/700+i*.37),ph=(t/700+i*.37)-b,x=(bd?mx:LW*.5)+(hash(b*13+i)-.5)*mr0*5,y=hz+10+hash(b*7+i)*(wb-hz)*.6,a=Math.sin(ph*Math.PI);cx.fillStyle=`rgba(${th.refl},${a*.8})`;cx.fillRect(x-a*3,y-.5,a*6,1);cx.fillRect(x-.5,y-a*2,1,a*4)}
 /* salto de peixe no fundo, girando no arco */
 if(Math.random()<dt*.16)jumps.push({x:LW*(.1+Math.random()*.8),y:hz+20+Math.random()*(LH*.28),t:0,d:Math.random()<.5?1:-1,s:.7+Math.random()*.6});
 jumps=jumps.filter(j=>j.t<1);for(const j of jumps){const k0=j.t;j.t+=dt*1.05;const k=j.t,P=q=>[j.x+q*34*j.d*j.s,j.y-Math.sin(q*Math.PI)*30*j.s],[x,y]=P(k),[x0,y0]=P(Math.max(0,k-.04));sil(x,y,Math.atan2(y-y0,x-x0),9*j.s,.85,t,th.day?'20,50,40':'10,20,50',60);
  if(Math.random()<dt*10)drops.push({x,y,vx:(Math.random()-.5)*20,vy:0,l:.5,c:'rgba(191,232,255,'});if(k0<=0||(k0<1&&k>=1))splash(P(Math.min(1,k))[0],j.y,5)}
 /* coisas boiando: vitórias-régias, folhas, gelo, pedras, lótus */
 for(const p of pads){
  if(th.pad==='leaf'){p.x+=7*dt;if(p.x>LW+12)p.x=-12;const y=p.y+Math.sin(t/1100+p.ph)*1.2;cx.save();cx.translate(p.x,y);cx.rotate(p.rot+Math.sin(t/1500+p.ph)*.2);cx.fillStyle=p.c;cx.beginPath();cx.ellipse(0,0,p.r,p.r*.45,0,0,7);cx.fill();cx.strokeStyle='rgba(0,0,0,.25)';cx.lineWidth=.8;cx.beginPath();cx.moveTo(-p.r,0);cx.lineTo(p.r,0);cx.stroke();cx.restore();continue}
  const y=p.y+Math.sin(t/1300+p.ph)*1.3,r=p.r,ry=r*.36;cx.save();cx.translate(p.x+Math.sin(t/1700+p.ph)*1.5,y);
  if(th.pad==='ice'){cx.fillStyle='rgba(0,0,0,.25)';cx.beginPath();cx.ellipse(1,3,r*1.3,ry*1.2,0,0,7);cx.fill();cx.fillStyle='#d8eef8';cx.beginPath();for(let a=0;a<7;a++){const q=a/7*6.283,rr=r*1.3*(.75+hash(a+p.ph*10)*.3);cx.lineTo(Math.cos(q)*rr,Math.sin(q)*rr*.36-2)}cx.fill();cx.fillStyle='#9ac4d8';cx.fillRect(-r*1.1,ry*.4-2,r*2.2,2.5);cx.fillStyle='rgba(255,255,255,.6)';cx.beginPath();cx.ellipse(-r*.3,-3,r*.4,1.4,0,0,7);cx.fill();cx.restore();continue}
  if(th.pad==='rock'){const fo=.25+.15*Math.sin(t/600+p.ph);cx.strokeStyle=`rgba(255,255,255,${fo})`;cx.lineWidth=1.2;cx.beginPath();cx.ellipse(0,1,r*1.25+Math.sin(t/600+p.ph)*1.5,ry*1.3,0,0,7);cx.stroke();cx.fillStyle=th.tr==='cave'?'#1a1626':'#3a2230';cx.beginPath();cx.moveTo(-r,1);cx.quadraticCurveTo(-r*.8,-r*.9,0,-r*.8);cx.quadraticCurveTo(r*.9,-r*.6,r,1);cx.fill();cx.fillStyle='rgba(255,255,255,.12)';cx.beginPath();cx.ellipse(-r*.3,-r*.55,r*.35,r*.15,-.3,0,7);cx.fill();cx.restore();continue}
  cx.fillStyle='rgba(0,0,0,.25)';cx.beginPath();cx.ellipse(1,2,r,ry,0,0,7);cx.fill();cx.fillStyle=th.pad==='lotus'?'#2a3a6a':'#1d4a3a';cx.beginPath();cx.ellipse(0,0,r,ry,0,p.rot,p.rot+5.8);cx.lineTo(0,0);cx.fill();cx.strokeStyle='rgba(124,200,150,.35)';cx.lineWidth=1;cx.beginPath();cx.ellipse(0,0,r,ry,0,p.rot,p.rot+5.8);cx.stroke();
  if(p.fl){const o=.5+.5*Math.sin(t/2000+p.ph),lot=th.pad==='lotus';cx.drawImage(lot?SPR.th:SPR.fly,-10,-14,20,20);for(let a=0;a<6;a++){cx.save();cx.translate(0,-3);cx.rotate(-1.4+a*.56);cx.fillStyle=lot?(a%2?'#ff7ad8':'#ffc2f0'):a%2?'#ff9fc4':'#ffc2da';cx.beginPath();cx.ellipse(0,-4-o,2.2,5+o,0,0,7);cx.fill();cx.restore()}cx.fillStyle='#ffe27a';cx.beginPath();cx.arc(0,-4,1.8,0,7);cx.fill()}cx.restore()}
 /* névoa andando sobre a água */
 for(const m of mists){m.x+=m.v*dt;if(m.x>LW+20)m.x=-m.w;if(m.x<-m.w-20)m.x=LW;cx.globalAlpha=.45;cx.drawImage(m.img,m.x,m.y,m.w,m.h)}cx.globalAlpha=1;
 /* sombra do peixe chegando, em espiral */
 if(st==='wait'&&bob){const p=Math.min(1,(now-waitStart)/Math.max(1,biteAt-waitStart)),P=k=>{const r=110*(1-EIO(k))+14,a=shA+k*4.2+Math.sin(k*9)*.15;return[bob.x+Math.cos(a)*r,bob.y+10+Math.sin(a)*r*.32]},[a1,b1]=P(p),[a0,b0]=P(Math.max(0,p-.01));sil(a1,b1,Math.atan2(b1-b0,a1-a0),15+p*5,.12+p*.3,t,'0,4,15',90+(1-p)*80)}
 rips=rips.filter(r=>r.a>.01);for(const r of rips){r.r+=(30+r.r*.45)*dt;r.a*=Math.pow(.3,dt);cx.strokeStyle=`rgba(${th.rip},${r.a})`;cx.lineWidth=1.4;cx.beginPath();cx.ellipse(r.x,r.y,r.r,r.r*.32,0,0,7);cx.stroke();if(r.r>8){cx.strokeStyle=`rgba(${th.rip},${r.a*.5})`;cx.beginPath();cx.ellipse(r.x,r.y,r.r*.6,r.r*.19,0,0,7);cx.stroke()}}
 /* o peixe brigando: se debate embaixo da boia e às vezes pula pra fora */
 const F=fight;
 if(st==='reel'&&bob&&cur){const len=12+Math.min(22,Math.pow(cur.w,.35)*3.2);sil(bob.x-F.dir*len*.5,bob.y+9,F.dir>0?Math.sin(t/60)*.15:Math.PI+Math.sin(t/60)*.15,len,.35,t,'0,4,15',40);
  if(Math.random()<dt*6)splash(bob.x+(Math.random()-.5)*len,bob.y,2);
  if(F.brk){const k=(now-F.brk.t0)/700;if(k>=1){splash(bob.x,bob.y,12);shake=Math.max(shake,2.5);F.brk=null}else{const hgt=(14+cur.t*3+Math.min(12,cur.w*.1))*Math.sin(k*Math.PI),x=bob.x+(k-.5)*26*F.brk.d,y=bob.y+2-hgt,ang=F.brk.d>0?(k-.5)*1.5:Math.PI-(k-.5)*1.5;sil(x,y,ang,len*.9,.9,t,'6,12,30',30);if(Math.random()<dt*30)drops.push({x:x+(Math.random()-.5)*len,y:y+3,vx:(Math.random()-.5)*60,vy:-30,l:.5,c:'rgba(191,232,255,'})}}}
 /* boia com mola: belisca, afunda, é arrastada */
 let tail=null,slack=1.06,bx=0,byy=0;
 if(bob){let tg=0;const pw=(now-waitStart)/Math.max(1,biteAt-waitStart);
  if(st==='wait'&&pw>.45&&now>nextNib){bobS.v+=40+Math.random()*30;rips.push({x:bob.x,y:bob.y,r:3,a:.55});nextNib=now+450+Math.random()*1400}
  if(st==='bite'){tg=10;if(Math.random()<dt*7)bobS.v+=70*(Math.random()-.25)}
  if(st==='reel'){tg=7+Math.sin(t/70)*3+F.tug*6;if(Math.random()<dt*3)rips.push({x:bob.x,y:bob.y,r:2,a:.5})}
  bobS.v+=((tg-bobS.y)*95-bobS.v*6.5)*dt;bobS.y+=bobS.v*dt;
  const wv=Math.sin(t/650+bob.x*.03)*1.6,surf=bob.y+wv,tilt=Math.max(-.9,Math.min(.9,bobS.v*.004+Math.cos(t/650+bob.x*.03)*.14+(st==='reel'?-.5*Math.sign(bob.x-LW*.5||1)-F.tug*.3:0)));bx=bob.x;byy=surf+bobS.y-4;
  cx.strokeStyle='rgba(200,220,255,.35)';cx.lineWidth=1;cx.beginPath();cx.ellipse(bob.x,surf,9,2.4,0,0,7);cx.stroke();
  cx.save();cx.beginPath();cx.rect(bob.x-20,surf-60,40,60.5);cx.clip();cx.translate(bob.x,surf+bobS.y);cx.rotate(tilt);
  cx.strokeStyle='#ddd';cx.lineWidth=1.4;cx.beginPath();cx.moveTo(0,-8);cx.lineTo(0,-17);cx.stroke();const lp=.6+.4*Math.sin(t/300);cx.globalAlpha=lp;cx.drawImage(SPR.led,-8,-25,16,16);cx.globalAlpha=1;cx.fillStyle='#7cffaa';cx.beginPath();cx.arc(0,-17,1.6,0,7);cx.fill();
  cx.fillStyle='#fff';cx.beginPath();cx.ellipse(0,-1,5.5,6.5,0,0,7);cx.fill();cx.fillStyle='#e5321f';cx.beginPath();cx.ellipse(0,-1,5.5,6.5,0,Math.PI,0);cx.fill();cx.fillStyle='rgba(255,255,255,.55)';cx.beginPath();cx.arc(-2,-4,1.4,0,7);cx.fill();cx.restore();
  cx.fillStyle='rgba(255,255,255,.08)';cx.beginPath();cx.ellipse(bob.x,surf+5,4,7,0,0,7);cx.fill();
  tail=[bx,byy+2];slack=st==='reel'?(holding?.9:.95):st==='bite'?.95:1.05;
  if(st==='bite'){cx.fillStyle='#ffd23f';cx.font='900 30px Nunito,sans-serif';cx.textAlign='center';const jy=Math.abs(Math.sin(t/110))*8;cx.save();cx.translate(bob.x,byy-24-jy);cx.scale(1+.1*Math.sin(t/55),1+.1*Math.sin(t/55));cx.fillText('!',0,0);cx.restore();if(Math.random()<dt*8)splash(bob.x,surf,3)}}
 /* píer */
 const dk=wb,D=th.dock;cx.fillStyle=D[0];cx.fillRect(LW*.5-64,dk,128,LH-dk);for(let i=0;i<6;i++){cx.fillStyle=i%2?D[1]:D[2];cx.fillRect(LW*.5-64,dk+i*10,128,8);cx.fillStyle='rgba(0,0,0,.2)';cx.fillRect(LW*.5-64+((i*41)%110),dk+i*10+3,10,1.5)}cx.fillStyle=D[3];cx.fillRect(LW*.5-66,dk-4,8,LH);cx.fillRect(LW*.5+58,dk-4,8,LH);
 /* lampião tremulando com mariposas */
 const lx=LW*.5-52,ly=dk-28;if(th.lamp){const fl=1+.07*Math.sin(t/90)+.05*Math.sin(t/37)+.03*Math.sin(t/13);cx.globalAlpha=.55*fl;cx.drawImage(SPR.lan,lx-64*fl,ly-64*fl,128*fl,128*fl);cx.globalAlpha=1;cx.fillStyle='#2e1c0f';cx.fillRect(lx-2,dk-22,4,22);cx.fillStyle='#3d2614';cx.fillRect(lx-7,ly-8,14,2);cx.fillRect(lx-7,ly+6,14,2);cx.fillStyle='#ffcf6a';cx.fillRect(lx-6,ly-6,12,12);cx.fillStyle='#fff3c4';cx.beginPath();cx.ellipse(lx,ly+1,2*fl,3.6*fl,0,0,7);cx.fill();
  for(const m of moths){const a=t/1000*m.sp+m.ph,x=lx+Math.cos(a)*m.r+Math.sin(a*2.7)*4,y=ly-4+Math.sin(a*1.3)*m.r*.6;cx.fillStyle='rgba(240,230,200,.8)';const fw=1.5+Math.abs(Math.sin(t/30+m.ph))*2;cx.fillRect(x-fw,y-.7,fw*2,1.4)}}
 else{cx.fillStyle=D[3];cx.fillRect(lx-3,dk-14,6,14);cx.fillStyle='#5a7ab8';cx.beginPath();cx.roundRect(lx-9,dk-26,18,13,3);cx.fill();cx.fillStyle='#e8f0ff';cx.fillRect(lx-9,dk-22,18,3)}
 /* pescador: respira, arremessa, briga com o peixe, comemora */
 let ta=.95+Math.sin(t/1600)*.03,tb=0,tl=Math.sin(t/1800)*.015,cr=0,face='calm',look=Math.sin(t/2600)*.08,hop=0;
 if(castA){const e=now-castA.ts;if(e<castA.wu){ta=-.6;tl=-.08;cr=.3}else{ta=1.12;tl=.08}face='focus'}
 const aim=bob?Math.max(-.55,Math.min(1.25,Math.atan2(bob.x-LW*.5-12,(dk-90)-bob.y))):1,sg=aim<-.05?-1:1;
 if(castA){}else if(st==='wait'){ta=Math.max(-.4,aim*.95)+Math.sin(t/1400)*.03;tl=.03;face='focus';look=.12}
 else if(st==='bite'){ta=Math.max(-.4,aim)+.1*sg;tb=(.2+Math.sin(t/60)*.07)*sg;tl=.06;face='surp';cr=.3;look=.12}
 else if(st==='reel'){ta=aim*(holding?.45:.8);tb=((holding?.6:.34)+F.tug*.4+Math.sin(t/70)*.06*(1+cur.t*.3))*sg;tl=holding?-.2-.1*F.strain:.1+F.tug*.2;cr=holding?.85:.45+Math.min(.4,F.tug*.4);face=F.tug>.5?'surp':holding?'strain':'focus';look=holding?-.18:.06;
  if(F.strain>.6&&Math.random()<dt*5)drops.push({x:0,y:0,vx:-20-Math.random()*50,vy:-50-Math.random()*40,l:.55,c:'rgba(190,228,255,',sw:1})}
 else if(st==='leap'&&leap){const e=now-leap.t0;ta=.25;tb=.08;tl=e<350?-.3:-.06;cr=e<350?.75:0;face=e<350?'strain':'happy';hop=e>420?Math.abs(Math.sin((e-420)/130))*6:0}
 else if(st==='show'){face='happy';ta=.6}
 if(mood&&now<mood.until&&st==='idle'){face=mood.k;if(mood.k==='sad'){tl=.1;look=.25;cr=.15;ta=1.2}}
 rodV+=((ta-rodA)*75-rodV*8.5)*dt;rodA+=rodV*dt;bendV+=((tb-bend)*130-bendV*9)*dt;bend+=bendV*dt;bend-=rodV*dt*.4;leanV+=((tl-lean)*70-leanV*10)*dt;lean+=leanV*dt;crS+=(cr-crS)*Math.min(1,dt*8);
 const px=LW*.5+(st==='reel'?F.stepX:0)*.6,py=dk-hop;
 const AN=drawAngler(cx,px,py,{lean,cr:crS,face,look,w,st:st==='reel'?F.stepX*.3:0,run:st==='reel'?F.tug:0},FS.look,t),[hx0,hy0]=AN.hand;
 for(const d of drops)if(d.sw&&!d.x&&!d.y){d.x=AN.head[0]-4;d.y=AN.head[1]-8}
 /* vara que enverga */
 const L=Math.min(86,LW*.22),a1=rodA+lean,a2=a1+bend;tipX=hx0+Math.sin(a2)*L*(1-bend*.1);tipY=hy0-Math.cos(a2)*L*(1-bend*.1);const cx1=hx0+Math.sin(a1)*L*.55,cy1=hy0-Math.cos(a1)*L*.55;
 const RD=rod();cx.strokeStyle=RD.hd;cx.lineWidth=4;cx.beginPath();cx.moveTo(hx0-Math.sin(a1)*8,hy0+Math.cos(a1)*8);cx.lineTo(hx0+Math.sin(a1)*10,hy0-Math.cos(a1)*10);cx.stroke();
 const RG=RD.gl||(RD.lv>=7?RD.acc:null);if(RG){cx.save();cx.shadowColor=RG;cx.shadowBlur=8+(RD.lv>=MAXLV?6+3*Math.sin(t/300):0);cx.strokeStyle=RG;cx.globalAlpha=.55;cx.lineWidth=3.4;cx.beginPath();cx.moveTo(hx0,hy0);cx.quadraticCurveTo(cx1,cy1,tipX,tipY);cx.stroke();cx.restore()}cx.strokeStyle=RD.col;cx.lineWidth=2.6;cx.beginPath();cx.moveTo(hx0,hy0);cx.quadraticCurveTo(cx1,cy1,tipX,tipY);cx.stroke();if(RD.lv>=4){cx.fillStyle=RD.acc;for(const q of [.22,.3,.38].slice(0,RD.lv>=6?3:RD.lv>=5?2:1)){const u=1-q;cx.beginPath();cx.arc(u*u*hx0+2*u*q*cx1+q*q*tipX,u*u*hy0+2*u*q*cy1+q*q*tipY,1.9,0,7);cx.fill()}}if(RD.lv>=7){cx.globalAlpha=.6+.4*Math.sin(t/250);cx.drawImage(SPR.fly,tipX-7,tipY-7,14,14);cx.globalAlpha=1}
 const rx=hx0+Math.sin(a1)*4+Math.cos(a1)*5,ry=hy0-Math.cos(a1)*4+Math.sin(a1)*5,crank=st==='reel'&&holding,ra=crank?t/(45-F.strain*15):castA?-t/25:0;cx.fillStyle='#4a4f5a';cx.beginPath();cx.arc(rx,ry,4,0,7);cx.fill();cx.strokeStyle=RD.acc;cx.lineWidth=1.2;cx.stroke();cx.strokeStyle='#bbb';cx.lineWidth=1.2;cx.beginPath();cx.moveTo(rx,ry);cx.lineTo(rx+Math.cos(ra)*4,ry+Math.sin(ra)*4);cx.stroke();
 drawHands(cx,AN,rx,ry,ra,crank);
 /* boia voando no arremesso */
 if(castA){const e=now-castA.ts;if(e>=castA.wu){if(castA.x0==null){castA.x0=tipX;castA.y0=tipY;}const k=Math.min(1,(e-castA.wu)/castA.d),x=castA.x0+(castA.x1-castA.x0)*E3(k),y=castA.y0+(castA.y1-castA.y0)*k-Math.sin(k*Math.PI)*LH*.16;tail=[x,y];slack=.96;
  cx.save();cx.translate(x,y);cx.rotate(k*9);cx.fillStyle='#fff';cx.beginPath();cx.arc(0,0,5,0,7);cx.fill();cx.fillStyle='#e5321f';cx.beginPath();cx.arc(0,0,5,Math.PI,0);cx.fill();cx.restore();if(k>=1){const c=castA;castA=null;land(c.x1,c.y1)}}}
 /* linha com física (corda de verlet) */
 if(!rope.length)for(let i=0;i<NR;i++)rope.push({x:tipX,y:tipY+i*2,px:tipX,py:tipY+i*2});
 const tgL=tail?Math.hypot(tail[0]-tipX,tail[1]-tipY)*slack:28;ropeL+=(tgL-ropeL)*Math.min(1,dt*(tail?25:5));const sl=ropeL/(NR-1);
 rope[0].x=tipX;rope[0].y=tipY;for(let i=1;i<NR;i++){const p=rope[i];if(i===NR-1&&tail){p.x=p.px=tail[0];p.y=p.py=tail[1];continue}const dm=tail?.9:.97,vx=(p.x-p.px)*dm,vy=(p.y-p.py)*dm;p.px=p.x;p.py=p.y;p.x+=vx+w*40*dt*dt;p.y+=vy+520*dt*dt;if(tail&&p.y>tail[1])p.y=tail[1]}
 for(let it=0;it<(tail?18:8);it++)for(let i=0;i<NR-1;i++){const a=rope[i],b=rope[i+1],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1e-3,df=(d-sl)/d;const pa=i===0,pb=i===NR-2&&tail;if(pa&&pb)continue;if(pa){b.x-=dx*df;b.y-=dy*df}else if(pb){a.x+=dx*df;a.y+=dy*df}else{a.x+=dx*df*.5;a.y+=dy*df*.5;b.x-=dx*df*.5;b.y-=dy*df*.5}}
 cx.strokeStyle=st==='reel'?`rgba(240,245,255,${.75+F.strain*.25})`:'rgba(230,240,255,.5)';cx.lineWidth=st==='reel'?1.4+F.strain*.4:1;cx.beginPath();cx.moveTo(rope[0].x,rope[0].y);for(let i=1;i<NR-1;i++){const a=rope[i],b=rope[i+1];cx.quadraticCurveTo(a.x,a.y,(a.x+b.x)/2,(a.y+b.y)/2)}cx.lineTo(rope[NR-1].x,rope[NR-1].y);cx.stroke();
 if(!tail&&!leap){const e=rope[NR-1];cx.strokeStyle='#ccc';cx.lineWidth=1.2;cx.beginPath();cx.moveTo(e.x,e.y);cx.lineTo(e.x,e.y+4);cx.arc(e.x-2.5,e.y+4,2.5,0,Math.PI);cx.stroke();cx.fillStyle='#777';cx.beginPath();cx.arc(e.x,e.y-3,1.8,0,7);cx.fill()}
 /* salto do peixe fisgado: arco, gira na direção do voo, rabo abanando */
 if(leap){const k=Math.min(1,(now-leap.t0)/1100),x1=LW*.5,y1=LH*.36,P=q=>{const e=E3(q);return[leap.x0+(x1-leap.x0)*e,leap.y0+(y1-leap.y0)*e-Math.sin(Math.min(1,q*1.1)*Math.PI)*LH*.15]},[x,y]=P(k),[xa,ya]=P(Math.max(0,k-.03)),dir=x>=xa?1:-1,s=40+E3(k)*120,im=leap.im;
  let ang=Math.atan2(y-ya,(x-xa)*dir)*(1-EIO(k));
  if(leap.f.t>=2){cx.globalAlpha=.6+.4*Math.sin(t/120);const gl=cx.createRadialGradient(x,y,4,x,y,s);gl.addColorStop(0,TIERS[leap.f.t].c+'aa');gl.addColorStop(1,TIERS[leap.f.t].c+'00');cx.fillStyle=gl;cx.beginPath();cx.arc(x,y,s,0,7);cx.fill();cx.globalAlpha=1}
  cx.save();cx.translate(x,y);cx.scale(dir,1);cx.rotate(ang+Math.sin(t/70)*.18*(1-k));cx.scale(1+Math.sin(t/60)*.05*(1-k),1-Math.sin(t/60)*.05*(1-k));if(im.complete&&im.naturalWidth)cx.drawImage(im,-s/2,-s*.4,s,s*.793);cx.restore();
  if(Math.random()<dt*(1-k)*30)drops.push({x:x+(Math.random()-.5)*s*.4,y:y+s*.15,vx:(Math.random()-.5)*60,vy:10,l:.6,c:'rgba(191,232,255,'});
  if(k>=1&&!leap.done){leap.done=true;reveal()}}
 /* juncos na frente balançando com o vento */
 for(const r of reeds){const b=r.x,top=(w*.7+Math.sin(t/900+r.ph)*.25)*r.h*.18*r.k,yt=LH-r.h;cx.strokeStyle=th.reed;cx.lineWidth=2.4;cx.beginPath();cx.moveTo(b,LH+4);cx.quadraticCurveTo(b+top*.2,LH-r.h*.5,b+top,yt);cx.stroke();
  cx.lineWidth=1.6;cx.beginPath();cx.moveTo(b+2,LH+4);cx.quadraticCurveTo(b+8+top*.5,LH-r.h*.4,b+14+top*1.2,LH-r.h*.62);cx.stroke();
  if(r.cat){cx.save();cx.translate(b+top,yt);cx.rotate(top/r.h*1.2);cx.fillStyle=th.day?'#6b4628':'#3a2414';cx.beginPath();cx.roundRect(-2.6,2,5.2,16,3);cx.fill();cx.restore()}}
 /* vaga-lumes / borboletas (seguem o toque) */
 if(lure&&t-lure.t>4000)lure=null;
 if(th.fly)for(let n=0;n<flies.length;n++){const f=flies[n],gx=lure?lure.x:f.x+Math.sin(t/2000+f.ph)*30,gy=lure?lure.y-30:f.y+Math.cos(t/2300+f.ph)*20;f.vx+=(gx-f.x)*.0006+(Math.random()-.5)*.08+w*.004;f.vy+=(gy-f.y)*.0006+(Math.random()-.5)*.08;f.vx*=.96;f.vy*=.96;f.x+=f.vx;f.y+=f.vy;if(f.y>LH*.75)f.vy-=.2;if(f.y<20)f.vy+=.2;if(f.x<0)f.x=LW;if(f.x>LW)f.x=0;
  if(th.fly==='butter'){if(n>9)continue;const fw=Math.abs(Math.sin(t/70+f.ph)),cc=['#ffd23f','#ff7a1f','#4fa3ff','#ff6fa8','#f4efe6'][n%5];cx.save();cx.translate(f.x,f.y);cx.rotate(f.vx*.3);cx.fillStyle=cc;cx.beginPath();cx.ellipse(-3*fw,-2,4*fw+.5,3,-.4,0,7);cx.ellipse(3*fw,-2,4*fw+.5,3,.4,0,7);cx.fill();cx.fillStyle='#2a1a10';cx.fillRect(-.6,-4,1.2,6);cx.restore();continue}
  const a=Math.pow(Math.abs(Math.sin(t/700+f.ph)),3);cx.globalAlpha=.25+.75*a;cx.drawImage(SPR.th,f.x-11,f.y-11,22,22);if(f.y>hz){cx.globalAlpha=(.25+.75*a)*.25;cx.drawImage(SPR.th,f.x-8,f.y+14,16,10)}}cx.globalAlpha=1;
 /* neve */
 if(snow.length){cx.fillStyle='rgba(255,255,255,.85)';for(const s of snow){s.y+=s.v*dt;s.x+=(w*18+Math.sin(t/900+s.ph)*8)*dt;if(s.y>LH)s.y=-4;if(s.x>LW)s.x=0;if(s.x<0)s.x=LW;cx.beginPath();cx.arc(s.x,s.y,s.r,0,7);cx.fill()}}
 drops=drops.filter(d=>d.l>0);for(const d of drops){d.l-=dt;d.vy+=300*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;const a=Math.max(0,d.l);cx.strokeStyle=d.c+a.toFixed(2)+')';cx.lineWidth=2.2;cx.lineCap='round';cx.beginPath();cx.moveTo(d.x,d.y);cx.lineTo(d.x-d.vx*.02,d.y-d.vy*.02);cx.stroke()}
 /* nome do lugar ao chegar */
 if(banner){const k=(now-banner.t0)/2800;if(k>=1)banner=null;else{const a=k<.15?k/.15:k>.7?(1-k)/.3:1;cx.globalAlpha=a;cx.textAlign='center';cx.fillStyle='rgba(0,0,0,.35)';cx.fillRect(0,LH*.2-34,LW,58);cx.fillStyle='#fff';cx.font='900 26px Nunito,sans-serif';cx.fillText(banner.n,LW/2,LH*.2);cx.font='700 13px Nunito,sans-serif';cx.fillStyle='#ffe9a8';cx.fillText(banner.d,LW/2,LH*.2+18);cx.globalAlpha=1}}
 cx.restore();logic(dt,t);raf=requestAnimationFrame(frame)};
/* ---- lógica de pesca ---- */
const sad=()=>{mood={k:'sad',until:performance.now()+1900}};
const cast=(x,y)=>{const hz=HZ();y=Math.max(hz+24,Math.min(LH*.78,y));castA={x1:x,y1:y,ts:performance.now(),wu:340,d:820};st='cast';mood=null;say('Lançando...');hud()};
const land=(x,y)=>{bob={x,y};bobS={y:-3,v:140};shA=Math.random()*6.28;nextNib=0;shake=1.5;splash(x,y,12);st='wait';waitStart=performance.now();biteAt=waitStart+(2200+Math.random()*5000)*(1-Math.min(.5,rod().luck*.12));say('Espere a boia afundar...');hud()};
const reset=m=>{st='idle';bob=null;reel=null;castA=null;holding=false;fight.tug=0;fight.brk=null;fight.stepX=0;fight.stepV=0;$('reel').classList.remove('on');if(m)say(m);hud()};
const hook=()=>{cur=pick();const w=+(cur.a+Math.pow(Math.random(),1.6)*(cur.b-cur.a)).toFixed(cur.b<1?2:1);cur={...cur,w,s:Math.random()<.015+rod().luck*.003};
 if(w>rod().max){splash(bob.x,bob.y,18);sad();reset('Fisgou algo de '+w+' kg... a linha arrebentou! Sua vara aguenta só '+rod().max+' kg. Evolua sua vara ou troque por uma mais forte (botão Vara).');navigator.vibrate?.(200);return}
 st='reel';const T=TIERS[cur.t];reel={zy:.3,zv:0,fy:.5,ft:.5,fnext:0,prog:.3,sp:T.sp*(1+(SHB[cur.sh]||0))*(1+Math.min(.6,w/rod().max*.4))};
 Object.assign(fight,{tug:.8,run:0,runT:0,stepX:0,stepV:60,strain:.5,dir:1,brk:{t0:performance.now(),d:Math.random()<.5?1:-1},brkNext:performance.now()+1500,x0:bob.x,y0:bob.y});
 $('reel').classList.add('on');$('rfish').innerHTML=fishSvg(cur,40,{sil:true});$('rzone').style.height=rod().zone*100+'%';say('Segure para puxar! Mantenha o peixe na área verde.');hud()};
const logic=(dt,t)=>{const now=performance.now(),F=fight;
 if(st==='wait'&&now>=biteAt){st='bite';biteEnd=now+1300;shake=4;bobS.v+=160;splash(bob.x,bob.y,10);navigator.vibrate?.(80);say('Fisgou! Toque agora!');hud()}
 else if(st==='bite'&&now>biteEnd){sad();reset('O peixe escapou. Lance de novo.')}
 else if(st==='reel'){const r=reel,R=rod();r.zv+=(holding?2.6:-2.2)*dt;r.zv=Math.max(-1.4,Math.min(1.4,r.zv));r.zy+=r.zv*dt;if(r.zy<0){r.zy=0;r.zv=Math.abs(r.zv)*.3}if(r.zy>1-R.zone){r.zy=1-R.zone;r.zv=-Math.abs(r.zv)*.3}
  if(now>r.fnext){const nt=Math.random(),mag=Math.min(1,Math.abs(nt-r.fy)*1.6)*(.55+cur.t*.08);r.ft=nt;r.fnext=now+(400+Math.random()*1100)/r.sp;
   /* puxão do peixe: o pescador é arrastado, a vara verga, a tela treme */
   F.tug=Math.min(1.3,F.tug+mag);F.runT=Math.max(-LW*.3,Math.min(LW*.3,(Math.random()-.5)*LW*.5));const sgn=Math.sign((bob?bob.x:LW/2)-LW*.5)||1;F.stepV+=(30+mag*80)*sgn;bendV+=mag*5;shake=Math.max(shake,.8+mag*2.5);if(mag>.45)navigator.vibrate?.(Math.round(12+mag*22));
   if(!F.brk&&now>F.brkNext&&Math.random()<.35+cur.t*.06){F.brk={t0:now,d:F.runT>F.run?1:-1};F.brkNext=now+1800+Math.random()*2400;if(bob)splash(bob.x,bob.y,14)}}
  r.fy+=(r.ft-r.fy)*Math.min(1,dt*r.sp*2.2);
  const inz=r.fy>=r.zy&&r.fy<=r.zy+R.zone;r.prog+=(inz?(.26+R.pow*.03)/(1+cur.t*.12):-(.17+cur.t*.03))*dt;
  F.tug*=Math.pow(.1,dt);F.run+=(F.runT-F.run)*Math.min(1,dt*1.4*r.sp);F.dir=F.runT>F.run+2?1:F.runT<F.run-2?-1:F.dir;
  F.strain+=((holding?(inz?.75:1):.25)+F.tug*.3-F.strain)*Math.min(1,dt*4);
  F.stepV+=(((holding?-10:6)-F.stepX)*28-F.stepV*6)*dt;F.stepX=Math.max(-24,Math.min(26,F.stepX+F.stepV*dt));
  if(bob){const p=Math.max(0,Math.min(1,(r.prog-.2)/.8)),tx=F.x0+(LW*.5-F.x0)*p*.55+F.run,ty=F.y0+((LH*.84-34)-F.y0)*p*.55;bob.x+=(tx-bob.x)*Math.min(1,dt*3);bob.y+=(ty-bob.y)*Math.min(1,dt*3);bob.x=Math.max(16,Math.min(LW-16,bob.x));bob.y=Math.max(HZ()+16,Math.min(LH*.84-26,bob.y))}
  $('rzone').style.bottom=r.zy*100+'%';$('rfish').style.bottom=`calc(${r.fy*100}% - 14px)`;$('rprog').style.height=Math.max(0,Math.min(1,r.prog))*100+'%';$('rzone').classList.toggle('in',inz);
  if(r.prog>=1)caught();else if(r.prog<=0){sad();reset('Ele fugiu! Quanto mais raro, mais ele se debate.')}}};
const caught=()=>{holding=false;shake=8;$('reel').classList.remove('on');st='leap';splash(bob.x,bob.y,22);leap={f:cur,im:fishImg(cur,cur.s),x0:bob.x,y0:bob.y,t0:performance.now()};bob=null;navigator.vibrate?.([60,40,120]);say('')};
const reveal=()=>{const f=cur,T=TIERS[f.t],nw=!FS.dex[f.id],v=price(f,f.w,f.s);FS.bag.push(f.s?{id:f.id,w:f.w,s:1}:{id:f.id,w:f.w});const d=FS.dex[f.id]||(FS.dex[f.id]={c:0,best:0,first:Date.now()});const rec=f.w>d.best&&d.c>0,nsh=f.s&&!d.sh;d.c++;d.best=Math.max(d.best,f.w);if(f.s)d.sh=1;api.save();st='show';leap=null;
 const box=$('fcatch');box.style.setProperty('--tc',T.c);box.className='fcatch on t'+f.t+(f.s?' shn':'');
 box.innerHTML=`<div class="fcr"><div class="rays"></div><div class="fbub">${Array.from({length:16},()=>`<i style="--x:${(Math.random()*100).toFixed(0)}%;--d:${(Math.random()*3).toFixed(2)}s;--s:${(4+Math.random()*10).toFixed(0)}px;--w:${(3+Math.random()*3).toFixed(1)}s"></i>`).join('')}</div><div class="fbig">${fishSvg(f,230,{cls:'swim',shiny:f.s})}</div><span class="tier">${T.n} <small>${starStr(T.st)}</small></span><h3>${f.s?'✦ ':''}${f.n}${f.s?' ✦':''}</h3>${f.s?'<span class="stamp shs">Brilhante! Vale 3x</span>':''}${nw?'<span class="stamp">Novo na coleção!</span>':nsh?'<span class="stamp">Primeiro brilhante!</span>':rec?'<span class="stamp">Recorde!</span>':''}<p><b>${f.w} kg</b> · vale <b>${v} moedas</b></p><div class="hold"><i></i></div><div class="cb"><button id="cv1" disabled>Vender agora</button><button id="cv2" class="pri" disabled>Guardar no cesto</button></div></div>`;
 setTimeout(()=>{if(!$('cv1'))return;$('cv1').disabled=false;$('cv2').disabled=false;box.classList.add('ready')},2000);
 const done=m=>{box.className='fcatch';box.innerHTML='';reset(m);hud()};
 $('cv2').onclick=()=>done('Guardado no cesto. Toque em Cesto para ver e vender.');$('cv1').onclick=()=>{FS.bag.pop();S.coins+=v;api.save();done('Vendido por '+v+' moedas!')}};
const press=()=>{if(st==='idle'){cast(LW*(.3+Math.random()*.4),HZ()+LH*(.1+Math.random()*.25));return}if(st==='wait'){sad();reset('Cedo demais, o peixe se assustou.');return}if(st==='bite'){hook();return}};
const setLoc=i=>{FS.loc=i;TH=LOCS[i].th;built=false;if(raf){buildScene();banner={n:LOCS[i].n,d:LOCS[i].d,t0:performance.now()}}api.save();reset('Toque em Lançar ou toque na água para jogar a linha.')};
/* ---- cesto, vara e coleção ---- */
let bsort='v',bmore=false;
const starStr=n=>'★'.repeat(n);
const qa=s=>document.querySelectorAll(s);
const basket=()=>{const tot=FS.bag.reduce((a,b)=>a+price(FISH[b.id],b.w,b.s),0),low=FS.bag.filter(b=>FISH[b.id].t<=1),lowV=low.reduce((a,b)=>a+price(FISH[b.id],b.w,b.s),0);
 const list=FS.bag.map((b,i)=>({b,i,f:FISH[b.id],v:price(FISH[b.id],b.w,b.s)}));
 list.sort(bsort==='v'?(a,b)=>b.v-a.v:bsort==='r'?(a,b)=>b.f.t-a.f.t||b.v-a.v:(a,b)=>b.i-a.i);
 const lim=bmore?list.length:48,cards=list.slice(0,lim).map(({b,i,f,v})=>{const T=TIERS[f.t];return `<div class="fbk t${f.t}${b.s?' shn':''}" style="--tc:${T.c}">${b.s?'<em>✦ Brilhante</em>':''}<div class="bkim" data-fi="${f.id}">${fimg(f,96,{shiny:b.s})}</div><b>${f.n}</b><span class="bkt">${T.n}</span><span>${b.w} kg</span><button class="chip" data-sell="${i}">Vender · ${v}</button></div>`}).join('');
 api.modal(`<h3>Cesto</h3><p class="meta">${FS.bag.length} peixes · valem ${tot} moedas · você tem ${S.admin?'∞':S.coins} moedas</p>
 ${FS.bag.length?`<div class="seg bseg"><button data-bs="v" class="${bsort==='v'?'on':''}">Mais valiosos</button><button data-bs="r" class="${bsort==='r'?'on':''}">Raridade</button><button data-bs="n" class="${bsort==='n'?'on':''}">Recentes</button></div><p class="meta">Toque na foto do peixe para ver a ficha.</p><div class="bask">${cards}</div>${list.length>lim?`<button class="wide fgh" id="bmo">Mostrar mais ${list.length-lim}</button>`:''}`:'<p>Cesto vazio. Vá pescar!</p>'}
 <div class="bsell"><button class="pri wide" id="sv" ${tot?'':'disabled'}>Vender tudo por ${tot}</button>${low.length&&low.length<FS.bag.length?`<button class="wide fgh" id="svl">Vender só comuns e incomuns (${low.length}) por ${lowV}</button>`:''}</div>
 <div class="row"><button id="mx" class="pri">Fechar</button></div>`);
 $('mx').onclick=api.close;
 qa('[data-bs]').forEach(b=>b.onclick=()=>{bsort=b.dataset.bs;basket()});
 qa('[data-fi]').forEach(b=>b.onclick=()=>ficha(+b.dataset.fi,basket));
 if($('bmo'))$('bmo').onclick=()=>{bmore=true;basket()};
 qa('[data-sell]').forEach(b=>b.onclick=()=>{const i=+b.dataset.sell,x=FS.bag[i];if(!x)return;const v=price(FISH[x.id],x.w,x.s);FS.bag.splice(i,1);S.coins+=v;api.save();hud();api.toast(FISH[x.id].n+' vendido por '+v);basket()});
 if($('sv'))$('sv').onclick=()=>{S.coins+=tot;FS.bag=[];api.save();hud();api.toast('Vendeu tudo por '+tot+' moedas');basket()};
 if($('svl'))$('svl').onclick=()=>{S.coins+=lowV;FS.bag=FS.bag.filter(b=>FISH[b.id].t>1);api.save();hud();api.toast('Vendeu '+low.length+' peixes por '+lowV);basket()}};
const statRow=(lab,a,b,mx,fmt)=>`<div class="rst"><span>${lab}</span><i><u style="width:${Math.min(100,a/mx*100).toFixed(0)}%"></u>${b!=null&&b>a?`<u class="nx" style="width:${Math.min(100,b/mx*100).toFixed(0)}%"></u>`:''}</i><b>${fmt(a)}${b!=null&&b>a?` <small>→ ${fmt(b)}</small>`:''}</b></div>`;
const vara=()=>{const r=rod(),nx=r.lv<MAXLV?rodAt(r.i,r.lv+1):null,c=nx?lvCost(r.i,r.lv):0,top=rodAt(RODS.length-1,MAXLV),own=FS.own;
 const list=RODS.map((b,i)=>{const has=own.includes(i),canBuy=!has&&own.includes(i-1),lv=rodLv(i),x=rodAt(i,has?lv:1);return `<div class="rrow${i===FS.rod?' cur':''}${!has&&!canBuy?' rlk':''}">${rodSvg(i,has?lv:1,110)}<div><b>${b.n}</b><span>${has?'Nv '+lv+' · ':''}até ${x.max} kg</span></div>${i===FS.rod?'<em>Usando</em>':has?`<button class="chip" data-eq="${i}">Usar</button>`:canBuy?`<button class="chip" data-buy="${i}">${b.cost} moedas</button>`:'<span class="meta">Compre a anterior</span>'}</div>`}).join('');
 api.modal(`<h3>Sua vara</h3><div class="rhero" style="--ra:${r.acc}">${rodSvg(r.i,r.lv,280)}<b>${r.n}</b><span class="rlv">${'<i class="on"></i>'.repeat(r.lv)}${'<i></i>'.repeat(MAXLV-r.lv)} Nv ${r.lv}/${MAXLV}</span></div>
 ${statRow('Aguenta',r.max,nx&&nx.max,Math.max(r.max,nx?nx.max:0)*1.15,v=>v+' kg')}${statRow('Área verde',r.zone,nx&&nx.zone,top.zone,v=>Math.round(v*100)+'%')}${statRow('Força',r.pow,nx&&nx.pow,top.pow,v=>v.toFixed(1))}${statRow('Sorte',r.luck,nx&&nx.luck,top.luck,v=>'+'+Math.round(v*100)+'%')}
 ${nx?`<button class="pri wide" id="evo">Evoluir para Nv ${r.lv+1} · ${c} moedas</button><p class="meta">Você tem ${S.admin?'∞':S.coins} moedas. Cada nível aguenta peixes mais pesados, aumenta a área verde e a chance de peixes raros.${r.lv+1===4?' No Nv 4 a vara ganha anéis coloridos.':r.lv+1===7?' No Nv 7 a ponta passa a brilhar.':r.lv+1===MAXLV?' No Nv 10 a vara ganha uma aura.':''}</p>`:'<p class="meta"><b>Nível máximo!</b> Essa vara está no auge.</p>'}
 <h4>Todas as varas</h4><div class="rlist">${list}</div><div class="row"><button id="mx" class="pri">Fechar</button></div>`);
 $('mx').onclick=api.close;
 if($('evo'))$('evo').onclick=()=>{if(S.coins<c)return api.toast('Faltam '+(c-S.coins)+' moedas');S.coins-=c;FS.rlv[r.i]=r.lv+1;api.save();hud();api.toast(r.n+' evoluiu para o Nv '+(r.lv+1)+'!');vara()};
 qa('[data-eq]').forEach(b=>b.onclick=()=>{FS.rod=+b.dataset.eq;api.save();hud();vara()});
 qa('[data-buy]').forEach(b=>b.onclick=()=>{const i=+b.dataset.buy,x=RODS[i];if(S.coins<x.cost)return api.toast('Faltam '+(x.cost-S.coins)+' moedas');S.coins-=x.cost;FS.own.push(i);FS.rod=i;api.save();hud();api.toast('Nova vara: '+x.n+'!');vara()})};
let dtier=-1,dloc=-1;
const dex=()=>{const l=LOC(),tw=tierW(rod(),l),tt=tw.reduce((a,b)=>a+b,0)||1,got=Object.keys(FS.dex).length,shn=Object.values(FS.dex).filter(d=>d.sh).length,LL=dloc>=0?LOCS[dloc]:null;
 const tabs=`<div class="dtabs"><button data-dt="-1" class="${dtier<0?'on':''}">Todos ${got}/${FISH.length}</button>${TIERS.map((T,i)=>{const all=FISH.filter(f=>f.t===i),g=all.filter(f=>FS.dex[f.id]).length;return `<button data-dt="${i}" class="${dtier===i?'on':''}" style="--tc:${T.c}">${T.n} ${g}/${all.length}</button>`}).join('')}</div>`;
 const ltabs=`<div class="dtabs"><button data-dl="-1" class="${dloc<0?'on':''}">Todos os locais</button>${LOCS.map((x,i)=>{const ids=[...x.ids],g=ids.filter(id=>FS.dex[id]).length;return `<button data-dl="${i}" class="${dloc===i?'on':''}">${x.n} ${g}/${ids.length}</button>`}).join('')}</div>`;
 const odds=`<div class="odds">${TIERS.map((T,i)=>{const p=tw[i]/tt*100;return `<span style="--tc:${T.c}"><b>${T.n}</b> ${fmtP(p)}%</span>`}).join('')}</div>`;
 const fs=FISH.filter(f=>(dtier<0||f.t===dtier)&&(!LL||LL.ids.has(f.id))).sort((a,b)=>a.t-b.t);
 api.modal(`<h3>Coleção de peixes</h3><p class="meta">${got} de ${FISH.length} descobertos · ${shn} brilhantes ✦</p><p class="meta">Chance de cada raridade com a sua vara em <b>${l.n}</b>:</p>${odds}${ltabs}${tabs}<p class="meta">Toque num peixe para ver a ficha dele.</p>
 <div class="dex">${fs.map(f=>{const d=FS.dex[f.id],T=TIERS[f.t];return `<div class="dx${d?'':' unk'} t${f.t}" style="--tc:${T.c}" data-fi="${f.id}" role="button" tabindex="0">${d?fimg(f,84,{shiny:d.sh}):fimg(f,84,{sil:true})}<b>${d?f.n:'???'}${d&&d.sh?' ✦':''}</b><span class="stars">${starStr(T.st)}</span><span>${T.n}${d?' · '+d.c+'x · recorde '+d.best+' kg':' · '+f.a+'-'+f.b+' kg'}</span></div>`}).join('')||'<p class="meta">Nenhum peixe aqui com esse filtro.</p>'}</div><div class="row"><button id="mx" class="pri">Fechar</button></div>`);
 $('mx').onclick=api.close;qa('[data-dt]').forEach(b=>b.onclick=()=>{dtier=+b.dataset.dt;dex()});qa('[data-dl]').forEach(b=>b.onclick=()=>{dloc=+b.dataset.dl;dex()});qa('.dex [data-fi]').forEach(b=>b.onclick=()=>ficha(+b.dataset.fi,dex))};
/* ---- ficha do peixe ---- */
const DSH={fish:'Formato clássico, nada rápido em linha reta.',round:'Corpo redondo e forte, puxa com trancos curtos.',long:'Corpo comprido de serpente, se contorce para escapar.',flat:'Achatado como um disco, gruda no fundo quando é fisgado.',shark:'Predador veloz, dá arrancadas longas.',sword:'Tem um bico em forma de espada e salta fora da água.',whale:'Gigante e pesado, cansa qualquer pescador.',cat:'Tem bigodes e vive perto do fundo.',dragon:'Escamas de dragão e muita força.',puffer:'Infla como uma bola quando se assusta.',tall:'Corpo alto e fino, muda de direção de repente.',lion:'Cheio de espinhos, cuidado ao tirar do anzol.',angler:'Usa uma luz na cabeça para atrair presas.',aro:'Nada perto da superfície e pula alto.'};
const DPT=['','Tem faixas pelo corpo.','Coberto de pintas.','Brilha no escuro.','Tem a pele marmorizada.','Tem uma listra de lado a lado.','Tem um olho falso para enganar predadores.','Tem o corpo de duas cores.'];
const AGIT=['Calmo','Agitado','Bravo','Furioso','Selvagem','Indomável','Impossível de prever'];
const ficha=(id,back)=>{const f=FISH[id],d=FS.dex[id],T=TIERS[f.t],kn=!!d,lv=diff(f),ls=locsOf(f),ch=fishChance(f),minRod=RODS.findIndex((_,i)=>rodAt(i,1).max>=f.a),fullRod=RODS.findIndex((_,i)=>rodAt(i,1).max>=f.b);
 const lab=lv<=2?'Fácil':lv<=4?'Média':lv<=6?'Difícil':lv<=8?'Muito difícil':'Lendária';
 const row=(k,v)=>`<div><span>${k}</span><b>${v}</b></div>`;
 const here=LOC().ids.has(f.id),chT=ch?fmtP(ch*100)+'% a cada fisgada':here?'Sua vara não aguenta':'Não vive aqui';
 const rodT=minRod<0?'Nenhuma ainda':RODS[minRod].n+(fullRod>minRod?` (para os maiores: ${RODS[fullRod].n})`:fullRod<0?' (os maiores pedem vara evoluída)':'');
 api.modal(`<div class="fich" style="--tc:${T.c}"><div class="fimg">${kn?fimg(f,220,{shiny:d.sh}):fimg(f,220,{sil:true})}</div><span class="ftier">${T.n} ${starStr(T.st)}</span><h3>${kn?f.n:'???'}${kn&&d.sh?' ✦':''}</h3><p class="meta">${kn?DSH[f.sh]+' '+DPT[f.pt]:'Você ainda não pescou esse peixe. Veja as dicas abaixo.'}</p>
 <div class="dif"><span>Dificuldade de pegar</span><span class="dbar">${Array.from({length:10},(_,i)=>`<i class="${i<lv?'on':''}"></i>`).join('')}</span><b>${lab} · ${lv}/10</b></div>
 <div class="fgrid">${row('Raridade',T.n+' '+starStr(T.st))}${row('Peso',f.a+' a '+f.b+' kg')}${row('Seu recorde',kn?d.best+' kg':'—')}${row('Vezes pescado',kn?d.c+'x':'0')}${row('Brilhante ✦',kn&&d.sh?'Já pegou':'Ainda não')}${row('Valor',price(f,f.a)+' a '+price(f,f.b)+' moedas')}${row('Comportamento',AGIT[f.t])}${row('Chance em '+LOC().n,chT)}${row('Vara mínima',rodT)}${row('Primeira captura',kn&&d.first?new Date(d.first).toLocaleDateString('pt-BR'):kn?'Antes das fichas':'—')}</div>
 <h4>Onde vive</h4><div class="fwhere">${ls.map(l=>{const i=LOCS.indexOf(l);return `<span class="chip${i===FS.loc?' on':''}">${l.n}${FS.locs.includes(i)?'':' (bloqueado)'}</span>`}).join('')}</div></div>
 <div class="row"><button id="fbk2">Voltar</button><button id="mx" class="pri">Fechar</button></div>`);
 $('mx').onclick=api.close;$('fbk2').onclick=()=>(back||dex)()};
/* ---- locais ---- */
const locs=()=>{const got=Object.keys(FS.dex).length;
 const cards=LOCS.map((l,i)=>{const th=l.th,has=FS.locs.includes(i),here=FS.loc===i,ids=[...l.ids],g=ids.filter(id=>FS.dex[id]).length,top=Math.max(...ids.map(id=>FISH[id].t)),can=!has&&got>=l.need;
  const bg=`linear-gradient(180deg,${th.sky[0]} 0%,${th.sky[1]} 30%,${th.sky[2]} 50%,${th.wa[0]} 52%,${th.wa[2]} 100%)`;
  return `<div class="floc${here?' cur':''}${!has&&!can?' rlk':''}"><div class="flv" style="background:${bg}">${th.body?`<i style="background:${th.bodyC};box-shadow:0 0 14px ${th.bodyC}"></i>`:''}<u style="background:${th.dock[1]}"></u></div><div class="fli"><b>${l.n}</b><span>${l.d}</span><span class="meta">${ids.length} peixes · você tem ${g} · até ${TIERS[top].n}</span>
  ${here?'<em>Você está aqui</em>':has?`<button class="chip" data-go="${i}">Ir pescar aqui</button>`:can?`<button class="chip" data-ul="${i}">Liberar${l.cost?' · '+l.cost+' moedas':''}</button>`:`<span class="meta">Descubra ${l.need} espécies para liberar (faltam ${l.need-got})</span>`}</div></div>`}).join('');
 api.modal(`<h3>Locais de pesca</h3><p class="meta">Cada lugar tem cenário e peixes próprios. Descubra espécies para liberar lugares novos. Você já descobriu ${got}.</p><div class="flocs">${cards}</div><div class="row"><button id="mx" class="pri">Fechar</button></div>`);
 $('mx').onclick=api.close;
 qa('[data-go]').forEach(b=>b.onclick=()=>{setLoc(+b.dataset.go);api.close()});
 qa('[data-ul]').forEach(b=>b.onclick=()=>{const i=+b.dataset.ul,l=LOCS[i];if(S.coins<l.cost)return api.toast('Faltam '+(l.cost-S.coins)+' moedas');S.coins-=l.cost;FS.locs.push(i);api.save();hud();api.toast(l.n+' liberado!');setLoc(i);api.close()})};
/* ---- editor do personagem ---- */
let pvOn=false;
const pvLoop=()=>{const c=$('apv');if(!c){pvOn=false;return}const d=Math.min(2,window.devicePixelRatio||1),W=c.clientWidth||200,H=c.clientHeight||200;if(c.width!==Math.round(W*d)){c.width=Math.round(W*d);c.height=Math.round(H*d)}
 const g=c.getContext('2d'),t=performance.now(),th=TH;g.setTransform(d*W/110,0,0,d*H/110,0,0);let gr=g.createLinearGradient(0,0,0,110);gr.addColorStop(0,th.sky[0]);gr.addColorStop(.45,th.sky[2]);gr.addColorStop(.46,th.wa[0]);gr.addColorStop(1,th.wa[2]);g.fillStyle=gr;g.fillRect(0,0,110,110);
 g.fillStyle=th.dock[1];g.fillRect(14,98,82,12);g.fillStyle=th.dock[3];g.fillRect(12,96,6,14);g.fillRect(92,96,6,14);
 const face=(t%6000)<1400?'happy':'calm',A=drawAngler(g,50,98,{face,look:Math.sin(t/2600)*.08,w:WIND(t)*.5,lean:Math.sin(t/1800)*.015},FS.look,t),[hx_,hy_]=A.hand,R=rod(),a=.95+Math.sin(t/1600)*.03;
 g.strokeStyle=R.col;g.lineWidth=2.4;g.lineCap='round';g.beginPath();g.moveTo(hx_-Math.sin(a)*8,hy_+Math.cos(a)*8);g.lineTo(hx_+Math.sin(a)*48,hy_-Math.cos(a)*48);g.stroke();
 const rx=hx_+Math.sin(a)*4+Math.cos(a)*5,ry=hy_-Math.cos(a)*4+Math.sin(a)*5;g.fillStyle='#4a4f5a';g.beginPath();g.arc(rx,ry,3.4,0,7);g.fill();drawHands(g,A,rx,ry,0,false);
 requestAnimationFrame(pvLoop)};
const owns=(v,cost)=>!cost||FS.cos.includes(v);
const opts=(key,list,cur)=>`<div class="lkop">${list.map(([v,n,cost])=>{const own=owns(v,cost);return `<button class="chip${v===cur?' on':''}${own?'':' lkc'}" data-lk="${key}" data-v="${v}"${own?'':` data-cost="${cost}"`}>${n}${own?'':' · '+cost+' moedas'}</button>`}).join('')}</div>`;
const sws=(key,list,cur)=>`<div class="sws">${list.map(c=>`<button class="sw${c===cur?' on':''}" style="--c:${c}" data-lk="${key}" data-v="${c}" aria-label="Cor ${c}"></button>`).join('')}</div>`;
const editor=()=>{const L=FS.look;
 api.modal(`<h3>Seu pescador</h3><div class="apv"><canvas id="apv"></canvas></div><p class="meta" style="text-align:center">Muda na hora, aqui e no lago.</p>
 <h4>Pele</h4>${sws('sk',SKINS,L.sk)}
 <h4>Cabelo</h4>${opts('hr',HAIRS,L.hr)}${sws('hc',HCOLS,L.hc)}
 <h4>Chapéu</h4>${opts('hat',HATS,L.hat)}${sws('htc',COLS,L.htc)}
 <h4>Roupa</h4>${opts('top',TOPS,L.top)}${sws('tc',COLS,L.tc)}
 <h4>Calça</h4>${sws('pc',COLS,L.pc)}
 <h4>Botas</h4>${sws('bc',COLS,L.bc)}
 <h4>Rosto</h4>${opts('face',FACES,L.face)}
 <h4>No pescoço</h4>${opts('nk',NECKS,L.nk)}${sws('nc',COLS,L.nc)}
 <div class="row"><button id="lkr">Aleatório</button><button id="lk0">Original</button><button id="mx" class="pri">Pronto</button></div>`);
 $('mx').onclick=api.close;
 const any=a=>a[Math.floor(Math.random()*a.length)];
 $('lkr').onclick=()=>{const fr=l=>any(l.filter(([v,,c])=>owns(v,c)))[0];Object.assign(L,{sk:any(SKINS),hr:fr(HAIRS),hc:any(HCOLS),hat:fr(HATS),htc:any(COLS),top:fr(TOPS),tc:any(COLS),pc:any(COLS),bc:any(COLS),face:fr(FACES),nk:fr(NECKS),nc:any(COLS)});api.save();editor()};
 $('lk0').onclick=()=>{FS.look={...LOOK0};api.save();editor()};
 qa('[data-lk]').forEach(b=>b.onclick=()=>{const k=b.dataset.lk,v=b.dataset.v,cost=+b.dataset.cost||0;
  if(cost){if(S.coins<cost)return api.toast('Faltam '+(cost-S.coins)+' moedas');S.coins-=cost;FS.cos.push(v);L[k]=v;api.save();hud();api.toast('Comprou! Agora é seu.');return editor()}
  L[k]=v;api.save();b.parentElement.querySelectorAll('.on').forEach(x=>x.classList.remove('on'));b.classList.add('on')});
 if(!pvOn){pvOn=true;requestAnimationFrame(pvLoop)}};
/* estilos das telas novas (ficam aqui para não mexer no index) */
const CSS=`.fhud,.fmsg{text-shadow:0 1px 3px rgba(0,0,0,.75)}
.lk{gap:6px}.lk button{padding:8px 12px;background:rgba(8,14,40,.5);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}
.flocs{display:grid;gap:10px;margin:10px 0}
.floc{display:grid;grid-template-columns:88px 1fr;gap:12px;align-items:center;padding:8px;border-radius:16px;border:2px solid var(--line);background:var(--card)}
.floc.cur{border-color:#ffd23f;box-shadow:0 0 0 2px rgba(255,210,63,.25)}.floc.rlk{opacity:.55}
.flv{position:relative;width:88px;height:72px;border-radius:12px;overflow:hidden}.flv i{position:absolute;right:12px;top:9px;width:13px;height:13px;border-radius:50%}.flv u{position:absolute;left:34px;bottom:0;width:20px;height:12px}
.fli{display:grid;gap:3px;font-size:13px;justify-items:start}.fli b{font-size:15px;font-weight:900}.fli em{font-style:normal;font-weight:900;color:#c8960a}.fli .chip{font-weight:900;margin-top:2px}
.apv{display:grid;place-items:center}.apv canvas{width:200px;height:200px;border-radius:22px;box-shadow:0 4px 18px rgba(0,0,0,.2)}
.lkop{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.lkop .chip{font-weight:800;min-height:36px}.lkop .chip.on{background:var(--tom);color:#fff;border-color:transparent}.lkop .chip.lkc{border-style:dashed}
.sws{display:flex;flex-wrap:wrap;gap:7px;margin:6px 0 12px}.sw{width:30px;height:30px;border-radius:50%;background:var(--c);border:2px solid var(--line);padding:0}.sw.on{outline:3px solid var(--tom);outline-offset:2px}
.fich{text-align:center}.fich .fimg{display:grid;place-items:center;padding:8px;border-radius:22px;background:radial-gradient(circle at 50% 45%,color-mix(in srgb,var(--tc) 38%,transparent),transparent 70%)}.fich .fimg img{max-width:100%;height:auto}
.ftier{display:inline-block;margin-top:4px;padding:3px 12px;border-radius:99px;border:2px solid var(--tc);color:var(--tc);font-weight:900;font-size:13px}
.fich h3{margin:6px 0 2px;font-size:24px}
.dif{display:grid;gap:5px;justify-items:center;margin:12px 0;font-size:13px}.dbar{display:flex;gap:3px}.dbar i{width:20px;height:11px;border-radius:3px;background:var(--line)}
.dbar i.on{background:#5cd67c}.dbar i.on:nth-child(n+4){background:#ffd23f}.dbar i.on:nth-child(n+7){background:#ff7a1f}.dbar i.on:nth-child(n+9){background:#e5321f}
.fgrid{display:grid;grid-template-columns:1fr 1fr;gap:6px;text-align:left}.fgrid div{padding:8px 10px;border-radius:12px;background:var(--card);border:1px solid var(--line);display:grid;gap:1px}.fgrid span{font-size:11px;color:var(--mute);font-weight:700}.fgrid b{font-size:14px}
.fwhere{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.fwhere .chip.on{border-color:#ffd23f;font-weight:900}
.dtabs button[data-dl].on{color:var(--bg)}
.dx,.bkim{cursor:pointer}.dx:active,.bkim:active{transform:scale(.97)}`;
/* ---- ligação ---- */
let bound=false,ro;
const bind=()=>{cv=$('cv');cx=cv.getContext('2d');ro=new ResizeObserver(()=>{if(raf)size()});ro.observe(cv);
 if(!$('fishx')){const s=document.createElement('style');s.id='fishx';s.textContent=CSS;document.head.appendChild(s)}
 const bar=document.querySelector('#lk .lk');if(bar&&!$('flocb'))bar.insertAdjacentHTML('beforeend','<button id="flocb">Locais</button><button id="flook">Visual</button>');
 const hs=$('fbag')&&$('fbag').parentElement;if(hs&&!$('flname'))hs.insertAdjacentHTML('afterbegin','<span id="flname"></span> · ');
 cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;lure={x,y,t:performance.now()};if(st==='leap'||st==='show'||st==='cast')return;if(st==='reel'){holding=true;return}if(y>HZ()&&st==='idle')return cast(x,y);if(y>HZ())rips.push({x,y,r:4,a:.7});press()});
 cv.addEventListener('pointerup',()=>holding=false);cv.addEventListener('pointercancel',()=>holding=false);
 const b=$('fbtn');b.addEventListener('pointerdown',e=>{e.preventDefault();if(st==='leap'||st==='show'||st==='cast')return;if(st==='reel')holding=true;else press()});b.addEventListener('pointerup',()=>holding=false);b.addEventListener('pointerleave',()=>holding=false);
 window.addEventListener('keydown',e=>{if(!raf||e.key!==' ')return;e.preventDefault();if(st==='leap'||st==='show'||st==='cast')return;if(st==='reel')holding=true;else if(!e.repeat)press()});window.addEventListener('keyup',e=>{if(e.key===' ')holding=false});
 $('fbask').onclick=basket;$('fvara').onclick=vara;$('fcol').onclick=dex;if($('flocb'))$('flocb').onclick=locs;if($('flook'))$('flook').onclick=editor;
 const hr=$('frod');if(hr){hr.style.pointerEvents='auto';hr.style.cursor='pointer';hr.onclick=vara}};
window.FishGame={FISH,TIERS,RODS,LOCS,fishSvg,rodSvg,
 init(s){if(!s.fish)s.fish={rod:0,bag:[],dex:{}};const f=s.fish;if(!Array.isArray(f.own))f.own=Array.from({length:(f.rod||0)+1},(_,i)=>i);if(!f.rlv||typeof f.rlv!=='object')f.rlv={};if(!f.own.includes(f.rod))f.own.push(f.rod);
  if(!Array.isArray(f.locs))f.locs=[0];if(!f.locs.includes(0))f.locs.unshift(0);if(typeof f.loc!=='number'||!f.locs.includes(f.loc))f.loc=0;if(!f.look||typeof f.look!=='object')f.look={};for(const k in LOOK0)if(f.look[k]==null)f.look[k]=LOOK0[k];if(!Array.isArray(f.cos))f.cos=[]},
 open(a){api=a;S=a.S;FS=S.fish;this.init(S);TH=LOC().th;built=false;if(!bound){bind();bound=true}size();reset('Toque em Lançar ou toque na água para jogar a linha.');cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(frame)},
 close(){cancelAnimationFrame(raf);raf=0;holding=false;if(st==='show'||st==='leap'){if(st==='leap')reveal();$('fcatch').className='fcatch';$('fcatch').innerHTML=''}if(st!=='idle')reset()}};
})();
