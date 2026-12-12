/*! Racha — © 2026 Vini. Perfil: foto (ícones do jogo ou imagem da galeria). Molduras e conquistas entram aqui. */
(()=>{
const ICONS=[['🏎️','#e8432e'],['🔥','#ff7a00'],['⚡','#ca8a04'],['🏁','#334155'],['🚦','#16a34a'],['🛞','#475569'],['🦅','#2563eb'],['🐺','#6b7280'],['🐉','#7c3aed'],['👑','#b8860b'],['💀','#111827'],['🎯','#dc2626'],['🦈','#0ea5e9'],['🐍','#15803d'],['🌪️','#64748b'],['😎','#db2777']];
let S=null,save=()=>{};
const P=window.RachaPerfil={ICONS,
 init(s,sv){S=s;save=sv},
 get(){const u=S&&S.user;return(u&&u.ava)||{t:'icon',i:0}},
 html(size){const a=P.get(),f=size||40;
  const inner=a.t==='img'&&a.d?`<img src="${a.d}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%">`:`<span style="font-size:${Math.round(f*.52)}px;line-height:1">${(ICONS[a.i]||ICONS[0])[0]}</span>`;
  const bg=a.t==='img'?'#222':(ICONS[a.i]||ICONS[0])[1];
  return `<span class="avw" style="width:${f}px;height:${f}px;display:inline-grid;place-items:center;border-radius:50%;overflow:hidden;background:${bg};flex:none">${inner}</span>`},
 set(a){if(!S)return;S.user=Object.assign(S.user||{},{ava:a});save();document.querySelectorAll('[data-ava]').forEach(e=>e.innerHTML=P.html(+e.dataset.ava||40))},
 /* reduz a foto escolhida para 128x128 (recorte central) e guarda no aparelho */
 fromFile(file){return new Promise((ok,no)=>{if(!file||!/^image\//.test(file.type))return no(new Error('arquivo'));const url=URL.createObjectURL(file),im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),m=Math.min(im.width,im.height);x.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,128,128);URL.revokeObjectURL(url);ok(c.toDataURL('image/jpeg',.82))};im.onerror=()=>{URL.revokeObjectURL(url);no(new Error('imagem'))};im.src=url})},
 picker(box,after){const draw=()=>{const a=P.get();box.innerHTML=`<div style="display:flex;align-items:center;gap:12px;margin:6px 0"><span data-ava="64">${P.html(64)}</span><div style="flex:1"><button class="sec" id="pfoto">Escolher da galeria</button><input type="file" id="pfile" accept="image/*" style="display:none"></div></div><div style="display:grid;grid-template-columns:repeat(8,1fr);gap:6px">${ICONS.map((q,i)=>`<button data-i="${i}" style="aspect-ratio:1;border-radius:50%;border:2px solid ${a.t==='icon'&&a.i===i?'#ff5a36':'transparent'};background:${q[1]};font-size:20px;padding:0">${q[0]}</button>`).join('')}</div>`;
  box.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{P.set({t:'icon',i:+b.dataset.i});draw();after&&after()});
  const f=box.querySelector('#pfile');box.querySelector('#pfoto').onclick=()=>f.click();
  f.onchange=async()=>{try{const d=await P.fromFile(f.files[0]);P.set({t:'img',d});draw();after&&after()}catch(e){const t=document.getElementById('toast');if(t){t.textContent='Não consegui abrir essa imagem';t.classList.add('on');setTimeout(()=>t.classList.remove('on'),2000)}}}};draw()}};
})();
