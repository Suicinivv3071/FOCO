/* Hábitos diários: meta, prazo, imagem; renovam todo dia; dia completo acende um neurônio. */
(()=>{
const $=id=>document.getElementById(id);
const D=864e5;
let api,S;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const today=()=>key(Date.now());
const HC=['#3cbfa0','#22a6c9','#ff7a5c','#b57cff','#ffd23f','#ff6fa8','#7cd67c','#f39a2b'];
const SUG=[['Treinar',90,0,''],['Beber água',0,2,'litros'],['Ler',30,10,'páginas'],['Meditar',21,10,'min'],['Dormir cedo',30,0,''],['Caminhar',0,30,'min']];
const num=v=>{const n=+String(v).replace(',','.');return isFinite(n)&&n>0?n:0};
const fmtN=n=>(Math.round(n*100)/100).toLocaleString('pt-BR');
const active=()=>(S.habits||[]).filter(h=>!h.archived);
const amt=(h,d)=>(h.log||{})[d||today()]||0;
const isDone=(h,d)=>h.goal?amt(h,d)>=h.goal-1e-9:amt(h,d)>0;
const daysDone=h=>Object.keys(h.log||{}).filter(d=>isDone(h,d)).length;
const stepOf=h=>h.step||(h.goal<=3?.25:h.goal<=20?1:Math.max(1,Math.round(h.goal/10)));
const goalTxt=h=>[h.goal?`Meta: ${fmtN(h.goal)} ${esc(h.unit||'')} por dia`:h.days?'':'Todo dia',h.days?`Prazo: ${h.days} dias`:''].filter(Boolean).join(' · ');
const perfStreak=()=>{let n=0,d=new Date();d.setHours(12);if(!S.hperf[key(d)])d=new Date(d-D);while(S.hperf[key(d)]){n++;d=new Date(d-D)}return n};
const avatar=(h,sz)=>h.img?`<img src="${h.img}" alt="" width="${sz}" height="${sz}" class="hav">`:`<span class="hav hini" style="--c:${h.col};width:${sz}px;height:${sz}px">${esc((h.n||'?').trim()[0]||'?').toUpperCase()}</span>`;
/* ---------- verificar dia completo ---------- */
const checkPerfect=()=>{const a=active(),d=today();if(!a.length)return;const all=a.every(h=>isDone(h,d));
 if(all&&!S.hperf[d]){S.hperf[d]=Date.now();api.save();window.Evo?.confetti?.(80);api.toast('Dia completo! Um neurônio novo acendeu no seu cérebro.');window.Evo?.check?.(api)}
 else if(!all&&S.hperf[d]){delete S.hperf[d];api.save()}};
/* ---------- tela ---------- */
const week=h=>{let c='';for(let i=6;i>=0;i--){const t=Date.now()-i*D,d=key(t);c+=`<i class="${isDone(h,d)?'on':''}${i===0?' td':''}" title="${new Date(t).toLocaleDateString('pt-BR')}">${'DSTQQSS'[new Date(t).getDay()]}</i>`}return c};
const render=()=>{const a=active(),d=today(),done=a.filter(h=>isDone(h,d)).length,k=a.length?done/a.length:0,perf=!!S.hperf[d],ps=perfStreak(),tot=Object.keys(S.hperf).length;
 const arch=(S.habits||[]).filter(h=>h.archived);
 $('hab').innerHTML=`<div class="hhero${perf?' perf':''}"><svg viewBox="0 0 100 100" width="84" height="84"><circle cx="50" cy="50" r="42" fill="none" stroke="var(--line)" stroke-width="9"/><circle cx="50" cy="50" r="42" fill="none" stroke="${perf?'#ffd23f':'var(--tom)'}" stroke-width="9" stroke-linecap="round" pathLength="100" stroke-dasharray="${(k*100).toFixed(1)} 100" transform="rotate(-90 50 50)"/><text x="50" y="58" text-anchor="middle" font-size="24" font-weight="900" fill="currentColor">${done}/${a.length}</text></svg>
  <div><b>${!a.length?'Crie seus hábitos':perf?'Dia completo!':'Hoje: '+done+' de '+a.length}</b><span>${!a.length?'Coisas que você quer fazer todo dia. Eles renovam à meia-noite.':perf?'Neurônio aceso no cérebro. Amanhã eles renovam.':'Complete todos para acender um neurônio no cérebro.'}</span><span>${ps?`<b>${ps}</b> ${ps===1?'dia completo':'dias completos'} seguidos · `:''}${tot} no total</span></div></div>
 <div class="hlist">${a.map(h=>{const v=amt(h),ok=isDone(h,d),dd=daysDone(h),pk=h.goal?Math.min(1,v/h.goal):ok?1:0;
  return `<div class="hcard${ok?' ok':''}" data-h="${h.id}" style="--c:${h.col}">
   <button class="hmain" data-a="ed" aria-label="Editar ${esc(h.n)}">${avatar(h,58)}<span class="htx"><b>${esc(h.n)}</b><small>${goalTxt(h)}</small>${h.days?`<small class="hdl"><i style="width:${Math.min(100,dd/h.days*100).toFixed(0)}%"></i></small><small>${dd>=h.days?'Prazo cumprido! '+dd+' dias':'Dia '+dd+' de '+h.days+' · faltam '+(h.days-dd)}</small>`:`<small>${dd} ${dd===1?'dia feito':'dias feitos'}</small>`}<span class="hwk">${week(h)}</span></span></button>
   <div class="hact">${h.goal?`<button class="hm" data-a="minus" aria-label="Diminuir">−</button><button class="hq" data-a="plus" aria-label="Somar ${fmtN(stepOf(h))}"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="none" stroke="var(--line)" stroke-width="4"/><circle cx="20" cy="20" r="17" fill="none" stroke="var(--c)" stroke-width="4" stroke-linecap="round" pathLength="100" stroke-dasharray="${(pk*100).toFixed(1)} 100" transform="rotate(-90 20 20)"/></svg><span>${ok?'✓':'+'+fmtN(stepOf(h))}</span></button><small>${fmtN(v)}/${fmtN(h.goal)} ${esc(h.unit||'')}</small>`:`<button class="hck" data-a="tog" aria-label="${ok?'Desmarcar':'Concluir'}">${ok?'✓':''}</button><small>${ok?'Feito':'Hoje'}</small>`}</div></div>`}).join('')||''}</div>
 <button class="pri wide hnew" id="hadd">+ Novo hábito</button>
 ${arch.length?`<h3 class="esec">Encerrados <span>${arch.length}</span></h3><div class="hlist">${arch.map(h=>`<div class="hcard arc" data-h="${h.id}" style="--c:${h.col}"><button class="hmain" data-a="ed">${avatar(h,40)}<span class="htx"><b>${esc(h.n)}</b><small>${daysDone(h)} dias feitos</small></span></button></div>`).join('')}</div>`:''}
 <p class="note">Cada hábito renova todo dia. Quando você completa todos os hábitos do dia, um neurônio acende no seu cérebro (aba Evolução). Tarefas não mexem no cérebro.</p>`;
 $('hadd').onclick=()=>edit(null);
 $('hab').querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const h=S.habits.find(x=>x.id===b.closest('[data-h]').dataset.h);if(!h)return;const a=b.dataset.a,d=today();h.log=h.log||{};
  if(a==='ed')return edit(h);
  if(a==='tog'){if(h.log[d])delete h.log[d];else h.log[d]=1}
  if(a==='plus'){const was=isDone(h);h.log[d]=Math.round((amt(h)+stepOf(h))*100)/100;if(!was&&isDone(h))api.toast(h.n+': meta de hoje batida!')}
  if(a==='minus'){const v=Math.max(0,Math.round((amt(h)-stepOf(h))*100)/100);if(v)h.log[d]=v;else delete h.log[d]}
  if(navigator.vibrate&&(a==='tog'||a==='plus'))navigator.vibrate(30);
  api.save();checkPerfect();render()})};
/* ---------- criar / editar ---------- */
const shrink=file=>new Promise((ok,no)=>{const r=new FileReader();r.onerror=no;r.onload=()=>{const im=new Image();im.onerror=no;im.onload=()=>{const z=192,c=document.createElement('canvas');c.width=c.height=z;const s=Math.min(im.width,im.height);c.getContext('2d').drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,z,z);ok(c.toDataURL('image/jpeg',.78))};im.src=r.result};r.readAsDataURL(file)});
const edit=h=>{const nw=!h,f=h?{...h}:{n:'',days:0,goal:0,unit:'',step:0,img:'',col:HC[(S.habits||[]).length%HC.length]};
 api.modal(`<h3>${nw?'Novo hábito':'Editar hábito'}</h3>
 ${nw?`<div class="hsug">${SUG.map((s,i)=>`<button class="chip" data-s="${i}">${s[0]}</button>`).join('')}</div>`:''}
 <div class="hform">
  <div class="himg"><label class="hpick" id="hpk">${f.img?`<img src="${f.img}" alt="">`:'<span>+ Imagem</span>'}<input type="file" accept="image/*" id="hfile" hidden></label><button class="chip" id="hrm" ${f.img?'':'hidden'}>Tirar imagem</button></div>
  <label>Nome<input id="hn" maxlength="40" placeholder="ex.: Treinar" value="${esc(f.n)}"></label>
  <label>Prazo em dias <small>(vazio = sem prazo)</small><input id="hd" type="number" min="0" max="3650" inputmode="numeric" placeholder="ex.: 90" value="${f.days||''}"></label>
  <div class="hdays">${[21,30,66,90,180].map(n=>`<button class="chip" data-d="${n}">${n} dias</button>`).join('')}</div>
  <div class="hrow"><label>Meta por dia <small>(opcional)</small><input id="hg" inputmode="decimal" placeholder="ex.: 2" value="${f.goal?fmtN(f.goal):''}"></label><label>Unidade<input id="hu" maxlength="14" placeholder="litros" value="${esc(f.unit||'')}"></label></div>
  <label id="hsw">Quanto soma cada toque<input id="hs" inputmode="decimal" placeholder="automático" value="${f.step?fmtN(f.step):''}"></label>
  <div class="hcols">${HC.map(c=>`<button data-c="${c}" style="background:${c}" class="${f.col===c?'on':''}" aria-label="Cor"></button>`).join('')}</div>
 </div>
 <div class="row">${nw?'<button id="hx">Cancelar</button>':`<button id="hdel">Apagar</button><button id="harc">${h.archived?'Reativar':'Encerrar'}</button>`}<button class="pri" id="hok">${nw?'Criar hábito':'Salvar'}</button></div>`);
 const sw=()=>{$('hsw').style.display=num($('hg').value)?'':'none'};sw();$('hg').oninput=sw;
 document.querySelectorAll('.hsug [data-s]').forEach(b=>b.onclick=()=>{const s=SUG[+b.dataset.s];$('hn').value=s[0];$('hd').value=s[1]||'';$('hg').value=s[2]||'';$('hu').value=s[3];sw()});
 document.querySelectorAll('.hdays [data-d]').forEach(b=>b.onclick=()=>{$('hd').value=b.dataset.d});
 document.querySelectorAll('.hcols [data-c]').forEach(b=>b.onclick=()=>{f.col=b.dataset.c;document.querySelectorAll('.hcols button').forEach(x=>x.classList.toggle('on',x===b))});
 $('hfile').onchange=async e=>{const fl=e.target.files[0];if(!fl)return;try{f.img=await shrink(fl);$('hpk').firstChild.replaceWith(Object.assign(document.createElement('img'),{src:f.img,alt:''}));$('hrm').hidden=false}catch(x){api.toast('Não consegui abrir essa imagem.')}};
 $('hrm').onclick=()=>{f.img='';$('hpk').firstChild.replaceWith(Object.assign(document.createElement('span'),{textContent:'+ Imagem'}));$('hrm').hidden=true};
 $('hok').onclick=()=>{const n=$('hn').value.trim();if(!n){$('hn').focus();return api.toast('Dê um nome ao hábito')}
  const o={n,days:Math.round(num($('hd').value)),goal:num($('hg').value),unit:$('hu').value.trim(),step:num($('hs').value),img:f.img,col:f.col};
  if(nw)S.habits.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),start:Date.now(),log:{},...o});else Object.assign(h,o);
  api.save();api.close();checkPerfect();render();if(nw)api.toast('Hábito criado! Ele renova todo dia.')};
 if($('hx'))$('hx').onclick=api.close;
 if($('harc'))$('harc').onclick=()=>{h.archived=h.archived?0:Date.now();api.save();api.close();checkPerfect();render();api.toast(h.archived?'Hábito encerrado. Ele não conta mais para o dia completo.':'Hábito reativado.')};
 if($('hdel'))$('hdel').onclick=()=>{const i=S.habits.indexOf(h);S.habits.splice(i,1);api.save();api.close();checkPerfect();render();api.toast('Hábito apagado',()=>{S.habits.splice(i,0,h);api.save();render()})}};
window.Habits={
 init(s){if(!s.habits)s.habits=[];if(!s.hperf)s.hperf={}},
 open(a){api=a;S=a.S;this.init(S);render()},
 isDone,key};
})();
