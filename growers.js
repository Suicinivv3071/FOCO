/*! Foco — © 2026 Vini (github.com/Suicinivv3071). Todos os direitos reservados. Proibido copiar, alterar ou redistribuir sem autorização por escrito. Veja LICENSE. */
/* Variedades do relógio de foco. Cada uma desenha a cena (viewBox 0 0 200 200, chão em y≈158) para o progresso p de 0 a 1. */
(()=>{
const c=x=>Math.max(0,Math.min(1,x));
const at=(p,th,svg,d=.06)=>{const a=c((p-th)/d);return a>0?`<g opacity="${a.toFixed(2)}">${svg}</g>`:''};
const sc=(p,th,cx,cy,svg,d=.1)=>{const s=c((p-th)/d);return s>0?`<g transform="translate(${cx} ${cy}) scale(${s.toFixed(3)}) translate(${-cx} ${-cy})">${svg}</g>`:''};
const end=(p,svg)=>p>=.999?svg:'';
const sparkle=(pts)=>pts.map(([x,y])=>`<path d="M${x} ${y-6}l1.6 4.4 4.4 1.6-4.4 1.6-1.6 4.4-1.6-4.4-4.4-1.6 4.4-1.6z" fill="#fff6b0"/>`).join('');
const grass='<rect x="0" y="156" width="200" height="50" fill="#5fae4e"/><path d="M0 156h200" stroke="#4a9a3c" stroke-width="3"/>';
const sand='<rect x="0" y="156" width="200" height="50" fill="#e6c27a"/>';
const pot=(col='#c8642f',rim='#dc7a42')=>`<ellipse cx="100" cy="158" rx="34" ry="3" fill="rgba(0,0,0,.18)"/><path d="M72 132h56l-6 26h-44z" fill="${col}"/><path d="M72 132h10l4 26h-8z" fill="#fff" opacity=".18"/><path d="M118 132h10l-6 26h-8z" fill="#000" opacity=".12"/><rect x="68" y="126" width="64" height="9" rx="3" fill="${rim}"/><rect x="68" y="126" width="64" height="2.6" rx="1.3" fill="#fff" opacity=".22"/><ellipse cx="100" cy="127" rx="28" ry="3" fill="#5a3418"/><circle cx="88" cy="127" r=".9" fill="#7a4a2a"/><circle cx="110" cy="126.6" r="1" fill="#7a4a2a"/><path d="M78 145h44" stroke="rgba(0,0,0,.12)" stroke-width="1.6"/><path d="M80 149l3 -3 3 3 3 -3 3 3 3 -3 3 3 3 -3 3 3 3 -3 3 3 3 -3 3 3" stroke="rgba(255,255,255,.2)" stroke-width="1" fill="none"/>`;
const leaf=(x,y,d,s,col='#3f9a4a')=>`<path d="M${x} ${y}q${d*14*s} ${-11*s} ${d*28*s} ${-4*s}q${-d*11*s} ${13*s} ${-d*28*s} ${4*s}Z" fill="${col}"/><path d="M${x} ${y}q${d*14*s} ${-11*s} ${d*28*s} ${-4*s}q${-d*14*s} ${1*s} ${-d*28*s} ${4*s}Z" fill="#fff" opacity=".16"/><path d="M${x} ${y}q${d*12*s} ${-4*s} ${d*24*s} ${-3.6*s}" stroke="rgba(0,0,0,.22)" stroke-width="1" fill="none"/><path d="M${x+d*9*s} ${y-2.2*s}l${d*4*s} ${-3*s}M${x+d*15*s} ${y-3.2*s}l${d*4*s} ${-2.6*s}M${x+d*10*s} ${y-1.6*s}l${d*4*s} ${2*s}" stroke="rgba(0,0,0,.14)" stroke-width=".7"/>`;
/* planta em vaso genérica: retorna {g, top} */
const stemPlant=(p,max=72,nLeaves=4,col='#3f9a4a')=>{const h=4+c(p/.75)*max,top=127-h;let g=`<path d="M100 127Q95 ${127-h*.5} 100 ${top}" stroke="${col}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
 if(p<.12){const k=1-p/.12;g+=`<ellipse cx="100" cy="126" rx="4" ry="2.6" fill="#a0703f" opacity="${k.toFixed(2)}"/><path d="M100 ${top+1}q-6 -5 -9 -1q4 3 9 1zM100 ${top+1}q6 -5 9 -1q-4 3 -9 1z" fill="#7cc25a"/>`}
 for(let i=0;i<nLeaves;i++){const th=.08+i*.14,s=c((p-th)/.12);if(s>0){const d=i%2?1:-1;g+=leaf(100+d,127-h*(.25+i*.17),d,s,col)}}return{g,top}};
const tomato=(x,y,s,r)=>{const col=r<.5?mix('#7cbf4f','#f39a2b',r*2):mix('#f39a2b','#e5321f',r*2-1);return `<circle cx="${x}" cy="${y}" r="${8*s}" fill="${col}"/><circle cx="${x-3*s}" cy="${y-3*s}" r="${2.2*s}" fill="#fff" opacity=".4"/><path d="M${x-4*s} ${y-7*s}l4 2 4-2-2-2z" fill="#2f7d32"/>`};
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>'#'+hx(a).map((v,i)=>Math.round(v+(hx(b)[i]-v)*t).toString(16).padStart(2,'0')).join('');
const R=(seed)=>{let s=seed;return()=>(s=s*16807%2147483647)/2147483647};

const G={};
G.tomate={n:'Tomateiro',d:p=>{const{g,top}=stemPlant(p,70,5);let f='';[[86,top+26],[114,top+16],[96,top+6]].forEach(([x,y],i)=>{const th=.55+i*.08;if(p>th){const r=c((p-.8)/.2);f+=p<.72+i*.04?`<circle cx="${x}" cy="${y}" r="3" fill="#ffd23f"/>`:tomato(x,y,c((p-th)/.15)+.2,r)}});
 return grass+`<g class="sway">${g}${f}</g>`+pot()+end(p,sparkle([[70,60],[134,48]]))}};
G.girassol={n:'Girassol',d:p=>{const{g,top}=stemPlant(p,80,4);let f='';const o=c((p-.7)/.22);
 if(p>.55&&o<=0)f=`<ellipse cx="100" cy="${top}" rx="7" ry="9" fill="#5a9a3a"/>`;
 if(o>0){for(let i=0;i<14;i++)f+=`<ellipse cx="100" cy="${top-13*o}" rx="${4.5*o}" ry="${11*o}" fill="${i%2?'#f6c21b':'#ffd84a'}" transform="rotate(${i*360/14} 100 ${top})"/>`;f+=`<circle cx="100" cy="${top}" r="${9*o}" fill="#7a4a1d"/>`;if(p>.95)for(let i=0;i<8;i++)f+=`<circle cx="${100+Math.cos(i)*4}" cy="${top+Math.sin(i)*4}" r="1" fill="#3a2410"/>`}
 return grass+`<g class="sway">${g}${f}</g>`+pot()+end(p,sparkle([[60,50],[140,60]]))}};
G.rosa={n:'Roseira',d:p=>{const{g,top}=stemPlant(p,66,4,'#3a8a40');let f='';const o=c((p-.62)/.35);
 for(let i=0;i<3;i++)if(p>.2+i*.15)f+=`<path d="M${100+(i%2?2:-2)} ${127-(i+1)*16}l${i%2?5:-5} -2" stroke="#2c6a30" stroke-width="2"/>`;
 if(p>.5){f+=`<ellipse cx="100" cy="${top}" rx="${5+o*6}" ry="${8+o*3}" fill="#c9184a"/>`;if(o>.3)f+=`<path d="M${100-9*o} ${top-2}q${9*o} ${-12*o} ${18*o} 0q${-9*o} ${8*o} ${-18*o} 0z" fill="#e5385f"/>`;if(o>.6)f+=`<path d="M${100-12*o} ${top+3}q${12*o} ${10*o} ${24*o} 0" fill="#a4133c"/><circle cx="100" cy="${top-3}" r="${3*o}" fill="#ff8fab"/>`;f+=`<path d="M94 ${top+7}l6-3 6 3" stroke="#3a8a40" stroke-width="3" fill="none"/>`}
 return grass+`<g class="sway">${g}${f}</g>`+pot('#7b5cc9','#9378d8')+end(p,sparkle([[64,58],[138,52]]))}};
G.cerejeira={n:'Cerejeira',d:p=>{const h=c(p/.45),r=R(5);let g=grass+`<path d="M96 158q-2 ${-40*h} 4 ${-70*h}l4 0q4 ${30*h} 2 ${70*h}z" fill="#6b4226"/>`;
 if(p>.25)g+=`<path d="M100 ${158-50*h}q-20 -10 -34 -22" stroke="#6b4226" stroke-width="${4*c((p-.25)/.1)}" fill="none" stroke-linecap="round"/>`;
 if(p>.32)g+=`<path d="M102 ${158-56*h}q18 -8 32 -24" stroke="#6b4226" stroke-width="${4*c((p-.32)/.1)}" fill="none" stroke-linecap="round"/>`;
 const n=Math.floor(c((p-.4)/.6)*34);for(let i=0;i<34;i++){const x=56+r()*88,y=44+r()*52,s=4+r()*5;if(i<n)g+=`<circle cx="${x}" cy="${y}" r="${s}" fill="${i%3?'#f7a3c6':'#fbc4dc'}"/>`}
 if(p>.9)for(let i=0;i<6;i++)g+=`<circle cx="${60+r()*80}" cy="${120+r()*34}" r="2" fill="#f7a3c6"/>`;return g+end(p,sparkle([[52,40],[148,44]]))}};
G.macieira={n:'Macieira',d:p=>{const h=c(p/.35),r=R(9);let g=grass+`<rect x="95" y="${158-60*h}" width="10" height="${60*h}" rx="3" fill="#7a4a2a"/>`;
 const cr=c((p-.25)/.35);if(cr>0)[[100,68,30],[76,82,20],[124,82,20],[88,58,18],[114,58,18]].forEach(([x,y,s])=>g+=`<circle cx="${x}" cy="${y}" r="${s*cr}" fill="#3f9a4a"/>`),g+=`<circle cx="92" cy="62" r="${10*cr}" fill="#5cb85c"/>`;
 const n=Math.floor(c((p-.6)/.4)*9);for(let i=0;i<9;i++){const x=72+r()*56,y=56+r()*36;if(i<n)g+=`<circle cx="${x}" cy="${y}" r="4.5" fill="#e5321f"/><path d="M${x} ${y-4}l1 -3" stroke="#5a3418" stroke-width="1.4"/>`}
 if(p>=.999)g+=`<circle cx="70" cy="152" r="4.5" fill="#e5321f"/><circle cx="132" cy="154" r="4.5" fill="#e5321f"/>`;return g}};
G.cacto={n:'Cacto',d:p=>{const h=c(p/.5)*62;let g=sand+`<rect x="92" y="${127-h}" width="16" height="${h+2}" rx="8" fill="#3f9a4a"/><path d="M100 ${131-h}v${h}" stroke="#2c7a37" stroke-width="2"/>`;
 const a1=c((p-.4)/.2),a2=c((p-.55)/.2);if(a1>0)g+=`<path d="M92 100h-10v${-18*a1}" stroke="#3f9a4a" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
 if(a2>0)g+=`<path d="M108 90h10v${-16*a2}" stroke="#3f9a4a" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
 if(p>.7)for(let i=0;i<6;i++)g+=`<path d="M${i%2?108:92} ${120-i*9}l${i%2?4:-4} -2" stroke="#e6f2d0" stroke-width="1.2"/>`;
 g+=sc(p,.85,100,125-h,`<g>${[0,72,144,216,288].map(a=>`<ellipse cx="100" cy="${118-h}" rx="3.5" ry="7" fill="#ff6fa8" transform="rotate(${a} 100 ${125-h})"/>`).join('')}<circle cx="100" cy="${125-h}" r="3" fill="#ffd23f"/></g>`);
 return g+pot('#e6c27a','#f0d49a')+end(p,sparkle([[64,56],[138,50]]))}};
G.bonsai={n:'Bonsai',d:p=>{let g=`<rect x="0" y="156" width="200" height="50" fill="rgba(0,0,0,.12)"/><path d="M100 140C92 120 120 112 104 96S82 80 96 66" stroke="#6b4226" stroke-width="8" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${(1-c(p/.5)).toFixed(3)}"/>`;
 g+=sc(p,.4,110,100,'<path d="M106 98q16-6 26-2" stroke="#6b4226" stroke-width="4" fill="none" stroke-linecap="round"/>');
 [[.5,124,90,18],[.62,84,78,16],[.74,98,58,20],[.86,132,70,12]].forEach(([th,x,y,s])=>g+=sc(p,th,x,y,`<ellipse cx="${x}" cy="${y}" rx="${s}" ry="${s*.6}" fill="#3f8a46"/><ellipse cx="${x-4}" cy="${y-3}" rx="${s*.6}" ry="${s*.35}" fill="#5cb85c"/>`));
 return g+`<path d="M66 140h68l-6 14h-56z" fill="#3d3a38"/><rect x="62" y="136" width="76" height="6" rx="2" fill="#57534f"/>`+end(p,sparkle([[60,46],[146,48]]))}};
G.cogumelos={n:'Cogumelos',d:p=>{let g=grass+'<rect x="40" y="142" width="120" height="18" rx="9" fill="#7a4a2a"/><circle cx="44" cy="151" r="8" fill="#a06a42"/><circle cx="44" cy="151" r="4" fill="#7a4a2a"/>';
 [[.05,70,20,'#e5321f'],[.22,100,30,'#e5321f'],[.4,128,18,'#f39a2b'],[.58,86,14,'#d9407a'],[.74,116,12,'#7b5cc9']].forEach(([th,x,s,col])=>{const k=c((p-th)/.16);if(k<=0)return;const y=142,hh=s*1.2*k;g+=`<rect x="${x-s*.22}" y="${y-hh}" width="${s*.44}" height="${hh}" rx="3" fill="#f4efd6"/><path d="M${x-s*k} ${y-hh+2}a${s*k} ${s*.75*k} 0 0 1 ${2*s*k} 0z" fill="${col}"/><circle cx="${x-s*.4*k}" cy="${y-hh-s*.3*k}" r="${2.2*k}" fill="#fff"/><circle cx="${x+s*.3*k}" cy="${y-hh-s*.45*k}" r="${1.8*k}" fill="#fff"/>`});
 if(p>.9)for(let i=0;i<7;i++)g+=`<circle cx="${60+i*13}" cy="${70+(i%3)*14}" r="2" fill="#fff6b0" opacity=".9"/>`;return g}};
G.pc={a:1,n:'Pessoa no PC',d:p=>{let g='<rect x="0" y="156" width="200" height="50" fill="#a07a55"/><rect x="40" y="118" width="120" height="6" fill="#7a5a3a"/><rect x="48" y="124" width="5" height="34" fill="#7a5a3a"/><rect x="147" y="124" width="5" height="34" fill="#7a5a3a"/>';
 g+='<rect x="86" y="72" width="62" height="42" rx="3" fill="#2a2f57"/><rect x="113" y="114" width="8" height="4" fill="#555"/>';
 const lines=Math.floor(p*9);for(let i=0;i<lines&&i<7;i++){const w=10+((i*37)%30);g+=`<rect x="${92+(i%3)*3}" y="${77+i*5}" width="${w}" height="2.5" rx="1" fill="${['#8fb0ff','#ffd23f','#7cd67c','#ff8fab'][i%4]}"/>`}
 g+=`<rect x="90" y="108" width="54" height="3" fill="#444"/><rect x="90" y="108" width="${54*p}" height="3" fill="#7cd67c"/>`;
 const t=Date.now()/180,typing=p<.999?Math.sin(t)*1.5:0;
 g+='<rect x="56" y="122" width="26" height="6" rx="2" fill="#3d3a38"/><rect x="66" y="128" width="4" height="30" fill="#3d3a38"/><rect x="56" y="88" width="6" height="36" rx="3" fill="#3d3a38"/>';
 g+=`<path d="M62 116l2-26q2-8 10-8h4q8 0 9 8l1 26z" fill="#e8432e"/><circle cx="76" cy="72" r="9" fill="#f1c7a3"/><path d="M67 70q1-12 11-11q8 1 7 10q-6-5-18 1z" fill="#3a2410"/>`;
 g+=p>=.999?'<path d="M66 92l-8-24M86 92l8-24" stroke="#f1c7a3" stroke-width="5" stroke-linecap="round"/><path d="M104 88l8 8 16-18" stroke="#7cd67c" stroke-width="5" fill="none" stroke-linecap="round"/>':`<path d="M84 96q10 ${8+typing} 22 ${14+typing}" stroke="#f1c7a3" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="98" y="112" width="26" height="5" rx="1.5" fill="#57534f"/>`;
 g+=at(p,.3,'<rect x="132" y="104" width="9" height="12" rx="2" fill="#fff"/><path d="M141 107h3v6h-3" stroke="#fff" stroke-width="1.5" fill="none"/>')+(p>.3&&p<.999?'<path d="M135 100q-2-4 1-7M139 100q-2-4 1-7" stroke="#fff" stroke-width="1.2" opacity=".6" fill="none"/>':'');
 return g+end(p,sparkle([[60,46],[150,52]]))}};
G.bolo={n:'Bolo',d:p=>{let g='<rect x="0" y="156" width="200" height="50" fill="#f4efd6"/><ellipse cx="100" cy="152" rx="56" ry="7" fill="#fff" stroke="#ddd"/>';
 g+=sc(p,.06,100,150,'<rect x="54" y="122" width="92" height="28" rx="6" fill="#8b4a2b"/>')+sc(p,.28,100,122,'<rect x="64" y="98" width="72" height="24" rx="6" fill="#f7a3c6"/>')+sc(p,.48,100,98,'<rect x="74" y="78" width="52" height="20" rx="6" fill="#fff3d6"/>');
 g+=at(p,.64,'<path d="M54 126q6 8 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0M64 102q6 7 12 0t12 0 12 0 12 0 12 0 12 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>');
 g+=at(p,.76,'<circle cx="86" cy="76" r="4" fill="#e5321f"/><circle cx="114" cy="76" r="4" fill="#e5321f"/>')+at(p,.86,'<rect x="96" y="58" width="4" height="20" fill="#8fb0ff"/><rect x="104" y="60" width="4" height="18" fill="#ffd23f"/>');
 return g+end(p,'<path d="M98 58q-3-6 0-10q3 4 0 10zM106 60q-3-6 0-10q3 4 0 10z" fill="#f39a2b"/>'+sparkle([[56,62],[144,60]]))}};
G.boneco={a:1,n:'Boneco de neve',d:p=>{let g='<rect x="0" y="150" width="200" height="56" fill="#f4f7ff"/>';const r=R(4);
  g+=sc(p,.02,100,154,'<circle cx="100" cy="132" r="24" fill="#fff" stroke="#cfd8ea" stroke-width="2"/>',.25)+sc(p,.3,100,110,'<circle cx="100" cy="96" r="17" fill="#fff" stroke="#cfd8ea" stroke-width="2"/>',.22)+sc(p,.54,100,80,'<circle cx="100" cy="68" r="13" fill="#fff" stroke="#cfd8ea" stroke-width="2"/>',.16);
 g+=at(p,.72,'<circle cx="95" cy="65" r="1.8" fill="#222"/><circle cx="105" cy="65" r="1.8" fill="#222"/><path d="M100 69l12 3-12 2z" fill="#f39a2b"/><circle cx="100" cy="92" r="2" fill="#222"/><circle cx="100" cy="100" r="2" fill="#222"/>');
 g+=at(p,.8,'<path d="M83 94l-20-12M117 94l20-12" stroke="#6b4226" stroke-width="3" stroke-linecap="round"/>')+at(p,.88,'<path d="M86 80q14 6 28 0v6q-14 6-28 0z" fill="#e8432e"/><rect x="104" y="84" width="7" height="16" fill="#e8432e"/>')+at(p,.94,'<rect x="88" y="52" width="24" height="4" fill="#222"/><rect x="92" y="36" width="16" height="17" fill="#222"/>');
 return g+end(p,sparkle([[60,50],[146,56]]))}};
G.barco={a:1,n:'Barco à vela',d:p=>{let g='<rect x="0" y="134" width="200" height="72" fill="#2f63c9"/>';const w=Date.now()/600;for(let i=0;i<4;i++)g+=`<path d="M${20+i*44+Math.sin(w+i)*4} ${146+(i%2)*8}q6-4 12 0" stroke="#bfe8ff" stroke-width="2" fill="none"/>`;
 const b=Math.sin(w)*1.5;let s=at(p,.06,'<path d="M60 128h80l-12 16h-56z" fill="#7a4a2a"/><path d="M62 132h76" stroke="#5a3418" stroke-width="2"/>')+at(p,.26,'<rect x="98" y="54" width="4" height="74" fill="#5a3418"/>');
 const sl=c((p-.38)/.34);if(sl>0)s+=`<path d="M102 ${124-64*sl}v${64*sl}h${34*sl}z" fill="#fff"/><path d="M98 ${124-50*sl}v${50*sl}h${-26*sl}z" fill="#f4efd6"/>`;
 s+=at(p,.8,'<path d="M102 54h14l-4 4 4 4h-14z" fill="#e8432e"/>');
 return g+`<g transform="translate(0 ${b.toFixed(1)})">${s}</g>`+end(p,'<path d="M50 60q5-5 10 0q5-5 10 0M140 46q4-4 8 0q4-4 8 0" stroke="#fff" stroke-width="2" fill="none"/>'+sparkle([[60,90],[150,80]]))}};
G.pintura={n:'Pintura',d:p=>{let g='<rect x="0" y="156" width="200" height="50" fill="#a07a55"/><path d="M70 158l20-110M130 158l-20-110M100 158V140" stroke="#6b4226" stroke-width="4"/><rect x="62" y="132" width="76" height="5" fill="#6b4226"/>';
 g+='<rect x="64" y="56" width="72" height="76" fill="#fff" stroke="#ddd"/>';
 g+=at(p,.12,'<rect x="66" y="58" width="68" height="44" fill="#bfe8ff"/>')+at(p,.28,'<circle cx="118" cy="72" r="7" fill="#ffd23f"/>')+at(p,.42,'<path d="M66 102l18-22 14 14 14-20 22 28z" fill="#7b8fa8"/>')+at(p,.56,'<rect x="66" y="100" width="68" height="30" fill="#7cd67c"/>')+at(p,.7,'<rect x="80" y="96" width="3" height="12" fill="#6b4226"/><circle cx="81.5" cy="94" r="6" fill="#3f9a4a"/>')+at(p,.82,'<rect x="104" y="104" width="16" height="12" fill="#e8432e"/><path d="M102 104l10-8 10 8z" fill="#8b2e1f"/>')+at(p,.94,'<path d="M114 126q4-3 8 0t8 0" stroke="#3d3a38" stroke-width="1.4" fill="none"/>');
 const bx=70+((p*7)%1)*56,by=60+((p*13)%1)*66;if(p<.999)g+=`<path d="M${bx} ${by}l26 -26" stroke="#7a4a2a" stroke-width="3"/><circle cx="${bx}" cy="${by}" r="2.5" fill="#e8432e"/>`;
 return g+end(p,sparkle([[52,50],[148,50]]))}};
G.livro={n:'Livro escrito',d:p=>{let g='<rect x="0" y="156" width="200" height="50" fill="#7a5a3a"/><path d="M40 146q30-10 60 0q30-10 60 0v-70q-30-10-60 0q-30-10-60 0z" fill="#fff" stroke="#ddd"/><path d="M100 76v70" stroke="#ccc" stroke-width="2"/>';
 const n=Math.floor(p*20);for(let i=0;i<n;i++){const left=i<10,k=i%10,x=left?48:108,w=36-((i*7)%10);g+=`<rect x="${x}" y="${82+k*6}" width="${w}" height="2" rx="1" fill="#555" opacity=".75"/>`}
 if(p<.999){const k=n%10,x=n<10?48+30:108+30;g+=`<path d="M${x} ${82+k*6}l18 -30q4 -6 6 0l-20 32z" fill="#f4efd6" stroke="#bbb"/>`}
 return g+end(p,'<path d="M126 132h20v18l-10-6-10 6z" fill="#e8432e"/>'+sparkle([[50,56],[150,58]]))}};
G.aquario={a:1,n:'Aquário',d:p=>{let g='<rect x="0" y="156" width="200" height="50" fill="#a07a55"/><rect x="52" y="70" width="96" height="86" rx="6" fill="rgba(255,255,255,.25)" stroke="#e9f4ff" stroke-width="3"/>';
 const wl=c(p/.4);if(wl>0)g+=`<rect x="54" y="${154-82*wl}" width="92" height="${82*wl}" fill="#4fa3e0" opacity=".8"/>`;
 g+=at(p,.44,'<path d="M54 154q20-10 46-4t46-2v6h-92z" fill="#e6c27a"/>')+at(p,.54,'<path d="M70 150q-6-20 2-36M74 150q8-16 0-30M130 150q-6-24 4-40" stroke="#3f9a4a" stroke-width="4" fill="none"/>');
 const t=Date.now()/900;[[.64,'#f39a2b',0],[.74,'#ffd23f',2],[.84,'#ff6fa8',4]].forEach(([th,col,o])=>{if(p>th){const x=80+Math.sin(t+o)*24,y=100+o*6+Math.cos(t*1.3+o)*4,dir=Math.cos(t+o)>0?1:-1;g+=`<g transform="translate(${x} ${y}) scale(${dir} 1)"><ellipse cx="0" cy="0" rx="9" ry="6" fill="${col}"/><path d="M-8 0l-7-5v10z" fill="${col}"/><circle cx="4" cy="-1" r="1.4" fill="#222"/></g>`}});
 g+=at(p,.92,'<circle cx="120" cy="100" r="2.5" fill="none" stroke="#fff"/><circle cx="124" cy="90" r="2" fill="none" stroke="#fff"/><circle cx="121" cy="80" r="1.5" fill="none" stroke="#fff"/>');
 return g+end(p,'<rect x="112" y="132" width="16" height="18" fill="#9a9590"/><path d="M112 132l8-8 8 8z" fill="#8b2e1f"/>'+sparkle([[46,54],[154,54]]))}};
G.montanha={n:'Escalada',d:p=>{let g='<path d="M10 158L80 50l20 20 22-34 70 122z" fill="#7b8fa8"/><path d="M80 50l-14 22 14-6 8 10 12-6zM122 36l-12 18 12-4 10 8z" fill="#fff"/>'+grass.replace('y="156"','y="156"');
 const path=[[30,156],[52,130],[70,116],[86,96],[98,86],[108,72],[116,54],[122,38]];const k=p*(path.length-1),i=Math.min(path.length-2,Math.floor(k)),f=k-i,x=path[i][0]+(path[i+1][0]-path[i][0])*f,y=path[i][1]+(path[i+1][1]-path[i][1])*f;
 g+=`<polyline points="${path.map(q=>q.join(',')).join(' ')}" fill="none" stroke="#f4efd6" stroke-width="1.5" stroke-dasharray="3 3"/>`;
 g+=`<g transform="translate(${x} ${y})"><circle cx="0" cy="-14" r="4" fill="#f1c7a3"/><rect x="-3" y="-10" width="6" height="9" rx="2" fill="#e8432e"/><rect x="-6" y="-10" width="4" height="7" rx="1" fill="#f6c21b"/><path d="M-2 -1l-3 6M2 -1l3 6" stroke="#2a2f57" stroke-width="2"/></g>`;
 return g+end(p,'<path d="M122 38V18" stroke="#555" stroke-width="2"/><path d="M122 18h14l-4 4 4 4h-14z" fill="#e8432e"/>'+sparkle([[60,50],[150,40]]))}};
G.constelacao={n:'Constelação',d:p=>{let g='<rect x="0" y="0" width="200" height="200" fill="#0b1430"/>';const r=R(21);for(let i=0;i<40;i++)g+=`<circle cx="${r()*200}" cy="${r()*200}" r="${r()*.9+.3}" fill="#fff" opacity=".6"/>`;
 const st=[[56,120],[74,92],[96,104],[112,76],[136,84],[150,58],[124,128],[100,140]];const n=Math.floor(c(p/.92)*st.length);
 for(let i=1;i<n;i++)g+=`<line x1="${st[i-1][0]}" y1="${st[i-1][1]}" x2="${st[i][0]}" y2="${st[i][1]}" stroke="#8fb0ff" stroke-width="1.4" opacity=".8"/>`;
 for(let i=0;i<n;i++)g+=`<circle cx="${st[i][0]}" cy="${st[i][1]}" r="${i===n-1?4:3}" fill="#fff6b0"/>`;
 return g+end(p,'<circle cx="150" cy="58" r="10" fill="#fff6b0" opacity=".35"/>'+sparkle([[60,50],[150,140]]))}};
G.cafe={n:'Café passando',d:p=>{let g='<rect x="0" y="156" width="200" height="50" fill="#7a5a3a"/><rect x="66" y="40" width="68" height="18" rx="4" fill="#3d3a38"/><rect x="112" y="58" width="22" height="70" fill="#3d3a38"/><rect x="66" y="128" width="68" height="28" rx="4" fill="#3d3a38"/>';
 g+='<path d="M74 70h32l-6 52h-20z" fill="rgba(255,255,255,.35)" stroke="#e9eaec" stroke-width="2"/>';const lv=c(p/.9);
 if(lv>0)g+=`<path d="M${80-lv*3} ${120-46*lv}h${20+lv*6}l${-1-lv*2} ${46*lv}h-${18+lv*2}z" fill="#5a3418"/>`;
 if(p<.999&&p>.02)g+='<path d="M90 58v10" stroke="#5a3418" stroke-width="3" stroke-dasharray="3 3"/>';
 return g+end(p,'<path d="M84 64q-4-8 2-14M96 64q-4-8 2-14" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>'+sparkle([[50,60],[150,60]]))}};
G.jardim={n:'Jardim de flores',d:p=>{let g=grass;const cols=['#e8432e','#ffd23f','#ff6fa8','#7b5cc9','#ef7426','#fff','#2f63c9','#d9407a','#f6c21b','#ff8fab'];
 for(let i=0;i<10;i++){const th=i*.09,k=c((p-th)/.14);if(k<=0)continue;const x=44+i*12.5,h=(18+(i*13)%22)*k,y=156-h;g+=`<path d="M${x} 156V${y}" stroke="#3f9a4a" stroke-width="2.5"/>`;if(k>.6){const s=(k-.6)/.4*5;for(let a=0;a<5;a++)g+=`<circle cx="${x+Math.cos(a*1.257)*s}" cy="${y+Math.sin(a*1.257)*s}" r="${s*.7}" fill="${cols[i]}"/>`;g+=`<circle cx="${x}" cy="${y}" r="${s*.5}" fill="#ffd23f"/>`}}
 return g+end(p,'<path d="M70 70q-6-8 0-10q6 2 0 10zM70 70q6-8 10-2q-4 6-10 2z" fill="#f39a2b"/>'+sparkle([[60,60],[150,50]]))}};
/* Estúdio: rapaz no PC fazendo música de fone, amigo do lado na guitarra. Animado no tempo (t em segundos). */
const studio=(p,t=0,run=false)=>{const B=1.5,bt=t*B,beat=bt%1,kick=Math.pow(1-beat,3),bob=Math.pow(Math.abs(Math.sin(Math.PI*bt)),.7),hue=(t*12)%360,mv=run||t===0?1:.35;
 const lanes=['#ff6fa8','#ffd23f','#7cf0a8','#4fa3ff','#b57cff','#ff8a4f'],nL=1+Math.floor(c(p/.86)*5.999),ph=72+((t*.22)%1)*62;
 let g=`<rect x="0" y="0" width="200" height="200" fill="#241d46"/><rect x="0" y="150" width="200" height="60" fill="#33285e"/><ellipse cx="104" cy="166" rx="70" ry="9" fill="#46377a"/>`;
 g+=`<rect x="30" y="44" width="16" height="34" rx="2" fill="#352c66"/><rect x="154" y="44" width="16" height="34" rx="2" fill="#352c66"/>`+[0,1,2].map(i=>`<path d="M30 ${52+i*9}h16M154 ${52+i*9}h16" stroke="#2a2254" stroke-width="2"/>`).join('');
 /* fita de LED mudando de cor */
 g+=`<path d="M24 57H176" stroke="hsl(${hue} 90% 65%)" stroke-width="6" opacity=".22"/><path d="M24 57H176" stroke="hsl(${hue} 95% 72%)" stroke-width="1.6"/>`;
 /* disco de ouro quando termina */
 if(p>=.999){const sh=.5+.5*Math.sin(t*2);g+=`<g transform="translate(100 38)"><rect x="-11" y="-11" width="22" height="22" rx="2" fill="#5a3d2b"/><circle r="8" fill="#f2c230"/><circle r="8" fill="none" stroke="#fff6b0" stroke-width="1" opacity="${sh.toFixed(2)}"/><circle r="2" fill="#5a3d2b"/></g>`}
 /* monitor com as trilhas */
 g+=`<rect x="58" y="62" width="84" height="50" rx="3" fill="#0b0b14"/><rect x="61" y="65" width="78" height="44" fill="#121633"/><rect x="96" y="112" width="8" height="8" fill="#0b0b14"/><rect x="86" y="118" width="28" height="3" rx="1" fill="#0b0b14"/>`;
 g+=`<rect x="61" y="65" width="78" height="44" fill="hsl(${hue} 80% 60%)" opacity=".05"/>`;
 for(let i=0;i<6;i++){const y=67+i*6.6,on=i<nL;g+=`<rect x="62" y="${y}" width="8" height="5.4" rx="1" fill="${on?lanes[i]:'#2a2f57'}" opacity="${on?.9:.5}"/>`;
  if(on){const k=i===nL-1?c((p*6.999-i)/1):1,len=Math.max(2,62*k);g+=`<rect x="72" y="${y}" width="${len.toFixed(1)}" height="5.4" rx="1" fill="${lanes[i]}" opacity=".35"/>`;
   for(let x=73;x<72+len-1;x+=2.2){const hh=(.6+Math.abs(Math.sin(x*1.7+i*2.3))*2.2)*(Math.abs(x-ph)<4?1.4:1);g+=`<path d="M${x.toFixed(1)} ${(y+2.7-hh/2).toFixed(1)}v${hh.toFixed(1)}" stroke="${lanes[i]}" stroke-width="1"/>`}}}
 g+=`<path d="M${ph.toFixed(1)} 66v42" stroke="#fff" stroke-width="1" opacity=".9"/><path d="M${(ph-2).toFixed(1)} 65h4l-2 2.5z" fill="#fff"/>`;
 /* caixas de som pulsando na batida */
 [[38,'L'],[162,'R']].forEach(([x])=>{const s=1+kick*.12*mv;g+=`<rect x="${x-9}" y="92" width="18" height="27" rx="2" fill="#15132a"/><circle cx="${x}" cy="98" r="2.6" fill="#33305a"/><g transform="translate(${x} 110) scale(${s.toFixed(3)})"><circle r="6.2" fill="#33305a"/><circle r="3" fill="#0b0b14"/></g>`});
 /* mesa e teclado (teclas acendendo) */
 g+=`<rect x="22" y="119" width="156" height="6" rx="1.5" fill="#6b4628"/><rect x="30" y="125" width="5" height="32" fill="#4a2f1a"/><rect x="165" y="125" width="5" height="32" fill="#4a2f1a"/>`;
 g+=`<rect x="66" y="114" width="48" height="6" rx="1" fill="#1a1a24"/>`;for(let i=0;i<12;i++){const lit=mv>.5&&((Math.floor(bt*2)*7+i*5)%12<2);g+=`<rect x="${67.5+i*3.8}" y="115.2" width="3" height="3.8" fill="${lit?'#7cf0ff':'#f4efe6'}"/>`}
 /* produtor de costas, cadeira, fone, cabeça no ritmo */
 const hb=bob*2.2*mv,ht=Math.sin(Math.PI*bt)*3*mv,hand=Math.sin(bt*Math.PI*2)*1.2*mv;
 g+=`<path d="M60 158v6M84 158v6" stroke="#15132a" stroke-width="3"/><rect x="55" y="138" width="34" height="22" rx="6" fill="#5b2a86"/>`;
 g+=`<path d="M64 134Q${(54-hand).toFixed(1)} 138 ${(60-hand*.5).toFixed(1)} 147M90 134Q${(100+hand).toFixed(1)} 138 ${(94+hand*.5).toFixed(1)} 147" stroke="#2a56b8" stroke-width="6" fill="none" stroke-linecap="round"/>`;
 g+=`<path d="M60 158Q58 135 66 131Q77 127 88 131Q96 135 94 158Z" fill="#2f63c9"/><path d="M70 132Q77 137 84 132" stroke="#244fa8" stroke-width="2" fill="none"/>`;
 g+=`<g transform="translate(77 ${(129+hb*.4).toFixed(2)}) rotate(${ht.toFixed(2)}) translate(0 ${(-hb).toFixed(2)})"><rect x="-3" y="-6" width="6" height="6" fill="#a8693f"/><circle cy="-13" r="10" fill="#2a1a10"/><path d="M-10 -14Q-10 -26 0 -26Q10 -26 10 -14" stroke="#111" stroke-width="2.6" fill="none"/><rect x="-13" y="-18" width="5" height="9" rx="2" fill="#e8432e"/><rect x="8" y="-18" width="5" height="9" rx="2" fill="#e8432e"/></g>`;
 /* amigo com guitarra: entra na sessão depois de um tempinho */
 const fe=c((p-.12)/.1),fo=fe<1?1-Math.pow(1-fe,3):1;
 if(fo>0){const ox=(1-fo)*50,st=Math.sin(bt*Math.PI*4)*mv,nb=Math.pow(Math.abs(Math.sin(Math.PI*(bt+.25))),.7)*2*mv,tap=Math.max(0,Math.sin(bt*Math.PI*2))*mv,fing=Math.floor(bt/2)%3;
  g+=`<g transform="translate(${ox.toFixed(1)} 0)" opacity="${fo.toFixed(2)}">`;
  g+=`<path d="M140 146v12M152 146v12" stroke="#4a2f1a" stroke-width="2.4"/><rect x="134" y="143" width="22" height="4" rx="2" fill="#6b4628"/>`;
  g+=`<path d="M140 142L126 143L${(125).toFixed(1)} 156" stroke="#2a2f57" stroke-width="5.5" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M${121} 157.5h8" stroke="#111" stroke-width="3.4" stroke-linecap="round" transform="rotate(${(-tap*10).toFixed(1)} 128 157)"/>`;
  g+=`<path d="M136 144Q134 122 140 116Q148 112 153 118Q157 128 154 144Z" fill="#3f9a4a"/>`;
  g+=`<g transform="translate(145 ${(111+nb*.3).toFixed(2)}) rotate(${(-6-nb*2).toFixed(2)})"><rect x="-2.5" y="-4" width="5" height="5" fill="#f1c7a3"/><circle cy="-11" r="8.5" fill="#f1c7a3"/><path d="M-8.5 -12Q-8 -21 1 -20.5Q8 -20 8.5 -13L4 -14Z" fill="#6b4226"/><path d="M-9 -15Q-4 -22 8 -17L-12 -15Z" fill="#e8432e"/><circle cx="-4" cy="-11" r="1.1" fill="#2a1a10"/><path d="M-6 -6.5q2 1.6 4 0" stroke="#a0522d" stroke-width="1" fill="none"/></g>`;
  /* guitarra */
  g+=`<g transform="rotate(-14 132 134)"><path d="M132 133L102 133" stroke="#5a3418" stroke-width="3.4"/><rect x="98" y="131" width="6" height="4.4" rx="1" fill="#3a2414"/>${[0,1,2].map(i=>`<path d="M${108+i*7} 131.3v3.4" stroke="#d8c8a0" stroke-width=".6"/>`).join('')}
   <ellipse cx="138" cy="134" rx="9" ry="8" fill="#e8742e"/><ellipse cx="128" cy="134" rx="6.5" ry="6" fill="#e8742e"/><ellipse cx="133" cy="134" rx="9.5" ry="7" fill="#e8742e"/><circle cx="133" cy="134" r="2.6" fill="#3a2414"/><rect x="139" y="132" width="2" height="4" fill="#3a2414"/>
   <path d="M141 133.2H102M141 134.8H102" stroke="#f4efe6" stroke-width=".4" opacity="${(.5+.5*Math.abs(st)).toFixed(2)}"/></g>`;
  /* mão que palheta e mão no braço */
  g+=`<path d="M151 120Q150 130 ${(137+st*1.5).toFixed(1)} ${(131+st*3).toFixed(1)}" stroke="#3f9a4a" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="${(137+st*1.5).toFixed(1)}" cy="${(131+st*3).toFixed(1)}" r="2.3" fill="#f1c7a3"/>`;
  const fx=110+fing*5,fy=127+fing*.2;g+=`<path d="M139 119Q124 120 ${fx} ${fy}" stroke="#3f9a4a" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="${fx}" cy="${fy}" r="2.3" fill="#f1c7a3"/></g>`}
 /* notas musicais flutuando */
 const nN=Math.round(2+p*6)*(mv>.5?1:.5);for(let i=0;i<nN;i++){const per=3.2+(i%3)*.6,a=((t/per)+i*.173)%1,src=i%3===2&&fo>.5?[132,124]:i%2?[38,90]:[162,90],x=src[0]+Math.sin(a*6+i)*6+(src[0]<100?a*10:-a*10),y=src[1]-a*52,o=Math.sin(a*Math.PI)*.9,col=lanes[i%6],sc=.8+a*.5,r=Math.sin(a*5+i)*15;
  g+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${sc.toFixed(2)})" opacity="${o.toFixed(2)}" fill="${col}" stroke="${col}">${i%2?'<ellipse cx="-1" cy="0" rx="2.4" ry="1.8" transform="rotate(-20)"/><path d="M1.2 -.6V-9q3 1 4 4" fill="none" stroke-width="1.2"/>':'<ellipse cx="-1" cy="0" rx="2.2" ry="1.6" transform="rotate(-20)"/><ellipse cx="6" cy="-2" rx="2.2" ry="1.6" transform="rotate(-20)"/><path d="M1 -.6v-8l7-2v8" fill="none" stroke-width="1.2"/>'}</g>`}
 return g};
G.estudio={n:'Estúdio de música',d:p=>studio(p,0,false),live:studio};
/* ===== Cenas de construção vivas (live(p,t,run)): operários, guindastes, poeira, acabamento ===== */
const f1=v=>(+v).toFixed(1);
const ez=x=>{x=c(x);return x*x*(3-2*x)};
/* operário: pés em (x,y). poses: idle, hammer, carry, walk, weld, wave, pull, paint */
const worker=(x,y,t,pose='idle',o={})=>{const s=o.s||1,fl=o.flip?-1:1,col=o.col||'#f39a2b',hat=o.hat||'#f6c21b',sk=o.sk||'#e0a87a',ph=o.ph||0,tt=t+ph;
 const mov=pose==='walk'||pose==='carry'||pose==='pull',step=mov?Math.sin(tt*8):0,bob=mov?Math.abs(Math.cos(tt*8))*.8:pose==='idle'?Math.sin(tt*2)*.3:0;
 let g=`<g transform="translate(${f1(x)} ${f1(y)}) scale(${fl*s} ${s})"><ellipse cx="0" cy="0" rx="6" ry="1.4" fill="rgba(0,0,0,.18)"/>`;
 g+=`<path d="M-2 -10L${f1(-2.5+step*3)} 0M2 -10L${f1(2.5-step*3)} 0" stroke="#2a3a5e" stroke-width="3.2" stroke-linecap="round"/><g transform="translate(0 ${f1(-bob)})">`;
 const arm=(a,len=8,extra='')=>`<g transform="translate(1.5 -19) rotate(${f1(a)})"><path d="M0 0L${len} 0" stroke="${col}" stroke-width="2.8" stroke-linecap="round"/><circle cx="${len}" cy="0" r="1.6" fill="${sk}"/>${extra}</g>`;
 let back='',front='';
 if(pose==='hammer'){const a=Math.pow(Math.max(0,Math.sin(tt*7)),.6);front=arm(-75+a*95,8,`<path d="M8 1L8 -7" stroke="#7a4a2a" stroke-width="1.6"/><rect x="5" y="-10" width="6" height="3.4" rx="1" fill="#59606b"/>`);back=arm(40)}
 else if(pose==='carry'){back=arm(-100,9);front=arm(-80,9)+`<rect x="-6" y="-38" width="14" height="5" rx="1" fill="${o.load||'#c8642f'}" stroke="rgba(0,0,0,.2)" stroke-width=".6"/>`}
 else if(pose==='pull'){back=arm(-10,9);front=arm(-20,9)}
 else if(pose==='weld'){front=arm(-15,8,`<path d="M8 0l4 0" stroke="#333" stroke-width="1.6"/>`);back=arm(30);if(Math.sin(tt*23)>-.3)for(let i=0;i<4;i++){const a=(tt*97+i*1.7)%6.28,r=2+((tt*13+i)%1)*5;front+=`<circle cx="${f1(13.5+Math.cos(a)*r)}" cy="${f1(-19+Math.sin(a)*r*.6)}" r=".7" fill="#ffe27a"/>`}front+=`<circle cx="13.5" cy="-19" r="2.2" fill="#fff" opacity="${f1(.5+.5*Math.abs(Math.sin(tt*31)))}"/>`}
 else if(pose==='wave'){front=arm(-110+Math.sin(tt*6)*25,9);back=arm(60)}
 else if(pose==='paint'){const a=Math.sin(tt*3)*30;front=arm(-30+a,8,`<path d="M8 0l3 -3" stroke="#7a4a2a" stroke-width="1.4"/><rect x="9" y="-7" width="4" height="4" fill="${o.paint||'#fff'}"/>`);back=arm(50)}
 else {back=arm(80+Math.sin(tt*2)*3);front=arm(95-Math.sin(tt*2)*3)}
 g+=back+`<rect x="-4.5" y="-21.5" width="9" height="12.5" rx="3" fill="${col}"/><path d="M-4.5 -15.5h9" stroke="#fff6b0" stroke-width="1.3"/>`;
 g+=`<circle cx="0" cy="-25.5" r="4" fill="${sk}"/><circle cx="2" cy="-26" r=".6" fill="#2a1a10"/>`+(pose==='weld'?`<rect x="0" y="-28" width="4.6" height="4" rx="1" fill="#2a2f57"/>`:'')+`<path d="M-4.8 -26.5a4.8 4.6 0 0 1 9.6 0z" fill="${hat}"/><rect x="-5.6" y="-27" width="12" height="1.7" rx=".8" fill="${hat}"/>`+front+'</g></g>';return g};
/* nuvens de poeira saindo de um ponto */
const puff=(x,y,t,per=1.2,n=3,col='#d8cbb5',sz=5)=>{let g='';for(let i=0;i<n;i++){const a=((t/per)+i/n)%1,r=sz*(.4+a*1.2);g+=`<circle cx="${f1(x+(i-1)*4+a*(i-1)*6)}" cy="${f1(y-a*8)}" r="${f1(r)}" fill="${col}" opacity="${f1((1-a)*.55)}"/>`}return g};
/* guindaste de torre: mastro em mx (chão 158) até top; lança para a esquerda (jl) */
const crane=(mx,top,jl,tx,hy,load='',col='#f2b51b')=>{let g=`<path d="M${mx-3} 158V${top}M${mx+3} 158V${top}" stroke="${col}" stroke-width="1.8"/>`;let z='';for(let y=158;y>top+6;y-=7)z+=`M${mx-3} ${y}L${mx+3} ${y-3.5}L${mx-3} ${y-7}`;
 g+=`<path d="${z}" stroke="${col}" stroke-width=".8" fill="none"/>`;let j='';for(let x=mx-jl;x<mx+16;x+=6)j+=`M${x} ${top}L${x+3} ${top+4}L${x+6} ${top}`;
 g+=`<path d="M${mx-jl} ${top}H${mx+18}M${mx-jl} ${top+4}H${mx+18}${j}" stroke="${col}" stroke-width="1.1" fill="none"/><path d="M${mx} ${top-12}L${mx-jl+6} ${top}M${mx} ${top-12}L${mx+18} ${top}" stroke="#6f7c8e" stroke-width=".7"/><path d="M${mx-2} ${top}L${mx} ${top-12}L${mx+2} ${top}" stroke="${col}" stroke-width="1.4" fill="none"/>`;
 g+=`<rect x="${mx+10}" y="${top+3}" width="9" height="8" rx="1" fill="#6f7c8e"/><rect x="${mx-5}" y="${top+4}" width="8" height="7" rx="1" fill="#2a3a5e"/><rect x="${mx-4}" y="${top+5}" width="4" height="3" fill="#bfe8ff"/>`;
 g+=`<rect x="${f1(tx-3)}" y="${top+3}" width="6" height="3" fill="#59606b"/><path d="M${f1(tx)} ${top+6}V${f1(hy)}" stroke="#3d3a38" stroke-width=".8"/><path d="M${f1(tx-2)} ${f1(hy)}h4l-2 3z" fill="#3d3a38"/>`;
 if(load)g+=`<g transform="translate(${f1(tx)} ${f1(hy+3)})">${load}</g>`;return g};
const bricksLoad='<path d="M0 0L-7 4M0 0L7 4" stroke="#3d3a38" stroke-width=".6"/><rect x="-9" y="4" width="18" height="3" fill="#8a6a4a"/><rect x="-8" y="-0" width="7" height="4" fill="#c8642f"/><rect x="0" y="0" width="7" height="4" fill="#b4552a"/>'.replace('y="-0"','y="0"');
const shrub=(x,y,s,col='#3f9a4a')=>`<circle cx="${x-4*s}" cy="${y}" r="${5*s}" fill="${col}"/><circle cx="${x+4*s}" cy="${y}" r="${5*s}" fill="${col}"/><circle cx="${x}" cy="${y-4*s}" r="${5.5*s}" fill="${mix(col,'#ffffff',.15)}"/>`;
const hill='<path d="M0 158Q40 128 90 150T200 140V160H0z" fill="#8ccf6e" opacity=".55"/>';

G.casa={n:'Casa em obra',live:(p,t=0,run=false)=>{const W=run?t:0;let g=hill+grass;
 /* marcação do terreno e fundação */
 if(p<.14)g+=`<path d="M56 154h88M56 150v6M144 150v6" stroke="#fff" stroke-width="1" stroke-dasharray="3 2"/>`;
 const fd=ez((p-.03)/.09);if(fd>0)g+=`<rect x="${f1(100-44*fd)}" y="149" width="${f1(88*fd)}" height="9" fill="#a39e98"/><path d="M${f1(100-44*fd)} 151h${f1(88*fd)}" stroke="#c4bfb8" stroke-width="1.2"/>`;
 /* paredes de tijolo: o último tijolo desce até o lugar */
 const nb=c((p-.12)/.4)*56,full=Math.floor(nb),fr=nb-full;
 for(let i=0;i<Math.min(56,full+1);i++){const r=Math.floor(i/7),k=i%7,y=143-r*6.2,x=58+k*12+(r%2?6:0),w=(r%2&&k===6)?6:11.4;let dy=0,op=1;if(i===full){if(full>=56)break;dy=-(1-ez(fr))*18;op=ez(fr*2)}
  g+=`<rect x="${x}" y="${f1(y+dy)}" width="${w}" height="5.6" rx=".6" fill="${(r*3+k)%4?'#c8642f':'#b4552a'}" opacity="${f1(op)}"/>`}
 if(full>0){const rows=Math.ceil(Math.min(56,full)/7);for(let r=0;r<rows;r++)g+=`<path d="M58 ${f1(143-r*6.2+5.9)}h84" stroke="#e3d6c4" stroke-width=".5"/>`}
 const wallTop=143-Math.ceil(Math.min(56,full)/7)*6.2;
 /* andaime + pedreiro que acompanha a parede */
 if(p>.12&&p<.86){const sh=Math.max(12,149-wallTop);g+=`<path d="M44 158V${f1(158-sh-4)}M54 158V${f1(158-sh-4)}" stroke="#9a7a55" stroke-width="1.6"/>`;for(let y=152;y>158-sh-2;y-=10)g+=`<path d="M42 ${y}h14M44 ${y}L54 ${y-10}" stroke="#9a7a55" stroke-width="1"/>`;
  g+=`<rect x="40" y="${f1(158-sh-4)}" width="22" height="2.6" fill="#7a5a3a"/>`+worker(51,158-sh-4,W,run&&p<.55?'hammer':run?'carry':'idle',{load:'#8b2e1f'})}
 /* guindaste trazendo tijolos */
 if(p>.08&&p<.8){const sw=(Math.sin(W*.5)+1)/2,tx=112+sw*40,hy=60+Math.abs(Math.sin(W*.8))*30;g+=crane(170,34,72,tx,hy,bricksLoad)}
 /* betoneira girando */
 if(p>.04&&p<.7){const r=(W*120)%360;g+=`<g transform="translate(160 146)"><path d="M-8 12l3-6h10l3 6" stroke="#59606b" stroke-width="1.6" fill="none"/><circle cx="-6" cy="12" r="2" fill="#3d3a38"/><g transform="rotate(-20)"><ellipse cx="0" cy="0" rx="9" ry="7" fill="#e8742e"/><g transform="rotate(${f1(r)})"><path d="M-6 -4L6 4M-6 4L6 -4" stroke="#b4552a" stroke-width="1.6"/></g><ellipse cx="9" cy="0" rx="2" ry="4" fill="#3d3a38"/></g></g>`;if(run)g+=puff(150,150,W,1.6,2,'#cfc6b8',3)}
 /* porta e janelas com moldura */
 g+=at(p,.5,'<rect x="92" y="123" width="16" height="26" rx="1.5" fill="#7a4a2a"/><path d="M95 127h10v8h-10zM95 138h10v8h-10z" fill="none" stroke="#5a3418" stroke-width="1"/><circle cx="105" cy="137" r="1.2" fill="#f6c21b"/><rect x="90" y="121" width="20" height="3" fill="#f4efd6"/>');
 const lit=p>=.999?'#ffd98a':'#bfe8ff';
 [[66,.55],[118,.59]].forEach(([x,th])=>g+=at(p,th,`<rect x="${x-1}" y="${121}" width="18" height="16" fill="#f4efd6"/><rect x="${x+1}" y="123" width="14" height="12" fill="${lit}"/><path d="M${x+8} 123v12M${x+1} 129h14" stroke="#f4efd6" stroke-width="1.3"/><rect x="${x-2}" y="136" width="20" height="2.4" fill="#e3d6c4"/>`));
 /* telhado: caibros e depois telhas em fileiras */
 const rf=ez((p-.62)/.05);if(rf>0)g+=`<path d="M52 106L100 ${f1(106-30*rf)}L148 106" stroke="#7a5a3a" stroke-width="2.2" fill="none"/><path d="M64 106l36-22M136 106l-36-22M76 106l24-15M124 106l-24-15" stroke="#9a7a55" stroke-width="1" opacity="${f1(rf)}"/>`;
 const tl=c((p-.66)/.12)*5;for(let r=0;r<Math.ceil(tl);r++){const a=Math.min(1,tl-r),y0=106-r*6,hw=48-r*9.6;g+=`<path d="M${f1(100-hw)} ${y0}L${f1(100-hw+9.6)} ${y0-6}H${f1(100+hw-9.6)}L${f1(100+hw)} ${y0}Z" fill="${r%2?'#a3382a':'#8b2e1f'}" opacity="${f1(a)}"/>`;for(let x=100-hw+5;x<100+hw-4;x+=7)g+=`<path d="M${f1(x)} ${y0}q3 -3 6 0" stroke="#6a2216" stroke-width=".7" fill="none" opacity="${f1(a)}"/>`}
 g+=at(p,.78,'<rect x="122" y="80" width="10" height="18" fill="#7a3a2a"/><rect x="120" y="78" width="14" height="3" fill="#5a2a1e"/>');
 /* fumaça da chaminé, cerca, caminho, árvore */
 if(p>.84){for(let i=0;i<4;i++){const a=((t*.35)+i/4)%1;g+=`<circle cx="${f1(127+a*14+Math.sin(a*6+i)*2)}" cy="${f1(74-a*36)}" r="${f1(3+a*7)}" fill="#e9eaec" opacity="${f1((1-a)*.7)}"/>`}}
 g+=at(p,.88,'<path d="M30 150h26M144 150h30" stroke="#fff" stroke-width="2.2"/>'+[32,40,48,54,146,154,162,170].map(x=>`<path d="M${x} 158v-12l1.5-2 1.5 2v12" fill="#fff"/>`).join(''));
 g+=at(p,.9,'<path d="M94 158l-6 6h24l-6-6z" fill="#d8cbb5"/>');
 g+=sc(p,.92,30,156,'<rect x="28" y="128" width="4" height="28" fill="#7a4a2a"/>'+shrub(30,124,1.6)+shrub(30,112,1.2,'#5cb85c'),.06);
 if(p>=.999)g+=shrub(64,154,.7,'#4a9a3c')+shrub(136,154,.7,'#4a9a3c')+'<circle cx="60" cy="150" r="1.8" fill="#ff6fa8"/><circle cx="68" cy="151" r="1.8" fill="#ffd23f"/><circle cx="132" cy="150" r="1.8" fill="#ff6fa8"/><circle cx="140" cy="151" r="1.8" fill="#fff"/>'+worker(118,158,t,'wave',{col:'#2f63c9',hat:'#fff'})+'<rect x="150" y="140" width="2" height="16" fill="#7a4a2a"/><rect x="146" y="134" width="10" height="7" rx="3" fill="#2f63c9"/>';
 else if(p>.5)g+=worker(84+Math.sin(W*.6)*10,158,W,run?'walk':'idle',{flip:Math.cos(W*.6)<0,col:'#3f9a4a',ph:1});
 return g},d:null};
G.casa.d=p=>G.casa.live(p,0,false);

G.predio={n:'Arranha-céu',live:(p,t=0,run=false)=>{const W=run?t:0;let g='<path d="M0 158V120h18v-20h14v58zM176 158V110h24v48zM36 158v-24h12v24z" fill="#9fb0c4" opacity=".55"/><rect x="0" y="156" width="200" height="50" fill="#57534f"/><path d="M0 162h200" stroke="#6f6a65" stroke-width="2"/>';
 const nf=c(p/.9)*12,f=Math.floor(nf),fr=nf-f,r=R(3),done=p>=.999;
 for(let i=0;i<f;i++){const y=148-i*9;g+=`<rect x="74" y="${y}" width="52" height="9" fill="${i%2?'#4f76a0':'#46698f'}"/><path d="M74 ${y}h52" stroke="#3a587a" stroke-width=".8"/>`;
  for(let k=0;k<5;k++){const on=done?(r()>.35):r()>.8;const fl=done&&on&&Math.sin(t*.7+i*3+k*7)>.97;g+=`<rect x="${77+k*10}" y="${y+2}" width="7" height="5" fill="${fl?'#2a3a5e':on?'#ffe27a':'#a8d4f0'}" opacity="${on?1:.75}"/>`}
  if(i===f-1&&!done)g+=`<path d="M77 ${y+2}l4 5M87 ${y+2}l4 5" stroke="#fff" stroke-width=".8" opacity=".5"/>`}
 const top=157-f*9;
 /* esqueleto de aço do próximo andar subindo */
 if(!done&&p>.02){const sh=9*ez(fr);g+=`<path d="M74 ${top}v${f1(-sh)}M100 ${top}v${f1(-sh)}M126 ${top}v${f1(-sh)}M74 ${f1(top-sh)}h52M74 ${top}l26 ${f1(-sh)}l26 ${f1(sh)}" stroke="#c0392b" stroke-width="1.6" fill="none"/>`;
  g+=worker(84,top,W,run?'weld':'idle',{s:.6,col:'#e8742e'})+worker(116,top,W,run?'carry':'idle',{s:.6,flip:true,col:'#2f63c9',load:'#9aa7b8',ph:2});
  /* elevador de obra subindo e descendo */
  const ey=158-((Math.sin(W*.6)+1)/2)*(158-top);g+=`<path d="M130 158V${top-4}" stroke="#9a9590" stroke-width="1.2"/><rect x="128" y="${f1(ey-8)}" width="8" height="8" fill="#f2b51b" stroke="#8a6a1a" stroke-width=".6"/>`;
  /* guindaste no topo do prédio, girando */
  const ct=Math.max(20,top-36),ang=W*.4,jl=50*Math.cos(ang),tx=100-jl*.9,hy=ct+14+Math.abs(Math.sin(W*.9))*16;
  g+=`<path d="M97 ${top}V${ct}M103 ${top}V${ct}" stroke="#f2b51b" stroke-width="1.6"/><path d="M${f1(100-jl)} ${ct}H${f1(100+jl*.35)}" stroke="#f2b51b" stroke-width="2.4"/><rect x="96" y="${ct-6}" width="8" height="6" fill="#2a3a5e"/><path d="M${f1(tx)} ${ct}V${f1(hy)}" stroke="#3d3a38" stroke-width=".8"/><rect x="${f1(tx-9)}" y="${f1(hy)}" width="18" height="2.6" fill="#c0392b"/>`;
  if(run)g+=puff(100,158,W,1.8,3,'#bdb5a8',4)}
 /* topo pronto: heliponto e antena piscando */
 if(done)g+=`<rect x="80" y="${top-3}" width="40" height="3" fill="#6f7c8e"/><path d="M100 ${top-3}v-18" stroke="#ccc" stroke-width="1.6"/><circle cx="100" cy="${top-22}" r="2.4" fill="#e5321f" opacity="${Math.sin(t*4)>0?1:.25}"/><circle cx="100" cy="${top-22}" r="6" fill="#e5321f" opacity="${Math.sin(t*4)>0?.25:0}"/><path d="M74 148h52" stroke="#fff" stroke-width="1" opacity=".3"/>`;
 /* carrinhos na rua */
 for(let i=0;i<2;i++){const x=((t*(18+i*9)+i*110)%260)-30;g+=`<g transform="translate(${f1(i?200-x:x)} 165) scale(${i?-1:1} 1)"><rect x="-8" y="-5" width="16" height="5" rx="2" fill="${i?'#f2c230':'#e8432e'}"/><rect x="-4" y="-8" width="8" height="4" rx="1.5" fill="${i?'#f2c230':'#e8432e'}"/><circle cx="-5" cy="0" r="1.8" fill="#222"/><circle cx="5" cy="0" r="1.8" fill="#222"/></g>`}
 return g},d:null};
G.predio.d=p=>G.predio.live(p,0,false);

G.castelo={n:'Castelo',live:(p,t=0,run=false)=>{const W=run?t:0,st='#c4bfb8',dk='#9e9892',ln='#8e8984';let g='<path d="M0 158Q50 120 100 140T200 132V160H0z" fill="#6fbf5a" opacity=".6"/>'+grass;
 const wall=(x,y,w,h)=>{let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${st}"/>`;for(let yy=y+6;yy<y+h;yy+=6)s+=`<path d="M${x} ${yy}h${w}" stroke="${ln}" stroke-width=".5"/>`;for(let yy=y,r=0;yy<y+h;yy+=6,r++)for(let xx=x+(r%2?4:0);xx<x+w;xx+=8)s+=`<path d="M${xx} ${yy}v6" stroke="${ln}" stroke-width=".5"/>`;return s};
 const rise=(th,x,y,w,h,d=.1)=>{const k=ez((p-th)/d);if(k<=0)return '';const hh=h*k;return `<g>${wall(x,y+h-hh,w,hh)}</g>`};
 g+=rise(.06,48,92,24,64)+rise(.18,128,92,24,64)+rise(.3,72,112,56,44)+at(p,.44,'<path d="M90 156v-20a10 10 0 0 1 20 0v20z" fill="#5a3418"/><path d="M92 156v-20M96 156v-23M100 156v-24M104 156v-23M108 156v-20" stroke="#3a2414" stroke-width="1"/>')+rise(.5,86,70,28,42);
 g+=at(p,.62,`<rect x="96" y="82" width="8" height="12" rx="4" fill="#2a2f57"/><rect x="57" y="110" width="6" height="10" rx="3" fill="#2a2f57"/><rect x="137" y="110" width="6" height="10" rx="3" fill="#2a2f57"/>`);
 g+=at(p,.68,[48,56,64,128,136,144].map(x=>`<rect x="${x}" y="86" width="6" height="6" fill="${st}"/>`).join('')+[72,82,92,102,112,122].map(x=>`<rect x="${x}" y="107" width="6" height="5" fill="${dk}"/>`).join('')+[86,95,104].map(x=>`<rect x="${x}" y="64" width="6" height="6" fill="${st}"/>`).join(''));
 g+=at(p,.8,'<path d="M46 92l14-22 14 22zM126 92l14-22 14 22zM84 70l16-26 16 26z" fill="#2f63c9"/><path d="M60 70l-3 22M140 70l-3 22M100 44l-4 26" stroke="#4a7ad9" stroke-width="2" opacity=".6"/>');
 /* bandeiras tremulando */
 if(p>.88){[[60,70,'#e8432e'],[140,70,'#f2c230'],[100,44,'#e8432e']].forEach(([x,y,col],i)=>{const a=t*5+i;let d=`M${x} ${y-16}`;for(let k=1;k<=4;k++)d+=`L${x+k*4} ${f1(y-16+Math.sin(a-k*.9)*1.6*k/4)}`;for(let k=4;k>=0;k--)d+=`L${x+k*4} ${f1(y-10+Math.sin(a-k*.9)*1.6*k/4)}`;g+=`<path d="M${x} ${y}V${y-17}" stroke="#555" stroke-width="1.2"/><path d="${d}Z" fill="${col}"/>`})}
 /* andaime de madeira, operários trazendo pedras pela rampa */
 if(p>.04&&p<.9){g+=`<path d="M30 158L70 ${f1(158-Math.min(60,p*90))}" stroke="#9a7a55" stroke-width="3"/>`;for(let i=0;i<2;i++){const a=((W*.12)+i*.5)%1,x=34+a*30,y=158-a*Math.min(60,p*90)*.75;g+=worker(x,y,W,run?'carry':'idle',{s:.65,col:i?'#7a4a2a':'#3f9a4a',hat:'#b4552a',load:'#c4bfb8',ph:i*3})}
  g+=worker(160,158,W,run?'hammer':'idle',{s:.7,flip:true,col:'#7b5cc9'})+`<rect x="146" y="152" width="10" height="6" fill="${st}"/><rect x="148" y="147" width="8" height="5" fill="${dk}"/>`;if(run)g+=puff(150,152,W,1,2,'#d8d2ca',3)}
 if(p>=.999){[[60,100],[140,100]].forEach(([x,y],i)=>{const fl=.8+.2*Math.sin(t*12+i*2);g+=`<path d="M${x-8} ${y}v8" stroke="#5a3418" stroke-width="1.5"/><ellipse cx="${x-8}" cy="${y-2}" rx="${f1(2*fl)}" ry="${f1(3.4*fl)}" fill="#f39a2b"/><ellipse cx="${x-8}" cy="${y-1.5}" rx="1" ry="1.8" fill="#ffe27a"/>`});g+=worker(78,158,t,'idle',{s:.7,col:'#2f63c9',hat:'#9aa7b8'})+worker(122,158,t,'idle',{s:.7,flip:true,col:'#2f63c9',hat:'#9aa7b8',ph:1})}
 return g},d:null};
G.castelo.d=p=>G.castelo.live(p,0,false);

G.ponte={a:1,n:'Ponte',live:(p,t=0,run=false)=>{const W=run?t:0;let g='<rect x="0" y="128" width="200" height="80" fill="#2f63c9"/><rect x="0" y="128" width="200" height="6" fill="#4f86dc"/>';
 for(let i=0;i<7;i++){const x=((i*37+t*8)%220)-10,y=138+(i%3)*7;g+=`<path d="M${f1(x)} ${y}q4 -2.5 8 0t8 0" stroke="#9fd0ff" stroke-width="1.2" fill="none" opacity=".7"/>`}
 g+='<path d="M0 126h34v32H0zM166 126h34v32h-34z" fill="#5fae4e"/><path d="M0 126h34M166 126h34" stroke="#4a9a3c" stroke-width="3"/>';
 /* pilares saindo da água */
 [[.06,70],[.16,122]].forEach(([th,x])=>{const k=ez((p-th)/.1);if(k>0)g+=`<rect x="${x}" y="${f1(156-56*k)}" width="8" height="${f1(56*k)}" fill="#9a9590"/><path d="M${x} ${f1(156-56*k)}h8" stroke="#bbb" stroke-width="1.5"/>`});
 /* balsa com bate-estaca */
 if(p<.32&&p>.02){const bx=p<.16?74:126,hm=Math.pow(Math.abs(Math.sin(W*2.2)),3);g+=`<g transform="translate(${bx+16} ${f1(140+Math.sin(t*1.5))})"><rect x="-14" y="0" width="28" height="6" fill="#7a4a2a"/><path d="M-6 0V-34M6 0V-34M-6 -34H6" stroke="#f2b51b" stroke-width="1.6"/><rect x="-4" y="${f1(-30+hm*16)}" width="8" height="8" fill="#59606b"/></g>`;if(run&&hm>.8)g+=puff(bx+4,132,W,.7,2,'#dbe8f7',3)}
 /* tabuleiro avançando dos dois lados até se encontrar */
 const dk=ez((p-.26)/.38);if(dk>0){const half=80*dk;g+=`<rect x="20" y="116" width="${f1(half)}" height="7" fill="#6f7c8e"/><rect x="${f1(180-half)}" y="116" width="${f1(half)}" height="7" fill="#6f7c8e"/><path d="M20 116h${f1(half)}M${f1(180-half)} 116h${f1(half)}" stroke="#9aa7b8" stroke-width="1.2"/>`;
  if(dk<1){g+=worker(20+half-6,116,W,run?'weld':'idle',{s:.55})+worker(180-half+6,116,W,run?'weld':'idle',{s:.55,flip:true,col:'#2f63c9',ph:1})}}
 g+=at(p,.66,'<rect x="68" y="58" width="12" height="60" fill="#e8432e"/><rect x="120" y="58" width="12" height="60" fill="#e8432e"/><path d="M68 74h12M120 74h12M68 92h12M120 92h12" stroke="#b5172f" stroke-width="2"/>');
 const cb=ez((p-.78)/.14);if(cb>0)g+=`<path d="M20 116Q47 ${f1(116-40*cb)} 74 58T126 58T180 116" stroke="#e8432e" stroke-width="2" fill="none" opacity="${f1(cb)}"/><path d="M36 116V104M52 116V88M90 116V70M110 116V70M148 116V88M164 116V104" stroke="#e8432e" stroke-width=".8" opacity="${f1(cb)}"/>`;
 /* concluída: carros atravessando, barquinho passando por baixo, luzes */
 if(p>=.999){for(let i=0;i<3;i++){const x=((t*(26+i*6)+i*70)%200),dir=i%2;g+=`<g transform="translate(${f1(dir?200-x:x)} 116) scale(${dir?-1:1} 1)"><rect x="-7" y="-5" width="14" height="5" rx="2" fill="${['#ffd23f','#7cd67c','#fff'][i]}"/><rect x="-3" y="-8" width="7" height="4" rx="1.5" fill="${['#ffd23f','#7cd67c','#fff'][i]}"/></g>`}
  const bx=((t*10)%260)-30;g+=`<g transform="translate(${f1(bx)} ${f1(146+Math.sin(t*2))})"><path d="M-10 0h20l-4 5h-12z" fill="#fff"/><path d="M0 0v-12l7 10z" fill="#ffd23f"/></g>`}
 return g},d:null};
G.ponte.d=p=>G.ponte.live(p,0,false);

let fogT=null;
G.foguete={n:'Foguete',live:(p,t=0,run=false)=>{const W=run?t:0,done=p>=.999;if(!done||t===0)fogT=null;else if(fogT===null)fogT=t;const L=done&&fogT!==null?t-fogT:0;
 let g='<rect x="0" y="156" width="200" height="50" fill="#6b6662"/><rect x="70" y="150" width="60" height="8" fill="#8e8984"/>';
 /* torre de lançamento com braço */
 g+='<path d="M52 156V48M64 156V48" stroke="#c0392b" stroke-width="2"/>';for(let y=150;y>52;y-=10)g+=`<path d="M52 ${y}L64 ${y-10}M52 ${y}h12" stroke="#c0392b" stroke-width="1"/>`;
 const arm=done?ez(L/1.2):0;g+=`<path d="M64 ${100}h${f1(24-arm*20)}" stroke="#c0392b" stroke-width="3"/>`;
 const lift=done?Math.min(240,Math.pow(Math.max(0,L-1.4),2)*9):0,shake=done&&L>.6&&lift<30?Math.sin(t*60)*.8:0;
 let r='';const parts=[[.06,132,22,'#e9eaec'],[.18,112,22,'#e9eaec'],[.32,92,22,'#c0392b'],[.46,72,22,'#e9eaec']];
 parts.forEach(([th,y,h,col],i)=>{const k=ez((p-th)/.1);if(k<=0)return;const dy=-(1-k)*40;if(k<1)r+=`<path d="M100 0V${f1(y+dy)}" stroke="#3d3a38" stroke-width=".8"/><path d="M88 ${f1(y+dy)}L100 ${f1(y+dy-8)}L112 ${f1(y+dy)}" stroke="#3d3a38" stroke-width=".6" fill="none"/>`;r+=`<g transform="translate(0 ${f1(dy)})"><rect x="88" y="${y}" width="24" height="${h}" fill="${col}" stroke="#aab" stroke-width=".6"/><rect x="88" y="${y}" width="6" height="${h}" fill="#fff" opacity=".35"/>${i===0?'<text x="100" y="146" font-size="6" text-anchor="middle" fill="#2a2f57" font-weight="700">FOCO</text>':''}</g>`});
 r+=at(p,.6,'<circle cx="100" cy="86" r="5" fill="#8fb0ff" stroke="#fff" stroke-width="2"/><circle cx="98.5" cy="84.5" r="1.4" fill="#fff"/>')+at(p,.7,'<path d="M88 154l-12 4v-18l12-12zM112 154l12 4v-18l-12-12z" fill="#c0392b"/>')+at(p,.82,'<path d="M88 72q12-34 24 0z" fill="#c0392b"/><path d="M93 66q7-14 7-14" stroke="#fff" stroke-width="1.4" opacity=".4"/>');
 if(done&&L>.5){const fl=.85+.3*Math.sin(t*40)+.15*Math.sin(t*23);r+=`<path d="M92 156q8 ${f1(26*fl+lift*.1)} 16 0z" fill="#f39a2b"/><path d="M95 156q5 ${f1(15*fl)} 10 0z" fill="#ffe27a"/><path d="M98 156q2 ${f1(7*fl)} 4 0z" fill="#fff"/>`}
 /* técnicos e vapor durante a montagem */
 if(!done&&p>.02){g+=worker(140,156,W,run?'walk':'idle',{s:.7,col:'#fff',hat:'#2f63c9'})+worker(72,100,W,run?'weld':'idle',{s:.6,col:'#e8742e'});if(run)g+=puff(116,152,W,1.4,3,'#f4f7ff',4)}
 if(!done&&p>.9){const n=Math.max(1,Math.ceil((1-p)/.1*10));g+=`<rect x="134" y="60" width="26" height="16" rx="3" fill="#0b0b14"/><text x="147" y="72" font-size="11" text-anchor="middle" fill="#7cf0a8" font-family="monospace" font-weight="700">${n}</text>`}
 let sm='';if(done&&L>.4)for(let i=0;i<9;i++){const a=((t*.5)+i/9)%1,side=i%2?1:-1;sm+=`<circle cx="${f1(100+side*(8+a*60))}" cy="${f1(156-a*10+Math.sin(i)*3)}" r="${f1(6+a*14)}" fill="#e9eaec" opacity="${f1((1-a)*.8)}"/>`}
 /* depois de sumir no céu: foguetinho lá no alto, deixando rastro */
 if(lift>=240){const a=(L*.08)%1,x=40+a*130,y=40-Math.sin(a*3.14)*14;sm+=`<path d="M${f1(x-30)} ${f1(y+10)}Q${f1(x-14)} ${f1(y+6)} ${f1(x)} ${f1(y)}" stroke="#fff" stroke-width="1.4" opacity=".5" fill="none"/><g transform="translate(${f1(x)} ${f1(y)}) rotate(-70)"><rect x="-1.6" y="-5" width="3.2" height="8" rx="1.6" fill="#fff"/><circle cx="0" cy="4.6" r="1.4" fill="#ffb84a"/></g>`;g+='<path d="M140 156V120" stroke="#555" stroke-width="1.4"/><path d="M140 120h14l-4 4 4 4h-14z" fill="#7cd67c"/>'}
 return g+(lift<240?`<g transform="translate(${f1(shake)} ${f1(-lift)})">${r}</g>`:'')+sm},d:null};
G.foguete.d=p=>G.foguete.live(p,0,false);

G.piramide={n:'Pirâmide',live:(p,t=0,run=false)=>{const W=run?t:0;let g='<path d="M0 158Q60 138 120 150T200 146V160H0z" fill="#e0b867"/>'+sand+'<path d="M150 158l16-22 16 22z" fill="#d9a85a" opacity=".6"/>';
 const tot=9*10/2+9/2|0;let n=c(p/.92)*45,cnt=0,last=null;
 for(let r=0;r<9;r++){const k=9-r;const w=k*11,x0=100-w/2,y=148-r*10;for(let i=0;i<k;i++){if(cnt>=n){r=99;break}const pp=Math.min(1,n-cnt);const dy=-(1-ez(pp))*8;g+=`<rect x="${f1(x0+i*11)}" y="${f1(y+dy)}" width="10.5" height="9.5" fill="${(r+i)%2?'#d9a85a':'#cc9a4c'}" opacity="${f1(ez(pp*1.5))}"/><path d="M${f1(x0+i*11)} ${f1(y+dy+.5)}h10.5" stroke="#e8c47c" stroke-width=".8" opacity="${f1(pp)}"/>`;last=[x0+i*11,y];cnt++}}
 /* rampa e operários puxando um bloco no trenó */
 if(p>.02&&p<.95&&last){const ry=last[1]+10;g+=`<path d="M10 158L${f1(last[0]-2)} ${f1(ry)}" stroke="#b08850" stroke-width="5" opacity=".8"/>`;const a=run?((W*.1)%1):.5,bx=10+(last[0]-12)*a,by=158-(158-ry)*a;
  g+=`<rect x="${f1(bx-5)}" y="${f1(by-9)}" width="10" height="8" fill="#cc9a4c"/><path d="M${f1(bx+5)} ${f1(by-4)}L${f1(bx+22)} ${f1(by-4-(158-ry)*.12)}" stroke="#7a5a3a" stroke-width=".8"/>`;
  g+=worker(bx+18,by-(158-ry)*.1,W,run?'pull':'idle',{s:.6,col:'#f4efd6',hat:'#f4efd6',sk:'#b07a4a'})+worker(bx+26,by-(158-ry)*.16,W,run?'pull':'idle',{s:.6,col:'#f4efd6',hat:'#f4efd6',sk:'#b07a4a',ph:.5})}
 /* camelo passeando */
 const cx=((t*6)%260)-30;g+=`<g transform="translate(${f1(200-cx)} 158) scale(-.8 .8)"><path d="M-10 -12q4-10 10-4q6-8 10 2h6l4-6h3l-2 8-3 4h-24z" fill="#b07a4a"/><path d="M-8 -6v6M-2 -6v6M6 -6v6M12 -6v6" stroke="#8a5a32" stroke-width="2" transform="translate(0 0)"/></g>`;
 return g+end(p,'<path d="M100 54l6 8h-12z" fill="#ffd23f"/><circle cx="100" cy="58" r="10" fill="#fff6b0" opacity="'+f1(.25+.2*Math.sin(t*3))+'"/>')},d:null};
G.piramide.d=p=>G.piramide.live(p,0,false);

G.robo={n:'Robô',live:(p,t=0,run=false)=>{const W=run?t:0,m='#9aa7b8',d='#6f7c8e',done=p>=.999;let g='<rect x="0" y="156" width="200" height="50" fill="#4a4744"/><path d="M0 156h200" stroke="#f2b51b" stroke-width="2" stroke-dasharray="8 6"/>';
 const pc=(th,svg)=>{const k=ez((p-th)/.1);return k>0?`<g transform="translate(0 ${f1(-(1-k)*30)})" opacity="${f1(Math.min(1,k*2))}">${svg}</g>`:''};
 g+=pc(.06,`<rect x="86" y="124" width="10" height="32" rx="2" fill="${d}"/><rect x="104" y="124" width="10" height="32" rx="2" fill="${d}"/><rect x="82" y="150" width="16" height="7" rx="2" fill="#3d3a38"/><rect x="102" y="150" width="16" height="7" rx="2" fill="#3d3a38"/>`);
 g+=pc(.24,`<rect x="76" y="88" width="48" height="38" rx="7" fill="${m}"/><rect x="86" y="96" width="28" height="18" rx="3" fill="#2a2f57"/>`+(p>.5?`<rect x="89" y="99" width="${f1(22*c((p-.5)/.4))}" height="3" rx="1" fill="#7cf0a8"/><circle cx="92" cy="108" r="1.6" fill="${Math.sin(t*5)>0?'#ff6fa8':'#55607a'}"/><circle cx="98" cy="108" r="1.6" fill="#ffd23f"/>`:''));
 const wv=done?Math.sin(t*5)*20:0;
 g+=pc(.4,`<g transform="rotate(${f1(-wv-(done?150:0))} 70 92)"><rect x="64" y="90" width="12" height="30" rx="6" fill="${d}"/><circle cx="70" cy="122" r="5" fill="${m}"/></g><rect x="124" y="90" width="12" height="30" rx="6" fill="${d}"/><circle cx="130" cy="122" r="5" fill="${m}"/>`);
 const bl=done&&(t%3.2)<.15?.3:1;
 g+=pc(.56,`<rect x="82" y="56" width="36" height="30" rx="7" fill="${m}"/><rect x="78" y="66" width="4" height="10" rx="2" fill="${d}"/><rect x="118" y="66" width="4" height="10" rx="2" fill="${d}"/>`)+at(p,.7,`<ellipse cx="94" cy="70" rx="4.5" ry="${f1(4.5*bl)}" fill="#7cf0ff"/><ellipse cx="106" cy="70" rx="4.5" ry="${f1(4.5*bl)}" fill="#7cf0ff"/><circle cx="95" cy="69" r="1.4" fill="#fff"/><circle cx="107" cy="69" r="1.4" fill="#fff"/>`+(done?'<path d="M93 79q7 5 14 0" stroke="#2a2f57" stroke-width="2" fill="none" stroke-linecap="round"/>':'<rect x="94" y="78" width="12" height="2" fill="#2a2f57"/>'))+at(p,.84,`<path d="M100 56V44" stroke="${d}" stroke-width="2"/><circle cx="100" cy="42" r="3.5" fill="${done&&Math.sin(t*6)>0?'#ff5a4f':'#e8432e'}"/>`);
 /* braço robótico de montagem */
 if(!done&&p>.02){const tgt=p<.24?[100,140]:p<.4?[100,106]:p<.56?[130,100]:[100,70];const sx=170,sy=156,a=Math.sin(W*1.7)*3;const ex=tgt[0]+12+a,ey=tgt[1]+Math.cos(W*2.3)*2;const mx=(sx+ex)/2+14,my=Math.min(sy,ey)-26;
  g+=`<rect x="162" y="150" width="16" height="8" rx="2" fill="#3d3a38"/><path d="M${sx} ${sy-4}L${f1(mx)} ${f1(my)}L${f1(ex)} ${f1(ey)}" stroke="#f2b51b" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${f1(mx)}" cy="${f1(my)}" r="3.4" fill="#3d3a38"/><path d="M${f1(ex)} ${f1(ey)}l-5 -3M${f1(ex)} ${f1(ey)}l-5 3" stroke="#3d3a38" stroke-width="2"/>`;
  if(run&&Math.sin(W*17)>0)for(let i=0;i<5;i++){const an=W*40+i*1.3;g+=`<circle cx="${f1(ex-6+Math.cos(an)*(3+i))}" cy="${f1(ey+Math.sin(an)*(3+i)+i)}" r=".8" fill="#ffe27a"/>`}
  g+=worker(40,156,W,run?'idle':'idle',{s:.7,col:'#fff',hat:'#7cf0ff'})+`<rect x="44" y="134" width="10" height="7" rx="1" fill="#2a2f57"/><rect x="45" y="135" width="8" height="5" fill="#7cf0a8" opacity="${f1(.6+.4*Math.sin(t*3))}"/>`}
 if(done)g+='<path d="M100 104l-4-4a3 3 0 0 1 4-4a3 3 0 0 1 4 4z" fill="#ff6fa8"/>';
 return g},d:null};
G.robo.d=p=>G.robo.live(p,0,false);

G.carro={n:'Carro',live:(p,t=0,run=false)=>{const W=run?t:0,done=p>=.999,drv=done?t:0;let g='<rect x="0" y="156" width="200" height="50" fill="#57534f"/>';
 /* fim: o carro sai andando (estrada e árvores correm) */
 const off=(drv*60)%36;g+=`<path d="M${f1(-off)} 170h${236}" stroke="#fff" stroke-dasharray="18 18" stroke-width="2"/>`;
 if(done)for(let i=0;i<4;i++){const x=200-((drv*40+i*60)%240);g+=`<rect x="${f1(x)}" y="132" width="3" height="24" fill="#7a4a2a"/>`+shrub(x+1.5,128,1.2)}
 else g+='<rect x="20" y="150" width="160" height="6" fill="#9a9590"/><path d="M30 150V120h4v30M166 150V120h4v30" stroke="#6f7c8e"/>';
 const bob=done?Math.sin(t*14)*.5:0,ws=drv*400;
 const wheel=(x)=>`<g transform="translate(${x} 142) rotate(${f1(ws%360)})"><circle r="12" fill="#222"/><circle r="6" fill="#bbb"/><path d="M0 -6V6M-6 0H6" stroke="#888" stroke-width="1.4"/></g>`;
 let car=at(p,.08,'<rect x="50" y="128" width="100" height="6" fill="#555"/><rect x="60" y="124" width="22" height="6" rx="1" fill="#6f7c8e"/>')+at(p,.2,wheel(72))+at(p,.28,wheel(128));
 const body=ez((p-.4)/.08);if(body>0)car+=`<path d="M46 136v-14q0-6 8-8h92q8 2 8 8v14z" fill="${p<.56?'#9aa7b8':'#2f63c9'}" opacity="${f1(body)}"/>`;
 const cab=ez((p-.5)/.08);if(cab>0)car+=`<path d="M70 114l12-20h36l14 20z" fill="${p<.56?'#9aa7b8':'#2f63c9'}" opacity="${f1(cab)}"/>`;
 /* pintura: a cor vai cobrindo da esquerda para a direita */
 const pt=c((p-.56)/.1);if(pt>0&&pt<1&&!done){car+=`<path d="M${f1(46+108*pt)} 90v48" stroke="#fff" stroke-width="1" opacity=".5"/>`}
 car+=at(p,.68,'<path d="M78 112l8-14h12v14zM104 112v-14h12l10 14z" fill="#bfe8ff"/><path d="M84 110l6-10" stroke="#fff" stroke-width="1.4" opacity=".6"/>')+at(p,.8,`<rect x="146" y="118" width="8" height="5" rx="1" fill="#ffe27a"/><rect x="46" y="118" width="6" height="5" rx="1" fill="#e5321f"/>`)+at(p,.88,'<path d="M60 120h40" stroke="#fff" stroke-width="2" opacity=".6"/><rect x="100" y="120" width="8" height="2" rx="1" fill="#ddd"/>');
 if(done)car+=`<path d="M154 118l30 -8v22z" fill="#ffe27a" opacity=".25"/>`;
 g+=`<g transform="translate(0 ${f1(bob)})">${car}</g>`;
 if(done)for(let i=0;i<4;i++){const a=((t*1.2)+i/4)%1;g+=`<circle cx="${f1(44-a*26)}" cy="${f1(132-a*6)}" r="${f1(2+a*5)}" fill="#cfd3d8" opacity="${f1((1-a)*.6)}"/>`}
 /* mecânicos */
 if(!done&&p>.02){g+=worker(p<.56?160:36,156,W,run?(p>.56&&p<.68?'paint':'hammer'):'idle',{s:.75,flip:p<.56,col:'#2f63c9',hat:'#e8432e',paint:'#2f63c9'});
  if(run&&p>.56&&p<.68)g+=puff(52,124,W,.8,3,'#7fa3e6',4)}
 return g},d:null};
G.carro.d=p=>G.carro.live(p,0,false);

G.lego={n:'Torre de blocos',live:(p,t=0,run=false)=>{const cols=['#e8432e','#2f63c9','#f6c21b','#3f9a4a','#7b5cc9','#ef7426'];const nn=c(p/.96)*14,n=Math.floor(nn),fr=nn-n;let g='<rect x="0" y="156" width="200" height="50" fill="#e9eaec"/><path d="M0 156h200" stroke="#cfd3d8" stroke-width="2"/>';
 const blk=(i,dy=0,sq=1)=>{const w=50-(i%3)*6,x=100-w/2+((i*7)%5-2)*2,y=148-i*8+dy,col=cols[i%6];return `<g transform="translate(100 ${f1(y+8)}) scale(${f1(1/sq)} ${f1(sq)}) translate(-100 ${f1(-(y+8))})"><rect x="${f1(x)}" y="${f1(y)}" width="${w}" height="8" rx="1.5" fill="${col}"/><rect x="${f1(x)}" y="${f1(y)}" width="${w}" height="2" rx="1" fill="#fff" opacity=".25"/><rect x="${f1(x+6)}" y="${f1(y-2.4)}" width="7" height="2.6" rx=".8" fill="${col}"/><rect x="${f1(x+w-13)}" y="${f1(y-2.4)}" width="7" height="2.6" rx=".8" fill="${col}"/></g>`};
 for(let i=0;i<n;i++){const sq=i===n-1&&fr<.25?1-.12*Math.sin(fr/.25*Math.PI):1;g+=blk(i,0,sq)}
 if(n<14&&p>0&&p<.999){const k=ez(fr*1.3);g+=`<g opacity="${f1(Math.min(1,fr*4))}">${blk(n,-(1-k)*60)}</g>`}
 /* criança/operário olhando, segurando o próximo bloco */
 g+=worker(150,156,run?t:0,run?'carry':'idle',{s:.8,flip:true,col:'#7b5cc9',hat:'#3f9a4a',load:cols[(n+1)%6]});
 return g+end(p,`<g transform="translate(100 ${f1(30-Math.abs(Math.sin(t*3))*4)})"><path d="M0 -8l2.6 5.4 5.9.9-4.3 4.1 1 5.9L0 5.5l-5.2 2.8 1-5.9-4.3-4.1 5.9-.9z" fill="#ffd23f"/></g>`)},d:null};
G.lego.d=p=>G.lego.live(p,0,false);

/* ===== Plantas: vaso e folhas mais caprichados, regador e joaninha quando o foco está rodando ===== */
const wcan=(t,run)=>{if(!run)return '';const cyc=t%14;if(cyc>4)return '';const a=cyc<.6?cyc/.6:cyc>3.4?(4-cyc)/.6:1,tilt=-ez(a)*35;let g=`<g transform="translate(${f1(40-(1-a)*30)} 70) rotate(${f1(tilt)})" opacity="${f1(a)}"><path d="M0 0h18l-2 14h-14z" fill="#4fa3e0"/><path d="M18 3l14 -6" stroke="#4fa3e0" stroke-width="3" stroke-linecap="round"/><path d="M2 0q7 -10 14 0" stroke="#2f7fc0" stroke-width="2" fill="none"/></g>`;
 if(a>.9)for(let i=0;i<6;i++){const k=((t*2.4)+i/6)%1;g+=`<path d="M${f1(66+i%3*3+k*6)} ${f1(62+k*58)}l-.8 3" stroke="#8fd0ff" stroke-width="1.4" stroke-linecap="round" opacity="${f1(1-k)}"/>`}return g};
const bug=(t,top)=>{const k=(t*.06)%2,a=k<1?k:2-k,x=72+a*56,y=128+Math.sin(a*30)*.4;return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${k<1?1:-1} 1)"><ellipse cx="0" cy="0" rx="3.2" ry="2.4" fill="#e5321f"/><path d="M0 -2.4v4.8" stroke="#222" stroke-width=".5"/><circle cx="-1.4" cy="-.6" r=".6" fill="#222"/><circle cx="1.3" cy=".7" r=".6" fill="#222"/><circle cx="3" cy="0" r="1.2" fill="#222"/></g>`};
['tomate','girassol','rosa','cacto'].forEach(k=>{const d=G[k].d;G[k].live=(p,t=0,run=false)=>d(p)+wcan(t,run&&p<.95)+(p>.3?bug(t):'')});

/* ===== Cenas novas (2026-12-10): farol, moinho, balão, árvore de Natal, acampamento, ilha, planeta, iglu ===== */
/* giro acumulado (velocidade × dt): nunca usar tempo absoluto × velocidade variável */
const spin=()=>{let a=20,last=0;return(t,v)=>{if(!t)return 20;const dt=last?Math.min(.1,Math.max(0,t-last)):0;last=t;a=(a+dt*v)%360;return a}};
const waves=(t,y0,col='#fff',n=3)=>{let g='';for(let i=0;i<n;i++){const y=y0+i*9,off=((t*(8+i*3))%40);let d=`M${f1(-40+off+(i%2)*20)} ${y}`;for(let x=-40+off+(i%2)*20;x<240;x+=20)d+=`q5 -3 10 0t10 0`;g+=`<path d="${d}" stroke="${col}" stroke-width="1.2" fill="none" opacity="${f1(.5-i*.12)}"/>`}return g};

G.farol={n:'Farol',live:(p,t=0,run=false)=>{const W=run?t:0,done=p>=.999;
 let g='<rect x="0" y="132" width="200" height="80" fill="#2f63c9"/><rect x="0" y="132" width="200" height="6" fill="#4f86df"/>'+waves(t,142);
 g+='<path d="M50 158Q58 136 78 134Q100 128 122 134Q144 136 152 158Z" fill="#6f6a65"/><path d="M62 146Q80 136 100 136" stroke="#8e8984" stroke-width="3" fill="none" stroke-linecap="round"/>';
 const bt=140,tp=62,hw=y=>17-(bt-y)/(bt-tp)*6;
 const nb=c((p-.04)/.56)*6,full=Math.floor(nb),fr=nb-full;
 for(let i=0;i<Math.min(6,full+1);i++){const y0=bt-i*13,y1=y0-13,k=i===full?ez(fr):1;if(k<=0)continue;const yt=y0-13*k;
  g+=`<path d="M${f1(100-hw(y0))} ${y0}L${f1(100-hw(yt))} ${f1(yt)}H${f1(100+hw(yt))}L${f1(100+hw(y0))} ${y0}Z" fill="${i%2?'#f4efd6':'#d8322a'}"/><path d="M${f1(100-hw(y0)+3)} ${y0}L${f1(100-hw(yt)+3)} ${f1(yt)}" stroke="#fff" stroke-width="2" opacity=".25"/>`}
 if(p>.04&&p<.62&&!done){const yt=bt-13*nb;g+=`<path d="M${f1(100-hw(yt)-5)} ${f1(yt)}V${bt}M${f1(100+hw(yt)+5)} ${f1(yt)}V${bt}" stroke="#9a7a55" stroke-width="1.2"/>`;for(let y=bt-8;y>yt;y-=10)g+=`<path d="M${f1(100-hw(y)-5)} ${y}h${f1(hw(y)*2+10)}" stroke="#9a7a55" stroke-width=".9"/>`}
 g+=at(p,.36,'<rect x="96" y="110" width="8" height="10" rx="4" fill="#2a3a5e"/>')+at(p,.48,'<rect x="96.5" y="86" width="7" height="9" rx="3.5" fill="#2a3a5e"/>');
 g+=at(p,.62,'<rect x="84" y="60" width="32" height="4" fill="#2a2f3a"/><path d="M84 60v-6M116 60v-6M84 55h32M92 55v5M100 55v5M108 55v5" stroke="#2a2f3a" stroke-width="1.2"/>');
 const lit=done?'#fff3a0':p>.9?'#ffe9a8':'#bfe8ff';
 g+=at(p,.7,`<rect x="89" y="40" width="22" height="16" fill="${lit}"/><path d="M96 40v16M104 40v16" stroke="#2a2f3a" stroke-width="1.2"/><rect x="88" y="38" width="24" height="3" fill="#2a2f3a"/>`);
 g+=at(p,.8,'<path d="M86 38Q100 22 114 38Z" fill="#d8322a"/><path d="M100 25v-6" stroke="#2a2f3a" stroke-width="1.4"/><circle cx="100" cy="18" r="1.8" fill="#2a2f3a"/>');
 if(done){const a=t*1.4,s=Math.cos(a),w=Math.abs(s);g+=`<circle cx="100" cy="48" r="${f1(14+4*Math.sin(t*3))}" fill="#fff3a0" opacity=".35"/>`;
  const L=w*95;if(s>0)g+=`<path d="M106 46L${f1(106+L)} ${f1(36)}L${f1(106+L)} ${f1(58)}Z" fill="#fff6c8" opacity="${f1(.18+w*.25)}"/>`;else g+=`<path d="M94 46L${f1(94-L)} ${f1(36)}L${f1(94-L)} ${f1(58)}Z" fill="#fff6c8" opacity="${f1(.18+w*.25)}"/>`}
 if(p>.8){const bx=40+((t*6)%120),by=170+Math.sin(t*1.6)*1.2;g+=`<g transform="translate(${f1(bx)} ${f1(by)})"><path d="M-9 0h18l-4 5h-10z" fill="#7a4a2a"/><path d="M0 0v-14l8 12z" fill="#fff"/><path d="M0 -1v-13" stroke="#5a3418" stroke-width="1"/></g>`}
 if(!done&&p>.02)g+=worker(66+Math.sin(W*.5)*4,140,W,run?(p<.6?'carry':'paint'):'idle',{s:.7,flip:false,col:'#2f63c9',hat:'#f6c21b',load:'#d8322a',paint:'#d8322a'});
 return g},d:null};
G.farol.d=p=>G.farol.live(p,0,false);

const moA=spin();
G.moinho={n:'Moinho de vento',live:(p,t=0,run=false)=>{const W=run?t:0,done=p>=.999;let g=hill+grass;
 const fl=c((p-.55)/.4),cols=['#e8432e','#ffd23f','#ff6fa8','#7b5cc9','#fff'];
 [[164,0],[174,1]].forEach(([y,row])=>{const n=Math.floor(fl*14);for(let i=0;i<14;i++){if(i>=n)break;const x=50+i*7.5+(row?3.5:0);g+=`<path d="M${x} ${y+4}v-5" stroke="#3f9a4a" stroke-width="1.2"/><path d="M${x-2.2} ${y-1}q2.2 -4 4.4 0q-2.2 2 -4.4 0z" fill="${cols[(Math.floor(i/3)+row)%5]}"/>`}});
 const h=ez(c(p/.48)),top=158-80*h,wd=y=>20-(158-y)/80*8;
 if(h>0){g+=`<path d="M${f1(100-wd(158))} 158L${f1(100-wd(top))} ${f1(top)}H${f1(100+wd(top))}L${f1(100+wd(158))} 158Z" fill="#e9dcc3"/><path d="M${f1(100-wd(158))} 158L${f1(100-wd(top))} ${f1(top)}h5L${f1(100-wd(158)+6)} 158Z" fill="#fff" opacity=".25"/>`;
  for(let y=150;y>top+2;y-=8)g+=`<path d="M${f1(100-wd(y))} ${y}H${f1(100+wd(y))}" stroke="#cdbb9a" stroke-width=".7"/>`}
 if(!done&&p<.5&&p>.02){g+=`<path d="M${f1(100-wd(top)-5)} ${f1(top)}V158M${f1(100+wd(top)+5)} ${f1(top)}V158" stroke="#9a7a55" stroke-width="1.2"/>`;g+=worker(f1(100+wd(top)+5),top+1,W,run?'hammer':'idle',{s:.6,flip:true,col:'#3f9a4a',hat:'#e8432e'})}
 g+=at(p,.5,'<path d="M86 79Q100 56 114 79Z" fill="#8b2e1f"/><path d="M86 79h28" stroke="#5a2a1e" stroke-width="2"/>');
 g+=at(p,.62,'<path d="M92 158v-16a8 8 0 0 1 16 0v16z" fill="#7a4a2a"/><circle cx="105" cy="151" r="1" fill="#f6c21b"/>')+at(p,.68,'<rect x="95" y="104" width="10" height="10" fill="#bfe8ff" stroke="#7a4a2a" stroke-width="1.6"/><path d="M100 104v10M95 109h10" stroke="#7a4a2a" stroke-width="1"/>');
 const bl=ez((p-.56)/.12);if(bl>0){const a=moA(t,run?120:done?70:14),L=40*bl;let b='';for(let i=0;i<4;i++)b+=`<g transform="rotate(${i*90})"><path d="M0 -3V${f1(-L)}" stroke="#5a3418" stroke-width="2"/><rect x="1" y="${f1(-L)}" width="${f1(9*bl)}" height="${f1(L-8)}" fill="#f4efd6" stroke="#9a7a55" stroke-width=".7"/><path d="M1 ${f1(-L+8)}h${f1(9*bl)}M1 ${f1(-L+16)}h${f1(9*bl)}M1 ${f1(-L+24)}h${f1(9*bl)}" stroke="#9a7a55" stroke-width=".5"/></g>`;
  g+=`<g transform="translate(100 80) rotate(${f1(a)})">${b}</g><circle cx="100" cy="80" r="4" fill="#5a3418"/><circle cx="100" cy="80" r="1.6" fill="#c8a070"/>`}
 if(p>.75){const k=done?t:W;g+=worker(70+Math.sin(k*.5)*14,158,k,run||done?'carry':'idle',{s:.7,flip:Math.cos(k*.5)<0,col:'#c8642f',hat:'#f4efd6',load:'#f4efd6'})}
 return g},d:null};
G.moinho.d=p=>G.moinho.live(p,0,false);

let balT=null;
G.balao={n:'Balão',live:(p,t=0,run=false)=>{const W=run?t:0,done=p>=.999;if(!done)balT=null;else if(t&&balT===null)balT=t;const L=done&&balT!==null&&t?t-balT:0;
 let g=hill+grass;const up=done?Math.min(26,L*L*2.2)-(L>3.5?Math.sin((L-3.5)*1.2)*3:0):0;
 g+=`<ellipse cx="100" cy="157" rx="${f1(22-up*.3)}" ry="2.6" fill="rgba(0,0,0,.18)"/>`;
 const k=ez((p-.12)/.6),R=8+26*k,rot=-78*Math.pow(1-k,1.4),top=114-R*1.95,cy=114-R*1.1;
 const cols=['#e8432e','#ffd23f','#2f63c9','#ffd23f','#e8432e','#3f9a4a'];
 const lens=w=>`M100 ${f1(top)}C${f1(100+w*1.33)} ${f1(top)} ${f1(100+w*1.33)} ${f1(cy+R*.45)} ${f1(100+w*.25)} 114L${f1(100-w*.25)} 114C${f1(100-w*1.33)} ${f1(cy+R*.45)} ${f1(100-w*1.33)} ${f1(top)} 100 ${f1(top)}Z`;
 let env='';if(p>.04){[1,.78,.54,.3].forEach((f,i)=>env+=`<path d="${lens(R*f)}" fill="${cols[i]}"/>`);env+=`<path d="${lens(R*.1)}" fill="${cols[4]}"/><path d="M${f1(100-R*.7)} ${f1(cy-R*.35)}q${f1(R*.2)} ${f1(-R*.45)} ${f1(R*.6)} ${f1(-R*.6)}" stroke="#fff" stroke-width="${f1(1+R*.06)}" opacity=".35" fill="none" stroke-linecap="round"/>`;
  env=`<g opacity="${f1(c((p-.04)/.06))}" transform="rotate(${f1(rot)} 100 114)">${env}</g>`}
 let bk=at(p,.02,'<rect x="91" y="128" width="18" height="13" rx="2" fill="#a0703f"/><path d="M91 132h18M91 136h18M96 128v13M104 128v13" stroke="#7a4a2a" stroke-width=".8"/><rect x="90" y="126.5" width="20" height="3" rx="1.5" fill="#7a4a2a"/>');
 if(p>.7)bk+=`<path d="M92 127L${f1(100-R*.26)} 114M108 127L${f1(100+R*.26)} 114" stroke="#5a3418" stroke-width=".8"/><rect x="97" y="118" width="6" height="5" rx="1" fill="#59606b"/>`;
 if((run&&p>.12)||done){const fl=.8+.3*Math.sin(t*31)+.15*Math.sin(t*17);bk+=`<path d="M97.5 118q2.5 ${f1(-9*fl)} 5 0z" fill="#f39a2b"/><path d="M98.8 118q1.2 ${f1(-5*fl)} 2.4 0z" fill="#ffe27a"/>`}
 if(p>.85)bk+=`<circle cx="104" cy="123" r="3" fill="#e0a87a"/><path d="M101 122a3 3 0 0 1 6 0z" fill="#2f63c9"/>`+(done?`<path d="M107 124l${f1(5+Math.sin(t*6)*2)} -6" stroke="#e0a87a" stroke-width="1.6" stroke-linecap="round"/>`:'');
 g+=`<g transform="translate(0 ${f1(-up)})">${env}${bk}</g>`;
 if(!done&&p>.02&&p<.75){g+=`<g transform="translate(58 150)"><circle r="7" fill="#59606b"/><circle r="5" fill="#3d3a38"/><path d="M0 -4V4M-4 0H4" stroke="#bbb" stroke-width="1.2" transform="rotate(${f1((W*900)%360)})"/><rect x="-3" y="6" width="6" height="4" fill="#59606b"/></g>`;
  if(run)for(let i=0;i<3;i++){const a=((W*1.5)+i/3)%1;g+=`<path d="M${f1(66+a*20)} ${f1(148-i*3)}h6" stroke="#fff" stroke-width="1" opacity="${f1(1-a)}" stroke-linecap="round"/>`}
  g+=worker(146,156,W,run?'pull':'idle',{s:.7,flip:true,col:'#e8742e',hat:'#2f63c9'})}
 return g},d:null};
G.balao.d=p=>G.balao.live(p,0,false);

G.natal={n:'Árvore de Natal',live:(p,t=0,run=false)=>{const W=run?t:0,done=p>=.999;
 let g='<rect x="0" y="156" width="200" height="50" fill="#8a5a3a"/><path d="M0 156h200" stroke="#6b4226" stroke-width="2"/><path d="M0 166h200M0 178h200" stroke="#7a4a2a" stroke-width=".8"/>';
 g+='<ellipse cx="100" cy="160" rx="44" ry="5" fill="#c9184a" opacity=".55"/>';
 g+=at(p,.02,'<rect x="95" y="138" width="10" height="12" fill="#6b4226"/><path d="M84 146h32l-4 12h-24z" fill="#c0392b"/><rect x="83" y="144" width="34" height="4" rx="1.5" fill="#e5c06a"/>');
 const tiers=[[.06,138,40,28],[.16,116,32,26],[.26,95,24,24]];
 tiers.forEach(([th,yb,hw,h])=>{const s=ez((p-th)/.1);if(s<=0)return;g+=`<g transform="translate(100 ${yb}) scale(${f1(s)}) translate(-100 ${-yb})"><path d="M${100-hw} ${yb}L100 ${yb-h-6}L${100+hw} ${yb}Q100 ${yb+5} ${100-hw} ${yb}Z" fill="#2e7d3a"/><path d="M100 ${yb-h-6}L${100+hw} ${yb}Q${100+hw*.5} ${yb+3} 100 ${yb+3}Z" fill="#256b30"/></g>`});
 const gl=c((p-.38)/.12);if(gl>0)[[86,128,114,122],[90,108,110,102],[93,88,107,84]].forEach(([x1,y1,x2,y2],i)=>{const k=c(gl*3-i);if(k>0)g+=`<path d="M${x1} ${y1}Q${f1(100)} ${f1(y1+6)} ${f1(x1+(x2-x1)*k)} ${f1(y1+(y2-y1)*k)}" stroke="#e5c06a" stroke-width="1.6" fill="none"/>`});
 const balls=[[78,134,'#d8322a'],[122,134,'#e5c06a'],[100,130,'#2f63c9'],[88,124,'#e5c06a'],[112,122,'#d8322a'],[82,112,'#2f63c9'],[118,112,'#e5c06a'],[100,108,'#d8322a'],[92,98,'#e5c06a'],[110,96,'#2f63c9'],[100,86,'#e5c06a'],[96,78,'#d8322a']];
 const nb=Math.floor(c((p-.5)/.26)*balls.length);balls.forEach(([x,y,col],i)=>{if(i<nb)g+=`<circle cx="${x}" cy="${y}" r="3.4" fill="${col}"/><circle cx="${x-1.1}" cy="${y-1.1}" r="1" fill="#fff" opacity=".6"/>`});
 if(p>.76){const lc=['#ffe27a','#ff6fa8','#7cf0ff','#7cd67c'],ph=Math.floor((t||0)*2.5);[[84,132],[96,136],[108,134],[118,128],[90,116],[104,114],[114,108],[86,104],[96,96],[106,92],[100,80],[92,86]].forEach(([x,y],i)=>{const on=!t||(i+ph)%3!==0;g+=`<circle cx="${x}" cy="${y}" r="${on?1.6:1.1}" fill="${lc[(i+ph)%4]}" opacity="${on?1:.45}"/>`+(on&&t?`<circle cx="${x}" cy="${y}" r="3.4" fill="${lc[(i+ph)%4]}" opacity=".25"/>`:'')})}
 g+=at(p,.84,'<rect x="58" y="142" width="16" height="14" rx="1.5" fill="#2f63c9"/><path d="M66 142v14M58 149h16" stroke="#ffd23f" stroke-width="2"/><path d="M66 142q-5 -5 -6 0M66 142q5 -5 6 0" stroke="#ffd23f" stroke-width="1.4" fill="none"/>')+at(p,.88,'<rect x="128" y="146" width="14" height="10" rx="1.5" fill="#7b5cc9"/><path d="M135 146v10M128 151h14" stroke="#fff" stroke-width="1.8"/>')+at(p,.92,'<rect x="140" y="138" width="11" height="18" rx="1.5" fill="#d8322a"/><path d="M145.5 138v18" stroke="#7cd67c" stroke-width="1.8"/>');
 const st=ez((p-.94)/.05);if(st>0){const r=done&&t?t*30:0,gw=done&&t?.35+.15*Math.sin(t*3):0;g+=`<g transform="translate(100 66) scale(${f1(st)}) rotate(${f1(Math.sin(r/30)*8)})">${gw?`<circle r="12" fill="#ffe27a" opacity="${f1(gw)}"/>`:''}<path d="M0 -8l2.4 5 5.6.8-4 3.9 1 5.5L0 4.6l-5 2.6 1-5.5-4-3.9 5.6-.8z" fill="#ffd23f" stroke="#e5a400" stroke-width=".6"/></g>`}
 if(!done&&p>.02)g+=worker(146+Math.sin(W*.6)*6,156,W,run?(p<.5?'carry':'paint'):'idle',{s:.75,flip:true,col:'#d8322a',hat:'#fff',paint:'#e5c06a',load:'#2e7d3a'});
 else if(done&&t)g+=worker(150,156,t,'wave',{s:.75,flip:true,col:'#d8322a',hat:'#fff'});
 return g},d:null};
G.natal.d=p=>G.natal.live(p,0,false);

G.acampamento={n:'Acampamento',live:(p,t=0,run=false)=>{const W=run?t:0,done=p>=.999;
 let g='<rect x="0" y="156" width="200" height="50" fill="#3f7a3a"/><path d="M0 156h200" stroke="#2f6a2c" stroke-width="3"/>';
 g+='<path d="M24 156L38 108L52 156ZM34 156L46 118L58 156ZM150 156L164 102L178 156ZM140 156L152 120L164 156Z" fill="#1f5a2c"/><path d="M38 108L45 132L31 132ZM164 102L171 128L157 128Z" fill="#2a6e38"/>';
 const pl=ez((p-.04)/.12),fb=ez((p-.18)/.2);
 if(pl>0)g+=`<path d="M56 156L${f1(56+20*pl)} ${f1(156-36*pl)}L${f1(56+40*pl)} 156" stroke="#7a4a2a" stroke-width="1.6" fill="none"/>`;
 if(fb>0)g+=`<path d="M56 156L76 120L96 156Z" fill="#e8742e" opacity="${f1(fb)}"/><path d="M76 120L96 156H86Z" fill="#c95a1e" opacity="${f1(fb)}"/>`;
 g+=at(p,.36,'<path d="M76 156L70 136L82 136Z" fill="#5a2a12"/><path d="M76 121v-4l7 2z" fill="#ffd23f"/>');
 g+=at(p,.42,'<path d="M110 156l26-6M110 150l26 6" stroke="#6b4226" stroke-width="4" stroke-linecap="round"/>'+[0,1,2,3,4,5,6].map(i=>{const a=i/7*6.28;return `<ellipse cx="${f1(123+Math.cos(a)*16)}" cy="${f1(156+Math.sin(a)*3)}" rx="3.2" ry="2" fill="#8e8984"/>`}).join(''));
 const fi=ez((p-.48)/.22);if(fi>0){const k=t?1:0,f1a=.85+.2*Math.sin(t*13)*k+.1*Math.sin(t*29)*k,f2=.85+.2*Math.sin(t*11+1)*k,s=fi*(done?1.25:1);
  g+=`<circle cx="123" cy="140" r="${f1(26*s)}" fill="#ffb347" opacity="${f1(.18*s)}"/><g transform="translate(123 152) scale(${f1(s)})"><path d="M-9 0Q-10 -12 ${f1(-2+Math.sin(t*5)*k)} ${f1(-24*f1a)}Q2 -10 9 0Z" fill="#e8432e"/><path d="M-5 0Q-6 -9 ${f1(1+Math.sin(t*7)*k)} ${f1(-17*f2)}Q3 -7 6 0Z" fill="#f39a2b"/><path d="M-2.5 0Q-3 -5 ${f1(.5+Math.sin(t*9)*.6*k)} ${f1(-10*f1a)}Q2 -4 3 0Z" fill="#ffe27a"/></g>`;
  if(t)for(let i=0;i<5;i++){const a=((t*.8)+i/5)%1;g+=`<circle cx="${f1(123+Math.sin(i*2.3+a*5)*6)}" cy="${f1(146-a*50*s)}" r="${f1(.9)}" fill="#ffd23f" opacity="${f1(1-a)}"/>`}
  if(t)for(let i=0;i<3;i++){const a=((t*.25)+i/3)%1;g+=`<circle cx="${f1(126+a*12+Math.sin(a*5+i)*3)}" cy="${f1(124-a*40)}" r="${f1(3+a*7)}" fill="#c9c4bd" opacity="${f1((1-a)*.35*fi)}"/>`}}
 g+=at(p,.78,'<rect x="140" y="148" width="18" height="6" rx="3" fill="#7a4a2a"/>');
 if(p>.8){const sit=`<g transform="translate(150 148)"><path d="M-4 0h8" stroke="#2a3a5e" stroke-width="4" stroke-linecap="round"/><rect x="-4" y="-12" width="8" height="12" rx="3" fill="#2f63c9"/><circle cx="0" cy="-16" r="4" fill="#e0a87a"/><path d="M-4.5 -17a4.5 4.5 0 0 1 9 0z" fill="#d8322a"/><path d="M-3 -8L-22 ${f1(-14+Math.sin((t||0)*1.5)*1.2)}" stroke="#6b4226" stroke-width="1"/><ellipse cx="-22.5" cy="${f1(-14+Math.sin((t||0)*1.5)*1.2)}" rx="2.4" ry="1.8" fill="${done?'#e0b080':'#fff'}"/></g>`;g+=sit}
 if(!done&&p>.02&&p<.8)g+=worker(p<.4?100:104,156,W,run?(p<.4?'hammer':'carry'):'idle',{s:.72,flip:p<.4,col:'#3f9a4a',hat:'#7a4a2a',load:'#6b4226'});
 if(done&&t)g+=`<g transform="translate(40 ${f1(70+Math.sin(t*.7)*4)})"><circle r="1.4" fill="#fff6b0"/><circle r="4" fill="#fff6b0" opacity="${f1(.2+.2*Math.sin(t*4))}"/></g>`;
 return g},d:null};
G.acampamento.d=p=>G.acampamento.live(p,0,false);

G.ilha={n:'Ilha tropical',live:(p,t=0,run=false)=>{const W=run?t:0,done=p>=.999;
 let g='<rect x="0" y="128" width="200" height="80" fill="#1fa3c9"/><rect x="0" y="128" width="200" height="5" fill="#5cc8e0"/>'+waves(t,138,'#e6fbff');
 g+='<path d="M40 160Q60 136 100 134Q140 136 160 160Z" fill="#f0d49a"/><path d="M48 150Q72 140 100 139" stroke="#fff" stroke-width="2" opacity=".4" fill="none"/>';
 const tr=ez(c((p-.06)/.5)),seg=9;let px=104,py=140;const sway=t?Math.sin(t*.9)*1.5:0;
 if(tr>0){for(let i=0;i<seg;i++){const nx=px+(-.7-i*.22)*tr+sway*i/9,ny=py-8*tr;g+=`<path d="M${f1(px-3.5)} ${f1(py)}L${f1(nx-3)} ${f1(ny)}H${f1(nx+3)}L${f1(px+3.5)} ${f1(py)}Z" fill="${i%2?'#9a6a3a':'#8a5a2e'}"/>`;px=nx;py=ny}}
 const lf=ez((p-.5)/.18);if(lf>0){let l='';[[-150,1],[-120,.9],[-60,.9],[-30,1],[-95,.75],[180,.8],[0,.8]].forEach(([a,s])=>{const L=34*s*lf,ws=t?Math.sin(t*1.3+a)*4:0;l+=`<g transform="rotate(${f1(a+ws)})"><path d="M0 0Q${f1(L*.5)} ${f1(-L*.28)} ${f1(L)} ${f1(L*.18)}Q${f1(L*.5)} ${f1(-L*.05)} 0 0Z" fill="#3f9a4a"/><path d="M0 0Q${f1(L*.5)} ${f1(-L*.2)} ${f1(L)} ${f1(L*.18)}" stroke="#2c7a37" stroke-width=".8" fill="none"/></g>`});g+=`<g transform="translate(${f1(px)} ${f1(py)})">${l}</g>`}
 const nc=Math.floor(c((p-.7)/.12)*3);for(let i=0;i<nc;i++)g+=`<circle cx="${f1(px-3+i*3.4)}" cy="${f1(py+4+(i%2)*1.6)}" r="2.8" fill="#6b4226"/>`;
 g+=at(p,.3,'<ellipse cx="72" cy="150" rx="5" ry="3" fill="#8e8984"/><path d="M128 148l3-5 3 5z" fill="#ff8fab"/>');
 if(p>.4&&t){const k=(t*.15)%2,a=k<1?k:2-k,x=64+a*60,leg=Math.sin(t*14)*1.2;g+=`<g transform="translate(${f1(x)} 152)"><path d="M-5 1l-3 ${f1(2+leg)}M-3 1l-2 ${f1(3-leg)}M5 1l3 ${f1(2-leg)}M3 1l2 ${f1(3+leg)}" stroke="#d8322a" stroke-width="1"/><ellipse cx="0" cy="0" rx="5" ry="3.2" fill="#e8432e"/><circle cx="-6.5" cy="-3" r="1.8" fill="#e8432e"/><circle cx="6.5" cy="-3" r="1.8" fill="#e8432e"/><circle cx="-1.5" cy="-3.2" r=".7" fill="#222"/><circle cx="1.5" cy="-3.2" r=".7" fill="#222"/></g>`}
 if(done&&t){const cyc=(t%7)/1.4;if(cyc<1){const x=40+cyc*40,y=140-Math.sin(cyc*Math.PI)*26,ang=-60+cyc*120;g+=`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)})"><path d="M-10 0Q0 -6 10 0Q0 4 -10 0Z" fill="#6f8fb0"/><path d="M-10 0l-4 -3v6z" fill="#6f8fb0"/><path d="M0 -3l-2 -4 4 3z" fill="#5a7a9a"/><circle cx="7" cy="-1" r=".7" fill="#222"/></g>`;if(cyc<.12||cyc>.88)g+=`<circle cx="${f1(cyc<.5?40:80)}" cy="140" r="4" fill="#fff" opacity=".7"/>`}}
 if(!done&&p>.02&&p<.68)g+=worker(132,148,W,run?'hammer':'idle',{s:.65,flip:true,col:'#ff8fab',hat:'#f6c21b'});
 return g},d:null};
G.ilha.d=p=>G.ilha.live(p,0,false);

G.planeta={n:'Planeta',live:(p,t=0,run=false)=>{const done=p>=.999,r=R(33);let g='<rect x="0" y="0" width="200" height="200" fill="#0d0b2a"/><circle cx="60" cy="70" r="60" fill="#3a2a7a" opacity=".25"/><circle cx="150" cy="140" r="50" fill="#1f4a7a" opacity=".25"/>';
 for(let i=0;i<46;i++){const x=r()*200,y=r()*200,rr=r()*.9+.3,tw=t?.4+.4*Math.abs(Math.sin(t*1.5+i)):.6;g+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(rr)}" fill="#fff" opacity="${f1(tw)}"/>`}
 const dust=1-ez((p-.1)/.4),sp=t?t*.4:0;if(dust>0)for(let i=0;i<40;i++){const a=i*2.4+sp*(1+i%3*.3),rad=(20+((i*37)%40))*(.4+dust*.6);g+=`<circle cx="${f1(100+Math.cos(a)*rad)}" cy="${f1(100+Math.sin(a)*rad*.45)}" r="${f1(1+(i%3)*.5)}" fill="${i%2?'#e8a86a':'#c9a0ff'}" opacity="${f1(dust*.8)}"/>`}
 const pr=ez((p-.12)/.48)*30;const ring=ez((p-.62)/.14),ra=-14;
 const ringPath=(half)=>`<path d="M${f1(100-50*ring)} 100A${f1(50*ring)} ${f1(13*ring)} 0 0 ${half} ${f1(100+50*ring)} 100" stroke="#e5c06a" stroke-width="${f1(5*ring)}" fill="none" opacity=".85"/><path d="M${f1(100-42*ring)} 100A${f1(42*ring)} ${f1(10*ring)} 0 0 ${half} ${f1(100+42*ring)} 100" stroke="#f4dfa0" stroke-width="${f1(2*ring)}" fill="none" opacity=".7"/>`;
 if(ring>0)g+=`<g transform="rotate(${ra} 100 100)">${ringPath(1)}</g>`;
 if(pr>0){g+=`<circle cx="100" cy="100" r="${f1(pr)}" fill="#e0844a"/>`;const bands=[[-.5,.16,'#f4b36a'],[-.1,.12,'#c9603a'],[.25,.14,'#f4c58a'],[.55,.1,'#b8502e']];
  bands.forEach(([o,h,col])=>{const y=100+o*pr,hw=Math.sqrt(Math.max(0,pr*pr-(o*pr)*(o*pr)));if(hw>1)g+=`<ellipse cx="100" cy="${f1(y)}" rx="${f1(hw*.98)}" ry="${f1(h*pr*.5)}" fill="${col}" opacity=".8"/>`});
  if(p>.5)g+=`<ellipse cx="${f1(100+pr*.3)}" cy="${f1(100+pr*.32)}" rx="${f1(pr*.16)}" ry="${f1(pr*.09)}" fill="#a8402a" opacity="${f1(c((p-.5)/.1))}"/>`;
  g+=`<circle cx="100" cy="100" r="${f1(pr)}" fill="none" stroke="#fff" stroke-width="1" opacity=".15"/><path d="M${f1(100-pr*.55)} ${f1(100-pr*.6)}a${f1(pr)} ${f1(pr)} 0 0 1 ${f1(pr*1.1)} ${f1(-pr*.2)}" stroke="#fff" stroke-width="${f1(pr*.12)}" opacity=".18" fill="none" stroke-linecap="round"/><path d="M${f1(100+pr*.1)} ${f1(100+pr)}A${f1(pr)} ${f1(pr)} 0 0 0 ${f1(100+pr)} ${f1(100)}A${f1(pr*1.25)} ${f1(pr*1.25)} 0 0 1 ${f1(100+pr*.1)} ${f1(100+pr)}Z" fill="#000" opacity=".22"/>`}
 if(ring>0)g+=`<g transform="rotate(${ra} 100 100)">${ringPath(0)}</g>`;
 const mo=ez((p-.78)/.1);if(mo>0){const a=(t||0)*.55+1,mx=100+Math.cos(a)*62,my=100+Math.sin(a)*20,front=Math.sin(a)>0;const m=`<circle cx="${f1(mx)}" cy="${f1(my)}" r="${f1(5*mo)}" fill="#c9c4bd"/><circle cx="${f1(mx-1.5)}" cy="${f1(my-1)}" r="${f1(1.2*mo)}" fill="#a39e98"/>`;g=front?g+m:g.replace('<circle cx="100" cy="100" r="'+f1(pr)+'" fill="#e0844a"/>',m+'<circle cx="100" cy="100" r="'+f1(pr)+'" fill="#e0844a"/>')}
 if(done&&t){const a=(t*.09)%1,x=200-a*260,y=30+a*40;g+=`<path d="M${f1(x)} ${f1(y)}L${f1(x+40)} ${f1(y-8)}" stroke="#bfe8ff" stroke-width="2" opacity=".4" stroke-linecap="round"/><circle cx="${f1(x)}" cy="${f1(y)}" r="2.2" fill="#fff"/>`;
  const sa=t*.8;g+=`<g transform="translate(${f1(100+Math.cos(-sa)*44)} ${f1(100+Math.sin(-sa)*44)})"><rect x="-2" y="-2" width="4" height="4" fill="#d8dce2"/><rect x="-9" y="-1.2" width="6" height="2.4" fill="#2f63c9"/><rect x="3" y="-1.2" width="6" height="2.4" fill="#2f63c9"/></g>`}
 return g},d:null};
G.planeta.d=p=>G.planeta.live(p,0,false);

G.iglu={n:'Iglu',live:(p,t=0,run=false)=>{const W=run?t:0,done=p>=.999;
 let g='<rect x="0" y="150" width="200" height="60" fill="#f4f7ff"/><path d="M0 150Q50 144 100 150T200 148" stroke="#dfe7f5" stroke-width="3" fill="none"/><path d="M20 150L46 112L72 150ZM140 150L162 120L184 150Z" fill="#dfe7f5"/><path d="M46 112L54 124L38 124ZM162 120L168 130L156 130Z" fill="#fff"/>';
 const rows=[[150,50,7],[141,50,7],[132,48,6],[123,44,6],[114,36,5],[106,26,4]];
 const tot=rows.reduce((s,r)=>s+r[2],0),nb=c((p-.04)/.6)*tot,full=Math.floor(nb),fr=nb-full;let idx=0;
 let ib='';rows.forEach(([y,hw,n],ri)=>{const w=hw*2/n;for(let k=0;k<n;k++,idx++){if(idx>full)return;let dy=0,op=1;if(idx===full){if(full>=tot)return;dy=-(1-ez(fr))*16;op=ez(fr*2)}
  const x=100-hw+k*w;ib+=`<rect x="${f1(x+.4)}" y="${f1(y-9+dy)}" width="${f1(w-.8)}" height="8.6" rx="1.4" fill="${(ri+k)%3?'#eaf4ff':'#d7e9fb'}" stroke="#b8d4ee" stroke-width=".6" opacity="${f1(op)}"/>`}});
 g+=`<clipPath id="iglc"><path d="M54 151A46 54 0 0 1 146 151Z"/></clipPath><g clip-path="url(#iglc)">${ib}</g>`;if(full>=tot)g+='<path d="M54 151A46 54 0 0 1 146 151" fill="none" stroke="#b8d4ee" stroke-width="1"/>';
 
 const tu=ez((p-.7)/.1);if(tu>0)g+=`<path d="M86 151v-12a14 12 0 0 1 28 0v12z" fill="#e2effc" stroke="#b8d4ee" stroke-width=".8" opacity="${f1(tu)}"/><path d="M92 151v-9a8 8 0 0 1 16 0v9z" fill="${done?'#ffcf6a':'#3a4a66'}" opacity="${f1(tu)}"/>`;
 if(done)g+=`<path d="M92 151v-9a8 8 0 0 1 16 0v9z" fill="#ffe9a8" opacity="${f1(.25+.15*Math.sin((t||0)*5))}"/><ellipse cx="100" cy="156" rx="16" ry="3" fill="#ffd98a" opacity=".35"/>`;
 g+=at(p,.82,'<rect x="140" y="140" width="3" height="16" fill="#7a4a2a"/><path d="M143 141h12l-3 4 3 4h-12z" fill="#e8432e"/>');
 if(p>.5&&t){const k=(t*.12)%2,a=k<1?k:2-k,x=150-a*86,dir=k<1?-1:1,wd=Math.sin(t*9)*6;if(x<84||x>116||!done)g+=`<g transform="translate(${f1(x)} 158) scale(${dir} 1) rotate(${f1(wd)})"><ellipse cx="0" cy="-8" rx="5" ry="8" fill="#22283a"/><ellipse cx="1" cy="-7" rx="3.2" ry="6" fill="#fff"/><circle cx="0" cy="-16" r="4" fill="#22283a"/><circle cx="1.5" cy="-16.5" r=".8" fill="#fff"/><path d="M3.5 -15.5l3 1-3 1z" fill="#f39a2b"/><path d="M-3 0h3M1 0h3" stroke="#f39a2b" stroke-width="1.6" stroke-linecap="round"/></g>`}
 if(!done&&p>.02&&p<.82)g+=worker(58,156,W,run?'carry':'idle',{s:.75,col:'#2f63c9',hat:'#e8432e',load:'#eaf4ff'});
 return g},d:null};
G.iglu.d=p=>G.iglu.live(p,0,false);

/* ===== Clima e vida ao redor de cada cena (cada uma tem o seu céu) =====
 sky: day | indoor | night | snow | desert | sea | forest | zen | city | none
 cl: nº de nuvens, cs: [vel. mín, máx] em px/s, cst: puffy|wisp|storm, fly: bird|flock|gull|eagle|butterfly|bee|plane|bat|none
 pt: partícula ambiente, bc: cores da comemoração */
window.GROWER_AMB={
 tomate:{sky:'day',cl:3,cs:[3,6],fly:'butterfly',pt:'pollen',bc:['#e5321f','#ffd23f','#7cd67c']},
 girassol:{sky:'day',cl:2,cs:[2,4],fly:'bee',pt:'pollen',sun:1.35,bc:['#ffd84a','#f6c21b','#fff']},
 rosa:{sky:'day',cl:3,cs:[3,5],cst:'wisp',fly:'butterfly',pt:'petal',ptc:'#e5385f',bc:['#e5385f','#ff8fab','#fff']},
 cerejeira:{sky:'zen',cl:2,cs:[2,3],cst:'wisp',fly:'bird',pt:'petal',ptc:'#ffb3cf',ptr:2.5,bc:['#f7a3c6','#fbc4dc','#fff']},
 macieira:{sky:'day',cl:4,cs:[3,7],fly:'flock',pt:'leaf',bc:['#e5321f','#7cd67c','#fff']},
 cacto:{sky:'desert',cl:1,cs:[2,3],cst:'wisp',fly:'eagle',pt:'sand',sun:1.4,bc:['#ff6fa8','#ffd23f','#fff']},
 bonsai:{sky:'zen',cl:2,cs:[1.2,2],cst:'wisp',fly:'bird',pt:'mote',bc:['#5cb85c','#fff','#ffd23f']},
 cogumelos:{sky:'forest',cl:0,fly:'none',pt:'firefly',bc:['#d9407a','#7b5cc9','#fff6b0']},
 casa:{sky:'day',cl:3,cs:[4,8],fly:'bird',pt:'dust',bc:['#c8642f','#ffd23f','#fff']},
 pc:{sky:'indoor',pt:'mote',bc:['#8fb0ff','#7cd67c','#ffd23f']},
 foguete:{sky:'day',cl:3,cs:[8,14],cst:'wisp',fly:'plane',pt:'dust',bc:['#e8432e','#ffd23f','#fff']},
 castelo:{sky:'day',cl:4,cs:[3,6],fly:'flock',pt:'mote',bc:['#2f63c9','#e8432e','#ffd23f']},
 bolo:{sky:'indoor',pt:'mote',bc:['#ff6fa8','#ffd23f','#7cd6ff','#7cd67c'],conf:1},
 predio:{sky:'city',cl:3,cs:[6,11],fly:'plane',pt:'dust',bc:['#ffe27a','#8fb0ff','#fff']},
 boneco:{sky:'snow',cl:4,cs:[2,4],cst:'storm',fly:'none',pt:'snow',bc:['#fff','#bfe8ff','#e8432e']},
 barco:{sky:'sea',cl:3,cs:[5,9],fly:'gull',pt:'spray',bc:['#fff','#bfe8ff','#e8432e']},
 pintura:{sky:'indoor',pt:'mote',bc:['#e8432e','#2f63c9','#ffd23f','#7cd67c'],conf:1},
 livro:{sky:'indoor',pt:'mote',bc:['#f4efd6','#e8432e','#ffd23f']},
 robo:{sky:'indoor',pt:'spark',bc:['#7cf0ff','#ff6fa8','#ffd23f']},
 lego:{sky:'indoor',pt:'mote',bc:['#e8432e','#2f63c9','#f6c21b','#3f9a4a'],conf:1},
 aquario:{sky:'indoor',pt:'bubble',bc:['#4fa3e0','#fff','#ffd23f']},
 ponte:{sky:'sea',cl:3,cs:[4,7],fly:'gull',pt:'spray',bc:['#e8432e','#fff','#ffd23f']},
 carro:{sky:'day',cl:2,cs:[5,9],cst:'wisp',fly:'bird',pt:'dust',bc:['#2f63c9','#fff','#ffd23f']},
 piramide:{sky:'desert',cl:0,fly:'eagle',pt:'sand',sun:1.5,bc:['#ffd23f','#d9a85a','#fff']},
 montanha:{sky:'day',cl:4,cs:[9,15],cst:'wisp',fly:'eagle',pt:'snow',ptr:.8,bc:['#e8432e','#fff','#8fb0ff']},
 constelacao:{sky:'night',fly:'none',pt:'mote',bc:['#fff6b0','#8fb0ff','#fff']},
 cafe:{sky:'indoor',pt:'steam',bc:['#c08a5a','#fff','#f39a2b']},
 jardim:{sky:'day',cl:3,cs:[2,5],fly:'butterfly',fly2:'bee',pt:'pollen',bc:['#ff6fa8','#ffd23f','#7b5cc9','#fff']},
 iglu:{sky:'snow',cl:3,cs:[2,4],cst:'wisp',fly:'none',pt:'snow',ptr:.7,bc:['#fff','#bfe8ff','#7cd6ff']},
 farol:{sky:'sea',cl:3,cs:[5,10],cst:'wisp',fly:'gull',pt:'spray',bc:['#d8322a','#fff','#fff3a0']},
 moinho:{sky:'day',cl:4,cs:[6,11],fly:'flock',pt:'petal',ptc:'#ff6fa8',ptr:1.2,bc:['#e8432e','#ffd23f','#ff6fa8','#fff']},
 balao:{sky:'day',cl:5,cs:[3,6],fly:'bird',pt:'mote',bc:['#e8432e','#ffd23f','#2f63c9','#3f9a4a'],conf:1},
 natal:{sky:'indoor',pt:'mote',bc:['#d8322a','#2e7d3a','#ffd23f','#fff'],conf:1},
 acampamento:{sky:'forest',cl:0,fly:'none',pt:'firefly',bc:['#f39a2b','#ffe27a','#e8432e']},
 ilha:{sky:'sea',cl:2,cs:[3,5],fly:'gull',pt:'spray',sun:1.3,bc:['#1fa3c9','#ffd23f','#3f9a4a','#fff']},
 planeta:{sky:'night',fly:'none',pt:'mote',bc:['#e0844a','#e5c06a','#c9a0ff','#fff']},
 estudio:{sky:'none',pt:'none',bc:['#ff6fa8','#ffd23f','#7cf0a8','#4fa3ff'],conf:1}
};
window.GROWERS=G;
})();
