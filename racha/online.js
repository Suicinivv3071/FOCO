/*! Racha — © 2026 Vini (github.com/Suicinivv3071). Todos os direitos reservados. Proibido copiar, alterar ou redistribuir sem autorização por escrito. Veja LICENSE. */
/* Racha online: salas com código, aposta de moedas ou "valendo a chave" e arrancada contra um amigo em tempo real.
   Servidor: Firebase Realtime Database (REST + EventSource), sem biblioteca.
   Cada aparelho simula o próprio carro e manda só os comandos (largada, trocas, nitro, acelerador) com o tempo exato;
   o outro aparelho refaz a corrida do rival com a mesma física, então pouca internet já basta.
   O tempo final de cada um vem do próprio aparelho dele e decide quem ganhou. */
(()=>{
const DB='https://racha-online-default-rtdb.firebaseio.com';// endereço do Realtime Database, ex.: https://racha-online-default-rtdb.firebaseio.com
const $=id=>document.getElementById(id);
const clamp=(x,a,b)=>x<a?a:x>b?b:x;
const K=()=>window.CarGame.net;
const BETS=[50,100,250,500,1000,2500];
const ALPH='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const uid=(()=>{let u=localStorage.getItem('racha-uid');if(!u||!/^[a-z0-9]{12}$/.test(u)){u=Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>'abcdefghijklmnopqrstuvwxyz0123456789'[b%36]).join('');localStorage.setItem('racha-uid',u)}return u})();
const newCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(5)),b=>ALPH[b%ALPH.length]).join('');

/* ---------- servidor ---------- */
const url=p=>DB.replace(/\/+$/,'')+'/racha/'+p+'.json';
async function req(m,p,body,q){const r=await fetch(url(p)+(q||''),{method:m,headers:body!==undefined?{'Content-Type':'application/json'}:{},body:body!==undefined?JSON.stringify(body):undefined,cache:'no-store'});if(!r.ok)throw new Error('servidor '+r.status);return r.status===204?null:r.json()}
let off=0,offOk=false;// relógio do servidor - relógio do aparelho (ms)
const now=()=>Date.now()+off;
async function syncClock(){let best=1e9;for(let i=0;i<3;i++){try{const t0=Date.now();await req('PUT','t/'+uid,{'.sv':'timestamp'},'?print=silent');const t1=Date.now();const v=await req('GET','t/'+uid);const t2=Date.now();
 const rtt=t1-t0;if(typeof v==='number'&&rtt<best){best=rtt;off=v-(t0+rtt/2)}void t2}catch(e){}}offOk=best<1e9}

/* ---------- espelho da sala (EventSource) ---------- */
let room=null,code='',role='',es=null,esOk=false,hb=0;
function setAt(obj,path,val){const ks=path.split('/').filter(Boolean);if(!ks.length)return val;let o=obj&&typeof obj==='object'?obj:{};const top=o;for(let i=0;i<ks.length-1;i++){if(!o[ks[i]]||typeof o[ks[i]]!=='object')o[ks[i]]={};o=o[ks[i]]}if(val===null)delete o[ks[ks.length-1]];else o[ks[ks.length-1]]=val;return top}
function listen(c){stopListen();code=c;room=undefined;es=new EventSource(url('rooms/'+c));
 const on=(e,patch)=>{let d;try{d=JSON.parse(e.data)}catch(x){return}if(!d)return;
  if(patch){for(const k in d.data)room=setAt(room||{},(d.path+'/'+k),d.data[k])}else room=setAt(room,d.path,d.data);esOk=true;changed()};
 es.addEventListener('put',e=>on(e,false));es.addEventListener('patch',e=>on(e,true));
 es.onerror=()=>{esOk=false;if(NS.scr==='room')paint()};
 clearInterval(hb);hb=setInterval(()=>{if(code&&role&&room&&room[role])req('PATCH','rooms/'+code+'/'+role,{seen:{'.sv':'timestamp'}}).catch(()=>{});if(code&&role==='h')req('PATCH','rooms/'+code,{ts:{'.sv':'timestamp'}}).catch(()=>{})},15000)}
function stopListen(){if(es){es.close();es=null}clearInterval(hb);esOk=false}

/* ---------- meus dados ---------- */
const myName=()=>{const S=K().S();return String((S.user&&S.user.name)||'Piloto').slice(0,20)};
function mySlot(){const k=K(),c=k.car(),up=k.ups(c.id),C=k.C();const u={};k.PARTS.forEach(p=>u[p.k]=up[p.k]|0);
 return{id:uid,n:myName(),car:c.id,up:u,vis:Object.assign({},k.visOf(c.id).eq),col:k.paint(c),coins:Math.floor(k.S().coins),cars:C.own.length,ok:false,seen:{'.sv':'timestamp'}}}
/* o Firebase devolve as chaves em ordem alfabética e some com vazios/nulos: compara sem ligar para isso */
const canon=o=>o&&typeof o==='object'?Object.keys(o).filter(k=>o[k]!=null&&o[k]!==0&&o[k]!==false).sort().map(k=>k+':'+o[k]).join(','):'';
const sameCar=(a,b)=>a&&b&&a.car===b.car&&canon(a.up)===canon(b.up)&&String(a.col).toLowerCase()===String(b.col).toLowerCase()&&canon(a.vis)===canon(b.vis);
/* dados do rival: tudo é conferido (ele pode mandar qualquer coisa) */
function clean(p){const k=K();if(!p||typeof p!=='object'||!k.CBY[p.car])return null;const up={};k.PARTS.forEach(x=>up[x.k]=clamp((p.up&&p.up[x.k])|0,0,5));
 const vis={};if(p.vis&&typeof p.vis==='object')Object.keys(p.vis).slice(0,20).forEach(x=>{if(/^[a-z]{1,8}$/.test(x)&&Number.isInteger(p.vis[x]))vis[x]=clamp(p.vis[x],0,40)});
 return{id:String(p.id||'').slice(0,16),n:String(p.n||'Rival').slice(0,20),car:p.car,up,vis,col:/^#[0-9a-f]{6}$/i.test(p.col)?p.col:k.CBY[p.car].c,coins:p.coins|0,cars:p.cars|0,ok:!!p.ok,seen:+p.seen||0}}
const other=()=>role==='h'?'g':'h';
const opp=()=>room&&clean(room[other()]);
const bet=()=>{const b=room&&room.bet;if(b&&b.k==='k')return{k:'k'};return{k:'c',v:BETS.includes(b&&b.v)?b.v:100}};
const betTxt=b=>b.k==='k'?'Valendo a chave':K().mny(b.v)+'';

/* ---------- telas ---------- */
const NS={scr:'lobby',list:null,busy:false,err:''};
let el=null;
function screen(e){el=e;K().stopEng();if(!DB){el.innerHTML=`${head('Racha online')}<div class="crcard"><h4>O online ainda não foi ligado</h4><p>Falta conectar o servidor. Assim que ele estiver pronto, as salas aparecem aqui.</p></div>`;$('crbk').onclick=back;return}
 if(code&&role)NS.scr='room';paint()}
const head=t=>`<div class="crhd"><button id="crbk">‹ Garagem</button><h3>${t}</h3></div>`;
function back(){if(code)leave();K().go('home')}
function paint(){if(!el||K().scr()!=='net')return;if(NS.scr==='room')return roomScr();lobby()}
function changed(){if(!code)return;
 if(room===null){// a sala sumiu
  const was=code;stopListen();code='';role='';if(K().scr()==='net'){NS.scr='lobby';NS.err='A sala '+was+' foi fechada.';paint()}if(RN&&!RN.q){RN.q=1}return}
 if(room===undefined)return;
 if(role==='g'&&room.g&&room.g.id!==uid){stopListen();code='';role='';NS.scr='lobby';NS.err='Outra pessoa entrou na sala antes.';paint();return}
 // corrida começou?
 const go=room.go;if(go&&go.n===room.n&&!started[code+go.n]&&room.h&&room.g&&K().scr()==='net')return begin(go);
 if(RN&&RN.code===code)RN.feed();
 if(K().scr()==='net'&&NS.scr==='room')paint()}

function lobby(){const k=K();el.innerHTML=`${head('Racha online')}
 <p class="note" style="margin:0 0 12px">Crie uma sala, mande o código para o seu amigo e apostem. Cada um corre com o carro e as peças da própria garagem.</p>
 ${NS.err?`<div class="crcard" style="border-color:#ff6b6b"><p style="margin:0">${k.esc(NS.err)}</p></div>`:''}
 <div class="crcard"><h4>Criar sala</h4><p>Escolha a aposta. Quem perder entrega para quem ganhar.</p>
  <div class="crnb" id="crbets">${BETS.map(v=>`<button class="crbtn alt" data-v="${v}">${k.fmt(v)}</button>`).join('')}<button class="crbtn alt" data-v="k">Valendo a chave</button></div></div>
 <div class="crcard"><h4>Entrar com código</h4><div class="crrow"><input id="crcode" maxlength="5" autocomplete="off" autocapitalize="characters" placeholder="CÓDIGO" class="crin"><button class="crbtn" id="crjoin">Entrar</button></div></div>
 <div class="crcard"><h4>Salas abertas</h4><div id="crrooms"><p>${NS.list?'':'Procurando…'}</p></div><div class="crrow"><span class="sp"></span><button class="crbtn alt" id="crrf">Atualizar</button></div></div>`;
 $('crbk').onclick=back;NS.err='';if(k.hero)k.hero(el);
 el.querySelectorAll('#crbets [data-v]').forEach(b=>b.onclick=()=>create(b.dataset.v==='k'?{k:'k'}:{k:'c',v:+b.dataset.v}));
 const ci=$('crcode');ci.oninput=()=>{ci.value=ci.value.toUpperCase().replace(/[^A-Z0-9]/g,'')};$('crjoin').onclick=()=>join(ci.value);ci.onkeydown=e=>{if(e.key==='Enter')join(ci.value)};
 $('crrf').onclick=()=>{NS.list=null;lobby()};
 if(!NS.list)loadList();else showList()}
async function loadList(){try{const d=await req('GET','rooms',undefined,`?orderBy="ts"&limitToLast=30`);const t=now();NS.list=Object.entries(d||{}).filter(([c,r])=>r&&r.h&&!r.g&&r.ts>t-30*60000&&/^[A-Z0-9]{5}$/.test(c)).sort((a,b)=>b[1].ts-a[1].ts).slice(0,10)}catch(e){NS.list=[];NS.listErr=1}if(K().scr()==='net'&&NS.scr==='lobby')showList()}
function showList(){const box=$('crrooms');if(!box)return;const k=K();if(NS.listErr){NS.listErr=0;box.innerHTML='<p>Sem conexão com o servidor. Confira a internet.</p>';return}
 if(!NS.list.length){box.innerHTML='<p>Nenhuma sala esperando agora. Crie uma!</p>';return}
 box.innerHTML='';NS.list.forEach(([c,r])=>{const h=clean(r.h);if(!h)return;const b=r.bet&&r.bet.k==='k'?{k:'k'}:{k:'c',v:BETS.includes(r.bet&&r.bet.v)?r.bet.v:100};const d=document.createElement('div');d.className='crrow crlr';
  d.innerHTML=`<span class="sp"><b>${k.esc(h.n)}</b> · ${k.esc(k.CBY[h.car].n)}<br><small>${betTxt(b)} · sala ${c}</small></span><button class="crbtn">Entrar</button>`;d.querySelector('button').onclick=()=>join(c);box.appendChild(d)})}

async function create(b){if(NS.busy)return;const k=K(),S=k.S(),C=k.C();
 if(b.k==='c'&&S.coins<b.v){k.api().toast('Você tem só '+k.mny(S.coins)+'');return}
 if(b.k==='k'&&C.own.length<2){k.api().toast('Para apostar a chave você precisa de pelo menos 2 carros');return}
 NS.busy=true;try{let c='';for(let i=0;i<5;i++){c=newCode();const r=await req('GET','rooms/'+c);if(!r)break;c=''}if(!c)throw new Error('sem código');
  await req('PUT','rooms/'+c,{ts:{'.sv':'timestamp'},n:1,bet:b,h:mySlot()});role='h';listen(c);NS.scr='room';syncClock();paint()}
 catch(e){k.api().toast('Não deu para criar a sala. Confira a internet.')}NS.busy=false}
async function join(c){c=String(c||'').toUpperCase().trim();const k=K();if(!/^[A-Z0-9]{5}$/.test(c)){k.api().toast('O código tem 5 letras/números');return}if(NS.busy)return;NS.busy=true;
 try{const r=await req('GET','rooms/'+c);if(!r||!r.h){k.api().toast('Sala '+c+' não encontrada');NS.busy=false;return}
  if(r.h.id===uid){role='h'}else if(r.g&&r.g.id!==uid){k.api().toast('Essa sala já está cheia');NS.busy=false;return}else{role='g';await req('PUT','rooms/'+c+'/g',mySlot())}
  listen(c);NS.scr='room';syncClock();paint()}catch(e){k.api().toast('Não deu para entrar. Confira a internet.')}NS.busy=false}
function leave(){const c=code,r=role;stopListen();code='';role='';room=null;NS.scr='lobby';NS.list=null;if(!c)return;
 if(r==='h')req('DELETE','rooms/'+c).catch(()=>{});else req('DELETE','rooms/'+c+'/g').catch(()=>{})}

function canBet(b){const k=K();if(b.k==='c')return k.S().coins>=b.v?'':'Você precisa de '+k.mny(b.v)+' (tem '+k.fmt(k.S().coins)+').';return k.C().own.length>=2?'':'Para apostar a chave você precisa de pelo menos 2 carros.'}
function roomScr(){const k=K();if(!room){el.innerHTML=`${head('Sala '+code)}<p class="note">Conectando…</p>`;$('crbk').onclick=back;return}
 const me=room[role],o=opp(),b=bet(),why=canBet(b),C=k.C();
 // meu carro mudou (trocou na garagem)? atualiza a sala e tira o "pronto"
 if(me&&!sameCar(me,mySlot())){req('PATCH','rooms/'+code+'/'+role,Object.assign(mySlot(),{ok:false})).catch(()=>{})}
 const card=(p,mine)=>{if(!p)return`<div class="crcard crpl"><h4>Esperando rival…</h4><p>Mande o código <b>${code}</b> para seu amigo entrar.</p></div>`;const c=k.CBY[p.car];const lv=Math.round(k.PARTS.reduce((a,x)=>a+(p.up[x.k]|0),0)/k.PARTS.length);const live=mine||now()-p.seen<50000;
  return`<div class="crcard crpl ${p.ok?'crrdy':''}"><div class="cv" data-cv="${mine?'me':'op'}"></div><h4>${k.esc(p.n)}${mine?' (você)':''} ${p.ok?'<span class="crok2">PRONTO</span>':''}${live?'':' <small>· sem sinal</small>'}</h4><p>${k.esc(c.n)} · peças nível ${lv}</p></div>`};
 el.innerHTML=`${head('Sala '+code)}
 <div class="crcard crbet"><small>Aposta</small><b>${betTxt(b)}</b><p>${b.k==='k'?'Quem perder entrega o carro com que correu (com as peças) para quem ganhar.':'Cada um entra com '+k.fmt(b.v)+'. Quem ganhar leva '+k.fmt(b.v*2)+'.'}</p>
  ${role==='h'?`<div class="crnb" id="crbets">${BETS.map(v=>`<button class="crbtn alt ${b.k==='c'&&b.v===v?'on':''}" data-v="${v}">${k.fmt(v)}</button>`).join('')}<button class="crbtn alt ${b.k==='k'?'on':''}" data-v="k">Chave</button></div>`:''}</div>
 ${card(me&&clean(me),1)}<div class="crvs">VS</div>${card(o,0)}
 ${!esOk?'<p class="note">Reconectando ao servidor…</p>':''}
 ${why?`<p class="note" style="color:#ff6b6b">${k.esc(why)}</p>`:''}
 <div class="crrow" style="margin-top:12px"><button class="crbtn alt" id="crinv">Convidar</button><button class="crbtn alt" id="crcar">Trocar carro</button><span class="sp"></span>${me?`<button class="crbtn ${me.ok?'alt':''}" id="crok" ${why&&!me.ok?'disabled':''}>${me.ok?'Cancelar':'Estou pronto'}</button>`:''}</div>
 <p class="note">Quando os dois estiverem prontos, a corrida começa sozinha em 5 segundos. Sair no meio da corrida conta como derrota.</p>
 <div class="crrow"><span class="sp"></span><button class="crbtn alt" id="crlv">Sair da sala</button></div>`;
 $('crbk').onclick=back;$('crlv').onclick=()=>{leave();paint()};if(k.hero)k.hero(el);
 el.querySelectorAll('[data-cv]').forEach(d=>{const p=d.dataset.cv==='me'?clean(me):o;if(p)d.appendChild(k.thumb(k.CBY[p.car],p.col,300,104,p.up,p.vis))});
 const bs=$('crbets');if(bs)bs.querySelectorAll('[data-v]').forEach(x=>x.onclick=()=>{const nb=x.dataset.v==='k'?{k:'k'}:{k:'c',v:+x.dataset.v};req('PATCH','rooms/'+code,{bet:nb,'h/ok':false,'g/ok':false}).catch(()=>{})});
 $('crinv').onclick=()=>invite();$('crcar').onclick=()=>k.go('mine');
 const ok=$('crok');if(ok)ok.onclick=()=>{const v=!me.ok;if(v&&canBet(bet())){k.api().toast(canBet(bet()));return}ok.disabled=true;req('PATCH','rooms/'+code+'/'+role,Object.assign(mySlot(),{ok:v})).catch(()=>k.api().toast('Sem conexão'))};
 // o dono da sala dá a largada quando os dois estão prontos
 if(role==='h'&&me&&me.ok&&o&&o.ok&&!(room.go&&room.go.n===room.n)){const tw=2.4+Math.random()*1.4;req('PATCH','rooms/'+code,{go:{n:room.n,s0:Math.round(now()+5000),tw:+tw.toFixed(3)}}).catch(()=>{})}}
function invite(){const t='Bora um racha? Entra no app Racha > Racha online > código '+code;if(navigator.share)navigator.share({text:t}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>K().api().toast('Convite copiado')).catch(()=>K().api().toast('Código da sala: '+code));else K().api().toast('Código da sala: '+code)}

/* ---------- corrida ---------- */
const started={};let RN=null;
function begin(go){const k=K(),o=opp(),b=bet();started[code+go.n]=1;
 if(!o)return;const why=canBet(b);if(why){k.api().toast(why);send(go.n,{k:'O'});req('PATCH','rooms/'+code+'/'+role,{ok:false}).catch(()=>{});return}
 if(b.k==='c'&&!k.pay(b.v))return;
 const c=k.CBY[o.car];const st={s:0,n:o.n,c,L:Math.round(k.PARTS.reduce((a,x)=>a+o.up[x.k],0)/k.PARTS.length),up:o.up,vis:o.vis,col:o.col,m:1,sk:1,v:k.VENUES[ALPH.indexOf(code[0])%k.VENUES.length],prize:0};
 RN=netRace(go,b,o);k.start(st,{net:RN,bet:b.k==='k'?k.car().id:undefined,coins:b.k==='c'?b.v:0,netBet:b})}
function send(n,e){if(!code)return Promise.resolve();return req('POST','rooms/'+code+'/ev/'+n+'/'+role,e).catch(()=>{})}
function netRace(go,b,o){const k=K(),c0=code,me0=role,n=go.n;let R=null,sent={},snap=null,q=0,opEv=[],rb=null,simT=0,ei=0,thr=1,lastLen=0,finT=0;
 const G=1.6+go.tw+1.5;// momento do verde, em segundos depois de s0 (igual nos dois aparelhos)
 const ev=e=>{e.q=++q;send(n,e)};
 const rebuild=()=>{rb=k.racer(R.BP);rb.st='pre';simT=0;ei=0;thr=1;const L=opEv.find(e=>e.k==='L');if(L){rb.rpm=clamp(+L.rpm||R.BP.red*.6,R.BP.idle,R.BP.red);k.launchR(rb,clamp(+L.rt||0,0,3));rb.t=0;thr=L.th===0?0:1}R.bot=rb};
 const N={code:c0,treeT:1.6+go.tw,q:0,
  begin(r){R=r;R.t=(now()-go.s0)/1000;rebuild();N.feed()},
  feed(){if(!room||!R)return;const raw=room.ev&&room.ev[n]&&room.ev[n][me0==='h'?'g':'h'];const list=raw?Object.values(raw).filter(e=>e&&typeof e==='object'&&typeof e.k==='string').sort((a,b)=>(a.q|0)-(b.q|0)):[];
   if(list.length===lastLen)return;lastLen=list.length;opEv=list;
   if(list.some(e=>e.k==='Q'))N.q=1;if(list.some(e=>e.k==='O'))N.out=1;const F=list.find(e=>e.k==='F');if(F&&+F.et>0)N.fin={et:+F.et,rt:+F.rt||0,top:+F.top||0};
   // chegou comando atrasado: refaz o rival do começo
   rebuild()},
  pre(r,dt){R=r;const t=(now()-go.s0)/1000;R.t=Math.max(R.t+dt*.5,Math.min(R.t+dt*2,t));if(Math.abs(t-R.t)>1)R.t=t;
   if(R.t<0&&R.ph==='stage'){R.msg='Largada em '+Math.ceil(-R.t);R.msgC='#ffd23f';R.msgT=.6}
   const me=R.me;
   // meus comandos desde o último quadro
   if(snap){if(snap.st==='pre'&&me.st==='go'&&!sent.L){sent.L=1;ev({k:'L',rt:+me.rt.toFixed(4),rpm:Math.round(me.rpm),th:R.thr?1:0})}
    if(me.st==='out'&&!sent.O&&!sent.L){sent.O=1;ev({k:'O'})}
    if(me.st==='go'&&!me.fin){if(me.sh>0&&snap.sh<=0)ev({k:'S',t:+me.t.toFixed(4),sh:+me.sh.toFixed(4)});if(me.gi<snap.gi)ev({k:'D',t:+me.t.toFixed(4)});if(me.nl<snap.nl)ev({k:'N',t:+me.t.toFixed(4)});if(R.thr!==snap.thr)ev({k:'T',t:+me.t.toFixed(4),v:R.thr?1:0})}}
   // rival refeito com a mesma física
   const L=opEv.find(e=>e.k==='L');
   if(!L){if(rb.st==='pre'){rb.rpm+=((R.ph==='tree'?R.BP.red*.62:R.BP.idle)-rb.rpm)*Math.min(1,dt*5);rb.load=R.ph==='tree'?.7:.1}if(N.out||N.q)rb.st='out'}
   else{const tau=Math.min(40,R.t-G-(+L.rt||0)),h=1/240,cmd=opEv.filter(e=>e.k!=='L'&&e.k!=='F'&&e.k!=='O'&&e.k!=='Q');let g=0;
    while(simT<tau&&g++<12000){while(ei<cmd.length&&(+cmd[ei].t||0)<=rb.t+1e-6){const e=cmd[ei++];if(e.k==='S'&&rb.st==='go'&&!rb.sh&&rb.gi<rb.P.g.length-1){rb.sh=clamp(+e.sh||.3,.02,1.5);rb.slip=0;rb.cut=0}else if(e.k==='D')k.downR(rb);else if(e.k==='N')k.nosR(rb);else if(e.k==='T')thr=e.v?1:0}
     k.stepR(rb,h,rb.fin?0:thr);simT+=h}}},
  post(r){R=r;const me=R.me;snap={st:me.st,sh:me.sh,gi:me.gi,nl:me.nl,thr:R.thr};if(me.fin&&!sent.F){sent.F=1;finT=R.t;ev({k:'F',et:+me.fin.toFixed(4),rt:+me.rt.toFixed(4),top:+me.top.toFixed(2)})}},
  end(r){R=r;if(R.done)return;const me=R.me,el=R.t-G;
   if(N.q){if(me.st!=='out')endIt(true,'O rival abandonou o racha.');return}
   if(me.fin){if(N.out)return endIt(true,'O rival não largou direito.');if(N.fin){const a=me.fin+me.rt,b=N.fin.et+N.fin.rt;if(Math.abs(a-b)<.0005){R.draw=1;return endIt(false,'Empate!')}return endIt(a<b)}
    if(R.t-finT>20)return endIt(true,'O rival perdeu a conexão.');return}
   if(N.fin&&el>N.fin.et+N.fin.rt+.05)return endIt(false);
   if(el>8&&!L0()&&!N.out&&me.st==='go'){N.out=1}},
  result(r){R=r;const C=k.C(),cur=k.car();let h,msg;C.races=(C.races||0)+1;const nm=o.n.split(' ')[0];
   if(R.draw){if(b.k==='c')k.gain(b.v);h='EMPATE';msg='Tempo igualzinho! Cada um ficou com o que apostou.'}
   else if(R.win){C.wins++;k.addResp&&k.addResp(b.k==='k'?40:15);h='VOCÊ GANHOU!';
    if(b.k==='c'){k.gain(b.v*2);msg='+'+k.mny(b.v*2)+'. '+nm+' vai ter que treinar mais.'}
    else{const id=o.car;const had=C.own.includes(id);if(!had)C.own.push(id);const up=k.ups(id);k.PARTS.forEach(x=>up[x.k]=Math.max(had?up[x.k]|0:0,o.up[x.k]|0));if(!had){C.vis[id]={eq:Object.assign({},o.vis),own:{}};if(o.col!==k.CBY[id].c)C.paint[id]=o.col}
     msg=had?'Você já tinha o '+k.CBY[id].n+': ficou com as melhores peças dos dois.':'O '+k.CBY[id].n+' de '+nm+' agora é seu, com as peças.'}}
   else{h='VOCÊ PERDEU';msg=(R.why?R.why+' ':'')+(b.k==='c'?'As '+k.mny(b.v)+' ficaram com '+nm+'.':k.loseKey(cur.id,o.n))}
   if(N.fin&&R.me.fin)msg+=' Tempos: você '+k.sec(R.me.fin+R.me.rt)+' × '+nm+' '+k.sec(N.fin.et+N.fin.rt)+' (com a reação).';
   k.api().save();return{h,msg}},
  kill(r){if(r&&!r.done&&!sent.Q){sent.Q=1;ev({k:'Q'})}if(RN===N)RN=null}};
 const L0=()=>opEv.some(e=>e.k==='L');
 const endIt=(w,why)=>{const end=window.CarGame._end;if(end)end(w,why)};
 return N}

/* revanche: volta para a sala; o dono abre a próxima rodada */
function again(){const k=K();if(!code||!room){NS.scr='lobby';k.go('net');return}
 const n=room.n|0;if(role==='h'&&room.go&&room.go.n===n)req('PATCH','rooms/'+code,{n:n+1,go:null,'h/ok':false,'g/ok':false}).catch(()=>{});else req('PATCH','rooms/'+code+'/'+role,{ok:false}).catch(()=>{});
 NS.scr='room';k.go('net')}
/* fechou o app no meio da sala: avisa o servidor */
addEventListener('pagehide',()=>{if(!code)return;try{if(RN&&!RN.q)fetch(url('rooms/'+code+'/ev/'+(room&&room.n)+'/'+role),{method:'POST',keepalive:true,body:JSON.stringify({k:'Q',q:999})});if(role==='h')fetch(url('rooms/'+code),{method:'DELETE',keepalive:true});else fetch(url('rooms/'+code+'/g'),{method:'DELETE',keepalive:true})}catch(e){}});

const CSS=`.crin{flex:1;min-width:0;font:800 20px system-ui;letter-spacing:4px;text-transform:uppercase;padding:10px 12px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink)}
.crnb{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.crnb .crbtn.on{outline:3px solid #ffd23f}
.crlr{padding:8px 0;border-top:1px solid var(--line)}.crlr small{color:var(--mute)}
.crbet{text-align:center}.crbet small{display:block;color:var(--mute)}.crbet b{font-size:22px}
.crpl .cv{display:flex;justify-content:center}.crrdy{border-color:#34c759!important}.crok2{background:#34c759;color:#fff;font-size:11px;padding:2px 7px;border-radius:99px;vertical-align:middle}
.crvs{text-align:center;font:900 22px system-ui;color:#ff5a36;margin:-4px 0}
.crnet{background:linear-gradient(135deg,#1d4ed8,#7c3aed)!important;color:#fff!important}.crnet span{color:#dbe4ff!important}`;
const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);

window.RachaNet={screen,again,leave,get on(){return !!DB},_t:{setAt,clean,netRace,room:()=>room}};
})();
