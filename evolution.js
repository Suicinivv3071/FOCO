/*! Foco — © 2026 Vini (github.com/Suicinivv3071). Todos os direitos reservados. Proibido copiar, alterar ou redistribuir sem autorização por escrito. Veja LICENSE. */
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
/* Neurônios: só avanços de habilidades e dias com todos os hábitos completos. Tarefas não contam. */
const neurons=st=>{st=st||S;const sk=st.skills||[],hb=st.habits||[],out=[];
 sk.forEach(s=>s.entries.forEach(e=>out.push({id:'a'+e.id,at:e.at,kind:'adv',sk:s,e})));
 Object.entries(st.hperf||{}).forEach(([d,at])=>{const ts=new Date(d+'T12:00').getTime();out.push({id:'p'+d,at:Math.min(at,ts+11*36e5),kind:'perf',day:d,habits:hb.filter(h=>window.Habits?window.Habits.isDone(h,d):false)})});
 return out.sort((a,b)=>a.at-b.at)};
const graph=()=>{const all=neurons();const t0=all.length?all[0].at:Date.now(),cut=t0+(Date.now()-t0)*replay/100+1;
 const nodes=[],edges=[],taken=[];const sk=(S.skills||[]),hb=(S.habits||[]);
 sk.forEach(s=>{const p=place('skill'+s.id,taken,28);taken.push(p);nodes.push({id:'s'+s.id,x:p.x,y:p.y,r:9,col:s.col,skill:s,label:s.n,at:s.start})});
 hb.forEach(h=>{const p=place('hab'+h.id,taken,28);taken.push(p);nodes.push({id:'h'+h.id,x:p.x,y:p.y,r:10,col:h.col,habit:h,label:h.n,at:h.start})});
 all.filter(q=>q.at<=cut).forEach(q=>{const p=place(q.id,taken);taken.push(p);
  nodes.push(q.kind==='adv'?{...q,x:p.x,y:p.y,r:3.5+Math.min(5,q.e.lv*.45),col:q.sk.col}:{...q,x:p.x,y:p.y,r:4.5+Math.min(4,q.habits.length*.8),col:'#ffd23f'})});
 const tn=nodes.filter(n=>n.kind);
 tn.forEach((n,i)=>{if(i>0)edges.push([tn[i-1],n,'chain']);
  if(n.kind==='adv'){const h=nodes.find(q=>q.id==='s'+n.sk.id);if(h)edges.push([h,n,'skill'])}
  else n.habits.slice(0,4).forEach(hh=>{const h=nodes.find(q=>q.id==='h'+hh.id);if(h)edges.push([h,n,'skill'])});
  let nn=null,nd=1e9;for(let j=0;j<i;j++){const d=Math.hypot(tn[j].x-n.x,tn[j].y-n.y);if(d<nd){nd=d;nn=tn[j]}}if(nn&&nn!==tn[i-1])edges.push([nn,n,'near'])});
 return{nodes,edges,done:all,t0,cut}};
const lvName=n=>{let r=LV[0][1],nx=null;for(let i=0;i<LV.length;i++){if(n>=LV[i][0])r=LV[i][1];else{nx=LV[i];break}}return{r,nx}};
/* ---------- ritmo, conquistas e efeitos ---------- */
const dayKey=t=>{const d=new Date(t);return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()};
const activeDays=()=>{const set=new Map();const add=(t,v)=>{const k=dayKey(t);set.set(k,(set.get(k)||0)+v)};S.tasks.forEach(t=>{if(t.done&&t.doneAt)add(t.doneAt,1)});S.sessions.forEach(x=>add(x.at,1));Object.keys(S.hperf||{}).forEach(d=>add(new Date(d+'T12:00').getTime(),1));return set};
const streaks=()=>{const set=activeDays();let cur=0,d=new Date();d.setHours(12);if(!set.has(dayKey(d)))d=new Date(d-D);while(set.has(dayKey(d))){cur++;d=new Date(d-D)}
 const ks=[...set.keys()].map(k=>new Date(Math.floor(k/1e4),Math.floor(k/100)%100-1,k%100,12).getTime()).sort((a,b)=>a-b);let best=0,run=0,prev=0;ks.forEach(t=>{run=prev&&Math.round((t-prev)/D)===1?run+1:1;best=Math.max(best,run);prev=t});return{cur,best:Math.max(best,cur),set}};
const ACH=[
 ['t1','Primeira faísca','Acenda 1 neurônio',s=>s.neu,1],['t10','Rede ativa','Acenda 10 neurônios',s=>s.neu,10],['t50','Mente brilhante','Acenda 50 neurônios',s=>s.neu,50],['t100','Cem neurônios','Acenda 100 neurônios',s=>s.neu,100],
 ['p1','Dia completo','Complete todos os hábitos de um dia',s=>s.perf,1],['p7','Semana de hábitos','7 dias completos',s=>s.perf,7],['p30','Hábito de ferro','30 dias completos',s=>s.perf,30],
 ['s1','Primeiro foco','Termine 1 sessão de foco',s=>s.sess,1],['s25','Maratonista','25 sessões de foco',s=>s.sess,25],['h10','10 horas de foco','Some 10 h focado',s=>s.min/60,10],
 ['d3','Em chamas','3 dias seguidos',s=>s.best,3],['d7','Semana perfeita','7 dias seguidos',s=>s.best,7],['d30','Imparável','30 dias seguidos',s=>s.best,30],
 ['k1','Semente plantada','Registre 1 habilidade',s=>s.skills,1],['a5','Evoluindo','5 avanços registrados',s=>s.adv,5],['l5','Meio caminho','Uma habilidade no nível 5',s=>s.maxlv,5],
 ['f10','Pescador','Descubra 10 peixes',s=>s.fish,10],['fz3','Fazendeiro','Fazenda nível 3',s=>s.farm,3],['q12','Mente afiada','12 estrelas no quiz',s=>s.quiz,12]];
const AIC={p:'M5 12l5 5L20 7',t:'M12 2l2.4 6.9H22l-6 4.6 2.3 7L12 16l-6.3 4.5 2.3-7-6-4.6h7.6z',s:'M12 6v6l4 2M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z',h:'M12 6v6l4 2M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z',d:'M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-3-1-6 1-9z',k:'M5 21c0-9 6-15 15-16-1 9-7 15-15 16z',a:'M3 17l6-6 4 4 8-8',l:'M3 17l6-6 4 4 8-8',f:'M2 12c4-6 12-6 16 0-4 6-12 6-16 0zM18 12l4-4v8z',q:'M9 9a3 3 0 1 1 4 2.8c-.6.3-1 .9-1 1.6V15M12 19h.01'};
const stats=st=>{st=st||S;const sk=st.skills||[];return{neu:neurons(st).length,perf:Object.keys(st.hperf||{}).length,done:st.tasks.filter(t=>t.done).length,sess:st.sessions.length,min:st.sessions.reduce((a,x)=>a+(x.min||0),0),best:0,skills:sk.length,adv:sk.reduce((a,x)=>a+x.entries.length,0),maxlv:sk.reduce((a,x)=>Math.max(a,lvOf(x)),0),fish:st.fish?Object.keys(st.fish.dex||{}).length:0,farm:1+Math.floor(((st.farm||{}).xp||0)/40),quiz:st.quiz?Object.values(st.quiz.st||{}).reduce((a,b)=>a+b,0):0}};
const checkAch=(silent)=>{if(!S.achv)S.achv={};const st=stats();st.best=streaks().best;const fresh=[];ACH.forEach(([id,n,,f,g])=>{if(!S.achv[id]&&f(st)>=g){S.achv[id]=Date.now();fresh.push(n)}});if(fresh.length){api.save();if(!silent){confetti(60);api.toast(fresh.length>2?fresh.length+' conquistas desbloqueadas! Veja em Evolução.':'Conquista desbloqueada: '+fresh.join(', ')+'!')}}return st};
const confetti=n=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;for(let i=0;i<n;i++){const e=document.createElement('i');e.className='cf';e.style.left=Math.random()*100+'vw';e.style.background=['#ffd23f','#ff6fa8','#7cf0ff','#b57cff','#7cd67c','#ff7a5c'][i%6];e.style.animationDelay=Math.random()*.5+'s';e.style.setProperty('--r',(Math.random()*900-450)+'deg');e.style.setProperty('--x',(Math.random()*120-60)+'px');document.body.appendChild(e);setTimeout(()=>e.remove(),2600)}};
const countUp=root=>root.querySelectorAll('[data-n]').forEach(el=>{const to=+el.dataset.n,t0=performance.now(),dur=900;if(!to||matchMedia('(prefers-reduced-motion: reduce)').matches){el.textContent=el.dataset.n;return}const f=t=>{const k=Math.min(1,(t-t0)/dur);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)});
const ring=(k,col,txt,sz=92)=>`<svg viewBox="0 0 100 100" width="${sz}" height="${sz}" class="ering"><circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,.15)" stroke-width="9"/><circle cx="50" cy="50" r="42" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" pathLength="100" stroke-dasharray="${(k*100).toFixed(1)} 100" transform="rotate(-90 50 50)" class="rgo"/><text x="50" y="58" text-anchor="middle" font-size="26" font-weight="900" fill="#fff">${txt}</text></svg>`;
const heat=set=>{const today=new Date();today.setHours(12,0,0,0);const start=new Date(today-(7*11+today.getDay())*D);let c='';for(let w=0;w<12;w++){c+='<div class="hw">';for(let d=0;d<7;d++){const t=new Date(start.getTime()+(w*7+d)*D);if(t>today){c+='<i class="fut"></i>';continue}const v=set.get(dayKey(t))||0;c+=`<i class="h${Math.min(4,v)}" title="${t.toLocaleDateString('pt-BR')}: ${v}"></i>`}c+='</div>'}return `<div class="heat">${c}</div><div class="hleg"><span>menos</span><i class="h0"></i><i class="h1"></i><i class="h2"></i><i class="h3"></i><i class="h4"></i><span>mais</span></div>`};
const FLAME='<svg viewBox="0 0 24 24" width="38" height="38" class="flame"><defs><linearGradient id="flg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff5a1f"/><stop offset="1" stop-color="#ffd23f"/></linearGradient></defs><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-3-1-6 1-9z" fill="url(#flg)"/><path d="M12 13c.5 2 3 2.5 3 5a3 3 0 0 1-6 0c0-1.5 1-2.5 1.5-3 0 1 .5 1.5 1 1.5 0-1.5 0-2.5.5-3.5z" fill="#fff6b0"/></svg>';
let stars=null;
const brain=()=>{const g=graph(),tn=g.nodes.filter(n=>n.kind),{r,nx}=lvName(g.done.length),rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const li=LV.findIndex(l=>l[1]===r),lo=LV[li][0],k=nx?(g.done.length-lo)/(nx[0]-lo):1;
 const seen=S.evoSeen2==null?g.done.length:S.evoSeen2,fresh=replay>=100?Math.max(0,g.done.length-seen):0,newest=new Set(tn.slice(-Math.max(1,fresh)).map(n=>n.id));
 if(!stars){let q=7;const rn=()=>(q=q*16807%2147483647)/2147483647;stars=Array.from({length:46},()=>({x:rn()*400,y:rn()*300,r:.4+rn()*1.1,d:(rn()*4).toFixed(2)}))}
 const qp=(a,b)=>`M${a.x.toFixed(1)} ${a.y.toFixed(1)}Q${((a.x+b.x)/2+(b.y-a.y)*.15).toFixed(1)} ${((a.y+b.y)/2-(b.x-a.x)*.15).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
 const ed=g.edges.map(([a,b,k],i)=>`<path d="${qp(a,b)}" class="e ${k}" pathLength="1" style="--d:${(Math.min(i,60)*.02).toFixed(2)}s"${k==='skill'?` stroke="${a.col}"`:''}/>`).join('');
 const pulses=rm?'':g.edges.filter((e,i)=>i%Math.max(1,Math.floor(g.edges.length/22))===0).slice(0,22).map(([a,b],i)=>`<circle r="2.4" fill="${i%3?'#fff':'#7cf0ff'}" filter="url(#gl)"><animateMotion dur="${(1.8+i%4*.6).toFixed(1)}s" repeatCount="indefinite" begin="${(i*.29).toFixed(2)}s" path="${qp(a,b)}"/></circle>`).join('');
 const hubImg=n=>n.habit&&n.habit.img?`<clipPath id="hc${esc(n.habit.id)}"><circle cx="${n.x}" cy="${n.y}" r="${n.r}"/></clipPath><image href="${n.habit.img}" x="${n.x-n.r}" y="${n.y-n.r}" width="${n.r*2}" height="${n.r*2}" clip-path="url(#hc${esc(n.habit.id)})"/><circle cx="${n.x}" cy="${n.y}" r="${n.r}" fill="none" stroke="#fff" stroke-width="2"/>`:'';
 const nd=g.nodes.map((n,i)=>(n.skill||n.habit)?`<g class="n sk" data-id="${esc(n.id)}" style="--d:${(i*.03).toFixed(2)}s"><circle cx="${n.x}" cy="${n.y}" r="18" fill="${n.col}" opacity=".22" class="halo"/><circle cx="${n.x}" cy="${n.y}" r="${n.r}" fill="${n.col}" stroke="#fff" stroke-width="2" filter="url(#gl)"/>${hubImg(n)}<text x="${n.x}" y="${n.y-15}" class="sl">${esc(n.label.length>14?n.label.slice(0,13)+'…':n.label)}</text></g>`
  :`<g class="n${newest.has(n.id)&&fresh?' new':''}" data-id="${esc(n.id)}" style="--d:${(Math.min(i,80)*.025).toFixed(2)}s;--t:${(hash(n.id)%40/10).toFixed(1)}s"><circle cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${(n.r+6).toFixed(1)}" fill="${n.col}" opacity=".22" class="halo"/>${newest.has(n.id)&&fresh?`<circle cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${n.r}" fill="none" stroke="#fff" class="ripple"/>`:''}<circle cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${n.r.toFixed(1)}" fill="${n.col}" filter="url(#gl)"${sel===n.id?' stroke="#fff" stroke-width="2"':''}/></g>`).join('');
 const empty=g.done.length<1?`<text x="200" y="150" class="emp">Registre um avanço numa habilidade</text><text x="200" y="168" class="emp">ou complete os hábitos do dia</text>`:'';
 const st=checkAch(),sr=streaks();st.best=sr.best;const got=ACH.filter(a=>S.achv[a[0]]).length;
 const week=[...Array(7)].map((_,i)=>{const t=Date.now()-(6-i)*D,on=sr.set.has(dayKey(t));return `<i class="${on?'on':''}${i===6?' today':''}">${'DSTQQSS'[new Date(t).getDay()]}</i>`}).join('');
 $('evo-brain').innerHTML=`<div class="ehero"><div class="estars"></div>${ring(k,'url(#rg)',li+1)}<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7cf0ff"/><stop offset="1" stop-color="#b57cff"/></linearGradient></defs></svg>
  <div class="eh-t"><small>Nível ${li+1} de ${LV.length} do seu cérebro</small><b class="lvn">${r}</b><div class="ebar"><i style="--w:${(k*100).toFixed(0)}%"></i></div><span>${nx?`Mais <b>${nx[0]-g.done.length}</b> ${nx[0]-g.done.length===1?'neurônio':'neurônios'} para virar "${nx[1]}"`:'Você chegou ao topo. Continue brilhando!'}</span></div></div>
 ${fresh?`<div class="enew">${fresh===1?'1 neurônio novo acendeu':fresh+' neurônios novos acenderam'} desde a última visita!</div>`:''}
 <div class="estreak">${FLAME}<div><b><span data-n="${sr.cur}">0</span> ${sr.cur===1?'dia':'dias'} seguidos</b><span>Recorde: ${sr.best} · conta dia com tarefa, foco ou hábitos completos</span></div><div class="wk">${week}</div></div>
 <div class="bfig"><svg viewBox="0 0 400 300" id="bsv" role="img" aria-label="Mapa do cérebro com ${tn.length} neurônios e ${g.edges.length} conexões"><defs><radialGradient id="bg2" cx=".5" cy=".45"><stop offset="0" stop-color="#3b2a8a"/><stop offset=".6" stop-color="#1a1f5c"/><stop offset="1" stop-color="#0b1030"/></radialGradient><filter id="gl" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="gl2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter></defs>
 ${stars.map(s=>`<circle cx="${s.x.toFixed(1)}" cy="${s.y.toFixed(1)}" r="${s.r.toFixed(2)}" fill="#fff" class="tw" style="--t:${s.d}s"/>`).join('')}
 <path d="${BRAIN}" fill="none" stroke="#b57cff" stroke-width="10" opacity=".35" filter="url(#gl2)" class="baura"/><path d="${BRAIN}" fill="url(#bg2)" stroke="#a9b8ff" stroke-width="2"/><path d="${GYRI}" fill="none" stroke="#6b5fd0" stroke-width="2" opacity=".45"/>${ed}${pulses}${nd}${empty}</svg></div>
 <div class="bstats"><div><b data-n="${tn.length}">0</b><span>neurônios</span></div><div><b data-n="${g.edges.length}">0</b><span>conexões</span></div><div><b data-n="${st.perf}">0</b><span>dias de hábitos completos</span></div><div><b data-n="${st.adv}">0</b><span>avanços</span></div></div>
 ${g.done.length>1?`<label class="rp"><span>Ver o cérebro crescer: <b id="rpd">${replay>=100?'hoje':dstr(g.cut)}</b></span><input type="range" id="rpl" min="0" max="100" value="${replay}"></label>`:''}
 <div id="bdet"></div>
 <h3 class="esec">Conquistas <span>${got} de ${ACH.length}</span></h3><div class="ach">${ACH.map(([id,n,d,f,gl])=>{const on=S.achv[id],v=Math.min(gl,f(st));return `<button class="ab${on?' on':''}" data-a="${id}" style="--c:${['#ffd23f','#7cf0ff','#ff6fa8','#7cd67c','#b57cff','#ff7a5c'][hash(id)%6]}"><span class="abi"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${AIC[id[0]]}"/></svg></span><b>${n}</b><small>${on?'Conquistada':d}</small>${on?'':`<i class="abp"><i style="width:${(v/gl*100).toFixed(0)}%"></i></i>`}</button>`}).join('')}</div>
 <h3 class="esec">Últimas 12 semanas</h3>${heat(sr.set)}
 <p class="note">Neurônios só acendem de dois jeitos: registrando um avanço numa habilidade (Meu desenvolvimento) ou completando todos os hábitos do dia (aba Hábitos, neurônio dourado). Tarefas do dia a dia não mexem no cérebro.</p>`;
 countUp($('evo-brain'));if(fresh){setTimeout(()=>confetti(40),300)}if(replay>=100&&S.evoSeen2!==g.done.length){S.evoSeen2=g.done.length;api.save()}
 if($('rpl'))$('rpl').oninput=e=>{replay=+e.target.value;brain()};
 $('evo-brain').querySelectorAll('.ab').forEach(b=>b.onclick=()=>{const a=ACH.find(x=>x[0]===b.dataset.a),on=S.achv[a[0]];api.toast(a[1]+': '+(on?'conquistada em '+dstr(on):a[2]))});
 $('bsv').onclick=e=>{const n=e.target.closest('.n');if(!n)return;sel=n.dataset.id;const q=g.nodes.find(x=>x.id===sel);if(!q)return;
  if(q.skill){view='dev';render();return openSkill(q.skill.id)}
  $('bdet').innerHTML=q.habit?`<div class="bcard" style="--c:${q.col}"><b>Hábito: ${esc(q.habit.n)}</b><span>Desde ${dstr(q.habit.start)}</span></div>`
   :q.kind==='adv'?`<div class="bcard" style="--c:${q.col}"><b>${esc(q.sk.n)} · nível ${q.e.lv}</b><span>${esc(q.e.t)}</span><span>${dstr(q.at)}</span></div>`
   :`<div class="bcard" style="--c:${q.col}"><b>Dia completo de hábitos</b><span>${dstr(q.at)}</span>${q.habits.length?`<span>${q.habits.map(h=>esc(h.n)).join(', ')}</span>`:''}</div>`;
  document.querySelectorAll('#bsv .n circle:last-child').forEach(c=>c.removeAttribute('stroke'));n.querySelector('circle:last-child').setAttribute('stroke','#fff');n.querySelector('circle:last-child').setAttribute('stroke-width','2')}};
/* ---------- desenvolvimento ---------- */
const lvOf=s=>s.entries.length?s.entries.slice().sort((a,b)=>a.at-b.at).at(-1).lv:1;
const tree=()=>{const sk=S.skills||[];if(!sk.length)return '';const n=sk.length,cx=200,cy=150;
 let g=``;
 sk.forEach((s,i)=>{const a=-Math.PI/2+i*2*Math.PI/n,L=64+Math.min(50,s.entries.length*12),ex=cx+Math.cos(a)*L,ey=cy+Math.sin(a)*L*.82;
  g+=`<path d="M${cx} ${cy}L${ex.toFixed(1)} ${ey.toFixed(1)}" stroke="${s.col}" stroke-width="${3+lvOf(s)*.5}" stroke-linecap="round" pathLength="1" class="grow" style="--d:${(i*.15).toFixed(2)}s"/>`;
  const es=s.entries.slice().sort((a,b)=>a.at-b.at);es.forEach((e,k)=>{const f=(k+1)/(es.length+1),x=cx+Math.cos(a)*L*f*.95+Math.cos(a)*24*(1-f),y=cy+Math.sin(a)*L*.82*f*.95+Math.sin(a)*20*(1-f),side=k%2?1:-1,ox=-Math.sin(a)*12*side,oy=Math.cos(a)*12*side;
   g+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${ox.toFixed(1)} ${oy.toFixed(1)}" stroke="${s.col}" stroke-width="2"/><circle cx="${(x+ox).toFixed(1)}" cy="${(y+oy).toFixed(1)}" r="${2.5+e.lv*.35}" fill="${s.col}" class="leaf" style="--d:${(.4+i*.15+k*.08).toFixed(2)}s"/>`});
  const tx=cx+Math.cos(a)*(L+16),ty=cy+Math.sin(a)*(L*.82+14);g+=`<circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="8" fill="${s.col}" stroke="#fff" stroke-width="2" class="tk" data-s="${s.id}"/><text x="${tx.toFixed(1)}" y="${(ty+4).toFixed(1)}" text-anchor="${Math.cos(a)>.3?'start':Math.cos(a)<-.3?'end':'middle'}" class="tl">${esc(s.n.length>14?s.n.slice(0,13)+'…':s.n)}</text>`});
 g+=`<circle cx="${cx}" cy="${cy}" r="34" fill="var(--tom)" opacity=".18" class="youp"/><circle cx="${cx}" cy="${cy}" r="24" fill="var(--tom)"/><text x="${cx}" y="${cy+4}" class="tc">Você</text>`;return `<div class="tfig"><svg viewBox="50 40 300 220" id="tsv" role="img" aria-label="Árvore das suas habilidades">${g}</svg></div>`};
const spark=s=>{const es=s.entries.slice().sort((a,b)=>a.at-b.at);if(!es.length)return '';const t0=Math.min(s.start,es[0].at),t1=Math.max(Date.now(),es.at(-1).at),X=t=>4+(t-t0)/Math.max(1,t1-t0)*112,Y=l=>30-l*2.6;
 const pts=[[X(s.start),Y(1)],...es.map(e=>[X(e.at),Y(e.lv)])];return `<svg viewBox="0 0 120 34" class="spk"><polyline points="${pts.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${s.col}" stroke-width="2.5" stroke-linejoin="round"/>${pts.map(p=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2.4" fill="${s.col}"/>`).join('')}</svg>`};
const dev=()=>{const sk=(S.skills||[]).slice().sort((a,b)=>a.start-b.start);const today=new Date();const iso=`${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
 const tl=sk.reduce((a,x)=>a+lvOf(x)-1,0),adv=sk.reduce((a,x)=>a+x.entries.length,0),first=sk.length?Math.min(...sk.map(x=>x.start)):0;
 $('evo-dev').innerHTML=`${sk.length?`<div class="dhero"><div><b>+<span data-n="${tl}">0</span></b><span>níveis conquistados</span></div><div><b data-n="${sk.length}">0</b><span>habilidades</span></div><div><b data-n="${adv}">0</b><span>avanços</span></div><div><b data-n="${days(first)}">0</b><span>dias evoluindo</span></div></div>`:''}<form class="skf" id="skf"><input id="skn" placeholder="Algo que você começou, ex.: violão" autocomplete="off" aria-label="Nova habilidade"><label class="skd">Início<input type="date" id="skd" value="${iso}" max="${iso}"></label><button class="btn">Adicionar</button></form>
 ${tree()}
 <div class="skl">${sk.length?sk.map(s=>{const tasks=S.tasks.filter(t=>t.skillId===s.id&&t.done).length;const lv=lvOf(s);return `<button class="skc" data-s="${s.id}" style="--c:${s.col}"><span class="skring">${ring(lv/10,s.col,lv,52)}</span><span class="skt"><b>${esc(s.n)}</b><span>Começou em ${dstr(s.start)} · há ${days(s.start)} dias</span><span>${s.entries.length} avanços · cada avanço acende um neurônio</span><i class="skbar"><i style="width:${lv*10}%"></i></i></span><span class="skr">${spark(s)}<small>${lv>=10?'Domínio total!':'faltam '+(10-lv)+' níveis'}</small></span></button>`}).join(''):'<p class="empty">Registre algo que você começou a fazer. Cada avanço vira um ramo ligado a ela, com data, para você ver de onde partiu e o quanto já evoluiu.</p>'}</div>`;
 countUp($('evo-dev'));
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
 <p class="meta">Cada avanço registrado aqui acende um neurônio ligado a esta habilidade no cérebro.</p>
 <div class="row"><button id="skx">Apagar habilidade</button><button id="mc" class="pri">Fechar</button></div>`);
 $('avr').oninput=e=>$('avl').textContent=e.target.value;
 $('avs').onclick=()=>{const t=$('avt').value.trim();if(!t)return $('avt').focus();const d=$('avd').value?new Date($('avd').value+'T12:00').getTime():Date.now();const nl=+$('avr').value;s.entries.push({id:Date.now().toString(36),t,lv:nl,at:Math.max(s.start,Math.min(d,Date.now()))});api.save();render();openSkill(id);if(nl>cur){confetti(70);api.toast(s.n+': subiu para o nível '+nl+'!')}else api.toast('Avanço registrado!');checkAch()};
 document.querySelectorAll('.tline [data-e]').forEach(b=>b.onclick=()=>{const i=s.entries.findIndex(e=>e.id===b.dataset.e),e=s.entries[i];s.entries.splice(i,1);api.save();render();openSkill(id);api.toast('Avanço apagado',()=>{s.entries.push(e);api.save();render()})});
 $('skx').onclick=()=>{const i=S.skills.indexOf(s);S.skills.splice(i,1);S.tasks.forEach(t=>{if(t.skillId===s.id)t._sk=t.skillId,t.skillId=''});api.save();api.close();render();api.refreshTasks();api.toast('Habilidade apagada',()=>{S.skills.splice(i,0,s);S.tasks.forEach(t=>{if(t._sk===s.id)t.skillId=s.id});api.save();render();api.refreshTasks()})};
 $('mc').onclick=api.close};
const render=()=>{$('evo-brain').hidden=view!=='brain';$('evo-dev').hidden=view!=='dev';$('sg-b').classList.toggle('on',view==='brain');$('sg-d').classList.toggle('on',view==='dev');if(view==='brain')brain();else dev()};
let bound=false;
window.Evo={SKC,ACH,
 stats:st=>{const o=stats(st);return o},streak:()=>streaks(),check:a=>{api=api||a;S=a.S;return checkAch(true)},
 neurons,confetti,
 level:st=>{const n=neurons(st).length;let r=LV[0][1],i=0;LV.forEach((l,j)=>{if(n>=l[0]){r=l[1];i=j}});return{n:i+1,name:r}},
 init(s){if(!s.skills)s.skills=[]},
 open(a){api=a;S=a.S;if(!bound){bound=true;$('sg-b').onclick=()=>{view='brain';render()};$('sg-d').onclick=()=>{view='dev';render()}}render()}};
})();
