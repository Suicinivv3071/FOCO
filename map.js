/*! Foco — © 2026 Vini (github.com/Suicinivv3071). Todos os direitos reservados. Proibido copiar, alterar ou redistribuir sem autorização por escrito. Veja LICENSE. */
/* Mapa: quadro estilo Excalidraw com as tarefas ligadas a hábitos e suas etapas.
   Formas com traço feito à mão, setas que seguem as caixas, lápis, texto, zoom e arrastar (toque e mouse). */
(()=>{
const $=id=>document.getElementById(id);
let api,S,M,cv,ctx,W=0,H=0,DPR=1,wired=false,dirty=true,raf=0;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const dkey=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const today=()=>dkey(Date.now());
const FONT='Kalam, "Segoe Print", "Comic Sans MS", "Bradley Hand", cursive';
const STROKES=['#1e1e1e','#e03131','#2f9e44','#1971c2','#f08c00','#9c36b5'];
const BGS=['transparent','#ffc9c9','#b2f2bb','#a5d8ff','#ffec99','#eebefa'];
const SEL='#6965db';
const TOOLS=[
 ['sel','Selecionar (V)','<path d="M6 3l12 9-5.5 1L16 20l-2.5 1-3-7L6 17z"/>'],
 ['hand','Mover a tela (H)','<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11V4.5a1.5 1.5 0 0 1 3 0V12M14 11.5V6a1.5 1.5 0 0 1 3 0v8c0 4-2.5 7-6 7-2.5 0-4-1.5-5.5-4L3.5 13c-.7-1.2.9-2.4 1.9-1.4L8 14"/>'],
 ['rect','Retângulo (R)','<rect x="4" y="5" width="16" height="14" rx="3"/>'],
 ['diamond','Losango (D)','<path d="M12 3l9 9-9 9-9-9z"/>'],
 ['ellipse','Elipse (O)','<ellipse cx="12" cy="12" rx="9" ry="7"/>'],
 ['arrow','Seta (A)','<path d="M4 20L20 4M11 4h9v9"/>'],
 ['line','Linha (L)','<path d="M4 20L20 4"/>'],
 ['draw','Lápis (P)','<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/>'],
 ['text','Texto (T)','<path d="M5 6V4h14v2M12 4v16M9 20h6"/>'],
 ['eraser','Borracha (E)','<path d="M8 20h12M5 15l9-9 5 5-8 8H8z M10 10l5 5"/>']];
const KEYS={v:'sel',h:'hand',r:'rect',d:'diamond',o:'ellipse',a:'arrow',l:'line',p:'draw',x:'draw',t:'text',e:'eraser'};
const isDark=()=>{const t=document.documentElement.dataset.theme;return t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches)};
const ink=c=>isDark()&&(c==='#1e1e1e'||c==='#000000')?'#e3e3e8':c;

/* ---------- estado ---------- */
let styleOpen=false,tool='sel',sel=new Set(),op=null,ptrs=new Map(),pinch=null,hist=[],fut=[],editing=null,lastTap={t:0,x:0,y:0},filterH='';
const V=()=>M.v;
const els=()=>M.els;
const byId=id=>M.els.find(e=>e.id===id);
const toW=(sx,sy)=>[(sx-V().x)/V().z,(sy-V().y)/V().z];
const toS=(wx,wy)=>[wx*V().z+V().x,wy*V().z+V().y];
const mark=()=>{dirty=true;if(!raf)raf=requestAnimationFrame(frame)};
const save=()=>api.save();
const snap=()=>{hist.push(JSON.stringify(M.els));if(hist.length>80)hist.shift();fut=[]};
const undo=()=>{if(!hist.length)return;fut.push(JSON.stringify(M.els));M.els=JSON.parse(hist.pop());sel.clear();sync();save();ui()};
const redo=()=>{if(!fut.length)return;hist.push(JSON.stringify(M.els));M.els=JSON.parse(fut.pop());sel.clear();sync();save();ui()};

/* ---------- dados: tarefas ligadas a hábitos ---------- */
const habit=id=>(S.habits||[]).find(h=>h.id===id);
const hTasks=()=>S.tasks.filter(t=>t.habitId&&habit(t.habitId)&&!habit(t.habitId).archived);
const stepDone=s=>s.d===today();
const refOf=e=>{if(!e.ref)return null;const t=S.tasks.find(x=>x.id===e.ref.t);if(!t)return null;const s=e.ref.s?(t.steps||[]).find(x=>x.id===e.ref.s):null;return{t,s,h:habit(t.habitId),i:s?t.steps.indexOf(s):-1}};
const labelOf=e=>{const r=refOf(e);if(!r)return e.text||'';if(!r.s){const n=(r.t.steps||[]).length,d=(r.t.steps||[]).filter(stepDone).length;return r.t.t+(n?`\n${d}/${n} etapas hoje`:'\nToque em + Etapa')}
 return `${r.i+1}. ${r.s.t}`+(r.s.min?`\n${r.s.min} min`:'')};
const tint=(c,a)=>{const n=parseInt(c.slice(1),16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`};

/* cria / atualiza / remove os nós automáticos para refletir as etapas */
const sync=()=>{const list=hTasks(),keep=new Set();
 let right=M.els.reduce((m,e)=>Math.max(m,bb(e).x+bb(e).w),-Infinity),top=M.els.reduce((m,e)=>Math.min(m,bb(e).y),Infinity);if(!isFinite(right))right=-130;if(!isFinite(top))top=0;
 list.forEach(t=>{const h=habit(t.habitId);t.steps=t.steps||[];
  let tn=M.els.find(e=>e.ref&&e.ref.t===t.id&&!e.ref.s);
  if(!tn){tn={id:uid(),type:'rect',ref:{t:t.id},x:right+130,y:top,w:240,h:90,stroke:h.col||'#1e1e1e',bg:tint(h.col||'#888888',.22),fill:'solid',sw:2,dash:0,seed:rnd32(),fs:24};M.els.push(tn);right=tn.x+tn.w}
  keep.add(tn.id);let prev=tn;
  t.steps.forEach(s=>{let sn=M.els.find(e=>e.ref&&e.ref.t===t.id&&e.ref.s===s.id);
   if(!sn){sn=stepNode(t,s,prev);M.els.push(sn)}
   keep.add(sn.id);
   const k='a:'+prev.id+'>'+sn.id;let ar=M.els.find(e=>e.auto===k);
   if(!ar){ar={id:uid(),type:'arrow',auto:k,pts:[[0,0],[0,0]],b0:prev.id,b1:sn.id,stroke:'#1e1e1e',sw:2,dash:0,seed:rnd32()};M.els.push(ar)}
   keep.add(ar.id);prev=sn})});
 M.els=M.els.filter(e=>!(e.ref||e.auto)||keep.has(e.id));
 const ids=new Set(M.els.map(e=>e.id));M.els.forEach(e=>{if(e.b0&&!ids.has(e.b0)){e.pts[0]=end(e,0);delete e.b0}if(e.b1&&!ids.has(e.b1)){e.pts[1]=end(e,1);delete e.b1}});
 M.els.forEach(e=>{if(e.ref)fitLabel(e)});
 [...sel].forEach(id=>{if(!ids.has(id))sel.delete(id)});mark()};
const stepNode=(t,s,prev)=>({id:uid(),type:'rect',ref:{t:t.id,s:s.id},x:prev.x+(prev.w-220)/2,y:prev.y+prev.h+70,w:220,h:80,stroke:'#1e1e1e',bg:habit(t.habitId)?.col||'#a5d8ff',fill:'hachure',sw:1,dash:0,seed:rnd32(),fs:20});
const lay=(e,w)=>{const fs=e.fs||20,out=[];String(labelOf(e)).split('\n').forEach((par,i)=>{const sec=!!e.ref&&i>0,f=sec?Math.round(fs*.8):fs;wrap(par,w,f).forEach(t=>out.push({t,f,sec}))});return out};
const fitLabel=e=>{if(!ctx)return;const L=lay(e,e.w-24),need=L.reduce((a,l)=>a+l.f*1.25,0)+30;if(e.h<need)e.h=Math.ceil(need)};

/* ---------- desenho à mão (determinístico) ---------- */
const rnd32=()=>Math.floor(Math.random()*2**31);
const prng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const outline=e=>{const{x,y,w,h}=nb(e),p=[];
 if(e.type==='ellipse'){const n=Math.max(24,Math.round((w+h)/10));for(let i=0;i<n;i++){const a=i/n*Math.PI*2;p.push([x+w/2+Math.cos(a)*w/2,y+h/2+Math.sin(a)*h/2])}return p}
 if(e.type==='diamond'){const c=[[x+w/2,y],[x+w,y+h/2],[x+w/2,y+h],[x,y+h/2]];c.forEach((a,i)=>{const b=c[(i+1)%4],n=Math.max(3,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/18));for(let j=0;j<n;j++)p.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])});return p}
 const r=Math.min(Math.min(w,h)*.25,28);const seg=(x1,y1,x2,y2)=>{const n=Math.max(2,Math.round(Math.hypot(x2-x1,y2-y1)/18));for(let j=0;j<n;j++)p.push([x1+(x2-x1)*j/n,y1+(y2-y1)*j/n])};
 const arc=(cx,cy,a0)=>{for(let j=0;j<5;j++){const a=a0+j/5*Math.PI/2;p.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}};
 seg(x+r,y,x+w-r,y);arc(x+w-r,y+r,-Math.PI/2);seg(x+w,y+r,x+w,y+h-r);arc(x+w-r,y+h-r,0);seg(x+w-r,y+h,x+r,y+h);arc(x+r,y+h-r,Math.PI/2);seg(x,y+h-r,x,y+r);arc(x+r,y+r,Math.PI);return p};
const jitter=(pts,R,amp,closed)=>{const n=pts.length,K=Math.max(3,Math.round(n/5)),kn=[];for(let i=0;i<=K;i++)kn.push([(R()-.5)*2*amp,(R()-.5)*2*amp]);if(closed)kn[K]=kn[0];
 return pts.map((p,i)=>{const f=i/(closed?n:Math.max(1,n-1))*K,k=Math.floor(f),u=f-k,a=kn[Math.min(k,K)],b=kn[Math.min(k+1,K)];return[p[0]+a[0]+(b[0]-a[0])*u+(R()-.5)*.6,p[1]+a[1]+(b[1]-a[1])*u+(R()-.5)*.6]})};
const curve=(p,closed)=>{ctx.beginPath();if(p.length<2)return;ctx.moveTo(p[0][0],p[0][1]);
 for(let i=1;i<p.length-1;i++){const mx=(p[i][0]+p[i+1][0])/2,my=(p[i][1]+p[i+1][1])/2;ctx.quadraticCurveTo(p[i][0],p[i][1],mx,my)}
 const l=p[p.length-1];if(closed){const mx=(l[0]+p[0][0])/2,my=(l[1]+p[0][1])/2;ctx.quadraticCurveTo(l[0],l[1],mx,my);ctx.quadraticCurveTo(p[0][0],p[0][1],p[0][0]+(p[1][0]-p[0][0])*.6,p[0][1]+(p[1][1]-p[0][1])*.6)}else ctx.lineTo(l[0],l[1])};
const clean=(p)=>{ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);p.slice(1).forEach(q=>ctx.lineTo(q[0],q[1]));ctx.closePath()};
const hatch=(p,b,col,sw,R,cross)=>{ctx.save();clean(p);ctx.clip();ctx.strokeStyle=col;ctx.lineWidth=Math.max(1,sw*.9);ctx.setLineDash([]);const g=6+sw*2.5,d=b.w+b.h;
 const pass=s=>{for(let o=-d;o<d;o+=g){ctx.beginPath();const x0=b.x+o,y0=b.y-2;ctx.moveTo(x0+(R()-.5)*2,y0);ctx.lineTo(x0+s*(b.h+4)+(R()-.5)*3,y0+b.h+4);ctx.stroke()}};
 pass(1);if(cross){ctx.translate(b.x*2+b.w,0);ctx.scale(-1,1);pass(1)}ctx.restore()};
const segPts=(a,b,step)=>{const n=Math.max(2,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/step));const p=[];for(let i=0;i<=n;i++)p.push([a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]);return p};

/* ---------- geometria ---------- */
const nb=e=>{if(e.pts){const P=e.type==='arrow'||e.type==='line'?path(e):e.pts;let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;P.forEach(([x,y])=>{x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)});return{x:x0,y:y0,w:x1-x0,h:y1-y0}}
 return{x:Math.min(e.x,e.x+e.w),y:Math.min(e.y,e.y+e.h),w:Math.abs(e.w),h:Math.abs(e.h)}};
const bb=nb;
const ctr=e=>{const b=nb(e);return[b.x+b.w/2,b.y+b.h/2]};
const edge=(e,to,gap)=>{const b=nb(e),[cx,cy]=ctr(e),dx=to[0]-cx,dy=to[1]-cy;if(!dx&&!dy)return[cx,cy];const hw=b.w/2+gap,hh=b.h/2+gap;let t;
 if(e.type==='ellipse')t=1/Math.sqrt(dx*dx/(hw*hw)+dy*dy/(hh*hh));else if(e.type==='diamond')t=1/(Math.abs(dx)/hw+Math.abs(dy)/hh);else t=Math.min(hw/Math.abs(dx||1e-9),hh/Math.abs(dy||1e-9));
 t=Math.min(t,1);return[cx+dx*t,cy+dy*t]};
const end=(e,i)=>{const bid=i?e.b1:e.b0,o=i?e.b0:e.b1,A=bid&&byId(bid);if(!A)return e.pts[i];const md=e.mids&&e.mids.length?e.mids[i?e.mids.length-1:0]:null;const B=o&&byId(o);const other=md||(B?ctr(B):e.pts[i?0:1]);return edge(A,other,8)};
/* seta/linha com curvas: passa suave pelos pontos de dobra (Catmull-Rom) */
const ctrlPts=e=>[end(e,0),...(e.mids||[]),end(e,1)];
const spline=P=>{if(P.length<3)return P;const out=[];for(let i=0;i<P.length-1;i++){const p0=P[i-1]||P[i],p1=P[i],p2=P[i+1],p3=P[i+2]||P[i+1],n=Math.max(6,Math.round(Math.hypot(p2[0]-p1[0],p2[1]-p1[1])/10));
  for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;out.push([0,1].map(j=>.5*(2*p1[j]+(-p0[j]+p2[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t2+(-p0[j]+3*p1[j]-3*p2[j]+p3[j])*t3)))}}out.push(P[P.length-1]);return out};
const path=e=>spline(ctrlPts(e));
const dense=(P,step)=>{const out=[P[0]];for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/step));for(let k=1;k<=n;k++)out.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])}return out};
const dseg=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy;let t=l?((p[0]-a[0])*dx+(p[1]-a[1])*dy)/l:0;t=Math.max(0,Math.min(1,t));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)};
const hit=(e,p,tol)=>{if(e.type==='arrow'||e.type==='line'){const P=path(e);for(let i=1;i<P.length;i++)if(dseg(p,P[i-1],P[i])<tol)return true;return false}
 if(e.type==='draw'){for(let i=1;i<e.pts.length;i++)if(dseg(p,e.pts[i-1],e.pts[i])<tol+e.sw)return true;return e.pts.length===1&&Math.hypot(p[0]-e.pts[0][0],p[1]-e.pts[0][1])<tol}
 const b=nb(e);return p[0]>=b.x-tol&&p[0]<=b.x+b.w+tol&&p[1]>=b.y-tol&&p[1]<=b.y+b.h+tol};
const visible=e=>{if(!filterH)return true;const r=e.ref?refOf(e):null;if(r)return r.t.habitId===filterH;if(e.auto){const a=byId(e.b0);return a?visible(a):true}return true};
const topAt=(p,tol,f)=>{for(let i=M.els.length-1;i>=0;i--){const e=M.els[i];if(visible(e)&&(!f||f(e))&&hit(e,p,tol))return e}return null};
const shapeAt=(p,skip)=>topAt(p,4/V().z,e=>e.id!==skip&&['rect','ellipse','diamond','text'].includes(e.type));

/* ---------- texto ---------- */
const wrap=(txt,maxW,fs)=>{ctx.font=`${fs}px ${FONT}`;const out=[];String(txt).split('\n').forEach(par=>{const ws=par.split(' ');let l='';ws.forEach(w=>{const t=l?l+' '+w:w;if(ctx.measureText(t).width>maxW&&l){out.push(l);l=w}else l=t});out.push(l)});return out};
const measureText=e=>{const lines=String(e.text||' ').split('\n');ctx.font=`${e.fs}px ${FONT}`;e.w=Math.max(20,...lines.map(l=>ctx.measureText(l||' ').width))+4;e.h=lines.length*e.fs*1.25+4};

/* ---------- render ---------- */
const drawEl=e=>{const R=prng(e.seed||1),sw=e.sw||1,col=ink(e.stroke||'#1e1e1e'),dashed=!!e.dash;ctx.save();ctx.globalAlpha=e.op??1;ctx.lineCap='round';ctx.lineJoin='round';
 if(e.type==='text'){ctx.fillStyle=col;ctx.font=`${e.fs}px ${FONT}`;ctx.textBaseline='top';String(e.text).split('\n').forEach((l,i)=>ctx.fillText(l,e.x+2,e.y+2+i*e.fs*1.25));ctx.restore();return}
 if(e.type==='draw'){ctx.strokeStyle=col;ctx.lineWidth=sw*1.7+.6;const p=e.pts;if(p.length===1){ctx.fillStyle=col;ctx.beginPath();ctx.arc(p[0][0],p[0][1],ctx.lineWidth/2,0,7);ctx.fill()}else{curve(p,false);ctx.stroke()}ctx.restore();return}
 if(e.type==='arrow'||e.type==='line'){const P=path(e),a=P[0],b=P[P.length-1];let L=0;for(let i=1;i<P.length;i++)L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);const amp=Math.min(2.2,L/60)*(e.rough??1)*(P.length>2?.6:1);ctx.strokeStyle=col;ctx.lineWidth=sw;if(dashed)ctx.setLineDash([sw*5,sw*5]);
  const base=P.length>2?dense(P,12):segPts(a,b,16);for(let k=0;k<(dashed?1:2);k++){curve(jitter(base,R,amp,false),false);ctx.stroke()}
  let pv=a;for(let i=P.length-2;i>=0;i--){if(Math.hypot(b[0]-P[i][0],b[1]-P[i][1])>=12){pv=P[i];break}}
  if(e.type==='arrow'&&L>4){ctx.setLineDash([]);const an=Math.atan2(b[1]-pv[1],b[0]-pv[0]),hl=Math.min(L*.4,14+sw*3);[-1,1].forEach(s=>{const q=[b[0]-Math.cos(an+s*.45)*hl,b[1]-Math.sin(an+s*.45)*hl];for(let k=0;k<2;k++){curve(jitter(segPts(q,b,8),R,.8,false),false);ctx.stroke()}})}
  ctx.restore();return}
 const b=nb(e),base=outline(e),amp=Math.min(2.4,Math.min(b.w,b.h)/30+.6)*(e.rough??1);
 if(e.bg&&e.bg!=='transparent'){if(e.fill==='solid'){ctx.fillStyle=e.bg;clean(base);ctx.fill()}else hatch(base,b,e.bg,sw,R,e.fill==='cross')}
 ctx.strokeStyle=col;ctx.lineWidth=sw;if(dashed)ctx.setLineDash([sw*5,sw*5]);for(let k=0;k<(dashed?1:2);k++){curve(jitter(base,R,amp,true),true);ctx.stroke()}ctx.setLineDash([]);
 if(labelOf(e)){const L=lay(e,b.w-24),tot=L.reduce((a,l)=>a+l.f*1.25,0);ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle';let y=b.y+b.h/2-tot/2;
  L.forEach(l=>{ctx.font=`${l.f}px ${FONT}`;ctx.globalAlpha=(e.op??1)*(l.sec?.72:1);ctx.fillText(l.t,b.x+b.w/2,y+l.f*.625);y+=l.f*1.25});ctx.globalAlpha=e.op??1}
 const r=e.ref&&refOf(e);if(r&&r.s&&stepDone(r.s)){const cx=b.x+b.w-6,cy=b.y+6;ctx.fillStyle='#2f9e44';ctx.beginPath();ctx.arc(cx,cy,14,0,7);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx-6,cy);ctx.lineTo(cx-1.5,cy+5);ctx.lineTo(cx+7,cy-5);ctx.stroke()}
 if(r&&!r.s&&r.h&&window.Habits?.isDone?.(r.h)){const cx=b.x+b.w-6,cy=b.y+6;ctx.fillStyle='#f2b51d';ctx.beginPath();ctx.arc(cx,cy,15,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.font=`bold 17px ${FONT}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('★',cx,cy+1)}
 ctx.restore()};
const HS=10;
const handles=e=>{if(e.type==='arrow'||e.type==='line'){const C=ctrlPts(e),H=e.auto?[]:[{k:'p0',x:C[0][0],y:C[0][1]},{k:'p1',x:C[C.length-1][0],y:C[C.length-1][1]}];
  (e.mids||[]).forEach((m,i)=>H.push({k:'m'+i,x:m[0],y:m[1]}));
  for(let i=0;i<C.length-1;i++){const a=C[i],b=C[i+1],p0=C[i-1]||a,p3=C[i+2]||b,best=[0,1].map(j=>.5*(2*a[j]+(-p0[j]+b[j])*.5+(2*p0[j]-5*a[j]+4*b[j]-p3[j])*.25+(-p0[j]+3*a[j]-3*b[j]+p3[j])*.125));
   if(Math.hypot(b[0]-a[0],b[1]-a[1])*V().z>36)H.push({k:'v'+i,x:best[0],y:best[1],v:1})}
  return H}const b=nb(e),pad=6/V().z;
 return[['nw',b.x-pad,b.y-pad],['ne',b.x+b.w+pad,b.y-pad],['sw',b.x-pad,b.y+b.h+pad],['se',b.x+b.w+pad,b.y+b.h+pad]].map(([k,x,y])=>({k,x,y}))};
const frame=()=>{raf=0;if(!dirty||!ctx)return;dirty=false;const dk=isDark();
 ctx.setTransform(DPR,0,0,DPR,0,0);ctx.fillStyle=dk?'#121212':'#ffffff';ctx.fillRect(0,0,W,H);
 const z=V().z;if(M.grid){ctx.strokeStyle=dk?'#232323':'#eeeef3';ctx.lineWidth=1;const g=20*z;if(g>6){for(let x=V().x%g;x<W;x+=g){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke()}for(let y=V().y%g;y<H;y+=g){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}}}
 ctx.setTransform(DPR*z,0,0,DPR*z,DPR*V().x,DPR*V().y);
 const[vx0,vy0]=toW(0,0),[vx1,vy1]=toW(W,H);
 M.els.forEach(e=>{if(editing&&editing.id===e.id&&e.type==='text')return;if(!visible(e))return;const b=nb(e);if(b.x>vx1+50||b.y>vy1+50||b.x+b.w<vx0-50||b.y+b.h<vy0-50)return;drawEl(e)});
 if(op&&op.kind==='marq'){const x=Math.min(op.a[0],op.b[0]),y=Math.min(op.a[1],op.b[1]);ctx.fillStyle='rgba(105,101,219,.08)';ctx.strokeStyle=SEL;ctx.lineWidth=1/z;ctx.fillRect(x,y,Math.abs(op.a[0]-op.b[0]),Math.abs(op.a[1]-op.b[1]));ctx.strokeRect(x,y,Math.abs(op.a[0]-op.b[0]),Math.abs(op.a[1]-op.b[1]))}
 if(op&&op.hot){const e=byId(op.hot);if(e){const b=nb(e);ctx.strokeStyle=SEL;ctx.lineWidth=3/z;ctx.globalAlpha=.5;ctx.strokeRect(b.x-6/z,b.y-6/z,b.w+12/z,b.h+12/z);ctx.globalAlpha=1}}
 const S1=[...sel].map(byId).filter(e=>e&&!(editing&&editing.id===e.id));
 S1.forEach(e=>{const b=nb(e),p=6/z;ctx.strokeStyle=SEL;ctx.lineWidth=1/z;if(!(e.type==='arrow'||e.type==='line')){ctx.setLineDash([4/z,3/z]);ctx.strokeRect(b.x-p,b.y-p,b.w+2*p,b.h+2*p);ctx.setLineDash([])}});
 if(S1.length===1&&!editing){handles(S1[0]).forEach(h=>{ctx.fillStyle=h.v?'rgba(105,101,219,.35)':h.k[0]==='m'?SEL:'#fff';ctx.strokeStyle=SEL;ctx.lineWidth=1.5/z;const s=HS/z;ctx.beginPath();if('pmv'.includes(h.k[0]))ctx.arc(h.x,h.y,s*(h.v?.5:.6),0,7);else ctx.rect(h.x-s/2,h.y-s/2,s,s);ctx.fill();ctx.stroke()})}
 $('mzv').textContent=Math.round(z*100)+'%';
 $('mempty').hidden=M.els.some(visible)||!!editing||tool!=='sel'};

/* ---------- interface ---------- */
const svg=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const build=()=>{const v=$('v-mapa');
 v.innerHTML=`<div class="mwrap" id="mwrap"><canvas id="mcv" aria-label="Mapa dos processos dos hábitos"></canvas>
 <div class="mtools" id="mtools" role="toolbar">${TOOLS.map(([k,n,p])=>`<button data-t="${k}" title="${n}" aria-label="${n}">${svg(p)}</button>`).join('')}</div>
 <div class="mtop"><button class="mbtn" id="mhab">${svg('<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M3 9h18M8 14.5l2.5 2.5 4.5-4.5"/>')}<span id="mhabt">Hábitos</span></button><button class="mbtn" id="mmenu" aria-label="Menu">${svg('<path d="M4 7h16M4 12h16M4 17h16"/>')}</button></div>
 <div class="mprops" id="mprops" hidden></div>
 <div class="mbot"><div class="mgrp"><button id="mzo" aria-label="Diminuir zoom">−</button><button id="mzv" title="Ajustar à tela">100%</button><button id="mzi" aria-label="Aumentar zoom">+</button></div>
  <div class="mgrp"><button id="mun" aria-label="Desfazer">${svg('<path d="M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/>')}</button><button id="mre" aria-label="Refazer">${svg('<path d="M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h3"/>')}</button></div></div>
 <div class="mempty" id="mempty" hidden><b>Seu mapa está vazio</b><span>Ligue um hábito a uma tarefa e quebre em etapas. Cada etapa vira uma caixa ligada por setas. Você também pode desenhar livre.</span><button class="pri" id="mstart">Escolher hábito</button></div>
 <div class="mhint" id="mhint"></div></div>`;
 cv=$('mcv');ctx=cv.getContext('2d');
 $('mtools').onclick=e=>{const b=e.target.closest('[data-t]');if(b)setTool(b.dataset.t)};
 $('mzi').onclick=()=>zoomAt(1.2,W/2,H/2);$('mzo').onclick=()=>zoomAt(1/1.2,W/2,H/2);$('mzv').onclick=()=>fit();
 $('mun').onclick=undo;$('mre').onclick=redo;$('mhab').onclick=habMenu;$('mstart').onclick=habMenu;$('mmenu').onclick=menu;
 cv.addEventListener('pointerdown',down);cv.addEventListener('pointermove',move);cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',cancel);
 cv.addEventListener('wheel',wheel,{passive:false});
 cv.addEventListener('dblclick',e=>{const r=cv.getBoundingClientRect();dbl(toW(e.clientX-r.left,e.clientY-r.top))});
 new ResizeObserver(resize).observe($('mwrap'));
 document.addEventListener('keydown',key);
 document.fonts?.load?.(`20px Kalam`).then(()=>{M&&M.els.forEach(e=>{if(e.type==='text')measureText(e);if(e.ref)fitLabel(e)});mark()}).catch(()=>{});
 matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',mark)};
const resize=()=>{const r=$('mwrap').getBoundingClientRect();W=r.width;H=r.height;DPR=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);cv.style.width=W+'px';cv.style.height=H+'px';if(M&&!M.v.set&&W>0)fit();mark()};
const setTool=t=>{tool=t;if(t!=='sel')sel.clear();document.querySelectorAll('#mtools [data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===t));
 cv.style.cursor=t==='hand'?'grab':t==='sel'?'default':t==='text'?'text':'crosshair';
 hint({rect:'Arraste para desenhar uma caixa',diamond:'Arraste para desenhar um losango',ellipse:'Arraste para desenhar uma elipse',arrow:'Arraste de uma caixa até outra para ligar',line:'Arraste para traçar uma linha',draw:'Desenhe livre com o dedo',text:'Toque onde quer escrever',eraser:'Toque ou passe sobre o que quer apagar',hand:'Arraste para mover a tela'}[t]||'');props()};
let hintT=0;const hint=t=>{const h=$('mhint');h.textContent=t;h.classList.toggle('on',!!t);clearTimeout(hintT);if(t)hintT=setTimeout(()=>h.classList.remove('on'),2200)};
const ui=()=>{props();mark()};

/* propriedades da seleção (cores, preenchimento, espessura...) */
const props=()=>{const p=$('mprops'),L=[...sel].map(byId).filter(Boolean);const drawing=['rect','diamond','ellipse','arrow','line','draw','text'].includes(tool);
 if(!L.length&&(!drawing||W<520)){p.hidden=true;return}p.hidden=false;
 const st=L.length?L[0]:M.style,one=L.length===1?L[0]:null,r=one&&refOf(one);
 const hasFill=L.length?L.some(e=>['rect','diamond','ellipse'].includes(e.type)):['rect','diamond','ellipse'].includes(tool);
 const isTxt=L.length?L.every(e=>e.type==='text'):tool==='text';
 let h='';const mob=W<520;
 if(r){h+=`<div class="mpr mref"><b>${esc(r.s?'Etapa '+(r.i+1):r.t.t)}</b>${r.s?`<button data-x="tog">${stepDone(r.s)?'Desmarcar':'✓ Feita'}</button><button data-x="edstep">Editar</button><button data-x="addstep">+ Etapa depois</button>`:`<button data-x="addstep">+ Etapa</button><button data-x="steps">Etapas</button>`}<button data-x="focus" class="mfoc">▶ Focar</button></div>`}
 let sty='';
 sty+=`<div class="mpr"><span>Traço</span>${STROKES.map(c=>`<button class="sw${st.stroke===c?' on':''}" data-k="stroke" data-v="${c}" style="--c:${ink(c)}" aria-label="Cor ${c}"></button>`).join('')}</div>`;
 if(hasFill)sty+=`<div class="mpr"><span>Fundo</span>${BGS.map(c=>`<button class="sw${(st.bg||'transparent')===c?' on':''}${c==='transparent'?' tr':''}" data-k="bg" data-v="${c}" style="--c:${c}" aria-label="Fundo"></button>`).join('')}</div>
  <div class="mpr"><span>Preench.</span>${[['hachure','Hachura','<path d="M4 20L20 4M4 14L14 4M10 20L20 10"/>'],['cross','Cruzado','<path d="M4 20L20 4M4 14L14 4M10 20L20 10M4 4l16 16M4 10l10 10M10 4l10 10"/>'],['solid','Sólido','<rect x="4" y="4" width="16" height="16" rx="3" fill="currentColor"/>']].map(([v,n,i])=>`<button class="pb${(st.fill||'hachure')===v?' on':''}" data-k="fill" data-v="${v}" title="${n}">${svg(i)}</button>`).join('')}</div>`;
 if(!isTxt)sty+=`<div class="mpr"><span>Espessura</span>${[1,2,4].map(v=>`<button class="pb${(st.sw||1)===v?' on':''}" data-k="sw" data-v="${v}" title="${['','Fino','Médio','','Grosso'][v]}">${svg(`<path d="M4 12h16" stroke-width="${v*1.4}"/>`)}</button>`).join('')}
  ${(L.length?L.some(e=>e.type!=='draw'):tool!=='draw')?`<span>Estilo</span>${[[0,'<path d="M4 12h16"/>'],[1,'<path d="M4 12h3M10 12h4M17 12h3"/>']].map(([v,i])=>`<button class="pb${(st.dash?1:0)===v?' on':''}" data-k="dash" data-v="${v}">${svg(i)}</button>`).join('')}`:''}</div>`;
 if(isTxt||L.some(e=>['rect','diamond','ellipse'].includes(e.type)))sty+=`<div class="mpr"><span>Letra</span>${[[16,'P'],[20,'M'],[28,'G'],[40,'GG']].map(([v,n])=>`<button class="pb tx${(st.fs||20)===v?' on':''}" data-k="fs" data-v="${v}">${n}</button>`).join('')}</div>`;
 let acts='';if(L.length)acts=`<div class="mpr"><span>Ações</span>${mob?`<button class="pb${styleOpen?' on':''}" data-x="sty" title="Cores e estilo">${svg('<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1.4" fill="currentColor"/><circle cx="12" cy="7.5" r="1.4" fill="currentColor"/><circle cx="16" cy="10" r="1.4" fill="currentColor"/><path d="M12 21c-1.5-2 0-4 2-4h3"/>')}</button>`:''}<button class="pb" data-x="dup" title="Duplicar">${svg('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>')}</button><button class="pb" data-x="front" title="Trazer para frente">${svg('<path d="M12 19V5M6 11l6-6 6 6"/>')}</button><button class="pb" data-x="back" title="Enviar para trás">${svg('<path d="M12 5v14M6 13l6 6 6-6"/>')}</button><button class="pb dl" data-x="del" title="Apagar">${svg('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>')}</button></div>`;
 h+=mob?acts+(styleOpen?sty:''):sty+acts;p.innerHTML=h;
 p.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k,raw=b.dataset.v,v=k==='sw'||k==='fs'||k==='dash'?+raw:raw;
  if(L.length){snap();L.forEach(e=>{if(k==='bg'&&!['rect','diamond','ellipse'].includes(e.type))return;if(k==='fs'&&!(e.type==='text'||['rect','diamond','ellipse'].includes(e.type)))return;e[k]=v;if(k==='bg'&&v!=='transparent'&&!e.fill)e.fill='hachure';if(e.type==='text')measureText(e);if(e.ref)fitLabel(e)});save()}
  M.style[k]=v;if(k==='bg'&&v!=='transparent'&&!M.style.fill)M.style.fill='hachure';ui()});
 p.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>act(b.dataset.x,L,r))};
const act=(x,L,r)=>{
 if(x==='sty'){styleOpen=!styleOpen;return props()}
 if(x==='del')return remove(L);
 if(x==='dup'){snap();const map={},nw=L.map(e=>{const c=JSON.parse(JSON.stringify(e));delete c.ref;delete c.auto;c.id=uid();map[e.id]=c.id;c.seed=rnd32();if(r&&e.ref)c.text=labelOf(e);if(c.pts)c.pts=c.pts.map(([a,b])=>[a+20,b+20]);if(c.mids)c.mids=c.mids.map(([a,b])=>[a+20,b+20]);else{c.x+=20;c.y+=20}return c});
  nw.forEach(c=>{if(c.b0)c.b0=map[c.b0]||undefined;if(c.b1)c.b1=map[c.b1]||undefined;if(c.type==='arrow'){if(!c.b0)delete c.b0;if(!c.b1)delete c.b1}});M.els.push(...nw);sel=new Set(nw.map(c=>c.id));save();return ui()}
 if(x==='front'||x==='back'){snap();const ids=new Set(L.map(e=>e.id)),a=M.els.filter(e=>ids.has(e.id)),b=M.els.filter(e=>!ids.has(e.id));M.els=x==='front'?[...b,...a]:[...a,...b];save();return ui()}
 if(!r)return;
 if(x==='tog'){r.s.d=stepDone(r.s)?null:today();save();api.refreshTasks?.();if(r.t.steps.every(stepDone))api.toast('Todas as etapas de hoje feitas!');return ui()}
 if(x==='edstep'||x==='steps')return window.Habits.editSteps(api,r.t,()=>{reorg(r.t);ui()},r.s?r.s.id:null);
 if(x==='addstep'){const i=r.s?r.i+1:r.t.steps.length;askStep(v=>{const s={id:uid(),t:v.t,min:v.min||0},prevId=i>0?r.t.steps[i-1].id:null;r.t.steps.splice(i,0,s);
   const prev=prevId?M.els.find(e=>e.ref&&e.ref.s===prevId):M.els.find(e=>e.ref&&e.ref.t===r.t.id&&!e.ref.s);
   if(prev){shiftChain(r.t,i+1,160);M.els.push(stepNode(r.t,s,prev))}
   relink(r.t);save();api.refreshTasks?.();sync();const n=M.els.find(e=>e.ref&&e.ref.s===s.id);if(n)sel=new Set([n.id]);ui()});return}
 if(x==='focus'){api.focusTask(r.t.id)}};
const org=(t,x0,y0)=>{const tn=M.els.find(e=>e.ref&&e.ref.t===t.id&&!e.ref.s);if(!tn)return 0;if(x0==null){x0=tn.x;y0=tn.y}tn.x=x0;tn.y=y0;let y=y0+tn.h+70,mw=tn.w;(t.steps||[]).forEach(s=>{const n=M.els.find(e=>e.ref&&e.ref.s===s.id);if(n){n.x=x0+(tn.w-n.w)/2;n.y=y;y+=n.h+70;mw=Math.max(mw,n.w)}});return mw};
const reorg=t=>{sync();org(t);save();mark()};
const shiftChain=(t,from,dy)=>{t.steps.slice(from).forEach(s=>{const n=M.els.find(e=>e.ref&&e.ref.s===s.id);if(n)n.y+=dy})};
const relink=t=>{M.els=M.els.filter(e=>!(e.auto&&(()=>{const a=byId(e.b0),b=byId(e.b1);return(a&&a.ref&&a.ref.t===t.id)||(b&&b.ref&&b.ref.t===t.id)})()))};
const askStep=cb=>{api.modal(`<h3>Nova etapa</h3><label>O que fazer<input id="ms-t" maxlength="60" placeholder="ex.: Aquecer 1234"></label><label>Minutos <small>(opcional)</small><input id="ms-m" inputmode="numeric" placeholder="ex.: 10"></label><div class="row"><button id="ms-x">Cancelar</button><button class="pri" id="ms-ok">Adicionar</button></div>`);
 $('ms-t').focus();const ok=()=>{const t=$('ms-t').value.trim();if(!t)return $('ms-t').focus();api.close();cb({t,min:Math.round(+$('ms-m').value||0)})};$('ms-ok').onclick=ok;$('ms-t').onkeydown=e=>{if(e.key==='Enter')ok()};$('ms-x').onclick=api.close};
const remove=L=>{const refd=L.filter(e=>e.ref);const free=L.filter(e=>!e.ref&&!e.auto);
 if(refd.some(e=>!e.ref.s))api.toast('A caixa do hábito só sai do mapa desligando a tarefa (botão Hábitos).');
 const steps=refd.filter(e=>e.ref.s);if(!free.length&&!steps.length)return;
 snap();const tasks=new Set(),gone=[];steps.forEach(e=>{const r=refOf(e);if(r&&r.s){const i=r.t.steps.indexOf(r.s);gone.push([r.t,i,r.s]);r.t.steps.splice(i,1);tasks.add(r.t)}});tasks.forEach(relink);
 const ids=new Set(free.map(e=>e.id));M.els=M.els.filter(e=>!ids.has(e.id));sel.clear();sync();save();api.refreshTasks?.();ui();
 tasks.forEach(t=>{org(t)});save();mark();
 if(steps.length)api.toast(steps.length>1?'Etapas apagadas':'Etapa apagada',()=>{gone.slice().reverse().forEach(([t,i,st])=>{t.steps.splice(Math.min(i,t.steps.length),0,st)});undo();api.refreshTasks?.()})};

/* ---------- ponteiro ---------- */
const pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
const down=e=>{e.preventDefault();if(editing)commitEdit();cv.setPointerCapture?.(e.pointerId);ptrs.set(e.pointerId,pos(e));
 if(ptrs.size===2){if(op&&op.el&&op.fresh){M.els=M.els.filter(x=>x!==op.el);if(op.snapped)hist.pop()}if(op&&op.kind==='erase')op.hit.forEach(id=>{const x=byId(id);if(x)delete x.op});op=null;const[a,b]=[...ptrs.values()];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1]),c:[(a[0]+b[0])/2,(a[1]+b[1])/2],v:{...V()}};mark();return}
 if(ptrs.size>2)return;const s=pos(e),w=toW(...s),z=V().z;
 if(e.button===1||tool==='hand'){op={kind:'pan',s,v:{...V()}};cv.style.cursor='grabbing';return}
 if(tool==='sel'){const one=sel.size===1&&byId([...sel][0]);
  if(one){const H=handles(one).sort((a,b)=>(a.v?1:0)-(b.v?1:0)),h=H.find(h=>Math.hypot(h.x-w[0],h.y-w[1])<(HS+10)/z);if(h&&(!one.auto||h.k[0]!=='p')){snap();
   if(h.k[0]==='v'){const i=+h.k.slice(1);one.mids=one.mids||[];one.mids.splice(i,0,[h.x,h.y]);op={kind:'mid',i,el:one,snapped:1,created:1};return mark()}
   if(h.k[0]==='m'){const i=+h.k.slice(1),n=Date.now();if(lastTap.m===one.id+h.k&&n-lastTap.mt<350){one.mids.splice(i,1);if(!one.mids.length)delete one.mids;lastTap.m='';save();return ui()}lastTap.m=one.id+h.k;lastTap.mt=n;op={kind:'mid',i,el:one,snapped:1};return}
   op={kind:h.k[0]==='p'?'pt':'rs',k:h.k,el:one,orig:JSON.parse(JSON.stringify(one)),snapped:1};return}}
  const t=topAt(w,8/z);
  if(t){if(e.shiftKey){sel.has(t.id)?sel.delete(t.id):sel.add(t.id)}else if(!sel.has(t.id))sel=new Set([t.id]);
   op={kind:'move',s,w,last:w,moved:false,tap:t};if((t.type==='arrow'||t.type==='line')&&sel.size===1)hint('Arraste a bolinha do meio para fazer curva. Dois toques na bolinha tiram a curva.');ui();return}
  if(!e.shiftKey)sel.clear();
  op=e.pointerType==='mouse'?{kind:'marq',a:w,b:w}:{kind:'pan',s,v:{...V()},tapEmpty:true};ui();return}
 if(tool==='eraser'){op={kind:'erase',hit:new Set()};eraseAt(w);return}
 if(tool==='text'){return newText(w)}
 const st=M.style;snap();
 if(tool==='draw'){const el={id:uid(),type:'draw',pts:[w],stroke:st.stroke,sw:st.sw,seed:rnd32()};M.els.push(el);op={kind:'draw',el,fresh:1,snapped:1};return mark()}
 if(tool==='arrow'||tool==='line'){const el={id:uid(),type:tool,pts:[w,w],stroke:st.stroke,sw:Math.max(st.sw,tool==='arrow'?2:1),dash:st.dash,seed:rnd32()};
  if(tool==='arrow'){const sh=shapeAt(w);if(sh)el.b0=sh.id}M.els.push(el);op={kind:'line',el,fresh:1,snapped:1};return mark()}
 const el={id:uid(),type:tool,x:w[0],y:w[1],w:0,h:0,stroke:st.stroke,bg:st.bg,fill:st.fill,sw:st.sw,dash:st.dash,fs:st.fs||20,seed:rnd32()};M.els.push(el);op={kind:'shape',el,a:w,fresh:1,snapped:1};mark()};
const move=e=>{if(!ptrs.has(e.pointerId))return;ptrs.set(e.pointerId,pos(e));
 if(pinch&&ptrs.size>=2){const[a,b]=[...ptrs.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),c=[(a[0]+b[0])/2,(a[1]+b[1])/2],v=pinch.v;
  const z=Math.min(4,Math.max(.1,v.z*d/pinch.d));const wx=(pinch.c[0]-v.x)/v.z,wy=(pinch.c[1]-v.y)/v.z;M.v.z=z;M.v.x=c[0]-wx*z;M.v.y=c[1]-wy*z;M.v.set=1;return mark()}
 if(!op)return;const s=pos(e),w=toW(...s);
 if(op.kind==='pan'){if(Math.hypot(s[0]-op.s[0],s[1]-op.s[1])>4)op.moved=true;M.v.x=op.v.x+s[0]-op.s[0];M.v.y=op.v.y+s[1]-op.s[1];M.v.set=1;return mark()}
 if(op.kind==='move'){const dx=w[0]-op.last[0],dy=w[1]-op.last[1];if(!op.moved&&Math.hypot((w[0]-op.w[0])*V().z,(w[1]-op.w[1])*V().z)<5)return;
  if(!op.moved){snap();op.moved=true}op.last=w;[...sel].map(byId).filter(Boolean).forEach(el=>{if(el.pts){if(el.type==='draw'||((!el.b0||!sel.has(el.b0))||(!el.b1||!sel.has(el.b1))))el.pts=el.pts.map(([x,y])=>[x+dx,y+dy]);if(el.mids)el.mids=el.mids.map(([x,y])=>[x+dx,y+dy])}else{el.x+=dx;el.y+=dy}});return mark()}
 if(op.kind==='marq'){op.b=w;const x0=Math.min(op.a[0],w[0]),y0=Math.min(op.a[1],w[1]),x1=Math.max(op.a[0],w[0]),y1=Math.max(op.a[1],w[1]);sel=new Set(M.els.filter(el=>{if(!visible(el))return false;const b=nb(el);return b.x>=x0&&b.y>=y0&&b.x+b.w<=x1&&b.y+b.h<=y1}).map(el=>el.id));return mark()}
 if(op.kind==='erase')return eraseAt(w);
 if(op.kind==='draw'){const p=op.el.pts,l=p[p.length-1];if(Math.hypot(w[0]-l[0],w[1]-l[1])*V().z>2)p.push(w);return mark()}
 if(op.kind==='line'){let t=w;if(e.shiftKey){const a=op.el.pts[0],an=Math.round(Math.atan2(w[1]-a[1],w[0]-a[0])/(Math.PI/12))*(Math.PI/12),L=Math.hypot(w[0]-a[0],w[1]-a[1]);t=[a[0]+Math.cos(an)*L,a[1]+Math.sin(an)*L]}op.el.pts[1]=t;
  if(op.el.type==='arrow'){const sh=shapeAt(w,op.el.b0);op.hot=sh?sh.id:null}return mark()}
 if(op.kind==='shape'){const el=op.el;let dx=w[0]-op.a[0],dy=w[1]-op.a[1];if(e.shiftKey){const m=Math.max(Math.abs(dx),Math.abs(dy));dx=Math.sign(dx||1)*m;dy=Math.sign(dy||1)*m}el.w=dx;el.h=dy;return mark()}
 if(op.kind==='mid'){op.el.mids[op.i]=w;op.moved=true;return mark()}
 if(op.kind==='pt'){const el=op.el,i=+op.k[1];if(i===0&&el.b0){el.pts[1]=end(el,1);delete el.b0}if(i===1&&el.b1){el.pts[0]=end(el,0);delete el.b1}if(el.auto)delete el.auto;el.pts[i]=w;
  if(el.type==='arrow'){const sh=shapeAt(w,i?el.b0:el.b1);op.hot=sh?sh.id:null}return mark()}
 if(op.kind==='rs'){const el=op.el,o=op.orig,b=nb(o),k=op.k;let x0=b.x,y0=b.y,x1=b.x+b.w,y1=b.y+b.h;if(k.includes('w'))x0=Math.min(w[0],x1-10);else x1=Math.max(w[0],x0+10);if(k.includes('n'))y0=Math.min(w[1],y1-10);else y1=Math.max(w[1],y0+10);
  if(el.type==='draw'){const sx=(x1-x0)/(b.w||1),sy=(y1-y0)/(b.h||1);el.pts=o.pts.map(([x,y])=>[x0+(x-b.x)*sx,y0+(y-b.y)*sy])}
  else if(el.type==='text'){const sc=(y1-y0)/(b.h||1);el.fs=Math.max(8,Math.round(o.fs*sc));measureText(el);el.x=k.includes('w')?x1-el.w:x0;el.y=k.includes('n')?y1-el.h:y0}
  else{el.x=x0;el.y=y0;el.w=x1-x0;el.h=y1-y0;if(el.ref)fitLabel(el)}return mark()}};
const up=e=>{const had=ptrs.has(e.pointerId);ptrs.delete(e.pointerId);if(pinch){if(ptrs.size<2)pinch=null;save();return}if(!had||!op)return;const o=op;op=null;const s=pos(e),w=toW(...s);
 cv.style.cursor=tool==='hand'?'grab':tool==='sel'?'default':tool==='text'?'text':'crosshair';
 if(o.kind==='pan'){save();if(o.tapEmpty&&!o.moved)tapCheck(s,w,null);return mark()}
 if(o.kind==='move'){if(o.moved)save();else tapCheck(s,w,o.tap);return ui()}
 if(o.kind==='marq')return ui();
 if(o.kind==='erase'){const L=[...o.hit].map(byId).filter(Boolean);L.forEach(x=>delete x.op);if(L.length)remove(L);return mark()}
 if(o.kind==='draw'){save();return mark()}
 if(o.kind==='line'){const el=o.el;if(Math.hypot((el.pts[1][0]-el.pts[0][0])*V().z,(el.pts[1][1]-el.pts[0][1])*V().z)<6&&!o.hot){M.els.pop();hist.pop();return mark()}
  if(el.type==='arrow'){const sh=shapeAt(w,el.b0);if(sh)el.b1=sh.id}save();sel=new Set([el.id]);setTool('sel');return ui()}
 if(o.kind==='shape'){const el=o.el;if(Math.abs(el.w)*V().z<6&&Math.abs(el.h)*V().z<6){el.w=el.type==='diamond'?140:160;el.h=el.type==='ellipse'?90:el.type==='diamond'?110:80;el.x-=el.w/2;el.y-=el.h/2}
  const b=nb(el);el.x=b.x;el.y=b.y;el.w=b.w;el.h=b.h;save();sel=new Set([el.id]);setTool('sel');return ui()}
 if(o.kind==='pt'){const el=o.el,i=+o.k[1];if(el.type==='arrow'){const sh=shapeAt(w,i?el.b0:el.b1);if(sh){if(i)el.b1=sh.id;else el.b0=sh.id}}save();return ui()}
 if(o.kind==='rs'){save();return ui()}
 if(o.kind==='mid'){if(o.moved)save();else{if(o.created){o.el.mids.splice(o.i,1);if(!o.el.mids.length)delete o.el.mids}hist.pop()}return ui()}};
const cancel=e=>{ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=null;if(op&&op.fresh){M.els=M.els.filter(x=>x!==op.el);if(op.snapped)hist.pop()}op=null;mark()};
const tapCheck=(s,w,t)=>{const n=Date.now();if(n-lastTap.t<350&&Math.hypot(s[0]-lastTap.x,s[1]-lastTap.y)<24){lastTap.t=0;return dbl(w)}lastTap={t:n,x:s[0],y:s[1]}};
const eraseAt=w=>{const t=topAt(w,10/V().z,e=>!e.auto);if(t&&!op.hit.has(t.id)){op.hit.add(t.id);t.op=.25;mark()}};
const wheel=e=>{e.preventDefault();const[sx,sy]=pos(e);if(e.ctrlKey||e.metaKey)zoomAt(Math.exp(-e.deltaY*.01),sx,sy);else{M.v.x-=e.deltaX;M.v.y-=e.deltaY;M.v.set=1;mark()}};
const zoomAt=(f,sx,sy)=>{const v=V(),z=Math.min(4,Math.max(.1,v.z*f)),wx=(sx-v.x)/v.z,wy=(sy-v.y)/v.z;v.z=z;v.x=sx-wx*z;v.y=sy-wy*z;v.set=1;save();mark()};
const fit=(L)=>{L=(L||M.els).filter(visible);if(!L.length||!W){M.v.x=W/2;M.v.y=H/3;M.v.z=1;mark();return}let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;L.forEach(e=>{const b=nb(e);x0=Math.min(x0,b.x);y0=Math.min(y0,b.y);x1=Math.max(x1,b.x+b.w);y1=Math.max(y1,b.y+b.h)});
 const pad=40,top=70,bot=sel.size?200:70,z=Math.min(1.4,Math.max(.1,Math.min((W-pad*2)/(x1-x0||1),(H-top-bot)/(y1-y0||1))));M.v.z=z;M.v.x=(W-(x1-x0)*z)/2-x0*z;M.v.y=top+((H-top-bot)-(y1-y0)*z)/2-y0*z;M.v.set=1;save();mark()};

/* ---------- edição de texto ---------- */
const dbl=w=>{const t=topAt(w,8/V().z);if(t&&t.ref){const r=refOf(t);if(r){sel=new Set([t.id]);ui();return r.s?window.Habits.editSteps(api,r.t,()=>{reorg(r.t);ui()},r.s.id):window.Habits.editSteps(api,r.t,()=>{reorg(r.t);ui()})}}
 if(t&&(t.type==='text'||['rect','diamond','ellipse'].includes(t.type)))return startEdit(t);if(!t)newText(w)};
const newText=w=>{snap();const st=M.style,fs0=Math.max(st.fs||20,Math.round(18/V().z)),el={id:uid(),type:'text',x:w[0],y:w[1]-fs0*.6,text:'',fs:fs0,stroke:st.stroke,seed:rnd32(),fresh:1};measureText(el);M.els.push(el);sel=new Set([el.id]);startEdit(el)};
const startEdit=el=>{editing=el;const ta=document.createElement('textarea');ta.className='medit';ta.value=el.text||'';const z=V().z,fs=(el.fs||20)*z;
 Object.assign(ta.style,{fontSize:fs+'px',lineHeight:1.25,fontFamily:FONT,color:ink(el.stroke||'#1e1e1e')});
 const place=()=>{if(el.type==='text'){const[sx,sy]=toS(el.x,el.y);Object.assign(ta.style,{left:sx+'px',top:sy+'px',width:Math.max(80,(el.w+24)*z)+'px',height:Math.max(fs*1.35,el.h*z+4)+'px',textAlign:'left'})}
  else{const b=nb(el),[sx,sy]=toS(b.x,b.y);Object.assign(ta.style,{left:sx+'px',top:(sy+b.h*z/2-fs*.9)+'px',width:b.w*z+'px',height:Math.max(fs*2.4,b.h*z/2)+'px',textAlign:'center'})}};
 place();$('mwrap').appendChild(ta);if(!el.fresh)snap();ta.focus();ta.select();
 ta.oninput=()=>{if(el.type==='text'){el.text=ta.value;measureText(el);place()}else{el.text=ta.value;mark()}};
 ta.onkeydown=e=>{if(e.key==='Escape'||(e.key==='Enter'&&(e.ctrlKey||e.metaKey))){e.preventDefault();ta.blur()}e.stopPropagation()};
 ta.onblur=commitEdit;editing.ta=ta;mark()};
const commitEdit=()=>{const el=editing;if(!el)return;const ta=el.ta;editing=null;delete el.ta;el.text=ta.value.replace(/\s+$/,'');ta.remove();
 if(el.type==='text'){if(!el.text){M.els=M.els.filter(x=>x!==el);sel.delete(el.id);if(el.fresh)hist.pop()}else measureText(el)}delete el.fresh;save();setTool('sel');ui()};

/* ---------- teclado ---------- */
const key=e=>{if(!$('v-mapa').classList.contains('on')||editing)return;const tg=e.target;if(tg&&(tg.tagName==='INPUT'||tg.tagName==='TEXTAREA'||tg.tagName==='SELECT'))return;if(document.querySelector('.mask.on'))return;
 const k=e.key.toLowerCase();
 if((e.ctrlKey||e.metaKey)&&k==='z'){e.preventDefault();return e.shiftKey?redo():undo()}
 if((e.ctrlKey||e.metaKey)&&k==='y'){e.preventDefault();return redo()}
 if((e.ctrlKey||e.metaKey)&&k==='d'){e.preventDefault();return act('dup',[...sel].map(byId).filter(Boolean))}
 if((e.ctrlKey||e.metaKey)&&k==='a'){e.preventDefault();sel=new Set(M.els.filter(visible).map(x=>x.id));return ui()}
 if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(k==='delete'||k==='backspace'){if(sel.size){e.preventDefault();remove([...sel].map(byId).filter(Boolean))}return}
 if(k==='escape'){sel.clear();setTool('sel');return}
 if(k==='enter'&&sel.size===1){const t=byId([...sel][0]);if(t){e.preventDefault();dbl(ctr(t))}return}
 if(e.key.startsWith('Arrow')&&sel.size){e.preventDefault();snap();const d=e.shiftKey?20:2,dx=k==='arrowleft'?-d:k==='arrowright'?d:0,dy=k==='arrowup'?-d:k==='arrowdown'?d:0;[...sel].map(byId).forEach(el=>{if(el.mids)el.mids=el.mids.map(([x,y])=>[x+dx,y+dy]);if(el.pts)el.pts=el.pts.map(([x,y])=>[x+dx,y+dy]);else{el.x+=dx;el.y+=dy}});save();return mark()}
 if(KEYS[k]){setTool(KEYS[k])}};

/* ---------- menus ---------- */
const habMenu=()=>{const hs=(S.habits||[]).filter(h=>!h.archived),tk=h=>S.tasks.find(t=>t.habitId===h.id);
 api.modal(`<h3>Hábitos no mapa</h3><p class="meta">Só a tarefa ligada a cada hábito aparece aqui, com as etapas em sequência.</p>
 ${hs.length?`<div class="mhl">${hs.map(h=>{const t=tk(h);return `<div class="mhi" style="--c:${h.col}"><i></i><span><b>${esc(h.n)}</b><small>${t?`${(t.steps||[]).length} etapas`:'Sem tarefa ligada'}</small></span>${t?`<button class="chip" data-go="${h.id}">Ver</button><button class="chip" data-st="${h.id}">Etapas</button><button class="chip" data-un="${h.id}" title="Desligar">✕</button>`:`<button class="chip mln" data-ln="${h.id}">Ligar</button>`}</div>`}).join('')}</div>`:'<p>Você ainda não tem hábitos. Crie um na aba Hábitos.</p>'}
 ${filterH?'<button class="wide" id="mh-all">Mostrar todos os hábitos</button>':''}
 <div class="row">${hs.length?'':'<button id="mh-new" class="pri">Criar hábito</button>'}<button id="mh-x">Fechar</button></div>`);
 $('mh-x').onclick=api.close;if($('mh-new'))$('mh-new').onclick=()=>{api.close();api.go('habitos')};if($('mh-all'))$('mh-all').onclick=()=>{filterH='';$('mhabt').textContent='Hábitos';api.close();fit()};
 document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{api.close();focusHabit(b.dataset.go)});
 document.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{const t=tk(habit(b.dataset.st));window.Habits.editSteps(api,t,()=>{reorg(t);focusHabit(t.habitId)})});
 document.querySelectorAll('[data-ln]').forEach(b=>b.onclick=()=>{const h=habit(b.dataset.ln),done=t=>{api.close();sync();focusHabit(t.habitId);api.toast('"'+h.n+'" ligado. Toque na caixa e use + Etapa.')};
  if(window.Habits&&window.Habits.linkTask)return window.Habits.linkTask(api,h,done);
  let t=S.tasks.find(x=>x.habitId===h.id);if(!t){t={id:uid(),t:h.n,done:false,pomos:0,at:Date.now(),steps:[],habitId:h.id};S.tasks.push(t)}save();api.refreshTasks?.();done(t);api.toast('Ligado! Feche e abra o app para atualizar tudo.')});
 document.querySelectorAll('[data-un]').forEach(b=>b.onclick=()=>{const h=habit(b.dataset.un),t=tk(h);api.modal(`<h3>Desligar "${esc(h.n)}"?</h3><p>A tarefa continua na lista de Tarefas, mas sai do mapa e não volta mais sozinha todo dia. As etapas são mantidas.</p><div class="row"><button id="mu-x">Cancelar</button><button class="pri" id="mu-ok">Desligar</button></div>`);
  $('mu-x').onclick=habMenu;$('mu-ok').onclick=()=>{t.unHabit=t.habitId;delete t.habitId;sync();save();api.refreshTasks?.();api.close();if(filterH===h.id){filterH='';$('mhabt').textContent='Hábitos'}fit();api.toast('Tarefa desligada do hábito')}})};
const focusHabit=hid=>{filterH=hid;const h=habit(hid);$('mhabt').textContent=h?h.n:'Hábitos';sel.clear();sync();setTimeout(()=>fit(),0);ui()};
const menu=()=>{api.modal(`<h3>Mapa</h3><div class="mmenu">
 <button id="mm-fit">Ajustar à tela</button>
 <button id="mm-org">Organizar etapas em coluna</button>
 <button id="mm-grid">${M.grid?'Esconder':'Mostrar'} grade</button>
 <button id="mm-png">Salvar imagem (PNG)</button>
 <button id="mm-clr">Apagar desenhos livres</button></div>
 <p class="meta">Atalhos: V selecionar, H mover, R caixa, D losango, O elipse, A seta, L linha, P lápis, T texto, E borracha. Dois toques edita o texto. Na seta selecionada, arraste a bolinha do meio para fazer curva. Dois dedos dão zoom.</p><div class="row"><button id="mm-x" class="pri">Fechar</button></div>`);
 $('mm-x').onclick=api.close;$('mm-fit').onclick=()=>{api.close();fit()};$('mm-grid').onclick=()=>{M.grid=!M.grid;save();api.close();mark()};
 $('mm-org').onclick=()=>{snap();let x=0;hTasks().forEach(t=>{const mw=org(t,x,0);x+=mw+130});save();api.close();fit()};
 $('mm-png').onclick=()=>{api.close();png()};
 $('mm-clr').onclick=()=>{const n=M.els.filter(e=>!e.ref&&!e.auto).length;if(!n){api.close();return api.toast('Não há desenhos livres')}snap();M.els=M.els.filter(e=>e.ref||e.auto);sel.clear();save();api.close();ui();api.toast(n+' desenhos apagados',()=>undo())}};
const png=()=>{const L=M.els.filter(visible);if(!L.length)return api.toast('Mapa vazio');let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;L.forEach(e=>{const b=nb(e);x0=Math.min(x0,b.x);y0=Math.min(y0,b.y);x1=Math.max(x1,b.x+b.w);y1=Math.max(y1,b.y+b.h)});
 const pad=30,sc=2,c=document.createElement('canvas');c.width=Math.min(8000,(x1-x0+pad*2)*sc);c.height=Math.min(8000,(y1-y0+pad*2)*sc);const old=ctx;ctx=c.getContext('2d');ctx.fillStyle=isDark()?'#121212':'#fff';ctx.fillRect(0,0,c.width,c.height);ctx.setTransform(sc,0,0,sc,(pad-x0)*sc,(pad-y0)*sc);L.forEach(drawEl);ctx=old;
 c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='mapa-foco.png';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);api.toast('Imagem salva')})};

/* ---------- público ---------- */
const init=s=>{if(!s.map||!Array.isArray(s.map.els))s.map={els:[],v:{x:0,y:0,z:1}};if(!s.map.v)s.map.v={x:0,y:0,z:1};s.map.style=Object.assign({stroke:'#1e1e1e',bg:'transparent',fill:'hachure',sw:1,dash:0,fs:20},s.map.style||{})};
window.Mapa={init,
 open(a){api=a;S=a.S;init(S);M=S.map;if(!wired){build();wired=true;setTool('sel')}resize();sync();if(!M.v.set)fit();ui()},
 hide(){if(editing)commitEdit();op=null;ptrs.clear();pinch=null},
 focusHabit(hid){filterH=hid;if(M){focusHabit(hid)}else setTimeout(()=>M&&focusHabit(hid),50)}};
})();
