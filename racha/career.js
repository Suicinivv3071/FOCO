/* Racha · Modo carreira: cidade, guia Mestre Dico, chefões, capangas, cartas e corridas da cidade */
(function(){
'use strict';
const N=()=>window.CarGame&&window.CarGame.net;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
/* ---------- personagens ---------- */
const P={
 dico:{n:'Mestre Dico',skin:'#c98f63',hair:'#b9bcc2',cap:'#6b4a2b',stache:'#b9bcc2',shirt:'#e8742a',scar:1,gold:1,age:1},
 zeca:{n:'Zeca Faísca',skin:'#e0ac80',hair:'#2a1a10',shirt:'#3b82f6',cap:'#111',chain:1},
 neide:{n:'Dona Neide',skin:'#b97a52',hair:'#5b1f6b',shirt:'#e11d74',glasses:1,long:1},
 bira:{n:'Bira Pneu Liso',skin:'#d49a6a',hair:'#111',shirt:'#222',beard:1,bandana:'#e8432e',big:1},
 rato:{n:'Rato do Cais',skin:'#caa07c',hair:'#3a2a1a',shirt:'#0f766e',cap:'#0f3d3a',thin:1},
 cacau:{n:'Cacau',skin:'#8a5a3c',hair:'#111',shirt:'#facc15',long:1,glasses:1},
 marlene:{n:'Marlene Turbo',skin:'#e6b48e',hair:'#c1121f',shirt:'#111',long:1,goggles:1,scar:1},
 neon:{n:'Dr. Neon',skin:'#e0b090',hair:'#7b4dd6',shirt:'#0ea5e9',glasses:1,neon:1},
 lalo:{n:'Lalo Cifrão',skin:'#d9a273',hair:'#111',shirt:'#14532d',gold:1,chain:1,stache:'#111'},
 tigrao:{n:'Tigrão do Porto',skin:'#bf8458',hair:'#111',shirt:'#f59e0b',beard:1,big:1,tiger:1,cap:'#7c2d12'},
 dutra:{n:'Os Gêmeos Dutra',skin:'#d8a47a',hair:'#222',shirt:'#e5e7eb',cap:'#2f63c9',twins:1},
 kira:{n:'Kira Drift',skin:'#e8c4a0',hair:'#18b6a6',shirt:'#1d1d1d',long:1,goggles:1},
 valeria:{n:'Valéria Sombra',skin:'#caa186',hair:'#0b0b10',shirt:'#3b0764',long:1,shade:1,scar:1},
 trovao:{n:'Zé do Trovão',skin:'#c58c60',hair:'#8a8a8a',shirt:'#7f1d1d',beard:1,big:1,cap:'#111'},
 vikinga:{n:'Vikinga',skin:'#f0cfae',hair:'#f2d16b',shirt:'#1e3a8a',long:1,braid:1,big:1},
 barao:{n:'O Barão',skin:'#e4bf9c',hair:'#d8d8d8',shirt:'#0b0b10',stache:'#d8d8d8',monocle:1,suit:1,gold:1}
};
function person(x,id,cx,cy,s){const p=P[id]||P.zeca;const sk=p.skin;x.save();x.translate(cx,cy);x.scale(s,s);
 if(p.twins){x.save();x.translate(-26,4);x.scale(.86,.86);body(x,p);head(x,p);x.restore();x.save();x.translate(26,4);x.scale(.86,.86);body(x,Object.assign({},p,{shirt:'#c7cbd1',cap:'#c1121f'}));head(x,Object.assign({},p,{cap:'#c1121f'}));x.restore()}
 else{body(x,p);head(x,p)}x.restore()}
function body(x,p){x.fillStyle=p.suit?'#0b0b10':p.shirt;x.beginPath();x.moveTo(-34,70);x.quadraticCurveTo(-36,34,-14,28);x.lineTo(14,28);x.quadraticCurveTo(36,34,34,70);x.closePath();x.fill();
 if(p.suit){x.fillStyle='#fff';x.beginPath();x.moveTo(-8,28);x.lineTo(0,52);x.lineTo(8,28);x.fill();x.fillStyle='#b91c1c';x.fillRect(-2,32,4,18)}
 if(p.dico||p.age){x.fillStyle='rgba(0,0,0,.25)';x.fillRect(-34,52,68,4)}
 if(p.chain){x.strokeStyle='#ffd23f';x.lineWidth=3;x.beginPath();x.arc(0,30,12,.2,Math.PI-.2);x.stroke()}
 if(p.tiger){x.fillStyle='rgba(0,0,0,.45)';for(let i=-3;i<=3;i++)x.fillRect(i*9-2,36,4,30)}
 if(p.neon){x.strokeStyle='#22d3ee';x.lineWidth=2;x.strokeRect(-14,40,28,18)}}
function head(x,p){const sk=p.skin;
 if(p.long){x.fillStyle=p.hair;x.beginPath();x.ellipse(0,6,25,30,0,0,7);x.fill();if(p.braid){x.fillRect(22,6,8,50)}}
 x.fillStyle=sk;x.fillRect(-7,16,14,16);x.beginPath();x.ellipse(0,2,20,24,0,0,7);x.fill();
 x.fillStyle='rgba(0,0,0,.08)';x.beginPath();x.ellipse(8,6,10,20,0,0,7);x.fill();
 if(!p.long){x.fillStyle=p.hair;x.beginPath();x.ellipse(0,-12,21,12,0,Math.PI,0);x.fill()}
 if(p.cap){x.fillStyle=p.cap;x.beginPath();x.ellipse(0,-12,22,13,0,Math.PI,0);x.fill();x.fillRect(-4,-14,30,6)}
 if(p.bandana){x.fillStyle=p.bandana;x.fillRect(-21,-16,42,8)}
 const ey=p.age?-2:-3;x.fillStyle='#fff';x.fillRect(-12,ey,8,5);x.fillRect(4,ey,8,5);x.fillStyle=p.neon?'#22d3ee':'#2a1a10';x.fillRect(-9,ey+1,4,4);x.fillRect(7,ey+1,4,4);
 x.strokeStyle='rgba(0,0,0,.55)';x.lineWidth=2;x.beginPath();x.moveTo(-13,ey-5);x.lineTo(-4,ey-3);x.moveTo(13,ey-5);x.lineTo(4,ey-3);x.stroke();
 x.strokeStyle='rgba(0,0,0,.3)';x.beginPath();x.moveTo(0,4);x.lineTo(-2,12);x.lineTo(2,12);x.stroke();
 if(p.stache||p.beard){x.fillStyle=p.stache||p.hair;if(p.beard){x.beginPath();x.ellipse(0,18,16,10,0,0,Math.PI);x.fill()}x.beginPath();x.ellipse(-6,13,8,3,.2,0,7);x.ellipse(6,13,8,3,-.2,0,7);x.fill()}
 x.strokeStyle='#5a1d1d';x.lineWidth=2;x.beginPath();x.moveTo(-6,19);x.quadraticCurveTo(0,p.age?21:23,6,19);x.stroke();
 if(p.gold){x.fillStyle='#ffd23f';x.fillRect(2,18,3,3)}
 if(p.scar){x.strokeStyle='#8b2f2f';x.lineWidth=2;x.beginPath();x.moveTo(10,-6);x.lineTo(14,8);x.stroke()}
 if(p.glasses){x.strokeStyle='#111';x.lineWidth=2;x.strokeRect(-14,ey-2,11,8);x.strokeRect(3,ey-2,11,8);x.beginPath();x.moveTo(-3,ey+1);x.lineTo(3,ey+1);x.stroke()}
 if(p.shade){x.fillStyle='#050509';x.fillRect(-15,ey-2,30,8)}
 if(p.goggles){x.fillStyle='rgba(255,160,0,.8)';x.fillRect(-15,-12,30,8);x.strokeStyle='#222';x.lineWidth=2;x.strokeRect(-15,-12,30,8)}
 if(p.monocle){x.strokeStyle='#ffd23f';x.lineWidth=2;x.beginPath();x.arc(8,ey+2,7,0,7);x.stroke();x.beginPath();x.moveTo(15,ey+4);x.lineTo(20,34);x.stroke()}}
function portrait(id,w,h){const cv=document.createElement('canvas');cv.width=w*2;cv.height=h*2;cv.style.width=w+'px';cv.style.height=h+'px';const x=cv.getContext('2d');x.scale(2,2);
 const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2b1b4a');g.addColorStop(1,'#0e1020');x.fillStyle=g;x.fillRect(0,0,w,h);
 for(let i=0;i<7;i++){x.fillStyle='rgba(255,255,255,.05)';x.fillRect(i*w/6,h*(.2+(i%3)*.1),w/9,h)}
 const s=Math.min(w,h)/100;person(x,id,w/2,h*.38,s*1.05);return cv}
/* ---------- história ---------- */
const DIST=[
 {id:'vila',n:'Vila Sul',resp:0,col:['#3b2a14','#0c0a08'],intro:'Aqui começa tudo. Vila Sul é o quintal do Bira, e quem quer respeito na cidade passa primeiro por aqui.',
  foes:[{id:'zeca',k:'zeca',car:'opa',L:1,mode:'racha',sk:.5,tier:1,pre:'Um Opalão contra essa lata? Vou te mostrar como se anda na Vila.',win:'Tá, tá... o carro é seu por hoje. Fala com o Bira, ele vai gostar de te conhecer.',lose:'Volta pra casa, novato.'},
        {id:'neide',k:'neide',car:'vet',L:1,mode:'sprint',sk:.55,tier:1,pre:'Sprint curtinho, meu bem. Quem sai bem, leva tudo.',win:'Você larga bem. Cuidado com o Bira, ele não perdoa.',lose:'Larga melhor da próxima, querido.'}],
  boss:{id:'bira',k:'bira',car:'fai',L:2,mode:'racha',sk:.68,tier:2,m:1.0,nick:'Chefão da Vila Sul',pre:'Ouvi falar de você. Na minha vila quem manda sou eu. Prepare o motor.',win:'Perdi... A Liga das Cinco Placas vai saber disso. Procure o Porto.',lose:'Vila Sul é minha. Treine mais.'}},
 {id:'porto',n:'Porto',resp:120,col:['#0b2540','#050b14'],intro:'O Porto é frio e cheio de contêiner. O Rato e a Cacau fazem o serviço sujo para a Marlene.',
  foes:[{id:'rato',k:'rato',car:'pen',L:2,mode:'racha',sk:.62,tier:2,pre:'No cais não tem testemunha, garoto.',win:'Você é rápido demais... foi sorte, só pode.',lose:'Fui, tchau.'},
        {id:'cacau',k:'cacau',car:'ser',L:2,mode:'sprint',sk:.65,tier:2,pre:'Duzentos metros, amor. Duas piscadas e acaba.',win:'Ai, ai... a Marlene vai querer te ver.',lose:'Doce, né? Volta quando crescer.'}],
  boss:{id:'marlene',k:'marlene',car:'lcx',L:3,mode:'sprint',sk:.78,tier:3,m:1.01,nick:'A Rainha do Turbo',pre:'Sprint, só eu e você. Não pisca, porque eu não vou piscar.',win:'Você me ganhou na largada... Isso nunca acontece. O Centro vai te testar.',lose:'Turbo não perdoa quem hesita.'}},
 {id:'centro',n:'Centro',resp:350,col:['#2a1250','#09061a'],intro:'No Centro as luzes são mais fortes e a polícia fica mais atenta. Aqui o dinheiro anda de carro importado.',
  foes:[{id:'neon',k:'neon',car:'cic',L:3,mode:'racha',sk:.74,tier:3,pre:'Meu Ciclone brilha mais que você.',win:'Impressionante. O Tigrão vai gostar de te ver cair.',lose:'Brilhei mais, de novo.'},
        {id:'lalo',k:'lalo',car:'pot',L:3,mode:'milha',sk:.76,tier:3,pre:'Uma milha. Cada metro custa caro, e eu cobro.',win:'Tá certo, tá certo. Pode passar.',lose:'Pagou pra ver, perdeu.'}],
  boss:{id:'tigrao',k:'tigrao',car:'hor',L:4,mode:'circuito',dist:1000,sk:.84,tier:4,m:1.01,nick:'O Tigre do Centro',pre:'Circuito do Centro, três voltas, seis pilotos na pista. Termine na minha frente se for capaz!',win:'Quem diria. Um novato me tirou o trono. Siga para a Serra.',lose:'O tigre só dorme, nunca perde.'}},
 {id:'serra',n:'Serra',resp:800,col:['#102a1c','#050e09'],intro:'A Serra é de noite, curva e perigo. Só quem tem muito respeito sobe aqui, e a polícia monta barreira.',
  foes:[{id:'dutra',k:'dutra',car:'ven',L:4,mode:'racha',sk:.82,tier:4,pre:'Somos dois e o carro é um só. Boa sorte.',win:'Um de nós já perdia mesmo. Valéria quer te ver.',lose:'Dois contra um, injusto, mas ganhamos.'},
        {id:'kira',k:'kira',car:'sam',L:4,mode:'milha',sk:.85,tier:4,pre:'Aqui se dirige de lado. Tente acompanhar.',win:'Você é limpo demais. Cuidado com a Sombra.',lose:'Drift é arte, e você não tem arte.'}],
  boss:{id:'valeria',k:'valeria',car:'sup',L:5,mode:'policia',dist:1000,sk:.9,tier:5,m:1.02,nick:'A Sombra da Serra',pre:'Eu corro de madrugada e a polícia corre atrás de mim. Hoje ela corre atrás de nós dois. Se pegarem você, perdeu.',win:'Ninguém me alcançava... só ficou o Barão. Ele está no Topo.',lose:'A sombra some. Você não.'}},
 {id:'topo',n:'Topo',resp:1700,col:['#3d2a05','#0d0902'],intro:'O Topo é onde a Liga das Cinco Placas guarda tudo. Só os lendas chegam aqui, e só um sai coroado.',
  foes:[{id:'trovao',k:'trovao',car:'fra',L:5,mode:'racha',sk:.9,tier:5,pre:'Meu V8 acorda a cidade inteira.',win:'Isso foi trovão de verdade. Pode ir, o Barão te espera.',lose:'Ninguém ultrapassa o trovão.'},
        {id:'vikinga',k:'vikinga',car:'spt',L:5,mode:'milha',sk:.92,tier:5,pre:'Para chegar ao Barão você passa por mim.',win:'Odin viu. Vá em frente, guerreiro.',lose:'Valhalla é para os fortes, não para você.'}],
  boss:{id:'barao',k:'barao',car:'hos',L:5,mode:'policia',dist:1609,sk:.96,tier:6,m:1.03,nick:'O Barão da Liga',pre:'Então é você. Aquele que derrubou meus homens. Uma milha, com a polícia no nosso pé, e a cidade inteira vai assistir. Eu não perco.',win:'Impossível... Eu perdi. A Liga acabou.',lose:'Você nunca foi nada. A coroa é minha.'}}
];
DIST.forEach(d=>{d.boss.boss=1;d.foes.forEach(f=>f.boss=0)});
const T804={zeca:31.5,neide:31,bira:28.5,rato:26.5,cacau:25.5,marlene:23,neon:21.5,lalo:20.8,tigrao:19,dutra:17.8,kira:17.2,valeria:16,trovao:15,vikinga:14.4,barao:13.2};
const MODE={circuito:['Circuito · 3 voltas · 6 pilotos',1000],racha:['Racha',804],sprint:['Sprint',402],milha:['Milha',1609],policia:['Corrida com a polícia',1000]};
const INTRO=[
 {w:'dico',t:'Ei, piloto! Sou o Mestre Dico, mecânico e ex-piloto. Esse braço aqui já foi campeão da cidade.'},
 {w:'dico',t:'Um dia a minha equipe foi sabotada, e tudo isso por causa da Liga das Cinco Placas, cinco chefões que mandam em cada canto da cidade.'},
 {w:'dico',t:'O chefe de todos é o Barão, que mora no Topo. Ninguém chega até ele sem ganhar respeito nas ruas.'},
 {w:'dico',t:'Eu vou te guiar. Ganhe corridas, junte dólares e respeito, e as portas vão se abrindo. Bora começar pela Vila Sul!'}];
const END=[
 {w:'barao',t:'Dez anos mandando nessa cidade... e perdi para você.'},
 {w:'dico',t:'Você conseguiu, piloto! A Liga acabou, e a minha equipe finalmente tem justiça.'},
 {w:'dico',t:'Agora a cidade é sua. Respeito e dólares não faltam. Seu nome vai ficar no muro do Topo para sempre.'},
 {w:'dico',t:'Mas as ruas nunca dormem, piloto. As corridas da cidade continuam abertas, e sempre vai ter alguém querendo te derrubar.'}];
/* ---------- estado ---------- */
const st=()=>{const C=N().C();return C.career||(C.career={done:{},jobs:{},seen:{},njob:0})};
const isDone=id=>!!st().done[id];
const dOpen=i=>N().respV()>=DIST[i].resp;
const foeOpen=(d,f)=>f===DIST[d].boss?DIST[d].foes.every(x=>isDone(x.id)):true;
function line(){const s=st();if(s.end)return 'Lenda da cidade · corridas livres';let d=0;while(d<4&&DIST[d].foes.concat([DIST[d].boss]).every(f=>isDone(f.id))&&dOpen(d+1))d++;const D=DIST[d],n=D.foes.concat([D.boss]).filter(f=>isDone(f.id)).length;return D.n+' · '+n+' de 3 vencidos'}
/* ---------- diálogos ---------- */
function say(lines){return new Promise(res=>{let i=0;const o=document.createElement('div');o.className='ccdlg';document.body.appendChild(o);
 const show=()=>{if(i>=lines.length){o.remove();return res()}const L=lines[i++];o.innerHTML='<div class="ccbox"><div class="ccpt"></div><div class="ccnm">'+esc((P[L.w]||{}).n||'')+'</div><div class="cctx"></div><button class="ccnx">'+(i>=lines.length?'Fechar':'Próximo')+'</button></div>';
  o.querySelector('.ccpt').appendChild(portrait(L.w,92,92));const tx=o.querySelector('.cctx');let k=0;const tm=setInterval(()=>{k+=2;tx.textContent=L.t.slice(0,k);if(k>=L.t.length)clearInterval(tm)},22);
  o.querySelector('.ccnx').onclick=()=>{clearInterval(tm);if(k<L.t.length){tx.textContent=L.t;k=L.t.length;return}show()}};show()})}
/* ---------- simulação para o veredito ---------- */
const MC={};function foeM(f,dist){const k=f.id+dist;if(MC[k])return MC[k];const tg=(f.t804||T804[f.id]||25)*Math.pow(dist/804,.68);MC['t'+k]=tg;return MC[k]=N().tuneM(CBY(f.car),f.L,dist,tg)}
function foeET(f,dist){foeM(f,dist);return MC['t'+f.id+dist]*(1+(1-f.sk)*.04)}
function foeETold(f,dist){const n=N(),c=CBY(f.car),m=foeM(f,dist),P=n.spec(c,allUp(f.L));P.T*=m;P.hp*=m;P.dist=dist;const b=n.bestLaunch(P,.1);return n.simRun(P,{lr:P.red*b.lr,sr:.95}).et}
const CBY=id=>N().CARS.find(c=>c.id===id);
const allUp=L=>{const u={};N().PARTS.forEach(p=>u[p.k]=L);return u};
function verdict(f,dist){const me=N().myET(dist),b=foeET(f,dist),r=me/b;let t,col;if(r<.98){t='Você é o favorito';col='#5ee87a'}else if(r<1.04){t='Equilibrado';col='#ffd23f'}else if(r<1.12){t='Difícil, melhore o carro';col='#ff9f43'}else{t='Muito difícil, evite por enquanto';col='#ff4d4d'}return {me,b,t,col}}
/* ---------- recompensas ---------- */
const prizeOf=f=>Math.round((f===null?0:(f.boss?1:.35)*f.tier*f.tier*60+f.tier*40)/5)*5;
const respOf=f=>Math.round(f.tier*(f.boss?22:8));
function mkCards(f){const n=N(),C=n.C(),c=n.car(),up=n.ups(c.id),cards=[];const t=f.tier;
 const cash=()=>({k:'cash',v:Math.round((f.boss?1.4:.6)*t*t*45/5)*5+40});
 const part=()=>{const ps=n.PARTS;const p=ps[Math.floor(Math.random()*ps.length)];return {k:'part',p:p.k,n:p.n,l:Math.max(1,Math.min(n.MAXL,Math.round(t*.8+Math.random()*1.5)))}};
 const vis=()=>{const vo=n.visOf(c.id),pool=[];n.VIS.forEach(v=>{if(v.k==='rimc'||v.k==='tint')return;v.o.forEach((o,i)=>{if(i>0&&!(vo.own[v.k]||[]).includes(i)&&(f.boss?i>=Math.ceil(v.o.length/2):1))pool.push({k:'vis',v:v.k,i,n:v.n+': '+o})})});return pool.length?rnd(pool):cash()};
 const rs=()=>({k:'resp',v:Math.round(t*(f.boss?12:5))});
 if(f.boss){cards.push(cash(),part(),vis());if(t>=4)cards[0].v=Math.round(cards[0].v*1.5/5)*5}
 else{const pool=[cash,part,vis,rs,cash];while(cards.length<3)cards.push(rnd(pool)())}
 return cards.sort(()=>Math.random()-.5)}
function giveCard(g){const n=N(),C=n.C(),c=n.car();if(g.k==='cash'){n.gain(g.v);return n.mny(g.v)+' em dinheiro'}
 if(g.k==='part'){n.invAdd(g.p,g.l||1);return 'Peça guardada na Oficina: '+g.n+' nível '+(g.l||1)}
 if(g.k==='vis'){const vo=n.visOf(c.id);(vo.own[g.v]=vo.own[g.v]||[]).push(g.i);return 'Visual exclusivo: '+g.n+' (aplique em Visual)'}
 if(g.k==='resp'){n.addResp(g.v);return '+'+g.v+' de respeito'}return ''}
const cardTxt=g=>g.k==='cash'?'💵 '+N().mny(g.v):g.k==='part'?'🔧 '+g.n+' nv '+(g.l||1):g.k==='vis'?'🎨 '+g.n:'★ +'+g.v+' respeito';
/* ---------- corridas ---------- */
let V={d:0,foe:null,job:null};
function stFor(f){const n=N(),c=CBY(f.car),M=MODE[f.mode],dist=f.dist||M[1];const st0={s:100+(f.tier||1)*3,n:P[f.k]?P[f.k].n:f.n,c,L:f.L,m:foeM(f,dist),sk:f.sk,v:n.VENUES[(f.tier||1)%n.VENUES.length],prize:0};return {st:st0,dist}}
function circuitEnd(f,res,ctl){const n=N();V.cur=f;const R={win:res.win,why:res.why,me:{fin:res.why?0:res.time},host:document.getElementById('cchost'),exit:()=>ctl.c.dispose()};
 if(f.job){const k=[2.2,1.4,1,.4,.25,.15][Math.min(5,res.pos-1)];f.cash=Math.round(f.base*k*(f.police?1.5:1)/5)*5;f.resp=Math.max(2,Math.round(f.tier*(res.win?(4-res.pos)*3:1)));f.n='Circuito: '+res.pos+'º lugar'}
 finish(R)}
function startCircuit(f){const n=N(),ctl={},d=f.d;const o={track:DIST[d].id,laps:3,bots:5,cops:f.police?2:0,base804:[31.5,25.5,20.5,16.5,14][d],maxP:[900,2600,5200,9500,99999][d],onQuit:()=>n.go('career'),onEnd:res=>circuitEnd(f,res,ctl)};
 if(f.boss&&!f.job){o.boss={n:P[f.k].n,car:CBY(f.car),t804:T804[f.id]||20};o.base804=T804[f.id]*1.12}
 ctl.c=window.RachaCircuit.start(o)}
function startFoe(f,job){const n=N();if(f.mode==='circuito'||f.circ){f.d=f.d==null?DIST.findIndex(D=>D.boss===f||D.foes.includes(f)):f.d;return startCircuit(f)}const {st:s0,dist}=stFor(f),o={dist,career:{id:f.id,job:job?1:0,tier:f.tier,boss:f.boss?1:0}};
 if(f.mode==='policia'){const pc=CBY('rel')||n.CARS[n.CARS.length-1],tgt=n.myET(dist)*1.03-.7;o.polc=pc;o.polm=n.tuneM(pc,3,dist+60,tgt)}
 V.cur=f;n.startMode('car',s0,o)}
function finish(R){const n=N(),C=n.C(),f=V.cur,box=document.createElement('div');box.className='crres';const s=st();const first=!s.done[f.id]||f.job;
 let h,msg,pz=0,rs=0,cards=null;
 if(R.win){if(f.job){pz=f.cash;rs=f.resp;h='VENCEU!';msg=f.circ?f.n+'. A cidade viu.':f.n+' ficou para trás. A cidade viu.';}
  else{pz=first?prizeOf(f):Math.max(5,Math.round(prizeOf(f)*.25/5)*5);rs=first?respOf(f):Math.max(1,Math.round(respOf(f)*.25));h=f.boss?'CHEFÃO DERROTADO!':'VENCEU!';msg=first?'Prêmio '+n.mny(pz)+' e +'+rs+' de respeito.':'Repetição: 25% do prêmio ('+n.mny(pz)+') e +'+rs+' de respeito.';
   if(first){s.done[f.id]=1;cards=mkCards(f)}}
  n.gain(pz);n.addResp(rs)}
 else{h='PERDEU';msg=(R.why?R.why+' ':'')+(f.circ?f.n+'. ':'')+'Sem prêmio. Melhore o carro e tente de novo.';if(!f.job)n.addResp(-3)}
 n.api().save();
 box.innerHTML='<div class="crbox"><h3 class="'+(R.win?'w':'l')+'">'+h+'</h3><p style="margin:0;text-align:center">'+esc(msg)+'</p>'+(R.me.fin?'<p style="margin:0;text-align:center;opacity:.8">Seu tempo: '+n.sec(R.me.fin)+'</p>':'')+'<div class="cccards"></div><div class="crrow"><button class="crbtn" data-ok>Continuar</button></div></div>';
 (R.host||$('crrace')).appendChild(box);if(R.host)box.style.cssText='position:absolute;inset:0;z-index:5';
 const back=async()=>{if(R.exit)R.exit();else n.killRace();if(R.win&&f.boss&&!f.job&&f.id==='barao'&&!s.end){s.end=1;n.api().save();n.go('career');await say(END)}else n.go('career');
};
 const ok=box.querySelector('[data-ok]');
 const speak=async()=>{if(f.job)return;const L=R.win?f.win:f.lose;if(L)await say([{w:f.k,t:L}]);if(R.win&&first&&f.boss&&f.id!=='barao')await say([{w:'dico',t:'Boa, piloto! Mais um chefão da Liga no chão. Veja o próximo distrito no mapa.'}])};
 if(cards){const cc=box.querySelector('.cccards');ok.disabled=true;let done=0;const tip=document.createElement('p');tip.style.cssText='margin:0;text-align:center;opacity:.85;font-size:13px';tip.textContent='Escolha UMA carta. Depois mostramos o que tinha nas outras.';
  const bs=cards.map(()=>{const b=document.createElement('button');b.className='cccard';b.innerHTML='<span class="ccback">?</span><span class="ccfront"></span>';cc.appendChild(b);return b});
  bs.forEach((b,idx)=>{b.onclick=()=>{if(done)return;done=1;b.classList.add('on');b.querySelector('.ccfront').textContent=cardTxt(cards[idx]);const m=giveCard(cards[idx]);n.api().save();tip.textContent='Você levou: '+m;ok.disabled=false;
   setTimeout(()=>bs.forEach((o,j)=>{if(j!==idx){o.classList.add('on','miss');o.querySelector('.ccfront').textContent=cardTxt(cards[j])}}),800)}});
  cc.before(tip)}
 ok.onclick=async()=>{ok.disabled=true;await speak();await back()}}
/* ---------- corridas da cidade ---------- */
function newJob(d){const s=st();const D=DIST[d],pool=N().CARS.filter(c=>c.p<=[800,2500,5000,9000,99999][d]);const c=rnd(pool),t=d+1,L=Math.max(1,Math.min(5,d+1+(Math.random()<.4?1:0)));
 const M=rnd(['racha','sprint','milha']);const nm=rnd(['Juninho','Tati','Marcão','Bianca','Duda','Chico','Nanda','Rafa','Pietro','Lia']);const id='job'+(++s.njob);
 return {id,job:1,n:nm+' ('+c.n+')',k:rnd(['zeca','neide','rato','cacau','lalo','kira']),car:c.id,L,mode:M,sk:.45+d*.1+Math.random()*.1,t804:[31.5,25.5,20.5,16.5,14][d]*(.95+Math.random()*.12),tier:t,cash:Math.round((40+t*45+Math.random()*30)/5)*5,resp:2+t*2}}
function jobs(d){const s=st();const a=s.jobs[d]||(s.jobs[d]=[]);while(a.length<3)a.push(newJob(d));return a}
/* ---------- telas ---------- */
function css(){if($('cccss'))return;const s=document.createElement('style');s.id='cccss';s.textContent=`
.ccdlg{position:fixed;inset:0;z-index:120;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center;padding:14px}.ccbox{background:#141726;border:2px solid #ffd23f;border-radius:18px;padding:14px;max-width:460px;width:100%;color:#fff;position:relative;min-height:150px}.ccpt{position:absolute;left:12px;top:-52px;border-radius:16px;overflow:hidden;border:2px solid #ffd23f}.ccpt canvas{display:block}.ccnm{margin-left:104px;font-weight:900;color:#ffd23f;min-height:24px}.cctx{margin-top:12px;font-size:16px;line-height:1.4;min-height:66px}.ccnx{float:right;background:#ffd23f;color:#2b1600;font-weight:900;border-radius:99px;padding:8px 16px}
.ccd{display:flex;gap:8px;overflow-x:auto;padding:4px 0 10px}.ccd button{flex:0 0 auto;padding:8px 14px;border-radius:99px;background:rgba(255,255,255,.1);color:#fff;font-weight:800}.ccd button.on{background:#ffd23f;color:#2b1600}.ccd button.lk{opacity:.5}
.ccf{display:flex;gap:10px;align-items:center;background:rgba(255,255,255,.07);border-radius:16px;padding:10px;margin:8px 0}.ccf .pt{border-radius:12px;overflow:hidden;flex:0 0 auto}.ccf .pt canvas{display:block}.ccf .in{flex:1;min-width:0}.ccf b{display:block}.ccf small{display:block;opacity:.75}.ccf button{background:var(--tom,#e8432e);color:#fff;font-weight:900;border-radius:99px;padding:9px 14px}.ccf.lk{opacity:.55}.ccf.dn{border:1px solid #3f9a4a}
.ccg{display:flex;gap:10px;align-items:center;background:linear-gradient(90deg,#3a2506,#1b1305);border:1px solid #ffd23f;border-radius:16px;padding:8px;margin:6px 0}.ccg .pt{border-radius:12px;overflow:hidden;flex:0 0 auto}.ccg .pt canvas{display:block}.ccg p{margin:0;font-size:14px;font-weight:700}
.ccvs>div:not(.v){display:flex;flex-direction:column;align-items:center;gap:6px}.ccvs{display:flex;align-items:center;justify-content:space-around;gap:6px;margin:8px 0}.ccvs .v{font-weight:900;font-size:20px;color:#ffd23f}.ccst{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px 0}.ccst span{background:rgba(255,255,255,.08);border-radius:10px;padding:6px 10px;font-size:13px}
.cccard.miss{opacity:.5;filter:grayscale(.7)}.cccards{display:flex;gap:10px;justify-content:center;margin:10px 0}.cccard{width:92px;height:128px;position:relative;perspective:600px;background:none}.cccard .ccback,.cccard .ccfront{position:absolute;inset:0;border-radius:12px;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:900;padding:6px;backface-visibility:hidden;transition:transform .5s}.cccard .ccback{background:linear-gradient(135deg,#7c3aed,#1d4ed8);font-size:36px;color:#ffd23f;border:2px solid #ffd23f}.cccard .ccfront{background:#fff7d6;color:#2b1600;font-size:13px;transform:rotateY(180deg);border:2px solid #ffd23f}.cccard.on .ccback{transform:rotateY(180deg)}.cccard.on .ccfront{transform:rotateY(0)}`;document.head.appendChild(s)}
function screen(el){css();const n=N(),s=st();let q=[];if(!s.seen.intro){s.seen.intro=1;q=q.concat(INTRO)}
 const D=DIST[V.d];
 if(V.foe){return preview(el)}
 el.innerHTML='<div class="crhd"><button id="crbk">‹ Garagem</button><h3>Carreira</h3></div><div class="ccg"><div class="pt" id="ccdico"></div><p id="ccsay"></p></div><div class="crspec crspec2" style="margin:6px 0"><span class="crresp">★ '+n.RESP[n.respLv()][0]+' · '+n.respV()+'</span><span>'+n.mny(n.S().coins||0)+'</span></div><div class="ccd" id="ccds"></div><div id="ccfoes"></div><h4 style="margin:14px 0 4px">Corridas da cidade</h4><p class="note" style="margin:0 0 4px">Corridas rápidas para juntar dólares e respeito. Sempre aparecem novas.</p><div id="ccjobs"></div>';
 el.querySelector('#crbk').onclick=()=>n.go('home');
 el.querySelector('#ccdico').appendChild(portrait('dico',64,64));
 const tip=s.end?'Você é lenda! Corra nas ruas quando quiser.':(dOpen(V.d)?(D.foes.every(f=>isDone(f.id))&&!isDone(D.boss.id)?'Os capangas caíram. Agora é o '+P[D.boss.k].n+'. Veja o carro dele antes!':'Comece pelos capangas de '+D.n+'. Eles abrem caminho para o chefão.'):'Falta respeito para entrar em '+D.n+'. Corra nas ruas e nas corridas da cidade.');
 el.querySelector('#ccsay').textContent=tip;
 const tabs=el.querySelector('#ccds');DIST.forEach((d,i)=>{const b=document.createElement('button');b.textContent=(dOpen(i)?'':'🔒 ')+d.n;b.className=(i===V.d?'on ':'')+(dOpen(i)?'':'lk');b.onclick=()=>{V.d=i;n.render()};tabs.appendChild(b)});
 const fo=el.querySelector('#ccfoes');
 if(!dOpen(V.d)){fo.innerHTML='<p class="note">🔒 '+D.n+' exige respeito '+D.resp+'. Você tem '+n.respV()+'.</p>'}
 else{if(!s.seen['d'+V.d]){s.seen['d'+V.d]=1;q.push({w:'dico',t:D.intro})}
  D.foes.concat([D.boss]).forEach(f=>{f.boss=f===D.boss?1:0;const op=foeOpen(V.d,f),dn=isDone(f.id);const r=document.createElement('div');r.className='ccf'+(op?'':' lk')+(dn?' dn':'');
   r.innerHTML='<div class="pt"></div><div class="in"><b>'+esc(P[f.k].n)+(f.boss?' ★':'')+'</b><small>'+(f.boss?esc(f.nick)+' · ':'')+MODE[f.mode][0]+' · '+(f.dist||MODE[f.mode][1])+' m</small><small>'+(dn?'✓ vencido · repetir paga 25%':'Prêmio '+n.mny(prizeOf(f)))+'</small></div>';
   r.querySelector('.pt').appendChild(portrait(f.k,64,64));const b=document.createElement('button');b.textContent=op?'Ver carro':'🔒';b.disabled=!op;b.onclick=()=>{V.foe=f;n.render()};r.appendChild(b);fo.appendChild(r)})}
 if(q.length){n.api().save();setTimeout(()=>say(q),350)}
 if(dOpen(V.d)){const cj=document.createElement('div');cj.innerHTML='<h4 style="margin:14px 0 4px">Circuito de '+D.n+'</h4><p class="note" style="margin:0 0 4px">Dirija você mesmo, 3 voltas, 6 pilotos. Top 3 ganha dólares e respeito. Com polícia, o prêmio sobe 50%.</p>';[['Correr',0],['Com polícia 🚨',1]].forEach(([t,pl])=>{const b=document.createElement('button');b.className='crbtn'+(pl?' alt':'');b.style.marginRight='8px';b.textContent=t;b.onclick=()=>startCircuit({id:'circ'+V.d,job:1,circ:1,d:V.d,tier:V.d+1,police:pl,base:[120,260,480,800,1300][V.d],boss:0,k:'dico',n:'Circuito'});cj.appendChild(b)});el.querySelector('#ccjobs').before(cj)}
 const jb=el.querySelector('#ccjobs');jobs(V.d).forEach((j,i)=>{if(!dOpen(V.d))return;const r=document.createElement('div');r.className='ccf';r.innerHTML='<div class="in"><b>'+esc(j.n)+'</b><small>'+MODE[j.mode][0]+' · '+MODE[j.mode][1]+' m</small><small>Ganha '+n.mny(j.cash)+' e +'+j.resp+' de respeito</small></div>';const b=document.createElement('button');b.textContent='Correr';b.onclick=()=>{j.boss=0;V.cur=j;st().jobs[V.d]=st().jobs[V.d].filter(x=>x!==j);n.api().save();startFoe(j,1)};r.appendChild(b);jb.appendChild(r)});
}
function preview(el){const n=N(),f=V.foe,dist=f.dist||MODE[f.mode][1],c=CBY(f.car),vd=verdict(f,dist),cc=n.car();
 const Pa=n.spec(c,allUp(f.L)),mm=foeM(f,dist);Pa.T*=mm;Pa.hp*=mm;
 el.innerHTML='<div class="crhd"><button id="crbk">‹ Carreira</button><h3>'+esc(P[f.k].n)+'</h3></div><div class="ccvs"><div id="ccp"></div><div class="v">VS</div><div id="ccc"></div></div><div class="ccst"><span>Modalidade: '+MODE[f.mode][0]+'</span><span>Distância: '+dist+' m</span><span>Carro dele: '+esc(c.n)+'</span><span>Peças nível '+f.L+'</span><span>Potência: '+Math.round(Pa.hp)+' cv</span><span>Seu carro: '+esc(cc.n)+'</span><span>Tempo dele: ~'+vd.b.toFixed(1).replace('.',',')+' s</span><span>Seu tempo: ~'+vd.me.toFixed(1).replace('.',',')+' s</span></div>'+(f.mode==='policia'?'<p class="note">🚨 A polícia larga atrás de vocês dois. Se ela encostar em você, perdeu.</p>':'')+'<div style="text-align:center;font-weight:900;font-size:18px;color:'+vd.col+';margin:6px 0">'+vd.t+'</div><div class="crrow"><button class="crbtn" id="ccgo">Correr agora</button><span class="sp"></span><button class="crbtn alt" id="ccgar">Oficina</button></div>';
 el.querySelector('#ccp').appendChild(portrait(f.k,80,80));const th=n.thumb(c,c.c,150,70,allUp(f.L),{});el.querySelector('#ccp').appendChild(th);
 el.querySelector('#ccc').appendChild(n.thumb(cc,n.paint(cc),150,70,n.ups(cc.id),n.visOf(cc.id).eq));
 el.querySelector('#crbk').onclick=()=>{V.foe=null;n.render()};el.querySelector('#ccgar').onclick=()=>{V.foe=null;n.go('parts')};
 el.querySelector('#ccgo').onclick=async()=>{V.foe=null;await say([{w:f.k,t:f.pre}]);startFoe(f)}}
/* ---------- imagem de apresentação ---------- */
function sceneDraw(x,w,h){const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1a0b3a');g.addColorStop(.7,'#4a1d6b');g.addColorStop(1,'#ff7a3d');x.fillStyle=g;x.fillRect(0,0,w,h);
 x.fillStyle='rgba(255,230,160,.9)';x.beginPath();x.arc(w*.78,h*.28,h*.12,0,7);x.fill();
 let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<14;i++){const bw=w*(.05+r()*.06),bh=h*(.25+r()*.45),bx=i*w/13-bw/2;x.fillStyle='rgba(14,10,30,.95)';x.fillRect(bx,h*.8-bh,bw,bh);for(let j=0;j<bh/9;j++)for(let k=0;k<bw/9;k++)if(r()<.35){x.fillStyle='rgba(255,210,120,.8)';x.fillRect(bx+3+k*9,h*.8-bh+3+j*9,4,5)}}
 x.fillStyle='#14121d';x.fillRect(0,h*.8,w,h*.2);x.fillStyle='#ffd23f';for(let i=0;i<8;i++)x.fillRect(i*w/7+8,h*.9,w/14,3);
 person(x,'dico',w*.2,h*.42,h/150);x.fillStyle='#fff';x.font='900 '+Math.round(h*.13)+'px system-ui';x.textAlign='right';x.fillText('CARREIRA',w-14,h*.72)}
window.RachaCareer={foeET,verdict,screen,finish,line,scene:sceneDraw,say,portrait,DIST,P};
})();
