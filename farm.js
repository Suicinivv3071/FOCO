/*! Foco — © 2026 Vini (github.com/Suicinivv3071). Todos os direitos reservados. Proibido copiar, alterar ou redistribuir sem autorização por escrito. Veja LICENSE. */
/* Fazenda jogável v2: mundo com câmera, expansões, celeiro com animais, pomar e vizinhos com pedidos. */
(()=>{
const M=6e4;
const CROPS={cenoura:{n:'Cenoura',cost:3,grow:M,sell:7,xp:2,lv:1,col:'#f07a1a'},milho:{n:'Milho',cost:6,grow:3*M,sell:15,xp:4,lv:1,col:'#f6c21b'},tomate:{n:'Tomate',cost:9,grow:6*M,sell:24,xp:6,lv:2,col:'#e5321f'},morango:{n:'Morango',cost:12,grow:10*M,sell:34,xp:8,lv:2,col:'#d81b4a'},girassol:{n:'Girassol',cost:18,grow:15*M,sell:52,xp:11,lv:3,col:'#f6c21b'},abobora:{n:'Abóbora',cost:25,grow:25*M,sell:80,xp:15,lv:3,col:'#ef7426'},melancia:{n:'Melancia',cost:40,grow:40*M,sell:135,xp:24,lv:4,col:'#3f9a4a'}};
const ANIM={galinha:{n:'Galinha',p:'ovo',every:5*M,cost:50,lv:2,max:6,home:'coop'},vaca:{n:'Vaca',p:'leite',every:12*M,cost:150,lv:3,max:4,home:'pasto'},porco:{n:'Porco',p:'trufa',every:18*M,cost:220,lv:4,max:3,home:'pasto'},ovelha:{n:'Ovelha',p:'la',every:15*M,cost:280,lv:5,max:4,home:'pasto'}};
const PROD={ovo:{n:'Ovo',sell:10},leite:{n:'Leite',sell:30},trufa:{n:'Trufa',sell:60},la:{n:'Lã',sell:45},maca:{n:'Maçã',sell:12},laranja:{n:'Laranja',sell:14},pessego:{n:'Pêssego',sell:18}};
const ITEMS={...CROPS,...PROD};
const EXP={leste:{n:'Campo Leste',cost:300,lv:2,d:'12 canteiros novos'},pasto:{n:'Pasto',cost:500,lv:3,d:'vacas, porcos e ovelhas'},pomar:{n:'Pomar',cost:800,lv:4,d:'6 árvores frutíferas'}};
const TREES=[[23,14,'maca'],[25,14,'laranja'],[27,14,'pessego'],[23,17,'maca'],[25,17,'laranja'],[27,17,'pessego']];
const TREE_EVERY=20*M,CANS=[5,10,20],CAN_COST=[0,40,120];
const NPCS=[{id:'rosa',n:'Dona Rosa',shirt:'#ff6fa8',hair:'#d9d9d9',hx:3,hy:4},{id:'ze',n:'Seu Zé',shirt:'#2f63c9',hair:'#5a3418',hx:3,hy:11},{id:'lia',n:'Lia',shirt:'#3f9a4a',hair:'#1d1d1d',hx:3,hy:18}];
const W=30,H=22;
let api,S,F,cv,cx,TS=30,VW=12,VH=14,camX=0,camY=0,raf=0,last=0,pl,keys={},path=[],pend=null,animals=[],npcs=[],parts=[],anim=0;
const $=id=>document.getElementById(id);
const lvl=()=>1+Math.floor(F.xp/40);
const mmss=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
/* ---------- mapa ---------- */
const plotAt=(x,y)=>{if((y===6||y===7)&&x>=10&&x<=15)return(y-6)*6+(x-10);if((y===6||y===7)&&x>=22&&x<=27)return 12+(y-6)*6+(x-22);return-1};
const zone=(x,y)=>x>=21&&x<=28&&y>=5&&y<=10?'leste':x>=13&&x<=19&&y>=15&&y<=20?'pasto':x>=21&&x<=28&&y>=13&&y<=20?'pomar':null;
const SIGNS={leste:[20,7],pasto:[16,14],pomar:[20,16]};
const kind=(x,y)=>{if(x<=0||y<=0||x>=W-1||y>=H-1)return'tree';
 for(const k in SIGNS)if(SIGNS[k][0]===x&&SIGNS[k][1]===y&&!F.exp[k])return'sign:'+k;
 const z=zone(x,y);if(z&&!F.exp[z])return'locked';
 if(y>=1&&y<=2&&x>=9&&x<=11)return'house';if(y>=1&&y<=2&&x>=15&&x<=17)return'market';if(x===18&&y===3)return'board';
 if(x===17&&y===7)return'well';if(y===11&&(x===9||x===10))return'coop';if(y>=11&&y<=12&&x>=14&&x<=16)return'barn';
 for(const n of NPCS)if(y>=n.hy-2&&y<=n.hy-1&&x>=n.hx-1&&x<=n.hx+1)return'nhouse';
 for(const[tx,ty]of TREES)if(tx===x&&ty===y)return'ftree';
 if(plotAt(x,y)>=0)return'plot';
 if((x===8&&y===19)||(x===19&&y===2)||(x===12&&y===17)||(x===2&&y===8))return'bush';
 if((y===15||y===16)&&x>=8&&x<=11)return'pond';
 return'grass'};
const solid=(x,y)=>kind(x,y)!=='grass';
const isPath=(x,y)=>(y===4&&x>=1&&x<=28)||(x===6&&y>=1&&y<=20)||(y===8&&x>=9&&x<=28)||(x===13&&y>=4&&y<=13)||(x===20&&y>=4&&y<=20)||(y===13&&x>=6&&x<=20)||(x===17&&y>=3&&y<=8);
let decor=[];
const mkDecor=()=>{let s=17;const r=()=>(s=s*16807%2147483647)/2147483647;decor=[];for(let i=0;i<80;i++){const x=1+Math.floor(r()*(W-2)),y=1+Math.floor(r()*(H-2));if(kind(x,y)==='grass'&&!isPath(x,y)&&!zone(x,y))decor.push({x:x+r()*.8+.1,y:y+r()*.8+.1,c:['#fff','#ffd23f','#ff8fab','#8fb0ff'][i%4],t:i%3})}};
/* ---------- estado ---------- */
const stage=p=>{if(!p||!p.c)return null;if(!p.w)return'seed';const k=(Date.now()-p.wAt)/CROPS[p.c].grow;return k>=1?'ready':k<.4?'sprout':'grow'};
const ready=a=>Math.min(3,Math.floor((Date.now()-a.at)/ANIM[a.k].every));
const treeReady=i=>Date.now()-(F.trees[i]||0)>=TREE_EVERY;
const say=t=>{$('ftip').textContent=t};
const canFill=o=>Object.entries(o.items).every(([k,q])=>(F.barn[k]||0)>=q);
const hud=()=>{const L=lvl();$('flv').textContent='Nível '+L;$('fxp').style.width=(F.xp%40)/40*100+'%';$('fwat').textContent=F.water+'/'+CANS[F.can];api.coins();
 const nOrd=F.orders.filter(canFill).length;$('ford').textContent=nOrd?`Pedidos (${nOrd}!)`:'Pedidos';$('ford').classList.toggle('hot',nOrd>0);
 $('seeds').innerHTML=Object.entries(CROPS).map(([k,c])=>`<button class="seed${F.sel===k?' on':''}" data-s="${k}" ${c.lv>L?'disabled':''}><i class="sd" style="background:${c.col}"></i>${c.n}<small>${c.lv>L?'Nível '+c.lv:c.cost+' moedas · '+(c.grow<2*M?Math.round(c.grow/1000)+'s':Math.round(c.grow/M)+' min')}</small></button>`).join('')};
const pop=(x,y,txt,col='#fff')=>parts.push({x,y,txt,col,t:0});
const burst=(x,y,col,n=12)=>{for(let i=0;i<n;i++){const a=Math.random()*6.28,v=1+Math.random()*2;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1.5,col,t:0,dot:1})}};
const lvUp=b=>{const a=lvl();if(a>b){const un=Object.values(CROPS).filter(c=>c.lv===a).map(c=>c.n),an=Object.values(ANIM).filter(c=>c.lv===a).map(c=>c.n),ex=Object.values(EXP).filter(c=>c.lv===a).map(c=>c.n);
 api.toast('Fazenda nível '+a+'!'+[un.length?' Sementes: '+un.join(', ')+'.':'',an.length?' Animais: '+an.join(', ')+'.':'',ex.length?' Terreno: '+ex.join(', ')+'.':''].join(''));burst(pl.x,pl.y,'#ffd23f',26);pop(pl.x,pl.y-.5,'NÍVEL '+a+'!','#ffd23f')}};
const add=(k,n=1)=>{F.barn[k]=(F.barn[k]||0)+n};
const done=()=>{api.save();hud()};
/* ---------- pedidos dos vizinhos ---------- */
const avail=()=>{const L=lvl(),ks=Object.entries(CROPS).filter(([,c])=>c.lv<=L).map(([k])=>k);new Set(F.animals.map(a=>ANIM[a.k].p)).forEach(p=>ks.push(p));if(F.exp.pomar)ks.push('maca','laranja','pessego');return ks};
const newOrder=npc=>{const ks=avail(),n=1+Math.floor(Math.random()*Math.min(3,ks.length)),items={};for(let i=0;i<n;i++){const k=ks[Math.floor(Math.random()*ks.length)];items[k]=(items[k]||0)+2+Math.floor(Math.random()*3)}
 const val=Object.entries(items).reduce((a,[k,q])=>a+ITEMS[k].sell*q,0);return{npc,items,coins:Math.round(val*1.6+10),xp:Math.round(val/6+4)}};
const deliver=o=>{if(!canFill(o))return api.toast('Ainda faltam itens no celeiro.');for(const[k,q]of Object.entries(o.items))F.barn[k]-=q;const b=lvl();S.coins+=o.coins;F.xp+=o.xp;F.hearts[o.npc]=(F.hearts[o.npc]||0)+1;
 const i=F.orders.indexOf(o);F.orders[i]=newOrder(o.npc);const np=NPCS.find(n=>n.id===o.npc);api.toast(np.n+' adorou! +'+o.coins+' moedas, +'+o.xp+' XP');const h=F.hearts[o.npc];
 if(h===3||h===6||h===10){const g=Math.round(50*h/3);S.coins+=g;setTimeout(()=>api.toast(np.n+' te deu um presente de '+g+' moedas! Amizade '+h+'♥'),1600)}
 const n=npcs.find(q=>q.id===o.npc);if(n){burst(n.x-.5,n.y-.5,'#ff6fa8',18);pop(n.x-.5,n.y-1,'♥','#ff6fa8')}done();lvUp(b)};
const orderCard=o=>{const np=NPCS.find(n=>n.id===o.npc),ok=canFill(o),h=F.hearts[o.npc]||0;return `<div class="ocard${ok?' ok':''}" style="--c:${np.shirt}"><div class="oh"><b>${np.n}</b><span>${h?'♥ '+h:'novo vizinho'}</span></div><div class="oi">${Object.entries(o.items).map(([k,q])=>`<span class="${(F.barn[k]||0)>=q?'have':''}">${ITEMS[k].n} ${Math.min(F.barn[k]||0,q)}/${q}</span>`).join('')}</div><div class="of"><span>+${o.coins} moedas · +${o.xp} XP</span><button class="chip" data-o="${o.npc}" ${ok?'':'disabled'}>Entregar</button></div></div>`};
const orders=only=>{const list=only?F.orders.filter(o=>o.npc===only):F.orders;api.modal(`<h3>${only?NPCS.find(n=>n.id===only).n:'Quadro de pedidos'}</h3><p class="meta">${only?'"Oi, vizinho! Pode me ajudar com isso?"':'Entregue o que os vizinhos pedem: pagam mais que o mercado e viram seus amigos.'}</p>${list.map(orderCard).join('')}<div class="row"><button id="mx" class="pri">Fechar</button></div>`);
 $('mx').onclick=api.close;document.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{deliver(F.orders.find(o=>o.npc===b.dataset.o));orders(only)})};
/* ---------- celeiro e mercado ---------- */
const barnView=()=>{const items=Object.entries(F.barn).filter(([,n])=>n>0);
 api.modal(`<h3>Celeiro</h3><div class="barnan">${Object.entries(ANIM).map(([k,a])=>{const mine=F.animals.filter(x=>x.k===k),rd=mine.reduce((s,x)=>s+ready(x),0);return `<div class="ba${mine.length?'':' off'}"><canvas class="acv" data-a="${k}" width="128" height="96"></canvas><b>${a.n} ${mine.length}/${a.max}</b><span>${mine.length?(rd?rd+' '+PROD[a.p].n.toLowerCase()+' pronto':'produzindo...'):lvl()<a.lv?'nível '+a.lv:'compre no mercado'}</span></div>`}).join('')}</div>
 <h4>Guardado</h4>${items.length?items.map(([k,n])=>`<div class="mrow"><span>${ITEMS[k].n} × ${n}</span><b>${n*ITEMS[k].sell} moedas</b></div>`).join(''):'<p class="meta">Celeiro vazio.</p>'}<div class="row"><button id="mx" class="pri">Fechar</button></div>`);
 document.querySelectorAll('.acv').forEach(c=>{const g=c.getContext('2d');g.scale(2,2);drawAnimal(g,{k:c.dataset.a,vx:1,vy:0},32,30,40,0)});$('mx').onclick=api.close};
const market=()=>{const items=Object.entries(F.barn).filter(([,n])=>n>0),tot=items.reduce((a,[k,n])=>a+n*ITEMS[k].sell,0),L=lvl();
 api.modal(`<h3>Mercado</h3>${items.length?items.map(([k,n])=>`<div class="mrow"><span>${ITEMS[k].n} × ${n}</span><b>${n*ITEMS[k].sell} moedas</b></div>`).join(''):'<p class="meta">Celeiro vazio. Colha algo para vender.</p>'}
 <button class="pri wide" id="mv" ${tot?'':'disabled'}>Vender tudo por ${tot} moedas</button><p class="meta">Dica: os vizinhos pagam mais que o mercado.</p>
 <h4>Animais</h4>${Object.entries(ANIM).map(([k,a])=>{const n=F.animals.filter(x=>x.k===k).length,home=a.home==='pasto'&&!F.exp.pasto;return `<div class="mrow"><span>${a.n} (${n}/${a.max})<small class="meta"> · dá ${PROD[a.p].n.toLowerCase()}</small></span>${L<a.lv?`<b>Nível ${a.lv}</b>`:home?'<b>Precisa do Pasto</b>':n>=a.max?'<b>Cheio</b>':`<button class="chip" data-b="${k}">${a.cost} moedas</button>`}</div>`}).join('')}
 <h4>Terrenos</h4>${Object.entries(EXP).map(([k,e])=>`<div class="mrow"><span>${e.n}<small class="meta"> · ${e.d}</small></span>${F.exp[k]?'<b>Seu</b>':L<e.lv?`<b>Nível ${e.lv}</b>`:`<button class="chip" data-x="${k}">${e.cost} moedas</button>`}</div>`).join('')}
 <h4>Ferramentas</h4><div class="mrow"><span>Regador maior (${CANS[F.can+1]||CANS[2]} de água)</span>${F.can<2?`<button class="chip" id="mcan">${CAN_COST[F.can+1]} moedas</button>`:'<b>Máximo</b>'}</div>
 <p class="meta">Você tem ${S.admin?'∞':S.coins} moedas.</p><div class="row"><button id="mx">Fechar</button></div>`);
 $('mx').onclick=api.close;
 if($('mv'))$('mv').onclick=()=>{for(const k in F.barn)F.barn[k]=0;S.coins+=tot;done();api.toast('Vendeu tudo por '+tot+' moedas');market()};
 if($('mcan'))$('mcan').onclick=()=>{const c=CAN_COST[F.can+1];if(S.coins<c)return api.toast('Faltam '+(c-S.coins)+' moedas');S.coins-=c;F.can++;F.water=CANS[F.can];done();market()};
 document.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>buyAnimal(b.dataset.b));document.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>buyExp(b.dataset.x))};
const buyAnimal=k=>{const a=ANIM[k];if(S.coins<a.cost)return api.toast('Faltam '+(a.cost-S.coins)+' moedas');S.coins-=a.cost;const o={k,at:Date.now()};F.animals.push(o);spawn(o);done();api.toast(a.n+' chegou na fazenda!');market()};
const buyExp=k=>{const e=EXP[k];if(lvl()<e.lv)return api.toast('Precisa do nível '+e.lv);if(S.coins<e.cost)return api.toast('Faltam '+(e.cost-S.coins)+' moedas');S.coins-=e.cost;F.exp[k]=true;if(k==='leste')while(F.plots.length<24)F.plots.push({c:null});if(k==='pomar')F.trees=TREES.map(()=>0);done();api.close();api.toast(e.n+' agora é seu!');const[sx,sy]=SIGNS[k];burst(sx,sy,'#ffd23f',30)};
/* ---------- interação ---------- */
const act=(tx,ty)=>{const k=kind(tx,ty),now=Date.now();
 const nn=npcs.find(n=>Math.hypot(n.x-.5-tx,n.y-.5-ty)<1);if(nn)return orders(nn.id);
 if(k==='plot'){const i=plotAt(tx,ty);
  if(i>=F.plots.length){if(i>=12)return;if(i>F.plots.length)return say('Compre os canteiros em ordem, da esquerda para a direita.');const cost=20*(F.plots.length-5);if(S.coins<cost)return say('Esse canteiro custa '+cost+' moedas.');S.coins-=cost;F.plots.push({c:null});pop(tx,ty,'-'+cost,'#ffd23f');burst(tx,ty,'#a7713f',10);say('Canteiro novo!');return done()}
  const p=F.plots[i],st=stage(p);
  if(!st){const c=CROPS[F.sel];if(S.coins<c.cost)return say('Faltam '+(c.cost-S.coins)+' moedas. Venda colheitas ou foque mais.');S.coins-=c.cost;p.c=F.sel;p.w=false;pop(tx,ty,'-'+c.cost,'#ffd23f');say(c.n+' plantada. Agora regue.')}
  else if(st==='seed'){if(F.water<=0)return say('Regador vazio. Encha no poço.');F.water--;p.w=true;p.wAt=now;burst(tx,ty,'#8fd0ff',10);say('Regado! Cresce em tempo real.')}
  else if(st==='ready'){const b=lvl(),c=CROPS[p.c];add(p.c);F.xp+=c.xp;pop(tx,ty,'+1 '+c.n);burst(tx,ty,c.col,12);p.c=null;p.w=false;lvUp(b)}
  else say(CROPS[p.c].n+': falta '+mmss(CROPS[p.c].grow-(now-p.wAt))+'.');return done()}
 if(k==='well'){F.water=CANS[F.can];burst(tx,ty,'#8fd0ff',16);pop(tx,ty,'cheio!','#8fd0ff');return done()}
 if(k==='coop'||k==='barn'){let got=0;const b=lvl();F.animals.filter(a=>(k==='coop')===(ANIM[a.k].home==='coop')).forEach(a=>{const n=ready(a);if(n){add(ANIM[a.k].p,n);got+=n;a.at=now;F.xp+=n}});
  if(got){pop(tx,ty,'+'+got+' produtos');burst(tx,ty,'#fff8e6',16);lvUp(b);done()}if(k==='barn')return barnView();return say(got?'Ovos recolhidos!':F.animals.some(a=>a.k==='galinha')?'Nenhum ovo ainda.':'Compre galinhas no mercado (nível 2).')}
 if(k==='ftree'){if(!F.exp.pomar)return say('O pomar está à venda no mercado.');const i=TREES.findIndex(([x,y])=>x===tx&&y===ty);if(!treeReady(i))return say('Frutas em '+mmss(TREE_EVERY-(now-F.trees[i])));const fr=TREES[i][2];add(fr,3);F.trees[i]=now;F.xp+=3;pop(tx,ty,'+3 '+PROD[fr].n);burst(tx,ty,'#ff8f3a',14);return done()}
 if(k.startsWith('sign:')||k==='market')return market();
 if(k==='locked')return say('Terreno à venda. Compre no mercado.');
 if(k==='board')return orders();
 if(k==='house')return say('Sua casa. A fazenda cresce mesmo com o jogo fechado.');
 if(k==='nhouse'){const n=NPCS.find(n=>tx>=n.hx-1&&tx<=n.hx+1&&ty>=n.hy-2&&ty<=n.hy-1);return orders(n.id)}
 if(k==='pond')return say('Patos nadando. Que paz.');
 if(k==='bush'||k==='tree')return say('Só uma planta bonita.')};
/* ---------- movimento ---------- */
const DIRS={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]};
const bfs=(sx,sy,goals)=>{const key=(x,y)=>x+','+y,prev={},q=[[sx,sy]];prev[key(sx,sy)]=null;
 while(q.length){const[x,y]=q.shift();if(goals.some(g=>g[0]===x&&g[1]===y)){const out=[];let k=key(x,y);while(k){const[a,b]=k.split(',').map(Number);out.unshift([a,b]);k=prev[k]}return out.slice(1)}
  for(const[dx,dy]of Object.values(DIRS)){const nx=x+dx,ny=y+dy,k=key(nx,ny);if(nx<0||ny<0||nx>=W||ny>=H||k in prev||solid(nx,ny))continue;prev[k]=key(x,y);q.push([nx,ny])}}return null};
const face=(dx,dy)=>{pl.f=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u')};
const front=()=>{const[dx,dy]=DIRS[pl.f];return[Math.round(pl.x)+dx,Math.round(pl.y)+dy]};
const tapTo=(tx,ty)=>{const px=Math.round(pl.x),py=Math.round(pl.y);const nn=npcs.find(n=>Math.hypot(n.x-.5-tx,n.y-.5-ty)<1);
 if(nn){if(Math.hypot(nn.x-.5-px,nn.y-.5-py)<1.6)return orders(nn.id);const r=bfs(px,py,[[Math.round(nn.x-.5),Math.round(nn.y-.5)]].filter(([x,y])=>!solid(x,y)).concat(Object.values(DIRS).map(([dx,dy])=>[Math.round(nn.x-.5)+dx,Math.round(nn.y-.5)+dy]).filter(([x,y])=>!solid(x,y))));if(r){path=r;pend={npc:nn.id}}return}
 if(solid(tx,ty)){const goals=Object.values(DIRS).map(([dx,dy])=>[tx+dx,ty+dy]).filter(([x,y])=>x>=0&&y>=0&&x<W&&y<H&&!solid(x,y));
  if(goals.some(g=>g[0]===px&&g[1]===py)){face(tx-px,ty-py);return act(tx,ty)}const r=bfs(px,py,goals);if(r){path=r;pend=[tx,ty]}else say('Não dá para chegar aí.')}
 else{const r=bfs(px,py,[[tx,ty]]);if(r){path=r;pend=null}}};
const arrive=()=>{if(!pend)return;if(pend.npc){const id=pend.npc;pend=null;return orders(id)}face(pend[0]-Math.round(pl.x),pend[1]-Math.round(pl.y));act(pend[0],pend[1]);pend=null};
const step=dt=>{const sp=4*dt;let mx=0,my=0;if(keys.u)my=-1;else if(keys.d)my=1;else if(keys.l)mx=-1;else if(keys.r)mx=1;
 if(mx||my){path=[];pend=null;face(mx,my);const nx=pl.x+mx*sp,ny=pl.y+my*sp,c2=Math.round(nx+mx*.45),r2=Math.round(ny+my*.45);
  if(!solid(c2,r2)){pl.x=nx;pl.y=ny;if(mx)pl.y+=(Math.round(pl.y)-pl.y)*.3;if(my)pl.x+=(Math.round(pl.x)-pl.x)*.3;pl.mv=true}else pl.mv=false;return}
 if(path.length){const[tx,ty]=path[0],dx=tx-pl.x,dy=ty-pl.y,d=Math.hypot(dx,dy);face(dx,dy);if(d<=sp){pl.x=tx;pl.y=ty;path.shift();if(!path.length)arrive()}else{pl.x+=dx/d*sp;pl.y+=dy/d*sp}pl.mv=true;return}
 pl.mv=false};
/* ---------- animais e vizinhos ---------- */
const AREA={coop:[8.6,12.4,12.6,14.6],pasto:[13.6,15.6,19.6,20.6]};
const spawn=a=>{const[x0,y0,x1,y1]=AREA[ANIM[a.k].home];animals.push({ref:a,k:a.k,x:x0+Math.random()*(x1-x0),y:y0+Math.random()*(y1-y0),vx:0,vy:0,t:0})};
const wander=(o,dt,box,sp=.6)=>{o.t-=dt;if(o.t<=0){o.t=1+Math.random()*2.5;const a=Math.random()*6.28,m=Math.random()<.4?0:sp;o.vx=Math.cos(a)*m;o.vy=Math.sin(a)*m}o.x=Math.max(box[0],Math.min(box[2],o.x+o.vx*dt));o.y=Math.max(box[1],Math.min(box[3],o.y+o.vy*dt))};
const mkNpcs=()=>{npcs=NPCS.map(n=>({...n,x:n.hx+.5,y:n.hy+.6,vx:0,vy:0,t:0}))};
/* ---------- desenho ---------- */
const rr=(g,x,y,w,h,r,f)=>{g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const circ=(g,x,y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const ell=(g,x,y,a,b,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};
const drawAnimal=(g,o,X,Y,s,t)=>{const d=o.vx>=0?1:-1,bob=Math.abs(o.vx)+Math.abs(o.vy)>.05?Math.sin(t/120)*s*.04:0;ell(g,X,Y+s*.32,s*.34,s*.08,'rgba(0,0,0,.2)');
 if(o.k==='galinha'){ell(g,X,Y+bob,s*.24,s*.19,'#fff');ell(g,X-d*s*.2,Y-s*.06+bob,s*.08,s*.12,'#f2f2f2');circ(g,X+d*s*.18,Y-s*.16+bob,s*.12,'#fff');circ(g,X+d*s*.18,Y-s*.3+bob,s*.06,'#e5321f');g.fillStyle='#f6a21b';g.beginPath();g.moveTo(X+d*s*.28,Y-s*.18+bob);g.lineTo(X+d*s*.4,Y-s*.15+bob);g.lineTo(X+d*s*.28,Y-s*.11+bob);g.fill();circ(g,X+d*s*.21,Y-s*.19+bob,s*.025,'#222');g.fillStyle='#f6a21b';g.fillRect(X-s*.06,Y+s*.17,s*.03,s*.12);g.fillRect(X+s*.04,Y+s*.17,s*.03,s*.12);return}
 const body={vaca:'#fff',porco:'#f7a3b8',ovelha:'#f4f1ea'}[o.k],sc=o.k==='vaca'?1.25:1;
 for(const lx of[-.22,-.08,.1,.22])rr(g,X+lx*s*sc-s*.04,Y+s*.05,s*.08,s*.26,2,o.k==='porco'?'#e88aa0':'#3d3a38');
 if(o.k==='ovelha'){for(const[a,b]of[[-.2,-.05],[0,-.12],[.18,-.05],[-.1,.06],[.1,.06],[0,0]])circ(g,X+a*s,Y+b*s+bob,s*.17,'#f4f1ea');ell(g,X+d*s*.34,Y-s*.1+bob,s*.12,s*.1,'#3d3a38');circ(g,X+d*s*.38,Y-s*.13+bob,s*.02,'#fff');return}
 rr(g,X-s*.32*sc,Y-s*.2+bob,s*.64*sc,s*.34,s*.14,body);
 if(o.k==='vaca'){ell(g,X-s*.1,Y-s*.08+bob,s*.12,s*.08,'#3d3a38');ell(g,X+s*.18,Y+bob,s*.08,s*.06,'#3d3a38');rr(g,X+d*s*.32-(d<0?s*.22:0),Y-s*.32+bob,s*.22,s*.24,s*.06,'#fff');ell(g,X+d*s*.46,Y-s*.14+bob,s*.08,s*.05,'#f7a3b8');circ(g,X+d*s*.4,Y-s*.24+bob,s*.025,'#222');g.fillStyle='#d9c08a';g.fillRect(X+d*s*.36-s*.02,Y-s*.4+bob,s*.04,s*.08)}
 else{circ(g,X+d*s*.34,Y-s*.06+bob,s*.15,body);ell(g,X+d*s*.46,Y-s*.04+bob,s*.06,s*.05,'#e88aa0');circ(g,X+d*s*.36,Y-s*.12+bob,s*.025,'#222');g.strokeStyle='#e88aa0';g.lineWidth=2;g.beginPath();g.arc(X-d*s*.36,Y-s*.08+bob,s*.05,0,5);g.stroke()}};
const drawCrop=(c,st,X,Y,t)=>{const s=TS,g=cx;
 if(st==='seed'){for(const[a,b]of[[.35,.55],[.5,.6],[.65,.5]])circ(g,X+a*s,Y+b*s,s*.05,'#3b230f');return}
 if(st==='sprout'){g.strokeStyle='#3f9a4a';g.lineWidth=2;g.beginPath();g.moveTo(X+s/2,Y+s*.7);g.lineTo(X+s/2,Y+s*.45);g.stroke();circ(g,X+s*.4,Y+s*.45,s*.09,'#5cb85c');circ(g,X+s*.6,Y+s*.42,s*.09,'#5cb85c');return}
 if(st==='grow'){const w=Math.sin(t/500+X)*s*.02;circ(g,X+s/2+w,Y+s*.5,s*.26,'#3f9a4a');circ(g,X+s*.42+w,Y+s*.42,s*.14,'#5cb85c');return}
 const k=CROPS[c],b=Math.sin(t/300+X)*.03*s;
 if(c==='cenoura'){circ(g,X+s/2,Y+s*.32+b,s*.18,'#3f9a4a');g.fillStyle=k.col;g.beginPath();g.moveTo(X+s*.32,Y+s*.45);g.lineTo(X+s*.68,Y+s*.45);g.lineTo(X+s*.5,Y+s*.85);g.fill();return}
 if(c==='milho'){circ(g,X+s/2,Y+s*.55,s*.28,'#3f9a4a');rr(g,X+s*.38,Y+s*.18+b,s*.24,s*.5,s*.12,k.col);return}
 if(c==='girassol'){circ(g,X+s/2,Y+s*.6,s*.22,'#3f9a4a');for(let i=0;i<10;i++)circ(g,X+s/2+Math.cos(i*.63)*s*.2,Y+s*.36+Math.sin(i*.63)*s*.2+b,s*.09,k.col);circ(g,X+s/2,Y+s*.36+b,s*.12,'#7a4a1d');return}
 if(c==='abobora'||c==='melancia'){circ(g,X+s*.3,Y+s*.4,s*.16,'#3f9a4a');ell(g,X+s/2,Y+s*.58,s*.36,s*.26,k.col);g.strokeStyle=c==='melancia'?'#1f5e2a':'#c85a08';g.lineWidth=1.5;g.beginPath();g.ellipse(X+s/2,Y+s*.58,s*.14,s*.26,0,0,7);g.stroke();return}
 circ(g,X+s/2,Y+s*.5,s*.3,'#3f9a4a');for(const[a,d]of[[.36,.5],[.6,.42],[.5,.66],[.66,.62]])circ(g,X+a*s,Y+d*s+b,s*.08,k.col)};
const drawHuman=(x,y,f,mv,t,shirt='#e8432e',hair='#e6c27a',hat=true)=>{const s=TS,g=cx,X=x*s+s/2,Y=y*s+s/2,bob=mv?Math.sin(t/90)*s*.05:0,leg=mv?Math.sin(t/90)*s*.12:0;
 ell(g,X,Y+s*.42,s*.28,s*.1,'rgba(0,0,0,.2)');rr(g,X-s*.15+leg*.5,Y+s*.12,s*.12,s*.3,3,'#2a2f57');rr(g,X+s*.03-leg*.5,Y+s*.12,s*.12,s*.3,3,'#2a2f57');
 rr(g,X-s*.22,Y-s*.18+bob,s*.44,s*.36,6,shirt);if(hat)rr(g,X-s*.22,Y+s*.02+bob,s*.44,s*.1,2,'#2f63c9');
 if(f==='l'||f==='r'){const d=f==='r'?1:-1;rr(g,X+d*s*.1-s*.05,Y-s*.08+bob,s*.1,s*.26,4,'#f1c7a3')}else{rr(g,X-s*.3,Y-s*.12+bob,s*.1,s*.24,4,'#f1c7a3');rr(g,X+s*.2,Y-s*.12+bob,s*.1,s*.24,4,'#f1c7a3')}
 circ(g,X,Y-s*.32+bob,s*.2,'#f1c7a3');
 if(hat){ell(g,X,Y-s*.42+bob,s*.32,s*.09,'#e6c27a');rr(g,X-s*.16,Y-s*.62+bob,s*.32,s*.2,6,'#e6c27a');rr(g,X-s*.16,Y-s*.48+bob,s*.32,s*.05,1,'#c8642f')}else{g.fillStyle=hair;g.beginPath();g.arc(X,Y-s*.36+bob,s*.21,Math.PI,0);g.fill()}
 if(f!=='u'){const ox=f==='r'?s*.07:f==='l'?-s*.07:0;circ(g,X-s*.07+ox,Y-s*.3+bob,s*.03,'#222');circ(g,X+s*.07+ox,Y-s*.3+bob,s*.03,'#222')}};
const bubble=(x,y,col,txt)=>{const s=TS,X=x*s+s/2,Y=y*s-s*.25+Math.sin(performance.now()/300+x)*2,g=cx;rr(g,X-s*.24,Y-s*.5,s*.48,s*.4,8,'#fff');g.fillStyle='#fff';g.beginPath();g.moveTo(X-4,Y-s*.12);g.lineTo(X,Y);g.lineTo(X+4,Y-s*.12);g.fill();if(txt){g.fillStyle=col;g.font=`900 ${s*.3}px Nunito,sans-serif`;g.textAlign='center';g.fillText(txt,X,Y-s*.2)}else{circ(g,X,Y-s*.3,s*.1,col);g.strokeStyle='#c9b28a';g.lineWidth=1;g.beginPath();g.arc(X,Y-s*.3,s*.1,0,7);g.stroke()}};
const drawBuilding=(x0,y0,w,h,wall,roof,label)=>{const s=TS,g=cx;rr(g,x0*s+2,y0*s+s*.35,w*s-4,h*s-s*.35,4,wall);g.fillStyle=roof;g.beginPath();g.moveTo(x0*s-4,y0*s+s*.55);g.lineTo(x0*s+w*s/2,y0*s-s*.55);g.lineTo(x0*s+w*s+4,y0*s+s*.55);g.fill();if(label){g.fillStyle='#fff';g.font=`900 ${s*.28}px Nunito,sans-serif`;g.textAlign='center';g.fillText(label,x0*s+w*s/2,y0*s+h*s-4)}};
const draw=t=>{const s=TS,g=cx,now=Date.now();g.save();g.clearRect(0,0,VW*s,VH*s);g.translate(-camX*s,-camY*s);
 const x0=Math.max(0,Math.floor(camX)),x1=Math.min(W,Math.ceil(camX+VW)+1),y0=Math.max(0,Math.floor(camY)),y1=Math.min(H,Math.ceil(camY+VH)+1);
 for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const k=kind(x,y);g.fillStyle=(x+y)%2?'#8fd16a':'#86c962';g.fillRect(x*s,y*s,s+1,s+1);if(isPath(x,y)&&(k==='grass'||k.startsWith('sign')))rr(g,x*s+1,y*s+1,s-2,s-2,5,'#d9b77a');if(k==='pond'){g.fillStyle='#4fa3e0';g.fillRect(x*s,y*s,s+1,s+1);g.strokeStyle='rgba(255,255,255,.35)';g.beginPath();g.moveTo(x*s+4,y*s+s*.5+Math.sin(t/400+x)*2);g.lineTo(x*s+s-4,y*s+s*.5+Math.sin(t/400+x)*2);g.stroke()}}
 for(let i=0;i<2;i++){const dx=8.4+((t/5000+i*.5)%1)*3.2,dy=15.5+i*.7;ell(g,dx*s,dy*s,s*.16,s*.1,'#fff');circ(g,dx*s+s*.12,dy*s-s*.08,s*.07,'#3f9a4a');g.fillStyle='#f6a21b';g.fillRect(dx*s+s*.17,dy*s-s*.08,s*.08,s*.04)}
 for(const d of decor){if(d.x<x0-1||d.x>x1||d.y<y0-1||d.y>y1)continue;if(d.t===0){circ(g,d.x*s,d.y*s,s*.07,d.c);circ(g,d.x*s,d.y*s,s*.03,'#ffd23f')}else{g.strokeStyle='#5fae4e';g.lineWidth=1.5;g.beginPath();g.moveTo(d.x*s,d.y*s);g.lineTo(d.x*s-3,d.y*s-6);g.moveTo(d.x*s,d.y*s);g.lineTo(d.x*s+3,d.y*s-6);g.stroke()}}
 for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const k=kind(x,y);if(k==='tree'){circ(g,x*s+s/2,y*s+s*.62,s*.12,'#6b4226');circ(g,x*s+s/2,y*s+s*.42,s*.42,(x*7+y)%3?'#3f8a46':'#367a3c');circ(g,x*s+s*.38,y*s+s*.32,s*.16,'#5cb85c')}
  if(k==='bush'){circ(g,x*s+s/2,y*s+s*.55,s*.36,'#4caf50');circ(g,x*s+s*.38,y*s+s*.45,s*.08,'#ff8fab');circ(g,x*s+s*.62,y*s+s*.55,s*.08,'#ff8fab')}}
 /* canteiros */
 for(let i=0;i<24;i++){const x=i<12?10+i%6:22+(i-12)%6,y=6+Math.floor((i%12)/6),X=x*s,Y=y*s;if(i>=12&&!F.exp.leste)continue;
  if(i>=F.plots.length){if(i>=12)continue;g.strokeStyle='rgba(90,52,24,.45)';g.setLineDash([4,3]);g.lineWidth=1.5;g.strokeRect(X+3,Y+3,s-6,s-6);g.setLineDash([]);if(i===F.plots.length){g.fillStyle='#5a3418';g.font=`800 ${s*.3}px Nunito,sans-serif`;g.textAlign='center';g.fillText('+'+20*(F.plots.length-5),X+s/2,Y+s*.6)}continue}
  const p=F.plots[i],st=stage(p);rr(g,X+2,Y+2,s-4,s-4,5,p.w?'#7a4f2a':'#a7713f');g.fillStyle='rgba(0,0,0,.12)';for(let k=0;k<3;k++)g.fillRect(X+5,Y+7+k*s*.25,s-10,1.5);
  if(st)drawCrop(p.c,st,X,Y,t);if(st==='ready'){g.strokeStyle='#ffd23f';g.lineWidth=2+Math.sin(t/250);g.strokeRect(X+2,Y+2,s-4,s-4)}
  if(st==='grow'||st==='sprout'){const k=Math.min(1,(now-p.wAt)/CROPS[p.c].grow);rr(g,X+4,Y+s-6,s-8,3,1,'rgba(0,0,0,.3)');rr(g,X+4,Y+s-6,(s-8)*k,3,1,'#ffd23f')}
  if(st==='seed')bubble(x,y+.4,'#2f63c9')}
 /* construções */
 drawBuilding(9,1,3,2,'#f4efd6','#8b2e1f');rr(g,10.2*s,2.1*s,s*.6,s*.8,3,'#7a4a2a');rr(g,9.35*s,1.8*s,s*.6,s*.5,2,'#bfe8ff');rr(g,11.05*s,1.8*s,s*.6,s*.5,2,'#bfe8ff');
 rr(g,15.1*s,1.6*s,s*2.8,s*1.2,4,'#c9a26b');for(let i=0;i<7;i++){g.fillStyle=i%2?'#fff':'#e8432e';g.fillRect(15*s+i*s*.43,s,s*.43,s*.6)}[[15.5,'#e5321f'],[16.1,'#f6c21b'],[16.7,'#ef7426'],[17.3,'#3f9a4a']].forEach(([x,c])=>circ(g,x*s,2*s,s*.17,c));g.fillStyle='#3d2a14';g.font=`900 ${s*.3}px Nunito,sans-serif`;g.textAlign='center';g.fillText('MERCADO',16.5*s,2.65*s);
 rr(g,18.1*s,3.05*s,s*.8,s*.6,3,'#8b5a2b');rr(g,18.18*s,3.12*s,s*.64,s*.44,2,'#f4efd6');g.fillStyle='#8b5a2b';g.fillRect(18.45*s,3.6*s,s*.1,s*.4);if(F.orders.some(canFill))bubble(18,3,'#3f9a4a','!');
 circ(g,17.5*s,7.55*s,s*.42,'#9a9590');circ(g,17.5*s,7.55*s,s*.28,'#2f63c9');g.strokeStyle='#6b4226';g.lineWidth=3;g.beginPath();g.moveTo(17.1*s,7.5*s);g.lineTo(17.1*s,7*s);g.lineTo(17.9*s,7*s);g.lineTo(17.9*s,7.5*s);g.stroke();
 drawBuilding(9,11,2,1,'#c8642f','#8b2e1f');rr(g,9.8*s,11.45*s,s*.4,s*.5,8,'#3d2a14');
 g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(8.1*s,12*s,4.8*s,2.9*s);
 drawBuilding(14,11,3,2,'#b8322a','#7a1f18','CELEIRO');g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.moveTo(15.1*s,12.2*s);g.lineTo(15.9*s,12.95*s);g.moveTo(15.9*s,12.2*s);g.lineTo(15.1*s,12.95*s);g.stroke();
 if(F.animals.some(a=>ANIM[a.k].home==='pasto'&&ready(a)))bubble(15,11,'#fff8e6');if(F.animals.some(a=>a.k==='galinha'&&ready(a)))bubble(9.5,11,'#fff8e6');
 if(F.exp.pasto){g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(13.1*s,15.1*s,6.8*s,5.8*s);rr(g,13.4*s,19.9*s,s*1.2,s*.5,3,'#8fc7ff')}
 NPCS.forEach((n,i)=>drawBuilding(n.hx-1,n.hy-2,3,2,['#ffe3ec','#e3ecff','#e3ffe8'][i],n.shirt,n.n.toUpperCase()));
 for(let i=0;i<TREES.length;i++){const[x,y,fr]=TREES[i],rdy=F.exp.pomar&&treeReady(i);circ(g,x*s+s/2,y*s+s*.85,s*.14,'rgba(0,0,0,.2)');g.fillStyle='#6b4226';g.fillRect(x*s+s*.43,y*s+s*.4,s*.14,s*.48);circ(g,x*s+s/2,y*s+s*.3,s*.5,'#3f8a46');circ(g,x*s+s*.35,y*s+s*.2,s*.2,'#5cb85c');if(rdy)for(const[a,b]of[[.3,.3],[.65,.25],[.5,.5],[.75,.45],[.25,.5]])circ(g,x*s+a*s,y*s+b*s+Math.sin(t/400+a*9)*1.5,s*.08,{maca:'#e5321f',laranja:'#f39a2b',pessego:'#ffb07a'}[fr])}
 /* terrenos à venda */
 for(const z of['leste','pasto','pomar'])if(!F.exp[z]){const b={leste:[21,5,8,6],pasto:[13,15,7,6],pomar:[21,13,8,8]}[z];g.fillStyle='rgba(40,60,30,.5)';g.fillRect(b[0]*s,b[1]*s,b[2]*s,b[3]*s);g.strokeStyle='#8b5a2b';g.lineWidth=3;g.setLineDash([8,5]);g.strokeRect(b[0]*s+2,b[1]*s+2,b[2]*s-4,b[3]*s-4);g.setLineDash([]);
  g.fillStyle='#fff';g.font=`900 ${s*.42}px Nunito,sans-serif`;g.textAlign='center';g.fillText(EXP[z].n,(b[0]+b[2]/2)*s,(b[1]+b[3]/2)*s);g.font=`800 ${s*.32}px Nunito,sans-serif`;g.fillText(lvl()<EXP[z].lv?'Libera no nível '+EXP[z].lv:'À venda: '+EXP[z].cost+' moedas',(b[0]+b[2]/2)*s,(b[1]+b[3]/2+.6)*s);
  const[sx,sy]=SIGNS[z];g.fillStyle='#6b4226';g.fillRect(sx*s+s*.45,sy*s+s*.5,s*.1,s*.4);rr(g,sx*s+s*.1,sy*s+s*.12,s*.8,s*.45,3,'#8b5a2b');g.fillStyle='#ffd23f';g.font=`900 ${s*.32}px Nunito,sans-serif`;g.fillText('$',sx*s+s/2,sy*s+s*.48)}
 /* animais, vizinhos, jogador (ordenados por y) */
 const ents=[...animals.map(a=>({y:a.y,d:()=>{drawAnimal(g,a,a.x*s,a.y*s,s,t);if(ready(a.ref))bubble(a.x-.5,a.y-.3,'#fff8e6')}})),...npcs.map(n=>({y:n.y,d:()=>{drawHuman(n.x-.5,n.y-.5,n.vx>.05?'r':n.vx<-.05?'l':'d',Math.abs(n.vx)+Math.abs(n.vy)>.05,t,n.shirt,n.hair,false);const o=F.orders.find(o=>o.npc===n.id);if(o)bubble(n.x-.5,n.y-1.05,canFill(o)?'#3f9a4a':'#e8432e',canFill(o)?'✓':'?')}})),{y:pl.y+.5,d:()=>drawHuman(pl.x,pl.y,pl.f,pl.mv,t)}];
 ents.sort((a,b)=>a.y-b.y).forEach(e=>e.d());
 if(path.length){const[tx,ty]=path[path.length-1];g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=2;g.beginPath();g.arc(tx*s+s/2,ty*s+s/2,s*.25+Math.sin(t/150)*2,0,7);g.stroke()}
 const[fx,fy]=front(),fk=fx>=0&&fy>=0&&fx<W&&fy<H?kind(fx,fy):'tree';if(!['tree','grass','locked','bush'].includes(fk)){g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=2;g.setLineDash([5,4]);g.strokeRect(fx*s+1,fy*s+1,s-2,s-2);g.setLineDash([])}
 parts=parts.filter(p=>p.t<1.2);for(const p of parts){g.globalAlpha=Math.max(0,1-p.t/1.2);if(p.dot){circ(g,(p.x+.5+p.vx*p.t)*s,(p.y+.5+p.vy*p.t+p.t*p.t*2)*s,3,p.col)}else{g.fillStyle=p.col;g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=3;g.font=`900 ${s*.38}px Nunito,sans-serif`;g.textAlign='center';const Y=(p.y-p.t*.8)*s+s*.3;g.strokeText(p.txt,p.x*s+s/2,Y);g.fillText(p.txt,p.x*s+s/2,Y)}}g.globalAlpha=1;
 g.restore();
 const d=new Date(),h=d.getHours()+d.getMinutes()/60,night=h<6||h>=19.5?.3:h<7?.3*(7-h):h>=18.5?.3*(h-18.5):0;if(night>0){g.fillStyle=`rgba(20,30,80,${night})`;g.fillRect(0,0,VW*s,VH*s)}
 const ms=3,mx=VW*s-W*ms-6,my=6;g.globalAlpha=.85;g.fillStyle='rgba(0,0,0,.4)';g.fillRect(mx-2,my-2,W*ms+4,H*ms+4);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=kind(x,y);g.fillStyle=k==='tree'||k==='ftree'?'#2c6a30':k==='locked'||k.startsWith('sign')?'#556b44':k==='plot'?'#a7713f':k==='pond'?'#4fa3e0':['house','market','barn','coop','nhouse'].includes(k)?'#c8642f':'#8fd16a';g.fillRect(mx+x*ms,my+y*ms,ms,ms)}
 g.strokeStyle='#fff';g.lineWidth=1;g.strokeRect(mx+camX*ms,my+camY*ms,VW*ms,VH*ms);circ(g,mx+(pl.x+.5)*ms,my+(pl.y+.5)*ms,2.5,'#e8432e');g.globalAlpha=1};
const loop=t=>{const dt=Math.min(.05,(t-last)/1000||0);last=t;step(dt);animals.forEach(a=>wander(a,dt,AREA[ANIM[a.k].home]));npcs.forEach(n=>wander(n,dt,[n.hx-.6,n.hy+.4,n.hx+1.6,n.hy+1.6],.5));parts.forEach(p=>p.t+=dt);
 camX+=(Math.max(0,Math.min(W-VW,pl.x+.5-VW/2))-camX)*Math.min(1,dt*8);camY+=(Math.max(0,Math.min(H-VH,pl.y+.5-VH/2))-camY)*Math.min(1,dt*8);draw(t);if(++anim%30===0)hud();raf=requestAnimationFrame(loop)};
const size=()=>{const w=cv.parentElement.clientWidth,hAv=Math.max(330,window.innerHeight-(document.body.classList.contains('ingfs')?200:310));TS=Math.max(26,Math.min(36,Math.floor(w/11)));VW=Math.min(W,Math.floor(w/TS));VH=Math.min(H,Math.floor(hAv/TS));const d=Math.min(2,window.devicePixelRatio||1);cv.style.width=TS*VW+'px';cv.style.height=TS*VH+'px';cv.width=TS*VW*d;cv.height=TS*VH*d;cx.setTransform(d,0,0,d,0,0)};
const bind=()=>{cv=$('fcv');cx=cv.getContext('2d');new ResizeObserver(()=>{if(raf)size()}).observe(cv.parentElement);addEventListener('resize',()=>{if(raf)size()});
 cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/TS+camX),y=Math.floor((e.clientY-r.top)/TS+camY);tapTo(x,y)});
 document.querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k;const on=e=>{e.preventDefault();keys={};keys[k]=1},off=()=>{keys[k]=0};b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointerleave',off);b.addEventListener('pointercancel',off)});
 $('fa').onclick=()=>{const[x,y]=front();act(x,y)};$('ford').onclick=()=>orders();$('fbarn').onclick=barnView;
 $('seeds').onclick=e=>{const b=e.target.closest('[data-s]');if(!b||b.disabled)return;F.sel=b.dataset.s;api.save();hud();say('Semente escolhida: '+CROPS[F.sel].n+'. Vá até um canteiro e plante.')};
 const KM={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r',w:'u',s:'d',a:'l',d:'r'};
 window.addEventListener('keydown',e=>{if(!raf||document.querySelector('.mask.on'))return;const m=KM[e.key];if(m){e.preventDefault();keys={};keys[m]=1}if(e.key===' '||e.key==='e'||e.key==='Enter'){e.preventDefault();const[x,y]=front();act(x,y)}});
 window.addEventListener('keyup',e=>{const m=KM[e.key];if(m)keys[m]=0})};
let bound=false;
window.FarmGame={CROPS,ITEMS,
 init(s){if(!s.farm)s.farm={plots:Array.from({length:6},()=>({c:null})),xp:0,barn:{},sel:'cenoura'};const f=s.farm;if(f.water==null){f.water=5;f.can=0}if(f.can==null)f.can=0;if(!CROPS[f.sel])f.sel='cenoura';
  if(!f.animals){f.animals=(f.hens||[]).map(h=>({k:'galinha',at:h.at||Date.now()}));delete f.hens}if(!f.exp)f.exp={leste:false,pasto:false,pomar:false};if(!f.trees)f.trees=[];if(!f.hearts)f.hearts={};if(!f.barn)f.barn={};
  if(f.plots.length>12&&!f.exp.leste)f.plots.length=12;if(!f.orders||!f.orders.length){F=f;f.orders=NPCS.map(n=>newOrder(n.id))}},
 level:s=>1+Math.floor((s.farm?.xp||0)/40),
 open(a){api=a;S=a.S;F=S.farm;if(!bound){bind();bound=true;mkDecor()}if(!pl)pl={x:13,y:5,f:'d',mv:false};animals=[];F.animals.forEach(spawn);mkNpcs();keys={};path=[];pend=null;size();camX=Math.max(0,Math.min(W-VW,pl.x-VW/2));camY=Math.max(0,Math.min(H-VH,pl.y-VH/2));hud();say('Toque no mapa para andar. Vizinhos à esquerda (fazem pedidos), terrenos à venda à direita e embaixo.');cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(loop)},
 close(){cancelAnimationFrame(raf);raf=0;keys={}}};
})();
