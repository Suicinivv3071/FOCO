/*! Foco — © 2026 Vini (github.com/Suicinivv3071). Todos os direitos reservados. Proibido copiar, alterar ou redistribuir sem autorização por escrito. Veja LICENSE. */
/* Racha: garagem, concessionária, peças e arrancadas contra pilotos (bots) que ficam mais difíceis a cada fase.
   O som de cada carro é sintetizado na hora (pulsos de cada cilindro + tubos do escape + silencioso), sem arquivos de áudio. */
(()=>{
const $=id=>document.getElementById(id);
const clamp=(x,a,b)=>x<a?a:x>b?b:x;
const lerp=(a,b,t)=>a+(b-a)*t;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=n=>Math.round(n).toLocaleString('pt-BR');
const sec=t=>t.toFixed(2).replace('.',',')+' s';

/* ================= CARROS =================
   snd: cyl = cilindros, rev = voltas do virabrequim por ciclo (2 pistão, 1 rotativo),
   amp/dl = força e atraso (ms) do pulso de cada cilindro na ordem de ignição (é isso que dá o ronco de cada motor),
   p1/p2 = comprimento dos tubos do escape (m), muf = silencioso (Hz), rasp = aspereza, dist = saturação,
   bass = peso no grave, lope = irregularidade da marcha lenta, pop = estalos ao aliviar, wh = assobio do turbo, bov = válvula de alívio */
const CARS=[
{id:'fag',n:'Fagulha 1.0',b:'hatch',c:'#e8432e',hp:78,kg:960,red:6500,idle:850,g:[3.9,2.2,1.45,1.08,.86],fd:4.4,cda:.66,mu:.95,awd:0,turbo:0,shift:.42,p:0,
 ds:'3 cilindros 1.0 aspirado',tag:'O primeiro carro de todo mundo. Ronco de 3 cilindros, rouco e simpático.',
 snd:{cyl:3,rev:2,amp:[1,.82,.92],dl:[0,.35,.15],p1:1.05,p2:.62,muf:900,rasp:.28,dist:1.5,bass:.5,lope:.35,pop:.05,vol:1}},
{id:'ves',n:'Vespa 1.6 GT',b:'hatch',c:'#ffd23f',hp:122,kg:1080,red:7200,idle:900,g:[3.6,2.1,1.45,1.12,.9],fd:4.2,cda:.64,mu:1,awd:0,turbo:0,shift:.4,p:200,
 ds:'4 cilindros 16V aspirado',tag:'Hatch esportivo de giro alto. Grita lá em cima.',
 snd:{cyl:4,rev:2,amp:[1,.9,.97,.88],dl:[0,.2,.08,.25],p1:1.2,p2:.5,muf:1150,rasp:.32,dist:1.7,bass:.45,lope:.2,pop:.12,vol:.95}},
{id:'rot',n:'Rotor RX',b:'coupe',c:'#d81e5b',hp:255,kg:1250,red:9000,idle:1000,g:[3.48,2.02,1.42,1.08,.85],fd:4.1,cda:.6,mu:1.02,awd:0,turbo:0,shift:.36,p:500,
 ds:'Motor rotativo 2 rotores',tag:'Sem pistões. Gira até 9.000 e faz o "brap brap" inconfundível.',
 snd:{cyl:2,rev:1,amp:[1,.9],dl:[0,.06],p1:1.1,p2:.45,muf:1500,rasp:.55,dist:2.6,bass:.45,lope:.9,pop:.35,vol:.9,sharp:1}},
{id:'bri',n:'Brisa 2.0 Turbo',b:'sedan',c:'#2f63c9',hp:220,kg:1320,red:6800,idle:800,g:[3.5,2.05,1.45,1.12,.92,.78],fd:3.9,cda:.62,mu:1.02,awd:0,turbo:1,shift:.38,p:900,
 ds:'4 cilindros 2.0 turbo',tag:'Sedã discreto com turbo. Assobio e "pssh" na troca.',
 snd:{cyl:4,rev:2,amp:[1,.95,.98,.93],dl:[0,.1,.05,.12],p1:1.5,p2:.8,muf:850,rasp:.22,dist:1.5,bass:.6,lope:.15,pop:.1,vol:.95,wh:1,bov:1}},
{id:'brv',n:'Bravo V8',b:'muscle',c:'#ff7a00',hp:460,kg:1680,red:7000,idle:700,g:[2.97,2.07,1.43,1,.84,.56],fd:3.73,cda:.72,mu:1.1,awd:0,turbo:0,shift:.4,p:1400,
 ds:'V8 5.0 aspirado (virabrequim cruzado)',tag:'Muscle car. O V8 "batata-batata" em marcha lenta e um trovão acelerando.',
 // ordem de ignição 1-8-4-3-6-5-7-2: bancadas A B A A B B B A -> o ronco irregular do V8 americano
 snd:{cyl:8,rev:2,amp:[1,.74,1,.97,.76,.73,.78,1],dl:[0,.4,0,0,.4,.4,.4,0],p1:2,p2:1.2,muf:700,rasp:.22,dist:2.2,bass:1,lope:.75,pop:.25,vol:1}},
{id:'tor',n:'Tormenta R6',b:'coupe',c:'#9aa3ad',hp:340,kg:1500,red:7000,idle:750,g:[3.83,2.36,1.69,1.31,1,.79],fd:3.6,cda:.6,mu:1.1,awd:0,turbo:1,shift:.34,p:2000,
 ds:'6 em linha 3.0 biturbo',tag:'Seis em linha liso como seda, com dois turbos assobiando.',
 snd:{cyl:6,rev:2,amp:[1,.97,.99,.96,.98,.95],dl:[0,.05,.1,.04,.08,.02],p1:1.6,p2:.95,muf:1000,rasp:.2,dist:1.6,bass:.6,lope:.1,pop:.15,vol:.95,wh:.9,bov:1}},
{id:'ral',n:'Rally B4 STi',b:'rally',c:'#1d4fb8',hp:300,kg:1420,red:7400,idle:850,g:[3.6,2.2,1.6,1.25,1,.82],fd:3.95,cda:.66,mu:1.05,awd:1,turbo:1,shift:.36,p:2800,
 ds:'Boxer 4 turbo',tag:'Motor boxer com coletor desigual: o ronco "borbulhado" clássico do rali.',
 snd:{cyl:4,rev:2,amp:[1,.62,.98,.66],dl:[0,1.0,.2,1.2],p1:1.4,p2:.9,muf:950,rasp:.3,dist:2,bass:.75,lope:.55,pop:.3,vol:1,wh:1.1,bov:1.2}},
{id:'fal',n:'Falcão GT',b:'gt',c:'#f4f4f4',hp:510,kg:1430,red:9000,idle:900,g:[3.75,2.38,1.72,1.34,1.11,.96,.84],fd:3.97,cda:.62,mu:1.25,awd:0,turbo:0,shift:.22,p:3800,
 ds:'6 cilindros boxer 4.0 aspirado',tag:'Motor traseiro, boxer de seis que uiva até 9.000 rpm.',
 snd:{cyl:6,rev:2,amp:[1,.9,.98,.88,.97,.9],dl:[0,.45,.1,.5,.15,.4],p1:1.3,p2:.7,muf:1400,rasp:.3,dist:2,bass:.55,lope:.25,pop:.2,vol:.95}},
{id:'cin',n:'Cinco R5',b:'sedan',c:'#3f9a4a',hp:420,kg:1520,red:7000,idle:800,g:[3.6,2.19,1.52,1.14,.85,.67],fd:3.7,cda:.6,mu:1.08,awd:1,turbo:1,shift:.3,p:5000,
 ds:'5 cilindros 2.5 turbo',tag:'Cinco cilindros: um ronco rouco e quebrado que ninguém confunde.',
 snd:{cyl:5,rev:2,amp:[1,.9,.97,.86,.94],dl:[0,.25,.12,.3,.18],p1:1.45,p2:.85,muf:1050,rasp:.3,dist:2,bass:.7,lope:.3,pop:.3,vol:1,wh:1,bov:1.1}},
{id:'tro',n:'Trovão V10',b:'super',c:'#8fd14f',hp:640,kg:1560,red:8700,idle:900,g:[3.13,2.59,1.96,1.56,1.27,1.08,.92],fd:4.1,cda:.6,mu:1.2,awd:1,turbo:0,shift:.2,p:6500,
 ds:'V10 5.2 aspirado',tag:'V10 de supercarro: agudo, metálico e com estalos no alívio.',
 snd:{cyl:10,rev:2,amp:[1,.9,1,.92,.98,.9,1,.93,.97,.9],dl:[0,.4,0,.4,0,.4,0,.4,0,.4],p1:1.25,p2:.6,muf:1700,rasp:.3,dist:2.3,bass:.55,lope:.2,pop:.4,vol:.95}},
{id:'fen',n:'Fênix V12',b:'super',c:'#c1121f',hp:790,kg:1620,red:9000,idle:950,g:[3.08,2.19,1.63,1.29,1.03,.84,.69],fd:4.3,cda:.6,mu:1.3,awd:0,turbo:0,shift:.18,p:8500,
 ds:'V12 6.5 aspirado',tag:'Doze cilindros: um grito limpo de Fórmula 1 de rua.',
 snd:{cyl:12,rev:2,amp:[1,.96,1,.95,.99,.96,1,.95,.98,.96,1,.95],dl:[0,.2,0,.2,0,.2,0,.2,0,.2,0,.2],p1:1.1,p2:.5,muf:2100,rasp:.25,dist:2,bass:.45,lope:.1,pop:.3,vol:.9}},
{id:'fur',n:'Furacão FP8',b:'super',c:'#111418',hp:920,kg:1480,red:8500,idle:1000,g:[3.2,2.2,1.65,1.3,1.05,.86,.72],fd:4.0,cda:.58,mu:1.35,awd:0,turbo:1,shift:.15,p:11000,
 ds:'V8 4.0 biturbo (virabrequim plano)',tag:'Hipercarro. V8 plano que grita como dois 4 cilindros e dois turbos enormes.',
 snd:{cyl:8,rev:2,amp:[1,.93,1,.94,1,.93,1,.94],dl:[0,.3,0,.3,0,.3,0,.3],p1:1.3,p2:.7,muf:1600,rasp:.35,dist:2.4,bass:.6,lope:.2,pop:.45,vol:.95,wh:1.2,bov:1.3}}
];
const CBY={};CARS.forEach((c,i)=>{c.i=i;CBY[c.id]=c});

/* ================= PEÇAS ================= */
const PARTS=[
{k:'eng',n:'Motor',d:'Comando, pistões forjados e remapeamento.',fx:l=>'+'+(l*5)+'% de potência'},
{k:'exh',n:'Escape',d:'Coletor e escape esportivo. Mais força e ronco mais bravo, com estalos.',fx:l=>'+'+(l*2)+'% de potência · som '+['original','esportivo','esportivo','alto','muito alto','direto'][l]},
{k:'trb',n:'Turbo',d:'Turbina maior (ou kit turbo nos aspirados). Assobio e "pssh" nas trocas.',fx:(l,c)=>'+'+(l*(c.turbo?5:6))+'% de potência'},
{k:'gbx',n:'Câmbio',d:'Trocas mais rápidas: menos tempo sem força entre as marchas.',fx:l=>'troca '+Math.round(l*14)+'% mais rápida'},
{k:'tir',n:'Pneus',d:'Compostos mais macios até os slicks de arrancada. Menos patinada.',fx:l=>'+'+(l*8)+'% de aderência'},
{k:'sus',n:'Suspensão',d:'Transfere peso para a traseira na largada.',fx:l=>'+'+(l*4)+'% de tração na largada'},
{k:'wgt',n:'Alívio de peso',d:'Bancos concha, fibra de carbono, sem banco de trás.',fx:l=>'-'+(l*2.5).toString().replace('.',',')+'% de peso'},
{k:'nos',n:'Nitro',d:'Garrafa de óxido nitroso. Aperte NITRO na corrida.',fx:l=>l?(l>=3?2:1)+' carga(s) de +'+(20+l*5)+'%':'sem nitro'}];
const MAXL=5;
const partCost=(c,k,l)=>Math.round((18+c.i*10)*Math.pow(l,1.45)*(k==='nos'?1.2:1)/5)*5;
const PAINTS=['#e8432e','#c1121f','#ff7a00','#ffd23f','#8fd14f','#3f9a4a','#18b6a6','#2f63c9','#1d4fb8','#7b4dd6','#d81e5b','#ff8fc8','#f4f4f4','#9aa3ad','#3a3f47','#111418','#b08d57','#6b3e26'];
const PAINT_COST=30;

/* ================= LUGARES E RIVAIS ================= */
const VENUES=[
{n:'Avenida do Porto',sky:['#060b1d','#1b2550','#3a2d5c'],bld:'#0e1430',win:'#ffd98a',lamp:'#ffb35c',road:'#22242b',far:'#151a33'},
{n:'Rodovia ao entardecer',sky:['#2b1b47','#b5446e','#ffb36b'],bld:'#3a2340',win:'#ffe2a8',lamp:'#ffd28a',road:'#2a2629',far:'#5a2f4f'},
{n:'Pista do aeroporto',sky:['#020611','#0d1b38','#1c3358'],bld:'#0a1226',win:'#9fd3ff',lamp:'#d8ecff',road:'#1d2026',far:'#13213d'},
{n:'Viaduto de neon',sky:['#0a0016','#2a0846','#5a116b'],bld:'#160626',win:'#ff4fd8',lamp:'#4ff0ff',road:'#1c1724',far:'#2c0b40'},
{n:'Deserto ao amanhecer',sky:['#3d5a8a','#e39a6b','#ffd9a0'],bld:'#8a5a44',win:'#ffe7b8',lamp:'#fff1c9',road:'#3a3533',far:'#b87a55'},
{n:'Autódromo',sky:['#5aa0e8','#9fd0ff','#d6efff'],bld:'#5b6b7d',win:'#e9f4ff',lamp:'#ffffff',road:'#34363c',far:'#7d93a8'}];
const RIV=['Tico Faísca','Juju Pistão','Beto Rolamento','Lara Catraca','Dona Graxa','Nando Turbina','Kika Embreagem','Rafa Vela','Tati Nitro','Zé Bigorna',
 'Duda Biela','Malu Cárter','Gui Comando','Lia Escape','Barão da Avenida','Caio Coletor','Nina Diferencial','Toni Virabrequim','Bela Intercooler','Rainha da Madrugada',
 'Léo Válvula','Pri Blow-off','Dani Cabeçote','Fê Pistonada','Fantasma do Viaduto','Igor Corte-Giro','Sol Arrancada','Vito Slick','Mila Redline','Lenda do Asfalto'];
const NST=RIV.length,DIST=402;
const boss=s=>s%5===0;

/* ================= FÍSICA ================= */
const RW=.31,EFF=.86,GR=9.81;
const tq=(x,tb)=>{const g=tb?clamp(.72+1.05*x-.85*x*x,.3,1.2):clamp(.55+1.2*x-.95*x*x,.3,1.2);return x>1?g*Math.max(0,1-(x-1)*8):g};
const lvl=(up,k)=>(up&&up[k])|0;
function spec(c,up){
 const L=k=>lvl(up,k),tb=c.turbo||L('trb')>0;
 const hp=c.hp*(1+.05*L('eng'))*(1+.02*L('exh'))*(1+L('trb')*(c.turbo?.05:.06));
 const P={c,hp,tb:tb?1:0,kg:c.kg*(1-.025*L('wgt'))+75,red:c.red,idle:c.idle,g:c.g,fd:c.fd,cda:c.cda,
  mu:c.mu*(1+.08*L('tir')),rs:c.awd?.97:.52+.02*L('sus'),awd:c.awd,launch:1+.04*L('sus'),shift:c.shift*(1-.14*L('gbx')),
  nos:L('nos'),nb:.2+.05*L('nos'),nd:2+.4*L('nos'),nc:L('nos')?(L('nos')>=3?2:1):0,
  spool:c.red*(c.turbo?.38:.45)/(1+.0*L('trb')),spr:c.turbo?3.2:2.6,exh:L('exh')};
 // torque máximo a partir da potência
 let best=0;for(let x=.2;x<=1.0001;x+=.01){const w=x*c.red*Math.PI/30;best=Math.max(best,tq(x,P.tb)*w)}
 P.T=hp*735.5/best;P.revUp=3800+Math.min(4200,hp*9);P.revDn=3400;
 return P}
function racer(P){return{P,st:'pre',pos:0,v:0,gi:0,rpm:P.idle,slip:0,sh:0,cut:0,cutT:0,boost:0,nt:0,nl:P.nc,t:0,ft:0,top:0,spin:0,load:0,lift:0,fin:0,rt:0,bov:0,pops:0,msg:''}}
const wheelRpm=(r,gi)=>r.v/RW*r.P.g[gi]*r.P.fd*30/Math.PI;
function stepR(r,dt,thr){
 const P=r.P;r.bov=0;
 if(r.st==='pre'){
  const tgt=thr?P.red*1.03:P.idle;
  if(r.rpm<tgt)r.rpm=Math.min(tgt,r.rpm+P.revUp*dt*(r.rpm<P.red*.5?1.25:1));else r.rpm=Math.max(tgt,r.rpm-P.revDn*dt);
  if(r.rpm>=P.red){r.rpm=P.red-260;r.cut=1;r.cutT=.06}
  if(r.cutT>0){r.cutT-=dt;if(r.cutT<=0)r.cut=0}
  r.load=thr&&!r.cut?Math.min(1,.25+.75*(r.rpm-P.idle)/(P.red-P.idle)+.3):0;
  if(P.tb){const tg=thr?clamp((r.rpm-P.spool*1.2)/(P.red*.6),0,.35):0;r.boost+=(tg-r.boost)*Math.min(1,dt*P.spr)}
  return}
 if(r.st!=='go')return;
 r.t+=dt;const m=P.kg,ng=P.g.length;
 let wr=wheelRpm(r,r.gi),Fd=0;
 if(r.sh>0){
  r.sh-=dt;const nx=wheelRpm(r,Math.min(ng-1,r.gi+1));r.rpm+=(nx-r.rpm)*Math.min(1,dt*14);
  if(r.sh<=0){r.gi=Math.min(ng-1,r.gi+1);r.sh=0}
  r.load=0}
 else{
  if(r.slip){const dec=(2600-1700*thr*tq(r.rpm/P.red,P.tb))*(r.gi?2:1);r.rpm=Math.max(wr,r.rpm-Math.max(500,dec)*dt);if(r.rpm<=wr+40){r.slip=0}}
  else r.rpm=Math.max(wr,P.idle*.85);
  if(r.rpm<P.idle*.9&&r.gi===0){r.rpm=P.idle*.9}
  // corte de giro
  if(r.rpm>=P.red-20&&!r.cut){r.cut=1;r.cutT=.05}
  if(r.cutT>0){r.cutT-=dt;if(r.cutT<=0){r.cut=0;if(r.rpm>=P.red-20){r.cut=1;r.cutT=.05}}}
  const x=r.rpm/P.red,nos=r.nt>0?1+P.nb:1;
  const Te=P.T*tq(x,P.tb)*(1+r.boost*.0)*nos*thr*(r.cut?0:1)*(P.tb?(.62+.38*r.boost/.35):1);
  Fd=Te*P.g[r.gi]*P.fd*EFF/RW;
  r.load=thr&&!r.cut?clamp(.35+.65*thr*Math.min(1,Te/(P.T*.5)),0,1):0}
 // aderência
 const lt=r.t<1.2?P.launch:1;
 const Fg=P.mu*m*GR*(P.awd?P.rs:Math.min(.9,P.rs+clamp((r.acc||0)*.2/GR,0,.3)))*lt*(1+Math.min(.12,r.v*.002));
 let F=Fd;r.spin=0;
 if(Fd>Fg){const s=Fd/Fg-1;r.spin=Math.min(1,s*1.6);F=Fg*(s>.3?Math.max(.8,1-.25*(s-.3)):1);
  if(!r.sh&&s>.1)r.rpm=Math.min(P.red*1.01,Math.max(r.rpm,wr*(1+Math.min(.45,s*.35))))}
 const Fr=.5*1.2*P.cda*r.v*r.v+(r.v>.1?.012*m*GR:0);
 const a=(F-Fr)/(m*(1.04+.06/(r.gi+1)));
 r.acc=a;r.v=Math.max(0,r.v+a*dt);r.pos+=r.v*dt;r.top=Math.max(r.top,r.v);
 if(!r.ft&&r.pos>=18.3)r.ft=r.t;
 // turbo
 if(P.tb){const tg=thr&&!r.sh?clamp((r.rpm-P.spool)/(P.red*.35),0,1):0;const was=r.boost;r.boost+=(tg-r.boost)*Math.min(1,dt*(tg>r.boost?P.spr:6));if(was>.45&&(r.sh>0||!thr)&&!r.bovd){r.bov=1;r.bovd=1}if(r.boost<.25)r.bovd=0}
 if(r.nt>0)r.nt-=dt;
 if(!thr&&r.rpm>2500)r.lift=1;else r.lift=0;
 if(!r.fin&&r.pos>=DIST){r.fin=r.t}}
function shiftR(r){const P=r.P;if(r.st!=='go'||r.sh>0||r.gi>=P.g.length-1)return '';const q=r.rpm/P.red;let k,mul=1;
 if(q>=.985){k='Tarde';mul=1}else if(q>=.87){k='Perfeita!';mul=.65}else if(q>=.76){k='Boa';mul=.9}else{k='Cedo';mul=1.15}
 r.sh=P.shift*mul;r.slip=0;r.cut=0;return k}
function nosR(r){if(r.st!=='go'||r.nl<=0||r.nt>0)return false;r.nl--;r.nt=r.P.nd;return true}
function launchR(r,t){r.st='go';r.slip=1;r.rt=t;r.cut=0;r.cutT=0}
/* simulação de um piloto: sk 1 = perfeito */
function simRun(P,o){o=o||{};const r=racer(P),dt=1/120;r.rpm=o.lr||P.red*.6;launchR(r,0);r.t=o.rt||0;let guard=0,noD=false;
 while(!r.fin&&guard++<6000){const q=r.rpm/P.red;if(!r.sh&&q>=(o.sr||.95)&&r.gi<P.g.length-1)shiftR(r);
  if(!noD&&r.gi>=1&&r.nl>0&&!r.nt){nosR(r);if(r.nl<=0)noD=true}stepR(r,dt,1)}
 return{et:r.fin||99,ft:r.ft,top:r.top}}
const bestLaunch=(P,stp)=>{let best=99,lr=P.red*.6,res=[];for(let q=.3;q<=1.0001;q+=stp||.025){const t=simRun(P,{lr:P.red*q}).et;res.push([q,t]);if(t<best){best=t;lr=q}}
 const ok=res.filter(x=>x[1]<=best+.06).map(x=>x[0]);return{lr,best,lo:Math.min(...ok),hi:Math.max(...ok)}};
const etCache={};
const etOf=(c,L)=>{const k=c.id+L;if(etCache[k])return etCache[k];const up={};PARTS.forEach(p=>up[p.k]=L);const P=spec(c,up);const b=bestLaunch(P,.1);return etCache[k]={et:simRun(P,{lr:P.red*b.lr,sr:.95}).et,P,lr:b.lr}};
/* rivais: alvo de tempo por fase, do Fagulha original ao Furacão preparado */
let STAGES=null;
/* tabela calculada com a simulação (tempo-alvo de cada fase, do Fagulha original ao Furacão preparado) */
const STG='fag0:0.832 fag0:0.949 fag0:1.056 fag1:0.728 ves0:0.981 ves0:1.047 fag2:0.795 ves1:0.757 rot0:0.812 rot0:0.901 bri0:0.862 ves2:0.873 brv0:0.845 tor0:0.841 ral0:0.846 rot2:0.764 fal0:0.929 cin0:0.857 ral1:0.947 tro0:0.934 ral2:0.926 fal1:0.929 fal2:0.699 cin2:0.970 fur1:0.944 tro1:0.996 fen2:0.863 fen3:0.582 tro3:0.770 fur3:0.625'.split(' ');
function buildStages(){if(STAGES)return STAGES;STAGES=[];
 for(let s=1;s<=NST;s++){const k=STG[s-1].split(':')[0],m=+STG[s-1].split(':')[1],sk=clamp(.55+s*.015,.55,.97);
  STAGES.push({s,n:RIV[s-1],c:CBY[k.slice(0,3)],L:+k[3],m,sk,v:VENUES[Math.floor((s-1)/5)%VENUES.length],prize:Math.round((30+s*14)*(boss(s)?2.5:1)/5)*5})}
 return STAGES}

/* ================= SOM =================
   Cada voz é um motor: a cada ignição sai um pulso de pressão (com um pouco de ruído) que entra no escape.
   O escape é feito de dois tubos com ondas que vão e voltam (guias de onda) e um silencioso (filtros). */
function DSP(){
 class SVF{constructor(){this.l=0;this.b=0;this.h=0}run(x,f,q){const h=x-this.l-q*this.b;this.h=h;this.b+=f*h;this.l+=f*this.b;return this}}
 class Eng{
  constructor(sr){this.sr=sr;this.c=null;this.ph=0;this.rpm=800;this.tr=0;this.ld=0;this.tl=0;this.cut=0;this.sq=0;this.nos=0;this.bst=0;this.tb=0;this.bov=0;this.st=0;this.g=0;this.tg=0;this.exh=0;this.whp=0;this.stp=0;
   this.s=1234567;this.d1=new Float32Array(8192);this.d2=new Float32Array(8192);this.i1=0;this.i2=0;this.f1=0;this.f2=0;this.m1=0;this.m2=0;this.m3=0;this.hpx=0;this.hpy=0;this.bs=0;this.rs=0;this.inS=new SVF();this.scS=new SVF();this.scS2=new SVF();this.bvS=new SVF();this.nsS=new SVF();this.wob=0;this.cyl=[];this.popc=0}
  rnd(){let x=this.s;x^=x<<13;x^=x>>>17;x^=x<<5;this.s=x>>>0;return this.s/2147483648-1}
  msg(m){if(m.cfg)this.setCfg(m.cfg);if(m.rpm!=null)this.tr=m.rpm;if(m.ld!=null)this.tl=m.ld;if(m.cut!=null)this.cut=m.cut;if(m.sq!=null)this.sq=m.sq;if(m.nos!=null)this.nos=m.nos;if(m.bst!=null)this.tb=m.bst;if(m.st!=null)this.st=m.st;if(m.g!=null)this.tg=m.g;if(m.exh!=null)this.exh=m.exh;if(m.bov)this.bov=Math.max(this.bov,m.bov);if(m.jump){this.rpm=this.tr}}
  setCfg(c){this.c=c;const sr=this.sr;this.L1=Math.min(8000,Math.round(2*c.p1/343*sr));this.L2=Math.min(8000,Math.round(2*c.p2/343*sr));
   this.cyl=[];for(let k=0;k<c.cyl;k++)this.cyl.push({o:k/c.cyl,a:c.amp[k]||1,dl:Math.round((c.dl[k]||0)*sr/1000),w:-1,pa:0,t:-1,D:1,pop:0})}
  render(out,n){const c=this.c;if(!c){for(let i=0;i<n;i++)out[i]=0;return}
   const sr=this.sr,kr=1-Math.exp(-1/(.018*sr)),kl=1-Math.exp(-1/(.012*sr)),kg=1-Math.exp(-1/(.05*sr)),kb=1-Math.exp(-1/(.08*sr));
   const ex=this.exh,muf=c.muf*(1+ex*.45),am=1-Math.exp(-2*Math.PI*muf/sr),am2=1-Math.exp(-2*Math.PI*muf*1.8/sr),ab=1-Math.exp(-2*Math.PI*140/sr);
   const rasp=c.rasp*(1+ex*.35),dist=c.dist*(1+ex*.12),popA=(c.pop+ex*.12);
   for(let i=0;i<n;i++){
    this.rpm+=(this.tr-this.rpm)*kr;this.ld+=(this.tl-this.ld)*kl;this.g+=(this.tg-this.g)*kg;this.bst+=(this.tb-this.bst)*kb;
    const rpm=Math.max(30,this.rpm),f=rpm/60/c.rev,p0=this.ph;this.ph+=f/sr;let wrap=false;if(this.ph>=1){this.ph-=1;wrap=true}
    const cyc=1/f,iv=cyc/c.cyl,ld=this.ld,idleF=Math.max(0,1-(rpm-700)/2200);
    let x=0;
    for(let k=0;k<this.cyl.length;k++){const y=this.cyl[k];
     if(wrap?(y.o>p0||y.o<=this.ph):(p0<y.o&&this.ph>=y.o)){
      let a=(1+(y.a-1)*(.45+.55*idleF))*(.2+.8*ld)*(1+(c.lope*idleF*.7+.05)*this.rnd());let pop=0;
      if(this.cut)a*=.06;
      if(ld<.08&&rpm>2300&&!this.st&&Math.random()<popA*.06*(rpm/7000)){a=1.6+Math.random()*1.6;pop=1}
      if(this.st)a*=.55+.45*Math.random();
      a*=1+.22*this.nos;
      y.w=y.dl;y.pa=a;y.pp=pop}
     if(y.w>=0){if(y.w===0){y.t=0;y.a2=y.pa;y.pop=y.pp;y.D=Math.max(.0012*sr,Math.min(.016*sr,iv*sr*(c.sharp?1.1:1.6)))*(y.pop?2.2:1)}y.w--}
     if(y.t>=0){const u=y.t/y.D;if(u>=1){y.t=-1}else{const e=u<.1?u/.1:Math.exp(-(u-.1)*(c.sharp?6:4.2));x+=y.a2*(e*(y.pop?.6:1)+(rasp*(y.pop?2.2:1))*this.rnd()*e*(1-u));y.t++}}}
    // admissão
    const inN=this.inS.run(this.rnd(),Math.min(.9,2*Math.sin(Math.PI*(300+rpm*.12)/sr)),.7).b;
    x+=inN*ld*.05*(rpm/c.red||rpm/8000);
    // tubo 1 e tubo 2 (ondas de pressão indo e voltando)
    const r1=this.d1[(this.i1-this.L1+8192)&8191];this.f1+=(r1-this.f1)*.55;const y1=x-.58*this.f1;this.d1[this.i1]=y1;this.i1=(this.i1+1)&8191;
    const r2=this.d2[(this.i2-this.L2+8192)&8191];this.f2+=(r2-this.f2)*.5;const y2=y1-.42*this.f2;this.d2[this.i2]=y2;this.i2=(this.i2+1)&8191;
    let y=y1*.35+y2*.8;
    // silencioso
    this.m1+=(y-this.m1)*am;this.m2+=(this.m1-this.m2)*am;this.m3+=(y-this.m3)*am2;
    let o=this.m2*(1-ex*.08)+(y-this.m3)*rasp*.35+(this.m3-this.m2)*.25*(1+ex*.3);
    // grave do corpo do escape
    this.bs+=(o-this.bs)*ab;o+=this.bs*c.bass*1.2;
    // tira o DC
    const hy=o-this.hpx+.995*this.hpy;this.hpx=o;this.hpy=hy;o=hy;
    // saturação
    const dr=dist*(.55+.75*ld);o=Math.tanh(o*dr)/Math.tanh(dr);
    // turbo: assobio + chiado
    if(c.wh&&this.bst>.01){this.whp+=(1700+5600*this.bst)/sr;if(this.whp>1)this.whp-=1;const s=this.bst*this.bst;o+=Math.sin(2*Math.PI*this.whp)*.035*s*c.wh+this.nsS.run(this.rnd(),.95,.4).h*.012*s*c.wh}
    // válvula de alívio (pssh / tututu)
    if(this.bov>.002){const fl=c.bov>1.15?(.55+.45*Math.sin(i*.0026*2*Math.PI*(sr/48000)*18)):1;o+=this.bvS.run(this.rnd(),.55,.6).b*this.bov*.22*(c.bov||1)*fl;this.bov*=.99988}
    // nitro
    if(this.nos>.01)o+=this.rnd()*.03*this.nos;
    // pneu cantando
    if(this.sq>.01){this.wob+=.00004*(this.rnd());const fc=1900+700*Math.sin(this.wob*40)+300*this.rnd();const sv=this.scS.run(this.rnd(),2*Math.sin(Math.PI*fc/sr),.08).b;const sv2=this.scS2.run(this.rnd(),2*Math.sin(Math.PI*(fc*1.52)/sr),.1).b;o+=(sv*.07+sv2*.04)*this.sq}
    // motor de arranque
    if(this.st){this.stp+=(95+20*Math.sin(this.ph*6.28))/sr;if(this.stp>1)this.stp-=1;o+=((this.stp<.5?1:-1)*.03+this.rnd()*.01)*this.st}
    out[i]=o*this.g*(c.vol||1)*.5}}}
 return Eng}
const Snd={ctx:null,ok:false,mods:null,vs:[],master:null,
 async init(){if(this.ctx){if(this.ctx.state!=='running')try{await this.ctx.resume()}catch(e){}return}
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  let ctx;try{ctx=new AC({latencyHint:'interactive'})}catch(e){try{ctx=new AC()}catch(e2){return}}this.ctx=ctx;
  this.master=ctx.createGain();this.master.gain.value=0.9;const comp=ctx.createDynamicsCompressor();comp.threshold.value=-10;comp.ratio.value=4;comp.attack.value=.003;comp.release.value=.15;this.master.connect(comp);comp.connect(ctx.destination);
  this.wk=false;
  if(ctx.audioWorklet&&window.Blob&&window.URL){try{const src='const Eng=('+DSP.toString()+')();class P extends AudioWorkletProcessor{constructor(){super();this.e=new Eng(sampleRate);this.port.onmessage=m=>this.e.msg(m.data)}process(i,o){const ch=o[0];if(!ch||!ch[0])return true;this.e.render(ch[0],ch[0].length);for(let k=1;k<ch.length;k++)ch[k].set(ch[0]);return true}}registerProcessor("foco-eng",P);';
   const url=URL.createObjectURL(new Blob([src],{type:'application/javascript'}));await ctx.audioWorklet.addModule(url);this.wk=true}catch(e){this.wk=false}}
  this.Eng=DSP();this.ok=true;try{await ctx.resume()}catch(e){}},
 voice(){if(!this.ok)return null;const ctx=this.ctx;const g=ctx.createGain(),pan=ctx.createStereoPanner?ctx.createStereoPanner():null;let node,eng=null;
  if(this.wk){node=new AudioWorkletNode(ctx,'foco-eng',{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[1]})}
  else{node=ctx.createScriptProcessor(1024,0,1);eng=new this.Eng(ctx.sampleRate);node.onaudioprocess=e=>eng.render(e.outputBuffer.getChannelData(0),e.outputBuffer.length)}
  if(pan){node.connect(pan);pan.connect(g)}else node.connect(g);g.connect(this.master);
  const v={node,g,pan,set(m){if(eng)eng.msg(m);else node.port.postMessage(m)},vol(x){g.gain.setTargetAtTime(x,ctx.currentTime,.05)},panTo(x){if(pan)pan.pan.setTargetAtTime(clamp(x,-1,1),ctx.currentTime,.08)},
   kill(){try{node.disconnect();g.disconnect();if(pan)pan.disconnect()}catch(e){}if(eng)node.onaudioprocess=null}};
  this.vs.push(v);return v},
 killAll(){this.vs.forEach(v=>v.kill());this.vs=[]},
 beep(f,d,vol){if(!this.ok||mute())return;const c=this.ctx,o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.value=f;g.gain.setValueAtTime(vol||.08,c.currentTime);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+d);o.connect(g);g.connect(this.master);o.start();o.stop(c.currentTime+d+.02)},
 suspend(){if(this.ctx&&this.ctx.state==='running')this.ctx.suspend().catch(()=>{})},
 resume(){if(this.ctx&&this.ctx.state!=='running')this.ctx.resume().catch(()=>{})}};
const sndCfg=(c,up)=>Object.assign({},c.snd,{red:c.red,wh:c.snd.wh||(lvl(up,'trb')?.8:0),bov:c.snd.bov||(lvl(up,'trb')?1:0)});

/* ================= DESENHO DOS CARROS ================= */
const BODY={
 hatch:{L:3.95,tail:.30,deck:.04,ra:.16,rb:.50,rh:.395,wx:.69,hood:.27,nose:.2,wr:.17,wf:.82,rad:.08},
 sedan:{L:4.6,tail:.27,deck:.2,ra:.33,rb:.58,rh:.365,wx:.735,hood:.26,nose:.19,wr:.17,wf:.81,rad:.071},
 rally:{L:4.55,tail:.27,deck:.2,ra:.33,rb:.58,rh:.37,wx:.735,hood:.265,nose:.19,wr:.17,wf:.81,rad:.073,wing:1,scoop:1},
 coupe:{L:4.4,tail:.255,deck:.22,ra:.37,rb:.55,rh:.33,wx:.735,hood:.24,nose:.165,wr:.17,wf:.81,rad:.074},
 muscle:{L:4.8,tail:.28,deck:.22,ra:.38,rb:.555,rh:.345,wx:.70,hood:.285,nose:.225,wr:.16,wf:.81,rad:.073,scoop:1,stripe:1},
 gt:{L:4.5,tail:.25,deck:.07,ra:.40,rb:.55,rh:.32,wx:.75,hood:.21,nose:.15,wr:.18,wf:.83,rad:.075,wing:1},
 super:{L:4.6,tail:.235,deck:.15,ra:.37,rb:.5,rh:.265,wx:.70,hood:.165,nose:.11,wr:.18,wf:.82,rad:.074,wing:1,intake:1}};
const shade=(hex,k)=>{const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=k<0?0:255,t=Math.abs(k);r=Math.round(r+(f-r)*t);g=Math.round(g+(f-g)*t);b=Math.round(b+(f-b)*t);return 'rgb('+r+','+g+','+b+')'};
function bodyPath(ctx,B,X,Y){const P=[[.005,.06],[0,B.tail*.72],[.02,B.tail],[B.deck,B.tail+.012],[B.ra,B.rh],[B.rb,B.rh],[B.wx,B.hood+.016],[.93,B.nose+.03],[1,B.nose],[1.005,.075],[.975,.045],[.03,.045]];
 ctx.beginPath();ctx.moveTo(X((P[0][0]+P[P.length-1][0])/2),Y((P[0][1]+P[P.length-1][1])/2));
 for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];const sharp=i===4||i===5;if(sharp){ctx.lineTo(X(a[0]),Y(a[1]));ctx.lineTo(X((a[0]+b[0])/2),Y((a[1]+b[1])/2))}else ctx.quadraticCurveTo(X(a[0]),Y(a[1]),X((a[0]+b[0])/2),Y((a[1]+b[1])/2))}ctx.closePath()}
/* x = traseira, gy = chão, s = comprimento em px */
function drawCar(ctx,c,col,x,gy,s,o){o=o||{};const B=BODY[c.b];const sh=o.shake||0;const X=u=>x+u*s,Y=v=>gy-v*s-sh;const W=o.wa||0,up=o.up||{};
 // sombra
 ctx.save();ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.ellipse(X(.5),gy+s*.008,s*.52,s*.03,0,0,7);ctx.fill();ctx.restore();
 // farol (luz na frente)
 if(o.night){const g=ctx.createLinearGradient(X(1),0,X(1.9),0);g.addColorStop(0,'rgba(255,240,200,.35)');g.addColorStop(1,'rgba(255,240,200,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(X(.99),Y(B.nose-.02));ctx.lineTo(X(1.9),Y(B.nose+.1));ctx.lineTo(X(1.9),Y(-.03));ctx.closePath();ctx.fill()}
 bodyPath(ctx,B,X,Y);const gr=ctx.createLinearGradient(0,Y(B.rh),0,Y(.04));gr.addColorStop(0,shade(col,.35));gr.addColorStop(.45,col);gr.addColorStop(.75,shade(col,-.25));gr.addColorStop(1,shade(col,-.55));ctx.fillStyle=gr;ctx.fill();
 ctx.save();bodyPath(ctx,B,X,Y);ctx.clip();
 // arcos das rodas
 ctx.fillStyle='#0b0b0d';[B.wr,B.wf].forEach(w=>{ctx.beginPath();ctx.arc(X(w),Y(B.rad),B.rad*1.24*s,0,7);ctx.fill()});
 // reflexo
 ctx.fillStyle='rgba(255,255,255,.16)';ctx.fillRect(X(0),Y(Math.max(B.tail,B.hood)-.005),s,s*.012);
 if(B.stripe){ctx.fillStyle='rgba(255,255,255,.85)';ctx.fillRect(X(.02),Y(.155),s*.96,s*.016);ctx.fillRect(X(.02),Y(.13),s*.96,s*.008)}
 if(o.num){ctx.fillStyle='rgba(255,255,255,.9)';ctx.beginPath();ctx.arc(X(.47),Y(.15),s*.045,0,7);ctx.fill();ctx.fillStyle='#111';ctx.font='900 '+Math.round(s*.05)+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(o.num,X(.47),Y(.148))}
 // saia lateral
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(X(0),Y(.07),s,s*.03);
 ctx.restore();
 // vidros
 const belt=Math.max(B.tail,B.hood)+.022;ctx.beginPath();ctx.moveTo(X(B.deck+.035),Y(belt));ctx.lineTo(X(B.ra+.018),Y(B.rh-.02));ctx.lineTo(X(B.rb-.004),Y(B.rh-.02));ctx.lineTo(X(B.wx-.035),Y(belt));ctx.closePath();
 const gg=ctx.createLinearGradient(0,Y(B.rh),0,Y(belt));gg.addColorStop(0,'#2b3a55');gg.addColorStop(1,'#0c121e');ctx.fillStyle=gg;ctx.fill();
 ctx.save();ctx.clip();ctx.fillStyle='rgba(190,220,255,.22)';ctx.beginPath();ctx.moveTo(X(B.ra+.05),Y(B.rh));ctx.lineTo(X(B.ra+.1),Y(B.rh));ctx.lineTo(X(B.ra-.02),Y(belt));ctx.lineTo(X(B.ra-.07),Y(belt));ctx.fill();ctx.restore();
 // coluna do meio e portas
 const mid=(B.ra+B.rb)/2+.02;ctx.fillStyle=shade(col,-.35);ctx.fillRect(X(mid),Y(B.rh-.02),s*.018,(B.rh-.02-belt)*s);
 ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=Math.max(1,s*.004);ctx.beginPath();ctx.moveTo(X(B.wx-.045),Y(belt));ctx.lineTo(X(B.wx-.05),Y(.08));
 if(c.b!=='hatch'&&c.b!=='coupe'&&c.b!=='gt'&&c.b!=='super'){ctx.moveTo(X(mid+.009),Y(belt));ctx.lineTo(X(mid+.009),Y(.08))}
 ctx.moveTo(X(B.deck+.03),Y(belt));ctx.lineTo(X(B.deck+.01),Y(.09));ctx.stroke();
 ctx.fillStyle='rgba(0,0,0,.4)';ctx.fillRect(X(B.wx-.12),Y(belt-.03),s*.035,s*.008);
 // farol e lanterna
 ctx.fillStyle='#fff6d8';ctx.beginPath();ctx.ellipse(X(.975),Y(B.nose-.022),s*.022,s*.011,-.2,0,7);ctx.fill();
 ctx.fillStyle=o.brake?'#ff2a2a':'#b3121f';ctx.fillRect(X(-.002),Y(B.tail-.035),s*.02,s*.03);if(o.brake||o.night){ctx.fillStyle='rgba(255,40,40,.25)';ctx.beginPath();ctx.arc(X(0),Y(B.tail-.02),s*.05,0,7);ctx.fill()}
 // entrada de ar / capô
 if(B.scoop){ctx.fillStyle=shade(col,-.4);ctx.beginPath();ctx.moveTo(X(B.wx+.05),Y(B.hood+.012));ctx.lineTo(X(B.wx+.09),Y(B.hood+.035));ctx.lineTo(X(B.wx+.16),Y(B.hood+.03));ctx.lineTo(X(B.wx+.17),Y(B.hood+.0));ctx.fill()}
 if(B.intake){ctx.fillStyle='#0b0b0d';ctx.beginPath();ctx.moveTo(X(.24),Y(.2));ctx.quadraticCurveTo(X(.3),Y(.13),X(.36),Y(.18));ctx.lineTo(X(.33),Y(.2));ctx.fill()}
 // aerofólio
 if(B.wing||up.wing){ctx.fillStyle='#16181c';ctx.fillRect(X(.03),Y(B.tail+.07),s*.008,s*.06);ctx.fillRect(X(.1),Y(B.tail+.07),s*.008,s*.06);ctx.fillStyle=shade(col,-.3);ctx.beginPath();ctx.moveTo(X(-.02),Y(B.tail+.065));ctx.lineTo(X(.15),Y(B.tail+.075));ctx.lineTo(X(.15),Y(B.tail+.088));ctx.lineTo(X(-.02),Y(B.tail+.09));ctx.fill()}
 // ponteira do escape
 ctx.fillStyle='#8a8f98';ctx.fillRect(X(-.022),Y(.075),s*.03,s*.016);ctx.fillStyle='#222';ctx.fillRect(X(-.022),Y(.071),s*.006,s*.009);
 // rodas
 [B.wr,B.wf].forEach(w=>wheel(ctx,X(w),Y(B.rad),B.rad*s,W,up,c));}
function wheel(ctx,cx,cy,r,a,up,c){ctx.fillStyle='#111';ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fill();ctx.strokeStyle='#2a2a2e';ctx.lineWidth=r*.12;ctx.beginPath();ctx.arc(cx,cy,r*.88,0,7);ctx.stroke();
 const rimC=(up&&up.tir>=3)?'#d4af37':'#c9ced6';const rr=r*.64;ctx.fillStyle='#3a3d44';ctx.beginPath();ctx.arc(cx,cy,rr,0,7);ctx.fill();
 if(up&&up.eng>=2){ctx.fillStyle='#e0231b';ctx.beginPath();ctx.arc(cx,cy,rr*.82,-2.3,-1.0);ctx.lineTo(cx,cy);ctx.fill()}
 ctx.strokeStyle=rimC;ctx.lineWidth=r*.13;ctx.lineCap='round';ctx.beginPath();const n=c&&c.b==='muscle'?6:5;for(let i=0;i<n;i++){const t=a+i*Math.PI*2/n;ctx.moveTo(cx+Math.cos(t)*rr*.25,cy+Math.sin(t)*rr*.25);ctx.lineTo(cx+Math.cos(t)*rr*.92,cy+Math.sin(t)*rr*.92)}ctx.stroke();
 ctx.lineWidth=r*.07;ctx.beginPath();ctx.arc(cx,cy,rr,0,7);ctx.stroke();ctx.fillStyle=rimC;ctx.beginPath();ctx.arc(cx,cy,r*.13,0,7);ctx.fill()}
const thumb=(c,col,w,h,up)=>{const cv=document.createElement('canvas'),d=Math.min(2,window.devicePixelRatio||1);cv.width=w*d;cv.height=h*d;cv.style.width=w+'px';cv.style.height=h+'px';const x=cv.getContext('2d');x.scale(d,d);const B=BODY[c.b],s=Math.min(w*.9,(h*.84-4)/(B.rh+(B.wing?.02:0)));drawCar(x,c,col,(w-s)/2,h*.88,s,{up});return cv};

/* ================= ESTADO ================= */
let api=null,S=null,C=null,root=null,bound=false,scr='home',raf=0,gv=null,rv=null;
const mute=()=>!!(C&&C.mute);
const car=()=>CBY[C.cur]||CARS[0];
const ups=id=>C.up[id]||(C.up[id]={});
const paint=c=>C.paint[c.id]||c.c;
const pay=n=>{if(S.coins<n){api.toast('Faltam '+fmt(n-S.coins)+' moedas');return false}S.coins-=n;api.coins();api.save();return true};
const gain=n=>{S.coins+=n;api.coins();api.save()};

/* ================= TELAS ================= */
const CSS=`
.cr{position:relative;padding-bottom:18px}
.crh{position:relative;margin:0 -16px;background:radial-gradient(120% 90% at 50% 0%,#2a3350,#0b0e18 70%);color:#fff;overflow:hidden}
.crh canvas{display:block;width:100%;height:210px}
.crhi{padding:4px 16px 16px;display:grid;gap:10px}
.crt{display:flex;justify-content:space-between;align-items:flex-end;gap:10px}.crt h3{margin:0;font-size:24px;font-weight:900;line-height:1.1}.crt small{display:block;opacity:.75;font-weight:700;font-size:13px}
.crst{display:grid;grid-template-columns:auto 1fr auto;gap:4px 10px;align-items:center;font-size:12.5px;font-weight:800}
.crst i{display:block;height:7px;border-radius:9px;background:rgba(255,255,255,.14);overflow:hidden}.crst i b{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#ffd23f,#ff7a00)}
.crgo{display:grid;gap:2px;width:100%;padding:14px;border-radius:18px;background:linear-gradient(135deg,#ffd23f,#ff7a00);color:#2b1600;text-align:left;box-shadow:0 6px 0 #b45309}
.crgo b{font-size:19px;font-weight:900}.crgo span{font-size:13px;font-weight:800;opacity:.85}
.crgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}
.crb{border-radius:16px;padding:12px;background:var(--card);border:1px solid var(--line);text-align:left;display:grid;gap:2px;min-height:62px}.crb b{font-weight:900;font-size:15px}.crb span{font-size:12px;color:var(--mute);font-weight:700}
.creng{display:flex;gap:8px;margin-top:2px}
.creng button{flex:1;border-radius:99px;padding:10px 12px;font-weight:900;background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.25);min-height:44px;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.creng button.on{background:#ffd23f;color:#2b1600;border-color:transparent}
.crmute{position:absolute;top:10px;right:12px;z-index:2;width:40px;height:40px;border-radius:50%;background:rgba(0,0,0,.45);color:#fff;border:1px solid rgba(255,255,255,.25);display:grid;place-items:center}
.crmute svg{width:20px;height:20px}
.crhd{display:flex;align-items:center;gap:10px;margin:8px 0 12px}.crhd h3{margin:0;font-size:22px;font-weight:900;flex:1}.crhd button{border-radius:99px;border:1px solid var(--line);padding:8px 14px;font-weight:800;min-height:40px}
.crl{display:grid;gap:12px}
.crcard{border-radius:18px;border:1px solid var(--line);background:var(--card);padding:12px;display:grid;gap:8px}
.crcard .cv{border-radius:12px;background:linear-gradient(180deg,#26304a,#0d111c);display:grid;place-items:center;padding:4px 0}
.crcard h4{margin:0;font-size:18px;font-weight:900}.crcard p{margin:0;font-size:13px;color:var(--mute);font-weight:600}
.crrow{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.crrow .sp{flex:1}
.crbtn{border-radius:99px;padding:10px 16px;font-weight:900;background:var(--tom);color:#fff;min-height:42px}.crbtn.alt{background:transparent;color:var(--ink);border:1px solid var(--line)}.crbtn.crok{background:#3f9a4a}.crbtn:disabled{opacity:.45}
.crspec{display:flex;gap:6px;flex-wrap:wrap}.crspec span{font-size:12px;font-weight:800;padding:3px 9px;border-radius:99px;background:color-mix(in srgb,var(--ink) 8%,transparent)}
.crpart{display:grid;grid-template-columns:1fr auto;gap:6px 10px;align-items:center;padding:12px;border-radius:16px;border:1px solid var(--line);background:var(--card)}
.crpart h4{margin:0;font-size:16px;font-weight:900}.crpart p{margin:0;font-size:12.5px;color:var(--mute);font-weight:600;grid-column:1/-1}
.crdots{display:flex;gap:4px}.crdots i{width:16px;height:8px;border-radius:4px;background:color-mix(in srgb,var(--ink) 14%,transparent)}.crdots i.on{background:linear-gradient(90deg,#ffd23f,#ff7a00)}
.cret{padding:12px 14px;border-radius:16px;background:linear-gradient(135deg,#1b2238,#0d111c);color:#fff;display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:800}.cret b{font-size:22px;font-weight:900;color:#ffd23f}
.crpal{display:grid;grid-template-columns:repeat(6,1fr);gap:10px}.crpal button{aspect-ratio:1;border-radius:50%;border:3px solid var(--line)}.crpal button.on{border-color:var(--ink);transform:scale(1.08)}
.crst2{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}
.crstg{aspect-ratio:1;border-radius:14px;border:1px solid var(--line);background:var(--card);font-weight:900;font-size:17px;display:grid;place-items:center;position:relative}
.crstg.crok{background:#3f9a4a;color:#fff;border-color:transparent}.crstg.crnx{background:linear-gradient(135deg,#ffd23f,#ff7a00);color:#2b1600;border-color:transparent;box-shadow:0 0 0 3px color-mix(in srgb,#ff7a00 35%,transparent)}.crstg.crlk{opacity:.4}.crstg.crbs::after{content:'★';position:absolute;top:2px;right:5px;font-size:11px}
.crriv{display:flex;gap:12px;align-items:center}.crav{width:54px;height:54px;border-radius:50%;display:grid;place-items:center;font-weight:900;color:#fff;font-size:19px;flex:none}
.crrace{position:relative;margin:0 -16px;height:calc(100svh - 206px);min-height:300px;background:#05070d;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.crrace canvas{position:absolute;inset:0;width:100%;height:100%}
.crctl{position:absolute;left:0;right:0;bottom:0;padding:0 12px max(12px,env(safe-area-inset-bottom));display:flex;justify-content:space-between;align-items:flex-end;pointer-events:none}
.crctl button{pointer-events:auto;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;font-weight:900;color:#fff}
.crsh{width:104px;height:104px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#4a5568,#1a202c);border:3px solid rgba(255,255,255,.35);font-size:15px;line-height:1.1;box-shadow:0 6px 0 #000}
.crsh.crgreen{background:radial-gradient(circle at 35% 30%,#5ee87a,#138a2e);border-color:#b9ffc8}
.crsh:active,.crsh.dn{transform:translateY(4px);box-shadow:0 2px 0 #000}
.crgas{width:92px;height:132px;border-radius:22px 22px 30px 30px;background:repeating-linear-gradient(0deg,#2d3340 0 10px,#3b4252 10px 14px);border:3px solid rgba(255,255,255,.35);font-size:14px;box-shadow:0 6px 0 #000}
.crgas.dn{transform:translateY(4px) scaleY(.97);box-shadow:0 2px 0 #000;background:repeating-linear-gradient(0deg,#b45309 0 10px,#f59e0b 10px 14px)}
.crnos{position:absolute;left:32px;bottom:calc(136px + env(safe-area-inset-bottom));width:64px;height:64px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#60a5fa,#1e3a8a);border:2px solid #bfdbfe;font-size:11px;line-height:1.1}
.crnos:disabled{opacity:.3}.crnos.on{animation:crpulse .3s infinite alternate}
@keyframes crpulse{to{box-shadow:0 0 22px #60a5fa}}
.crx{position:absolute;top:10px;left:10px;z-index:2;border-radius:99px;padding:7px 12px;font-weight:800;background:rgba(0,0,0,.5);color:#fff;border:1px solid rgba(255,255,255,.25)}
.crres{position:absolute;inset:0;z-index:3;display:grid;place-items:center;padding:16px;background:rgba(5,7,13,.72);backdrop-filter:blur(3px)}
.crbox{width:min(400px,100%);border-radius:22px;background:#121726;color:#fff;padding:18px;display:grid;gap:12px;box-shadow:0 20px 60px rgba(0,0,0,.5);animation:crin .35s cubic-bezier(.2,1.4,.4,1)}
@keyframes crin{from{transform:scale(.85);opacity:0}}
.crbox h3{margin:0;font-size:30px;font-weight:900;text-align:center;letter-spacing:.02em}.crbox h3.w{color:#ffd23f}.crbox h3.l{color:#ff6b6b}
.crtab{display:grid;grid-template-columns:1fr auto auto;gap:6px 14px;font-size:14px;font-weight:700}.crtab b{font-weight:900;text-align:right;font-variant-numeric:tabular-nums}.crtab .h{opacity:.6;font-size:12px}
.crbox .crrow .crbtn.alt{color:#fff;border-color:rgba(255,255,255,.3)}
.crprize{text-align:center;font-weight:900;font-size:18px;color:#ffd23f}
#cars.gfs .crrace{height:calc(100svh - 74px - env(safe-area-inset-top) - env(safe-area-inset-bottom));min-height:240px}
#cars.gfs .cr{padding-bottom:0}
#cars.gfs .crh{margin:0 -16px}
`;
const ICON_SND='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>';
const ICON_MUTE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';
const muteBtn=()=>`<button class="crmute" data-mute aria-label="${mute()?'Ligar som':'Desligar som'}">${mute()?ICON_MUTE:ICON_SND}</button>`;
const setMute=()=>{C.mute=!C.mute;api.save();if(Snd.master)Snd.master.gain.setTargetAtTime(C.mute?0:.9,Snd.ctx.currentTime,.03);root.querySelectorAll('[data-mute]').forEach(b=>{b.innerHTML=mute()?ICON_MUTE:ICON_SND;b.setAttribute('aria-label',mute()?'Ligar som':'Desligar som')})};

const statBars=(c,up)=>{const P=spec(c,up),e=etOf0(c,up);const rows=[['Potência',P.hp/1100,fmt(P.hp)+' cv'],['Peso',1-(P.kg-900)/1000,fmt(P.kg-75)+' kg'],['Aderência',(P.mu*P.rs)/1.25,(P.mu*P.rs*100/1.2).toFixed(0)],['Câmbio',1-(P.shift-.1)/.35,(P.shift*1000|0)+' ms'],['Nitro',P.nos/5,P.nc?P.nc+'×':'—']];
 return `<div class="crst">${rows.map(r=>`<span>${r[0]}</span><i><b style="width:${clamp(r[1],.04,1)*100}%"></b></i><span>${r[2]}</span>`).join('')}</div><div class="crst" style="grid-template-columns:1fr auto"><span>Arrancada 402 m (pilotando perfeito)</span><span style="color:#ffd23f;font-size:15px">${sec(e)}</span></div>`};
const etMemo={};
const etOf0=(c,up)=>{const k=c.id+JSON.stringify(up||{});if(etMemo[k])return etMemo[k];const P=spec(c,up);const b=bestLaunch(P,.05);return etMemo[k]=simRun(P,{lr:P.red*b.lr,sr:.95}).et};

function render(){stopLoops();const el=$('crv');if(!el)return;
 if(scr==='home')home(el);else if(scr==='shop')shop(el);else if(scr==='parts')partsScr(el);else if(scr==='paint')paintScr(el);else if(scr==='stages')stagesScr(el);else if(scr==='race')raceScr(el)}
const toTop=()=>{const g=$('cars');if(!g)return;if(g.classList.contains('gfs'))g.scrollTop=0;else{const m=g.closest('main');if(m)m.scrollTop=0}};
const go=s=>{scr=s;render();toTop()};

/* ---------- garagem ---------- */
let engOn=false,revHold=false,gT=0,starter=0;
function home(el){const c=car(),up=ups(c.id);buildStages();const nx=Math.min(NST,C.stage),st=STAGES[nx-1];
 el.innerHTML=`<div class="crh">${muteBtn()}<canvas id="crgc"></canvas><div class="crhi">
 <div class="crt"><div><small>${esc(c.ds)}</small><h3>${esc(c.n)}</h3></div><div style="text-align:right"><small>Vitórias</small><b style="font-size:20px">${C.wins}</b></div></div>
 ${statBars(c,up)}
 <div class="creng"><button id="cron">${engOn?'Desligar motor':'Ligar motor'}</button><button id="crrev">Acelerar (segure)</button></div></div></div>
 <div style="margin-top:14px"><button class="crgo" id="crgo"><b>${C.stage>NST?'Campeão! Correr de novo':'Racha · Fase '+nx+(boss(nx)?' (chefe)':'')}</b><span>${C.stage>NST?'Você venceu todas as fases':'Contra '+esc(st.n)+' de '+esc(st.c.n)+' · prêmio '+fmt(st.prize)+' moedas'}</span></button></div>
 <div class="crgrid"><button class="crb" id="crsh"><b>Concessionária</b><span>${CARS.length} carros · ${C.own.length} na garagem</span></button><button class="crb" id="crpt"><b>Peças e melhorias</b><span>Motor, turbo, escape, nitro…</span></button>
 <button class="crb" id="crpn"><b>Pintura</b><span>${PAINTS.length} cores</span></button><button class="crb" id="crfs"><b>Fases</b><span>${Math.min(C.stage-1,NST)}/${NST} vencidas</span></button></div>
 <p class="note" style="margin-top:12px">Segure o acelerador, mantenha o ponteiro na faixa verde e solte a embreagem no verde. Troque de marcha quando as luzes ficarem azuis.</p>`;
 $('crgo').onclick=()=>startRace(Math.min(NST,C.stage));$('crsh').onclick=()=>go('shop');$('crpt').onclick=()=>go('parts');$('crpn').onclick=()=>go('paint');$('crfs').onclick=()=>go('stages');
 $('cron').onclick=async()=>{await Snd.init();if(engOn){engOn=false;if(gv){gv.set({g:0});}$('cron').textContent='Ligar motor';$('cron').classList.remove('on')}else{engStart()}};
 const rb=$('crrev');const dn=async e=>{e.preventDefault();rb.classList.add('on');revHold=true;if(!engOn)await engStart()},upF=()=>{rb.classList.remove('on');revHold=false};
 rb.addEventListener('pointerdown',dn);['pointerup','pointercancel','pointerleave'].forEach(v=>rb.addEventListener(v,upF));
 const cv=$('crgc');let last=performance.now(),P=spec(c,up),rpm=engOn?c.idle:0,wa=0,smoke=[],pT=0;
 const loop=t=>{const dt=Math.min(.05,(t-last)/1000);last=t;
  const d=Math.min(2,window.devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;if(cv.width!==Math.round(w*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
  const x=cv.getContext('2d');x.setTransform(d,0,0,d,0,0);
  // rotação no ponto morto
  let ld=0,cut=0;
  if(engOn){if(starter>0){starter-=dt;rpm=220+Math.sin(t/60)*60;if(starter<=0){rpm=c.idle*1.6}}
   else{const tg=revHold?P.red*1.03:c.idle;if(rpm<tg){rpm=Math.min(tg,rpm+P.revUp*dt);ld=1}else{rpm=Math.max(tg,rpm-P.revDn*.9*dt)}
    if(rpm>=P.red){rpm=P.red-300;pT=.06}if(pT>0){pT-=dt;cut=1;ld=0}if(!revHold&&rpm<=c.idle*1.02)ld=.12}}
  else rpm=Math.max(0,rpm-3000*dt);
  if(gv&&engOn)gv.set({rpm:Math.max(60,rpm),ld,cut,st:starter>0?1:0,g:1,exh:lvl(up,'exh'),bst:P.tb&&revHold?clamp((rpm-P.spool)/P.red,0,.3):0});
  // cena
  x.clearRect(0,0,w,h);const fl=h*.84;
  const bg=x.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#1b2236');bg.addColorStop(1,'#0b0e18');x.fillStyle=bg;x.fillRect(0,0,w,h);
  for(let i=0;i<5;i++){const lx=w*(.1+i*.2);const lg=x.createRadialGradient(lx,0,2,lx,0,h*.9);lg.addColorStop(0,'rgba(255,240,210,.25)');lg.addColorStop(1,'rgba(255,240,210,0)');x.fillStyle=lg;x.fillRect(0,0,w,h);x.fillStyle='#fff7e0';x.fillRect(lx-18,2,36,3)}
  x.fillStyle='#151a28';x.fillRect(0,fl,w,h-fl);x.strokeStyle='rgba(255,210,63,.5)';x.lineWidth=2;x.setLineDash([14,10]);x.beginPath();x.moveTo(0,fl+10);x.lineTo(w,fl+10);x.stroke();x.setLineDash([]);
  const s=Math.min(w*.8,h*2.3);const shake=engOn?(Math.sin(t/(revHold?18:35))*(starter>0?1.6:.6)+(Math.random()-.5)*.6*(rpm/P.red)):0;
  // fumaça do escape
  if(engOn&&Math.random()<(.15+ld*.5)*dt*60)smoke.push({x:(w-s)/2-s*.02,y:fl-s*.075,vx:-20-60*ld-Math.random()*20,vy:-8-Math.random()*8,r:3,a:.35});
  smoke=smoke.filter(p=>(p.a-=dt*.35)>0);smoke.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=dt*14;x.fillStyle='rgba(200,205,215,'+p.a*.5+')';x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()});
  drawCar(x,c,paint(c),(w-s)/2,fl,s,{shake,up,wa,brake:engOn&&!revHold,night:engOn});
  if(cut&&lvl(up,'exh')>=2){x.fillStyle='rgba(255,140,40,.9)';x.beginPath();x.moveTo((w-s)/2-s*.02,fl-s*.083);x.lineTo((w-s)/2-s*.08-Math.random()*s*.04,fl-s*.08);x.lineTo((w-s)/2-s*.02,fl-s*.07);x.fill()}
  // conta-giros mini
  if(engOn){x.fillStyle='rgba(0,0,0,.45)';x.fillRect(10,10,128,26);x.fillStyle=rpm>P.red*.9?'#ff4d4d':'#ffd23f';x.fillRect(14,26,120*clamp(rpm/P.red,0,1),6);x.fillStyle='#fff';x.font='800 12px system-ui';x.fillText(fmt(rpm)+' rpm',14,22)}
  raf=requestAnimationFrame(loop)};
 raf=requestAnimationFrame(loop);
 if(engOn){$('cron').classList.add('on');ensureGV(c)}}
const ensureGV=c=>{if(!Snd.ok)return;if(!gv){gv=Snd.voice()}if(gv){gv.set({cfg:sndCfg(c,ups(c.id)),rpm:c.idle,jump:1,g:engOn?1:0});gv.vol(.95)}};
async function engStart(){await Snd.init();if(!Snd.ok){api.toast('Som indisponível neste aparelho');return}const c=car();engOn=true;starter=.9;ensureGV(c);if(gv)gv.set({rpm:220,jump:1,g:1,st:1});const b=$('cron');if(b){b.textContent='Desligar motor';b.classList.add('on')}}
const stopEng=()=>{engOn=false;revHold=false;if(gv){gv.set({g:0})}};

/* ---------- concessionária ---------- */
function shop(el){stopEng();el.innerHTML=`<div class="crhd"><button id="crbk">‹ Garagem</button><h3>Concessionária</h3></div><p class="note" style="margin:0 0 12px">Cada carro tem o próprio motor e ronco. Toque em <b>Ouvir</b> para escutar antes de comprar.</p><div class="crl" id="crls"></div>`;
 $('crbk').onclick=()=>go('home');const ls=$('crls');
 CARS.forEach(c=>{const own=C.own.includes(c.id),cur=C.cur===c.id,P=spec(c,ups(c.id)),et=etOf0(c,own?ups(c.id):{});
  const d=document.createElement('div');d.className='crcard';d.innerHTML=`<div class="cv"></div><div class="crrow"><h4 class="sp">${esc(c.n)}</h4>${own?'':`<span class="chip"><i class="dot"></i>${c.p?fmt(c.p):'Grátis'}</span>`}</div><p>${esc(c.tag)}</p>
  <div class="crspec"><span>${esc(c.ds)}</span><span>${fmt(P.hp)} cv</span><span>${fmt(c.kg)} kg</span><span>${c.g.length} marchas</span><span>${c.awd?'tração 4x4':'tração traseira'}</span><span>402 m: ${sec(et)}</span></div>
  <div class="crrow"><button class="crbtn alt" data-hear>Ouvir</button><span class="sp"></span>${cur?'<button class="crbtn crok" disabled>Em uso</button>':own?'<button class="crbtn" data-use>Usar</button>':`<button class="crbtn" data-buy ${S.coins<c.p?'disabled':''}>Comprar</button>`}</div>`;
  d.querySelector('.cv').appendChild(thumb(c,paint(c),300,110,own?ups(c.id):{}));
  d.querySelector('[data-hear]').onclick=e=>hear(c,e.currentTarget);
  const u=d.querySelector('[data-use]');if(u)u.onclick=()=>{C.cur=c.id;api.save();api.toast(c.n+' na garagem');go('home')};
  const b=d.querySelector('[data-buy]');if(b)b.onclick=()=>{if(!pay(c.p))return;C.own.push(c.id);C.cur=c.id;api.save();api.toast('Comprou o '+c.n+'!');go('home')};
  ls.appendChild(d)})}
let hearT=0;
async function hear(c,btn){await Snd.init();if(!Snd.ok){api.toast('Som indisponível neste aparelho');return}if(mute()){api.toast('Som desligado. Ligue no botão de som da garagem.')}
 cancelAnimationFrame(hearT);if(!gv)gv=Snd.voice();if(!gv)return;const up=ups(c.id),P=spec(c,C.own.includes(c.id)?up:{});gv.set({cfg:sndCfg(c,C.own.includes(c.id)?up:{}),rpm:220,jump:1,g:1,st:1,exh:C.own.includes(c.id)?lvl(up,'exh'):0});gv.vol(.95);
 document.querySelectorAll('[data-hear]').forEach(b=>b.textContent='Ouvir');btn.textContent='Ouvindo…';
 // roteiro: partida, marcha lenta, 3 aceleradas, uma esticada até o corte, alívio com estalos
 const t0=performance.now();let rpm=220;const plan=[[0,.8,'st'],[.8,1.6,'idle'],[1.6,1.85,'rev',.55],[1.85,2.3,'off'],[2.3,2.55,'rev',.7],[2.55,3,'off'],[3,4.1,'rev',1.05],[4.1,5.4,'off'],[5.4,6.2,'idle']];
 let last=t0;const tick=t=>{const s=(t-t0)/1000,dt=Math.min(.05,(t-last)/1000);last=t;const ph=plan.find(p=>s>=p[0]&&s<p[1]);
  if(!ph){gv.set({g:0});btn.textContent='Ouvir';return}
  let ld=0,cut=0,st=0;if(ph[2]==='st'){st=1;rpm=220+Math.sin(s*40)*60}else if(ph[2]==='idle'){if(rpm<c.idle)rpm=c.idle*1.5;rpm+=(c.idle-rpm)*Math.min(1,dt*4);ld=.12}
  else if(ph[2]==='rev'){const tg=P.red*ph[3];rpm=Math.min(tg,rpm+P.revUp*dt);ld=1;if(rpm>=P.red*.995){rpm=P.red-300;cut=1;ld=0}}
  else{rpm=Math.max(c.idle,rpm-P.revDn*dt)}
  gv.set({rpm,ld,cut,st,bst:P.tb&&ph[2]==='rev'?clamp((rpm-P.spool)/P.red,0,.35):0,bov:P.tb&&ph[2]==='off'&&s-ph[0]<.03?1:0});
  hearT=requestAnimationFrame(tick)};hearT=requestAnimationFrame(tick)}

/* ---------- peças ---------- */
function partsScr(el){stopEng();const c=car(),up=ups(c.id);
 el.innerHTML=`<div class="crhd"><button id="crbk">‹ Garagem</button><h3>Peças · ${esc(c.n)}</h3></div><div class="cret"><span>Arrancada 402 m</span><b>${sec(etOf0(c,up))}</b></div><div class="crl" id="crpl" style="margin-top:12px"></div>`;
 $('crbk').onclick=()=>go('home');const pl=$('crpl');
 PARTS.forEach(p=>{const l=lvl(up,p.k),cost=l<MAXL?partCost(c,p.k,l+1):0;const d=document.createElement('div');d.className='crpart';
  d.innerHTML=`<div><h4>${p.n}</h4><div class="crdots">${Array.from({length:MAXL},(_,i)=>`<i class="${i<l?'on':''}"></i>`).join('')}</div></div>${l<MAXL?`<button class="crbtn" ${S.coins<cost?'disabled':''}>Nv ${l+1} · ${fmt(cost)}</button>`:'<button class="crbtn crok" disabled>Máximo</button>'}<p>${p.d} Agora: ${p.fx(l,c)}${l<MAXL?' → próximo: '+p.fx(l+1,c):''}</p>`;
  const b=d.querySelector('button:not([disabled])');if(b&&l<MAXL)b.onclick=()=>{if(!pay(cost))return;up[p.k]=l+1;api.save();api.toast(p.n+' nível '+(l+1)+' instalado');partsScr(el)};
  pl.appendChild(d)})}

/* ---------- pintura ---------- */
function paintScr(el){stopEng();const c=car();el.innerHTML=`<div class="crhd"><button id="crbk">‹ Garagem</button><h3>Pintura</h3></div><div class="crcard"><div class="cv" id="crpv"></div><p>Cada pintura custa ${PAINT_COST} moedas. A cor de fábrica volta de graça.</p><div class="crpal" id="crpal"></div></div>`;
 $('crbk').onclick=()=>go('home');const pv=$('crpv');const draw=col=>{pv.innerHTML='';pv.appendChild(thumb(c,col,300,110,ups(c.id)))};draw(paint(c));
 const pal=$('crpal');[c.c,...PAINTS.filter(x=>x!==c.c)].forEach((col,i)=>{const b=document.createElement('button');b.style.background=col;b.setAttribute('aria-label',i?'Cor '+col:'Cor de fábrica');if(paint(c)===col)b.className='on';
  b.onclick=()=>{if(paint(c)===col)return;if(i&&!pay(PAINT_COST))return;if(i)C.paint[c.id]=col;else delete C.paint[c.id];api.save();paintScr(el)};pal.appendChild(b)})}

/* ---------- fases ---------- */
function stagesScr(el){stopEng();buildStages();el.innerHTML=`<div class="crhd"><button id="crbk">‹ Garagem</button><h3>Fases</h3></div><p class="note" style="margin:0 0 12px">Cada 5 fases tem um chefe (★) e um lugar novo. Correr de novo uma fase vencida paga 40% do prêmio.</p><div class="crst2" id="crsg"></div><div id="crsd" style="margin-top:14px"></div>`;
 $('crbk').onclick=()=>go('home');const g=$('crsg');const show=s=>{const st=STAGES[s-1],won=s<C.stage;const P=spec(st.c,allUp(st.L));P.hp*=st.m;
  $('crsd').innerHTML=`<div class="crcard"><div class="crriv"><div class="crav" style="background:${st.c.c}">${esc(st.n.split(' ').map(w=>w[0]).slice(0,2).join(''))}</div><div><h4>${boss(s)?'Chefe · ':''}${esc(st.n)}</h4><p>Fase ${s} · ${esc(st.v.n)}</p></div></div>
  <div class="cv"></div><div class="crspec"><span>${esc(st.c.n)}</span><span>${fmt(P.hp)} cv</span><span>peças nível ${st.L}</span><span>habilidade ${Math.round(st.sk*100)}%</span><span>prêmio ${fmt(won?Math.round(st.prize*.4):st.prize)}</span></div>
  <button class="crbtn" id="crgo2" ${s>C.stage?'disabled':''}>${s>C.stage?'Vença a fase '+(s-1)+' primeiro':won?'Correr de novo':'Correr'}</button></div>`;
  $('crsd').querySelector('.cv').appendChild(thumb(st.c,st.c.c,300,110,allUp(st.L)));const b=$('crgo2');if(b&&s<=C.stage)b.onclick=()=>startRace(s)};
 for(let s=1;s<=NST;s++){const b=document.createElement('button');b.className='crstg'+(s<C.stage?' crok':s===C.stage?' crnx':' crlk')+(boss(s)?' crbs':'');b.textContent=s;b.onclick=()=>show(s);g.appendChild(b)}
 show(Math.min(NST,C.stage))}
const allUp=L=>{const u={};PARTS.forEach(p=>u[p.k]=L);return u};

/* ================= CORRIDA ================= */
let R=null;
function startRace(s){buildStages();stopEng();R={s,st:STAGES[s-1]};scr='race';render();toTop()}
function raceScr(el){const st=R.st,c=car(),up=ups(c.id);
 el.innerHTML=`<div class="crrace" id="crrace"><canvas id="crcv"></canvas><button class="crx" id="crq">✕ Sair</button>${muteBtn()}
 <div class="crctl"><button class="crsh" id="crshift">EMBRE-<br>AGEM</button><button class="crnos" id="crnos">NITRO</button><button class="crgas" id="crgas">ACELE-<br>RADOR</button></div></div>`;
 const P=spec(c,up),BP=spec(st.c,allUp(st.L));BP.T*=st.m;BP.hp*=st.m;const me=racer(P),bot=racer(BP);const lw=bestLaunch(P),bl=bestLaunch(BP);
 const ai={rt:lerp(.55,.17,st.sk)+Math.random()*.12*(1-st.sk),lr:clamp(bl.lr+(Math.random()-.5)*(1-st.sk)*.5,.3,1),sr:()=>clamp(.95+(Math.random()-.55)*(1-st.sk)*.35,.8,.995),nx:0};ai.nx=ai.sr();
 R=Object.assign(R,{rc:rivalCol(st,paint(c)),me,bot,P,BP,lw,ai,ph:'stage',t:0,tree:-1,green:0,thr:0,msg:'',msgT:0,parts:[],marks:[],fin:0,done:0,wa:0,wb:0,ft:0,fls:[],jump:0,cam:0});
 // som
 (async()=>{await Snd.init();if(!Snd.ok||!R||R.me!==me)return;if(gv){gv.set({g:0})}R.vm=gv||Snd.voice();gv=R.vm;R.vb=Snd.voice();if(R.vm){R.vm.set({cfg:sndCfg(c,up),rpm:c.idle,jump:1,g:1,st:0,exh:lvl(up,'exh')});R.vm.vol(.95);R.vm.panTo(0)}if(R.vb){R.vb.set({cfg:sndCfg(st.c,allUp(st.L)),rpm:st.c.idle,jump:1,g:1,exh:st.L});R.vb.vol(.3)}})();
 const gas=$('crgas'),sh=$('crshift'),nb=$('crnos');
 const gd=e=>{e.preventDefault();try{gas.setPointerCapture(e.pointerId)}catch(x){}R.thr=1;gas.classList.add('dn')},gu=()=>{R.thr=0;gas.classList.remove('dn')};
 gas.addEventListener('pointerdown',gd);['pointerup','pointercancel','lostpointercapture'].forEach(v=>gas.addEventListener(v,gu));
 sh.addEventListener('pointerdown',e=>{e.preventDefault();sh.classList.add('dn');doShift()});['pointerup','pointercancel','pointerleave'].forEach(v=>sh.addEventListener(v,()=>sh.classList.remove('dn')));
 nb.addEventListener('pointerdown',e=>{e.preventDefault();doNos()});
 [gas,sh,nb].forEach(b=>b.addEventListener('contextmenu',e=>e.preventDefault()));
 nb.hidden=!P.nc;nb.innerHTML='NITRO<br>×'+P.nc;
 $('crq').onclick=()=>{if(R&&R.ph!=='res'){killRace();go('home')}};
 let last=performance.now();const loop=t=>{const dt=Math.min(.05,(t-last)/1000);last=t;if(!R||R.me!==me)return;tickRace(dt);drawRace(t/1000);raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop)}
const say=(m,col)=>{R.msg=m;R.msgC=col||'#fff';R.msgT=1.4};
function doShift(){if(!R)return;const me=R.me;
 if(me.st==='pre'){if(R.ph==='stage'||R.ph==='tree'){if(R.ph==='tree'&&R.green){launchR(me,R.t-R.green);const q=me.rpm/R.P.red;const ok=q>=R.lw.lo-.02&&q<=R.lw.hi+.02;say(me.rt<.25?'Reação incrível! '+(me.rt*1000|0)+' ms':(ok?'Boa largada':q>R.lw.hi?'Giro alto: vai patinar!':'Giro baixo: o carro afogou'),ok?'#5ee87a':'#ffd23f');const b=$('crshift');if(b){b.classList.remove('crgreen');b.innerHTML='MARCHA<br>▲'}}
  else if(R.ph==='tree'){R.jump=1;me.st='out';say('Queimou a largada!','#ff6b6b');endRace(false,'Você soltou antes do verde.')}}return}
 const k=shiftR(me);if(k){say(k==='Perfeita!'?'Troca perfeita!':k==='Tarde'?'Trocou tarde':k==='Cedo'?'Trocou cedo':'Boa troca',k==='Perfeita!'?'#60a5fa':k==='Boa'?'#5ee87a':'#ffd23f');if(R.vm&&me.boost>.4)R.vm.set({bov:1})}}
function doNos(){if(!R)return;if(nosR(R.me)){say('NITRO!','#60a5fa');const b=$('crnos');if(b){b.classList.add('on');b.innerHTML='NITRO<br>×'+R.me.nl}}}
addEventListener('keydown',e=>{if(!R||scr!=='race'||!raf)return;const k=e.key.toLowerCase();if(k==='arrowup'||k==='w'){e.preventDefault();R.thr=1;const g=$('crgas');if(g)g.classList.add('dn')}else if((k===' '||k==='arrowright'||k==='d')&&!e.repeat){e.preventDefault();doShift()}else if((k==='n'||k==='shift')&&!e.repeat){doNos()}});
addEventListener('keyup',e=>{if(!R)return;const k=e.key.toLowerCase();if(k==='arrowup'||k==='w'){R.thr=0;const g=$('crgas');if(g)g.classList.remove('dn')}});
function tickRace(dt){const me=R.me,bot=R.bot,P=R.P,ai=R.ai;R.t+=dt;if(R.msgT>0)R.msgT-=dt;
 // árvore: pré-estágio, estágio, 3 amarelas, verde
 if(R.ph==='stage'&&R.t>1.6){R.ph='tree';R.treeT=R.t+.8+Math.random()*1.4;R.tree=0}
 if(R.ph==='tree'&&!R.green){const k=Math.floor((R.t-R.treeT)/.5);if(R.t>=R.treeT&&k>R.tree-1&&k<3&&k>=0&&R.tree!==k+1){R.tree=k+1;Snd.beep(660,.09,.05)}if(R.t>=R.treeT+1.5){R.green=R.t;R.tree=4;Snd.beep(1320,.25,.07);const b=$('crshift');if(b&&me.st==='pre'){b.classList.add('crgreen');b.innerHTML='SOLTAR!'}}}
 // bot
 if(bot.st==='pre'){bot.rpm+=((R.ph==='tree'?BPl():bot.P.idle)-bot.rpm)*Math.min(1,dt*5);bot.load=R.ph==='tree'?.7:.1;if(R.green&&R.t-R.green>=ai.rt)launchR(bot,ai.rt)}
 else if(bot.st==='go'&&!bot.fin){const q=bot.rpm/bot.P.red;if(!bot.sh&&q>=ai.nx&&bot.gi<bot.P.g.length-1){shiftR(bot);ai.nx=ai.sr();if(R.vb&&bot.boost>.4)R.vb.set({bov:1})}if(bot.gi>=1&&bot.nl>0&&!bot.nt&&Math.random()<dt*2)nosR(bot)}
 const steps=Math.max(1,Math.round(dt*240)),h=dt/steps;
 for(let i=0;i<steps;i++){stepR(me,h,me.st==='go'&&!me.fin?R.thr:(me.st==='pre'?R.thr:0));stepR(bot,h,bot.st==='go'&&!bot.fin?1:0);if(me.bov&&R.vm)R.vm.set({bov:1});if(bot.bov&&R.vb)R.vb.set({bov:.8})}
 if(me.st==='go'&&me.fin)me.v*=Math.pow(.55,dt);if(bot.fin)bot.v*=Math.pow(.6,dt);
 if(me.st==='pre'&&R.ph==='tree'&&R.green&&R.t-R.green>2.5&&!R.done){me.st='out';endRace(false,'Você não largou a tempo.')}
 // som
 const dx=bot.pos-me.pos;
 if(R.vm)R.vm.set({rpm:me.rpm,ld:me.st==='out'?0:me.load,cut:me.cut,sq:me.spin*(me.v>.5||me.st==='go'?1:0),nos:me.nt>0?1:0,bst:me.boost});
 if(R.vb){R.vb.set({rpm:bot.rpm,ld:bot.load,cut:bot.cut,sq:bot.spin*.7,nos:bot.nt>0?1:0,bst:bot.boost});R.vb.vol(.55/(1+Math.abs(dx)/12));R.vb.panTo(dx/25)}
 // partículas
 [[me,0],[bot,1]].forEach(([r,ln])=>{if(r.spin>.15&&r.st==='go'&&Math.random()<r.spin*1.6)R.parts.push({x:r.pos-3.6+Math.random()*.4,ln,y:0,vx:r.v*.2+Math.random()*2,vy:.5+Math.random(),r:.35,a:.55,k:'s'});
  if(r.nt>0&&Math.random()<.8)R.fls.push({x:r.pos-4.5,ln,a:1,blue:1});else if((r.cut||r.lift)&&r.P.exh>=1&&Math.random()<.25)R.fls.push({x:r.pos-4.5,ln,a:1})});
 R.parts=R.parts.filter(p=>(p.a-=dt*.45)>0);R.parts.forEach(p=>{p.x+=p.vx*dt*.2;p.y+=p.vy*dt;p.r+=dt*1.6});R.fls=R.fls.filter(f=>(f.a-=dt*9)>0);
 if(!R.done&&me.fin&&bot.fin)endRace(me.fin+me.rt<=bot.fin+bot.rt);
 if(!R.done&&(me.fin||bot.fin)){const a=me.fin?me.fin+me.rt:0,b=bot.fin?bot.fin+bot.rt:0;if(me.fin&&!bot.fin&&R.t-R.green>a+.01)endRace(true);else if(bot.fin&&!me.fin&&R.t-R.green>b+.01)endRace(false)}}
const BPl=()=>R.bot.P.red*R.ai.lr;
const rivalCol=(st,mine)=>{let col=st.c.c;if(col===mine)col=PAINTS[(st.s*7)%PAINTS.length];if(col===mine)col=PAINTS[(st.s*7+3)%PAINTS.length];return col};
function endRace(win,why){if(R.done)return;R.done=1;R.win=win;R.why=why||'';R.endT=R.t;setTimeout(()=>{if(R&&R.done)showRes()},win||why?1300:1100)}
function showRes(){if(!R||R.ph==='res')return;R.ph='res';const me=R.me,bot=R.bot,st=R.st,first=R.s>=C.stage;let prize=0;
 C.races=(C.races||0)+1;if(R.win){C.wins++;prize=first?st.prize:Math.round(st.prize*.4/5)*5;if(first)C.stage=R.s+1}else prize=me.st==='out'?0:5;
 const c=car(),et=me.fin?me.fin:0;if(et){C.best[c.id]=Math.min(C.best[c.id]||99,et)}if(prize)gain(prize);api.save();
 const tr=(a,b,c)=>`<span>${a}</span><b>${b}</b><b>${c}</b>`;const v=x=>x?fmt(x*3.6)+' km/h':'—',T=x=>x?sec(x):'—';
 const box=document.createElement('div');box.className='crres';box.innerHTML=`<div class="crbox"><h3 class="${R.win?'w':'l'}">${R.win?'VITÓRIA!':'DERROTA'}</h3>${R.why?`<p style="margin:0;text-align:center;opacity:.8">${esc(R.why)}</p>`:''}
 <div class="crtab"><span class="h"></span><b class="h">Você</b><b class="h">${esc(st.n.split(' ')[0])}</b>${tr('Reação',me.st!=='out'?(me.rt*1000|0)+' ms':'—',(bot.rt*1000|0)+' ms')}${tr('18 m (60 pés)',T(me.ft),T(bot.ft))}${tr('402 m',me.fin?T(me.fin):'faltou '+Math.max(1,Math.round(DIST-me.pos))+' m',bot.fin?T(bot.fin):'faltou '+Math.max(1,Math.round(DIST-bot.pos))+' m')}${tr('Velocidade final',v(me.top),v(bot.top))}</div>
 ${prize?`<div class="crprize">+${fmt(prize)} moedas</div>`:''}${R.win&&first&&R.s===NST?'<div class="crprize">Você é a nova Lenda do Asfalto!</div>':''}
 ${!R.win&&!R.why?`<p style="margin:0;font-size:13px;opacity:.8;text-align:center">Dica: ${tip()}</p>`:''}
 <div class="crrow">${R.win&&R.s<NST?`<button class="crbtn" data-nx>Próxima fase</button>`:''}<button class="crbtn ${R.win?'alt':''}" data-again>Correr de novo</button><span class="sp"></span><button class="crbtn alt" data-gar>Garagem</button></div></div>`;
 $('crrace').appendChild(box);
 const nx=box.querySelector('[data-nx]');if(nx)nx.onclick=()=>{killRace();startRace(R?R.s+1:1)};
 box.querySelector('[data-again]').onclick=()=>{const s=R.s;killRace();startRace(s)};box.querySelector('[data-gar]').onclick=()=>{killRace();go('home')}}
function tip(){const me=R.me,P=R.P;if(me.ft>2.6)return 'a largada foi fraca. Segure o giro dentro da faixa verde do conta-giros e solte no verde.';if(me.rt>.4)return 'solte a embreagem assim que acender o verde.';return P.nc?'use o nitro a partir da 2ª marcha e troque quando as luzes ficarem azuis.':'melhore o carro em Peças (motor, pneus e câmbio ajudam muito) ou compre um carro mais forte.'}
function killRace(){if(!R)return;const s=R.s;if(R.vb)R.vb.kill();if(R.vm){R.vm.set({g:0,sq:0,nos:0})}R=null;cancelAnimationFrame(raf);raf=0;return s}

/* ---------- desenho da corrida ---------- */
let bgSeed=null;
function drawRace(T){const cv=$('crcv');if(!cv||!R)return;const d=Math.min(2,window.devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
 if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
 const x=cv.getContext('2d');x.setTransform(d,0,0,d,0,0);const V=R.st.v,me=R.me,bot=R.bot,c=car();
 const L=4.5,cl=Math.min(w*.44,h*.3,300),ppm=cl/L;
 const gap=Math.max(0,bot.pos-me.pos);const want=clamp(Math.min(1-.25*clamp(me.v/70,0,1),(w*.3)/(gap*ppm+1)),.42,1);R.zm=R.zm?R.zm+(want-R.zm)*Math.min(1,(R.lastT?T-R.lastT:0)*2.5):want;const zoom=R.zm;const pp=ppm*zoom;
 const camX=me.pos-(w*.64)/pp;const sx=m=>(m-camX)*pp;
 const ctl=Math.max(150,Math.min(175,h*.26)),laneA=h-ctl-14,roadB=laneA+16,laneB=laneA-cl*.44,top=laneB-cl*.36;
 const dT=R.lastT?Math.min(.05,T-R.lastT):0;R.lastT=T;
 // céu
 const sk=x.createLinearGradient(0,0,0,top);sk.addColorStop(0,V.sky[0]);sk.addColorStop(.6,V.sky[1]);sk.addColorStop(1,V.sky[2]);x.fillStyle=sk;x.fillRect(0,0,w,top+2);
 const night=V.sky[2]<'#9';
 if(night){x.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<40;i++){const px=((i*97.3-camX*pp*.02)%w+w)%w,py=(i*53.7)%(top*.7);x.fillRect(px,py,1.3,1.3)}x.fillStyle='#f4efd6';x.beginPath();x.arc(w*.82,top*.22,Math.min(18,w*.04),0,7);x.fill()}
 else{x.fillStyle='rgba(255,240,200,.85)';x.beginPath();x.arc(w*.8,top*.55,Math.min(26,w*.06),0,7);x.fill()}
 // prédios (paralaxe)
 [[.12,V.far,.55,1],[.3,V.bld,.85,2]].forEach(([f,col,hm,sd])=>{const off=camX*pp*f;const bw=46;const i0=Math.floor(off/bw)-1;for(let i=i0;i<i0+w/bw+3;i++){const r=hash(i*7+sd),bh=top*(.25+r*.6)*hm,bx=i*bw-off;x.fillStyle=col;x.fillRect(bx,top-bh,bw-4,bh);
   if(sd===2){x.fillStyle=V.win;let ry=0;for(let yy=top-bh+6;yy<top-6;yy+=9,ry++)for(let cx2=0;cx2<4;cx2++)if(hash(i*131+ry*7+cx2*3)>.55){x.globalAlpha=.5+.4*hash(i+ry);x.fillRect(bx+5+cx2*9,yy,4,5)}x.globalAlpha=1}}});
 // muro e público
 x.fillStyle='#1a1c22';x.fillRect(0,top-6,w,10);
 // estrada
 const rg=x.createLinearGradient(0,top,0,roadB);rg.addColorStop(0,shade(V.road,.08));rg.addColorStop(1,V.road);x.fillStyle=rg;x.fillRect(0,top+4,w,roadB-top);
 x.fillStyle='#0b0c10';x.fillRect(0,roadB,w,h-roadB);
 // faixas
 x.fillStyle='rgba(255,255,255,.75)';const dash=6;for(let m=Math.floor(camX/dash)*dash;m<camX+w/pp+dash;m+=dash){if(Math.floor(m/dash)%2)continue;x.fillRect(sx(m),(laneB+laneA)/2-14,3*pp,3)}
 x.fillStyle='#ffd23f';x.fillRect(0,top+8,w,2);x.fillRect(0,roadB-4,w,3);
 // postes com luz
 for(let m=Math.floor(camX/25)*25;m<camX+w/pp+25;m+=25){const px=sx(m);x.fillStyle='#2b2f38';x.fillRect(px-2,top-h*.22,4,h*.22+8);x.fillRect(px-2,top-h*.22,26,3);const lg=x.createRadialGradient(px+22,top-h*.21,1,px+22,top+h*.1,h*.35);lg.addColorStop(0,V.lamp+'cc');lg.addColorStop(1,V.lamp+'00');x.fillStyle=lg;x.globalAlpha=night?.55:.18;x.beginPath();x.moveTo(px+22,top-h*.21);x.lineTo(px-60,roadB);x.lineTo(px+110,roadB);x.fill();x.globalAlpha=1;x.fillStyle=V.lamp;x.fillRect(px+16,top-h*.215,12,4)}
 // placas de distância
 for(let m=100;m<DIST;m+=100){const px=sx(m);if(px<-60||px>w+60)continue;x.fillStyle='#f4f4f4';x.fillRect(px-20,top-38,40,22);x.fillStyle='#111';x.font='900 12px system-ui';x.textAlign='center';x.fillText(m+' m',px,top-23);x.fillStyle='#555';x.fillRect(px-1,top-16,2,18)}
 // linha de largada e chegada
 const sl=sx(0);if(sl>-40&&sl<w+40){x.fillStyle='#fff';x.fillRect(sl,top+10,4,roadB-top-14)}
 const fl=sx(DIST);if(fl>-80&&fl<w+80){for(let i=0;i<14;i++)for(let j=0;j<2;j++){x.fillStyle=(i+j)%2?'#111':'#fff';x.fillRect(fl+j*6,top+10+i*(roadB-top-14)/14,6,(roadB-top-14)/14)}
  x.fillStyle='#d1d5db';x.fillRect(fl-4,top-h*.25,5,h*.25+10);x.fillRect(fl+40,top-h*.25,5,h*.25);x.fillStyle='#e8432e';x.fillRect(fl-6,top-h*.27,54,18);x.fillStyle='#fff';x.font='900 11px system-ui';x.textAlign='center';x.fillText('CHEGADA',fl+21,top-h*.27+13)}
 // fumaça atrás
 drawParts(x,sx,pp,laneB,laneA,0);
 // carros (rival atrás, menor)
 const bs=pp*L*.86,ms=pp*L;
 R.wb+=bot.v/.31*dT*(bot.spin>.3?1.4:1);R.wa+=me.v/.31*dT*(me.spin>.3?1.4:1);
 drawFl(x,sx(bot.pos-L),bs,laneB,1);drawCar(x,R.st.c,R.rc,sx(bot.pos-L),laneB,bs,{wa:R.wb,up:allUp(R.st.L),night,num:R.s,shake:bot.st==='pre'?Math.sin(T*40)*.6:0});
 drawFl(x,sx(me.pos-L),ms,laneA,0);drawCar(x,c,paint(c),sx(me.pos-L),laneA,ms,{wa:R.wa,up:ups(c.id),night,shake:me.st==='pre'?Math.sin(T*(R.thr?60:30))*(R.thr?1:.5):0,brake:me.fin>0});
 drawParts(x,sx,pp,laneB,laneA,1);
 // linhas de velocidade
 if(me.v>25){x.strokeStyle='rgba(255,255,255,'+clamp((me.v-25)/60,0,.35)+')';x.lineWidth=1.5;for(let i=0;i<10;i++){const yy=top+hash(i+Math.floor(T*20))*(roadB-top),xx=hash(i*3+Math.floor(T*20))*w;x.beginPath();x.moveTo(xx,yy);x.lineTo(xx-40-me.v,yy);x.stroke()}}
 // rival fora da tela
 const bx=sx(bot.pos);if(bx>w+10||bx<-10){const ah=bx>w;x.fillStyle='rgba(0,0,0,.55)';const ax=ah?w-86:8;x.fillRect(ax,laneB-44,78,24);x.fillStyle='#fff';x.font='800 12px system-ui';x.textAlign='center';x.fillText((ah?'▶ ':'◀ ')+Math.abs(bot.pos-me.pos).toFixed(0)+' m',ax+39,laneB-27)}
 R.lay={laneA,roadB,ctl};
 hud(x,w,h,T)}
function drawParts(x,sx,pp,laneB,laneA,front){R.parts.forEach(p=>{if((p.ln===0)!==!!front)return;const gy=p.ln?laneB:laneA,sc=p.ln?.86:1;x.fillStyle='rgba(220,222,228,'+p.a*.6+')';x.beginPath();x.arc(sx(p.x),gy-(p.y+.3)*pp*sc,p.r*pp*sc,0,7);x.fill()})}
function drawFl(x,x0,s,gy,ln){R.fls.forEach(f=>{if(f.ln!==ln)return;const pp=s/4.5,px=x0-s*.02,py=gy-s*.083,len=pp*(f.blue?1.2:.6)*(.6+Math.random()*.6);const g=x.createLinearGradient(px,0,px-len,0);g.addColorStop(0,f.blue?'rgba(180,220,255,'+f.a+')':'rgba(255,230,140,'+f.a+')');g.addColorStop(.5,f.blue?'rgba(80,140,255,'+f.a*.8+')':'rgba(255,120,30,'+f.a*.8+')');g.addColorStop(1,'rgba(255,80,0,0)');x.fillStyle=g;x.beginPath();x.moveTo(px,py-pp*.08);x.lineTo(px-len,py);x.lineTo(px,py+pp*.08);x.fill()})}
const hash=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
function hud(x,w,h,T){const me=R.me,bot=R.bot,P=R.P;
 // progresso
 const pw=w-200,px=100;x.fillStyle='rgba(0,0,0,.5)';x.fillRect(px,14,pw,8);x.fillStyle='#ffd23f';x.fillRect(px,14,pw*clamp(me.pos/DIST,0,1),8);
 const dot=(p,col,yy)=>{x.fillStyle=col;x.beginPath();x.arc(px+pw*clamp(p/DIST,0,1),yy,6,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=2;x.stroke()};dot(bot.pos,R.rc,18);dot(me.pos,paint(car()),18);
 x.fillStyle='#fff';x.font='800 11px system-ui';x.textAlign='center';x.fillText('Fase '+R.s+' · '+R.st.v.n+' · '+Math.max(0,DIST-me.pos).toFixed(0)+' m',w/2,38);
 // árvore
 if(R.ph!=='res'&&(!R.green||R.t-R.green<1.2)){const tx=w/2,ty=56;x.fillStyle='rgba(0,0,0,.65)';x.fillRect(tx-34,ty,68,R.tree>=0?118:40);
  const L=(i,on,col)=>{x.fillStyle=on?col:'#2a2d34';x.beginPath();x.arc(tx-14,ty+14+i*21,8,0,7);x.arc(tx+14,ty+14+i*21,8,0,7);x.fill();if(on){x.fillStyle=col.replace(')',',.35)').replace('rgb','rgba');}};
  L(0,true,'#fff7d1');if(R.tree>=0){L(1,R.tree>=1&&R.tree<4,'#ffb020');L(2,R.tree>=2&&R.tree<4,'#ffb020');L(3,R.tree>=3&&R.tree<4,'#ffb020');L(4,R.tree>=4,'#34e06b')}}
 // dica antes da largada
 if(me.st==='pre'&&R.ph!=='res'){x.fillStyle='rgba(0,0,0,.55)';const tw=Math.min(w-20,330);x.fillRect(w/2-tw/2,182,tw,40);x.fillStyle='#fff';x.font='800 12.5px system-ui';x.textAlign='center';x.fillText(R.green?'SOLTE A EMBREAGEM!':'Segure o ACELERADOR com o giro na faixa verde',w/2,198);x.fillText(R.green?'':'e toque na EMBREAGEM quando acender o verde',w/2,215)}
 // mensagem
 if(R.msgT>0){x.globalAlpha=clamp(R.msgT*2,0,1);x.font='900 '+Math.round(Math.min(30,w*.07))+'px system-ui';x.textAlign='center';x.lineWidth=5;x.strokeStyle='rgba(0,0,0,.7)';x.strokeText(R.msg,w/2,h*.36);x.fillStyle=R.msgC;x.fillText(R.msg,w/2,h*.36);x.globalAlpha=1}
 // conta-giros
 const r=Math.min(66,(w-250)/2-6,R.lay?R.lay.ctl*.4:60),cx=w/2+(w<500?6:0),cy=h-r-16;
 x.fillStyle='rgba(8,10,16,.85)';x.beginPath();x.arc(cx,cy,r+8,0,7);x.fill();x.strokeStyle='rgba(255,255,255,.2)';x.lineWidth=2;x.stroke();
 const a0=Math.PI*.75,a1=Math.PI*2.25,ang=q=>a0+(a1-a0)*clamp(q,0,1.05);
 if(me.st==='pre'){x.strokeStyle='#34e06b';x.lineWidth=9;x.beginPath();x.arc(cx,cy,r-4,ang(R.lw.lo),ang(R.lw.hi));x.stroke()}
 x.strokeStyle='#e0231b';x.lineWidth=6;x.beginPath();x.arc(cx,cy,r-3,ang(.9),ang(1));x.stroke();
 const max=Math.ceil(P.red/1000);x.fillStyle='#fff';x.font='700 '+Math.round(r*.16)+'px system-ui';x.textAlign='center';x.textBaseline='middle';
 for(let k=0;k<=max;k++){const q=k*1000/P.red;if(q>1.02)break;const a=ang(q);x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.moveTo(cx+Math.cos(a)*(r-2),cy+Math.sin(a)*(r-2));x.lineTo(cx+Math.cos(a)*(r-10),cy+Math.sin(a)*(r-10));x.stroke();x.fillText(k,cx+Math.cos(a)*(r-20),cy+Math.sin(a)*(r-20))}
 const na=ang(me.rpm/P.red);x.strokeStyle='#ff5a36';x.lineWidth=3;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(na)*(r-6),cy+Math.sin(na)*(r-6));x.stroke();x.fillStyle='#ddd';x.beginPath();x.arc(cx,cy,5,0,7);x.fill();
 x.font='900 '+Math.round(r*.42)+'px system-ui';x.fillStyle='#ffd23f';x.fillText(me.st==='pre'?'N':me.sh>0?'–':String(me.gi+1),cx,cy+r*.38);
 x.font='800 '+Math.round(r*.2)+'px system-ui';x.fillStyle='#fff';x.fillText(Math.round(me.v*3.6)+' km/h',cx,cy+r*.75);
 // luzes de troca
 const q=me.rpm/P.red,n=8,lw=Math.min(14,r*.17);for(let i=0;i<n;i++){const on=q>=.6+i*.045;let col=i<3?'#34e06b':i<6?'#ffd23f':'#ff3b30';if(q>=.87&&me.st==='go')col=Math.floor(T*14)%2?'#60a5fa':'#1d4ed8';x.fillStyle=on?col:'#2a2d34';x.beginPath();x.arc(cx-(n-1)*lw*.5+i*lw,cy-r-13,lw*.34,0,7);x.fill()}
 if(P.tb){x.fillStyle='rgba(8,10,16,.8)';x.fillRect(cx-r,cy-r-26,2*r,12);x.fillStyle='#60a5fa';x.fillRect(cx-r+2,cy-r-24,(2*r-4)*clamp(me.boost,0,1),8);x.fillStyle='#fff';x.font='800 9px system-ui';x.fillText('TURBO',cx,cy-r-31)}
 x.textBaseline='alphabetic'}

/* ================= CONTROLE ================= */
function stopLoops(){cancelAnimationFrame(raf);raf=0;cancelAnimationFrame(hearT)}
function initC(s){if(!s.cars||typeof s.cars!=='object')s.cars={};const c=s.cars;if(!Array.isArray(c.own)||!c.own.length)c.own=['fag'];if(!c.cur||!CBY[c.cur]||!c.own.includes(c.cur))c.cur=c.own[0];if(!c.up||typeof c.up!=='object')c.up={};if(!c.paint||typeof c.paint!=='object')c.paint={};if(!(c.stage>=1))c.stage=1;c.wins=c.wins|0;c.races=c.races|0;if(!c.best||typeof c.best!=='object')c.best={};if(c.mute==null)c.mute=false}
function bind(){if(!document.getElementById('crcss')){const st=document.createElement('style');st.id='crcss';st.textContent=CSS;document.head.appendChild(st)}
 root.addEventListener('click',e=>{if(e.target.closest('[data-mute]'))setMute()});
 document.addEventListener('visibilitychange',()=>{if(!raf&&scr!=='home')return;if(document.hidden)Snd.suspend();else if(api&&root&&!root.closest('[hidden]'))Snd.resume()})}
window.CarGame={_R:()=>R,_start:s=>startRace(s),_snd:()=>({ok:Snd.ok,wk:Snd.wk,st:Snd.ctx&&Snd.ctx.state,vs:Snd.vs.length}),CARS,PARTS,spec,simRun,bestLaunch,etOf,buildStages,DSP,partCost,
 init(s){initC(s)},
 open(a){api=a;S=a.S;initC(S);C=S.cars;root=$('cars');if(!bound){bind();bound=true}scr='home';engOn=false;Snd.init().then(()=>{if(Snd.master)Snd.master.gain.value=mute()?0:.9});render();toTop()},
 close(){stopLoops();if(R)killRace();stopEng();R=null;Snd.killAll();gv=null;Snd.suspend()}};
})();
