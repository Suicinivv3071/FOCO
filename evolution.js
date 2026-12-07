/* Etapa 3: mapa de evolução (cérebro) e Meu Desenvolvimento. */
(()=>{
const $=id=>document.getElementById(id);
const D=864e5;
let api,S,view='brain',replay=100,sel=null;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dstr=t=>new Date(t).toLocaleDateString('pt-BR',{day:'2-digit',month:'short',year:'numeric'});
const days=t=>Math.max(0,Math.floor((Date.now()-t)/D));
const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const SKC=['#ff7a5c','#ffd23f','#7cd67c','#7cf0ff','#b57cff','#ff6fa8','#f39a2b','#8fb0ff'];
const STOP=new Set('de da do das dos a o e em um uma para pra com no na nos nas por que os as meu minha 1 2 3'.split(' '));
const words=t=>String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').split(/[^a-z0-9]+/).filter(w=>w.length>2&&!STOP.has(w));
const LV=[[0,'Adormecido'],[3,'Despertando'],[10,'Conectando'],[25,'Afiado'],[50,'Brilhante'],[100,'Mente de mestre'],[200,'Gênio']];
/* ---------- cérebro ---------- */
const BRAIN='M200 34C168 18 118 20 92 44C62 46 38 70 40 100C20 118 18 152 36 172C30 204 52 234 84 240C100 268 140 282 170 270C184 282 200 282 200 272C200 282 216 282 230 270C260 282 300 268 316 240C348 234 370 204 364 172C382 152 380 118 360 100C362 70 338 46 308 44C282 20 232 18 200 34Z';
const GYRI='M200 40V268M96 70q30 10 30 40t40 30M64 130q40-6 60 20t50 10M80 200q30-20 60 0t40-10M120 250q20-26 60-20M304 70q-30 10-30 40t-40 30M336 130q-40-6-60 20t-50 10M320 200q-30-20-60 0t-40-10M280 250q-20-26-60-20';
let hit=null;
const inside=(x,y)=>{if(!hit){const c=document.createElement('canvas').getContext('2d');hit={c,p:new Path2D(BRAIN)}}return hit.c.isPointInPath(hit.p,x,y)};
const place=(id,taken,margin=13)=>{let s=hash(id)||1;const r=()=>(s=s*16807%2147483647)/2147483647;let best=null,bd=-1;
 for(let k=0;k<60;k++){const x=50+r()*300,y=34+r()*240;if(!inside(x,y)||!inside(x-8,y)||!inside(x+8,y)||!inside(x,y-8)||!inside(x,y+8))continue;let md=1e9;for(const q of taken)md=Math.min(md,Math.hypot(q.x-x,q.y-y));if(md>margin)return{x,y};if(md>bd){bd=md;best={x,y}}}
 return best||{x:200,y:150}};
const graph=()=>{const done=S.tasks.filter(t=>t.done&&t.doneAt).sort((a,b)=>a.doneAt-b.doneAt);const t0=done.length?done[0].doneAt:Date.now(),cut=t0+(Date.now()-t0)*replay/100+1;
 const nodes=[],edges=[],taken=[];const sk=(S.skills||[]);
 sk.forEach((s,i)=>{const p=place('skill'+s.id,taken,28);taken.push(p);nodes.push({id:'s'+s.id,x:p.x,y:p.y,r:9,col:s.col,skill:s,label:s.n,at:s.start})});
 done.filter(t=>t.doneAt<=cut).forEach(t=>{const p=place(t.id,taken);taken.push(p);const w=words(t.t);const sess=S.sessions.filter(s=>s.taskId===t.id).length||t.pomos||0;
  nodes.push({id:t.id,x:p.x,y:p.y,r:3.5+Math.min(5,sess*1.1),col:t.skillId?(sk.find(s=>s.id===t.skillId)||{}).col||'#fff':`hsl(${hash(w[0]||t.t)%360} 85% 72%)`,task:t,w,sess,at:t.doneAt})});
 const tn=nodes.filter(n=>n.task);
 tn.forEach((n,i)=>{if(i>0)edges.push([tn[i-1],n,'chain']);let k=0;for(let j=i-1;j>=0&&k<2;j--)if(tn[j].w.some(w=>n.w.includes(w))){edges.push([tn[j],n,'word']);k++}
  if(n.task.skillId){const h=nodes.find(q=>q.id==='s'+n.task.skillId);if(h)edges.push([h,n,'skill'])}
  let nn=null,nd=1e9;for(let j=0;j<i;j++){const d=Math.hypot(tn[j].x-n.x,tn[j].y-n.y);if(d<nd){nd=d;nn=tn[j]}}if(nn&&nn!==tn[i-1])edges.push([nn,n,'near'])});
 return{nodes,edges,done,t0,cut}};
const lvName=n=>{let r=LV[0][1],nx=null;for(let i=0;i<LV.length;i++){if(n>=LV[i][0])r=LV[i][1];else{nx=LV[i];break}}return{r,nx}};
const brain=()=>{const g=graph(),tn=g.nodes.filter(n=>n.task),{r,nx}=lvName(g.done.length),rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const ed=g.edges.map(([a,b,k])=>`<path d="M${a.x.toFixed(1)} ${a.y.toFixed(1)}Q${((a.x+b.x)/2+(b.y-a.y)*.15).toFixed(1)} ${((a.y+b.y)/2-(b.x-a.x)*.15).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}" class="e ${k}"${k==='skill'?` stroke="${a.col}"`:''}/>`).join('');
 const pulses=rm?'':g.edges.filter((e,i)=>i%Math.max(1,Math.floor(g.edges.length/14))===0).slice(0,14).map(([a,b],i)=>`<circle r="2.2" fill="#fff"><animateMotion dur="${(2+i%4*.7).toFixed(1)}s" repeatCount="indefinite" begin="${(i*.37).toFixed(2)}s" path="M${a.x.toFixed(1)} ${a.y.toFixed(1)}Q${((a.x+b.x)/2+(b.y-a.y)*.15).toFixed(1)} ${((a.y+b.y)/2-(b.x-a.x)*.15).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}"/></circle>`).join('');
 const nd=g.nodes.map(n=>n.skill?`<g class="n" data-id="${esc(n.id)}"><circle cx="${n.x}" cy="${n.y}" r="16" fill="${n.col}" opacity=".18"/><circle cx="${n.x}" cy="${n.y}" r="${n.r}" fill="${n.col}" stroke="#fff" stroke-width="2"/><text x="${n.x}" y="${n.y-14}" class="sl">${esc(n.label.length>14?n.label.slice(0,13)+'…':n.label)}</text></g>`
  :`<g class="n" data-id="${esc(n.id)}"><circle cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${(n.r+5).toFixed(1)}" fill="${n.col}" opacity=".2"/><circle cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${n.r.toFixed(1)}" fill="${n.col}"${sel===n.id?' stroke="#fff" stroke-width="2"':''}/></g>`).join('');
 const empty=g.done.length<1?`<text x="200" y="160" class="emp">Conclua tarefas para acender os primeiros neurônios</text>`:'';
 const sk=(S.skills||[]).length;
 $('evo-brain').innerHTML=`<div class="bhead"><div><b class="lvn">${r}</b><span>${nx?`faltam ${nx[0]-g.done.length} tarefas para "${nx[1]}"`:'nível máximo'}</span></div></div>
 <div class="bfig"><svg viewBox="0 0 400 300" id="bsv" role="img" aria-label="Mapa do cérebro com ${tn.length} neurônios e ${g.edges.length} conexões"><defs><radialGradient id="bg2"><stop offset="0" stop-color="#2a3a8a"/><stop offset="1" stop-color="#0b1430"/></radialGradient></defs>
 <path d="${BRAIN}" fill="url(#bg2)" stroke="#8fb0ff" stroke-width="2" opacity=".95"/><path d="${GYRI}" fill="none" stroke="#3b4f9e" stroke-width="2" opacity=".6"/>${ed}${pulses}${nd}${empty}</svg></div>
 <div class="bstats"><div><b>${tn.length}</b><span>neurônios (tarefas feitas)</span></div><div><b>${g.edges.length}</b><span>conexões</span></div><div><b>${S.sessions.length}</b><span>sessões de foco</span></div><div><b>${sk}</b><span>habilidades</span></div></div>
 ${g.done.length>1?`<label class="rp"><span>Ver o cérebro crescer: <b id="rpd">${replay>=100?'hoje':dstr(g.cut)}</b></span><input type="range" id="rpl" min="0" max="100" value="${replay}"></label>`:''}
 <p class="note">Cada tarefa concluída acende um neurônio. Tarefas com palavras em comum se ligam, cada sessão de foco deixa o neurônio maior, e tarefas ligadas a uma habilidade se conectam a ela.</p>
 <div id="bdet"></div>`;
 if($('rpl'))$('rpl').oninput=e=>{replay=+e.target.value;brain()};
 $('bsv').onclick=e=>{const n=e.target.closest('.n');if(!n)return;sel=n.dataset.id;const q=g.nodes.find(x=>x.id===sel);if(!q)return;
  if(q.skill){view='dev';render();return openSkill(q.skill.id)}
  const links=g.edges.filter(([a,b])=>a===q||b===q).map(([a,b])=>a===q?b:a).filter(x=>x.task).slice(0,5);
  $('bdet').innerHTML=`<div class="bcard" style="--c:${q.col}"><b>${esc(q.task.t)}</b><span>Feita em ${dstr(q.task.doneAt)} · ${q.sess} sessões de foco</span>${links.length?`<span>Ligada a: ${links.map(l=>esc(l.task.t)).join(', ')}</span>`:''}</div>`;
  document.querySelectorAll('#bsv .n circle:last-child').forEach(c=>c.removeAttribute('stroke'));n.querySelector('circle:last-child').setAttribute('stroke','#fff');n.querySelector('circle:last-child').setAttribute('stroke-width','2')}};
/* ---------- desenvolvimento ---------- */
const lvOf=s=>s.entries.length?s.entries.slice().sort((a,b)=>a.at-b.at).at(-1).lv:1;
const tree=()=>{const sk=S.skills||[];if(!sk.length)return '';const n=sk.length,cx=200,cy=150;
 let g=``;
 sk.forEach((s,i)=>{const a=-Math.PI/2+i*2*Math.PI/n,L=64+Math.min(50,s.entries.length*12),ex=cx+Math.cos(a)*L,ey=cy+Math.sin(a)*L*.82;
  g+=`<path d="M${cx} ${cy}L${ex.toFixed(1)} ${ey.toFixed(1)}" stroke="${s.col}" stroke-width="${3+lvOf(s)*.5}" stroke-linecap="round"/>`;
  const es=s.entries.slice().sort((a,b)=>a.at-b.at);es.forEach((e,k)=>{const f=(k+1)/(es.length+1),x=cx+Math.cos(a)*L*f*.95+Math.cos(a)*24*(1-f),y=cy+Math.sin(a)*L*.82*f*.95+Math.sin(a)*20*(1-f),side=k%2?1:-1,ox=-Math.sin(a)*12*side,oy=Math.cos(a)*12*side;
   g+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${ox.toFixed(1)} ${oy.toFixed(1)}" stroke="${s.col}" stroke-width="2"/><circle cx="${(x+ox).toFixed(1)}" cy="${(y+oy).toFixed(1)}" r="${2.5+e.lv*.35}" fill="${s.col}"/>`});
  const tx=cx+Math.cos(a)*(L+16),ty=cy+Math.sin(a)*(L*.82+14);g+=`<circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="8" fill="${s.col}" stroke="#fff" stroke-width="2" class="tk" data-s="${s.id}"/><text x="${tx.toFixed(1)}" y="${(ty+4).toFixed(1)}" text-anchor="${Math.cos(a)>.3?'start':Math.cos(a)<-.3?'end':'middle'}" class="tl">${esc(s.n.length>14?s.n.slice(0,13)+'…':s.n)}</text>`});
 g+=`<circle cx="${cx}" cy="${cy}" r="24" fill="var(--tom)"/><text x="${cx}" y="${cy+4}" class="tc">Você</text>`;return `<div class="tfig"><svg viewBox="50 40 300 220" id="tsv" role="img" aria-label="Árvore das suas habilidades">${g}</svg></div>`};
const spark=s=>{const es=s.entries.slice().sort((a,b)=>a.at-b.at);if(!es.length)return '';const t0=Math.min(s.start,es[0].at),t1=Math.max(Date.now(),es.at(-1).at),X=t=>4+(t-t0)/Math.max(1,t1-t0)*112,Y=l=>30-l*2.6;
 const pts=[[X(s.start),Y(1)],...es.map(e=>[X(e.at),Y(e.lv)])];return `<svg viewBox="0 0 120 34" class="spk"><polyline points="${pts.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${s.col}" stroke-width="2.5" stroke-linejoin="round"/>${pts.map(p=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2.4" fill="${s.col}"/>`).join('')}</svg>`};
const dev=()=>{const sk=(S.skills||[]).slice().sort((a,b)=>a.start-b.start);const today=new Date();const iso=`${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
 $('evo-dev').innerHTML=`<form class="skf" id="skf"><input id="skn" placeholder="Algo que você começou, ex.: violão" autocomplete="off" aria-label="Nova habilidade"><label class="skd">Início<input type="date" id="skd" value="${iso}" max="${iso}"></label><button class="btn">Adicionar</button></form>
 ${tree()}
 <div class="skl">${sk.length?sk.map(s=>{const tasks=S.tasks.filter(t=>t.skillId===s.id&&t.done).length;return `<button class="skc" data-s="${s.id}" style="--c:${s.col}"><span class="skt"><b>${esc(s.n)}</b><span>Começou em ${dstr(s.start)} · há ${days(s.start)} dias</span><span>${s.entries.length} avanços · ${tasks} tarefas ligadas</span></span><span class="skr"><b>Nível ${lvOf(s)}</b>${spark(s)}</span></button>`}).join(''):'<p class="empty">Registre algo que você começou a fazer. Cada avanço vira um ramo ligado a ela, com data, para você ver de onde partiu e o quanto já evoluiu.</p>'}</div>`;
 $('skf').onsubmit=e=>{e.preventDefault();const n=$('skn').value.trim();if(!n)return;const d=$('skd').value?new Date($('skd').value+'T12:00').getTime():Date.now();const id=Date.now().toString(36);S.skills.push({id,n,col:SKC[S.skills.length%SKC.length],start:Math.min(d,Date.now()),entries:[]});api.save();dev();api.refreshTasks();openSkill(id)};
 $('evo-dev').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>openSkill(b.dataset.s))};
const chart=s=>{const es=s.entries.slice().sort((a,b)=>a.at-b.at),t0=Math.min(s.start,...es.map(e=>e.at)),t1=Math.max(Date.now(),...es.map(e=>e.at)),W=340,H=170,X=t=>30+(t-t0)/Math.max(1,t1-t0)*(W-50),Y=l=>H-24-(l-1)/9*(H-50);
 const pts=[{x:X(s.start),y:Y(1),t:'Começo',at:s.start,lv:1},...es.map(e=>({x:X(e.at),y:Y(e.lv),t:e.t,at:e.at,lv:e.lv}))];
 let g=[1,5,10].map(l=>`<path d="M30 ${Y(l)}H${W-10}" stroke="var(--line)"/><text x="24" y="${Y(l)+4}" class="ax" text-anchor="end">${l}</text>`).join('');
 g+=`<path d="${pts.map((p,i)=>(i?'L':'M')+p.x.toFixed(1)+' '+p.y.toFixed(1)).join('')}L${pts.at(-1).x.toFixed(1)} ${H-24}L${pts[0].x.toFixed(1)} ${H-24}Z" fill="${s.col}" opacity=".18"/>`;
 g+=`<path d="${pts.map((p,i)=>(i?'L':'M')+p.x.toFixed(1)+' '+p.y.toFixed(1)).join('')}" fill="none" stroke="${s.col}" stroke-width="3" stroke-linejoin="round"/>`;
 g+=pts.map((p,i)=>`<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${i?4+p.lv*.3:6}" fill="${i?s.col:'var(--bg)'}" stroke="${s.col}" stroke-width="2.5"/>`).join('');
 g+=`<text x="${pts[0].x}" y="${H-8}" class="ax">${dstr(s.start)}</text><text x="${W-10}" y="${H-8}" class="ax" text-anchor="end">hoje</text>`;
 return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="Evolução de ${esc(s.n)}">${g}</svg>`};
const openSkill=id=>{const s=S.skills.find(x=>x.id===id);if(!s)return;const es=s.entries.slice().sort((a,b)=>b.at-a.at),tasks=S.tasks.filter(t=>t.skillId===s.id&&t.done);const today=new Date(),iso=`${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`,cur=lvOf(s);
 api.modal(`<h3 style="color:${s.col}">${esc(s.n)}</h3><p class="meta">Começou em ${dstr(s.start)}, há ${days(s.start)} dias. Nível 1 → ${cur}.</p>${chart(s)}
 <h4>Registrar avanço</h4><div class="adv"><input id="avt" placeholder="O que melhorou? ex.: toquei a primeira música inteira" aria-label="Avanço"><label class="lvr"><span>Nível agora: <b id="avl">${Math.min(10,cur+1)}</b> de 10</span><input type="range" id="avr" min="1" max="10" value="${Math.min(10,cur+1)}"></label><label class="skd">Data<input type="date" id="avd" value="${iso}" max="${iso}"></label><button class="pri wide" id="avs">Salvar avanço</button></div>
 <h4>Linha do tempo</h4><div class="tline">${es.map(e=>`<div class="te" style="--c:${s.col}"><i></i><div><b>${esc(e.t)}</b><span>${dstr(e.at)} · nível ${e.lv}</span></div><button class="del" data-e="${e.id}" aria-label="Apagar avanço">✕</button></div>`).join('')}<div class="te" style="--c:${s.col}"><i></i><div><b>Começou</b><span>${dstr(s.start)}</span></div></div></div>
 ${tasks.length?`<h4>Tarefas ligadas (${tasks.length})</h4><p class="meta">${tasks.slice(-8).map(t=>esc(t.t)).join(' · ')}</p>`:'<p class="meta">Dica: ao criar uma tarefa, escolha esta habilidade para ela se ligar aqui e no cérebro.</p>'}
 <div class="row"><button id="skx">Apagar habilidade</button><button id="mc" class="pri">Fechar</button></div>`);
 $('avr').oninput=e=>$('avl').textContent=e.target.value;
 $('avs').onclick=()=>{const t=$('avt').value.trim();if(!t)return $('avt').focus();const d=$('avd').value?new Date($('avd').value+'T12:00').getTime():Date.now();s.entries.push({id:Date.now().toString(36),t,lv:+$('avr').value,at:Math.max(s.start,Math.min(d,Date.now()))});api.save();render();openSkill(id);api.toast('Avanço registrado!')};
 document.querySelectorAll('.tline [data-e]').forEach(b=>b.onclick=()=>{const i=s.entries.findIndex(e=>e.id===b.dataset.e),e=s.entries[i];s.entries.splice(i,1);api.save();render();openSkill(id);api.toast('Avanço apagado',()=>{s.entries.push(e);api.save();render()})});
 $('skx').onclick=()=>{const i=S.skills.indexOf(s);S.skills.splice(i,1);S.tasks.forEach(t=>{if(t.skillId===s.id)t._sk=t.skillId,t.skillId=''});api.save();api.close();render();api.refreshTasks();api.toast('Habilidade apagada',()=>{S.skills.splice(i,0,s);S.tasks.forEach(t=>{if(t._sk===s.id)t.skillId=s.id});api.save();render();api.refreshTasks()})};
 $('mc').onclick=api.close};
const render=()=>{$('evo-brain').hidden=view!=='brain';$('evo-dev').hidden=view!=='dev';$('sg-b').classList.toggle('on',view==='brain');$('sg-d').classList.toggle('on',view==='dev');if(view==='brain')brain();else dev()};
let bound=false;
window.Evo={SKC,
 init(s){if(!s.skills)s.skills=[]},
 open(a){api=a;S=a.S;if(!bound){bound=true;$('sg-b').onclick=()=>{view='brain';render()};$('sg-d').onclick=()=>{view='dev';render()}}render()}};
})();
