/* Fazenda jogável: mapa em blocos, personagem controlável, plantio em tempo real. */
(()=>{
const M=6e4;
const CROPS={cenoura:{n:'Cenoura',cost:3,grow:M,sell:7,xp:2,lv:1,col:'#f07a1a'},milho:{n:'Milho',cost:6,grow:3*M,sell:15,xp:4,lv:1,col:'#f6c21b'},tomate:{n:'Tomate',cost:9,grow:6*M,sell:24,xp:6,lv:2,col:'#e5321f'},morango:{n:'Morango',cost:12,grow:10*M,sell:34,xp:8,lv:2,col:'#e5321f'},girassol:{n:'Girassol',cost:18,grow:15*M,sell:52,xp:11,lv:3,col:'#f6c21b'},abobora:{n:'Abóbora',cost:25,grow:25*M,sell:80,xp:15,lv:3,col:'#ef7426'},melancia:{n:'Melancia',cost:40,grow:40*M,sell:135,xp:24,lv:4,col:'#3f9a4a'}};
const ITEMS={...CROPS,ovo:{n:'Ovo',sell:10}};
const HEN_COST=50,HEN_EVERY=5*M,CANS=[5,10,20],CAN_COST=[0,40,120];
const W=12,H=14;
let api,S,F,cv,cx,TS=30,raf=0,last=0,pl,keys={},path=[],pend=null,hens=[],msgT=0,anim=0,parts=[];
const $=id=>document.getElementById(id);
const lvl=()=>1+Math.floor(F.xp/40);
const mmss=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
/* ---- mapa ---- */
const plotAt=(x,y)=>(y===5||y===6)&&x>=3&&x<=8?(y-5)*6+(x-3):-1;
const kind=(x,y)=>{if(x<=0||y<=0||x>=W-1||y>=H-1)return'tree';
 if(y>=1&&y<=2&&x>=1&&x<=3)return'house';if(y>=1&&y<=2&&x>=8&&x<=10)return'market';
 if(x===10&&y===8)return'well';if(y===9&&(x===1||x===2))return'coop';
 if(plotAt(x,y)>=0)return'plot';if((x===5&&y===11)||(x===9&&y===12)||(x===7&&y===12))return'bush';return'grass'};
const solid=(x,y)=>{const k=kind(x,y);return k!=='grass'};
const isPath=(x,y)=>y===3&&x>=1&&x<=10||x===9&&y>=3&&y<=12||y===7&&x>=2&&x<=9||x===2&&y>=3&&y<=8;
let decor=[];
const mkDecor=()=>{let s=17;const r=()=>(s=s*16807%2147483647)/2147483647;decor=[];for(let i=0;i<26;i++){const x=1+Math.floor(r()*10),y=4+Math.floor(r()*9);if(kind(x,y)==='grass'&&!isPath(x,y))decor.push({x:x+r()*.8+.1,y:y+r()*.8+.1,c:['#fff','#ffd23f','#ff8fab','#8fb0ff'][i%4],t:i%3})}};
/* ---- estado ---- */
const stage=p=>{if(!p.c)return null;if(!p.w)return'seed';const k=(Date.now()-p.wAt)/CROPS[p.c].grow;return k>=1?'ready':k<.4?'sprout':'grow'};
const eggs=()=>F.hens.reduce((a,h)=>a+Math.min(3,Math.floor((Date.now()-h.at)/HEN_EVERY)),0);
const say=t=>{$('ftip').textContent=t;msgT=Date.now()};
const hud=()=>{const L=lvl();$('flv').textContent='Nível '+L;$('fxp').style.width=(F.xp%40)/40*100+'%';$('fwat').textContent=F.water+'/'+CANS[F.can];api.coins();
 $('seeds').innerHTML=Object.entries(CROPS).map(([k,c])=>`<button class="seed${F.sel===k?' on':''}" data-s="${k}" ${c.lv>L?'disabled':''}><i class="sd" style="background:${c.col}"></i>${c.n}<small>${c.lv>L?'Nível '+c.lv:c.cost+' moedas · '+(c.grow<2*M?Math.round(c.grow/1000)+'s':Math.round(c.grow/M)+' min')}</small></button>`).join('')};
const lvUp=b=>{const a=lvl();if(a>b){const un=Object.values(CROPS).filter(c=>c.lv===a).map(c=>c.n);api.toast('Nível '+a+'!'+(un.length?' Novas sementes: '+un.join(', ')+'.':'')+(a===2?' Galinhas liberadas no mercado.':''))}};
const pop=(x,y,txt,col='#fff')=>parts.push({x,y,txt,col,t:0});
/* ---- interação ---- */
const act=(tx,ty)=>{const k=kind(tx,ty),now=Date.now();
 if(k==='plot'){const i=plotAt(tx,ty);
  if(i>=F.plots.length){if(i>F.plots.length)return say('Compre os canteiros em ordem, da esquerda para a direita.');const cost=20*(F.plots.length-5);if(S.coins<cost)return say('Esse canteiro custa '+cost+' moedas.');S.coins-=cost;F.plots.push({c:null});pop(tx,ty,'-'+cost,'#ffd23f');say('Canteiro novo! Agora é só plantar.');return done()}
  const p=F.plots[i],st=stage(p);
  if(!st){const c=CROPS[F.sel];if(S.coins<c.cost)return say('Faltam '+(c.cost-S.coins)+' moedas. Venda colheitas ou foque mais.');S.coins-=c.cost;p.c=F.sel;p.w=false;pop(tx,ty,'-'+c.cost,'#ffd23f');say(c.n+' plantada. Agora regue.')}
  else if(st==='seed'){if(F.water<=0)return say('Regador vazio. Encha no poço, à direita.');F.water--;p.w=true;p.wAt=now;pop(tx,ty,'água','#8fd0ff');say('Regado! Cresce em tempo real, mesmo com o jogo fechado.')}
  else if(st==='ready'){const b=lvl(),c=CROPS[p.c];F.barn[p.c]=(F.barn[p.c]||0)+1;F.xp+=c.xp;pop(tx,ty,'+1 '+c.n,'#fff');p.c=null;p.w=false;say('Colhido! Venda no mercado, lá em cima.');lvUp(b)}
  else say(CROPS[p.c].n+': falta '+mmss(CROPS[p.c].grow-(now-p.wAt))+'.');return done()}
 if(k==='well'){F.water=CANS[F.can];pop(tx,ty,'cheio!','#8fd0ff');say('Regador cheio.');return done()}
 if(k==='coop'){if(!F.hens.length)return say('Sem galinhas ainda. Compre no mercado (nível 2).');const n=eggs();if(!n)return say('Nenhum ovo ainda. Elas botam a cada 5 min.');F.barn.ovo=(F.barn.ovo||0)+n;F.hens.forEach(h=>h.at=now);pop(tx,ty,'+'+n+' ovo'+(n>1?'s':''));return done()}
 if(k==='market')return market();
 if(k==='house')return say('Sua casa. Quando o tempo acabar, a fazenda continua crescendo.');
 if(k==='bush'||k==='tree')return say('Só uma planta bonita.')};
const done=()=>{api.save();hud()};
const market=()=>{const items=Object.entries(F.barn).filter(([,n])=>n>0),tot=items.reduce((a,[k,n])=>a+n*ITEMS[k].sell,0),L=lvl();
 api.modal(`<h3>Mercado</h3>${items.length?items.map(([k,n])=>`<div class="mrow"><span>${ITEMS[k].n} × ${n}</span><b>${n*ITEMS[k].sell} moedas</b></div>`).join(''):'<p>Celeiro vazio. Colha algo para vender.</p>'}
 <button class="pri wide" id="mv" ${tot?'':'disabled'}>Vender tudo por ${tot} moedas</button>
 <h4>Loja</h4>
 <div class="mrow"><span>Regador maior (${CANS[F.can+1]||'máx.'} de água)</span>${F.can<2?`<button class="chip" id="mcan">${CAN_COST[F.can+1]} moedas</button>`:'<b>Máximo</b>'}</div>
 <div class="mrow"><span>Galinha (${F.hens.length}/4)</span>${L<2?'<b>Nível 2</b>':F.hens.length<4?`<button class="chip" id="mhen">${HEN_COST} moedas</button>`:'<b>Cheio</b>'}</div>
 <p class="meta">Você tem ${S.coins} moedas.</p><div class="row"><button id="mx">Fechar</button></div>`);
 $('mx').onclick=api.close;
 if($('mv'))$('mv').onclick=()=>{for(const k in F.barn)F.barn[k]=0;S.coins+=tot;done();api.toast('Vendeu tudo por '+tot+' moedas');market()};
 if($('mcan'))$('mcan').onclick=()=>{const c=CAN_COST[F.can+1];if(S.coins<c)return api.toast('Faltam '+(c-S.coins)+' moedas');S.coins-=c;F.can++;F.water=CANS[F.can];done();market()};
 if($('mhen'))$('mhen').onclick=()=>{if(S.coins<HEN_COST)return api.toast('Faltam '+(HEN_COST-S.coins)+' moedas');S.coins-=HEN_COST;F.hens.push({at:Date.now()});addHen();done();market()}};
/* ---- movimento ---- */
const DIRS={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]};
const bfs=(sx,sy,goals)=>{const key=(x,y)=>x+','+y,prev={},q=[[sx,sy]];prev[key(sx,sy)]=null;
 while(q.length){const[x,y]=q.shift();if(goals.some(g=>g[0]===x&&g[1]===y)){const out=[];let k=key(x,y);while(k){const[a,b]=k.split(',').map(Number);out.unshift([a,b]);k=prev[k]}return out.slice(1)}
  for(const[dx,dy]of Object.values(DIRS)){const nx=x+dx,ny=y+dy,k=key(nx,ny);if(nx<0||ny<0||nx>=W||ny>=H||k in prev||solid(nx,ny))continue;prev[k]=key(x,y);q.push([nx,ny])}}return null};
const tapTo=(tx,ty)=>{const px=Math.round(pl.x),py=Math.round(pl.y);
 if(solid(tx,ty)){const goals=Object.values(DIRS).map(([dx,dy])=>[tx+dx,ty+dy]).filter(([x,y])=>x>=0&&y>=0&&x<W&&y<H&&!solid(x,y));
  if(goals.some(g=>g[0]===px&&g[1]===py)){face(tx-px,ty-py);return act(tx,ty)}const r=bfs(px,py,goals);if(r){path=r;pend=[tx,ty]}else say('Não dá para chegar aí.')}
 else{const r=bfs(px,py,[[tx,ty]]);if(r){path=r;pend=null}}};
const face=(dx,dy)=>{pl.f=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u')};
const front=()=>{const[dx,dy]=DIRS[pl.f];return[Math.round(pl.x)+dx,Math.round(pl.y)+dy]};
const step=dt=>{const sp=3.6*dt;let mx=0,my=0;
 if(keys.u)my=-1;else if(keys.d)my=1;else if(keys.l)mx=-1;else if(keys.r)mx=1;
 if(mx||my){path=[];pend=null;face(mx,my);const nx=pl.x+mx*sp,ny=pl.y+my*sp,cx2=Math.round(nx+mx*.45),cy2=Math.round(ny+my*.45);
  if(!solid(cx2,cy2)){pl.x=nx;pl.y=ny;if(mx)pl.y+=(Math.round(pl.y)-pl.y)*.3;if(my)pl.x+=(Math.round(pl.x)-pl.x)*.3;pl.mv=true}else pl.mv=false;return}
 if(path.length){const[tx,ty]=path[0],dx=tx-pl.x,dy=ty-pl.y,d=Math.hypot(dx,dy);face(dx,dy);if(d<=sp){pl.x=tx;pl.y=ty;path.shift();if(!path.length&&pend){face(pend[0]-tx,pend[1]-ty);act(pend[0],pend[1]);pend=null}}else{pl.x+=dx/d*sp;pl.y+=dy/d*sp}pl.mv=true;return}
 pl.mv=false};
/* ---- galinhas ---- */
const addHen=()=>hens.push({x:1.5+Math.random()*2,y:10.5+Math.random()*1.5,vx:0,vy:0,t:0});
const henStep=dt=>{for(const h of hens){h.t-=dt;if(h.t<=0){h.t=1+Math.random()*2;const a=Math.random()*6.28,m=Math.random()<.4?0:.6;h.vx=Math.cos(a)*m;h.vy=Math.sin(a)*m}h.x=Math.max(1.2,Math.min(4.6,h.x+h.vx*dt));h.y=Math.max(10.2,Math.min(12.6,h.y+h.vy*dt))}};
/* ---- desenho ---- */
const rr=(x,y,w,h,r,f)=>{cx.fillStyle=f;cx.beginPath();cx.roundRect(x,y,w,h,r);cx.fill()};
const circ=(x,y,r,f)=>{cx.fillStyle=f;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()};
const drawCrop=(c,st,X,Y,t)=>{const s=TS;
 if(st==='seed'){for(const[a,b]of[[.35,.55],[.5,.6],[.65,.5]])circ(X+a*s,Y+b*s,s*.05,'#3b230f');return}
 if(st==='sprout'){cx.strokeStyle='#3f9a4a';cx.lineWidth=2;cx.beginPath();cx.moveTo(X+s/2,Y+s*.7);cx.lineTo(X+s/2,Y+s*.45);cx.stroke();circ(X+s*.4,Y+s*.45,s*.09,'#5cb85c');circ(X+s*.6,Y+s*.42,s*.09,'#5cb85c');return}
 if(st==='grow'){circ(X+s/2,Y+s*.5,s*.26,'#3f9a4a');circ(X+s*.42,Y+s*.42,s*.14,'#5cb85c');return}
 const k=CROPS[c],b=Math.sin(t/300)*.03*s;
 if(c==='cenoura'){circ(X+s/2,Y+s*.32+b,s*.18,'#3f9a4a');cx.fillStyle=k.col;cx.beginPath();cx.moveTo(X+s*.32,Y+s*.45);cx.lineTo(X+s*.68,Y+s*.45);cx.lineTo(X+s*.5,Y+s*.85);cx.fill();return}
 if(c==='milho'){circ(X+s/2,Y+s*.55,s*.28,'#3f9a4a');rr(X+s*.38,Y+s*.18+b,s*.24,s*.5,s*.12,k.col);return}
 if(c==='girassol'){circ(X+s/2,Y+s*.6,s*.22,'#3f9a4a');for(let i=0;i<10;i++)circ(X+s/2+Math.cos(i*.63)*s*.2,Y+s*.36+Math.sin(i*.63)*s*.2+b,s*.09,k.col);circ(X+s/2,Y+s*.36+b,s*.12,'#7a4a1d');return}
 if(c==='abobora'||c==='melancia'){circ(X+s*.3,Y+s*.4,s*.16,'#3f9a4a');cx.fillStyle=k.col;cx.beginPath();cx.ellipse(X+s/2,Y+s*.58,s*.36,s*.26,0,0,7);cx.fill();if(c==='melancia'){cx.strokeStyle='#1f5e2a';cx.lineWidth=2;for(let i=-1;i<=1;i++){cx.beginPath();cx.ellipse(X+s/2+i*s*.12,Y+s*.58,s*.05,s*.24,0,0,7);cx.stroke()}}else{cx.strokeStyle='#c85a08';cx.lineWidth=1.5;cx.beginPath();cx.ellipse(X+s/2,Y+s*.58,s*.14,s*.26,0,0,7);cx.stroke()}return}
 circ(X+s/2,Y+s*.5,s*.3,'#3f9a4a');for(const[a,d]of[[.36,.5],[.6,.42],[.5,.66],[.66,.62]])circ(X+a*s,Y+d*s+b,s*.08,k.col)};
const drawHuman=(x,y,f,mv,t)=>{const s=TS,X=x*s+s/2,Y=y*s+s/2,bob=mv?Math.sin(t/90)*s*.05:0,leg=mv?Math.sin(t/90)*s*.12:0;
 cx.fillStyle='rgba(0,0,0,.2)';cx.beginPath();cx.ellipse(X,Y+s*.42,s*.28,s*.1,0,0,7);cx.fill();
 rr(X-s*.15+leg*.5,Y+s*.12,s*.12,s*.3,3,'#2a2f57');rr(X+s*.03-leg*.5,Y+s*.12,s*.12,s*.3,3,'#2a2f57');
 rr(X-s*.22,Y-s*.18+bob,s*.44,s*.36,6,'#e8432e');rr(X-s*.22,Y+s*.02+bob,s*.44,s*.1,2,'#2f63c9');
 if(f==='l'||f==='r'){const d=f==='r'?1:-1;rr(X+d*s*.1-s*.05,Y-s*.08+bob,s*.1,s*.26,4,'#f1c7a3')}else{rr(X-s*.3,Y-s*.12+bob,s*.1,s*.24,4,'#f1c7a3');rr(X+s*.2,Y-s*.12+bob,s*.1,s*.24,4,'#f1c7a3')}
 circ(X,Y-s*.32+bob,s*.2,'#f1c7a3');
 cx.fillStyle='#e6c27a';cx.beginPath();cx.ellipse(X,Y-s*.42+bob,s*.32,s*.09,0,0,7);cx.fill();rr(X-s*.16,Y-s*.62+bob,s*.32,s*.2,6,'#e6c27a');rr(X-s*.16,Y-s*.48+bob,s*.32,s*.05,1,'#c8642f');
 if(f!=='u'){const ox=f==='r'?s*.07:f==='l'?-s*.07:0;circ(X-s*.07+ox,Y-s*.3+bob,s*.03,'#222');circ(X+s*.07+ox,Y-s*.3+bob,s*.03,'#222')}};
const draw=t=>{const s=TS,now=Date.now();cx.clearRect(0,0,W*s,H*s);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){cx.fillStyle=(x+y)%2?'#8fd16a':'#86c962';cx.fillRect(x*s,y*s,s+1,s+1);if(isPath(x,y))rr(x*s+1,y*s+1,s-2,s-2,5,'#d9b77a')}
 for(const d of decor){if(d.t===0){circ(d.x*s,d.y*s,s*.07,d.c);circ(d.x*s,d.y*s,s*.03,'#ffd23f')}else{cx.strokeStyle='#5fae4e';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(d.x*s,d.y*s);cx.lineTo(d.x*s-3,d.y*s-6);cx.moveTo(d.x*s,d.y*s);cx.lineTo(d.x*s+3,d.y*s-6);cx.stroke()}}
 /* árvores e arbustos */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=kind(x,y);if(k==='tree'){circ(x*s+s/2,y*s+s*.62,s*.12,'#6b4226');circ(x*s+s/2,y*s+s*.42,s*.42,(x*7+y)%3?'#3f8a46':'#367a3c');circ(x*s+s*.38,y*s+s*.32,s*.16,'#5cb85c')}if(k==='bush'){circ(x*s+s/2,y*s+s*.55,s*.36,'#4caf50');circ(x*s+s*.38,y*s+s*.45,s*.08,'#ff8fab');circ(x*s+s*.62,y*s+s*.55,s*.08,'#ff8fab')}}
 /* canteiros */
 for(let i=0;i<12;i++){const x=3+i%6,y=5+Math.floor(i/6),X=x*s,Y=y*s;
  if(i>=F.plots.length){cx.strokeStyle='rgba(90,52,24,.45)';cx.setLineDash([4,3]);cx.lineWidth=1.5;cx.strokeRect(X+3,Y+3,s-6,s-6);cx.setLineDash([]);if(i===F.plots.length){cx.fillStyle='#5a3418';cx.font=`800 ${s*.3}px Nunito,sans-serif`;cx.textAlign='center';cx.fillText('+'+20*(F.plots.length-5),X+s/2,Y+s*.6)}continue}
  const p=F.plots[i],st=stage(p);rr(X+2,Y+2,s-4,s-4,5,p.w?'#7a4f2a':'#a7713f');cx.fillStyle='rgba(0,0,0,.12)';for(let k=0;k<3;k++)cx.fillRect(X+5,Y+7+k*s*.25,s-10,1.5);
  if(st)drawCrop(p.c,st,X,Y,t);
  if(st==='ready'){cx.strokeStyle='#ffd23f';cx.lineWidth=2+Math.sin(t/250);cx.strokeRect(X+2,Y+2,s-4,s-4)}
  if(st==='grow'||st==='sprout'){const k=Math.min(1,(now-p.wAt)/CROPS[p.c].grow);rr(X+4,Y+s-6,(s-8),3,1,'rgba(0,0,0,.3)');rr(X+4,Y+s-6,(s-8)*k,3,1,'#ffd23f')}
  if(st==='seed'){circ(X+s*.8,Y+s*.2,s*.12,'#fff');cx.fillStyle='#2f63c9';cx.beginPath();cx.moveTo(X+s*.8,Y+s*.1);cx.quadraticCurveTo(X+s*.88,Y+s*.24,X+s*.8,Y+s*.27);cx.quadraticCurveTo(X+s*.72,Y+s*.24,X+s*.8,Y+s*.1);cx.fill()}}
 /* casa */
 rr(s*1.1,s*1.3,s*2.8,s*1.6,4,'#f4efd6');cx.fillStyle='#8b2e1f';cx.beginPath();cx.moveTo(s*.9,s*1.5);cx.lineTo(s*2.5,s*.35);cx.lineTo(s*4.1,s*1.5);cx.fill();rr(s*2.2,s*2.1,s*.6,s*.8,3,'#7a4a2a');rr(s*1.35,s*1.8,s*.6,s*.5,2,'#bfe8ff');rr(s*3.05,s*1.8,s*.6,s*.5,2,'#bfe8ff');rr(s*3.3,s*.5,s*.35,s*.6,2,'#7a3a2a');
 /* mercado */
 rr(s*8.1,s*1.6,s*2.8,s*1.2,4,'#c9a26b');for(let i=0;i<7;i++){cx.fillStyle=i%2?'#fff':'#e8432e';cx.fillRect(s*8+i*s*.43,s*1,s*.43,s*.6)}rr(s*8,s*.9,s*3,s*.18,3,'#8b2e1f');
 [[8.5,'#e5321f'],[9.1,'#f6c21b'],[9.7,'#ef7426'],[10.3,'#3f9a4a']].forEach(([x,c])=>circ(x*s,s*2,s*.17,c));cx.fillStyle='#3d2a14';cx.font=`900 ${s*.32}px Nunito,sans-serif`;cx.textAlign='center';cx.fillText('MERCADO',s*9.5,s*2.65);
 /* poço */
 circ(s*10.5,s*8.55,s*.42,'#9a9590');circ(s*10.5,s*8.55,s*.28,'#2f63c9');cx.strokeStyle='#6b4226';cx.lineWidth=3;cx.beginPath();cx.moveTo(s*10.1,s*8.5);cx.lineTo(s*10.1,s*8);cx.lineTo(s*10.9,s*8);cx.lineTo(s*10.9,s*8.5);cx.stroke();
 /* galinheiro */
 rr(s*1.1,s*9.1,s*1.8,s*.85,3,'#c8642f');cx.fillStyle='#8b2e1f';cx.beginPath();cx.moveTo(s*1,s*9.2);cx.lineTo(s*2,s*8.55);cx.lineTo(s*3,s*9.2);cx.fill();rr(s*1.8,s*9.45,s*.4,s*.5,8,'#3d2a14');
 const ne=eggs();for(let i=0;i<Math.min(ne,5);i++){cx.fillStyle='#fff8e6';cx.beginPath();cx.ellipse(s*(1.3+i*.3),s*9.95,s*.07,s*.09,0,0,7);cx.fill()}
 cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();cx.moveTo(s*1,s*10);cx.lineTo(s*1,s*13);cx.lineTo(s*5,s*13);cx.lineTo(s*5,s*10);cx.lineTo(s*3,s*10);cx.stroke();
 for(const h of hens){const X=h.x*s,Y=h.y*s,d=h.vx>=0?1:-1;cx.fillStyle='#fff';cx.beginPath();cx.ellipse(X,Y,s*.2,s*.16,0,0,7);cx.fill();circ(X+d*s*.16,Y-s*.14,s*.1,'#fff');circ(X+d*s*.16,Y-s*.25,s*.05,'#e5321f');cx.fillStyle='#f6a21b';cx.beginPath();cx.moveTo(X+d*s*.25,Y-s*.15);cx.lineTo(X+d*s*.34,Y-s*.12);cx.lineTo(X+d*s*.25,Y-s*.09);cx.fill()}
 /* marcador de destino */
 if(path.length){const[tx,ty]=path[path.length-1];cx.strokeStyle='rgba(255,255,255,.8)';cx.lineWidth=2;cx.beginPath();cx.arc(tx*s+s/2,ty*s+s/2,s*.25+Math.sin(t/150)*2,0,7);cx.stroke()}
 const[fx,fy]=front();if(fx>=0&&fy>=0&&fx<W&&fy<H&&kind(fx,fy)!=='tree'&&kind(fx,fy)!=='grass'){cx.strokeStyle='rgba(255,255,255,.9)';cx.lineWidth=2;cx.setLineDash([5,4]);cx.strokeRect(fx*s+1,fy*s+1,s-2,s-2);cx.setLineDash([])}
 drawHuman(pl.x,pl.y,pl.f,pl.mv,t);
 parts=parts.filter(p=>p.t<1.2);for(const p of parts){cx.globalAlpha=1-p.t/1.2;cx.fillStyle=p.col;cx.strokeStyle='rgba(0,0,0,.5)';cx.lineWidth=3;cx.font=`900 ${s*.38}px Nunito,sans-serif`;cx.textAlign='center';const Y=(p.y-p.t*.8)*s+s*.3;cx.strokeText(p.txt,p.x*s+s/2,Y);cx.fillText(p.txt,p.x*s+s/2,Y)}cx.globalAlpha=1};
const loop=t=>{const dt=Math.min(.05,(t-last)/1000||0);last=t;step(dt);henStep(dt);parts.forEach(p=>p.t+=dt);draw(t);if(++anim%30===0)hud();raf=requestAnimationFrame(loop)};
const size=()=>{const w=cv.parentElement.clientWidth;TS=Math.max(18,Math.floor(Math.min(w/W,(window.innerHeight-300)/H)));const d=Math.min(2,window.devicePixelRatio||1);cv.style.width=TS*W+'px';cv.style.height=TS*H+'px';cv.width=TS*W*d;cv.height=TS*H*d;cx.setTransform(d,0,0,d,0,0)};
let ro;
const bind=()=>{cv=$('fcv');cx=cv.getContext('2d');ro=new ResizeObserver(size);ro.observe(cv.parentElement);
 cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/TS),y=Math.floor((e.clientY-r.top)/TS);tapTo(x,y)});
 document.querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k;const on=e=>{e.preventDefault();keys={};keys[k]=1},off=()=>{keys[k]=0};b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointerleave',off);b.addEventListener('pointercancel',off)});
 $('fa').onclick=()=>{const[x,y]=front();act(x,y)};
 $('seeds').onclick=e=>{const b=e.target.closest('[data-s]');if(!b||b.disabled)return;F.sel=b.dataset.s;api.save();hud();say('Semente escolhida: '+CROPS[F.sel].n+'. Vá até um canteiro e plante.')};
 window.addEventListener('keydown',e=>{if(!raf)return;const m={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r',w:'u',s:'d',a:'l',d:'r'}[e.key];if(m){e.preventDefault();keys={};keys[m]=1}if(e.key===' '||e.key==='e'||e.key==='Enter'){e.preventDefault();const[x,y]=front();act(x,y)}});
 window.addEventListener('keyup',e=>{const m={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r',w:'u',s:'d',a:'l',d:'r'}[e.key];if(m)keys[m]=0})};
let bound=false;
window.FarmGame={CROPS,
 init(s){if(!s.farm)s.farm={plots:Array.from({length:6},()=>({c:null})),xp:0,barn:{},hens:[],sel:'cenoura'};const f=s.farm;if(f.water==null){f.water=5;f.can=0}if(!CROPS[f.sel])f.sel='cenoura'},
 open(a){api=a;S=a.S;F=S.farm;if(!bound){bind();bound=true;mkDecor()}pl=pl||{x:5,y:8,f:'d',mv:false};hens=[];F.hens.forEach(addHen);keys={};path=[];size();hud();say('Toque no mapa para andar, ou use as setas. O botão Usar age no que está à sua frente.');cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(loop)},
 close(){cancelAnimationFrame(raf);raf=0;keys={}}};
})();
