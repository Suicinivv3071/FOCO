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
const pot=(col='#c8642f',rim='#dc7a42')=>`<path d="M72 132h56l-6 26h-44z" fill="${col}"/><rect x="68" y="126" width="64" height="9" rx="3" fill="${rim}"/><ellipse cx="100" cy="127" rx="28" ry="3" fill="#5a3418"/><path d="M78 142h44" stroke="rgba(0,0,0,.15)" stroke-width="2"/>`;
const leaf=(x,y,d,s,col='#3f9a4a')=>`<path d="M${x} ${y}q${d*14*s} ${-11*s} ${d*28*s} ${-4*s}q${-d*11*s} ${13*s} ${-d*28*s} ${4*s}Z" fill="${col}"/><path d="M${x} ${y}l${d*22*s} ${-3*s}" stroke="rgba(0,0,0,.18)" stroke-width="1.2"/>`;
/* planta em vaso genérica: retorna {g, top} */
const stemPlant=(p,max=72,nLeaves=4,col='#3f9a4a')=>{const h=4+c(p/.75)*max,top=127-h;let g=`<path d="M100 127Q95 ${127-h*.5} 100 ${top}" stroke="${col}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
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
G.casa={n:'Casa em obra',d:p=>{let g=grass+at(p,.02,'<rect x="58" y="150" width="84" height="8" fill="#9a9590"/>');
 const rows=Math.floor(c((p-.05)/.45)*8);for(let r=0;r<rows;r++){const y=144-r*6;for(let i=0;i<7;i++)g+=`<rect x="${60+i*11+(r%2?5:0)}" y="${y}" width="${i===6&&r%2?6:10}" height="5" fill="${(r+i)%3?'#c8642f':'#b4552a'}"/>`}
 if(p<.7&&p>.05)g+=`<path d="M152 158V40h4v118M140 44h46M156 44l-34 0" stroke="#f6c21b" stroke-width="3"/><path d="M128 44v${20+p*30}" stroke="#555" stroke-width="1.5"/><rect x="123" y="${62+p*30}" width="10" height="6" fill="#c8642f"/>`;
 g+=at(p,.52,'<rect x="92" y="124" width="16" height="26" rx="2" fill="#7a4a2a"/><circle cx="104" cy="138" r="1.6" fill="#f6c21b"/>');
 g+=at(p,.56,'<rect x="66" y="122" width="16" height="14" fill="#bfe8ff" stroke="#fff" stroke-width="2"/>')+at(p,.6,'<rect x="118" y="122" width="16" height="14" fill="#bfe8ff" stroke="#fff" stroke-width="2"/>');
 g+=at(p,.68,'<path d="M52 104l48-30 48 30z" fill="#8b2e1f"/><path d="M56 104h88" stroke="#6a2216" stroke-width="3"/>');
 g+=at(p,.78,'<rect x="122" y="76" width="10" height="18" fill="#7a3a2a"/>')+at(p,.86,'<circle cx="128" cy="68" r="5" fill="#ddd" opacity=".7"/><circle cx="134" cy="58" r="7" fill="#ddd" opacity=".5"/>');
 g+=at(p,.92,'<path d="M40 150h20M140 150h22M44 144v14M54 144v14M146 144v14M156 144v14" stroke="#fff" stroke-width="2.5"/>');
 g+=end(p,'<circle cx="62" cy="152" r="3" fill="#ff6fa8"/><circle cx="70" cy="153" r="3" fill="#ffd23f"/><circle cx="136" cy="153" r="3" fill="#ff6fa8"/>'+sparkle([[60,70],[146,80]]));return g}};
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
G.foguete={n:'Foguete',d:p=>{const lift=p>=.999?18:0;let g='<rect x="0" y="156" width="200" height="50" fill="#57534f"/><path d="M60 156V60M60 70h18M60 100h18M60 130h18" stroke="#9a9590" stroke-width="3"/>';
 let r='';[[.08,132,'#e9eaec'],[.22,112,'#e9eaec'],[.36,92,'#e8432e'],[.5,72,'#e9eaec']].forEach(([th,y,col])=>r+=at(p,th,`<rect x="88" y="${y}" width="24" height="20" fill="${col}" stroke="#bbb" stroke-width="1"/>`));
 r+=at(p,.62,'<circle cx="100" cy="98" r="6" fill="#8fb0ff" stroke="#fff" stroke-width="2"/>')+at(p,.72,'<path d="M88 152l-12 6v-20l12-10zM112 152l12 6v-20l-12-10z" fill="#e8432e"/>')+at(p,.84,'<path d="M88 72q12-30 24 0z" fill="#e8432e"/>');
 if(p>=.999)r+='<path d="M92 152q8 28 16 0z" fill="#ffd23f"/><path d="M95 152q5 16 10 0z" fill="#fff"/><circle cx="80" cy="164" r="10" fill="#ddd" opacity=".7"/><circle cx="120" cy="166" r="12" fill="#ddd" opacity=".7"/>';
 return g+`<g transform="translate(0 ${-lift})">${r}</g>`+end(p,sparkle([[140,50],[150,90]]))}};
G.castelo={n:'Castelo',d:p=>{let g=grass;const st='#b9b4ae',dk='#8e8984';
 g+=at(p,.08,`<rect x="50" y="92" width="22" height="64" fill="${st}"/>`)+at(p,.2,`<rect x="128" y="92" width="22" height="64" fill="${st}"/>`)+at(p,.34,`<rect x="72" y="112" width="56" height="44" fill="${dk}"/>`)+at(p,.46,'<path d="M90 156v-20a10 10 0 0 1 20 0v20z" fill="#5a3418"/>')+at(p,.56,`<rect x="86" y="72" width="28" height="40" fill="${st}"/><rect x="96" y="84" width="8" height="12" rx="4" fill="#2a2f57"/>`);
 g+=at(p,.7,[50,58,66,128,136,144,86,94,102,110].map((x,i)=>`<rect x="${x}" y="${i<6?86:66}" width="6" height="6" fill="${st}"/>`).join(''));
 g+=at(p,.82,'<path d="M50 92l11-18 11 18zM128 92l11-18 11 18z" fill="#2f63c9"/>')+at(p,.92,'<path d="M100 66V44" stroke="#555" stroke-width="2"/><path d="M100 44h16l-4 5 4 5h-16z" fill="#e8432e"/>');
 return g+end(p,sparkle([[40,60],[160,60]]))}};
G.bolo={n:'Bolo',d:p=>{let g='<rect x="0" y="156" width="200" height="50" fill="#f4efd6"/><ellipse cx="100" cy="152" rx="56" ry="7" fill="#fff" stroke="#ddd"/>';
 g+=sc(p,.06,100,150,'<rect x="54" y="122" width="92" height="28" rx="6" fill="#8b4a2b"/>')+sc(p,.28,100,122,'<rect x="64" y="98" width="72" height="24" rx="6" fill="#f7a3c6"/>')+sc(p,.48,100,98,'<rect x="74" y="78" width="52" height="20" rx="6" fill="#fff3d6"/>');
 g+=at(p,.64,'<path d="M54 126q6 8 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0M64 102q6 7 12 0t12 0 12 0 12 0 12 0 12 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>');
 g+=at(p,.76,'<circle cx="86" cy="76" r="4" fill="#e5321f"/><circle cx="114" cy="76" r="4" fill="#e5321f"/>')+at(p,.86,'<rect x="96" y="58" width="4" height="20" fill="#8fb0ff"/><rect x="104" y="60" width="4" height="18" fill="#ffd23f"/>');
 return g+end(p,'<path d="M98 58q-3-6 0-10q3 4 0 10zM106 60q-3-6 0-10q3 4 0 10z" fill="#f39a2b"/>'+sparkle([[56,62],[144,60]]))}};
G.predio={n:'Arranha-céu',d:p=>{const f=Math.floor(c(p/.92)*12),r=R(3);let g='<rect x="0" y="156" width="200" height="50" fill="#57534f"/>';
 for(let i=0;i<f;i++){const y=148-i*9;g+=`<rect x="76" y="${y}" width="48" height="9" fill="${i%2?'#5a7fa8':'#4c6f96'}"/>`;for(let k=0;k<4;k++)g+=`<rect x="${80+k*11}" y="${y+2}" width="7" height="5" fill="${r()>.45?'#ffe27a':'#2a2f57'}"/>`}
 const top=157-f*9;if(p<.999&&p>.05)g+=`<path d="M128 158V${top-24}M120 ${top-20}h40" stroke="#f6c21b" stroke-width="3"/><path d="M150 ${top-20}v14" stroke="#555"/>`;
 return g+end(p,`<path d="M100 ${top}v-16" stroke="#ccc" stroke-width="2"/><circle cx="100" cy="${top-17}" r="2.5" fill="#e5321f"/>`+sparkle([[60,60],[146,46]]))}};
G.boneco={a:1,n:'Boneco de neve',d:p=>{let g='<rect x="0" y="150" width="200" height="56" fill="#f4f7ff"/>';const r=R(4);
 for(let i=0;i<16;i++)g+=`<circle cx="${30+r()*140}" cy="${(r()*130+(Date.now()/40)%130)%130+20}" r="1.6" fill="#fff"/>`;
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
G.robo={n:'Robô',d:p=>{let g='<rect x="0" y="156" width="200" height="50" fill="#57534f"/>';const m='#9aa7b8',d='#6f7c8e';
 g+=at(p,.06,`<rect x="86" y="124" width="10" height="32" fill="${d}"/><rect x="104" y="124" width="10" height="32" fill="${d}"/><rect x="82" y="152" width="16" height="6" rx="2" fill="#3d3a38"/><rect x="102" y="152" width="16" height="6" rx="2" fill="#3d3a38"/>`);
 g+=at(p,.26,`<rect x="78" y="88" width="44" height="38" rx="6" fill="${m}"/><rect x="88" y="98" width="24" height="14" rx="3" fill="#2a2f57"/>`)+at(p,.42,`<rect x="64" y="90" width="12" height="30" rx="6" fill="${d}"/><rect x="124" y="90" width="12" height="30" rx="6" fill="${d}"/>`);
 g+=at(p,.58,`<rect x="84" y="58" width="32" height="28" rx="6" fill="${m}"/>`)+at(p,.72,'<circle cx="94" cy="72" r="4" fill="#7cf0ff"/><circle cx="106" cy="72" r="4" fill="#7cf0ff"/><rect x="94" y="79" width="12" height="2" fill="#2a2f57"/>')+at(p,.84,'<path d="M100 58V46" stroke="#6f7c8e" stroke-width="2"/><circle cx="100" cy="44" r="3.5" fill="#e8432e"/>');
 return g+end(p,'<path d="M100 104l-4-4a3 3 0 0 1 4-4a3 3 0 0 1 4 4z" fill="#ff6fa8"/><path d="M64 90l-8-14M136 90l8-14" stroke="#6f7c8e" stroke-width="6" stroke-linecap="round"/>'+sparkle([[52,50],[150,50]]))}};
G.lego={n:'Torre de blocos',d:p=>{const cols=['#e8432e','#2f63c9','#f6c21b','#3f9a4a','#7b5cc9','#ef7426'];const n=Math.floor(c(p/.96)*14);let g='<rect x="0" y="156" width="200" height="50" fill="#e9eaec"/>';
 for(let i=0;i<n;i++){const row=i,w=50-(row%3)*6,x=100-w/2+((row*7)%5-2)*2,y=148-row*8;g+=`<rect x="${x}" y="${y}" width="${w}" height="8" rx="1.5" fill="${cols[i%6]}"/><rect x="${x+6}" y="${y-2}" width="6" height="2" fill="${cols[i%6]}"/><rect x="${x+w-12}" y="${y-2}" width="6" height="2" fill="${cols[i%6]}"/>`}
 return g+end(p,'<path d="M100 36l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#ffd23f"/>'+sparkle([[52,60],[150,60]]))}};
G.aquario={a:1,n:'Aquário',d:p=>{let g='<rect x="0" y="156" width="200" height="50" fill="#a07a55"/><rect x="52" y="70" width="96" height="86" rx="6" fill="rgba(255,255,255,.25)" stroke="#e9f4ff" stroke-width="3"/>';
 const wl=c(p/.4);if(wl>0)g+=`<rect x="54" y="${154-82*wl}" width="92" height="${82*wl}" fill="#4fa3e0" opacity=".8"/>`;
 g+=at(p,.44,'<path d="M54 154q20-10 46-4t46-2v6h-92z" fill="#e6c27a"/>')+at(p,.54,'<path d="M70 150q-6-20 2-36M74 150q8-16 0-30M130 150q-6-24 4-40" stroke="#3f9a4a" stroke-width="4" fill="none"/>');
 const t=Date.now()/900;[[.64,'#f39a2b',0],[.74,'#ffd23f',2],[.84,'#ff6fa8',4]].forEach(([th,col,o])=>{if(p>th){const x=80+Math.sin(t+o)*24,y=100+o*6+Math.cos(t*1.3+o)*4,dir=Math.cos(t+o)>0?1:-1;g+=`<g transform="translate(${x} ${y}) scale(${dir} 1)"><ellipse cx="0" cy="0" rx="9" ry="6" fill="${col}"/><path d="M-8 0l-7-5v10z" fill="${col}"/><circle cx="4" cy="-1" r="1.4" fill="#222"/></g>`}});
 g+=at(p,.92,'<circle cx="120" cy="100" r="2.5" fill="none" stroke="#fff"/><circle cx="124" cy="90" r="2" fill="none" stroke="#fff"/><circle cx="121" cy="80" r="1.5" fill="none" stroke="#fff"/>');
 return g+end(p,'<rect x="112" y="132" width="16" height="18" fill="#9a9590"/><path d="M112 132l8-8 8 8z" fill="#8b2e1f"/>'+sparkle([[46,54],[154,54]]))}};
G.ponte={a:1,n:'Ponte',d:p=>{let g='<rect x="0" y="130" width="200" height="76" fill="#2f63c9"/><path d="M0 130h30v26H0zM170 130h30v26h-30z" fill="#5fae4e"/>';
 g+=at(p,.08,'<rect x="70" y="100" width="8" height="56" fill="#9a9590"/>')+at(p,.18,'<rect x="122" y="100" width="8" height="56" fill="#9a9590"/>');
 const dk=c((p-.28)/.36);if(dk>0)g+=`<rect x="20" y="118" width="${160*dk}" height="8" fill="#6f7c8e"/>`;
 g+=at(p,.66,'<rect x="68" y="60" width="12" height="60" fill="#e8432e"/><rect x="120" y="60" width="12" height="60" fill="#e8432e"/>')+at(p,.8,'<path d="M20 118Q74 60 74 60T126 60T180 118" stroke="#e8432e" stroke-width="2" fill="none"/><path d="M40 118V100M56 118V80M92 118V82M108 118V82M144 118V80M160 118V100" stroke="#e8432e" stroke-width="1"/>');
 const cx2=p>=.999?30+((Date.now()/20)%140):-50;return g+`<rect x="${cx2}" y="110" width="16" height="8" rx="2" fill="#ffd23f"/>`+end(p,sparkle([[50,50],[150,50]]))}};
G.carro={n:'Carro',d:p=>{let g='<rect x="0" y="156" width="200" height="50" fill="#57534f"/><path d="M0 170h200" stroke="#fff" stroke-dasharray="10 8" stroke-width="2"/>';
 g+=at(p,.08,'<rect x="50" y="130" width="100" height="6" fill="#555"/>')+at(p,.22,'<circle cx="72" cy="142" r="12" fill="#222"/><circle cx="72" cy="142" r="5" fill="#bbb"/>')+at(p,.3,'<circle cx="128" cy="142" r="12" fill="#222"/><circle cx="128" cy="142" r="5" fill="#bbb"/>');
 g+=at(p,.44,'<path d="M46 136v-14q0-6 8-8h92q8 2 8 8v14z" fill="#2f63c9"/>')+at(p,.58,'<path d="M70 114l12-20h36l14 20z" fill="#2f63c9"/>')+at(p,.7,'<path d="M78 112l8-14h12v14zM104 112v-14h12l10 14z" fill="#bfe8ff"/>')+at(p,.82,'<rect x="146" y="118" width="8" height="5" rx="1" fill="#ffe27a"/><rect x="46" y="118" width="6" height="5" rx="1" fill="#e5321f"/>')+at(p,.9,'<path d="M60 120h40" stroke="#fff" stroke-width="2" opacity=".6"/>');
 return g+end(p,sparkle([[46,90],[156,86]]))}};
G.piramide={n:'Pirâmide',d:p=>{let g=sand+'<circle cx="150" cy="54" r="12" fill="#ffd23f"/>';const rows=Math.floor(c(p/.95)*9);
 for(let r=0;r<rows;r++){const w=110-r*12,y=148-r*10;for(let x=100-w/2;x<100+w/2-1;x+=11)g+=`<rect x="${x}" y="${y}" width="${Math.min(10.5,100+w/2-x)}" height="9.5" fill="${(r+Math.round(x))%2?'#d9a85a':'#cc9a4c'}"/>`}
 return g+end(p,'<path d="M100 50l6 8h-12z" fill="#ffd23f"/>'+sparkle([[60,50],[100,40]]))}};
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
window.GROWERS=G;
})();
