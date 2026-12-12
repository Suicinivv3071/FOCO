/*! Racha — © 2026 Vini (github.com/Suicinivv3071). Todos os direitos reservados. Proibido copiar, alterar ou redistribuir sem autorização por escrito. Veja LICENSE. */
/* Música de fundo do Racha: três trilhas ORIGINAIS, compostas para o app (sem direitos de terceiros, sem arquivo de áudio).
   Cada trilha é "gravada" uma vez no aparelho (OfflineAudioContext) e depois toca em loop. Na corrida ela abaixa sozinha. */
(()=>{
const TRACKS=[
 {id:'neon',n:'Neon na Avenida',g:'Synthwave',bpm:100},
 {id:'drift',n:'Drift Fantasma',g:'Phonk',bpm:130},
 {id:'turbo',n:'Linha de Chegada',g:'Drum and bass',bpm:174},
 {id:'euro',n:'Noite de Touge',g:'Eurobeat',bpm:160},
 {id:'trap',n:'Asfalto Quente',g:'Trap de rua',bpm:140},
 {id:'house',n:'Pista Livre',g:'Eletrônico',bpm:128},
 {id:'rock',n:'Nitro no Talo',g:'Rock pesado',bpm:150},
 {id:'latin',n:'Racha na Orla',g:'Reggaeton',bpm:96},
 {id:'chase',n:'Perseguição',g:'Tensão e polícia',bpm:150}];
const KEY='racha-music';
let cfg={on:true,t:'neon',v:.55};try{Object.assign(cfg,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
cfg.t='mix';const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(cfg))}catch(e){}};
const mtof=m=>440*Math.pow(2,(m-69)/12);
let lastMix='',ctx=null,out=null,duckG=null,src=null,curId='',ducked=false,bufs={},busy=null;

/* ---------- instrumentos ---------- */
function kit(o){const c=o.ctx,noise=c.createBuffer(1,c.sampleRate,c.sampleRate),d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const bus=c.createGain();bus.connect(o.out);
 // eco grande (o "gated reverb" dos anos 80)
 const rv=c.createConvolver(),len=c.sampleRate*1.6,rb=c.createBuffer(2,len,c.sampleRate);for(let ch=0;ch<2;ch++){const x=rb.getChannelData(ch);for(let i=0;i<len;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}rv.buffer=rb;const rvg=c.createGain();rvg.gain.value=.28;rv.connect(rvg);rvg.connect(o.out);
 // eco de repetição (delay)
 const dl=c.createDelay(2),fb=c.createGain(),dlg=c.createGain();dl.delayTime.value=o.delay||.45;fb.gain.value=.38;dlg.gain.value=.3;dl.connect(fb);fb.connect(dl);dl.connect(dlg);dlg.connect(o.out);
 const env=(g,t,a,peak,dec,sus,rel,end)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.setTargetAtTime(sus*peak,t+a,dec);g.gain.setTargetAtTime(0,end,rel)};
 const K={
  kick(t,v=1,dec=.32,f0=150){const s=c.createOscillator(),g=c.createGain();s.frequency.setValueAtTime(f0,t);s.frequency.exponentialRampToValueAtTime(42,t+.12);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+dec);s.connect(g);g.connect(bus);s.start(t);s.stop(t+dec+.05)},
  snare(t,v=.6,wet=1,tone=190){const n=c.createBufferSource();n.buffer=noise;const f=c.createBiquadFilter();f.type='highpass';f.frequency.value=1200;const g=c.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.22);n.connect(f);f.connect(g);g.connect(bus);if(wet)g.connect(rv);n.start(t,Math.random()*.5);n.stop(t+.25);
   const s=c.createOscillator(),sg=c.createGain();s.frequency.setValueAtTime(tone,t);s.frequency.exponentialRampToValueAtTime(tone*.6,t+.1);sg.gain.setValueAtTime(v*.6,t);sg.gain.exponentialRampToValueAtTime(.001,t+.12);s.connect(sg);sg.connect(bus);s.start(t);s.stop(t+.15)},
  clap(t,v=.5){for(let k=0;k<3;k++){const n=c.createBufferSource();n.buffer=noise;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=1500;f.Q.value=.8;const g=c.createGain(),tt=t+k*.011;g.gain.setValueAtTime(v,tt);g.gain.exponentialRampToValueAtTime(.001,tt+(k===2?.18:.03));n.connect(f);f.connect(g);g.connect(bus);g.connect(rv);n.start(tt,Math.random()*.5);n.stop(tt+.2)}},
  hat(t,v=.18,open=0){const n=c.createBufferSource();n.buffer=noise;const f=c.createBiquadFilter();f.type='highpass';f.frequency.value=7500;const g=c.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+(open?.25:.045));n.connect(f);f.connect(g);g.connect(bus);n.start(t,Math.random()*.5);n.stop(t+.3)},
  cowbell(t,m,v=.22,len=.18){[1,1.48].forEach(r=>{const s=c.createOscillator(),g=c.createGain(),f=c.createBiquadFilter();s.type='square';s.frequency.value=mtof(m)*r;f.type='bandpass';f.frequency.value=mtof(m)*r*1.2;f.Q.value=3;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+len);s.connect(f);f.connect(g);g.connect(bus);g.connect(dl);s.start(t);s.stop(t+len+.02)})},
  bass(t,m,len,v=.35,cut=600,type='sawtooth',glide){const s=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain();s.type=type;s.frequency.setValueAtTime(mtof(glide!=null?glide:m),t);if(glide!=null)s.frequency.exponentialRampToValueAtTime(mtof(m),t+.08);
   f.type='lowpass';f.frequency.setValueAtTime(cut*2.2,t);f.frequency.exponentialRampToValueAtTime(cut,t+.12);f.Q.value=4;env(g,t,.005,v,.15,.7,.03,t+len);s.connect(f);f.connect(g);g.connect(bus);s.start(t);s.stop(t+len+.2)},
  b808(t,m,len,v=.6,glide){const s=c.createOscillator(),g=c.createGain(),ws=c.createWaveShaper(),cv=new Float32Array(256);for(let i=0;i<256;i++){const x=i/128-1;cv[i]=Math.tanh(x*3)}ws.curve=cv;
   s.frequency.setValueAtTime(mtof(glide!=null?glide:m),t);if(glide!=null)s.frequency.exponentialRampToValueAtTime(mtof(m),t+.12);g.gain.setValueAtTime(v,t);g.gain.setTargetAtTime(v*.7,t+.05,.3);g.gain.setTargetAtTime(0,t+len,.05);s.connect(ws);ws.connect(g);g.connect(bus);s.start(t);s.stop(t+len+.3)},
  reese(t,m,len,v=.22){const f=c.createBiquadFilter(),g=c.createGain();f.type='lowpass';f.frequency.setValueAtTime(380,t);f.frequency.linearRampToValueAtTime(900,t+len*.5);f.frequency.linearRampToValueAtTime(380,t+len);f.Q.value=2;env(g,t,.01,v,.3,.9,.05,t+len);f.connect(g);g.connect(bus);
   [-9,9,0].forEach(dt=>{const s=c.createOscillator();s.type='sawtooth';s.frequency.value=mtof(m);s.detune.value=dt;s.connect(f);s.start(t);s.stop(t+len+.3)})},
  pad(t,notes,len,v=.07,att=.6,bright=1600){const f=c.createBiquadFilter(),g=c.createGain();f.type='lowpass';f.frequency.value=bright;env(g,t,att,v,.8,.85,.5,t+len);f.connect(g);g.connect(bus);g.connect(rv);
   notes.forEach(m=>[-12,12].forEach(dt=>{const s=c.createOscillator();s.type='sawtooth';s.frequency.value=mtof(m);s.detune.value=dt;s.connect(f);s.start(t);s.stop(t+len+2)}))},
  pluck(t,m,v=.12,len=.18,type='square',cut=2600){const s=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain();s.type=type;s.frequency.value=mtof(m);f.type='lowpass';f.frequency.setValueAtTime(cut,t);f.frequency.exponentialRampToValueAtTime(400,t+len);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+len);s.connect(f);f.connect(g);g.connect(bus);g.connect(dl);s.start(t);s.stop(t+len+.02)},
  gtr(t,m,len,v=.16,mute=0){const ws=c.createWaveShaper(),cv=new Float32Array(512);for(let i=0;i<512;i++){const x=i/256-1;cv[i]=Math.tanh(x*5)}ws.curve=cv;const f=c.createBiquadFilter(),g=c.createGain();f.type='lowpass';f.frequency.value=mute?1400:2800;
   env(g,t,.004,v,mute?.05:.3,mute?.05:.8,.04,t+len);[0,7,12].forEach((iv,k)=>{const s=c.createOscillator();s.type='sawtooth';s.frequency.value=mtof(m+iv);s.detune.value=k*4-4;s.connect(ws);s.start(t);s.stop(t+len+.3)});ws.connect(f);f.connect(g);g.connect(bus);g.connect(rv)},
  lead(t,m,len,v=.09){const s=c.createOscillator(),s2=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain(),lfo=c.createOscillator(),lg=c.createGain();s.type='sawtooth';s2.type='square';s.frequency.value=s2.frequency.value=mtof(m);s2.detune.value=7;
   lfo.frequency.value=5.5;lg.gain.value=6;lfo.connect(lg);lg.connect(s.detune);lg.connect(s2.detune);f.type='lowpass';f.frequency.value=2400;env(g,t,.03,v,.2,.8,.12,t+len);s.connect(f);s2.connect(f);f.connect(g);g.connect(bus);g.connect(dl);g.connect(rv);[s,s2,lfo].forEach(x=>{x.start(t);x.stop(t+len+.6)})}};
 return K}

/* ---------- as músicas (notas MIDI) ---------- */
function compose(id,c,out){const T=TRACKS.find(x=>x.id===id),b=60/T.bpm,K=kit({ctx:c,out,delay:id==='neon'?b*.75:id==='drift'?b*.5:b*.75});
 const bars=16,beat=(bar,q)=>(bar*4+q)*b;
 if(id==='neon'){// Lá menor: Am F C G
  const ch=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],root=[45,41,48,43];
  for(let bar=0;bar<bars;bar++){const k=Math.floor(bar/2)%4,R=root[k];
   if(bar<2){if(bar===1)K.snare(beat(bar,3.5),.4)}else for(let q=0;q<4;q++){K.kick(beat(bar,q),.9);if(q%2)K.snare(beat(bar,q),.55);K.hat(beat(bar,q+.5),.12)}
   for(let e=0;e<8;e++)K.bass(beat(bar,e/2),R+(e%2?12:0),b*.45,.3,500);
   if(bar%2===0)K.pad(beat(bar,0),ch[k],b*8-.1,.055);
   for(let s=0;s<16;s++){const n=ch[k][s%3]+12+(s%6>2?12:0);K.pluck(beat(bar,s/4),n,.06,.15)}}
  const mel=[[0,76,1.5],[1.5,74,.5],[2,72,1],[3,71,1],[4,72,2],[6,69,2],[8,69,1.5],[9.5,71,.5],[10,72,1],[11,74,1],[12,76,1.5],[13.5,74,.5],[14,71,2]];
  mel.forEach(([q,m,l])=>K.lead(beat(4,q),m,l*b*.95,.08));mel.forEach(([q,m,l])=>K.lead(beat(12,q),m+12,l*b*.95,.06))}
 else if(id==='drift'){// Fá# menor, com cowbell e 808
  const cb=[66,66,73,66,69,66,73,71, 66,66,73,66,69,71,69,64];
  for(let bar=0;bar<bars;bar++){
   K.kick(beat(bar,0),1,.4);K.kick(beat(bar,2.5),.8,.4);if(bar%2)K.kick(beat(bar,1.75),.6,.3);
   K.clap(beat(bar,2),.55);if(bar%4===3)K.clap(beat(bar,3.75),.35);
   for(let s=0;s<8;s++)K.hat(beat(bar,s/2),s%2?.08:.12);if(bar%2)for(let r=0;r<3;r++)K.hat(beat(bar,3+r/3),.1);
   for(let s=0;s<8;s++){const n=cb[(bar%2)*8+s]+(bar>=8&&bar<12&&s%4===2?5:0);K.cowbell(beat(bar,s/2),n,.13,.2)}
   const bl=[[0,42,1.5],[1.5,42,.5,49],[2.5,45,1.5],[3.5,40,.5]];bl.forEach(([q,m,l,gl])=>K.b808(beat(bar,q),m-12+12,l*b*.95,.55,gl!=null?gl-12+12:null))}
  [0,4,8,12].forEach((bb,i)=>K.pad(beat(bb,0),i%2?[52,56,59]:[54,57,61],b*16-.1,.03,1.2,900))}
 else if(id==='turbo'){// drum and bass em Ré menor
  const ch=[[62,65,69],[58,62,65],[60,64,67],[57,61,64]],root=[38,34,36,33];
  for(let bar=0;bar<bars;bar++){const k=Math.floor(bar/2)%4;
   const brk=bar===8||bar===9;if(brk){K.pad(beat(bar,0),ch[k],b*4-.05,.05,.3,1800);continue}
   K.kick(beat(bar,0),1,.28,170);K.kick(beat(bar,2.5),.85,.25,170);K.snare(beat(bar,1),.7,0,220);K.snare(beat(bar,3),.7,0,220);if(bar%2)K.snare(beat(bar,3.75),.22,0,220);K.snare(beat(bar,1.75),.15,0,220);
   for(let s=0;s<8;s++)K.hat(beat(bar,s/2+.25),s%2?.09:.14);if(bar%4===3)K.hat(beat(bar,3.5),.14,1);
   if(bar%2===0)K.reese(beat(bar,0),root[k],b*8-.05,.2);
   if(bar%2===0){K.pad(beat(bar,0),ch[k],b*1.2,.05,.01,2600);K.pad(beat(bar,1.5),ch[k],b*.8,.04,.01,2600)}
   for(let s=0;s<8;s++)if((s*3+bar)%5<2)K.pluck(beat(bar,s/2),ch[k][s%3]+12,.05,.12,'triangle')}}
 else if(id==='euro'){// eurobeat em Lá menor: baixo em oitavas, lead em arpejo
  const ch=[[57,60,64],[53,57,60],[55,59,62],[52,55,59]],root=[45,41,43,40];
  for(let bar=0;bar<bars;bar++){const k=Math.floor(bar/2)%4,R=root[k];
   for(let q=0;q<4;q++){K.kick(beat(bar,q),.85,.22,160);K.hat(beat(bar,q+.5),.14,1);if(q%2)K.clap(beat(bar,q),.45)}
   for(let s=0;s<16;s++)K.bass(beat(bar,s/4),R+(s%4===0?0:12),b*.22,.26,700,'sawtooth');
   if(bar%2===0)K.pad(beat(bar,0),ch[k],b*8-.05,.045,.05,2200);
   if(bar>=2)for(let s=0;s<16;s++)K.pluck(beat(bar,s/4),ch[k][s%3]+12+(s%6>2?12:0),.055,.1,'sawtooth',3200)}
  const mel=[[0,81,1],[1,79,.5],[1.5,76,.5],[2,81,1],[3,79,.5],[3.5,76,.5],[4,77,1],[5,76,.5],[5.5,72,.5],[6,77,1],[7,79,1]];
  [4,8,12].forEach(bb=>mel.forEach(([q,m,l])=>K.lead(beat(bb,q),m,l*b*.9,.07)))}
 else if(id==='trap'){// trap de rua em Dó menor, meio tempo
  const root=[36,32,34,31],ch=[[60,63,67],[56,60,63],[58,62,65],[55,58,62]];
  for(let bar=0;bar<bars;bar++){const k=Math.floor(bar/2)%4,R=root[k];
   K.kick(beat(bar,0),1,.4,140);K.kick(beat(bar,2.75),.8,.3,140);if(bar%2)K.kick(beat(bar,1.5),.7,.3,140);K.snare(beat(bar,2),.7,1,200);K.clap(beat(bar,2),.35);
   for(let s=0;s<16;s++){const roll=bar%4===3&&s>=12;K.hat(beat(bar,s/4),s%2?.07:.11);if(roll)K.hat(beat(bar,s/4+.125),.08)}
   K.b808(beat(bar,0),R+12,b*1.6,.6);K.b808(beat(bar,2.5),R+12,b*1.2,.5,R+19);
   if(bar>=2&&bar%2===0)K.pad(beat(bar,0),ch[k],b*8-.05,.035,.8,1100);
   if(bar>=4)[0,1.5,3].forEach((q,i)=>K.pluck(beat(bar,q+(bar%2?.5:0)),ch[k][i%3]+24,.07,.4,'triangle',3000))}}
 else if(id==='house'){// eletrônico em Fá menor, pista aberta
  const ch=[[53,56,60],[49,53,56],[56,60,63],[51,55,58]],root=[41,37,44,39];
  for(let bar=0;bar<bars;bar++){const k=Math.floor(bar/2)%4,R=root[k];
   if(bar>=1)for(let q=0;q<4;q++){K.kick(beat(bar,q),.95,.3,150);K.hat(beat(bar,q+.5),.15,1)}else K.kick(beat(bar,0),.95,.3,150);
   if(bar>=2){K.clap(beat(bar,1),.5);K.clap(beat(bar,3),.5);for(let s=0;s<16;s++)K.hat(beat(bar,s/4),.05)}
   for(let e=0;e<8;e++)if(e%2)K.bass(beat(bar,e/2),R,b*.4,.32,520,'sawtooth');
   if(bar>=2)for(let q=0;q<4;q++)K.pad(beat(bar,q+.5),ch[k],b*.35,.05,.005,2600);
   if(bar>=6)for(let s=0;s<8;s++)K.pluck(beat(bar,s/2),ch[k][s%3]+24,.06,.16,'square',3500)}
  const mel=[[0,77,1],[1,80,1],[2,84,2],[4,82,1],[5,80,1],[6,77,2]];[8,12].forEach(bb=>mel.forEach(([q,m,l])=>K.lead(beat(bb,q),m,l*b*.9,.07)))}
 else if(id==='rock'){// rock pesado em Mi: palm mute, caixa seca
  const root=[40,43,45,41];
  for(let bar=0;bar<bars;bar++){const k=Math.floor(bar/2)%4,R=root[k];
   K.kick(beat(bar,0),1,.25,160);K.kick(beat(bar,1.5),.8,.25,160);K.kick(beat(bar,2),.9,.25,160);K.snare(beat(bar,1),.8,0,230);K.snare(beat(bar,3),.8,0,230);
   if(bar%4===0)K.hat(beat(bar,0),.2,1);for(let s=0;s<8;s++)K.hat(beat(bar,s/2),.1);
   for(let e=0;e<8;e++)K.gtr(beat(bar,e/2),R+12,b*(e===0||e===3?.9:.4),.13,e===0||e===3?0:1);
   K.bass(beat(bar,0),R,b*4,.28,500,'sawtooth')}
  const mel=[[0,76,1],[1,79,1],[2,81,1.5],[3.5,79,.5],[4,76,2],[6,74,2]];[8,12].forEach(bb=>mel.forEach(([q,m,l])=>K.lead(beat(bb,q),m,l*b*.9,.075)))}
 else if(id==='latin'){// reggaeton em Ré menor, dembow
  const root=[38,34,36,33],ch=[[62,65,69],[58,62,65],[60,64,67],[57,61,64]];
  for(let bar=0;bar<bars;bar++){const k=Math.floor(bar/2)%4,R=root[k];
   for(let q=0;q<4;q++)K.kick(beat(bar,q),.9,.3,150);[.75,1.5,2.75,3.5].forEach(q=>K.snare(beat(bar,q),.5,1,220));
   for(let s=0;s<8;s++)K.hat(beat(bar,s/2+.25),s%2?.08:.12);
   K.b808(beat(bar,0),R+12,b*.9,.55);K.b808(beat(bar,1.5),R+12,b*.45,.5);K.b808(beat(bar,2.75),R+19,b*.8,.5,R+12);
   if(bar>=2)[.5,1.75,3].forEach(q=>K.pluck(beat(bar,q),ch[k][0]+12,.08,.22,'square',2200));
   if(bar%2===0&&bar>=4)K.pad(beat(bar,0),ch[k],b*8-.05,.035,.5,1400)}
  const mel=[[0,81,.5],[.5,79,.5],[1,77,1],[2.5,76,.5],[3,77,1],[4,79,.5],[4.5,77,.5],[5,76,1],[6.5,74,1.5]];[4,12].forEach(bb=>mel.forEach(([q,m,l])=>K.lead(beat(bb,q),m,l*b*.9,.07)))}
 else if(id==='chase'){// perseguição em Dó menor: baixo seco e acordes curtos
  const root=[36,36,32,34],ch=[[60,63,67],[60,63,67],[56,60,63],[58,62,65]];
  for(let bar=0;bar<bars;bar++){const k=Math.floor(bar/2)%4,R=root[k];
   K.kick(beat(bar,0),1,.28,170);K.kick(beat(bar,1.75),.7,.25,170);K.kick(beat(bar,2.5),.9,.28,170);K.snare(beat(bar,1),.75,0,220);K.snare(beat(bar,3),.75,0,220);
   for(let s=0;s<16;s++)K.hat(beat(bar,s/4),s%4?.07:.13);
   for(let e=0;e<8;e++)K.bass(beat(bar,e/2),R+(e%4===3?7:0),b*.3,.3,650,'sawtooth');
   K.pad(beat(bar,.5),ch[k],b*.3,.07,.004,2400);K.pad(beat(bar,2.5),ch[k],b*.3,.07,.004,2400);
   if(bar%4===3)for(let s=0;s<8;s++)K.snare(beat(bar,2+s/4),.2+s*.04,0,240)}
  const sir=[[0,72,2],[2,75,2],[4,79,2],[6,75,2]];[4,12].forEach(bb=>sir.forEach(([q,m,l])=>K.lead(beat(bb,q),m,l*b*.95,.07)))}
 return bars*4*b}

/* ---------- gravação e toque (a música gravada fica salva no aparelho) ---------- */
const MV='m1';let dbp=null;const db=()=>dbp||(dbp=new Promise(r=>{try{const q=indexedDB.open('racha-musica',1);q.onupgradeneeded=()=>q.result.createObjectStore('m');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch(e){r(null)}}));
async function dbGet(id){const d=await db();if(!d)return null;const v=await new Promise(r=>{try{const q=d.transaction('m').objectStore('m').get(MV+id);q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch(e){r(null)}});if(!v||!v.L)return null;
 const buf=new AudioBuffer({numberOfChannels:2,length:v.L.length,sampleRate:v.sr});[v.L,v.R].forEach((a,ch)=>{const o=buf.getChannelData(ch);for(let i=0;i<a.length;i++)o[i]=a[i]/32767});return buf}
async function dbPut(id,buf){const d=await db();if(!d)return;const enc=ch=>{const a=buf.getChannelData(ch),o=new Int16Array(a.length);for(let i=0;i<a.length;i++)o[i]=Math.max(-1,Math.min(1,a[i]))*32767;return o};try{d.transaction('m','readwrite').objectStore('m').put({sr:buf.sampleRate,L:enc(0),R:enc(1)},MV+id)}catch(e){}}
async function render(id){if(bufs[id])return bufs[id];const got=await dbGet(id);if(got)return bufs[id]=got;const T=TRACKS.find(x=>x.id===id),sr=44100,len=16*4*60/T.bpm,tail=2;
 const oc=new OfflineAudioContext(2,Math.ceil((len+tail)*sr),sr);const m=oc.createGain();m.gain.value=.8;const comp=oc.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=3;m.connect(comp);comp.connect(oc.destination);
 compose(id,oc,m);const full=await oc.startRendering();
 // o rabo (eco) volta para o começo, para emendar o loop sem corte
 const n=Math.round(len*sr),buf=new AudioBuffer({numberOfChannels:2,length:n,sampleRate:sr});for(let ch=0;ch<2;ch++){const a=full.getChannelData(ch),o=buf.getChannelData(ch);o.set(a.subarray(0,n));for(let i=n;i<a.length;i++)o[i-n]+=a[i]}
 let ss=0,pk=0;for(let ch=0;ch<2;ch++){const o=buf.getChannelData(ch);for(let i=0;i<o.length;i++){ss+=o[i]*o[i];pk=Math.max(pk,Math.abs(o[i]))}}const rms=Math.sqrt(ss/(2*n)),k=Math.min(.16/rms,.95/pk);
 for(let ch=0;ch<2;ch++){const o=buf.getChannelData(ch);for(let i=0;i<o.length;i++)o[i]*=k}
 dbPut(id,buf);return bufs[id]=buf}
function ensure(){if(ctx)return;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;ctx=new AC();out=ctx.createGain();out.gain.value=cfg.v;duckG=ctx.createGain();duckG.gain.value=1;out.connect(duckG);duckG.connect(ctx.destination)}
async function play(id){ensure();if(!ctx)return;if(ctx.state!=='running')try{await ctx.resume()}catch(e){}
 id=id||cfg.t;if(id==='mix'){const pool=TRACKS.filter(t=>t.id!==lastMix);id=pool[Math.floor(Math.random()*pool.length)].id;lastMix=id}if(curId===id&&src)return;const my=busy=id;const buf=await render(id);if(busy!==my||!cfg.on)return;
 stopSrc(.6);const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=buf;s.loop=true;g.gain.value=0;g.gain.setTargetAtTime(1,ctx.currentTime,.4);s.connect(g);g.connect(out);s.start();src={s,g};curId=id;
 if(cfg.t==='mix')s.loop=false,s.onended=()=>{if(src&&src.s===s){src=null;curId='';play('mix')}}}
function stopSrc(fade){if(!src)return;const{s,g}=src;src=null;curId='';try{g.gain.setTargetAtTime(0,ctx.currentTime,fade||.2);s.stop(ctx.currentTime+(fade||.2)*5)}catch(e){}}
const M=window.RachaMusic={TRACKS,cfg,
 start(){if(cfg.on)play().catch(()=>{})},
 toggle(){cfg.on=!cfg.on;save();if(cfg.on)play().catch(()=>{});else stopSrc(.4);return cfg.on},
 pick(id){cfg.t=id;cfg.on=true;save();curId='';play(id).catch(()=>{})},
 vol(v){cfg.v=v;save();if(out)out.gain.setTargetAtTime(v,ctx.currentTime,.05)},
 duck(on){if(on===ducked)return;ducked=on;if(duckG)duckG.gain.setTargetAtTime(on?.18:1,ctx.currentTime,.4)},
 pause(){if(ctx&&ctx.state==='running')ctx.suspend().catch(()=>{})},resume(){if(ctx&&cfg.on&&ctx.state!=='running')ctx.resume().catch(()=>{})},
 _render:render};
// o celular só deixa tocar depois do primeiro toque
const first=()=>{removeEventListener('pointerdown',first,true);M.start()};addEventListener('pointerdown',first,true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)M.pause();else M.resume()});
})();
