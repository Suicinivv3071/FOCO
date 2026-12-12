/*! Racha — © 2026 Vini (github.com/Suicinivv3071). Todos os direitos reservados. Proibido copiar, alterar ou redistribuir sem autorização por escrito. Veja LICENSE. */
/* Cópia própria do jogo para o app Racha (pedido do Vini, 2026-12-11): mudanças no Racha ficam aqui e NÃO valem no Foco (o Foco usa ../cars.js). */
/* Racha: garagem, concessionária, peças e arrancadas contra pilotos (bots) que ficam mais difíceis a cada fase.
   O som de cada carro é sintetizado na hora (pulsos de cada cilindro + tubos do escape + silencioso), sem arquivos de áudio. */
(()=>{
const $=id=>document.getElementById(id);
const clamp=(x,a,b)=>x<a?a:x>b?b:x;
const lerp=(a,b,t)=>a+(b-a)*t;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=n=>Math.round(n).toLocaleString('pt-BR');
const mny=n=>'$'+fmt(n);
const sec=t=>t.toFixed(2).replace('.',',')+' s';

/* ================= CARROS =================
   snd: cyl = cilindros, rev = voltas do virabrequim por ciclo (2 pistão, 1 rotativo),
   amp/dl = força e atraso (ms) do pulso de cada cilindro na ordem de ignição (é isso que dá o ronco de cada motor),
   p1/p2 = comprimento dos tubos do escape (m), muf = silencioso (Hz), rasp = aspereza, dist = saturação,
   bass = peso no grave, lope = irregularidade da marcha lenta, pop = estalos ao aliviar, wh = assobio do turbo, bov = válvula de alívio */
const CARS=[
{id:'fag',n:'Fagulha 1.0',b:'hatch',c:'#e8432e',hp:78,kg:960,red:6500,idle:850,g:[3.9,2.2,1.45,1.08,.86],fd:4.4,cda:.66,mu:.95,awd:0,turbo:0,shift:.42,p:0,
 ds:'3 cilindros 1.0 aspirado',tag:'O primeiro carro de todo mundo. Ronco de 3 cilindros, rouco e simpático.',
 snd:{cyl:3,rev:2,amp:[1,.82,.92],dl:[0,.35,.15],p1:1.05,p2:.62,muf:900,rasp:.28,dist:1.5,bass:.5,lope:.35,pop:.05,vol:1}},
{id:'ves',n:'Vespa 1.6 GT',b:'hatch',c:'#ffd23f',hp:122,kg:1080,red:7200,idle:900,g:[3.6,2.1,1.45,1.12,.9],fd:4.2,cda:.64,mu:1,awd:0,turbo:0,shift:.4,p:200,
 ds:'4 cilindros 16V aspirado',tag:'Hatch esportivo de giro alto. Grita lá em cima.',
 snd:{cyl:4,rev:2,amp:[1,.9,.97,.88],dl:[0,.2,.08,.25],p1:1.2,p2:.5,muf:1150,rasp:.32,dist:1.7,bass:.45,lope:.2,pop:.12,vol:.95}},
{id:'rot',n:'Rotor RX',b:'coupe',c:'#d81e5b',hp:255,kg:1250,red:9000,idle:1000,g:[3.48,2.02,1.42,1.08,.85],fd:4.1,cda:.6,mu:1.02,awd:0,turbo:0,shift:.36,p:500,
 ds:'Motor rotativo 2 rotores',tag:'Sem pistões. Gira até 9.000 e faz o "brap brap" inconfundível.',
 snd:{cyl:2,rev:1,amp:[1,.9],dl:[0,.06],p1:1.1,p2:.45,muf:1500,rasp:.55,dist:2.6,bass:.45,lope:.9,pop:.35,vol:.9,sharp:1}},
{id:'bri',n:'Brisa 2.0 Turbo',b:'sedan',c:'#2f63c9',hp:220,kg:1320,red:6800,idle:800,g:[3.5,2.05,1.45,1.12,.92,.78],fd:3.9,cda:.62,mu:1.02,awd:0,turbo:1,shift:.38,p:900,
 ds:'4 cilindros 2.0 turbo',tag:'Sedã discreto com turbo. Assobio e "pssh" na troca.',
 snd:{cyl:4,rev:2,amp:[1,.95,.98,.93],dl:[0,.1,.05,.12],p1:1.5,p2:.8,muf:850,rasp:.22,dist:1.5,bass:.6,lope:.15,pop:.1,vol:.95,wh:1,bov:1}},
{id:'brv',n:'Bravo V8',b:'muscle',c:'#ff7a00',hp:460,kg:1680,red:7000,idle:700,g:[2.97,2.07,1.43,1,.84,.56],fd:3.73,cda:.72,mu:1.1,awd:0,turbo:0,shift:.4,p:1400,
 ds:'V8 5.0 aspirado (virabrequim cruzado)',tag:'Muscle car. O V8 "batata-batata" em marcha lenta e um trovão acelerando.',
 // ordem de ignição 1-8-4-3-6-5-7-2: bancadas A B A A B B B A -> o ronco irregular do V8 americano
 snd:{cyl:8,rev:2,amp:[1,.74,1,.97,.76,.73,.78,1],dl:[0,.4,0,0,.4,.4,.4,0],p1:2,p2:1.2,muf:700,rasp:.22,dist:2.2,bass:1,lope:.75,pop:.25,vol:1}},
{id:'tor',n:'Tormenta R6',b:'coupe',c:'#9aa3ad',hp:340,kg:1500,red:7000,idle:750,g:[3.83,2.36,1.69,1.31,1,.79],fd:3.6,cda:.6,mu:1.1,awd:0,turbo:1,shift:.34,p:2000,
 ds:'6 em linha 3.0 biturbo',tag:'Seis em linha liso como seda, com dois turbos assobiando.',
 snd:{cyl:6,rev:2,amp:[1,.97,.99,.96,.98,.95],dl:[0,.05,.1,.04,.08,.02],p1:1.6,p2:.95,muf:1000,rasp:.2,dist:1.6,bass:.6,lope:.1,pop:.15,vol:.95,wh:.9,bov:1}},
{id:'ral',n:'Rally B4 STi',b:'rally',c:'#1d4fb8',hp:300,kg:1420,red:7400,idle:850,g:[3.6,2.2,1.6,1.25,1,.82],fd:3.95,cda:.66,mu:1.05,awd:1,turbo:1,shift:.36,p:2800,
 ds:'Boxer 4 turbo',tag:'Motor boxer com coletor desigual: o ronco "borbulhado" clássico do rali.',
 snd:{cyl:4,rev:2,amp:[1,.62,.98,.66],dl:[0,1.0,.2,1.2],p1:1.4,p2:.9,muf:950,rasp:.3,dist:2,bass:.75,lope:.55,pop:.3,vol:1,wh:1.1,bov:1.2}},
{id:'fal',n:'Falcão GT',b:'gt',c:'#f4f4f4',hp:510,kg:1430,red:9000,idle:900,g:[3.75,2.38,1.72,1.34,1.11,.96,.84],fd:3.97,cda:.62,mu:1.25,awd:0,turbo:0,shift:.22,p:3800,
 ds:'6 cilindros boxer 4.0 aspirado',tag:'Motor traseiro, boxer de seis que uiva até 9.000 rpm.',
 snd:{cyl:6,rev:2,amp:[1,.9,.98,.88,.97,.9],dl:[0,.45,.1,.5,.15,.4],p1:1.3,p2:.7,muf:1400,rasp:.3,dist:2,bass:.55,lope:.25,pop:.2,vol:.95}},
{id:'cin',n:'Cinco R5',b:'sedan',c:'#3f9a4a',hp:420,kg:1520,red:7000,idle:800,g:[3.6,2.19,1.52,1.14,.85,.67],fd:3.7,cda:.6,mu:1.08,awd:1,turbo:1,shift:.3,p:5000,
 ds:'5 cilindros 2.5 turbo',tag:'Cinco cilindros: um ronco rouco e quebrado que ninguém confunde.',
 snd:{cyl:5,rev:2,amp:[1,.9,.97,.86,.94],dl:[0,.25,.12,.3,.18],p1:1.45,p2:.85,muf:1050,rasp:.3,dist:2,bass:.7,lope:.3,pop:.3,vol:1,wh:1,bov:1.1}},
{id:'tro',n:'Trovão V10',b:'super',c:'#8fd14f',hp:640,kg:1560,red:8700,idle:900,g:[3.13,2.59,1.96,1.56,1.27,1.08,.92],fd:4.1,cda:.6,mu:1.2,awd:1,turbo:0,shift:.2,p:6500,
 ds:'V10 5.2 aspirado',tag:'V10 de supercarro: agudo, metálico e com estalos no alívio.',
 snd:{cyl:10,rev:2,amp:[1,.9,1,.92,.98,.9,1,.93,.97,.9],dl:[0,.4,0,.4,0,.4,0,.4,0,.4],p1:1.25,p2:.6,muf:1700,rasp:.3,dist:2.3,bass:.55,lope:.2,pop:.4,vol:.95}},
{id:'fen',n:'Fênix V12',b:'super',c:'#c1121f',hp:790,kg:1620,red:9000,idle:950,g:[3.08,2.19,1.63,1.29,1.03,.84,.69],fd:4.3,cda:.6,mu:1.3,awd:0,turbo:0,shift:.18,p:8500,
 ds:'V12 6.5 aspirado',tag:'Doze cilindros: um grito limpo de Fórmula 1 de rua.',
 snd:{cyl:12,rev:2,amp:[1,.96,1,.95,.99,.96,1,.95,.98,.96,1,.95],dl:[0,.2,0,.2,0,.2,0,.2,0,.2,0,.2],p1:1.1,p2:.5,muf:2100,rasp:.25,dist:2,bass:.45,lope:.1,pop:.3,vol:.9}},
{id:'fur',n:'Furacão FP8',b:'super',c:'#111418',hp:920,kg:1480,red:8500,idle:1000,g:[3.2,2.2,1.65,1.3,1.05,.86,.72],fd:4.0,cda:.58,mu:1.35,awd:0,turbo:1,shift:.15,p:11000,
 ds:'V8 4.0 biturbo (virabrequim plano)',tag:'Hipercarro. V8 plano que grita como dois 4 cilindros e dois turbos enormes.',
 snd:{cyl:8,rev:2,amp:[1,.93,1,.94,1,.93,1,.94],dl:[0,.3,0,.3,0,.3,0,.3],p1:1.3,p2:.7,muf:1600,rasp:.35,dist:2.4,bass:.6,lope:.2,pop:.45,vol:.95,wh:1.2,bov:1.3}},
{id:'gat',n:'Gato 1.4 Turbo',b:'hatch',c:'#7c3aed',hp:165,kg:1150,red:6800,idle:850,g:[3.6,2.1,1.45,1.1,.9,.75],fd:4.0,cda:.63,mu:1,awd:0,turbo:1,shift:.36,p:650,
 ds:'4 cilindros 1.4 turbo',tag:'Hatch pequeno e bravo. Turbinho que assobia fino e dá "tsss" no alívio.',
 snd:{cyl:4,rev:2,amp:[1,.93,.97,.9],dl:[0,.12,.06,.15],p1:1.3,p2:.7,muf:1000,rasp:.26,dist:1.6,bass:.5,lope:.15,pop:.15,vol:.95,wh:.9,bov:.9}},
{id:'tuc',n:'Tucano V6 Picape',b:'pickup',c:'#b45309',hp:370,kg:1900,red:6200,idle:700,g:[3.5,2.2,1.5,1.15,.9,.72],fd:3.9,cda:.9,mu:1,awd:0,turbo:0,shift:.42,p:1100,
 ds:'V6 3.5 aspirado',tag:'Picape de fazenda com alma de arrancada. V6 grosso e rouco.',
 snd:{cyl:6,rev:2,amp:[1,.85,.97,.86,.99,.84],dl:[0,.3,0,.3,0,.3],p1:1.8,p2:1.1,muf:750,rasp:.25,dist:1.9,bass:.85,lope:.45,pop:.2,vol:1}},
{id:'lob',n:'Lobo V8 Perua',b:'wagon',c:'#2f5d62',hp:520,kg:1880,red:6600,idle:650,g:[3.0,2.0,1.4,1.05,.82,.65],fd:3.5,cda:.7,mu:1.12,awd:0,turbo:0,shift:.3,p:2400,
 ds:'V8 6.2 aspirado',tag:'Parece carro de família. Debaixo do capô, um V8 6.2 que treme o chão.',
 snd:{cyl:8,rev:2,amp:[1,.78,1,.95,.8,.76,.8,1],dl:[0,.35,0,0,.35,.35,.35,0],p1:2.3,p2:1.4,muf:620,rasp:.2,dist:2.1,bass:1.05,lope:.6,pop:.2,vol:1}},
{id:'rai',n:'Raio GT-R',b:'coupe',c:'#0ea5e9',hp:560,kg:1700,red:7800,idle:900,g:[4.06,2.3,1.59,1.25,1,.8],fd:3.7,cda:.62,mu:1.12,awd:1,turbo:1,shift:.22,p:4400,
 ds:'6 em linha 2.6 biturbo, 4x4',tag:'Lenda das ruas: seis em linha biturbo com tração 4x4. Assobia e cospe fogo.',
 snd:{cyl:6,rev:2,amp:[1,.96,.99,.95,.98,.96],dl:[0,.06,.12,.05,.09,.03],p1:1.5,p2:.85,muf:1150,rasp:.28,dist:1.9,bass:.6,lope:.12,pop:.3,vol:.95,wh:1.15,bov:1.2}},
{id:'cor',n:'Corisco V8',b:'gt',c:'#14b8a6',hp:730,kg:1400,red:9000,idle:1000,g:[3.4,2.3,1.75,1.4,1.15,.97,.82],fd:4.0,cda:.6,mu:1.25,awd:0,turbo:0,shift:.17,p:7500,
 ds:'V8 4.5 aspirado (virabrequim plano)',tag:'Conversível de motor central. V8 plano aspirado que grita até 9.000.',
 snd:{cyl:8,rev:2,amp:[1,.95,1,.95,1,.95,1,.95],dl:[0,.25,0,.25,0,.25,0,.25],p1:1.2,p2:.55,muf:1900,rasp:.33,dist:2.3,bass:.5,lope:.15,pop:.35,vol:.95}},
{id:'tit',n:'Titã W16',b:'super',c:'#1e3a8a',hp:1300,kg:1950,red:7000,idle:900,g:[3.6,2.3,1.65,1.3,1.05,.86,.72],fd:3.5,cda:.62,mu:1.45,awd:1,turbo:1,shift:.14,p:15000,
 ds:'W16 8.0 com quatro turbos, 4x4',tag:'O rei da reta. Dezesseis cilindros, quatro turbos e um ronco grave que parece avião.',
 snd:{cyl:16,rev:2,amp:[1,.92,1,.93,1,.92,1,.93,1,.92,1,.93,1,.92,1,.93],dl:[0,.15,0,.15,0,.15,0,.15,0,.15,0,.15,0,.15,0,.15],p1:1.9,p2:1.1,muf:900,rasp:.2,dist:1.8,bass:.9,lope:.1,pop:.25,vol:.9,wh:1.3,bov:1.4}},
{id:'fai',n:'Faísca GTI',b:'hatch',c:'#b91c1c',hp:200,kg:1340,red:6500,idle:800,g:[3.36,2.09,1.47,1.1,0.87,0.73],fd:3.65,cda:0.64,mu:1.0,awd:0,turbo:1,shift:0.3,p:550,
 ds:'4 cilindros 2.0 turbo',tag:'Hatch alemão esperto: turbo cheio desde baixo e câmbio que troca num piscar.',
 snd:{cyl:4,rev:2,amp:[1,.94,.98,.92],dl:[0,.08,.04,.1],p1:1.35,p2:.75,muf:950,rasp:.24,dist:1.6,bass:.55,lope:.12,pop:.25,vol:.95,wh:.85,bov:.9}},
{id:'ser',n:'Sereno 3.0',b:'sedan',c:'#e5e7eb',hp:215,kg:1480,red:6500,idle:750,g:[3.6,2.06,1.4,1.0,0.72],fd:3.9,cda:0.62,mu:1.0,awd:0,turbo:0,shift:0.38,p:300,
 ds:'6 em linha 3.0 aspirado',tag:'Sedã japonês de luxo com seis em linha liso e um ronco limpo.',
 snd:{cyl:6,rev:2,amp:[1,.98,.99,.97,.99,.98],dl:[0,.04,.08,.03,.06,.02],p1:1.5,p2:.9,muf:1050,rasp:.18,dist:1.5,bass:.55,lope:.08,pop:.1,vol:.95}},
{id:'pen',n:'Penumbra GT',b:'coupe',c:'#f59e0b',hp:263,kg:1550,red:6500,idle:750,g:[3.58,2.02,1.35,0.98,0.81,0.67],fd:3.8,cda:0.66,mu:1.0,awd:0,turbo:0,shift:0.4,p:400,
 ds:'V6 3.8 aspirado',tag:'Cupê japonês de linhas redondas e um V6 grandão e encorpado.',
 snd:{cyl:6,rev:2,amp:[1,.88,.97,.87,.99,.86],dl:[0,.25,0,.25,0,.25],p1:1.6,p2:1.0,muf:820,rasp:.24,dist:1.8,bass:.75,lope:.35,pop:.15,vol:1}},
{id:'cic',n:'Ciclone R8',b:'coupe',c:'#ea580c',hp:238,kg:1310,red:9000,idle:1000,g:[3.76,2.27,1.65,1.19,1.0,0.84],fd:4.44,cda:0.6,mu:1.05,awd:0,turbo:0,shift:0.34,p:600,
 ds:'Motor rotativo 1.3 de 2 rotores',tag:'Rotativo moderno de quatro portas: gira até 9.000 com aquele zumbido único.',
 snd:{cyl:2,rev:1,amp:[1,.92],dl:[0,.05],p1:1.0,p2:.42,muf:1650,rasp:.48,dist:2.3,bass:.4,lope:.7,pop:.3,vol:.9,sharp:1}},
{id:'pot',n:'Potro GT',b:'muscle',c:'#16a34a',hp:300,kg:1580,red:6250,idle:700,g:[3.66,2.43,1.69,1.32,1.0,0.65],fd:3.55,cda:0.7,mu:1.05,awd:0,turbo:0,shift:0.42,p:700,
 ds:'V8 4.6 aspirado',tag:'Muscle car moderno: V8 de 4,6 litros com o batidão clássico.',
 snd:{cyl:8,rev:2,amp:[1,.76,1,.96,.78,.75,.79,1],dl:[0,.38,0,0,.38,.38,.38,0],p1:2.1,p2:1.3,muf:680,rasp:.22,dist:2.1,bass:1,lope:.6,pop:.2,vol:1}},
{id:'sam',n:'Samurai Turbo',b:'coupe',c:'#dc2626',hp:330,kg:1570,red:6800,idle:750,g:[3.83,2.36,1.69,1.31,1.0,0.79],fd:3.27,cda:0.62,mu:1.08,awd:0,turbo:1,shift:0.34,p:1600,
 ds:'6 em linha 3.0 biturbo',tag:'Lenda japonesa dos anos 90: seis em linha biturbo que aguenta qualquer preparação.',
 snd:{cyl:6,rev:2,amp:[1,.97,.99,.96,.98,.97],dl:[0,.05,.1,.04,.08,.03],p1:1.7,p2:1.0,muf:950,rasp:.22,dist:1.7,bass:.7,lope:.1,pop:.2,vol:.95,wh:1.1,bov:1.2}},
{id:'est',n:'Estrela 500',b:'coupe',c:'#111827',hp:306,kg:1600,red:6000,idle:650,g:[3.59,2.19,1.41,1.0,0.83],fd:3.3,cda:0.6,mu:1.05,awd:0,turbo:0,shift:0.45,p:800,
 ds:'V8 5.0 aspirado',tag:'Cupê alemão elegante. V8 macio por fora e bravo quando acelera.',
 snd:{cyl:8,rev:2,amp:[1,.84,1,.97,.86,.83,.86,1],dl:[0,.3,0,0,.3,.3,.3,0],p1:1.9,p2:1.2,muf:640,rasp:.16,dist:1.6,bass:.85,lope:.35,pop:.12,vol:.95}},
{id:'ven',n:'Ventania VIII',b:'rally',c:'#e2e8f0',hp:280,kg:1410,red:7000,idle:850,g:[2.79,1.95,1.41,1.03,0.77],fd:4.53,cda:0.66,mu:1.05,awd:1,turbo:1,shift:0.34,p:2200,
 ds:'4 cilindros 2.0 turbo, 4x4',tag:'Sedã de rali japonês com turbo enorme e tração 4x4. Estoura no alívio.',
 snd:{cyl:4,rev:2,amp:[1,.93,.99,.91],dl:[0,.1,.05,.12],p1:1.45,p2:.85,muf:900,rasp:.32,dist:2,bass:.65,lope:.2,pop:.4,vol:1,wh:1.2,bov:1.3}},
{id:'jac',n:'Jacaré S',b:'gt',c:'#facc15',hp:295,kg:1340,red:7300,idle:850,g:[3.82,2.2,1.52,1.22,1.02,0.84],fd:3.88,cda:0.6,mu:1.15,awd:0,turbo:0,shift:0.3,p:1200,
 ds:'6 cilindros boxer 3.4 aspirado',tag:'Motor central e boxer de seis: equilíbrio perfeito e um uivo metálico.',
 snd:{cyl:6,rev:2,amp:[1,.9,.98,.89,.97,.9],dl:[0,.42,.1,.48,.14,.38],p1:1.25,p2:.68,muf:1350,rasp:.28,dist:1.9,bass:.5,lope:.22,pop:.18,vol:.95}},
{id:'fra',n:'Fragata 6.0',b:'fgt',c:'#2563eb',hp:400,kg:1470,red:6500,idle:700,g:[2.66,1.78,1.3,1.0,0.74,0.5],fd:3.42,cda:0.6,mu:1.15,awd:0,turbo:0,shift:0.36,p:1900,
 ds:'V8 6.0 aspirado',tag:'Esportivo americano de capô comprido: V8 de 6 litros com batida grossa.',
 snd:{cyl:8,rev:2,amp:[1,.78,1,.96,.8,.77,.8,1],dl:[0,.36,0,0,.36,.36,.36,0],p1:2.0,p2:1.2,muf:700,rasp:.22,dist:2.1,bass:1,lope:.55,pop:.22,vol:1}},
{id:'spt',n:'Serpente 8.3',b:'fgt',c:'#dc2626',hp:510,kg:1550,red:6000,idle:700,g:[2.66,1.78,1.3,1.0,0.74,0.5],fd:3.07,cda:0.7,mu:1.15,awd:0,turbo:0,shift:0.38,p:2600,
 ds:'V10 8.3 aspirado',tag:'Roadster bruto: um V10 de caminhão, torto e rouco, com escape na lateral.',
 snd:{cyl:10,rev:2,amp:[1,.8,.97,.84,1,.78,.95,.86,.99,.8],dl:[0,.5,.1,.55,0,.45,.15,.5,.05,.6],p1:2.4,p2:1.4,muf:560,rasp:.24,dist:2,bass:1.1,lope:.45,pop:.25,vol:1}},
{id:'bra',n:'Bravura V10',b:'super',c:'#f97316',hp:500,kg:1430,red:8000,idle:950,g:[3.0,2.05,1.5,1.2,1.0,0.86],fd:4.1,cda:0.62,mu:1.18,awd:1,turbo:0,shift:0.25,p:3900,
 ds:'V10 5.0 aspirado (ignição irregular), 4x4',tag:'Supercarro italiano com V10 de ignição irregular: grita rouco e diferente.',
 snd:{cyl:10,rev:2,amp:[1,.86,1,.88,.97,.85,1,.9,.98,.86],dl:[0,.7,0,.7,0,.7,0,.7,0,.7],p1:1.3,p2:.65,muf:1500,rasp:.32,dist:2.3,bass:.6,lope:.35,pop:.4,vol:.95}},
{id:'lor',n:'Lorde V12',b:'fgt',c:'#065f46',hp:450,kg:1760,red:6800,idle:750,g:[4.06,2.4,1.58,1.19,1.0,0.87],fd:3.5,cda:0.62,mu:1.15,awd:0,turbo:0,shift:0.32,p:2100,
 ds:'V12 5.9 aspirado',tag:'Grã-turismo inglês: doze cilindros educados que viram uma sinfonia lá em cima.',
 snd:{cyl:12,rev:2,amp:[1,.97,1,.96,.99,.97,1,.96,.99,.97,1,.96],dl:[0,.18,0,.18,0,.18,0,.18,0,.18,0,.18],p1:1.3,p2:.65,muf:1500,rasp:.2,dist:1.7,bass:.6,lope:.1,pop:.2,vol:.9}},
{id:'rel',n:'Relâmpago Prata',b:'fgt',c:'#9ca3af',hp:626,kg:1770,red:6500,idle:700,g:[3.59,2.19,1.41,1.0,0.83],fd:3.3,cda:0.62,mu:1.2,awd:0,turbo:0,shift:0.28,p:4500,
 ds:'V8 5.4 com compressor',tag:'Flecha prateada de capô enorme: V8 com compressor que chia e trovoa.',
 snd:{cyl:8,rev:2,amp:[1,.82,1,.96,.84,.8,.84,1],dl:[0,.32,0,0,.32,.32,.32,0],p1:2.0,p2:1.15,muf:700,rasp:.2,dist:1.9,bass:.95,lope:.35,pop:.3,vol:1}},
{id:'bav',n:'Bávaro GTR',b:'coupe',c:'#cfd6de',hp:660,kg:1150,red:9000,idle:1100,g:[2.9,2.0,1.55,1.27,1.07,0.92],fd:3.9,cda:0.65,mu:1.35,awd:0,turbo:0,shift:0.12,p:7000,
 ds:'V8 4.0 de corrida, aspirado',tag:'A maravilhosa: cupê alemão de pista com V8 de corrida que grita até 9.000. Aerofólio grande e alargadores.',
 snd:{cyl:8,rev:2,amp:[1,.86,1,.95,.88,.85,.88,1],dl:[0,.25,0,0,.25,.25,.25,0],p1:1.3,p2:.6,muf:1800,rasp:.42,dist:2.6,bass:.65,lope:.3,pop:.55,vol:.95,sharp:1}},
{id:'hor',n:'Horizonte R34 GT-T',b:'coupe',c:'#2e4fb5',hp:330,kg:1560,red:8000,idle:850,g:[3.83,2.36,1.69,1.31,1.0,.79],fd:4.11,cda:.64,mu:1.12,awd:1,turbo:1,shift:.3,p:3800,
 ds:'6 em linha 2.6 biturbo, 4x4',tag:'O cupê japonês que virou lenda dos anos 90: seis em linha biturbo, tração integral e aerofólio alto. Azul de fábrica.',
 snd:{cyl:6,rev:2,amp:[1,.97,.99,.96,.98,.97],dl:[0,.05,.1,.04,.08,.03],p1:1.6,p2:.95,muf:1000,rasp:.24,dist:1.8,bass:.68,lope:.1,pop:.25,vol:.95,wh:1.1,bov:1.2}},
{id:'hos',n:'Horizonte R35 GT-X',b:'gt',c:'#d4d8de',hp:565,kg:1740,red:7000,idle:800,g:[4.06,2.3,1.59,1.25,1.0,.8],fd:3.7,cda:.66,mu:1.2,awd:1,turbo:1,shift:.1,p:6200,
 ds:'V6 3.8 biturbo, 4x4',tag:'O monstro de câmbio de dupla embreagem: V6 biturbo, tração integral e largada que cola no encosto. Pesado, mas implacável.',
 snd:{cyl:6,rev:2,amp:[1,.9,.95,.92,.97,.9],dl:[0,.12,.08,.2,.04,.16],p1:1.8,p2:1.05,muf:850,rasp:.3,dist:2,bass:.72,lope:.15,pop:.3,vol:1,wh:1.3,bov:1.4}},
{id:'lcx',n:'Lanceiro X Turbo',b:'rally',c:'#9aa3ad',hp:300,kg:1560,red:7000,idle:850,g:[3.58,2.04,1.36,.97,.74,.5],fd:4.13,cda:.65,mu:1.08,awd:1,turbo:1,shift:.12,p:3000,
 ds:'4 cilindros 2.0 turbo, 4x4',tag:'Sedã de rali de última geração: câmbio de dupla embreagem, tração 4x4 e um turbo que assobia em qualquer marcha.',
 snd:{cyl:4,rev:2,amp:[1,.93,.99,.91],dl:[0,.1,.05,.12],p1:1.5,p2:.9,muf:880,rasp:.3,dist:2,bass:.62,lope:.15,pop:.4,vol:1,wh:1.2,bov:1.3}},
{id:'sup',n:'Suprema A90',b:'fgt',c:'#c8102e',hp:382,kg:1540,red:7000,idle:800,g:[5.25,3.36,2.17,1.72,1.32,1.0,.82,.64],fd:3.15,cda:.62,mu:1.12,awd:0,turbo:1,shift:.1,p:4600,
 ds:'6 em linha 3.0 turbo',tag:'A volta da lenda: seis em linha turbo, câmbio automático de 8 marchas e tração traseira. Curta, larga e feroz.',
 snd:{cyl:6,rev:2,amp:[1,.97,.99,.96,.98,.97],dl:[0,.05,.1,.04,.08,.03],p1:1.7,p2:1.0,muf:950,rasp:.22,dist:1.7,bass:.7,lope:.1,pop:.25,vol:.95,wh:1.0,bov:1.1}},
{id:'vet',n:'Vetra GSI 2.0',b:'sedan',c:'#1f2937',hp:150,kg:1260,red:6800,idle:850,g:[3.72,2.14,1.45,1.09,.84],fd:4.05,cda:.64,mu:1.0,awd:0,turbo:0,shift:.4,p:450,
 ds:'4 cilindros 2.0 16V aspirado',tag:'O sedã esportivo que todo mundo conhece da rua. Quatro cilindros de giro alto, rodas grandes e visual discreto.',
 snd:{cyl:4,rev:2,amp:[1,.9,.97,.88],dl:[0,.2,.08,.25],p1:1.25,p2:.55,muf:1100,rasp:.3,dist:1.6,bass:.45,lope:.2,pop:.12,vol:.95}},
{id:'opa',n:'Opalão SS 4100',b:'muscle',c:'#b8860b',hp:190,kg:1280,red:5800,idle:750,g:[3.5,2.2,1.4,1.0],fd:3.55,cda:.68,mu:.98,awd:0,turbo:0,shift:.45,p:380,
 ds:'6 em linha 4.1 aspirado',tag:'O clássico nacional: seis em linha de 4,1 litros, tração traseira e câmbio de 4 marchas. Ronco grosso e muita personalidade.',
 snd:{cyl:6,rev:2,amp:[1,.88,.96,.84,.92,.86],dl:[0,.12,.08,.2,.05,.15],p1:2,p2:1.2,muf:700,rasp:.22,dist:1.8,bass:.95,lope:.45,pop:.18,vol:1}}
];
const CBY={};CARS.slice().sort((a,b)=>a.p-b.p).forEach((c,i)=>{c.i=i;CBY[c.id]=c});

/* ================= PEÇAS ================= */
const PARTS=[
{k:'eng',n:'Motor',d:'Comando, pistões forjados e remapeamento.',fx:l=>'+'+(l*5)+'% de potência'},
{k:'exh',n:'Escape',d:'Coletor e escape esportivo. Mais força e ronco mais bravo, com estalos.',fx:l=>'+'+(l*2)+'% de potência · som '+['original','esportivo','esportivo','alto','muito alto','direto'][l]},
{k:'trb',n:'Turbo',d:'Turbina maior (ou kit turbo nos aspirados). Assobio e "pssh" nas trocas.',fx:(l,c)=>'+'+(l*(c.turbo?5:6))+'% de potência'},
{k:'gbx',n:'Câmbio',d:'Trocas mais rápidas: menos tempo sem força entre as marchas.',fx:l=>'troca '+Math.round(l*14)+'% mais rápida'},
{k:'tir',n:'Pneus',d:'Compostos mais macios até os slicks de arrancada. Menos patinada.',fx:l=>'+'+(l*8)+'% de aderência'},
{k:'sus',n:'Suspensão',d:'Transfere peso para a traseira na largada.',fx:l=>'+'+(l*4)+'% de tração na largada'},
{k:'wgt',n:'Alívio de peso',d:'Bancos concha, fibra de carbono, sem banco de trás.',fx:l=>'-'+(l*2.5).toString().replace('.',',')+'% de peso'},
{k:'emb',n:'Embreagem',d:'Embreagem e volante do motor mais leves: largada mais forte e o giro sobe mais rápido.',fx:l=>'+'+(l*3)+'% na largada'},
{k:'dif',n:'Diferencial',d:'Autoblocante: as duas rodas empurram juntas e o carro patina menos.',fx:l=>'+'+(l*3)+'% de tração'},
{k:'nos',n:'Nitro',d:'Garrafa de óxido nitroso. Aperte NITRO na corrida.',fx:l=>l?(l>=3?2:1)+' carga(s) de +'+(20+l*5)+'%':'sem nitro'}];
const MAXL=5;
/* respeito: ganha-se vencendo; com respeito alto, peças, carros e visual ficam mais baratos */
const RESP=[['Novato',0],['Conhecido',120],['Respeitado',350],['Temido',800],['Lenda da cidade',1700]];
const respV=()=>(C&&C.resp)|0;
const respLv=()=>{const r=respV();let l=0;RESP.forEach((x,i)=>{if(r>=x[1])l=i});return l};
const disc=()=>1-respLv()*.05;
const carPrice=c=>c.p?Math.round(c.p*disc()/5)*5:0;
function addResp(n,why){if(!C||!n)return;const a=respLv();C.resp=Math.max(0,respV()+Math.round(n));const b=respLv();if(b>a&&api)api.toast('Respeito subiu: '+RESP[b][0]+'! Desconto de '+(b*5)+'% em peças e carros');return b>a}
const partCost0=(c,k,l)=>Math.round((18+c.i*10)*Math.pow(l,1.45)*(k==='nos'?1.2:1)/5)*5;
const partCost=(c,k,l)=>Math.round(partCost0(c,k,l)*disc()/5)*5;
const PAINTS=['#e8432e','#c1121f','#ff7a00','#ffd23f','#8fd14f','#3f9a4a','#18b6a6','#2f63c9','#1d4fb8','#7b4dd6','#d81e5b','#ff8fc8','#f4f4f4','#9aa3ad','#3a3f47','#111418','#b08d57','#6b3e26'];
const PAINT_COST=30;

/* ================= LUGARES E RIVAIS ================= */
const VENUES=[
{n:'Avenida do Porto',sky:['#060b1d','#1b2550','#3a2d5c'],bld:'#0e1430',win:'#ffd98a',lamp:'#ffb35c',road:'#22242b',far:'#151a33'},
{n:'Rodovia ao entardecer',sky:['#2b1b47','#b5446e','#ffb36b'],bld:'#3a2340',win:'#ffe2a8',lamp:'#ffd28a',road:'#2a2629',far:'#5a2f4f'},
{n:'Pista do aeroporto',sky:['#020611','#0d1b38','#1c3358'],bld:'#0a1226',win:'#9fd3ff',lamp:'#d8ecff',road:'#1d2026',far:'#13213d'},
{n:'Viaduto de neon',sky:['#0a0016','#2a0846','#5a116b'],bld:'#160626',win:'#ff4fd8',lamp:'#4ff0ff',road:'#1c1724',far:'#2c0b40'},
{n:'Deserto ao amanhecer',sky:['#3d5a8a','#e39a6b','#ffd9a0'],bld:'#8a5a44',win:'#ffe7b8',lamp:'#fff1c9',road:'#3a3533',far:'#b87a55'},
{n:'Serra com neblina',sky:['#3b4656','#6b7a8c','#a9b4c0'],bld:'#2c3440',win:'#f4e9c8',lamp:'#ffe7a8',road:'#2b2e33',far:'#4c5866'},
{n:'Centro à meia-noite',sky:['#000000','#0b0f1e','#1b1f3a'],bld:'#0a0c18',win:'#ffef9a',lamp:'#fff1b8',road:'#1a1b20',far:'#10142a'},
{n:'Autódromo',sky:['#5aa0e8','#9fd0ff','#d6efff'],bld:'#5b6b7d',win:'#e9f4ff',lamp:'#ffffff',road:'#34363c',far:'#7d93a8'}];
const RIV=['Tico Faísca','Juju Pistão','Beto Rolamento','Lara Catraca','Dona Graxa','Nando Turbina','Kika Embreagem','Rafa Vela','Tati Nitro','Zé Bigorna',
 'Duda Biela','Malu Cárter','Gui Comando','Lia Escape','Barão da Avenida','Caio Coletor','Nina Diferencial','Toni Virabrequim','Bela Intercooler','Rainha da Madrugada',
 'Léo Válvula','Pri Blow-off','Dani Cabeçote','Fê Pistonada','Fantasma do Viaduto','Igor Corte-Giro','Sol Arrancada','Vito Slick','Mila Redline','Rei da Reta',
 'Ana Polia','Teco Bomba','Vivi Ventoinha','Doca Arrasto','Sara Spoiler','Rui Radiador','Gabi Giroflex','Neco Nitroso','Lu Largada','Chefe da Serra',
 'Paty Pneu Liso','Otto Overboost','Cris Câmber','Juca Junta','Imperatriz do Neon','Max Marcha Seca','Bia Bloqueio','Fred Fuga','Rosa Recorde','Lenda do Asfalto'];
const NST=RIV.length,DIST=804;
const RD=()=>(R&&R.dist)||DIST;
const boss=s=>s%5===0;
/* fase já vencida pode ser repetida quantas vezes quiser e paga 25% do prêmio */
const rep=st=>Math.max(5,Math.round(st.prize*.25/5)*5);

/* ================= FÍSICA ================= */
const RW=.31,EFF=.86,GR=9.81;
const tq=(x,tb)=>{const g=tb?clamp(.72+1.05*x-.85*x*x,.3,1.2):clamp(.55+1.2*x-.95*x*x,.3,1.2);return x>1?g*Math.max(0,1-(x-1)*8):g};
const lvl=(up,k)=>(up&&up[k])|0;
function spec(c,up,raw){
 const L=k=>lvl(up,k),tb=c.turbo||L('trb')>0;
 const hp=c.hp*(1+.05*L('eng'))*(1+.02*L('exh'))*(1+L('trb')*(c.turbo?.05:.06));
 const P={c,hp,tb:tb?1:0,kg:c.kg*(1-.025*L('wgt'))+75,red:c.red,idle:c.idle,g:c.g,fd:c.fd,cda:c.cda,
  mu:c.mu*(1+.08*L('tir'))*(1+.03*L('dif')),rs:c.awd?.97:.52+.02*L('sus'),awd:c.awd,launch:1+.04*L('sus')+.03*L('emb'),shift:c.shift*(1-.14*L('gbx')),
  nos:L('nos'),nb:.2+.05*L('nos'),nd:2+.4*L('nos'),nc:L('nos')?(L('nos')>=3?2:1):0,
  spool:c.red*(c.turbo?.38:.45)/(1+.0*L('trb')),spr:c.turbo?3.2:2.6,exh:L('exh')};
 // torque máximo a partir da potência
 let best=0;for(let x=.2;x<=1.0001;x+=.01){const w=x*c.red*Math.PI/30;best=Math.max(best,tq(x,P.tb)*w)}
 P.T=hp*735.5/best;P.revUp=(3800+Math.min(4200,hp*9))*(1+.06*L('emb'));P.revDn=3400;
 if(!raw)P.fd=c.fd*gearK(c);
 return P}
/* relação final ajustada por carro: com tudo no máximo, a última marcha chega no fim do giro bem na linha de chegada
   (assim nenhuma marcha acaba cedo demais e o carro não fica preso no corte no fim da reta) */
/* tabela pronta (calculada com a função abaixo, limitada a 1 para não encurtar marchas); carro novo sem entrada é calculado na hora */
const GK={fag:0.892,ves:0.864,rot:0.939,bri:0.867,brv:1.000,tor:0.847,ral:0.815,fal:0.793,cin:0.910,tro:0.634,fen:0.797,fur:0.734,gat:0.943,tuc:0.810,lob:0.924,rai:0.792,cor:0.718,tit:0.652,fai:0.983,ser:0.939,pen:0.971,cic:0.899,pot:1.000,sam:0.928,est:0.797,ven:0.731,jac:0.780,fra:1.000,spt:1.000,bra:0.668,lor:0.725,rel:0.697,bav:0.646};
function gearK(c){if(GK[c.id])return GK[c.id];const up={};PARTS.forEach(p=>up[p.k]=5);const P=spec(c,up,true);let k=1;
 let lo=.35,hi=1.8;for(let it=0;it<16;it++){k=(lo+hi)/2;P.fd=c.fd*k;const r=simRun(P,{lr:P.red*.6,sr:.95});const vr=P.red*Math.PI/30*RW/(P.g[P.g.length-1]*P.fd);if(r.top/vr>.95)hi=k;else lo=k}k=lo;
 return GK[c.id]=Math.min(1,k)}
function racer(P){return{P,st:'pre',pos:0,v:0,gi:0,rpm:P.idle,slip:0,sh:0,cut:0,cutT:0,boost:0,nt:0,nl:P.nc,t:0,ft:0,top:0,spin:0,load:0,lift:0,fin:0,rt:0,bov:0,pops:0,msg:''}}
const wheelRpm=(r,gi)=>r.v/RW*r.P.g[gi]*r.P.fd*30/Math.PI;
function stepR(r,dt,thr){
 const P=r.P;r.bov=0;
 if(r.st==='pre'){
  const tgt=thr?P.red*1.03:P.idle;
  if(r.rpm<tgt)r.rpm=Math.min(tgt,r.rpm+P.revUp*dt*(r.rpm<P.red*.5?1.25:1));else r.rpm=Math.max(tgt,r.rpm-P.revDn*dt);
  if(r.rpm>=P.red){r.rpm=P.red-260;r.cut=1;r.cutT=.06}
  if(r.cutT>0){r.cutT-=dt;if(r.cutT<=0)r.cut=0}
  r.load=thr&&!r.cut?Math.min(1,.25+.75*(r.rpm-P.idle)/(P.red-P.idle)+.3):0;
  if(P.tb){const tg=thr?clamp((r.rpm-P.spool*1.2)/(P.red*.6),0,.35):0;r.boost+=(tg-r.boost)*Math.min(1,dt*P.spr)}
  return}
 if(r.st!=='go')return;
 r.t+=dt;const m=P.kg,ng=P.g.length;
 let wr=wheelRpm(r,r.gi),Fd=0;
 if(r.sh>0){
  r.sh-=dt;const nx=wheelRpm(r,Math.min(ng-1,r.gi+1));r.rpm+=(nx-r.rpm)*Math.min(1,dt*14);
  if(r.sh<=0){r.gi=Math.min(ng-1,r.gi+1);r.sh=0;r.eng=1}
  r.load=.3}
 else{
  if(r.slip){const dec=(2600-1700*thr*tq(r.rpm/P.red,P.tb))*(r.gi?2:1);r.rpm=Math.max(wr,r.rpm-Math.max(500,dec)*dt);if(r.rpm<=wr+40){r.slip=0}}
  else r.rpm=Math.max(wr,P.idle*.85);
  if(r.rpm<P.idle*.9&&r.gi===0){r.rpm=P.idle*.9}
  // reduziu no talo: freio-motor segura o carro até o giro voltar ao corte
  if(wr>P.red*1.015){const vr=r.v*P.red*1.01/wr;r.v=Math.max(vr,r.v-13*dt);r.rpm=Math.min(r.rpm,P.red*1.04);r.lift=1}
  // corte de giro
  if(r.rpm>=P.red-20&&!r.cut){r.cut=1;r.cutT=.05}
  if(r.cutT>0){r.cutT-=dt;if(r.cutT<=0){r.cut=0;if(r.rpm>=P.red-20){r.cut=1;r.cutT=.05}}}
  const x=r.rpm/P.red,nos=r.nt>0?1+P.nb:1;
  const Te=P.T*tq(x,P.tb)*(1+r.boost*.0)*nos*thr*(r.cut?0:1)*(P.tb?(.62+.38*r.boost/.35):1);
  Fd=Te*P.g[r.gi]*P.fd*EFF/RW;
  r.load=thr&&!r.cut?clamp(.35+.65*thr*Math.min(1,Te/(P.T*.5)),0,1):0}
 // aderência
 const lt=r.t<1.2?P.launch:1;
 const Fg=P.mu*m*GR*(P.awd?P.rs:Math.min(.9,P.rs+clamp((r.acc||0)*.2/GR,0,.3)))*lt*(1+Math.min(.12,r.v*.002));
 let F=Fd;r.spin=0;
 if(Fd>Fg){const s=Fd/Fg-1;r.spin=Math.min(1,s*1.6);F=Fg*(s>.3?Math.max(.8,1-.25*(s-.3)):1);
  if(!r.sh&&s>.1)r.rpm=Math.min(P.red*1.01,Math.max(r.rpm,wr*(1+Math.min(.45,s*.35))))}
 const Fr=.5*1.2*P.cda*r.v*r.v+(r.v>.1?.012*m*GR:0);
 const a=(F-Fr)/(m*(1.04+.06/(r.gi+1)));
 r.acc=a;r.v=Math.max(0,r.v+a*dt);r.pos+=r.v*dt;r.top=Math.max(r.top,r.v);
 if(!r.ft&&r.pos>=18.3)r.ft=r.t;if(!r.qt&&r.pos>=402)r.qt=r.t;if(!r.ht&&r.pos>=201)r.ht=r.t;
 // turbo
 if(P.tb){const tg=thr&&!r.sh?clamp((r.rpm-P.spool)/(P.red*.35),0,1):0;const was=r.boost;r.boost+=(tg-r.boost)*Math.min(1,dt*(tg>r.boost?P.spr:6));if(was>.45&&(r.sh>0||!thr)&&!r.bovd){r.bov=1;r.bovd=1}if(r.boost<.25)r.bovd=0}
 if(r.nt>0)r.nt-=dt;
 if(!thr&&r.rpm>2500)r.lift=1;else r.lift=0;
 if(!r.fin&&r.pos>=(P.dist||DIST)){r.fin=r.t}}
/* reduzir uma marcha quando quiser: sem trava de giro, o motor sobe e bate no corte */
function downR(r){const P=r.P;if(r.st!=='go'||r.sh>0||r.gi<=0)return '';const nr=wheelRpm(r,r.gi-1);r.gi--;r.rpm=Math.max(r.rpm,Math.min(P.red,nr));r.slip=0;r.cut=0;return nr>P.red*.97?'alto':'ok'}
function shiftR(r){const P=r.P;if(r.st!=='go'||r.sh>0||r.gi>=P.g.length-1)return '';const q=r.rpm/P.red;let k,mul=1;
 if(q>=.985){k='Tarde';mul=1}else if(q>=.87){k='Perfeita!';mul=.65}else if(q>=.76){k='Boa';mul=.9}else{k='Cedo';mul=1.15}
 r.sh=P.shift*mul;r.slip=0;r.cut=0;return k}
function nosR(r){if(r.st!=='go'||r.nl<=0||r.nt>0)return false;r.nl--;r.nt=r.P.nd;return true}
function launchR(r,t){r.st='go';r.slip=1;r.rt=t;r.cut=0;r.cutT=0}
/* simulação de um piloto: sk 1 = perfeito */
function simRun(P,o){o=o||{};const r=racer(P),dt=1/120;r.rpm=o.lr||P.red*.6;launchR(r,0);r.t=o.rt||0;let guard=0,noD=false;
 while(!r.fin&&guard++<9000){const q=r.rpm/P.red;if(!r.sh&&q>=(o.sr||.95)&&r.gi<P.g.length-1)shiftR(r);
  if(!noD&&r.gi>=1&&r.nl>0&&!r.nt){nosR(r);if(r.nl<=0)noD=true}stepR(r,dt,1)}
 return{et:r.fin||99,ft:r.ft,top:r.top}}
const bestLaunch=(P,stp)=>{let best=99,lr=P.red*.6,res=[];for(let q=.3;q<=1.0001;q+=stp||.025){const t=simRun(P,{lr:P.red*q}).et;res.push([q,t]);if(t<best){best=t;lr=q}}
 const ok=res.filter(x=>x[1]<=best+.06).map(x=>x[0]);return{lr,best,lo:Math.min(...ok),hi:Math.max(...ok)}};
const etCache={};
const etOf=(c,L)=>{const k=c.id+L;if(etCache[k])return etCache[k];const up={};PARTS.forEach(p=>up[p.k]=L);const P=spec(c,up);const b=bestLaunch(P,.1);return etCache[k]={et:simRun(P,{lr:P.red*b.lr,sr:.95}).et,P,lr:b.lr}};
/* rivais: alvo de tempo por fase, do Fagulha original ao Furacão preparado */
let STAGES=null;
/* tabela calculada com a simulação (tempo-alvo de cada fase, do Fagulha original ao Furacão preparado) */
const STG='fag0:0.854 ves0:0.720 fag0:1.043 ves0:0.844 ves0:0.923 ser0:0.707 fag1:0.866 pen0:0.703 cic0:0.736 est0:0.772 ser0:1.009 ves1:0.886 fag3:0.924 fai0:0.839 lor0:0.793 ser1:0.895 brv0:0.854 lob0:0.867 tuc1:0.834 bra0:0.892 fai2:0.885 sam1:0.840 gat3:0.909 cin0:0.882 ven2:0.920 cic3:0.903 bav0:0.890 fra2:0.846 jac3:0.893 rel2:0.819 ven4:0.913 pot5:0.909 rai2:0.863 brv4:0.896 sam5:0.875 lob4:0.882 tor5:0.902 fra5:0.881 bav2:0.834 tit1:0.832 fen3:0.857 rel5:0.876 bra5:0.884 fal5:0.903 bav4:0.830 tro5:0.909 tit3:0.837 fen5:0.867 cor5:0.930 bav5:0.965'.split(' ');
function buildStages(){if(STAGES)return STAGES;STAGES=[];
 for(let s=1;s<=NST;s++){const k=STG[s-1].split(':')[0],m=+STG[s-1].split(':')[1],sk=clamp(.55+s*.015,.55,.97);
  STAGES.push({s,n:RIV[s-1],c:CBY[k.slice(0,3)],L:+k[3],m,sk,v:VENUES[Math.floor((s-1)/5)%VENUES.length],prize:Math.round((30+s*14)*(boss(s)?2.5:1)/5)*5})}
 return STAGES}

/* ================= SOM =================
   Cada voz é um motor: a cada ignição sai um pulso de pressão (com um pouco de ruído) que entra no escape.
   O escape é feito de dois tubos com ondas que vão e voltam (guias de onda), um silencioso (filtros)
   e duas ressonâncias próprias de cada carro (é o "timbre" dele). Também tem admissão, comando de válvulas,
   turbo ou compressor, estalos no escape, corte de giro, engate de marcha e pneus. */
function DSP(){
 class SVF{constructor(){this.l=0;this.b=0;this.h=0}run(x,f,q){const h=x-this.l-q*this.b;this.h=h;this.b+=f*h;this.l+=f*this.b;return this}}
 const fq=(hz,sr)=>Math.min(1.2,2*Math.sin(Math.PI*Math.min(hz,sr*.2)/sr));
 class Eng{
  constructor(sr){this.sr=sr;this.c=null;this.ph=0;this.rpm=800;this.tr=0;this.ld=0;this.tl=0;this.cut=0;this.sq=0;this.nos=0;this.bst=0;this.tb=0;this.bov=0;this.st=0;this.g=0;this.tg=0;this.exh=0;this.whp=0;this.scp=0;this.stp=0;this.clk=0;this.clp=0;this.brap=0;this.tick=0;this.room=0;this.tlt=0;this.lt=0;this.ovT=0;this.pl=0;this.nb=0;this.np=0;this.nh=0;this.nS=new SVF();this.nS2=new SVF();
   this.s=1234567;this.d1=new Float32Array(8192);this.d2=new Float32Array(8192);this.i1=0;this.i2=0;this.f1=0;this.f2=0;this.m1=0;this.m2=0;this.m3=0;this.hpx=0;this.hpy=0;this.bs=0;
   this.inS=new SVF();this.ihS=new SVF();this.fmA=new SVF();this.fmB=new SVF();this.scS=new SVF();this.scS2=new SVF();this.bvS=new SVF();this.nsS=new SVF();this.tkS=new SVF();this.wob=0;this.cyl=[];this.kR=0}
  rnd(){let x=this.s;x^=x<<13;x^=x>>>17;x^=x<<5;this.s=x>>>0;return this.s/2147483648-1}
  msg(m){if(m.cfg)this.setCfg(m.cfg);if(m.rpm!=null)this.tr=m.rpm;if(m.ld!=null)this.tl=m.ld;if(m.cut!=null)this.cut=m.cut;if(m.sq!=null)this.sq=m.sq;if(m.nos!=null){if(m.nos>.5&&this.nos<=.5)this.nb=1;this.nos=m.nos}if(m.bst!=null)this.tb=m.bst;if(m.st!=null)this.st=m.st;if(m.g!=null)this.tg=m.g;if(m.exh!=null)this.exh=m.exh;
   if(m.bov)this.bov=Math.max(this.bov,m.bov);if(m.jump){this.rpm=this.tr}if(m.clunk){this.clk=m.clunk;this.clp=0}if(m.brap)this.brap=Math.max(this.brap,m.brap)}
  setCfg(c){this.c=c;const sr=this.sr;this.L1=Math.min(8000,Math.round(2*c.p1/343*sr));this.L2=Math.min(8000,Math.round(2*c.p2/343*sr));
   this.cyl=[];for(let k=0;k<c.cyl;k++)this.cyl.push({o:k/c.cyl,a:c.amp[k]||1,dl:Math.round((c.dl[k]||0)*sr/1000),w:-1,pa:0,t:-1,D:1,pop:0})}
  render(out,n){const c=this.c;if(!c){for(let i=0;i<n;i++)out[i]=0;return}
   const sr=this.sr,kr=1-Math.exp(-1/(.012*sr)),kl=1-Math.exp(-1/(.01*sr)),kg=1-Math.exp(-1/(.05*sr)),kb=1-Math.exp(-1/(.08*sr));
   const ex=this.exh,muf=c.muf*(1+ex*.5),am=1-Math.exp(-2*Math.PI*muf/sr),am2=1-Math.exp(-2*Math.PI*muf*1.8/sr),ab=1-Math.exp(-2*Math.PI*140/sr);
   const rasp=c.rasp*(1+ex*.4),dist=c.dist*(1+ex*.14),popA=(c.pop+ex*.14),fm=c.fm||[[200,.3],[1200,.2]],red=c.red||8000;
   const fA=fq(fm[0][0]*(1+ex*.06),sr),fB=fq(fm[1][0]*(1+ex*.1),sr);
   for(let i=0;i<n;i++){
    this.rpm+=(this.tr-this.rpm)*kr;if(this.tl<.08&&this.pl>=.3)this.ovT=1;this.pl=this.tl;this.ovT*=.99996;if(this.cut)this.lt+=1/sr;else this.lt=0;this.ld+=(this.tl-this.ld)*kl;this.g+=(this.tg-this.g)*kg;this.bst+=(this.tb-this.bst)*kb;
    const rpm=Math.max(30,this.rpm*(this.cut&&this.lt%.07>=.034?.975:1)),f=rpm/60/c.rev,p0=this.ph;this.ph+=f/sr;let wrap=false;if(this.ph>=1){this.ph-=1;wrap=true}
    const cyc=1/f,iv=cyc/c.cyl,ld=this.ld,idleF=Math.max(0,1-(rpm-700)/2200),hi=rpm/red;
    // comando variável: acima de c.cam do giro o motor "abre" (fica mais bravo)
    const cam=c.cam&&hi>c.cam?1:0;
    let x=0;
    for(let k=0;k<this.cyl.length;k++){const y=this.cyl[k];
     if(wrap?(y.o>p0||y.o<=this.ph):(p0<y.o&&this.ph>=y.o)){
      let a=(1+(y.a-1)*(.45+.55*idleF))*(.2+.8*ld)*(1+(c.lope*idleF*.7+.05)*this.rnd());let pop=0;
      const fr=f*c.cyl;
      if(this.cut){// corte de giro: liga/desliga rápido ("bá-bá-bá"), nunca fica mudo
       if(this.lt%.07<.034)a*=.95;else{a*=.22;if(Math.random()<(1.2+ex*1.4)/Math.max(30,fr)*14){a=1.1+Math.random()*.9;pop=1}}}
      else if(ld<.08&&rpm>2300&&!this.st&&this.ovT>.02&&Math.random()<(popA*10+2)*this.ovT/Math.max(30,fr)){a=1+Math.random()*1.1;pop=1}
      if(this.brap>0){this.brap--;a=1.8+Math.random()*1.4;pop=1}
      if(this.st)a*=.55+.45*Math.random();
      a*=(1+.22*this.nos)*(cam?1.12:1);
      y.w=y.dl;y.pa=a;y.pp=pop;this.tick=1}
     if(y.w>=0){if(y.w===0){y.t=0;y.a2=y.pa;y.pop=y.pp;y.D=Math.max(.0012*sr,Math.min(.016*sr,iv*sr*(c.sharp?1.1:1.6)))*(y.pop?2.4:1)}y.w--}
     if(y.t>=0){const u=y.t/y.D;if(u>=1){y.t=-1}else{const e=u<.1?u/.1:Math.exp(-(u-.1)*(c.sharp?6:4.2));const sg=u>.32?-.24*Math.sin(Math.PI*(u-.32)/.68):0;x+=y.a2*(e*(y.pop?.65:1)+sg+(rasp*(c.wh?.8:1)*(y.pop?2.4:1)*(cam?1.3:1))*this.rnd()*e*(1-u));y.t++}}}
    // carga muda o timbre: acelerando abre o som (mais agudos), aliviando fica abafado
    {const ct=fq(700+5200*this.ld*(.35+hi),sr)*.5;this.tlt+=(x-this.tlt)*ct;x=this.tlt+(x-this.tlt)*(.3+.7*Math.min(1,this.ld*1.2))}
    // admissão: chiado + uivo que acompanha o giro
    const inN=this.inS.run(this.rnd(),fq(300+rpm*.12,sr),.7).b;x+=inN*ld*.05*hi;
    const ih=c.ih?this.ihS.run(x,fq(f*c.cyl*c.rev*.5*2,sr),.18).b*c.ih*ld*hi*(cam?1.6:1):0;
    // tubo 1 e tubo 2
    const r1=this.d1[(this.i1-this.L1+8192)&8191];this.f1+=(r1-this.f1)*.55;const y1=x-.58*this.f1;this.d1[this.i1]=y1;this.i1=(this.i1+1)&8191;
    const r2=this.d2[(this.i2-this.L2+8192)&8191];this.f2+=(r2-this.f2)*.5;const y2=y1-.42*this.f2;this.d2[this.i2]=y2;this.i2=(this.i2+1)&8191;
    let y=y1*.35+y2*.8;
    // silencioso
    this.m1+=(y-this.m1)*am;this.m2+=(this.m1-this.m2)*am;this.m3+=(y-this.m3)*am2;
    let o=this.m2*(1-ex*.08)+(y-this.m3)*rasp*.35+(this.m3-this.m2)*.25*(1+ex*.3);
    // timbre próprio do carro (duas ressonâncias)
    o+=this.fmA.run(o,fA,.35).b*fm[0][1]*1.6+this.fmB.run(o,fB,.25).b*fm[1][1]*(1+ex*.25)*1.4;
    this.bs+=(o-this.bs)*ab;o+=this.bs*c.bass*1.2;
    const hy=o-this.hpx+.995*this.hpy;this.hpx=o;this.hpy=hy;o=hy;
    const dr=dist*(.55+.75*ld)*(cam?1.15:1)*(1+.3*this.nos);o=Math.tanh(o*dr)/Math.tanh(dr);
    o+=ih*.6;
    // ruído mecânico (válvulas e corrente) que aparece em marcha lenta
    if(c.mech){if(this.tick){this.tick=0;this.tk=1}if(this.tk>.01){o+=this.tkS.run(this.rnd(),.9,.3).h*this.tk*.03*c.mech*(1-ld*.7);this.tk*=.9}}
    // turbo: assobio + chiado
    if(c.wh&&this.bst>.01){this.whp+=(1700+5600*this.bst)/sr;if(this.whp>1)this.whp-=1;const s=this.bst*this.bst;o+=Math.sin(2*Math.PI*this.whp)*.035*s*c.wh+this.nsS.run(this.rnd(),.95,.4).h*.012*s*c.wh}
    // compressor mecânico (supercharger): chiado agudo que sobe junto com o giro
    if(c.sc){this.scp+=rpm*.42/sr;if(this.scp>1)this.scp-=1;o+=(Math.sin(2*Math.PI*this.scp)+.35*Math.sin(4*Math.PI*this.scp))*.022*c.sc*(.25+ld)*Math.min(1,hi*1.4)}
    // válvula de alívio
    if(this.bov>.002){const fl=c.bov>1.15?(.55+.45*Math.sin(i*.0026*2*Math.PI*(sr/48000)*18)):1;o+=this.bvS.run(this.rnd(),.55,.6).b*this.bov*.22*(c.bov||1)*fl;this.bov*=.99988}
    // engate de marcha: "tlec" metálico + baque
    if(this.clk>.002){this.clp+=1/sr;const t=this.clp;o+=(Math.sin(2*Math.PI*90*t)*.7+Math.sin(2*Math.PI*1350*t)*.25*Math.exp(-t*60)+this.rnd()*.45*Math.exp(-t*90))*this.clk*.32;this.clk*=.9993}
    // nitro: "tsssh" ao abrir a válvula + chiado do gás enquanto dura + motor mais cheio
    if(this.nb>.002){const w=this.nS.run(this.rnd(),fq(2500+3500*this.nb,sr),.5).b;o+=w*.55*this.nb;this.nb*=.99993}
    if(this.nos>.01){this.nh+=(1-this.nh)*.0002;const hs=this.nS2.run(this.rnd(),fq(4200,sr),.7).b;o+=hs*.12*this.nh+this.rnd()*.012}else this.nh*=.9995;
    if(this.sq>.01){this.wob+=.00004*(this.rnd());const fc=1900+700*Math.sin(this.wob*40)+300*this.rnd();const sv=this.scS.run(this.rnd(),fq(fc,sr),.08).b;const sv2=this.scS2.run(this.rnd(),fq(fc*1.52,sr),.1).b;o+=(sv*.07+sv2*.04)*this.sq}
    if(this.st){this.stp+=(95+20*Math.sin(this.ph*6.28))/sr;if(this.stp>1)this.stp-=1;o+=((this.stp<.5?1:-1)*.03+this.rnd()*.01)*this.st}
    out[i]=o*this.g*(c.vol||1)*.5}}}
 return Eng}
const Snd={ctx:null,ok:false,mods:null,vs:[],master:null,
 async init(){if(this.ctx){if(this.ctx.state!=='running')try{await this.ctx.resume()}catch(e){}return}
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  let ctx;try{ctx=new AC({latencyHint:'interactive'})}catch(e){try{ctx=new AC()}catch(e2){return}}this.ctx=ctx;
  this.master=ctx.createGain();this.master.gain.value=0.9;const comp=ctx.createDynamicsCompressor();comp.threshold.value=-10;comp.ratio.value=4;comp.attack.value=.003;comp.release.value=.15;this.master.connect(comp);comp.connect(ctx.destination);
  // eco do lugar (garagem fechada ecoa mais que a rua)
  try{this.rev=ctx.createConvolver();const len=Math.round(ctx.sampleRate*1.3),b=ctx.createBuffer(2,len,ctx.sampleRate);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3.2)*(i<ctx.sampleRate*.012?.2:1)}this.rev.buffer=b;this.wet=ctx.createGain();this.wet.gain.value=.25;this.rev.connect(this.wet);this.wet.connect(this.master)}catch(e){this.rev=null}
  this.wk=false;
  if(ctx.audioWorklet&&window.Blob&&window.URL){try{const src='const Eng=('+DSP.toString()+')();class P extends AudioWorkletProcessor{constructor(){super();this.e=new Eng(sampleRate);this.port.onmessage=m=>this.e.msg(m.data)}process(i,o){const ch=o[0];if(!ch||!ch[0])return true;this.e.render(ch[0],ch[0].length);for(let k=1;k<ch.length;k++)ch[k].set(ch[0]);return true}}registerProcessor("foco-eng",P);';
   const url=URL.createObjectURL(new Blob([src],{type:'application/javascript'}));await ctx.audioWorklet.addModule(url);this.wk=true}catch(e){this.wk=false}}
  this.Eng=DSP();this.ok=true;try{await ctx.resume()}catch(e){}},
 room(x){if(this.wet)this.wet.gain.setTargetAtTime(x,this.ctx.currentTime,.2)},
 voice(){if(!this.ok)return null;if(REC.off)return this.liveVoice();const ctx=this.ctx,me=this,g=ctx.createGain(),pan=ctx.createStereoPanner?ctx.createStereoPanner():null;if(pan){pan.connect(g)}g.connect(this.master);if(this.rev)g.connect(this.rev);
  let live=null,rv=null,cfg=null,exh=-1,key='',dead=false,lv=1,lp=0;const S={};
  const mkLive=()=>{live=me.liveVoice(true);if(live){live.vol(lv);live.panTo(lp)}};
  const load=()=>{if(!cfg)return;const k=recKey(cfg,exh);if(k===key)return;key=k;const p=recBankFor(cfg,exh);if(!p){if(!live)mkLive();return}
   if(!REC.ready||!REC.ready.has(k)){if(!live)mkLive()}
   p.then(bank=>{(REC.ready||(REC.ready=new Set())).add(k);if(dead||key!==k)return;const nv=recVoice(bank,cfg,pan||g);nv.set(Object.assign({},S,{cfg,jump:1}));if(rv)rv.kill();rv=nv;if(live){const l=live;live=null;l.set({g:0});setTimeout(()=>l.kill(),200)}}).catch(()=>{if(!dead&&!live&&key===k){mkLive();if(live)live.set(Object.assign({},S,{cfg,jump:1}))}})};
  const v={set(m){if(dead)return;['rpm','ld','cut','sq','nos','bst','st','g','exh'].forEach(k=>{if(m[k]!=null)S[k]=m[k]});if(m.cfg)cfg=m.cfg;if(m.cfg||(m.exh!=null&&+m.exh!==exh)){if(m.exh!=null)exh=+m.exh;if(exh<0)exh=0;load()}
    if(rv)rv.set(m);else if(live)live.set(cfg&&!m.cfg?Object.assign({cfg},m):m)},
   vol(x){lv=x;g.gain.setTargetAtTime(x,ctx.currentTime,.05);if(live)live.vol(x)},panTo(x){lp=x;if(pan)pan.pan.setTargetAtTime(clamp(x,-1,1),ctx.currentTime,.08);if(live)live.panTo(x)},
   kill(){dead=true;if(rv)rv.kill();if(live)live.kill();setTimeout(()=>{try{g.disconnect();if(pan)pan.disconnect()}catch(e){}},120)}};
  g.gain.value=1;this.vs.push(v);return v},
 liveVoice(sub){if(!this.ok)return null;const ctx=this.ctx;const g=ctx.createGain(),pan=ctx.createStereoPanner?ctx.createStereoPanner():null;let node,eng=null;
  if(this.wk){node=new AudioWorkletNode(ctx,'foco-eng',{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[1]})}
  else{node=ctx.createScriptProcessor(1024,0,1);eng=new this.Eng(ctx.sampleRate);node.onaudioprocess=e=>eng.render(e.outputBuffer.getChannelData(0),e.outputBuffer.length)}
  if(pan){node.connect(pan);pan.connect(g)}else node.connect(g);g.connect(this.master);if(this.rev)g.connect(this.rev);
  const v={node,g,pan,set(m){if(eng)eng.msg(m);else node.port.postMessage(m)},vol(x){g.gain.setTargetAtTime(x,ctx.currentTime,.05)},panTo(x){if(pan)pan.pan.setTargetAtTime(clamp(x,-1,1),ctx.currentTime,.08)},
   kill(){try{node.disconnect();g.disconnect();if(pan)pan.disconnect()}catch(e){}if(eng)node.onaudioprocess=null}};
  if(!sub)this.vs.push(v);return v},
 killAll(){this.vs.forEach(v=>v.kill());this.vs=[]},
 siren(){if(!this.ok||mute()||this.sir)return null;const c=this.ctx,o=c.createOscillator(),lf=c.createOscillator(),lg=c.createGain(),f=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o.frequency.value=950;lf.frequency.value=.45;lg.gain.value=380;lf.connect(lg);lg.connect(o.frequency);f.type='lowpass';f.frequency.value=2200;o.connect(f);f.connect(g);g.gain.value=0;g.connect(this.master);o.start();lf.start();
  this.sir={g,set:v=>g.gain.setTargetAtTime(v,c.currentTime,.1),kill:()=>{try{o.stop();lf.stop();g.disconnect()}catch(e){}this.sir=null}};return this.sir},
 beep(f,d,vol){if(!this.ok||mute())return;const c=this.ctx,o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.value=f;g.gain.setValueAtTime(vol||.08,c.currentTime);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+d);o.connect(g);g.connect(this.master);o.start();o.stop(c.currentTime+d+.02)},
 suspend(){if(this.ctx&&this.ctx.state==='running')this.ctx.suspend().catch(()=>{})},
 resume(){if(this.ctx&&this.ctx.state!=='running')this.ctx.resume().catch(()=>{})}};

/* ================= SOM GRAVADO =================
   Em vez de gerar o ronco o tempo todo (pesado no celular, podia picotar), cada motor é gravado uma vez:
   o próprio sintetizador grava voltas de som em 10 giros (acelerando e aliviando), estalos, engate, alívio do turbo,
   nitro e partida. As gravações ficam salvas no aparelho (IndexedDB) e na corrida só são tocadas e misturadas.
   Se algo falhar, volta para o som ao vivo. */
const REC={V:'r1',off:false,mem:new Map(),db:null,wk:null,jobs:new Map(),seq:0};
try{REC.off=localStorage.getItem('racha-snd')==='live'}catch(e){}
/* gravação (roda num Worker; também funciona sem Worker) */
function recBank(Eng,cfg,exh,sr,red,idle){
 const N=10,lo=Math.max(450,idle*.85),hi=red*1.05,R=[];for(let i=0;i<N;i++)R.push(Math.round(lo*Math.pow(hi/lo,i/(N-1))));
 const base=Object.assign({},cfg,{wh:0,bov:0,sc:0});
 const mk=(c,m)=>{const e=new Eng(sr);e.msg(Object.assign({cfg:c,g:1,exh,jump:1},m));e.g=1;e.ld=m.ld||0;e.rpm=m.rpm;return e};
 const run=(e,n)=>{const b=new Float32Array(n);let k=0;while(k<n){const m=Math.min(1024,n-k),t=new Float32Array(m);e.render(t,m);b.set(t,k);k+=m}return b};
 const loop=(c,m,secs,cyc)=>{const e=mk(c,m);run(e,Math.round(sr*.45));const per=cyc?cyc*sr:0;const Lc=per?Math.max(Math.round(per),Math.round(Math.round(secs*sr/per)*per)):Math.round(secs*sr);const X=Math.min(2048,Lc>>2);
  const cap=run(e,Lc+X),b=cap.slice(0,Lc);for(let i=0;i<X;i++){const w=i/X;b[i]=cap[Lc+i]*(1-w)+cap[i]*w}return b};
 const diff=(c,m,ev,secs)=>{const a=mk(c,m),z=mk(c,m);run(a,Math.round(sr*.3));run(z,Math.round(sr*.3));a.msg(ev);const n=Math.round(sr*secs),A=run(a,n),Z=run(z,n);for(let i=0;i<n;i++)A[i]-=Z[i];return A};
 const fade=a=>{const n=a.length,f=Math.floor(n*.3);for(let i=0;i<f;i++)a[n-1-i]*=i/f;return a};
 const cyc=r=>60/r*(cfg.rev||2);
 const on=R.map(r=>loop(base,{rpm:r,ld:1},.8,cyc(r))),off=R.map(r=>loop(base,{rpm:r,ld:.04},.8,cyc(r)));
 const pops=[.35,.55,.75].map(q=>fade(diff(base,{rpm:red*q,ld:0},{brap:1},.22)));
 const clunk=fade(diff(base,{rpm:idle*1.4,ld:.2},{clunk:1},.35));
 const bov=fade(diff(Object.assign({},base,{bov:cfg.bov||1}),{rpm:red*.6,ld:0},{bov:1},.9));
 const nb=fade(diff(base,{rpm:red*.7,ld:1},{nos:1},1.1));
 const st=loop(base,{rpm:220,ld:0,st:1},1,0);
 return{R,sr,on,off,pops,clunk,bov,bovK:cfg.bov||1,nb,st}}
function recWorker(){if(REC.wk!==null)return REC.wk;try{const src='const Eng=('+DSP.toString()+')();const recBank='+recBank.toString()+';onmessage=e=>{const d=e.data;try{const b=recBank(Eng,d.cfg,d.exh,d.sr,d.red,d.idle);const tr=[];[...b.on,...b.off,...b.pops,b.clunk,b.bov,b.nb,b.st].forEach(a=>tr.push(a.buffer));postMessage({id:d.id,b},tr)}catch(x){postMessage({id:d.id,err:String(x)})}}';
 REC.wk=new Worker(URL.createObjectURL(new Blob([src],{type:'application/javascript'})));REC.wk.onmessage=e=>{const j=REC.jobs.get(e.data.id);if(!j)return;REC.jobs.delete(e.data.id);if(e.data.err)j.no(new Error(e.data.err));else j.ok(e.data.b)};REC.wk.onerror=()=>{REC.jobs.forEach(j=>j.no(new Error('worker')));REC.jobs.clear();REC.wk=false}}catch(e){REC.wk=false}return REC.wk}
function recRender(cfg,exh,sr){const red=cfg.red||7000,idle=cfg.idle||800;const w=recWorker();
 if(!w)return new Promise(r=>setTimeout(()=>r(recBank(DSP(),cfg,exh,sr,red,idle)),30));
 return new Promise((ok,no)=>{const id=++REC.seq;REC.jobs.set(id,{ok,no});w.postMessage({id,cfg,exh,sr,red,idle})})}
/* gaveta do aparelho (IndexedDB) */
function recDB(){if(REC.db)return REC.db;REC.db=new Promise(res=>{try{const r=indexedDB.open('racha-som',1);r.onupgradeneeded=()=>r.result.createObjectStore('b');r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)}catch(e){res(null)}});return REC.db}
async function recGet(k){const db=await recDB();if(!db)return null;return new Promise(res=>{try{const q=db.transaction('b').objectStore('b').get(k);q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null)}catch(e){res(null)}})}
async function recPut(k,v){const db=await recDB();if(!db)return;try{const tx=db.transaction('b','readwrite'),st=tx.objectStore('b');st.put(v,k);
 const all=st.getAllKeys();all.onsuccess=()=>{const ks=all.result||[];if(ks.length>24){const g=st.getAll();g.onsuccess=()=>{const L=(g.result||[]).map((x,i)=>[ks[i],x&&x.ts||0]).sort((a,b)=>a[1]-b[1]);L.slice(0,L.length-24).forEach(z=>st.delete(z[0]))}}}}catch(e){}}
const i16=a=>{const o=new Int16Array(a.length);for(let i=0;i<a.length;i++){const v=Math.max(-1,Math.min(1,a[i]));o[i]=v*32767}return o};
const f32=a=>{const o=new Float32Array(a.length);for(let i=0;i<a.length;i++)o[i]=a[i]/32767;return o};
function recKey(cfg,exh){const c=Object.assign({},cfg);delete c.wh;delete c.bov;delete c.sc;const s=REC.V+':'+exh+':'+JSON.stringify(c);let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return 'b'+(h>>>0).toString(36)+s.length}
/* banco de sons pronto para tocar (AudioBuffers) */
function recBankFor(cfg,exh){if(REC.off||!Snd.ctx)return null;const k=recKey(cfg,exh);if(REC.mem.has(k))return REC.mem.get(k);
 const ctx=Snd.ctx,sr=ctx.sampleRate;
 const p=(async()=>{let raw=await recGet(k);let b;
  if(raw&&raw.sr){b={R:raw.R,sr:raw.sr,bovK:raw.bovK,on:raw.on.map(f32),off:raw.off.map(f32),pops:raw.pops.map(f32),clunk:f32(raw.clunk),bov:f32(raw.bov),nb:f32(raw.nb),st:f32(raw.st)};raw.ts=Date.now();recPut(k,raw)}
  else{b=await recRender(cfg,exh,sr);const enc={R:b.R,sr:b.sr,bovK:b.bovK,ts:Date.now(),on:b.on.map(i16),off:b.off.map(i16),pops:b.pops.map(i16),clunk:i16(b.clunk),bov:i16(b.bov),nb:i16(b.nb),st:i16(b.st)};recPut(k,enc)}
  const AB=a=>{const x=ctx.createBuffer(1,a.length,b.sr);x.getChannelData(0).set(a);return x};
  return{R:b.R,bovK:b.bovK,on:b.on.map(AB),off:b.off.map(AB),pops:b.pops.map(AB),clunk:AB(b.clunk),bov:AB(b.bov),nb:AB(b.nb),st:AB(b.st)}})();
 p.catch(()=>REC.mem.delete(k));REC.mem.set(k,p);if(REC.mem.size>8){const f=REC.mem.keys().next().value;REC.mem.delete(f)}return p}
/* voz que toca as gravações (mesmos comandos da voz ao vivo) */
function recVoice(bank,cfg,out){const ctx=Snd.ctx,t0=()=>ctx.currentTime,R=bank.R,N=R.length;
 const eg=ctx.createGain();eg.gain.value=0;eg.connect(out);const gate=ctx.createGain();gate.connect(eg);const onB=ctx.createGain(),offB=ctx.createGain();onB.connect(gate);offB.connect(eg);
 const pts=R.map(()=>({on:null,off:null,gOn:null,gOff:null,last:0}));
 if(!REC.noise){const n=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;REC.noise=n}
 const nsrc=ctx.createBufferSource();nsrc.buffer=REC.noise;nsrc.loop=true;nsrc.start();
 const bp=(f,q)=>{const b=ctx.createBiquadFilter();b.type='bandpass';b.frequency.value=f;b.Q.value=q;return b};
 const gNos=ctx.createGain();gNos.gain.value=0;const fN=bp(4200,.9);nsrc.connect(fN);fN.connect(gNos);gNos.connect(eg);
 const gSq=ctx.createGain();gSq.gain.value=0;const fS1=bp(1900,9),fS2=bp(2900,8);nsrc.connect(fS1);nsrc.connect(fS2);fS1.connect(gSq);fS2.connect(gSq);gSq.connect(eg);
 const wh=ctx.createOscillator();wh.type='sine';const gWh=ctx.createGain();gWh.gain.value=0;wh.connect(gWh);gWh.connect(eg);wh.start();
 const sc=ctx.createOscillator();sc.type='triangle';const gSc=ctx.createGain();gSc.gain.value=0;sc.connect(gSc);gSc.connect(eg);sc.start();
 let st=null;const gSt=ctx.createGain();gSt.gain.value=0;gSt.connect(eg);
 const S={rpm:800,ld:0,cut:0,sq:0,nos:0,bst:0,st:0,g:0,exh:0,cfg},vol=(cfg.vol||1);let cutT=0,gateTo=0,ovT=0,pl=0,lastT=t0(),dead=false;
 const shot=(buf,g,rate,when)=>{if(dead)return;const s=ctx.createBufferSource();s.buffer=buf;s.playbackRate.value=rate||1;const gg=ctx.createGain();gg.gain.value=g;s.connect(gg);gg.connect(eg);s.start(when||t0());s.onended=()=>{try{gg.disconnect()}catch(e){}}};
 const ens=(i,k)=>{const p=pts[i];if(p[k])return;const s=ctx.createBufferSource();s.buffer=bank[k][i];s.loop=true;const g=ctx.createGain();g.gain.value=0;s.connect(g);g.connect(k==='on'?onB:offB);s.start(t0(),Math.random()*s.buffer.duration);p[k]=s;p[k==='on'?'gOn':'gOff']=g};
 const drop=(i)=>{const p=pts[i];['on','off'].forEach(k=>{if(p[k]){try{p[k].stop()}catch(e){}const g=p[k==='on'?'gOn':'gOff'];setTimeout(()=>{try{g.disconnect()}catch(e){}},50);p[k]=null}})};
 function tick(jump){const now=t0(),dt=Math.min(.1,Math.max(0,now-lastT));lastT=now;const rpm=Math.max(60,S.rpm),tc=jump?.001:.012;
  // giro → dois pontos gravados vizinhos, misturados
  let i=0;while(i<N-2&&rpm>R[i+1])i++;let f=rpm<=R[0]?0:rpm>=R[N-1]?1:Math.log(rpm/R[i])/Math.log(R[i+1]/R[i]);f=clamp(f,0,1);
  const wA=Math.cos(f*Math.PI/2),wB=Math.sin(f*Math.PI/2),ld=clamp((S.ld-.04)/.96,0,1),lon=Math.sin(ld*Math.PI/2),loff=Math.cos(ld*Math.PI/2);
  for(let k=0;k<N;k++){const w=k===i?wA:k===i+1?wB:0,p=pts[k];
   if(w>.001&&!S.st){ens(k,'on');ens(k,'off');p.last=now;const r=clamp(rpm/R[k],.25,3);p.on.playbackRate.setTargetAtTime(r,now,tc);p.off.playbackRate.setTargetAtTime(r,now,tc);p.gOn.gain.setTargetAtTime(w*lon,now,.015);p.gOff.gain.setTargetAtTime(w*loff,now,.015)}
   else if(p.on){p.gOn.gain.setTargetAtTime(0,now,.02);p.gOff.gain.setTargetAtTime(0,now,.02);if(now-p.last>.35)drop(k)}}
  // corte de giro: liga/desliga de 70 ms
  if(S.cut){if(!cutT){cutT=now;gateTo=now;gate.gain.cancelScheduledValues(now)}while(gateTo<now+.25){gate.gain.setValueAtTime(.95,gateTo);gate.gain.setValueAtTime(.22,gateTo+.034);gateTo+=.07}
   const rate=(1.2+S.exh*1.4)*7;if(Math.random()<rate*dt)shot(bank.pops[Math.floor(Math.random()*3)],(1.1+Math.random()*.9)/2.6,.9+Math.random()*.2)}
  else if(cutT){cutT=0;gate.gain.cancelScheduledValues(now);gate.gain.setTargetAtTime(1,now,.005)}
  // estalos ao aliviar
  if(S.ld<.08&&pl>=.3)ovT=1;pl=S.ld;ovT*=Math.exp(-dt/1.4);
  if(S.ld<.08&&rpm>2300&&!S.st&&ovT>.02){const popA=(cfg.pop||0)+S.exh*.14;if(Math.random()<(popA*10+2)*ovT*dt)shot(bank.pops[rpm>R[N-1]*.6?2:rpm>R[N-1]*.4?1:0],(1+Math.random()*1.1)/2.6,.9+Math.random()*.2)}
  // partida
  if(S.st&&!st){st=ctx.createBufferSource();st.buffer=bank.st;st.loop=true;st.connect(gSt);st.start();gSt.gain.setTargetAtTime(1,now,.02)}else if(!S.st&&st){gSt.gain.setTargetAtTime(0,now,.03);const z=st;st=null;setTimeout(()=>{try{z.stop()}catch(e){}},200)}
  // nível, nitro, pneus, turbo, compressor
  eg.gain.setTargetAtTime(S.g*(1+.22*S.nos),now,.05);
  gNos.gain.setTargetAtTime(S.nos>.01?.16*vol:0,now,S.nos>.01?.35:.15);
  gSq.gain.setTargetAtTime(S.sq>.01?S.sq*.5*vol:0,now,.05);if(S.sq>.01){const fc=1900+700*Math.sin(now*3.3)+300*Math.random();fS1.frequency.setTargetAtTime(fc,now,.03);fS2.frequency.setTargetAtTime(fc*1.52,now,.03)}
  const w0=S.cfg.wh||0;if(w0&&S.bst>.01){wh.frequency.setTargetAtTime(1700+5600*S.bst,now,.08);gWh.gain.setTargetAtTime(.035*S.bst*S.bst*w0*vol*.5,now,.08)}else gWh.gain.setTargetAtTime(0,now,.1);
  const s0=S.cfg.sc||0;if(s0){sc.frequency.setTargetAtTime(rpm*.42,now,.02);gSc.gain.setTargetAtTime(.022*s0*(.25+S.ld)*Math.min(1,rpm/(S.cfg.red||7000)*1.4)*vol*.5,now,.05)}else gSc.gain.setTargetAtTime(0,now,.1)}
 const v={set(m){if(dead)return;const was=S.nos;if(m.cfg)S.cfg=m.cfg;['rpm','ld','cut','sq','nos','bst','st','g','exh'].forEach(k=>{if(m[k]!=null)S[k]=+m[k]});
   const now=t0();if(m.nos!=null&&m.nos>.5&&was<=.5)shot(bank.nb,1);
   if(m.clunk)shot(bank.clunk,m.clunk);if(m.bov&&(S.cfg.bov||0)>0)shot(bank.bov,m.bov*(S.cfg.bov||1)/(bank.bovK||1));
   if(m.brap){const iv=Math.max(.012,60/Math.max(600,S.rpm)*(cfg.rev||2)/(cfg.cyl||4));for(let k=0;k<m.brap;k++)shot(bank.pops[Math.floor(Math.random()*3)],(1.8+Math.random()*1.4)/2.6,.9+Math.random()*.2,now+k*iv*(1+Math.random()*.4))}
   tick(!!m.jump)},
  state:()=>S,
  kill(){dead=true;pts.forEach((p,i)=>drop(i));try{nsrc.stop();wh.stop();sc.stop();if(st)st.stop()}catch(e){}setTimeout(()=>{try{eg.disconnect()}catch(e){}},80)}};
 return v}

/* grava antes os carros da garagem (o atual primeiro), um de cada vez */
async function recPreload(){if(REC.off||!Snd.ok||!C)return;const ids=[C.cur,...C.own.filter(x=>x!==C.cur)].filter(x=>CBY[x]);for(const id of ids){const c=CBY[id],up=ups(id);try{await recBankFor(sndCfg(c,up),lvl(up,'exh'))}catch(e){}}}
/* timbre e detalhes de cada motor */
const EXT={
 fag:{lay:'I3',li:'1.0',fm:[[160,.35],[1100,.16]],mech:.7,ih:0,gb:'Manual de 5 marchas',tire:['175/65 R14',14]},
 ves:{lay:'I4',li:'1.6',fm:[[230,.25],[1900,.22]],mech:.5,ih:.35,cam:.7,gb:'Manual de 5 marchas',tire:['195/55 R15',15]},
 rot:{lay:'R2',li:'1.3',fm:[[320,.2],[2600,.32]],mech:.2,ih:.15,gb:'Manual de 5 marchas',tire:['225/45 R17',17]},
 bri:{lay:'I4',li:'2.0',fm:[[140,.38],[700,.16]],mech:.4,ih:0,gb:'Manual de 6 marchas',tire:['215/50 R17',17]},
 brv:{lay:'V8',li:'5.0',fm:[[85,.6],[430,.28]],mech:.5,ih:.1,gb:'Manual de 6 marchas',tire:['275/40 R19',19],sc:1},
 tor:{lay:'I6',li:'3.0',fm:[[180,.3],[1300,.24]],mech:.3,ih:.15,gb:'Manual de 6 marchas',tire:['255/35 R18',18]},
 ral:{lay:'B4',li:'2.5',fm:[[115,.48],[620,.22]],mech:.45,ih:0,gb:'Manual de 6 marchas',tire:['245/40 R18',18]},
 fal:{lay:'B6',li:'4.0',fm:[[250,.25],[2200,.32]],mech:.35,ih:.4,gb:'Dupla embreagem de 7 marchas',tire:['305/30 R20',20]},
 cin:{lay:'I5',li:'2.5',fm:[[160,.42],[1000,.26]],mech:.4,ih:.05,gb:'Manual de 6 marchas',tire:['255/35 R19',19]},
 tro:{lay:'V10',li:'5.2',fm:[[260,.2],[2600,.36]],mech:.3,ih:.3,gb:'Dupla embreagem de 7 marchas',tire:['305/30 R20',20]},
 fen:{lay:'V12',li:'6.5',fm:[[300,.2],[3100,.42]],mech:.25,ih:.5,gb:'Automatizado de 7 marchas',tire:['335/30 R20',20]},
 fur:{lay:'V8F',li:'4.0',fm:[[200,.3],[1800,.32]],mech:.3,ih:.1,gb:'Dupla embreagem de 7 marchas',tire:['325/30 R21',21]},
 gat:{lay:'I4',li:'1.4',fm:[[190,.3],[1500,.2]],mech:.45,ih:.1,gb:'Manual de 6 marchas',tire:['205/45 R17',17]},
 tuc:{lay:'V6',li:'3.5',fm:[[110,.5],[520,.24]],mech:.45,ih:.1,gb:'Manual de 6 marchas',tire:['265/60 R18',18]},
 lob:{lay:'V8',li:'6.2',fm:[[75,.62],[380,.3]],mech:.45,ih:.2,gb:'Automático de 6 marchas',tire:['285/35 R20',20],sc:1},
 rai:{lay:'I6',li:'2.6',fm:[[200,.28],[1600,.3]],mech:.35,ih:.2,cam:.72,gb:'Manual de 6 marchas',tire:['275/35 R18',18]},
 cor:{lay:'V8F',li:'4.5',fm:[[240,.25],[2300,.38]],mech:.3,ih:.45,cam:.65,gb:'Dupla embreagem de 7 marchas',tire:['305/30 R20',20]},
 tit:{lay:'W16',li:'8.0',fm:[[150,.4],[900,.3]],mech:.3,ih:.2,gb:'Dupla embreagem de 7 marchas',tire:['355/25 R21',21]},
 fai:{lay:'I4',li:'2.0',fm:[[170,.32],[1300,.2]],mech:.4,ih:.1,gb:'Dupla embreagem de 6 marchas',tire:['225/40 R18',18]},
 ser:{lay:'I6',li:'3.0',fm:[[180,.28],[1250,.22]],mech:.35,ih:.2,gb:'Manual de 5 marchas',tire:['215/45 R17',17]},
 pen:{lay:'V6',li:'3.8',fm:[[130,.45],[700,.24]],mech:.4,ih:.15,gb:'Manual de 6 marchas',tire:['235/45 R18',18]},
 cic:{lay:'R2',li:'1.3',fm:[[340,.2],[2800,.3]],mech:.2,ih:.25,gb:'Manual de 6 marchas',tire:['225/45 R18',18]},
 pot:{lay:'V8',li:'4.6',fm:[[90,.58],[450,.28]],mech:.5,ih:.1,gb:'Manual de 5 marchas',tire:['245/45 R18',18]},
 sam:{lay:'I6',li:'3.0',fm:[[160,.34],[1100,.26]],mech:.3,ih:.15,gb:'Manual de 6 marchas',tire:['255/40 R17',17]},
 est:{lay:'V8',li:'5.0',fm:[[95,.5],[500,.24]],mech:.4,ih:.1,gb:'Automático de 5 marchas',tire:['235/40 R18',18]},
 ven:{lay:'I4',li:'2.0',fm:[[150,.4],[900,.24]],mech:.45,ih:.05,gb:'Manual de 5 marchas',tire:['235/45 R17',17]},
 jac:{lay:'B6',li:'3.4',fm:[[240,.26],[2100,.3]],mech:.35,ih:.35,gb:'Manual de 6 marchas',tire:['265/35 R19',19]},
 fra:{lay:'V8',li:'6.0',fm:[[85,.58],[440,.28]],mech:.45,ih:.15,gb:'Manual de 6 marchas',tire:['285/35 R19',19]},
 spt:{lay:'V10',li:'8.3',fm:[[80,.6],[400,.3]],mech:.5,ih:.1,gb:'Manual de 6 marchas',tire:['345/30 R19',19]},
 bra:{lay:'V10',li:'5.0',fm:[[230,.24],[2300,.34]],mech:.3,ih:.3,gb:'Automatizado de 6 marchas',tire:['295/30 R19',19]},
 lor:{lay:'V12',li:'5.9',fm:[[200,.3],[2000,.34]],mech:.3,ih:.35,gb:'Automático de 6 marchas',tire:['275/35 R19',19]},
 rel:{lay:'V8',li:'5.4',fm:[[95,.52],[520,.28]],mech:.4,ih:.2,gb:'Automático de 5 marchas',tire:['295/35 R19',19],sc:1},
 bav:{lay:'V8',li:'4.0',fm:[[220,.28],[2400,.4]],mech:.35,ih:.5,cam:.6,gb:'Sequencial de 6 marchas',tire:['285/30 R18',18]},
 hor:{lay:'I6',li:'2.6',fm:[[165,.34],[1150,.26]],mech:.3,ih:.12,gb:'Manual de 6 marchas',tire:['235/45 R17',17]},
 hos:{lay:'V6',li:'3.8',fm:[[140,.4],[900,.28]],mech:.25,ih:.1,gb:'Dupla embreagem de 6 marchas',tire:['255/40 R20',20]},
 lcx:{lay:'I4',li:'2.0',fm:[[150,.4],[900,.24]],mech:.4,ih:.05,gb:'Dupla embreagem de 6 marchas',tire:['245/40 R18',18]},
 sup:{lay:'I6',li:'3.0',fm:[[170,.34],[1250,.24]],mech:.25,ih:.12,gb:'Automático de 8 marchas',tire:['255/35 R19',19]},
 vet:{lay:'I4',li:'2.0',fm:[[200,.28],[1500,.2]],mech:.5,ih:.2,cam:.7,gb:'Manual de 5 marchas',tire:['205/50 R17',17]},
 opa:{lay:'I6',li:'4.1',fm:[[120,.5],[600,.26]],mech:.5,ih:0,gb:'Manual de 4 marchas',tire:['195/70 R14',14]}};
CARS.forEach(c=>Object.assign(c,EXT[c.id]));
const sndCfg=(c,up)=>{const t=lvl(up,'trb'),sc=!c.turbo&&c.sc&&t;return Object.assign({},c.snd,{red:c.red,idle:c.idle,fm:c.fm,mech:c.mech,ih:c.ih,cam:c.cam||0,wh:sc?0:c.snd.wh?c.snd.wh*(1+t*.1):(t?.7+t*.08:0),bov:sc?0:c.snd.bov||(t?1:0),sc:sc?.8+t*.1:0})};

/* ================= DESENHO DOS CARROS ================= */
const BODY={
 hatch:{L:3.95,tail:0.24,deck:.05,ra:.17,rb:.52,rh:.355,wx:.69,hood:0.21,nose:.175,wr:.17,wf:.82,rad:.088,crown:.015},
 sedan:{L:4.6,tail:0.215,deck:.2,ra:.32,rb:.6,rh:.325,wx:.75,hood:0.2,nose:.165,wr:.165,wf:.815,rad:.082,crown:.02,doors:4},
 rally:{L:4.55,tail:0.22,deck:.2,ra:.32,rb:.6,rh:.33,wx:.75,hood:0.205,nose:.17,wr:.165,wf:.815,rad:.085,crown:.02,wing:3,scoop:1,doors:4},
 coupe:{L:4.4,tail:0.205,deck:.19,ra:.36,rb:.58,rh:.3,wx:.75,hood:0.185,nose:.15,wr:.17,wf:.815,rad:.085,crown:.02},
 muscle:{L:4.8,tail:0.22,deck:.23,ra:.38,rb:.57,rh:.31,wx:.72,hood:0.22,nose:.2,wr:.16,wf:.815,rad:.084,crown:.01,scoop:1,stripe:1},
 gt:{gs:.2,L:4.5,tail:0.195,deck:.1,ra:.38,rb:.58,rh:.29,wx:.77,hood:0.165,nose:.135,wr:.175,wf:.83,rad:.088,crown:.025,wing:2},
 pickup:{bed:1,lo:.065,gs:.49,L:5.2,tail:.27,deck:.42,ra:.5,rb:.68,rh:.36,wx:.76,hood:.26,nose:.23,wr:.17,wf:.83,rad:.095,crown:.008,doors:4},
 wagon:{L:4.9,tail:.25,deck:.03,ra:.1,rb:.6,rh:.32,wx:.76,hood:.22,nose:.165,wr:.16,wf:.83,rad:.084,crown:.006,doors:4},
 fgt:{gs:.25,L:4.5,tail:.2,deck:.16,ra:.3,rb:.5,rh:.285,wx:.6,hood:.195,nose:.14,wr:.17,wf:.83,rad:.088,crown:.02},
 super:{gs:.27,L:4.6,tail:0.2,deck:.14,ra:.34,rb:.52,rh:.245,wx:.72,hood:0.125,nose:.105,wr:.18,wf:.82,rad:.09,crown:.03,wing:1,intake:1}};
/* detalhes próprios de cada modelo */
const BO={fag:{rh:.37,ra:.16,rb:.53,ant:1},ves:{rh:.35,wx:.68},rot:{rh:.29,hood:0.175,nose:.14,ra:.38,rb:.58,popup:1},bri:{},brv:{},tor:{wx:.77,hood:0.19,ra:.39,rb:.6},ral:{},fal:{},cin:{rh:.33,flare:1},
 tro:{rh:.255,deck:.16,ra:.36,rb:.52,wx:.71,nose:.1,wing:0,angular:1},fen:{rh:.265,wx:.7,hood:0.125,nose:.1,wing:0,ra:.38,rb:.55},cor:{rh:.255,ra:.4,rb:.56,wing:0},tit:{rh:.265,nose:.11,wing:1},spt:{rh:.255,ra:.32,rb:.48},rel:{nose:.13,hood:.19,intake:1},bav:{wing:3,flare:1,rh:.29},hor:{wing:2,rh:.302,wx:.74,hood:.205,nose:.17,tail:.215,deck:.12,ra:.3,rb:.66,belt:.228,pts:[[.03,.05,1],[.004,.085],[-.004,.17],[.006,.212],[.05,.228],[.14,.236],[.235,.24],[.3,.27],[.345,.292],[.42,.3],[.5,.302],[.585,.298],[.65,.28],[.705,.245],[.74,.214],[.82,.206],[.9,.19],[.955,.172],[.992,.145],[1.004,.09],[.98,.05,1]],gl:[[.262,.236,1],[.312,.272],[.352,.292],[.43,.299],[.5,.3],[.58,.296],[.64,.278],[.7,.243],[.725,.222,1]]},hos:{rh:.308,wx:.745,hood:.226,nose:.15,tail:.245,deck:.13,ra:.31,rb:.665,belt:.256,pts:[[.03,.05,1],[.004,.09],[-.004,.2],[.006,.245],[.05,.262],[.13,.268],[.22,.272],[.29,.288],[.34,.302],[.43,.308],[.52,.306],[.6,.296],[.66,.276],[.715,.246],[.745,.228],[.83,.222],[.91,.2],[.96,.18],[.994,.15],[1.004,.095],[.98,.05,1]],gl:[[.27,.268,1],[.32,.292],[.37,.303],[.45,.306],[.54,.303],[.61,.292],[.67,.272],[.715,.245],[.735,.232,1]]},lcx:{wing:3,scoop:1,rh:.322,wx:.75,hood:.232,nose:.168,tail:.222,deck:.15,ra:.3,rb:.665,belt:.24,pts:[[.03,.05,1],[.004,.09],[-.004,.18],[.006,.222],[.06,.236],[.15,.242],[.24,.245],[.3,.27],[.35,.3],[.43,.318],[.52,.322],[.6,.318],[.66,.3],[.71,.268],[.75,.232],[.82,.226],[.9,.212],[.955,.196],[.994,.168],[1.004,.095],[.98,.05,1]],gl:[[.275,.243,1],[.325,.275],[.37,.303],[.445,.316],[.53,.319],[.6,.314],[.66,.295],[.705,.266],[.74,.236,1]]},sup:{rh:.286,wx:.7,hood:.222,nose:.155,tail:.232,deck:.12,ra:.3,rb:.6,belt:.232,pts:[[.03,.05,1],[.004,.085],[-.002,.17],[.01,.215],[.07,.232],[.16,.238],[.24,.246],[.3,.265],[.36,.282],[.46,.283],[.53,.277],[.6,.262],[.66,.24],[.7,.222],[.78,.214],[.86,.2],[.93,.18],[.985,.155],[1.004,.1],[.98,.05,1]],gl:[[.28,.246,1],[.33,.272],[.385,.285],[.46,.284],[.53,.278],[.59,.266],[.64,.246],[.665,.232,1]]},vet:{rh:.322,wx:.725,hood:.236,nose:.172,tail:.248,deck:.2,ra:.28,rb:.66,belt:.262,pts:[[.03,.05,1],[.004,.09],[-.004,.2],[.006,.248],[.05,.262],[.13,.266],[.21,.266],[.27,.285],[.33,.31],[.4,.32],[.5,.322],[.58,.318],[.64,.3],[.69,.268],[.725,.236],[.8,.23],[.88,.218],[.945,.2],[.99,.172],[1.004,.1],[.98,.05,1]],gl:[[.245,.268,1],[.295,.285],[.345,.308],[.41,.318],[.5,.32],[.57,.316],[.625,.3],[.67,.268],[.71,.24,1]]},opa:{scoop:0,stripe:0,doors:4,rh:.307,wx:.745,hood:.226,nose:.2,tail:.245,deck:.18,ra:.28,rb:.64,belt:.25,pts:[[.03,.05,1],[.004,.09],[-.004,.2],[.006,.245],[.05,.256],[.14,.26],[.22,.262],[.27,.28],[.31,.298],[.4,.304],[.5,.306],[.58,.304],[.625,.296],[.67,.268],[.705,.24],[.745,.226],[.83,.226],[.92,.216],[.965,.2],[.995,.17],[1.004,.1],[.98,.05,1]],gl:[[.245,.262,1],[.285,.284],[.32,.298],[.4,.303],[.5,.305],[.58,.303],[.62,.295],[.665,.268],[.7,.242,1]]},bra:{rh:.265},ven:{wing:2},sam:{wing:2,rh:.29},fur:{rh:.25,nose:.095,hood:0.12,ra:.37,rb:.52,wing:4,intake:2}};
const BO2={fag:{rh:.385,ra:.13,rb:.55,hood:.19,nose:.13,wx:.71},ves:{rh:.35,wx:.68,hood:.185,nose:.16,wing:1},gat:{rh:.335,ra:.24,rb:.6,hood:.2,nose:.185,wx:.7,deck:.07,wing:1},fai:{rh:.345,ra:.2,rb:.56,hood:.23,nose:.19,wx:.74},
 bri:{rh:.335,ra:.3,rb:.64,deck:.23,hood:.19,nose:.14,tail:.23},cin:{rh:.31,ra:.27,rb:.56,deck:.14,hood:.17,nose:.12},ser:{rh:.34,ra:.34,rb:.66,deck:.24,hood:.23,nose:.19,wx:.78},
 tor:{rh:.285,ra:.4,rb:.62,hood:.2,nose:.16,wx:.8,tail:.19},pen:{rh:.28,ra:.42,rb:.6,hood:.17,nose:.12,deck:.15,wx:.79},cic:{rh:.305,ra:.3,rb:.5,hood:.2,nose:.16,deck:.12,wx:.72,wing:1},sam:{rh:.295,ra:.36,rb:.6,hood:.19,nose:.14,deck:.14,wx:.76,wing:3},est:{rh:.315,ra:.34,rb:.64,hood:.22,nose:.17,deck:.22,wx:.78},
 brv:{rh:.32,ra:.4,rb:.6,hood:.25,nose:.22,deck:.2,wx:.78},pot:{rh:.305,ra:.36,rb:.58,hood:.215,nose:.18,deck:.19,wx:.74},ral:{rh:.34,ra:.28,rb:.58,hood:.2,nose:.15},ven:{rh:.325,ra:.3,rb:.62,hood:.23,nose:.17},
 fal:{rh:.285,ra:.34,rb:.56,hood:.18,nose:.13,deck:.12,wx:.74},jac:{rh:.275,ra:.3,rb:.54,hood:.16,nose:.12,deck:.09,wx:.72},fra:{rh:.28,ra:.28,rb:.52,hood:.21,nose:.15,wx:.62},lor:{rh:.3,ra:.32,rb:.56,hood:.22,nose:.16,deck:.18,wx:.66},bra:{rh:.24,ra:.38,rb:.54,hood:.115,nose:.095},fur:{rh:.25,ra:.3,rb:.5,hood:.13,nose:.12}};
/* BO2 (silhuetas refinadas em 12/12) desativado: o Vini preferiu os desenhos originais dos carros */
const bodyOf=c=>{const B=Object.assign({},BODY[c.b],BO[c.id]||{});if(B.belt==null)B.belt=Math.max(B.tail,B.hood)+.008;return B};
const shade=(hex,k)=>{const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=k<0?0:255,t=Math.abs(k);r=Math.round(r+(f-r)*t);g=Math.round(g+(f-g)*t);b=Math.round(b+(f-b)*t);return 'rgb('+r+','+g+','+b+')'};
/* curva suave que passa por todos os pontos (Catmull-Rom); pontos com 3º valor 1 viram quina */
function spl(ctx,P,X,Y,closed){const n=P.length,g=k=>closed?P[(k+n)%n]:P[Math.max(0,Math.min(n-1,k))];
 ctx.moveTo(X(P[0][0]),Y(P[0][1]));for(let i=0;i<(closed?n:n-1);i++){const p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2);const t1=p1[2]?0:1,t2=p2[2]?0:1;
  ctx.bezierCurveTo(X(p1[0]+(p2[0]-p0[0])/6*t1),Y(p1[1]+(p2[1]-p0[1])/6*t1),X(p2[0]-(p3[0]-p1[0])/6*t2),Y(p2[1]-(p3[1]-p1[1])/6*t2),X(p2[0]),Y(p2[1]))}}
/* perfil lateral: traseira (u=0) até a frente (u=1), v = altura em comprimentos do carro */
function bodyPts(B){if(B.pts)return B.pts.map(q=>q.slice());const lo=B.lo||.05,cr=B.crown||.012,rm=(B.ra+B.rb)/2;
 return[[.03,lo,1],[.004,lo+.03],[-.004,B.tail*.62],[.006,B.tail-.012],[B.deck*.5+.02,B.tail+.006],[B.deck+.02,B.tail+.012],
  [B.ra-.02,B.rh-.025],[B.ra+.02,B.rh-.002],[rm,B.rh+cr*.3],[B.rb,B.rh-.004],[B.rb+(B.wx-B.rb)*.45,B.rh-(B.rh-B.hood)*.45],[B.wx,B.hood+.014],
  [(B.wx+.96)/2,(B.hood+B.nose)/2+.01],[.955,B.nose+.006],[.995,B.nose-.025],[1.004,lo+.04],[.98,lo,1]]}
function bodyPath(ctx,B,X,Y){const P=bodyPts(B);if(B.angular)[5,11,13].forEach(k=>P[k]=[P[k][0],P[k][1],1]);ctx.beginPath();spl(ctx,P,X,Y,true);ctx.closePath()}
function glassPts(B){if(B.gl)return B.gl.map(q=>q.slice());const belt=B.belt;return[[B.gs!=null?B.gs:B.deck+.045,belt+.006,1],[B.ra+.012,B.rh-.024],[B.ra+.05,B.rh-.014],[(B.ra+B.rb)/2,B.rh-.012+(B.crown||.012)*.2],[B.rb-.01,B.rh-.02],[B.wx-.035,belt+.004,1]]}
const hueShift=(hex,d)=>{const n=parseInt(hex.slice(1),16);let r=(n>>16)/255,g=(n>>8&255)/255,b=(n&255)/255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,sa=0;
 if(mx!==mn){const dd=mx-mn;sa=l>.5?dd/(2-mx-mn):dd/(mx+mn);h=mx===r?(g-b)/dd+(g<b?6:0):mx===g?(b-r)/dd+2:(r-g)/dd+4;h/=6}
 h=(h+d/360+1)%1;sa=Math.max(sa,.55);const f=t=>{const q=l<.5?l*(1+sa):l+sa-l*sa,p2=2*l-q;t=(t+1)%1;return t<1/6?p2+(q-p2)*6*t:t<.5?q:t<2/3?p2+(q-p2)*(2/3-t)*6:p2};
 const hx=v=>Math.round(Math.max(0,Math.min(1,v))*255).toString(16).padStart(2,'0');return '#'+hx(f(h+1/3))+hx(f(h))+hx(f(h-1/3))};
/* tinta: cada acabamento reflete a luz de um jeito */
function bodyFill(ctx,col,fin,B,X,Y){const top=Y(B.rh),bot=Y(.04);
 if(fin===5){const g=ctx.createLinearGradient(X(0),top,X(1),bot);g.addColorStop(0,hueShift(col,-70));g.addColorStop(.45,col);g.addColorStop(.75,hueShift(col,80));g.addColorStop(1,hueShift(col,150));return g}
 const g=ctx.createLinearGradient(0,top,0,bot);
 if(fin===1){g.addColorStop(0,shade(col,.55));g.addColorStop(.3,shade(col,.1));g.addColorStop(.46,shade(col,.32));g.addColorStop(.56,shade(col,-.12));g.addColorStop(1,shade(col,-.62))}
 else if(fin===2){g.addColorStop(0,'#ffffff');g.addColorStop(.18,shade(hueShift(col,25),.5));g.addColorStop(.5,col);g.addColorStop(.75,shade(hueShift(col,-25),-.1));g.addColorStop(1,shade(col,-.45))}
 else if(fin===3){g.addColorStop(0,shade(col,.1));g.addColorStop(.5,shade(col,-.08));g.addColorStop(1,shade(col,-.35))}
 else if(fin===4){g.addColorStop(0,'#ffffff');g.addColorStop(.22,shade(col,.7));g.addColorStop(.42,shade(col,-.55));g.addColorStop(.47,shade(col,.85));g.addColorStop(.7,shade(col,.2));g.addColorStop(1,shade(col,-.6))}
 else{g.addColorStop(0,shade(col,.38));g.addColorStop(.42,col);g.addColorStop(.7,shade(col,-.2));g.addColorStop(1,shade(col,-.55))}
 return g}
function seeded(n){let x=n*9301+49297;return()=>{x=(x*9301+49297)%233280;return x/233280}}
const RIMC=['#c9ced6','#1c1e22','#d4af37','#a8743f','#f2f2f2','#e8eef5','#e0231b','#2563eb','#22c55e','#ff7a00','#ffd23f','#a855f7','#ec4899','#06b6d4','#7c8591','#3a3f47','#8b1a1a','#0f3d2e','#1e3a8a','#b45309','#e5c07b','#cfd8e3','#6b7280','#84cc16','#f0abfc','#fde68a','#0ea5e9','#b91c1c','#4ade80','#9a3412'];
const RIMCN=['Prata','Preto fosco','Dourado','Bronze','Branco','Cromado','Vermelho','Azul','Verde','Laranja','Amarelo','Roxo','Rosa','Ciano','Grafite','Chumbo','Vinho','Verde-escuro','Azul-marinho','Cobre','Champanhe','Alumínio','Gunmetal','Lima','Lilás','Creme','Azul-céu','Rubi','Menta','Ferrugem'];
const LIGHTX=[{n:'Halógeno',c:'#fff1c4',s:0},{n:'Xenon',c:'#cfe6ff',s:0},{n:'LED com luz diurna',c:'#ffffff',s:1},{n:'LED fino',c:'#ffffff',s:3},{n:'Olhos de anjo',c:'#e8f4ff',s:2},{n:'Faixa dupla',c:'#ffffff',s:4},{n:'Âmbar clássico',c:'#ffd27a',s:0},{n:'Azul gelo',c:'#9fd0ff',s:1},{n:'Azul elétrico',c:'#5aa0ff',s:3},{n:'Vermelho demônio',c:'#ff5a5a',s:2},{n:'Verde ácido',c:'#9dff7a',s:3},{n:'Roxo neon',c:'#c08bff',s:1},{n:'Rosa choque',c:'#ff8bd8',s:2},{n:'Laranja rali',c:'#ffb067',s:4},{n:'Amarelo seletivo',c:'#ffe45c',s:0},{n:'Ciano futurista',c:'#7ef0ff',s:3},{n:'Branco puro',c:'#f4fbff',s:0},{n:'Branco quente',c:'#ffe6b0',s:2},{n:'Faixa LED roxa',c:'#d0a8ff',s:3},{n:'Faróis duplos',c:'#ffffff',s:4},{n:'Anel azul',c:'#7fb2ff',s:2},{n:'Anel vermelho',c:'#ff7f7f',s:2},{n:'Anel verde',c:'#8bff9a',s:2},{n:'LED esmeralda',c:'#6cf0b4',s:1},{n:'LED dourado',c:'#ffd76a',s:1},{n:'Piscante rosa',c:'#ffa0e8',s:5},{n:'Piscante azul',c:'#8ab4ff',s:5},{n:'Piscante verde',c:'#a0ffb0',s:5},{n:'Piscante laranja',c:'#ffc080',s:5},{n:'Matriz de LED',c:'#ffffff',s:6}];
const LIGHTC=LIGHTX.map(l=>l.c);
const NEONX=[['Sem neon',null],['Azul','#3b82f6'],['Rosa','#ff4fd8'],['Verde','#34e06b'],['Roxo','#a855f7'],['Vermelho','#ff2a2a'],['Ciano','#22d3ee'],['Amarelo','#ffe14d'],['Laranja','#ff8a1f'],['Branco','#f5f7ff'],['Lima','#b6ff3b'],['Turquesa','#2dd4bf'],['Magenta','#ff00aa'],['Índigo','#6366f1'],['Dourado','#ffc83d'],['Gelo','#bfe9ff'],['Coral','#ff6f61'],['Violeta','#8b5cf6'],['Esmeralda','#10b981'],['Rubi','#e11d48'],['Céu','#38bdf8'],['Menta','#6ee7b7'],['Rosa e ciano',['#ff4fd8','#22d3ee']],['Pôr do sol',['#ff7a00','#ff2a6d']],['Oceano',['#22d3ee','#3b82f6']],['Aurora',['#34e06b','#a855f7']],['Fogo',['#ffe14d','#ff2a2a']],['Arco-íris',['#ff2a2a','#ffe14d','#34e06b','#22d3ee','#a855f7']],['Galáxia',['#3b82f6','#a855f7','#ff4fd8']],['Gelo e fogo',['#38bdf8','#ff2a2a']]];
const NEONC=NEONX.map(n=>n[1]);
const TINTX=[{n:'Sem película',a:'#2b3a55',b:'#0c121e',r:.22,ps:1},{n:'35%',a:'#1c2333',b:'#050608',r:.1,ps:1},{n:'5% (limo)',a:'#0d0f14',b:'#050608',r:.1,ps:0},{n:'Fumê claro',a:'#2a2f3a',b:'#10131a',r:.14,ps:1},{n:'Fumê médio',a:'#1a1d24',b:'#0a0c10',r:.12,ps:1},{n:'Azul',a:'#1d3f8a',b:'#08142e',r:.16,ps:1},{n:'Azul-gelo',a:'#3d7fd0',b:'#12284a',r:.2,ps:1},{n:'Vermelha',a:'#7a1520',b:'#2a060a',r:.14,ps:1},{n:'Verde',a:'#14703a',b:'#05200f',r:.14,ps:1},{n:'Roxa',a:'#5b2a99',b:'#1a0a30',r:.14,ps:1},{n:'Dourada',a:'#8a6a1c',b:'#2b2106',r:.16,ps:1},{n:'Laranja',a:'#a64d10',b:'#2e1404',r:.16,ps:1},{n:'Rosa',a:'#a8326e',b:'#2e0c1f',r:.16,ps:1},{n:'Ciano',a:'#127f95',b:'#04252c',r:.16,ps:1},{n:'Âmbar',a:'#9a6a12',b:'#2a1c04',r:.16,ps:1},{n:'Espelhada prata',a:'#aab2bd',b:'#3d444e',r:.55,ps:0},{n:'Espelhada azul',a:'#6aa0e8',b:'#1d3f78',r:.5,ps:0},{n:'Espelhada dourada',a:'#e0bd5a',b:'#6b5415',r:.5,ps:0},{n:'Espelhada rosa',a:'#e88fc0',b:'#6e2a52',r:.5,ps:0},{n:'Espelhada verde',a:'#6ae0a0',b:'#1a6a44',r:.5,ps:0},{n:'Espelhada roxa',a:'#a98ae8',b:'#3b2a78',r:.5,ps:0},{n:'Degradê pôr do sol',a:'#ff7a3a',b:'#2a0f3a',r:.2,ps:1},{n:'Degradê oceano',a:'#38bdf8',b:'#0a1a3a',r:.2,ps:1},{n:'Degradê neon',a:'#ff4fd8',b:'#0a1a3a',r:.2,ps:1},{n:'Cinza fosco',a:'#5a5f69',b:'#23262d',r:.08,ps:1},{n:'Preto total',a:'#050608',b:'#000000',r:.05,ps:0},{n:'Branca leitosa',a:'#c8ced8',b:'#7d8590',r:.3,ps:0},{n:'Verde-limão',a:'#9ae03a',b:'#2a4408',r:.16,ps:1},{n:'Turquesa',a:'#14b8a6',b:'#042f2a',r:.16,ps:1},{n:'Vinho',a:'#5b1030',b:'#1a0410',r:.12,ps:1}];
const FINX=[{n:'Candy vermelha',b:1,m:['#c40018',.72]},{n:'Candy azul',b:1,m:['#0a3fd0',.8]},{n:'Candy verde',b:1,m:['#0a8a3a',.8]},{n:'Candy roxa',b:1,m:['#6a1bb8',.78]},{n:'Candy laranja',b:1,m:['#ff6a00',.75]},{n:'Ouro cromado',b:4,m:['#d4af37',.85]},{n:'Rosé cromado',b:4,m:['#e0a090',.85]},{n:'Azul cromado',b:4,m:['#3b82f6',.8]},{n:'Preto piano',b:0,m:['#05060a',.8]},{n:'Branco pérola',b:2,m:['#ffffff',.6]},{n:'Prata escovada',b:3,m:['#c0c4cc',.7],p:'brush'},{n:'Grafite fosco',b:3,m:['#3a3d44',.8]},{n:'Verde militar fosco',b:3,m:['#4b5320',.75]},{n:'Areia fosco',b:3,m:['#c2b280',.7]},{n:'Envelope de carbono',b:3,m:['#1b1d22',.9],p:'carbon'},{n:'Camuflagem urbana',b:3,m:['#6b7280',.5],p:'camo',cc:['#3a3f47','#9aa3ad','#1c1e22']},{n:'Camuflagem floresta',b:3,m:['#4b5320',.5],p:'camo',cc:['#2d3a14','#6b7a3a','#1c2410']},{n:'Degradê pôr do sol',b:2,p:'fade',g:['#ff7a00','#a8206a']},{n:'Degradê oceano',b:2,p:'fade',g:['#06b6d4','#1e3a8a']},{n:'Degradê neon',b:1,p:'fade',g:['#ff4fd8','#22d3ee']},{n:'Flocos holográficos',b:5,p:'flake'},{n:'Camaleão invertido',b:5,h:100},{n:'Névoa gelada',b:1,m:['#bfe3ff',.6]},{n:'Magma',b:0,m:['#1a0a05',.8],p:'magma'}];
const WC={k:'#16181c',c:'#1b1d22',r:'#e0231b',w:'#f2f2f2',g:'#d4af37',u:'#2563eb',y:'#ffd23f',o:'#ff7a00'};
const WNGX=[{n:'Ducktail',h:0,l:.12,tl:.02,th:.01,st:'0',c:'b'},{n:'Ducktail carbono',h:0,l:.14,tl:.022,th:.01,st:'0',c:'c'},{n:'Gurney vermelho',h:.012,l:.1,tl:.004,th:.01,st:'0',c:'r'},{n:'Lip alto',h:.03,l:.13,tl:.015,th:.012,st:'0',c:'k'},{n:'Asa baixa de rua',h:.04,l:.14,st:'p',c:'b'},{n:'Asa média preta',h:.06,l:.17,st:'p',c:'k'},{n:'Asa média carbono',h:.06,l:.17,st:'p',c:'c'},{n:'Asa média branca',h:.06,l:.17,st:'p',c:'w'},{n:'Asa média vermelha',h:.06,l:.17,st:'p',c:'r'},{n:'Asa média azul',h:.06,l:.17,st:'p',c:'u'},{n:'Asa média dourada',h:.06,l:.17,st:'p',c:'g'},{n:'Asa média laranja',h:.06,l:.17,st:'p',c:'o'},{n:'Cisne carbono',h:.08,l:.19,st:'s',c:'c'},{n:'Cisne branco',h:.08,l:.19,st:'s',c:'w'},{n:'Cisne vermelho',h:.08,l:.19,st:'s',c:'r'},{n:'Cisne dourado',h:.08,l:.19,st:'s',c:'g'},{n:'Asa alta de pista',h:.11,l:.2,st:'p',c:'k',ep:.05},{n:'Asa alta carbono com placas',h:.11,l:.21,st:'p',c:'c',ep:.06},{n:'Asa dupla',h:.08,l:.18,st:'p',c:'k',d:1},{n:'Asa dupla carbono',h:.08,l:.18,st:'p',c:'c',d:1},{n:'Asa dupla vermelha',h:.08,l:.18,st:'p',c:'r',d:1},{n:'Asa gigante de arrancada',h:.13,l:.24,th:.02,st:'p',c:'k',ep:.07},{n:'Asa central de suporte único',h:.08,l:.18,st:'m',c:'c'},{n:'Asa central dupla branca',h:.08,l:.18,st:'m',c:'w',d:1},{n:'Asa de time attack',h:.11,l:.23,st:'s',c:'c',ep:.07}];
const KITX=[{n:'Lip discreto preto',lv:1,c:'#111317'},{n:'Lip carbono',lv:1,c:'#1b1d22'},{n:'Lip vermelho',lv:1,c:'#c91818'},{n:'Lip na cor do carro',lv:1,c:'b'},{n:'Lip e saias carbono',lv:1,c:'#1b1d22',sk:1},{n:'Kit de rua na cor',lv:2,c:'b'},{n:'Kit de rua preto com difusor grande',lv:2,c:'#111317',df:1},{n:'Kit carbono completo',lv:2,c:'#1b1d22',df:1,sp:1},{n:'Kit vermelho',lv:2,c:'#c91818'},{n:'Kit branco',lv:2,c:'#f2f2f2'},{n:'Kit dourado',lv:2,c:'#d4af37'},{n:'Kit azul',lv:2,c:'#2563eb'},{n:'Kit com canards',lv:2,c:'#111317',can:1},{n:'Kit carbono com canards',lv:2,c:'#1b1d22',can:2},{n:'Kit de pista com splitter enorme',lv:2,c:'#1b1d22',sp:1,can:2,df:1},{n:'Widebody preto',lv:3,c:'#111317'},{n:'Widebody carbono',lv:3,c:'#1b1d22'},{n:'Widebody na cor do carro',lv:3,c:'b'},{n:'Widebody com canards e difusor',lv:3,c:'#111317',can:2,df:1,sp:1},{n:'Widebody vermelho',lv:3,c:'#c91818'},{n:'Widebody branco',lv:3,c:'#f2f2f2'},{n:'Widebody dourado',lv:3,c:'#d4af37'},{n:'Widebody azul',lv:3,c:'#2563eb'},{n:'Widebody com entradas laterais',lv:3,c:'#1b1d22',vent:1},{n:'Rali: saias altas e protetores',lv:2,c:'#111317',sk:1,st:'#ffd23f'},{n:'Time attack completo',lv:3,c:'#1b1d22',can:2,sp:1,df:1,vent:1,st:'#e0231b'}];
const HOODX=[{n:'Entrada pequena',sc:1},{n:'Entrada grande',sc:2},{n:'Snorkel',sc:3},{n:'Fibra com entrada',m:'c',sc:1},{n:'Fibra com saídas',m:'c',v:3},{n:'Fibra com pinos',m:'c',pin:1},{n:'Preto fosco',m:'k'},{n:'Preto fosco com saídas',m:'k',v:3},{n:'Preto fosco com entrada',m:'k',sc:2},{n:'Alumínio cru',m:'r'},{n:'Alumínio com pinos',m:'r',pin:1},{n:'Alumínio com saídas',m:'r',v:4},{n:'Branco',m:'w'},{n:'Branco com faixa vermelha',m:'w',st:'#e0231b'},{n:'Dourado',m:'g'},{n:'Faixa branca',st:'#f4f4f4'},{n:'Faixa vermelha',st:'#e0231b'},{n:'Faixa amarela',st:'#ffd23f'},{n:'Faixa azul',st:'#2563eb'},{n:'Abaulado',bul:1},{n:'Abaulado com entrada',bul:1,sc:2},{n:'Persianas',v:5},{n:'Persianas com pinos',v:5,pin:1},{n:'Corrida: fibra, pinos e saídas',m:'c',pin:1,v:4},{n:'Preto fosco com faixa',m:'k',st:'#e0231b'},{n:'Contraste claro',m:'b'}];
const RIMX=[{n:'Turbina',t:'b',n2:12},{n:'Estrela de 5 finos',t:'s',n2:5,w:.05},{n:'Estrela de 7',t:'s',n2:7,w:.05},{n:'Estrela de 9 finos',t:'s',n2:9,w:.035},{n:'Seis raios grossos',t:'s',n2:6,w:.14},{n:'Quatro raios',t:'s',n2:4,w:.16},{n:'Três raios',t:'s',n2:3,w:.18},{n:'Oito raios duplos',t:'s',n2:8,w:.05,d:1},{n:'Raios curvos de 5',t:'c',n2:5},{n:'Raios curvos de 7',t:'c',n2:7},{n:'Raios curvos duplos',t:'c',n2:6,d:1},{n:'Malha fina',t:'m',n2:12},{n:'Malha grossa',t:'m',n2:8},{n:'Disco aerodinâmico',t:'d',n2:0},{n:'Disco furado',t:'d',n2:10},{n:'Disco com 5 furos',t:'d',n2:5},{n:'Y de 5',t:'y',n2:5},{n:'Y de 6',t:'y',n2:6},{n:'Estrela dupla',t:'s',n2:5,w:.06,d:1},{n:'Aro fundo estrela',t:'s',n2:5,w:.07,lip:1},{n:'Aro fundo malha',t:'m',n2:10,lip:1},{n:'Parafusos expostos',t:'s',n2:6,w:.08,lug:1},{n:'Trava central de 12 raios',t:'s',n2:12,w:.03,cap:1},{n:'Hexágono',t:'h',n2:6}];
const DECN=['Nenhum','Faixas duplas','Faixa lateral','Número de corrida','Chamas','Tribal','Xadrez','Faixa em L','Respingos','Teto preto','Listra central branca','Listra central vermelha','Saia vermelha','Saia amarela','Saia azul','Swoosh lateral','Raio amarelo','Estrelas','Ondas','Hexágonos','Fio dourado duplo','Metade inferior preta','Capô e tampa pretos','Pontos degradê','Zebra','Pixelado azul','Triângulos geométricos','Linhas de velocidade','Número dourado nas portas','Garras vermelhas'];
function mixc(a,b,t){const p=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]},x=p(a),y=p(b),m=i=>Math.round(x[i]+(y[i]-x[i])*t).toString(16).padStart(2,'0');return '#'+m(0)+m(1)+m(2)}
/* x = traseira, gy = chão, s = comprimento em px. o.up = peças de desempenho, o.vis = peças visuais */
function drawCar(ctx,c,col,x,gy,s,o){o=o||{};const B=bodyOf(c),up=o.up||{},vis=o.vis||{};const W=o.wa||0;
 const fin0=vis.fin|0,FX=fin0>=6?FINX[fin0-6]:null;if(FX&&FX.m)col=mixc(col,FX.m[0],FX.m[1]);if(FX&&FX.h)col=hueShift(col,FX.h);
 const KX=(vis.kit|0)>=4?KITX[(vis.kit|0)-4]:null,kitE=KX?KX.lv:(vis.kit|0);const kc=KX?(KX.c==='b'?shade(col,-.15):KX.c):'#111317';
 const drop=(lvl(up,'sus')*.0032)+(kitE>=2?.003:0);const sh=o.shake||0;
 const X=u=>x+u*s,Y=v=>gy-(v-drop)*s-sh,YW=v=>gy-v*s;const wr=B.rad,wide=kitE===3;
 // neon e sombra
 const nc=NEONC[vis.neon|0];if(Array.isArray(nc)){const g=ctx.createLinearGradient(X(-.05),0,X(1.05),0);nc.forEach((q,i)=>g.addColorStop(i/(nc.length-1),q));ctx.save();ctx.globalAlpha=.5;ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X(.5),gy,s*.6,s*.07,0,0,7);ctx.fill();ctx.globalAlpha=.9;ctx.fillRect(X(.05),gy-s*.004,s*.9,s*.008);ctx.restore()}else if(nc){const g=ctx.createRadialGradient(X(.5),gy,2,X(.5),gy,s*.55);g.addColorStop(0,nc+'cc');g.addColorStop(1,nc+'00');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X(.5),gy,s*.6,s*.07,0,0,7);ctx.fill()}
 ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.ellipse(X(.5),gy+s*.008,s*.52,s*.03,0,0,7);ctx.fill();
 const lc=LIGHTC[vis.light|0];
 if(o.night){const g=ctx.createLinearGradient(X(1),0,X(1.9),0);g.addColorStop(0,lc==='#fff1c4'?'rgba(255,240,200,.35)':'rgba(220,235,255,.42)');g.addColorStop(1,'rgba(255,240,200,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(X(.99),Y(B.nose-.02));ctx.lineTo(X(1.9),Y(B.nose+.1));ctx.lineTo(X(1.9),Y(-.03));ctx.closePath();ctx.fill()}
 // asa grande fica atrás da carroceria (suportes)
 const wing=vis.wing>0?vis.wing:(B.wing||0);
 // carroceria
 const fin=FX?FX.b:fin0;bodyPath(ctx,B,X,Y);ctx.fillStyle=bodyFill(ctx,col,fin,B,X,Y);ctx.fill();
 ctx.save();bodyPath(ctx,B,X,Y);ctx.clip();
 if(FX&&FX.p)finPat(ctx,FX,B,X,Y,s,c);
 // capô e teto de carbono (alívio de peso)
 const carb=(x0,x1,y0)=>{ctx.save();ctx.beginPath();ctx.rect(X(x0),Y(B.rh+.05),(x1-x0)*s,(B.rh+.05-y0)*s);ctx.clip();ctx.fillStyle='#1b1d22';ctx.fillRect(X(x0),Y(B.rh+.05),(x1-x0)*s,s*.5);ctx.strokeStyle='rgba(255,255,255,.07)';ctx.lineWidth=1;for(let k=-40;k<40;k++){const xx=X(x0)+k*s*.012;ctx.beginPath();ctx.moveTo(xx,Y(B.rh+.05));ctx.lineTo(xx+s*.06,Y(y0));ctx.stroke()}ctx.restore()};
 if(lvl(up,'wgt')>=3||(vis.hood|0)===2)carb(B.wx-.01,1.02,B.hood-.02);
 if(lvl(up,'wgt')>=4)carb(B.ra-.02,B.rb+.02,B.rh-.025);
 if(lvl(up,'wgt')>=5)carb(-.02,B.deck+.01,B.tail-.03);
 const HK=(vis.hood|0)>=4?HOODX[(vis.hood|0)-4]:null;
 if(HK){const hz=(x0,x1,y0,f)=>{ctx.save();ctx.beginPath();ctx.rect(X(x0),Y(B.rh+.05),(x1-x0)*s,(B.rh+.05-y0)*s);ctx.clip();f();ctx.restore()},hx0=B.wx-.01,hy0=B.hood-.02;
  if(HK.m==='c')carb(hx0,1.02,hy0);
  else if(HK.m)hz(hx0,1.02,hy0,()=>{const g=ctx.createLinearGradient(0,Y(B.rh),0,Y(hy0));if(HK.m==='r'){g.addColorStop(0,'#eef1f5');g.addColorStop(.5,'#8d949e');g.addColorStop(1,'#cfd5dc')}else if(HK.m==='k'){g.addColorStop(0,'#1d2025');g.addColorStop(1,'#0e1013')}else if(HK.m==='w'){g.addColorStop(0,'#ffffff');g.addColorStop(1,'#cfd2d8')}else if(HK.m==='g'){g.addColorStop(0,'#f3d98a');g.addColorStop(.5,'#b8932e');g.addColorStop(1,'#e6c565')}else{g.addColorStop(0,shade(col,.5));g.addColorStop(1,shade(col,.2))}ctx.fillStyle=g;ctx.fillRect(X(hx0),Y(B.rh+.05),(1.02-hx0)*s,s)});
  if(HK.st)hz(hx0,1.02,hy0,()=>{ctx.strokeStyle=HK.st;ctx.lineWidth=s*.016;ctx.beginPath();ctx.moveTo(X(B.wx),Y(B.hood+.012));ctx.lineTo(X(1.0),Y(B.nose+.012));ctx.stroke();ctx.lineWidth=s*.005;ctx.beginPath();ctx.moveTo(X(B.wx),Y(B.hood-.004));ctx.lineTo(X(1.0),Y(B.nose-.004));ctx.stroke()})}
 // arcos (e arcos alargados do widebody)
 [B.wr,B.wf].forEach(w=>{const ar=wr*(wide?1.3:1.2)*s;ctx.fillStyle=shade(col,-.45);ctx.beginPath();ctx.arc(X(w),YW(wr),ar+s*.008,0,7);ctx.fill();ctx.fillStyle='#0b0b0d';ctx.beginPath();ctx.arc(X(w),YW(wr),ar,0,7);ctx.fill()});
 // volume: brilho no ombro, vinco lateral e parte de baixo mais escura
 {const g=ctx.createLinearGradient(X(0),0,X(1),0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.25,'rgba(255,255,255,.28)');g.addColorStop(.7,'rgba(255,255,255,.18)');g.addColorStop(1,'rgba(255,255,255,0)');
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(X(0),Y(B.belt-.004));ctx.lineTo(X(1),Y(B.belt-.004));ctx.lineTo(X(1),Y(B.belt-.016));ctx.quadraticCurveTo(X(.5),Y(B.belt-.026),X(0),Y(B.belt-.014));ctx.fill();
  const cl=B.lo?B.lo+.08:.13;ctx.fillStyle='rgba(0,0,0,.16)';ctx.beginPath();ctx.moveTo(X(-.02),Y(cl+.035));ctx.bezierCurveTo(X(.3),Y(cl+.01),X(.6),Y(cl-.012),X(1.02),Y(cl-.005));ctx.lineTo(X(1.02),Y(0));ctx.lineTo(X(-.02),Y(0));ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.22)';ctx.lineWidth=Math.max(1,s*.003);ctx.beginPath();ctx.moveTo(X(-.02),Y(cl+.038));ctx.bezierCurveTo(X(.3),Y(cl+.013),X(.6),Y(cl-.009),X(1.02),Y(cl-.002));ctx.stroke();
  const h=ctx.createRadialGradient(X(.72),Y(B.belt-.05),1,X(.72),Y(B.belt-.05),s*.25);h.addColorStop(0,'rgba(255,255,255,.18)');h.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=h;ctx.fillRect(X(0),Y(B.rh),s,s*B.rh)}
 // verniz: reflexo do céu e brilho (não aparece na fosca)
 if(fin!==3){ctx.save();ctx.globalAlpha=fin===4?.55:fin===1||fin===2?.32:.22;const g=ctx.createLinearGradient(0,Y(B.rh),0,Y(B.belt-.06));g.addColorStop(0,'#fff');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(X(.5),Y(B.rh+.02));ctx.lineTo(X(.62),Y(B.rh+.02));ctx.lineTo(X(.47),Y(.06));ctx.lineTo(X(.4),Y(.06));ctx.fill();
  ctx.beginPath();ctx.moveTo(X(.66),Y(B.rh+.02));ctx.lineTo(X(.69),Y(B.rh+.02));ctx.lineTo(X(.55),Y(.06));ctx.lineTo(X(.53),Y(.06));ctx.fill();ctx.restore();
  ctx.strokeStyle='rgba(255,255,255,'+(fin===4?.8:.45)+')';ctx.lineWidth=Math.max(1,s*.0028);ctx.beginPath();spl(ctx,bodyPts(B).slice(4,14),X,v=>Y(v)+s*.004,false);ctx.stroke()}
 if(fin!==3){const hb=ctx.createLinearGradient(0,Y(B.belt-.01),0,Y(.07));hb.addColorStop(0,'rgba(255,255,255,.17)');hb.addColorStop(.32,'rgba(255,255,255,0)');hb.addColorStop(.52,'rgba(0,0,0,.2)');hb.addColorStop(.72,'rgba(0,0,0,0)');hb.addColorStop(1,'rgba(255,200,150,.13)');ctx.fillStyle=hb;ctx.fillRect(X(-.02),Y(B.belt-.01),s*1.04,(B.belt-.06)*s)}
 if(fin===1||fin===2){const rnd=seeded(c.i+7);ctx.fillStyle=fin===2?'rgba(255,240,255,.55)':'rgba(255,255,255,.5)';for(let k=0;k<70;k++){const u=rnd(),v=.06+rnd()*(B.belt-.06);ctx.fillRect(X(u),Y(v),Math.max(1,s*.0018),Math.max(1,s*.0018))}}
 // adesivos
 const dec=vis.decal|0;
 if(B.stripe&&!dec||dec===1){ctx.fillStyle='rgba(255,255,255,.88)';ctx.fillRect(X(.02),Y(.165),s*.96,s*.016);ctx.fillRect(X(.02),Y(.14),s*.96,s*.008)}
 if(dec===2){const g=ctx.createLinearGradient(X(.05),0,X(.95),0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.3,'rgba(17,17,17,.85)');g.addColorStop(1,'rgba(17,17,17,.9)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(X(.05),Y(.12));ctx.lineTo(X(.95),Y(.15));ctx.lineTo(X(.95),Y(.12));ctx.lineTo(X(.1),Y(.1));ctx.fill()}
 if(dec===5){ctx.fillStyle='rgba(10,10,12,.85)';for(let k=0;k<3;k++){const x0=.18+k*.22;ctx.beginPath();ctx.moveTo(X(x0),Y(.1));ctx.bezierCurveTo(X(x0+.06),Y(B.belt-.02),X(x0+.14),Y(B.belt-.05),X(x0+.2),Y(.15));ctx.bezierCurveTo(X(x0+.12),Y(.18),X(x0+.08),Y(.16),X(x0),Y(.1));ctx.fill()}}
 if(dec===6){const sq=.018;for(let i=0;i<Math.ceil(1/sq);i++)for(let j=0;j<2;j++){ctx.fillStyle=(i+j)%2?'#111':'#f4f4f4';ctx.fillRect(X(i*sq),Y(.1+(j+1)*sq),s*sq+1,s*sq+1)}}
 if(dec===7){ctx.fillStyle='rgba(255,255,255,.9)';ctx.beginPath();ctx.moveTo(X(.98),Y(.12));ctx.lineTo(X(.3),Y(.12));ctx.lineTo(X(.22),Y(B.belt-.01));ctx.lineTo(X(.26),Y(B.belt-.01));ctx.lineTo(X(.33),Y(.145));ctx.lineTo(X(.98),Y(.145));ctx.fill()}
 if(dec===8){const rnd=seeded(c.i+3);for(let k=0;k<40;k++){ctx.fillStyle=['#ffd23f','#22d3ee','#f472b6','#a3e635'][k%4];ctx.beginPath();ctx.arc(X(rnd()),Y(.06+rnd()*(B.belt-.07)),s*(.003+rnd()*.012),0,7);ctx.fill()}}
 if(dec===9){ctx.fillStyle='#111317';ctx.fillRect(X(-.05),Y(B.rh+.05),s*1.1,(B.rh+.05-B.belt-.002)*s)}
 if(dec===4){for(let k=0;k<5;k++){const y0=.11+k*.022;const g=ctx.createLinearGradient(X(.95),0,X(.5),0);g.addColorStop(0,'#ffd23f');g.addColorStop(.5,'#ff7a00');g.addColorStop(1,'rgba(232,67,46,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(X(.97),Y(y0));ctx.quadraticCurveTo(X(.75),Y(y0+.03),X(.48+k*.04),Y(y0+.012));ctx.quadraticCurveTo(X(.7),Y(y0-.006),X(.97),Y(y0-.012));ctx.fill()}}
 if(dec>=10)decX(ctx,dec,B,X,Y,s,c,col,o);
 if(o.num||dec===3){const n=o.num||c.i+7;ctx.fillStyle='rgba(255,255,255,.92)';ctx.beginPath();ctx.arc(X(.47),Y(.15),s*.045,0,7);ctx.fill();ctx.fillStyle='#111';ctx.font='900 '+Math.round(s*.05)+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(n,X(.47),Y(.148));if(dec===3){ctx.fillStyle='#ffd23f';ctx.fillRect(X(.3),Y(.12),s*.09,s*.022);ctx.fillStyle='#111';ctx.fillRect(X(.58),Y(.12),s*.08,s*.022)}}
 if(B.bed){ctx.fillStyle='#17191d';ctx.beginPath();ctx.moveTo(X(.01),Y(B.tail+.03));ctx.lineTo(X(B.deck+.012),Y(B.tail+.03));ctx.lineTo(X(B.deck+.012),Y(B.tail+.002));ctx.lineTo(X(.01),Y(B.tail-.002));ctx.fill();ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=Math.max(1,s*.003);ctx.beginPath();ctx.moveTo(X(.035),Y(B.tail-.004));ctx.lineTo(X(.035),Y((B.lo||.05)+.03));ctx.stroke()}
 // entrada de ar do para-choque
 {const lo=B.lo||.05;ctx.fillStyle='#141619';ctx.beginPath();ctx.moveTo(X(.9),Y(lo+.012));ctx.quadraticCurveTo(X(.95),Y(lo+.03),X(1.01),Y(lo+.03));ctx.lineTo(X(1.01),Y(lo+.012));ctx.closePath();ctx.fill()}
 if(o.police){ctx.fillStyle='#f4f4f4';ctx.fillRect(X(B.ra-.04),Y(B.belt-.008),(B.wx-B.ra+.02)*s,(B.belt-.008-.07)*s)}
 // saia lateral original
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(X(0),Y(.07),s,s*.03);
 ctx.restore();
 // widebody: alargadores
 if(wide){ctx.fillStyle=shade(col,-.12);[B.wr,B.wf].forEach(w=>{ctx.beginPath();ctx.arc(X(w),YW(wr),wr*1.42*s,Math.PI*1.02,Math.PI*1.98);ctx.arc(X(w),YW(wr),wr*1.28*s,Math.PI*1.98,Math.PI*1.02,true);ctx.fill();ctx.fillStyle='#ddd';for(let k=0;k<5;k++){const a=Math.PI*(1.1+k*.2);ctx.beginPath();ctx.arc(X(w)+Math.cos(a)*wr*1.36*s,YW(wr)+Math.sin(a)*wr*1.36*s,s*.0035,0,7);ctx.fill()}ctx.fillStyle=shade(col,-.12)})}
 // vidros
 const belt=B.belt;ctx.beginPath();spl(ctx,glassPts(B),X,Y,true);ctx.closePath();
 const tint=vis.tint|0,TN=TINTX[tint]||TINTX[0];const gg=ctx.createLinearGradient(0,Y(B.rh),0,Y(belt));gg.addColorStop(0,TN.a);gg.addColorStop(1,TN.b);ctx.fillStyle=gg;ctx.fill();
 ctx.strokeStyle='rgba(0,0,0,.6)';ctx.lineWidth=Math.max(1,s*.005);ctx.stroke();
 ctx.save();ctx.clip();ctx.fillStyle='rgba(190,220,255,'+TN.r+')';ctx.beginPath();ctx.moveTo(X(B.ra+.05),Y(B.rh));ctx.lineTo(X(B.ra+.1),Y(B.rh));ctx.lineTo(X(B.ra-.02),Y(belt));ctx.lineTo(X(B.ra-.07),Y(belt));ctx.fill();
 // coluna do meio
 {const mid=(B.ra+B.rb)/2+.02;ctx.fillStyle=shade(col,-.45);ctx.fillRect(X(mid),Y(B.rh),s*.016,(B.rh-belt+.01)*s)}
 // banco e piloto (silhueta)
 if(TN.ps){ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.arc(X((B.ra+B.rb)/2+.04),Y(B.rh-.07),s*.022,0,7);ctx.fill();ctx.fillRect(X((B.ra+B.rb)/2+.02),Y(B.rh-.07),s*.05,s*.07)}
 // adesivo do nitro
 
 ctx.restore();
 // colunas, portas, maçaneta, tampa de combustível
 const mid=(B.ra+B.rb)/2+.02;
 ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=Math.max(1,s*.004);ctx.beginPath();ctx.moveTo(X(B.wx-.045),Y(belt));ctx.lineTo(X(B.wx-.05),Y(.08));
 if(B.doors===4){ctx.moveTo(X(mid+.009),Y(belt));ctx.lineTo(X(mid+.009),Y(.08))}
 ctx.moveTo(X(B.deck+.03),Y(belt));ctx.lineTo(X(B.deck+.01),Y(.09));
 ctx.moveTo(X(.005),Y(B.tail*.55));ctx.lineTo(X(.12),Y(B.tail*.55));ctx.moveTo(X(.89),Y(B.nose*.6));ctx.lineTo(X(1),Y(B.nose*.6));ctx.stroke();
 ctx.fillStyle='rgba(0,0,0,.45)';ctx.fillRect(X(B.wx-.12),Y(belt-.03),s*.035,s*.008);if(B.doors===4)ctx.fillRect(X(mid-.1),Y(belt-.03),s*.03,s*.008);
 ctx.strokeStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.arc(X(B.deck+.08),Y(belt-.04),s*.012,0,7);ctx.stroke();
 // retrovisor
 ctx.fillStyle=shade(col,-.3);ctx.beginPath();ctx.moveTo(X(B.wx-.03),Y(belt+.004));ctx.quadraticCurveTo(X(B.wx-.07),Y(belt+.006),X(B.wx-.068),Y(belt+.026));ctx.lineTo(X(B.wx-.04),Y(belt+.026));ctx.closePath();ctx.fill();
 if(B.ant){ctx.strokeStyle='#222';ctx.lineWidth=Math.max(1,s*.003);ctx.beginPath();ctx.moveTo(X(B.ra+.03),Y(B.rh-.004));ctx.lineTo(X(B.ra-.01),Y(B.rh+.03));ctx.stroke()}
 // grade, faróis, faróis de neblina
 if(B.popup){ctx.fillStyle=shade(col,-.2);ctx.fillRect(X(.86),Y(B.hood+.03),s*.06,s*.012)}
 {const ny=B.nose;const g=ctx.createLinearGradient(X(.93),0,X(1),0);g.addColorStop(0,'#666');g.addColorStop(.35,lc);g.addColorStop(1,'#fff');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(X(.915),Y(ny+.012));ctx.quadraticCurveTo(X(.97),Y(ny+.004),X(.993),Y(ny-.014));ctx.lineTo(X(.99),Y(ny-.03));ctx.quadraticCurveTo(X(.95),Y(ny-.02),X(.925),Y(ny+.002));ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(0,0,0,.5)';ctx.lineWidth=Math.max(1,s*.002);ctx.stroke()}
 {const ls=(LIGHTX[vis.light|0]||LIGHTX[0]).s,ny=B.nose;ctx.save();ctx.strokeStyle=lc;ctx.fillStyle=lc;ctx.lineWidth=Math.max(1,s*.004);
  if(ls===1){ctx.beginPath();ctx.moveTo(X(.94),Y(ny-.008));ctx.lineTo(X(.99),Y(ny-.016));ctx.stroke()}
  else if(ls===2){ctx.beginPath();ctx.arc(X(.958),Y(ny-.009),s*.011,0,7);ctx.stroke();ctx.beginPath();ctx.arc(X(.958),Y(ny-.009),s*.004,0,7);ctx.fill()}
  else if(ls===3){ctx.lineWidth=Math.max(1.5,s*.0035);ctx.beginPath();ctx.moveTo(X(.925),Y(ny-.002));ctx.lineTo(X(.99),Y(ny-.022));ctx.stroke()}
  else if(ls===4){ctx.beginPath();ctx.arc(X(.945),Y(ny-.006),s*.005,0,7);ctx.arc(X(.972),Y(ny-.015),s*.005,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(X(.93),Y(ny-.001));ctx.lineTo(X(.99),Y(ny-.02));ctx.stroke()}
  else if(ls===5){const on=(Math.floor((o.t||0)*3)%2)||!o.t;const gl=ctx.createRadialGradient(X(.96),Y(ny-.01),1,X(.96),Y(ny-.01),s*.07);gl.addColorStop(0,on?lc:'rgba(0,0,0,0)');gl.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=gl;ctx.fillRect(X(.88),Y(ny+.06),s*.16,s*.14);ctx.fillStyle=lc;ctx.beginPath();ctx.arc(X(.96),Y(ny-.01),s*.006,0,7);ctx.fill()}
  else if(ls===6){for(let k=0;k<5;k++){ctx.fillRect(X(.935+k*.012),Y(ny-.004-k*.0045),s*.007,s*.007)}}
  ctx.restore()}
 ctx.fillStyle='rgba(255,170,0,.85)';ctx.fillRect(X(.955),Y(.09),s*.014,s*.008);
 // intercooler aparecendo no para-choque (turbo)
 const tb=lvl(up,'trb');if(tb>=2||(c.turbo&&tb>=1)){ctx.fillStyle='#9aa3ad';ctx.fillRect(X(.955),Y(.12),s*.045,s*(.022+tb*.004));ctx.strokeStyle='#5b636d';ctx.lineWidth=1;for(let k=0;k<6;k++){ctx.beginPath();ctx.moveTo(X(.957+k*.007),Y(.12));ctx.lineTo(X(.957+k*.007),Y(.098-tb*.004));ctx.stroke()}}
 
 // lanterna
 {const ty=B.tail;ctx.fillStyle=o.brake?'#ff2a2a':'#b3121f';ctx.beginPath();ctx.moveTo(X(-.004),Y(ty-.012));ctx.quadraticCurveTo(X(.03),Y(ty-.006),X(.075),Y(ty-.012));ctx.lineTo(X(.07),Y(ty-.03));ctx.quadraticCurveTo(X(.03),Y(ty-.036),X(-.002),Y(ty-.04));ctx.closePath();ctx.fill();ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(X(.005),Y(ty-.018),s*.05,s*.004);if(o.brake||o.night){ctx.fillStyle='rgba(255,40,40,.25)';ctx.beginPath();ctx.arc(X(0),Y(ty-.025),s*.05,0,7);ctx.fill()}}
 // capô: entrada de ar (original ou do motor preparado) e saídas de calor
 const hood=vis.hood|0;
 if(B.scoop||hood===1||lvl(up,'eng')>=3){ctx.fillStyle=lvl(up,'wgt')>=3?'#111':shade(col,-.4);ctx.beginPath();ctx.moveTo(X(B.wx+.05),Y(B.hood+.012));ctx.lineTo(X(B.wx+.09),Y(B.hood+.035+(lvl(up,'eng')>=4?.008:0)));ctx.lineTo(X(B.wx+.16),Y(B.hood+.03));ctx.lineTo(X(B.wx+.17),Y(B.hood));ctx.fill();ctx.fillStyle='#050505';ctx.fillRect(X(B.wx+.085),Y(B.hood+.03),s*.012,s*.012)}
 if(lvl(up,'eng')>=5||hood===3){ctx.fillStyle='#050505';for(let k=0;k<3;k++){const u=B.wx+.07+k*.03,hv=B.hood+(B.nose-B.hood)*(u-B.wx)/(.96-B.wx);ctx.fillRect(X(u),Y(hv+.008),s*.018,s*.006)}}
 if(HK){if(HK.sc){const f=[0,.7,1.25,1.1][HK.sc];ctx.fillStyle=HK.m==='c'||HK.m==='k'?'#0b0c0e':shade(col,-.4);ctx.beginPath();ctx.moveTo(X(B.wx+.05),Y(B.hood+.012));ctx.lineTo(X(B.wx+.085),Y(B.hood+.012+.03*f));ctx.lineTo(X(B.wx+.16),Y(B.hood+.03*f));ctx.lineTo(X(B.wx+.17),Y(B.hood));ctx.fill();ctx.fillStyle='#050505';ctx.fillRect(X(B.wx+.08),Y(B.hood+.026*f),s*.012,s*.014*f)}
  for(let k=0;k<(HK.v|0);k++){const u=B.wx+.06+k*.025,hv=B.hood+(B.nose-B.hood)*(u-B.wx)/(.96-B.wx);ctx.fillStyle='#050505';ctx.fillRect(X(u),Y(hv+.008),s*.014,s*.005)}
  if(HK.pin){ctx.fillStyle='#e5e7eb';[B.wx+.03,.93].forEach(u=>{const hv=B.hood+(B.nose-B.hood)*(u-B.wx)/(.96-B.wx);ctx.beginPath();ctx.arc(X(u),Y(hv+.006),s*.004,0,7);ctx.fill()})}
  if(HK.bul){ctx.strokeStyle='rgba(255,255,255,.3)';ctx.lineWidth=s*.004;ctx.beginPath();ctx.moveTo(X(B.wx+.02),Y(B.hood+.008));ctx.quadraticCurveTo(X(B.wx+.13),Y(B.hood+.03),X(.93),Y(B.nose+.012));ctx.stroke()}}
 if(B.intake){const g=ctx.createLinearGradient(X(.2),0,X(.36),0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.75)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(X(.19),Y(B.belt-.03));ctx.bezierCurveTo(X(.27),Y(B.belt-.028),X(.33),Y(B.belt-.04),X(.355),Y(B.belt-.075));ctx.quadraticCurveTo(X(.29),Y(B.belt-.06),X(.19),Y(B.belt-.03));ctx.fill();if(B.intake>1){ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.moveTo(X(.12),Y(.1));ctx.lineTo(X(.3),Y(.085));ctx.lineTo(X(.3),Y(.075));ctx.lineTo(X(.12),Y(.085));ctx.fill()}}
 // bodykit
 const kit=kitE;
 if(kit>=1){ctx.fillStyle=kc;ctx.beginPath();ctx.moveTo(X(.9),Y(.05));ctx.lineTo(X(1.02),Y(.045));ctx.lineTo(X(1.02),Y(.035));ctx.lineTo(X(.9),Y(.038));ctx.fill();ctx.fillRect(X(B.wr+.08),Y(.06),(B.wf-B.wr-.16)*s,s*.018)}
 if(kit>=2){ctx.fillStyle=kc;ctx.beginPath();ctx.moveTo(X(-.01),Y(.075));ctx.lineTo(X(.1),Y(.06));ctx.lineTo(X(.1),Y(.035));ctx.lineTo(X(-.02),Y(.035));ctx.fill();for(let k=0;k<3;k++)ctx.fillRect(X(-.015+k*.03),Y(.06),s*.004,s*.03);ctx.beginPath();ctx.moveTo(X(.955),Y(B.nose-.05));ctx.lineTo(X(1.025),Y(B.nose-.06));ctx.lineTo(X(1.0),Y(B.nose-.07));ctx.fill()}
 if(KX){ctx.fillStyle=kc;
  if(KX.sk)ctx.fillRect(X(B.wr+.05),Y(.085),(B.wf-B.wr-.1)*s,s*.035);
  if(KX.sp){ctx.beginPath();ctx.moveTo(X(.9),Y(.04));ctx.lineTo(X(1.06),Y(.035));ctx.lineTo(X(1.06),Y(.024));ctx.lineTo(X(.9),Y(.03));ctx.fill()}
  if(KX.df){ctx.beginPath();ctx.moveTo(X(-.03),Y(.085));ctx.lineTo(X(.14),Y(.05));ctx.lineTo(X(.14),Y(.03));ctx.lineTo(X(-.03),Y(.03));ctx.fill();ctx.fillStyle='rgba(255,255,255,.18)';for(let k=0;k<5;k++)ctx.fillRect(X(-.02+k*.025),Y(.06),s*.003,s*.03);ctx.fillStyle=kc}
  for(let k=0;k<(KX.can|0);k++){ctx.beginPath();ctx.moveTo(X(.955+k*.02),Y(B.nose-.05-k*.012));ctx.lineTo(X(1.03+k*.005),Y(B.nose-.056-k*.012));ctx.lineTo(X(.99+k*.02),Y(B.nose-.068-k*.012));ctx.fill()}
  if(KX.vent){ctx.fillStyle='rgba(0,0,0,.7)';for(let k=0;k<3;k++)ctx.fillRect(X(B.wf-.13+k*.014),Y(B.hood-.025),s*.006,s*.03)}
  if(KX.st){ctx.fillStyle=KX.st;ctx.fillRect(X(B.wr+.05),Y(.078),(B.wf-B.wr-.1)*s,s*.006)}}
 // aerofólio
 if(wing===1){ctx.fillStyle=shade(col,-.3);ctx.beginPath();ctx.moveTo(X(B.deck-.03),Y(B.tail+.012));ctx.lineTo(X(-.02),Y(B.tail+.03));ctx.lineTo(X(-.025),Y(B.tail+.012));ctx.fill()}
 else if(wing>=2&&wing<5){const hgt=[0,0,.05,.075,.1][wing],wl=[0,0,.15,.19,.22][wing];const pc=wing>=3?'#16181c':shade(col,-.3);
  ctx.fillStyle='#16181c';if(wing===3){ctx.lineWidth=s*.007;ctx.strokeStyle='#16181c';ctx.beginPath();ctx.moveTo(X(.05),Y(B.tail+.005));ctx.quadraticCurveTo(X(.02),Y(B.tail+hgt*.6),X(.035),Y(B.tail+hgt+.01));ctx.moveTo(X(.12),Y(B.tail+.005));ctx.quadraticCurveTo(X(.09),Y(B.tail+hgt*.6),X(.105),Y(B.tail+hgt+.01));ctx.stroke()}
  else{ctx.fillRect(X(.03),Y(B.tail+hgt+.005),s*.008,s*hgt);ctx.fillRect(X(.1),Y(B.tail+hgt+.005),s*.008,s*hgt)}
  ctx.fillStyle=pc;ctx.beginPath();ctx.moveTo(X(-.03),Y(B.tail+hgt));ctx.lineTo(X(-.03+wl),Y(B.tail+hgt+.012));ctx.lineTo(X(-.03+wl),Y(B.tail+hgt+.024));ctx.lineTo(X(-.03),Y(B.tail+hgt+.028));ctx.fill();
  if(wing===4){ctx.fillStyle='#16181c';ctx.fillRect(X(-.035),Y(B.tail+hgt+.045),s*.06,s*.06)}}
 else if(wing>=5){const W=WNGX[wing-5]||WNGX[0],y0=B.tail+W.h,tl=W.tl||.012,th=W.th||.014,pc=W.c==='b'?shade(col,-.3):WC[W.c];
  if(W.st==='p'){ctx.fillStyle='#16181c';[.03,.1].forEach(u=>ctx.fillRect(X(u),Y(y0+.005),s*.008,s*W.h))}
  else if(W.st==='s'){ctx.lineWidth=s*.007;ctx.strokeStyle='#16181c';ctx.beginPath();[.05,.12].forEach(u=>{ctx.moveTo(X(u),Y(B.tail+.005));ctx.quadraticCurveTo(X(u-.03),Y(B.tail+W.h*.6),X(u-.015),Y(y0+.01))});ctx.stroke()}
  else if(W.st==='m'){ctx.fillStyle='#16181c';ctx.fillRect(X(.07),Y(y0+.005),s*.014,s*W.h)}
  const pl=(yy,len)=>{ctx.fillStyle=pc;ctx.beginPath();ctx.moveTo(X(-.03),Y(yy));ctx.lineTo(X(-.03+len),Y(yy+tl));ctx.lineTo(X(-.03+len),Y(yy+tl+th));ctx.lineTo(X(-.03),Y(yy+th+.004));ctx.fill()};
  pl(y0,W.l);if(W.d){ctx.fillStyle='#16181c';ctx.fillRect(X(.02),Y(y0+.04),s*.005,s*.04);pl(y0+.036,W.l*.8)}
  if(W.ep){ctx.fillStyle=pc;ctx.fillRect(X(-.034),Y(y0+W.ep+.01),s*.006,s*(W.ep+.02))}}
 // escapamento (muda com o nível)
 const ex=lvl(up,'exh'),tipC=ex>=5?null:ex>=3?'#d9dde3':'#8a8f98';const tips=[1,1,2,2,4,2][ex],tr=[.008,.011,.011,.014,.011,.016][ex];
 for(let k=0;k<tips;k++){const ty=.07+(tips===4?(k>>1)*.024:0),tx=-.022+(k%2)*(tips>1?.035:0)+(tips===4?0:0);let fill=tipC;if(!fill){const g=ctx.createLinearGradient(X(tx),0,X(tx+.03),0);g.addColorStop(0,'#5b7bd5');g.addColorStop(.5,'#c084fc');g.addColorStop(1,'#f59e0b');fill=g}
  ctx.fillStyle=fill;ctx.fillRect(X(tx),Y(ty+tr),s*.032,s*tr*2);ctx.fillStyle='#111';ctx.beginPath();ctx.ellipse(X(tx),Y(ty),s*.004,s*tr*.8,0,0,7);ctx.fill()}
 // giroflex da polícia
 if(o.police){const m=(B.ra+B.rb)/2,on=Math.floor((o.t||0)*6)%2;ctx.fillStyle='#16181c';ctx.fillRect(X(m-.07),Y(B.rh+.012),s*.14,s*.014);ctx.fillStyle=on?'#ff2a2a':'#5b1010';ctx.fillRect(X(m-.065),Y(B.rh+.024),s*.06,s*.014);ctx.fillStyle=on?'#1e3a8a':'#3b82f6';ctx.fillRect(X(m+.005),Y(B.rh+.024),s*.06,s*.014);
  const g=ctx.createRadialGradient(X(on?m-.035:m+.035),Y(B.rh+.02),1,X(on?m-.035:m+.035),Y(B.rh+.02),s*.35);g.addColorStop(0,on?'rgba(255,40,40,.35)':'rgba(60,130,255,.35)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(X(-.3),Y(B.rh+.4),s*1.6,s*.6)}
 // rodas
 [B.wr,B.wf].forEach((w,i)=>wheel(ctx,X(w),YW(wr),wr*s*(wide?1.04:1),W,up,c,vis,i));}
function finPat(ctx,FX,B,X,Y,s,c){const p=FX.p,x0=X(-.03),y0=Y(B.rh+.05),w=s*1.06,h=(B.rh+.05)*s;ctx.save();
 if(p==='brush'){const r=seeded(c.i+11);ctx.lineWidth=1;for(let k=0;k<140;k++){const yy=y0+r()*h,xx=x0+r()*w;ctx.strokeStyle=k%2?'rgba(255,255,255,.14)':'rgba(0,0,0,.1)';ctx.beginPath();ctx.moveTo(xx,yy);ctx.lineTo(xx+s*(.06+r()*.2),yy);ctx.stroke()}}
 else if(p==='carbon'){ctx.fillStyle='rgba(12,13,16,.5)';ctx.fillRect(x0,y0,w,h);ctx.strokeStyle='rgba(255,255,255,.1)';ctx.lineWidth=1;const st=Math.max(3,s*.008);for(let k=-60;k<200;k++){const xx=x0+k*st;ctx.beginPath();ctx.moveTo(xx,y0);ctx.lineTo(xx+h,y0+h);ctx.stroke();ctx.beginPath();ctx.moveTo(xx+h,y0);ctx.lineTo(xx,y0+h);ctx.stroke()}}
 else if(p==='camo'){const r=seeded(c.i+5);for(let k=0;k<34;k++){ctx.fillStyle=FX.cc[k%FX.cc.length];ctx.globalAlpha=.8;ctx.beginPath();ctx.ellipse(x0+r()*w,y0+r()*h,s*(.03+r()*.07),s*(.015+r()*.03),r()*3,0,7);ctx.fill()}}
 else if(p==='fade'){const g=ctx.createLinearGradient(x0,0,x0+w,0);g.addColorStop(0,FX.g[0]);g.addColorStop(1,FX.g[1]);ctx.globalAlpha=.72;ctx.fillStyle=g;ctx.fillRect(x0,y0,w,h)}
 else if(p==='flake'){const r=seeded(c.i+9);for(let k=0;k<160;k++){ctx.fillStyle='hsla('+Math.round(r()*360)+',90%,70%,.7)';ctx.fillRect(x0+r()*w,y0+r()*h,Math.max(1,s*.0025),Math.max(1,s*.0025))}}
 else if(p==='magma'){const g=ctx.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,'rgba(255,61,0,0)');g.addColorStop(.55,'rgba(255,61,0,0)');g.addColorStop(1,'rgba(255,170,0,.85)');ctx.fillStyle=g;ctx.fillRect(x0,y0,w,h);const r=seeded(c.i+2);for(let k=0;k<40;k++){ctx.fillStyle='rgba(255,200,60,.8)';ctx.fillRect(x0+r()*w,y0+h*(.55+r()*.45),Math.max(1,s*.003),Math.max(1,s*.003))}}
 ctx.restore()}
function decX(ctx,dec,B,X,Y,s,c,col,o){const bt=B.belt,r=seeded(c.i+dec*7);ctx.save();
 const top=()=>{ctx.beginPath();spl(ctx,bodyPts(B).slice(4,14),X,v=>Y(v)+s*.002,false)};
 if(dec===10||dec===11){ctx.strokeStyle=dec===10?'#f4f4f4':'#e0231b';ctx.lineWidth=s*.022;top();ctx.stroke()}
 else if(dec>=12&&dec<=14){ctx.fillStyle=['#e0231b','#ffd23f','#2563eb'][dec-12];ctx.fillRect(X(.02),Y(.135),s*.96,s*.016);ctx.fillRect(X(.02),Y(.105),s*.96,s*.006)}
 else if(dec===15){ctx.fillStyle='rgba(255,255,255,.88)';ctx.beginPath();ctx.moveTo(X(.97),Y(.115));ctx.bezierCurveTo(X(.7),Y(.1),X(.45),Y(.12),X(.18),Y(bt-.01));ctx.bezierCurveTo(X(.45),Y(.15),X(.7),Y(.14),X(.97),Y(.135));ctx.fill()}
 else if(dec===16){const pts=[[.58,bt-.01],[.45,.15],[.52,.15],[.4,.09],[.6,.16],[.52,.16]];ctx.fillStyle='#ffd23f';ctx.strokeStyle='rgba(0,0,0,.5)';ctx.lineWidth=Math.max(1,s*.003);ctx.beginPath();pts.forEach((q,i)=>i?ctx.lineTo(X(q[0]),Y(q[1])):ctx.moveTo(X(q[0]),Y(q[1])));ctx.closePath();ctx.fill();ctx.stroke()}
 else if(dec===17){ctx.fillStyle='rgba(255,255,255,.92)';for(let k=0;k<12;k++){const cx=X(.08+r()*.84),cy=Y(.075+r()*(bt-.1)),R=s*(.01+r()*.012);ctx.beginPath();for(let i=0;i<10;i++){const a=-1.5708+i*.6283,q=i%2?R*.45:R;ctx.lineTo(cx+Math.cos(a)*q,cy+Math.sin(a)*q)}ctx.closePath();ctx.fill()}}
 else if(dec===18){['#22d3ee','#3b82f6','#a855f7'].forEach((cc,j)=>{ctx.strokeStyle=cc;ctx.lineWidth=s*.008;ctx.beginPath();for(let u=.04;u<=.96;u+=.02){const yy=Y(.09+j*.03+Math.sin(u*18+j)*.01);u===.04?ctx.moveTo(X(u),yy):ctx.lineTo(X(u),yy)}ctx.stroke()})}
 else if(dec===19){const R=s*.02;ctx.lineWidth=Math.max(1,s*.002);for(let i=0;i<30;i++)for(let j=0;j<4;j++){const u=.03+i*.03,v=.07+j*.035+(i%2?.017:0),al=1-u*.95;if(v>bt-.01)continue;ctx.strokeStyle='rgba(255,255,255,'+(al*.8)+')';ctx.beginPath();for(let k=0;k<6;k++){const a=k*1.0472;ctx.lineTo(X(u)+Math.cos(a)*R*.7,Y(v)+Math.sin(a)*R*.7)}ctx.closePath();ctx.stroke()}}
 else if(dec===20){ctx.fillStyle='#d4af37';ctx.fillRect(X(.02),Y(.15),s*.96,s*.004);ctx.fillRect(X(.02),Y(.135),s*.96,s*.004)}
 else if(dec===21){ctx.fillStyle='#111317';ctx.fillRect(X(-.02),Y(Math.min(.15,bt-.06)),s*1.04,s);ctx.fillStyle='#d9d9d9';ctx.fillRect(X(-.02),Y(Math.min(.15,bt-.06)),s*1.04,s*.004)}
 else if(dec===22){ctx.fillStyle='#111317';ctx.beginPath();ctx.moveTo(X(B.wx-.01),Y(B.hood+.04));ctx.lineTo(X(1.02),Y(B.nose+.04));ctx.lineTo(X(1.02),Y(B.nose-.012));ctx.lineTo(X(B.wx-.01),Y(B.hood-.02));ctx.fill();ctx.beginPath();ctx.moveTo(X(-.02),Y(B.tail+.04));ctx.lineTo(X(B.deck+.01),Y(B.tail+.04));ctx.lineTo(X(B.deck+.01),Y(B.tail-.02));ctx.lineTo(X(-.02),Y(B.tail-.02));ctx.fill()}
 else if(dec===23){ctx.fillStyle='#111';for(let u=.03;u<1;u+=.032)for(let v=.07;v<bt;v+=.03){const q=s*.009*(1-u);if(q>.4){ctx.beginPath();ctx.arc(X(u),Y(v),q,0,7);ctx.fill()}}}
 else if(dec===24){ctx.fillStyle='rgba(17,17,17,.85)';for(let k=0;k<9;k++){const u=.02+k*.055;ctx.beginPath();ctx.moveTo(X(u),Y(.07));ctx.lineTo(X(u+.025),Y(.07));ctx.lineTo(X(u+.055),Y(bt));ctx.lineTo(X(u+.03),Y(bt));ctx.fill()}}
 else if(dec===25){ctx.fillStyle='#2563eb';const q=.03;for(let i=0;i<16;i++)for(let j=0;j<6;j++){const u=.02+i*q,v=.065+j*q;if(v>bt)continue;if(r()<1-i/16*1.1){ctx.globalAlpha=.4+r()*.6;ctx.fillRect(X(u),Y(v+q),s*q,s*q)}}}
 else if(dec===26){const cl=['#e0231b','#ffd23f','#2563eb','#111'];for(let k=0;k<16;k++){const cx=.06+r()*.88,cy=.07+r()*(bt-.1),q=.025+r()*.03;ctx.fillStyle=cl[k%4];ctx.globalAlpha=.85;ctx.beginPath();ctx.moveTo(X(cx),Y(cy+q));ctx.lineTo(X(cx+q),Y(cy-q*.6));ctx.lineTo(X(cx-q),Y(cy-q*.6));ctx.fill()}}
 else if(dec===27){for(let k=0;k<8;k++){const v=.075+k*(bt-.09)/8,g=ctx.createLinearGradient(X(.95),0,X(.05),0);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(X(.05+r()*.3),Y(v),s*(.4+r()*.5),Math.max(1,s*(.003+r()*.004)))}}
 else if(dec===28){const n=o.num||c.i+7;ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.arc(X(.47),Y(.15),s*.048,0,7);ctx.fill();ctx.fillStyle='#111';ctx.font='900 '+Math.round(s*.052)+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(n,X(.47),Y(.148));ctx.fillRect(X(.3),Y(.12),s*.09,s*.012);ctx.fillRect(X(.58),Y(.12),s*.08,s*.012)}
 else if(dec===29){ctx.fillStyle='#e0231b';for(let k=0;k<3;k++){const u=.3+k*.06;ctx.beginPath();ctx.moveTo(X(u),Y(bt-.01));ctx.lineTo(X(u+.025),Y(bt-.01));ctx.lineTo(X(u+.12),Y(.085));ctx.lineTo(X(u+.1),Y(.085));ctx.fill()}}
 ctx.restore()}
function rimX(ctx,cx,cy,r,rr,a,R,col){const P=(t,k)=>[cx+Math.cos(t)*rr*k,cy+Math.sin(t)*rr*k],n=R.n2||5,TP=6.2832;ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineCap='round';
 const ln=(t,k0,k1,w)=>{ctx.lineWidth=r*w;ctx.beginPath();ctx.moveTo(...P(t,k0));ctx.lineTo(...P(t,k1));ctx.stroke()};
 if(R.t==='s'){for(let i=0;i<n;i++){const t=a+i*TP/n;if(R.d){ln(t-.1,.25,.93,R.w);ln(t+.1,.25,.93,R.w)}else ln(t,.25,.93,R.w)}}
 else if(R.t==='c'){ctx.lineWidth=r*.07;for(let i=0;i<n;i++){const t=a+i*TP/n;ctx.beginPath();ctx.moveTo(...P(t,.22));ctx.quadraticCurveTo(...P(t+.55,.6),...P(t+.2,.94));ctx.stroke();if(R.d){ctx.beginPath();ctx.moveTo(...P(t,.22));ctx.quadraticCurveTo(...P(t+.7,.55),...P(t+.38,.94));ctx.stroke()}}}
 else if(R.t==='b'){for(let i=0;i<n;i++){const t=a+i*TP/n;ctx.beginPath();ctx.moveTo(...P(t,.2));ctx.lineTo(...P(t+.08,.95));ctx.lineTo(...P(t+.3,.95));ctx.lineTo(...P(t+.14,.2));ctx.closePath();ctx.fill()}}
 else if(R.t==='m'){for(let i=0;i<n;i++){const t=a+i*TP/n;ln(t,.2,.94,.035);ctx.lineWidth=r*.025;ctx.beginPath();ctx.moveTo(...P(t,.3));ctx.lineTo(...P(t+.38,.93));ctx.moveTo(...P(t,.3));ctx.lineTo(...P(t-.38,.93));ctx.stroke()}[.45,.7].forEach(k=>{ctx.lineWidth=r*.03;ctx.beginPath();ctx.arc(cx,cy,rr*k,0,7);ctx.stroke()})}
 else if(R.t==='d'){ctx.globalAlpha=.92;ctx.beginPath();ctx.arc(cx,cy,rr*.93,0,7);ctx.fill();ctx.globalAlpha=1;ctx.fillStyle='rgba(0,0,0,.55)';for(let i=0;i<n;i++){const t=a+i*TP/Math.max(n,1);ctx.beginPath();ctx.arc(...P(t,.62),r*(n>8?.04:.07),0,7);ctx.fill()}ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=r*.02;ctx.beginPath();ctx.arc(cx,cy,rr*.8,0,7);ctx.stroke();ctx.beginPath();ctx.arc(cx,cy,rr*.4,0,7);ctx.stroke()}
 else if(R.t==='y'){for(let i=0;i<n;i++){const t=a+i*TP/n;ln(t,.22,.55,.08);ctx.lineWidth=r*.07;ctx.beginPath();ctx.moveTo(...P(t,.55));ctx.lineTo(...P(t-.24,.95));ctx.moveTo(...P(t,.55));ctx.lineTo(...P(t+.24,.95));ctx.stroke()}}
 else if(R.t==='h'){for(let i=0;i<n;i++)ln(a+i*TP/n,.2,.94,.06);ctx.lineWidth=r*.05;ctx.beginPath();for(let i=0;i<6;i++){const q=P(a+i*TP/6,.6);i?ctx.lineTo(...q):ctx.moveTo(...q)}ctx.closePath();ctx.stroke()}
 if(R.lip){ctx.lineWidth=r*.13;ctx.beginPath();ctx.arc(cx,cy,rr*.97,0,7);ctx.stroke()}
 if(R.lug){ctx.fillStyle='rgba(0,0,0,.55)';for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(...P(a+i*TP/5,.3),r*.035,0,7);ctx.fill()}}
 if(R.cap){ctx.fillStyle='#14161a';ctx.beginPath();ctx.arc(cx,cy,r*.17,0,7);ctx.fill();ctx.fillStyle=col;ctx.beginPath();ctx.arc(cx,cy,r*.1,0,7);ctx.fill()}}
function wheel(ctx,cx,cy,r,a,up,c,vis,front){vis=vis||{};const tir=lvl(up,'tir');ctx.fillStyle='#111';ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fill();
 ctx.strokeStyle=tir>=4?'#1a1a1c':'#2a2a2e';ctx.lineWidth=r*.12;ctx.beginPath();ctx.arc(cx,cy,r*.88,0,7);ctx.stroke();
 if(tir>=2&&tir<5){ctx.strokeStyle=tir>=4?'rgba(255,210,63,.55)':'rgba(255,255,255,.35)';ctx.lineWidth=Math.max(1,r*.035);ctx.beginPath();ctx.arc(cx,cy,r*.8,0,7);ctx.stroke()}
 const rs=vis.rim|0,rimC=RIMC[vis.rimc|0];const rr=r*(tir>=4?.6:.66)*(rs===4?1.04:1);
 ctx.fillStyle='#2c2f35';ctx.beginPath();ctx.arc(cx,cy,rr,0,7);ctx.fill();
 // disco e pinça de freio
 ctx.strokeStyle='#6b7078';ctx.lineWidth=r*.05;ctx.beginPath();ctx.arc(cx,cy,rr*.72,0,7);ctx.stroke();
 const cal=lvl(up,'eng')>=2||lvl(up,'gbx')>=3;ctx.fillStyle=cal?(lvl(up,'eng')>=4?'#ffd23f':'#e0231b'):'#4b5058';ctx.beginPath();ctx.arc(cx,cy,rr*.86,front?-2.3:-.85,front?-1.2:.25);ctx.arc(cx,cy,rr*.55,front?-1.2:.25,front?-2.3:-.85,true);ctx.fill();
 ctx.strokeStyle=rimC;ctx.lineCap='round';
 const spoke=(n,w,inner,outer,dbl)=>{ctx.lineWidth=r*w;ctx.beginPath();for(let i=0;i<n;i++){const t=a+i*Math.PI*2/n;const o2=dbl?.12:0;for(const d of dbl?[-o2,o2]:[0]){ctx.moveTo(cx+Math.cos(t)*rr*inner,cy+Math.sin(t)*rr*inner);ctx.lineTo(cx+Math.cos(t+d)*rr*outer,cy+Math.sin(t+d)*rr*outer)}}ctx.stroke()};
 if(rs===0)spoke(c&&c.b==='muscle'?6:5,.13,.25,.92);
 else if(rs===1)spoke(5,.07,.25,.93,1);
 else if(rs===2)spoke(10,.045,.3,.95);
 else if(rs===3){ctx.lineWidth=r*.08;ctx.beginPath();for(let i=0;i<5;i++){const t=a+i*Math.PI*2/5;const mx=cx+Math.cos(t)*rr*.55,my=cy+Math.sin(t)*rr*.55;ctx.moveTo(cx+Math.cos(t)*rr*.22,cy+Math.sin(t)*rr*.22);ctx.lineTo(mx,my);ctx.lineTo(cx+Math.cos(t-.3)*rr*.94,cy+Math.sin(t-.3)*rr*.94);ctx.moveTo(mx,my);ctx.lineTo(cx+Math.cos(t+.3)*rr*.94,cy+Math.sin(t+.3)*rr*.94)}ctx.stroke()}
 else if(rs===4){spoke(8,.06,.2,.7);ctx.lineWidth=r*.16;ctx.beginPath();ctx.arc(cx,cy,rr*.86,0,7);ctx.stroke()}
 else if(rs===5){spoke(6,.1,.22,.94);ctx.fillStyle='#e0231b';ctx.beginPath();ctx.arc(cx,cy,r*.15,0,7);ctx.fill()}
 else rimX(ctx,cx,cy,r,rr,a,RIMX[rs-6]||RIMX[0],rimC);
 ctx.lineWidth=r*.07;ctx.beginPath();ctx.arc(cx,cy,rr,0,7);ctx.stroke();ctx.fillStyle=rimC;ctx.beginPath();ctx.arc(cx,cy,r*.11,0,7);ctx.fill();ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.arc(cx,cy,r*.05,0,7);ctx.fill()}
const thumb=(c,col,w,h,up,vis)=>{const cv=document.createElement('canvas'),d=Math.min(2,window.devicePixelRatio||1);cv.width=w*d;cv.height=h*d;cv.style.width=w+'px';cv.style.height=h+'px';const x=cv.getContext('2d');x.scale(d,d);const B=bodyOf(c),s=Math.min(w*.86,(h*.82-4)/(B.rh+.03));drawCar(x,c,col,(w-s)/2,h*.88,s,{up,vis});return cv};

/* ================= ESTADO ================= */
let api=null,S=null,C=null,root=null,bound=false,scr='home',raf=0,gv=null,rv=null;
const mute=()=>!!(C&&C.mute);
const car=()=>CBY[C.cur]||CARS[0];
const ups=id=>C.up[id]||(C.up[id]={});
const paint=c=>C.paint[c.id]||c.c;
const pay=n=>{if(S.coins<n){api.toast('Faltam '+mny(n-S.coins)+'');return false}S.coins-=n;api.coins();api.save();return true};
const gain=n=>{S.coins+=n;api.coins();api.save()};
/* venda de carro: 60% do preço + 50% do que foi gasto em peças. Não vende o único carro nem o que está apostado. */
function sellVal(id){const c=CBY[id];if(!c)return 0;const up=ups(id);let pt=0;PARTS.forEach(p=>{for(let l=1;l<=lvl(up,p.k);l++)pt+=partCost(c,p.k,l)});return Math.round((c.p*.6+pt*.5)/5)*5}
function canSell(id){if(!C.own.includes(id))return 'Esse carro não é seu';if(C.own.length<=1)return 'Não dá para vender o único carro da garagem';if(C.pend&&C.pend.bet===id)return 'Esse carro está apostado';if(R&&R.bet===id)return 'Esse carro está apostado';return ''}
function sellCar(id){const why=canSell(id);if(why){api.toast(why);return 0}const v=sellVal(id),n=CBY[id].n;C.own=C.own.filter(x=>x!==id);delete C.up[id];delete C.vis[id];delete C.paint[id];if(C.cur===id)C.cur=C.own[0];gain(v);api.toast('Vendeu o '+n+' por '+mny(v)+'');return v}

/* ================= TELAS ================= */
const CSS=`
.crsec{font-weight:900;font-size:17px;margin:16px 0 8px;display:flex;align-items:baseline;gap:8px}.crsec small{font-size:12px;color:var(--mute);font-weight:700}
.crcar{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -16px;padding:2px 16px 8px;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain}.crcar::-webkit-scrollbar{display:none}
.crmc{flex:0 0 82%;scroll-snap-align:center;border-radius:20px;overflow:hidden;background:#111622;border:1px solid var(--line);text-align:left;color:#fff;padding:0;display:block;position:relative;transition:transform .25s,opacity .25s}
.crmodes .crmc:not(.on){transform:scale(.94);opacity:.7}
.crmc canvas{display:block;width:100%}.crmt{position:absolute;left:0;right:0;bottom:0;padding:22px 14px 12px;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.78));display:grid;gap:1px}
.crmt b{font-size:19px;font-weight:900;line-height:1.15;text-shadow:0 2px 6px rgba(0,0,0,.6)}.crmt span{font-size:12.5px;font-weight:700;opacity:.85}
.crhot{box-shadow:0 0 0 2px #ffb020,0 8px 24px rgba(255,122,0,.25)}.crhot .crmt b{color:#ffd23f}
.crsm .crmc{flex-basis:44%;scroll-snap-align:start}.crsm .crmt{padding:16px 10px 8px}.crsm .crmt b{font-size:15px}.crsm .crmt span{font-size:11px}
.crdn2{display:flex;justify-content:center;gap:6px;margin:2px 0 4px}.crdn2 i{width:7px;height:7px;border-radius:9px;background:color-mix(in srgb,var(--ink) 22%,transparent);transition:width .2s}.crdn2 i.on{width:20px;background:#ff7a00}
.crspec2{align-items:center}.crspec2 span{background:rgba(255,255,255,.12)!important;color:#fff}.crmot{font-weight:800;font-size:12px;color:#ffd23f}
.crhero{margin:0 -16px 12px;overflow:hidden;border-radius:0 0 18px 18px}.crhero canvas{display:block;width:100%}
.crspec2 .crresp{background:linear-gradient(90deg,#ffd23f,#ff7a00)!important;color:#2b1600!important;font-weight:900}
.crcnt{font-weight:800;color:var(--mute);font-size:13px}
.crslw{position:relative}.crfull .crsl{flex:0 0 calc(100% - 8px);scroll-snap-align:center;border-radius:20px;border:1px solid var(--line);background:var(--card);padding:12px;display:grid;gap:8px;align-content:start}
.crsl h4{margin:0;font-size:21px;font-weight:900}.crsl p{margin:0;font-size:13.5px;color:var(--mute);font-weight:600}.crsl .crds{color:var(--ink);font-weight:800}
.crsv{border-radius:14px;background:radial-gradient(120% 100% at 50% 0%,#2f3a58,#0d111c);display:grid;place-items:center;padding:6px 0;overflow:hidden}
.crprice{font-weight:900;color:#ffd23f;background:#2a2410;border-radius:99px;padding:4px 10px;white-space:nowrap}.crtag.ok{font-size:11px;font-weight:900;background:#3f9a4a;color:#fff;border-radius:99px;padding:3px 8px}
.crst3{color:var(--ink)}.crst3 i{background:color-mix(in srgb,var(--ink) 12%,transparent)}
.crar{position:absolute;top:22%;z-index:2;width:38px;height:38px;border-radius:50%;background:rgba(0,0,0,.55);color:#fff;font-size:24px;font-weight:900;line-height:1;border:1px solid rgba(255,255,255,.25)}.crar.l{left:-6px}.crar.r{right:-6px}
.crwarn{background:#c1121f!important;color:#fff!important}
.crws{position:relative;margin:0 -16px;height:min(56vw,330px);min-height:220px;overflow:hidden;background:#14171c}.crws canvas{display:block;width:100%;height:100%}
.crwet{position:absolute;right:12px;top:10px;background:rgba(0,0,0,.55);border-radius:12px;padding:5px 10px;color:#fff;font-weight:800;font-size:12px;display:grid;text-align:right}.crwet b{font-size:18px;color:#ffd23f}
.crwsp{margin-top:10px;scroll-snap-type:x proximity;flex-wrap:nowrap!important}.crchip{flex:0 0 auto;scroll-snap-align:center;width:112px;border-radius:16px;border:1px solid var(--line);background:var(--card);padding:6px 6px 8px;display:grid;gap:3px;justify-items:center;color:var(--ink)}
.crchip canvas{width:96px;height:64px}.crchip b{font-size:12.5px;font-weight:900}.crchip .crdots i{width:11px;height:6px}.crchip.on{border-color:#5eeaff;box-shadow:0 0 0 2px #5eeaff55;background:color-mix(in srgb,#5eeaff 10%,var(--card))}
#crpin{margin-top:10px}

.cr{position:relative;padding-bottom:18px}
.crh{position:relative;margin:0 -16px;background:radial-gradient(120% 90% at 50% 0%,#2a3350,#0b0e18 70%);color:#fff;overflow:hidden}
.crh canvas{display:block;width:100%;height:210px}
.crhi{padding:4px 16px 16px;display:grid;gap:10px}
.crt{display:flex;justify-content:space-between;align-items:flex-end;gap:10px}.crt h3{margin:0;font-size:24px;font-weight:900;line-height:1.1}.crt small{display:block;opacity:.75;font-weight:700;font-size:13px}
.crst{display:grid;grid-template-columns:auto 1fr auto;gap:4px 10px;align-items:center;font-size:12.5px;font-weight:800}
.crst i{display:block;height:7px;border-radius:9px;background:rgba(255,255,255,.14);overflow:hidden}.crst i b{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#ffd23f,#ff7a00)}
.crgo{display:grid;gap:2px;width:100%;padding:14px;border-radius:18px;background:linear-gradient(135deg,#ffd23f,#ff7a00);color:#2b1600;text-align:left;box-shadow:0 6px 0 #b45309}
.crgo b{font-size:19px;font-weight:900}.crgo span{font-size:13px;font-weight:800;opacity:.85}
.crgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}
.crmode{background:linear-gradient(135deg,#1e293b,#312e81)!important;color:#fff!important;border-color:#4338ca!important}.crmode span{color:#c7d2fe!important}
.crb{border-radius:16px;padding:12px;background:var(--card);border:1px solid var(--line);text-align:left;display:grid;gap:2px;min-height:62px}.crb b{font-weight:900;font-size:15px}.crb span{font-size:12px;color:var(--mute);font-weight:700}
.creng{display:flex;gap:8px;margin-top:2px}
.creng button{flex:1;border-radius:99px;padding:10px 12px;font-weight:900;background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.25);min-height:44px;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.creng button.on{background:#ffd23f;color:#2b1600;border-color:transparent}
.crmute{position:absolute;top:10px;right:12px;z-index:2;width:40px;height:40px;border-radius:50%;background:rgba(0,0,0,.45);color:#fff;border:1px solid rgba(255,255,255,.25);display:grid;place-items:center}
.crmute svg{width:20px;height:20px}
.crhd{display:flex;align-items:center;gap:10px;margin:8px 0 12px}.crhd h3{margin:0;font-size:22px;font-weight:900;flex:1}.crhd button{border-radius:99px;border:1px solid var(--line);padding:8px 14px;font-weight:800;min-height:40px}
.crl{display:grid;gap:12px}
.crcard{border-radius:18px;border:1px solid var(--line);background:var(--card);padding:12px;display:grid;gap:8px}
.crcard .cv{border-radius:12px;background:linear-gradient(180deg,#26304a,#0d111c);display:grid;place-items:center;padding:4px 0}
.crcard h4{margin:0;font-size:18px;font-weight:900}.crcard p{margin:0;font-size:13px;color:var(--mute);font-weight:600}
.crrow{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.crrow .sp{flex:1}
.crbtn{border-radius:99px;padding:10px 16px;font-weight:900;background:var(--tom);color:#fff;min-height:42px}.crbtn.alt{background:transparent;color:var(--ink);border:1px solid var(--line)}.crbtn.crok{background:#3f9a4a}.crbtn:disabled{opacity:.45}
.crspec{display:flex;gap:6px;flex-wrap:wrap}.crspec span{font-size:12px;font-weight:800;padding:3px 9px;border-radius:99px;background:color-mix(in srgb,var(--ink) 8%,transparent)}
.crpart{display:grid;grid-template-columns:1fr auto;gap:6px 10px;align-items:center;padding:12px;border-radius:16px;border:1px solid var(--line);background:var(--card)}
.crpart h4{margin:0;font-size:16px;font-weight:900}.crpart p{margin:0;font-size:12.5px;color:var(--mute);font-weight:600;grid-column:1/-1}
.crdots{display:flex;gap:4px}.crdots i{width:16px;height:8px;border-radius:4px;background:color-mix(in srgb,var(--ink) 14%,transparent)}.crdots i.on{background:linear-gradient(90deg,#ffd23f,#ff7a00)}
.cret{padding:12px 14px;border-radius:16px;background:linear-gradient(135deg,#1b2238,#0d111c);color:#fff;display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:800}.cret b{font-size:22px;font-weight:900;color:#ffd23f}
.crpal{display:grid;grid-template-columns:repeat(6,1fr);gap:10px}.crpal button{aspect-ratio:1;border-radius:50%;border:3px solid var(--line)}.crpal button.on{border-color:var(--ink);transform:scale(1.08)}
.crst2{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}
.crstg{aspect-ratio:1;border-radius:14px;border:1px solid var(--line);background:var(--card);font-weight:900;font-size:17px;display:grid;place-items:center;position:relative}
.crstg.crok{background:#3f9a4a;color:#fff;border-color:transparent}.crstg.crnx{background:linear-gradient(135deg,#ffd23f,#ff7a00);color:#2b1600;border-color:transparent;box-shadow:0 0 0 3px color-mix(in srgb,#ff7a00 35%,transparent)}.crstg.crlk{opacity:.4}.crstg.crbs::after{content:'★';position:absolute;top:2px;right:5px;font-size:11px}
.crriv{display:flex;gap:12px;align-items:center}.crav{width:54px;height:54px;border-radius:50%;display:grid;place-items:center;font-weight:900;color:#fff;font-size:19px;flex:none}
.crrace{position:relative;margin:0 -16px;height:calc(100svh - 206px);min-height:300px;background:#05070d;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.crrace canvas{position:absolute;inset:0;width:100%;height:100%}
.crctl{position:absolute;left:0;right:0;bottom:0;padding:0 12px max(12px,env(safe-area-inset-bottom));display:flex;justify-content:space-between;align-items:flex-end;pointer-events:none}
.crctl button{pointer-events:auto;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;font-weight:900;color:#fff}
.crsh{width:104px;height:104px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#4a5568,#1a202c);border:3px solid rgba(255,255,255,.35);font-size:15px;line-height:1.1;box-shadow:0 6px 0 #000}
.crsh.crgreen{background:radial-gradient(circle at 35% 30%,#5ee87a,#138a2e);border-color:#b9ffc8}
.crsh:active,.crsh.dn{transform:translateY(4px);box-shadow:0 2px 0 #000}
.crgas{width:92px;height:132px;border-radius:22px 22px 30px 30px;background:repeating-linear-gradient(0deg,#2d3340 0 10px,#3b4252 10px 14px);border:3px solid rgba(255,255,255,.35);font-size:14px;box-shadow:0 6px 0 #000}
.crgas.dn{transform:translateY(4px) scaleY(.97);box-shadow:0 2px 0 #000;background:repeating-linear-gradient(0deg,#b45309 0 10px,#f59e0b 10px 14px)}
.crnos{position:absolute;right:26px;bottom:calc(160px + env(safe-area-inset-bottom));width:64px;height:64px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#60a5fa,#1e3a8a);border:2px solid #bfdbfe;font-size:11px;line-height:1.1}
.crdn{position:absolute;left:28px;bottom:calc(132px + env(safe-area-inset-bottom));width:72px;height:72px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#6b7280,#1f2937);border:2px solid rgba(255,255,255,.4);color:#fff;font-weight:900;font-size:12px;line-height:1.1;pointer-events:auto;box-shadow:0 5px 0 #000}.crnos:disabled{opacity:.3}.crnos.on{animation:crpulse .3s infinite alternate}
@keyframes crpulse{to{box-shadow:0 0 22px #60a5fa}}
.crx{position:absolute;top:10px;left:10px;z-index:2;border-radius:99px;padding:7px 12px;font-weight:800;background:rgba(0,0,0,.5);color:#fff;border:1px solid rgba(255,255,255,.25)}
.crres.crshame{position:fixed;z-index:60}.crres{position:absolute;inset:0;z-index:3;display:grid;place-items:center;padding:16px;background:rgba(5,7,13,.72);backdrop-filter:blur(3px)}
.crbox{width:min(400px,100%);border-radius:22px;background:#121726;color:#fff;padding:18px;display:grid;gap:12px;box-shadow:0 20px 60px rgba(0,0,0,.5);animation:crin .35s cubic-bezier(.2,1.4,.4,1)}
@keyframes crin{from{transform:scale(.85);opacity:0}}
.crbox h3{margin:0;font-size:30px;font-weight:900;text-align:center;letter-spacing:.02em}.crbox h3.w{color:#ffd23f}.crbox h3.l{color:#ff6b6b}
.crtab{display:grid;grid-template-columns:1fr auto auto;gap:6px 14px;font-size:14px;font-weight:700}.crtab b{font-weight:900;text-align:right;font-variant-numeric:tabular-nums}.crtab .h{opacity:.6;font-size:12px}
.crbox .crrow .crbtn.alt{color:#fff;border-color:rgba(255,255,255,.3)}
.crprize{text-align:center;font-weight:900;font-size:18px;color:#ffd23f}
.crpk{grid-template-columns:84px 1fr auto;cursor:pointer}.crpi{width:84px;height:56px;border-radius:10px}.crpt{display:grid;gap:3px}.crpt small{font-size:12px;color:var(--mute);font-weight:700}
.crbig{padding:0!important;overflow:hidden}.crbig canvas{display:block;border-radius:12px}
.crlv{display:flex;gap:6px;flex-wrap:wrap}.crlv button{border-radius:99px;padding:6px 12px;font-weight:800;font-size:13px;border:1px solid var(--line);min-height:34px}.crlv button.own{border-color:#3f9a4a;color:#3f9a4a}.crlv button.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.crinfo{margin:0;padding-left:18px;display:grid;gap:3px;font-size:14px;font-weight:700}
.crmot{margin-top:6px;border-radius:99px;padding:5px 12px;font-weight:800;font-size:13px;background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.25)}
.crsw{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:6px;border:1px solid rgba(128,128,128,.6);vertical-align:-1px}.crchips{display:flex;gap:8px;flex-wrap:wrap}.crchips button{display:grid;gap:1px;text-align:left;border-radius:14px;padding:8px 12px;border:2px solid var(--line);font-weight:800;font-size:13px;min-height:44px}.crchips button small{font-size:11px;color:var(--mute);font-weight:700}.crchips button.on{border-color:var(--ink);background:color-mix(in srgb,var(--ink) 6%,transparent)}
.crstick{position:sticky;top:62px;z-index:2;box-shadow:0 8px 20px rgba(0,0,0,.12);margin-bottom:12px}
#cars .crcard+.crcard{margin-top:0}
#cars.gfs .crrace{height:calc(100svh - 74px - env(safe-area-inset-top) - env(safe-area-inset-bottom));min-height:240px}
#cars.gfs .cr{padding-bottom:0}
#cars.gfs .crh{margin:0 -16px}
`;
const ICON_SND='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>';
const ICON_MUTE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';
const muteBtn=()=>`<button class="crmute" data-mute aria-label="${mute()?'Ligar som':'Desligar som'}">${mute()?ICON_MUTE:ICON_SND}</button>`;
const setMute=()=>{C.mute=!C.mute;api.save();if(Snd.master)Snd.master.gain.setTargetAtTime(C.mute?0:.9,Snd.ctx.currentTime,.03);root.querySelectorAll('[data-mute]').forEach(b=>{b.innerHTML=mute()?ICON_MUTE:ICON_SND;b.setAttribute('aria-label',mute()?'Ligar som':'Desligar som')})};

const statBars=(c,up)=>{const P=spec(c,up),e=etOf0(c,up);const rows=[['Potência',P.hp/1100,fmt(P.hp)+' cv'],['Peso',1-(P.kg-900)/1000,fmt(P.kg-75)+' kg'],['Aderência',(P.mu*P.rs)/1.25,(P.mu*P.rs*100/1.2).toFixed(0)],['Câmbio',1-(P.shift-.1)/.35,(P.shift*1000|0)+' ms'],['Nitro',P.nos/5,P.nc?P.nc+'×':'—']];
 return `<div class="crst">${rows.map(r=>`<span>${r[0]}</span><i><b style="width:${clamp(r[1],.04,1)*100}%"></b></i><span>${r[2]}</span>`).join('')}</div><div class="crst" style="grid-template-columns:1fr auto"><span>Meia milha, 804 m (pilotando perfeito)</span><span style="color:#ffd23f;font-size:15px">${sec(e)}</span></div>`};
const etMemo={};
const etOf0=(c,up)=>{const k=c.id+JSON.stringify(up||{});if(etMemo[k])return etMemo[k];const P=spec(c,up);const b=bestLaunch(P,.05);return etMemo[k]=simRun(P,{lr:P.red*b.lr,sr:.95}).et};

function render(){stopLoops();const el=$('crv');if(!el)return;Snd.room(scr==='race'?.1:.32);if(window.RachaMusic)window.RachaMusic.duck(scr==='race');
 if(scr==='home'){home(el);showShame(el)}else if(scr==='shop')shop(el);else if(scr==='mine')shop(el,1);else if(scr==='parts')partsScr(el);else if(scr==='paint')paintScr(el);else if(scr==='part')partScr(el);else if(scr==='stages')stagesScr(el);else if(scr==='race')raceScr(el);else if(scr==='pink')pinkScr(el);else if(scr==='net'&&window.RachaNet)window.RachaNet.screen(el);else if(scr==='copi')copIntro(el);else if(scr==='career'&&window.RachaCareer)window.RachaCareer.screen(el);addHero(el)}
const toTop=()=>{const g=$('cars');if(!g)return;if(g.classList.contains('gfs'))g.scrollTop=0;else{const m=g.closest('main');if(m)m.scrollTop=0}};
const go=s=>{scr=s;render();toTop()};

/* ---------- garagem ---------- */
let engOn=false,revHold=false,gT=0,starter=0;
function home(el){const c=car(),up=ups(c.id);buildStages();const nx=Math.min(NST,C.stage),st=STAGES[nx-1];
 const P0=spec(c,up);
 el.innerHTML=`<div class="crh">${muteBtn()}<canvas id="crgc"></canvas><div class="crhi">
 <div class="crt"><div><small>${esc(c.ds)}</small><h3>${esc(c.n)}</h3></div><div style="text-align:right"><small>Meia milha</small><b style="font-size:20px;color:#ffd23f">${sec(etOf0(c,up))}</b></div></div>
 <div class="crspec crspec2"><span>${fmt(P0.hp)} cv</span><span>${fmt(P0.kg-75)} kg</span><span>${C.wins} vitórias</span><span class="crresp">★ ${RESP[respLv()][0]} · ${respV()}</span><button class="crmot" id="crmot">Ver motor ›</button></div>
 <div class="creng"><button id="cron">${engOn?'Desligar':'Ligar motor'}</button><button id="crrev">Acelerar</button><button id="crblip">Reduzida</button></div></div></div>
 <div class="crsec">Correr <small>arraste para o lado</small></div><div class="crcar crmodes" id="crmd"></div><div class="crdn2" id="crmdd"></div>
 <div class="crsec">Garagem</div><div class="crcar crsm" id="crgs"></div>`;
 {const W=Math.max(260,Math.min(620,(el.clientWidth||360)*.82));fillCards($('crmd'),homeCards(),W,Math.round(W*.48));const w2=Math.max(140,Math.min(300,(el.clientWidth||360)*.44));fillCards($('crgs'),garCards(),w2,Math.round(w2*.58));carousel($('crmd'),$('crmdd'),HM.m,i=>HM.m=i)}
 $('crmot').onclick=()=>{PV={id:c.id,k:'eng',l:lvl(up,'eng'),back:'home'};go('part')};
 $('cron').onclick=async()=>{await Snd.init();if(engOn){engOn=false;if(gv){gv.set({g:0});}$('cron').textContent='Ligar motor';$('cron').classList.remove('on')}else{engStart()}};
 const rb=$('crrev');const dn=async e=>{e.preventDefault();rb.classList.add('on');revHold=true;if(!engOn)await engStart()},upF=()=>{rb.classList.remove('on');revHold=false};
 rb.addEventListener('pointerdown',dn);['pointerup','pointercancel','pointerleave'].forEach(v=>rb.addEventListener(v,upF));
 let blipT=0,ev={},wasRev=false;
 $('crblip').onclick=async()=>{if(!engOn){await engStart();return}if(starter>0)return;blipT=.2;ev.clunk=.8};
 const cv=$('crgc');let last=performance.now(),P=spec(c,up),rpm=engOn?c.idle:0,wa=0,smoke=[],pT=0;
 const loop=t=>{const dt=Math.min(.05,(t-last)/1000);last=t;
  const d=Math.min(2,window.devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;if(cv.width!==Math.round(w*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
  const x=cv.getContext('2d');x.setTransform(d,0,0,d,0,0);
  // rotação no ponto morto
  let ld=0,cut=0;
  if(engOn){if(starter>0){starter-=dt;rpm=220+Math.sin(t/60)*60;if(starter<=0){rpm=c.idle*1.6}}
   else{const tg=revHold?P.red*1.03:c.idle;if(rpm<tg){rpm=Math.min(tg,rpm+P.revUp*dt);ld=1}else{rpm=Math.max(tg,rpm-P.revDn*.9*dt)}
    if(blipT>0){blipT-=dt;rpm+=(P.red*.62-rpm)*Math.min(1,dt*18);ld=blipT>.08?.9:0}
    if(rpm>=P.red){rpm=P.red-420;pT=.055}if(pT>0){pT-=dt;cut=1;ld=0}if(!revHold&&blipT<=0&&rpm<=c.idle*1.02)ld=.12;
    if(wasRev&&!revHold&&P.tb&&rpm>P.red*.5)ev.bov=1;wasRev=revHold}}
  else rpm=Math.max(0,rpm-3000*dt);
  if(gv&&engOn){gv.set(Object.assign({rpm:Math.max(60,rpm),ld,cut,st:starter>0?1:0,g:1,exh:lvl(up,'exh'),bst:P.tb&&revHold?clamp((rpm-P.spool)/P.red,0,.3):0},ev));ev={}}
  // cena
  x.clearRect(0,0,w,h);const fl=h*.84;
  const bg=x.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#1b2236');bg.addColorStop(1,'#0b0e18');x.fillStyle=bg;x.fillRect(0,0,w,h);
  for(let i=0;i<5;i++){const lx=w*(.1+i*.2);const lg=x.createRadialGradient(lx,0,2,lx,0,h*.9);lg.addColorStop(0,'rgba(255,240,210,.25)');lg.addColorStop(1,'rgba(255,240,210,0)');x.fillStyle=lg;x.fillRect(0,0,w,h);x.fillStyle='#fff7e0';x.fillRect(lx-18,2,36,3)}
  x.fillStyle='#151a28';x.fillRect(0,fl,w,h-fl);x.strokeStyle='rgba(255,210,63,.5)';x.lineWidth=2;x.setLineDash([14,10]);x.beginPath();x.moveTo(0,fl+10);x.lineTo(w,fl+10);x.stroke();x.setLineDash([]);
  const s=Math.min(w*.8,h*2.3);const shake=engOn?(Math.sin(t/(revHold?18:35))*(starter>0?1.6:.6)+(Math.random()-.5)*.6*(rpm/P.red)):0;
  // fumaça do escape
  if(engOn&&Math.random()<(.15+ld*.5)*dt*60)smoke.push({x:(w-s)/2-s*.02,y:fl-s*.075,vx:-20-60*ld-Math.random()*20,vy:-8-Math.random()*8,r:3,a:.35});
  smoke=smoke.filter(p=>(p.a-=dt*.35)>0);smoke.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=dt*14;x.fillStyle='rgba(200,205,215,'+p.a*.5+')';x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()});
  drawCar(x,c,paint(c),(w-s)/2,fl,s,{shake,up,vis:visOf(c.id).eq,wa,brake:engOn&&!revHold,night:engOn});
  if(cut&&lvl(up,'exh')>=2){x.fillStyle='rgba(255,140,40,.9)';x.beginPath();x.moveTo((w-s)/2-s*.02,fl-s*.083);x.lineTo((w-s)/2-s*.08-Math.random()*s*.04,fl-s*.08);x.lineTo((w-s)/2-s*.02,fl-s*.07);x.fill()}
  // conta-giros mini
  if(engOn){x.fillStyle='rgba(0,0,0,.45)';x.fillRect(10,10,128,26);x.fillStyle=rpm>P.red*.9?'#ff4d4d':'#ffd23f';x.fillRect(14,26,120*clamp(rpm/P.red,0,1),6);x.fillStyle='#fff';x.font='800 12px system-ui';x.fillText(fmt(rpm)+' rpm',14,22)}
  raf=requestAnimationFrame(loop)};
 raf=requestAnimationFrame(loop);
 if(engOn){$('cron').classList.add('on');ensureGV(c)}}
const ensureGV=c=>{if(!Snd.ok)return;if(!gv){gv=Snd.voice()}if(gv){gv.set({cfg:sndCfg(c,ups(c.id)),rpm:c.idle,jump:1,g:engOn?1:0});gv.vol(.95)}};
async function engStart(){await Snd.init();if(!Snd.ok){api.toast('Som indisponível neste aparelho');return}const c=car();engOn=true;starter=.9;ensureGV(c);if(gv)gv.set({rpm:220,jump:1,g:1,st:1});const b=$('cron');if(b){b.textContent='Desligar';b.classList.add('on')}}
const stopEng=()=>{engOn=false;revHold=false;if(gv){gv.set({g:0})}};

/* ---------- concessionária ---------- */
/* mine=1: Minha garagem (só os carros do usuário); senão Concessionária (só os que ele não tem) */
let hearT=0;
async function hear(c,btn){await Snd.init();if(!Snd.ok){api.toast('Som indisponível neste aparelho');return}if(mute()){api.toast('Som desligado. Ligue no botão de som da garagem.')}
 cancelAnimationFrame(hearT);if(!gv)gv=Snd.voice();if(!gv)return;const up=ups(c.id),P=spec(c,C.own.includes(c.id)?up:{});gv.set({cfg:sndCfg(c,C.own.includes(c.id)?up:{}),rpm:220,jump:1,g:1,st:1,exh:C.own.includes(c.id)?lvl(up,'exh'):0});gv.vol(.95);
 document.querySelectorAll('[data-hear]').forEach(b=>b.textContent='Ouvir');btn.textContent='Ouvindo…';
 // roteiro: partida, marcha lenta, aceleradas, segurando no corte de giro, uma arrancada trocando marchas e duas reduzidas
 const own=C.own.includes(c.id),fast=c.shift<.25||(own&&lvl(up,'gbx')>=3);
 const plan=[[0,.8,'st'],[.8,1.8,'idle'],[1.8,2.05,'rev',.5],[2.05,2.5,'off'],[2.5,2.75,'rev',.65],[2.75,3.2,'off'],[3.2,4.6,'lim'],[4.6,5.6,'off'],[5.6,6.3,'idle'],
  [6.3,7.3,'pull',.3,.97],[7.3,7.48,'shift',.62],[7.48,8.4,'pull',.62,.97],[8.4,8.58,'shift',.68],[8.58,9.5,'pull',.68,.97],[9.5,10.3,'off'],[10.3,10.48,'blip',.62],[10.48,11.1,'off'],[11.1,11.28,'blip',.56],[11.28,12,'off'],[12,12.8,'idle']];
 const t0=performance.now();let rpm=220,last=t0,cur=-1,lt=0;const tick=t=>{const s=(t-t0)/1000,dt=Math.min(.05,(t-last)/1000);last=t;const k=plan.findIndex(p=>s>=p[0]&&s<p[1]),ph=plan[k];
  if(!ph){gv.set({g:0});btn.textContent='Ouvir';return}
  const ev={};if(k!==cur){cur=k;if(ph[2]==='shift'){ev.clunk=1;if(fast)ev.brap=3;if(P.tb)ev.bov=1}if(ph[2]==='blip')ev.clunk=.7;if(ph[2]==='off'&&P.tb&&plan[k-1]&&/rev|lim|pull/.test(plan[k-1][2]))ev.bov=1}
  const u=(s-ph[0])/(ph[1]-ph[0]);let ld=0,cut=0,st=0;
  if(ph[2]==='st'){st=1;rpm=220+Math.sin(s*40)*60}else if(ph[2]==='idle'){if(rpm<c.idle)rpm=c.idle*1.5;rpm+=(c.idle-rpm)*Math.min(1,dt*4);ld=.12}
  else if(ph[2]==='rev'){const tg=P.red*ph[3];rpm=Math.min(tg,rpm+P.revUp*dt);ld=1}
  else if(ph[2]==='lim'){ld=1;if(rpm<P.red-30)rpm=Math.min(P.red,rpm+P.revUp*dt);else{lt+=dt;if(lt>.055){lt=0;rpm=P.red-420}}if(rpm>=P.red-30){cut=1;ld=0}}
  else if(ph[2]==='pull'){rpm=P.red*lerp(ph[3],ph[4],Math.pow(u,.85));ld=1}
  else if(ph[2]==='shift'){rpm+=(P.red*ph[3]-rpm)*Math.min(1,dt*22);ld=0}
  else if(ph[2]==='blip'){rpm+=(P.red*ph[3]-rpm)*Math.min(1,dt*18);ld=u<.6?.9:0}
  else{rpm=Math.max(c.idle,rpm-P.revDn*dt)}
  gv.set(Object.assign({rpm,ld,cut,st,bst:P.tb&&/rev|pull|lim/.test(ph[2])?clamp((rpm-P.spool)/P.red,0,.35)*(ph[2]==='pull'?2.5:1):0},ev));
  hearT=requestAnimationFrame(tick)};hearT=requestAnimationFrame(tick)}

/* ---------- nomes, características e desenhos de cada peça ---------- */
const LAYN={I3:'3 cilindros em linha',I4:'4 cilindros em linha',R2:'Rotativo de 2 rotores',V8:'V8 com virabrequim cruzado',I6:'6 cilindros em linha',B4:'Boxer de 4 cilindros',B6:'Boxer de 6 cilindros',I5:'5 cilindros em linha',V10:'V10',V12:'V12',V8F:'V8 com virabrequim plano',V6:'V6',W16:'W16 (quatro bancadas de 4)'};
const PN={eng:['Original de fábrica','Remapeamento da injeção','Comando de válvulas bravo','Cabeçote preparado','Pistões e bielas forjados','Motor de competição'],
 exh:['Original com 2 abafadores','Ponteira esportiva','Abafador esportivo','Coletor dimensionado em inox','Escape inox completo 4 saídas','Titânio direto (sem abafador)'],
 trb:['Original','Turbina híbrida','Turbina maior','Intercooler grande','Turbo de rolamento','Turbo de corrida'],
 trbNA:['Aspirado (sem turbo)','Kit turbo de rua','Turbina maior','Intercooler grande','Turbo de rolamento','Turbo de corrida'],
 trbSC:['Aspirado (sem compressor)','Compressor de rua','Polia menor','Intercooler água-ar','Compressor de parafuso','Compressor de corrida'],
 gbx:['Original','Engates curtos','Embreagem de cerâmica','Relações fechadas','Câmbio de engate rápido','Câmbio sequencial'],
 tir:['Original de rua','Esportivo','Alto desempenho','Semi-slick','Drag radial','Slick de arrancada'],
 sus:['Original','Molas esportivas','Amortecedores ajustáveis','Coilover de rua','Coilover de pista','Suspensão de arrancada'],
 wgt:['Original','Sem estepe e tapetes','Bancos concha','Capô de fibra de carbono','Teto e portas de carbono','Interior de competição'],
 emb:['Original','Platô reforçado','Disco de cerâmica','Volante do motor leve','Embreagem bidisco','Embreagem de competição'],
 dif:['Aberto (original)','Autoblocante leve','Autoblocante de 1,5 via','Autoblocante de 2 vias','Blocante com rampa ajustável','Carretel de arrancada'],
 nos:['Sem nitro','Kit nitro 50 cv','Kit nitro 75 cv','2 garrafas','Injeção direta por cilindro','Nitro de competição']};
const EXC=['#8a8f98','#9aa1aa','#b4bac2','#d9dde3','#e8ecf1','ti'];
const VCOL=['#3a3f47','#1f2937','#c1121f','#1d4ed8','carbon','#d4af37'];
const partName=(c,k,l)=>k==='trb'?(c.turbo?PN.trb:c.sc?PN.trbSC:PN.trbNA)[l]:PN[k][l];
function partInfo(c,k,l){const u=Object.assign({},ups(c.id));u[k]=l;const P=spec(c,u);const L=[];
 if(k==='eng'){L.push(LAYN[c.lay]+' '+c.li+(c.lay==='R2'?' (equivalente)':'')+' · '+(c.turbo||lvl(u,'trb')?(c.sc&&!c.turbo?'compressor':'turbo'):'aspirado'));L.push(fmt(P.hp)+' cv · '+(P.T/9.81).toFixed(1).replace('.',',')+' kgfm de torque');L.push('Corte de giro: '+fmt(c.red)+' rpm');if(l)L.push(['','Mais avanço e mistura certa','Válvulas abrem mais e por mais tempo','Dutos polidos e maiores','Aguenta muito mais pressão','Tudo forjado e balanceado'][l])}
 else if(k==='exh'){L.push(['Aço comum','Aço com ponteira de 3,5"','Inox com abafador esportivo','Coletor inox 4-1','Sistema inox completo','Titânio, sem abafador'][l]);L.push('Saídas: '+[1,1,2,2,4,2][l]+' · ronco '+['original','encorpado','esportivo','alto','muito alto','direto, com estalos'][l]);L.push('+'+(l*2)+'% de potência')}
 else if(k==='trb'){if(!c.turbo&&!l)L.push('Motor aspirado. O nível 1 instala o kit.');else if(c.sc&&!c.turbo){L.push('Compressor mecânico, puxado por correia');L.push('Pressão: '+(.3+l*.12).toFixed(2).replace('.',',')+' bar · chiado agudo')}else{L.push('Turbina de '+(c.turbo?44+c.i*2+l*4:38+l*5)+' mm');L.push('Pressão: '+((c.turbo?.8:.5)+l*.15).toFixed(2).replace('.',',')+' bar · assobio e "pssh"')}L.push('+'+(l*(c.turbo?5:6))+'% de potência')}
 else if(k==='gbx'){L.push((l>=5?'Sequencial de '+c.g.length+' marchas':c.gb));L.push('Troca em '+Math.round(P.shift*1000)+' ms'+(l>=3||c.shift<.25?' · corta a ignição na troca (estalo "brap")':''));L.push('Relações: '+c.g.map(x=>x.toFixed(2).replace('.',',')).join(' · '))}
 else if(k==='tir'){const t=c.tire[0].split('/'),wd=+t[0]+l*10;L.push(wd+'/'+t[1]+' · composto '+['de rua','esportivo','macio','semi-slick','drag radial','slick'][l]);L.push('Aderência: '+(P.mu).toFixed(2).replace('.',','))}
 else if(k==='sus'){L.push('Rebaixamento de '+l*10+' mm');L.push('Tração na largada +'+l*4+'%')}
 else if(k==='wgt'){L.push('Peso: '+fmt(P.kg-75)+' kg ('+(l?'-'+fmt(c.kg-(P.kg-75))+' kg':'original')+')')}
 else if(k==='emb'){L.push(['Disco orgânico','Platô com mais pressão','Disco de cerâmica de 6 pastilhas','Volante de aço leve','Dois discos de cerâmica','Embreagem de corrida em alumínio'][l]);L.push('Força na largada +'+l*3+'% · giro sobe '+l*6+'% mais rápido')}
 else if(k==='dif'){L.push(l?'Trava '+(20+l*15)+'% quando patina':'Diferencial aberto: a roda com menos peso patina');L.push('Aderência +'+l*3+'%')}
 else if(k==='nos'){if(!l)L.push('Sem nitro instalado');else{L.push(P.nc+' carga(s) de '+P.nd.toFixed(1).replace('.',',')+' s');L.push('+'+Math.round(P.nb*100)+'% de força enquanto dura')}}
 return L}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
const tiG=(x,x0,x1)=>{const g=x.createLinearGradient(x0,0,x1,0);g.addColorStop(0,'#9aa3ad');g.addColorStop(.35,'#6d7fd6');g.addColorStop(.6,'#b07ce0');g.addColorStop(.85,'#e0a24a');g.addColorStop(1,'#9aa3ad');return g};
function carbonFill(x,a,b,w,h){x.save();rr(x,a,b,w,h,6);x.clip();x.fillStyle='#1b1d22';x.fillRect(a,b,w,h);x.strokeStyle='rgba(255,255,255,.08)';x.lineWidth=2;for(let k=-h;k<w;k+=6){x.beginPath();x.moveTo(a+k,b);x.lineTo(a+k+h,b+h);x.stroke()}x.restore()}
/* desenha a peça k no nível l do carro c */
function drawPart(x,w,h,c,k,l){x.clearRect(0,0,w,h);studio(x,w,h);
 x.save();x.lineCap='round';x.lineJoin='round';
 if(k==='eng')drawEngine(x,w,h,c,l,lvl(ups(c.id),'exh'),lvl(ups(c.id),'trb'));
 else if(k==='exh')drawExhaust(x,w,h,c,l);
 else if(k==='trb'){if(!c.turbo&&!l){x.globalAlpha=.25;turboSnail(x,w*.45,h*.5,h*.28,0);x.globalAlpha=1;x.fillStyle='#fff';x.font='800 15px system-ui';x.textAlign='center';x.fillText(c.sc?'Sem compressor':'Sem turbo',w/2,h*.9)}
  else if(c.sc&&!c.turbo){const bw=w*(.32+l*.04),bh=h*(.32+l*.03),bx=w/2-bw/2,by=h*.42-bh/2;x.fillStyle=metal(x,by,by+bh,l>=4?'#1d1f24':'#b8bec6');rr(x,bx,by,bw,bh,14);x.fill();x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=2;for(let i=1;i<6;i++){x.beginPath();x.moveTo(bx+bw*i/6,by+6);x.lineTo(bx+bw*i/6,by+bh-6);x.stroke()}
   x.fillStyle='#222';x.beginPath();x.arc(bx-18,by+bh/2,28-l*2,0,7);x.fill();x.strokeStyle='#9aa1aa';x.lineWidth=3;x.beginPath();x.arc(bx-18,by+bh/2,22-l*2,0,7);x.stroke();x.strokeStyle='#111';x.lineWidth=8;x.beginPath();x.moveTo(bx-18,by+bh/2-26);x.lineTo(bx-18,h*.92);x.stroke();
   x.fillStyle=l>=3?'#c1121f':'#555';rr(x,bx+bw*.2,by-22,bw*.6,22,6);x.fill();x.fillStyle='#fff';x.font='900 13px system-ui';x.textAlign='center';x.fillText(c.n.split(' ')[0].toUpperCase(),w/2,by+bh/2+5)}
  else{const R=h*(.17+l*.022+(c.turbo?.02:0));turboSnail(x,w*.42,h*.5,R,1);if(l>=3||(c.turbo&&l>=2)){const iw=w*.26,ih=h*.5;x.fillStyle=metal(x,h*.25,h*.75,'#9aa3ad');x.fillRect(w*.7,h*.25,iw*.6,ih);x.strokeStyle='#5b636d';x.lineWidth=1.5;for(let i=0;i<ih;i+=5){x.beginPath();x.moveTo(w*.7,h*.25+i);x.lineTo(w*.7+iw*.6,h*.25+i);x.stroke()}}
   if((c.snd.wh||0)>=.9&&c.lay!=='I4'){x.globalAlpha=.5;turboSnail(x,w*.18,h*.42,R*.7,1);x.globalAlpha=1}}}
 else if(k==='gbx')drawGearbox(x,w,h,c,l);
 else if(k==='emb')drawClutch(x,w,h,l);
 else if(k==='dif')drawDiff(x,w,h,l);
 else if(k==='tir')drawTire(x,w,h,c,l);
 else if(k==='sus')drawSus(x,w,h,l);
 else if(k==='wgt'){const sx=w*.12,sy=h*.12;x.fillStyle=l>=2?'#1b1d22':'#4b4f58';rr(x,sx,sy,w*.26,h*.62,30);x.fill();rr(x,sx+10,sy+h*.58,w*.36,h*.18,18);x.fill();if(l>=2){x.fillStyle=l>=5?'#e0231b':'#1d4ed8';x.fillRect(sx+w*.05,sy+10,10,h*.6);x.fillRect(sx+w*.16,sy+10,10,h*.6)}
  if(l>=3)carbonFill(x,w*.55,h*.18,w*.36,h*.24);if(l>=4)carbonFill(x,w*.55,h*.48,w*.36,h*.18);x.fillStyle='#fff';x.font='800 13px system-ui';x.textAlign='center';if(l>=3)x.fillText('capô de carbono',w*.73,h*.16);if(l>=4)x.fillText('portas e teto',w*.73,h*.72)}
 else if(k==='nos')drawNos(x,w,h,l);
 x.restore()}
const metal=(x,y0,y1,c)=>{const g=x.createLinearGradient(0,y0,0,y1);g.addColorStop(0,shade(c,.25));g.addColorStop(.16,shade(c,.62));g.addColorStop(.3,shade(c,.12));g.addColorStop(.62,c);g.addColorStop(.88,shade(c,-.42));g.addColorStop(1,shade(c,-.6));return g};
/* tubo com volume: sombra, corpo e reflexo */
function tube(x,path,wd,col,hl){x.save();x.lineCap='round';x.lineJoin='round';x.strokeStyle='rgba(0,0,0,.55)';x.lineWidth=wd+3;x.beginPath();path();x.stroke();x.strokeStyle=col;x.lineWidth=wd;x.beginPath();path();x.stroke();
 x.strokeStyle='rgba(0,0,0,.28)';x.lineWidth=wd*.35;x.translate(0,wd*.22);x.beginPath();path();x.stroke();x.translate(0,-wd*.48);x.strokeStyle='rgba(255,255,255,'+(hl==null?.55:hl)+')';x.lineWidth=Math.max(1,wd*.16);x.beginPath();path();x.stroke();x.restore()}
const bolt=(x,a,b,r)=>{const g=x.createRadialGradient(a-r*.3,b-r*.3,0,a,b,r);g.addColorStop(0,'#f4f6f8');g.addColorStop(.6,'#8d939b');g.addColorStop(1,'#3a3e45');x.fillStyle=g;x.beginPath();x.arc(a,b,r,0,7);x.fill();x.strokeStyle='rgba(0,0,0,.5)';x.lineWidth=.8;x.beginPath();for(let i=0;i<6;i++){const t=i*1.047;x.lineTo(a+Math.cos(t)*r*.62,b+Math.sin(t)*r*.62)}x.closePath();x.stroke()};
const gloss=(x,a,b,w,h,r,al)=>{x.save();rr(x,a,b,w,h,r);x.clip();const g=x.createLinearGradient(0,b,0,b+h);g.addColorStop(0,'rgba(255,255,255,'+(al||.45)+')');g.addColorStop(.45,'rgba(255,255,255,.04)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(a,b,w,h*.55);x.restore()};
/* textura de alumínio fundido (pontilhado fixo) */
function cast(x,a,b,w,h){x.save();x.globalAlpha=.16;for(let i=0;i<w*h/70;i++){const u=hash(i*1.7+a),v=hash(i*2.3+b);x.fillStyle=hash(i)>.5?'#fff':'#000';x.fillRect(a+u*w,b+v*h,1.2,1.2)}x.restore()}
function turboSnail(x,cx,cy,R,hot){x.save();
 // lado quente (ferro fundido, avermelhado do calor)
 const hg=x.createRadialGradient(cx+R*.5,cy+R*.05,R*.1,cx+R*.55,cy+R*.15,R*.95);hg.addColorStop(0,hot?'#c0562a':'#6b6f76');hg.addColorStop(.55,hot?'#7a3b1f':'#4a4e55');hg.addColorStop(1,hot?'#3b1a0d':'#2b2e33');x.fillStyle=hg;x.beginPath();x.arc(cx+R*.55,cy+R*.15,R*.82,0,7);x.fill();
 if(hot){x.globalAlpha=.25;x.fillStyle='#ff7a2a';x.beginPath();x.arc(cx+R*.6,cy+R*.2,R*.5,0,7);x.fill();x.globalAlpha=1}
 // abraçadeira central
 x.strokeStyle='#c9ced6';x.lineWidth=R*.09;x.beginPath();x.arc(cx+R*.28,cy+R*.06,R*.62,-1.2,1.4);x.stroke();
 // caracol do compressor (alumínio)
 x.fillStyle=metal(x,cy-R,cy+R,'#b8bec6');x.beginPath();for(let t=0;t<=Math.PI*2.2;t+=.08){const r=R*(.62+.38*t/(Math.PI*2.2));x.lineTo(cx+Math.cos(t)*r,cy+Math.sin(t)*r)}x.lineTo(cx+R,cy-R*.2);x.lineTo(cx+R*1.55,cy-R*.2);x.lineTo(cx+R*1.55,cy-R*.78);x.lineTo(cx+R*.3,cy-R*.78);x.closePath();x.fill();x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1.2;x.stroke();
 x.fillStyle='#d9dde3';rr(x,cx+R*1.45,cy-R*.86,R*.16,R*.74,3);x.fill();
 // boca com rotor
 const ig=x.createRadialGradient(cx,cy,R*.05,cx,cy,R*.48);ig.addColorStop(0,'#0c0d10');ig.addColorStop(.8,'#2a2d33');ig.addColorStop(1,'#e8ecf1');x.fillStyle=ig;x.beginPath();x.arc(cx,cy,R*.48,0,7);x.fill();
 for(let k=0;k<11;k++){const t=k*Math.PI*2/11;x.strokeStyle=k%2?'#c9ced6':'#8d939b';x.lineWidth=Math.max(1,R*.035);x.beginPath();x.moveTo(cx+Math.cos(t)*R*.08,cy+Math.sin(t)*R*.08);x.quadraticCurveTo(cx+Math.cos(t+.6)*R*.28,cy+Math.sin(t+.6)*R*.28,cx+Math.cos(t+.35)*R*.42,cy+Math.sin(t+.35)*R*.42);x.stroke()}
 x.fillStyle='#e8ecf1';x.beginPath();x.arc(cx,cy,R*.07,0,7);x.fill();x.fillStyle='#555';x.beginPath();x.arc(cx,cy,R*.03,0,7);x.fill();
 x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=R*.05;x.beginPath();x.arc(cx,cy,R*.92,3.6,4.6);x.stroke();x.restore()}
/* motor visto de cima, com cabeçotes, bobinas, coletor, admissão, correia */
function drawEngine(x,w,h,c,l,ex,tb){const lay=c.lay,n=c.snd.cyl,vc=VCOL[l],ti=ex>=5;const hdr=ti?tiG(x,0,w):EXC[ex];
 const turbo=c.turbo||tb>0,sc=c.sc&&!c.turbo&&tb>0;
 const cover=(a,b,cw,ch,cyl,vert)=>{x.save();x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=10;x.shadowOffsetY=5;
   if(vc==='carbon'){carbonFill(x,a,b,cw,ch)}else{x.fillStyle=vert?(()=>{const g=x.createLinearGradient(a,0,a+cw,0);g.addColorStop(0,shade(vc,.5));g.addColorStop(.35,vc);g.addColorStop(1,shade(vc,-.5));return g})():metal(x,b,b+ch,vc);rr(x,a,b,cw,ch,Math.min(cw,ch)*.32);x.fill()}x.restore();
   // aletas
   x.strokeStyle='rgba(0,0,0,.22)';x.lineWidth=1.5;const nf=vert?Math.floor(ch/9):Math.floor(cw/9);for(let i=1;i<nf;i++){x.beginPath();if(vert){x.moveTo(a+cw*.18,b+i*ch/nf);x.lineTo(a+cw*.82,b+i*ch/nf)}else{x.moveTo(a+i*cw/nf,b+ch*.12);x.lineTo(a+i*cw/nf,b+ch*.32)}x.stroke()}
   gloss(x,a,b,cw,ch,Math.min(cw,ch)*.32,vc==='carbon'?.25:.5);
   // parafusos na borda
   const pb=vert?[[.5,.04],[.5,.96],[.12,.3],[.88,.3],[.12,.7],[.88,.7]]:[[.04,.5],[.96,.5],[.3,.1],[.7,.1],[.3,.9],[.7,.9]];pb.forEach(([u,v])=>bolt(x,a+cw*u,b+ch*v,Math.max(2,Math.min(cw,ch)*.05)));
   // bobinas
   for(let i=0;i<cyl;i++){const px=vert?a+cw/2:a+cw*(i+.5)/cyl,py=vert?b+ch*(i+.5)/cyl:b+ch*.6,s=Math.min(vert?ch/cyl:cw/cyl,vert?cw:ch)*.42;x.fillStyle='#121317';rr(x,px-s/2,py-s/2,s,s,s*.25);x.fill();x.fillStyle='rgba(255,255,255,.18)';rr(x,px-s/2+1,py-s/2+1,s-2,s*.3,s*.2);x.fill();x.fillStyle=l>=2?'#e0231b':'#555';x.fillRect(px-s*.18,py-s*.62,s*.36,s*.2)}
   // chicote
   x.strokeStyle='#0b0c0f';x.lineWidth=2.4;x.beginPath();if(vert){x.moveTo(a+cw*.82,b+ch*.05);x.lineTo(a+cw*.82,b+ch*.95)}else{x.moveTo(a+cw*.04,b+ch*.3);x.lineTo(a+cw*.96,b+ch*.3)}x.stroke()};
 const pipes=(pts,wd)=>{pts.forEach(p=>tube(x,()=>{x.moveTo(p[0],p[1]);x.bezierCurveTo(p[2],p[3],p[4],p[5],p[6],p[7])},wd,hdr,ti?.6:.5))};
 const throttle=(tx,ty,r)=>{x.fillStyle=metal(x,ty-r,ty+r,'#c9ced6');x.beginPath();x.arc(tx,ty,r,0,7);x.fill();x.fillStyle='#16171b';x.beginPath();x.arc(tx,ty,r*.72,0,7);x.fill();x.strokeStyle='#8d939b';x.lineWidth=r*.12;x.beginPath();x.moveTo(tx-r*.6,ty+r*.3);x.lineTo(tx+r*.6,ty-r*.3);x.stroke()};
 const filter=(fx,fy,r,ang)=>{x.save();x.translate(fx,fy);x.rotate(ang);const fc=l>=3?'#c1121f':'#1d4ed8';const g=x.createLinearGradient(0,-r,0,r);g.addColorStop(0,shade(fc,.4));g.addColorStop(.5,fc);g.addColorStop(1,shade(fc,-.5));x.fillStyle=g;x.beginPath();x.moveTo(0,-r*.55);x.lineTo(r*1.6,-r);x.lineTo(r*1.6,r);x.lineTo(0,r*.55);x.closePath();x.fill();x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1;for(let i=1;i<9;i++){x.beginPath();x.moveTo(i*r*.18,-r*(.55+.45*i/9));x.lineTo(i*r*.18,r*(.55+.45*i/9));x.stroke()}x.fillStyle=metal(x,-r,r,'#c9ced6');rr(x,r*1.55,-r,r*.18,r*2,3);x.fill();x.fillStyle='#d9dde3';rr(x,-r*.1,-r*.6,r*.22,r*1.2,2);x.fill();x.restore()};
 const pulleys=(px,py,s)=>{const P=[[px,py,s],[px-s*1.1,py-s*1.3,s*.62],[px+s*.2,py-s*1.9,s*.5],[px-s*.9,py+s*1.2,s*.55]];x.strokeStyle='#111';x.lineWidth=s*.16;x.beginPath();P.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.stroke();
   P.forEach(p=>{const g=x.createRadialGradient(p[0]-p[2]*.3,p[1]-p[2]*.3,0,p[0],p[1],p[2]);g.addColorStop(0,'#e8ecf1');g.addColorStop(.7,'#7c828c');g.addColorStop(1,'#2b2f38');x.fillStyle=g;x.beginPath();x.arc(p[0],p[1],p[2]*.8,0,7);x.fill();x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=1;x.beginPath();x.arc(p[0],p[1],p[2]*.55,0,7);x.stroke();bolt(x,p[0],p[1],p[2]*.18)})};
 const block=(a,b,bw,bh)=>{x.save();x.shadowColor='rgba(0,0,0,.65)';x.shadowBlur=16;x.shadowOffsetY=8;x.fillStyle=metal(x,b,b+bh,'#6b7078');rr(x,a,b,bw,bh,12);x.fill();x.restore();cast(x,a,b,bw,bh);x.strokeStyle='rgba(255,255,255,.15)';x.lineWidth=1;rr(x,a+.5,b+.5,bw-1,bh-1,12);x.stroke()};
 const plenum=(a,b,pw,ph)=>{x.save();x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=10;x.shadowOffsetY=5;const pc=l>=4?'#1b1d22':l>=3?'#c1121f':'#9aa1aa';x.fillStyle=metal(x,b,b+ph,pc);rr(x,a,b,pw,ph,ph*.45);x.fill();x.restore();gloss(x,a,b,pw,ph,ph*.45,.4);
   if(l>=4){x.strokeStyle='rgba(255,255,255,.12)';x.lineWidth=1;for(let i=-ph;i<pw;i+=5){x.save();rr(x,a,b,pw,ph,ph*.45);x.clip();x.beginPath();x.moveTo(a+i,b);x.lineTo(a+i+ph,b+ph);x.stroke();x.restore()}}
   [.12,.88].forEach(u=>bolt(x,a+pw*u,b+ph/2,Math.max(2,ph*.08)))};
 const trumpets=(a,b,bw,cyl,r)=>{for(let i=0;i<cyl;i++){const cx=a+bw*(i+.5)/cyl;const g=x.createRadialGradient(cx-r*.3,b-r*.3,0,cx,b,r);g.addColorStop(0,'#ffffff');g.addColorStop(.55,'#b8bec6');g.addColorStop(1,'#5b6068');x.fillStyle=g;x.beginPath();x.arc(cx,b,r,0,7);x.fill();x.fillStyle='#0c0d10';x.beginPath();x.arc(cx,b,r*.58,0,7);x.fill();x.strokeStyle='rgba(255,255,255,.25)';x.lineWidth=.8;for(let k=-r;k<r;k+=3){x.beginPath();x.moveTo(cx+k*.55,b-r*.5);x.lineTo(cx+k*.55,b+r*.5);x.stroke()}}};
 let tx=w*.86,ty=h*.74;
 if(lay==='R2'){const bw=w*.46,bx=w*.27,by=h*.24,bh=h*.48;block(bx,by,bw,bh);
  for(let r=0;r<2;r++){const cx=bx+bw*(.27+r*.46),cy=by+bh/2,R=bh*.34;x.fillStyle=metal(x,cy-R,cy+R,'#3a3e45');x.beginPath();for(let t=0;t<=6.3;t+=.1){const rad=R*(1+.14*Math.cos(2*t));x.lineTo(cx+Math.cos(t)*rad*1.1,cy+Math.sin(t)*rad*.85)}x.fill();
   x.fillStyle=vc==='carbon'?'#555':metal(x,cy-R,cy+R,vc);x.beginPath();for(let i=0;i<3;i++){const t=i*2.094+.4+r;x.lineTo(cx+Math.cos(t)*R*.7,cy+Math.sin(t)*R*.62)}x.closePath();x.fill();bolt(x,cx,cy,5)}
  pipes([[bx+bw*.3,by+bh,bx+bw*.3,h*.9,w*.6,h*.8,w*.74,h*.95],[bx+bw*.7,by+bh,bx+bw*.7,h*.86,w*.7,h*.85,w*.76,h*.95]],9);
  if(l>=4)trumpets(bx+bw*.15,by-h*.06,bw*.7,2,h*.07);else{plenum(bx+bw*.1,by-h*.12,bw*.8,h*.1);filter(bx-6,by-h*.07,h*.06,Math.PI)}pulleys(bx+bw+w*.06,by+bh*.5,h*.06);tx=w*.86;ty=h*.74}
 else if(lay[0]==='I'){const cw=w*Math.min(.62,.12*n+.12),cx0=w/2-cw/2,cy0=h*.36,ch=h*.24;block(cx0-12,cy0-12,cw+24,ch+44);
  // admissão em cima
  if(l>=4){trumpets(cx0,cy0-h*.1,cw,n,Math.min(h*.06,cw/n*.38))}else{for(let i=0;i<n;i++){const ax=cx0+cw*(i+.5)/n;tube(x,()=>{x.moveTo(ax,cy0);x.lineTo(ax,cy0-h*.13)},Math.max(6,cw/n*.42),l>=3?'#c1121f':'#5b6068',.35)}plenum(cx0-8,cy0-h*.22,cw+16,h*.1);throttle(cx0-18,cy0-h*.17,h*.05);filter(cx0-24,cy0-h*.17,h*.05,Math.PI)}
  // coletor de escape embaixo
  const ptsI=[];for(let i=0;i<n;i++){const ax=cx0+cw*(i+.5)/n;ptsI.push([ax,cy0+ch+30,ax,h*.86,w*.66,h*.8,w*.76,h*.93])}pipes(ptsI,Math.max(6,cw/n*.3));
  cover(cx0,cy0,cw,ch,n,0);pulleys(cx0-w*.08,cy0+ch*.55,h*.06);tx=w*.86;ty=h*.76}
 else if(lay[0]==='B'){const half=n/2,cw=w*.2,ch=h*(.1*half+.1);block(w*.3,h*.5-ch/2,w*.4,ch);
  [[w*.07,0],[w*.73,1]].forEach(([a,s])=>cover(a,h*.5-ch/2,cw,ch,half,1));
  for(let i=0;i<half;i++){const yy=h*.5-ch/2+ch*(i+.5)/half;tube(x,()=>{x.moveTo(w*.27,yy);x.lineTo(w*.36,h*.5)},7,l>=3?'#c1121f':'#5b6068',.35);tube(x,()=>{x.moveTo(w*.73,yy);x.lineTo(w*.64,h*.5)},7,l>=3?'#c1121f':'#5b6068',.35)}
  plenum(w*.38,h*.18,w*.24,h*.14);throttle(w*.5,h*.14,h*.05);
  const ptsB=[];for(let i=0;i<half;i++){const yy=h*.5-ch/2+ch*(i+.5)/half;ptsB.push([w*.12,yy,w*.1,h*.88,w*.4,h*.85,w*.5,h*.96]);ptsB.push([w*.88,yy,w*.9,h*.88,w*.6,h*.85,w*.5,h*.96])}pipes(ptsB,6);pulleys(w*.5,h*.5+ch/2+h*.08,h*.05);tx=w*.86;ty=h*.8}
 else{const half=Math.ceil(n/2),cw=w*Math.min(.58,.08*half+.2),cx0=w/2-cw/2,ch=h*.15,y1=h*.25,y2=h*.75-ch;block(cx0-12,h*.23,cw+24,h*.54);
  // coletores para fora de cada bancada
  const pA=[],pB=[];for(let i=0;i<half;i++){const ax=cx0+cw*(i+.5)/half;pA.push([ax,y1,ax,h*.08,w*.24,h*.14,w*.08,h*.1]);pB.push([ax,y2+ch,ax,h*.93,w*.24,h*.86,w*.08,h*.9])}pipes(pA,Math.max(6,cw/half*.3));pipes(pB,Math.max(6,cw/half*.3));
  cover(cx0,y1,cw,ch,half,0);cover(cx0,y2,cw,ch,half,0);
  // vale do V: admissão
  if(sc){x.save();x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=10;x.fillStyle=metal(x,h*.38,h*.62,l>=4?'#1d1f24':'#c9ced6');rr(x,cx0+8,h*.38,cw-16,h*.24,14);x.fill();x.restore();gloss(x,cx0+8,h*.38,cw-16,h*.24,14);x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=2;for(let i=1;i<8;i++){x.beginPath();x.moveTo(cx0+8+(cw-16)*i/8,h*.4);x.lineTo(cx0+8+(cw-16)*i/8,h*.6);x.stroke()}
   x.fillStyle='#111';x.beginPath();x.arc(cx0-4,h*.5,h*.07,0,7);x.fill();x.strokeStyle='#888';x.lineWidth=2;x.beginPath();x.arc(cx0-4,h*.5,h*.05,0,7);x.stroke();throttle(cx0+cw+12,h*.5,h*.055)}
  else if(l>=4){trumpets(cx0,h*.44,cw,half,Math.min(h*.045,cw/half*.33));trumpets(cx0,h*.56,cw,half,Math.min(h*.045,cw/half*.33))}
  else{plenum(cx0+6,h*.4,cw-12,h*.2);throttle(cx0+cw+10,h*.5,h*.055);if(!turbo)filter(cx0+cw+16,h*.5,h*.05,0)}
  pulleys(cx0-w*.07,h*.5,h*.065);tx=w*.88;ty=h*.62}
 if(turbo&&!sc){const R=h*(.1+tb*.012+(c.turbo?.02:0));tube(x,()=>{x.moveTo(tx-R*.2,ty-R*.8);x.bezierCurveTo(tx+R*.4,h*.32,w*.92,h*.14,w*.72,h*.1)},R*.45,'#b8bec6',.6);
  for(const u of[.3,.7]){const yy=lerp(ty-R*.8,h*.1,u);x.fillStyle='#1b1d22';x.fillRect(tx+(w*.92-tx)*u*.6-R*.3,yy-R*.1,R*.6,R*.2)}turboSnail(x,tx,ty,R,1);
  if(l>=3){x.fillStyle=metal(x,ty+R*.6,ty+R*1.1,'#c9ced6');x.beginPath();x.arc(tx-R*1.1,ty+R*.9,R*.32,0,7);x.fill();bolt(x,tx-R*1.1,ty+R*.9,R*.1)}}}
function drawExhaust(x,w,h,c,l){const ti=l>=5,col=ti?tiG(x,0,w):EXC[l],y=h*.55,n=Math.min(6,c.snd.cyl),pw=l>=3?13:10;
 for(let i=0;i<n;i++){const y0=h*.16+i*h*.07;tube(x,()=>{x.moveTo(w*.03,y0);x.bezierCurveTo(w*.14,y0,w*.12,y,w*.22,y)},pw*.75,col,.5)}
 // flange do coletor
 x.fillStyle=metal(x,h*.12,h*.2+n*h*.07,'#8d939b');rr(x,w*.01,h*.12,w*.035,n*h*.07+h*.02,3);x.fill();for(let i=0;i<n;i++)bolt(x,w*.027,h*.16+i*h*.07-h*.02,2.2);
 tube(x,()=>{x.moveTo(w*.22,y);x.lineTo(w*.88,y)},pw,col,.55);
 const can=(a,cw,ch,c0,txt)=>{x.save();x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=10;x.shadowOffsetY=6;x.fillStyle=metal(x,y-ch/2,y+ch/2,c0);rr(x,a,y-ch/2,cw,ch,ch/2.3);x.fill();x.restore();gloss(x,a,y-ch/2,cw,ch,ch/2.3,.55);
  x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1.5;[.12,.88].forEach(u=>{x.beginPath();x.moveTo(a+cw*u,y-ch/2+2);x.lineTo(a+cw*u,y+ch/2-2);x.stroke()});
  // abraçadeiras
  [a-4,a+cw-2].forEach(cx=>{x.fillStyle=metal(x,y-pw*.8,y+pw*.8,'#d9dde3');rr(x,cx,y-pw*.75,6,pw*1.5,2);x.fill();bolt(x,cx+3,y-pw*.75-2,2)});
  if(txt){x.fillStyle='rgba(255,255,255,.75)';x.font='700 10px system-ui';x.textAlign='center';x.fillText(txt,a+cw/2,y+ch/2+13)}};
 if(l<5)can(w*.3,w*.1,26,'#9aa1aa','catalisador');
 if(l<4)can(w*.47,w*.1,34,'#8a8f98','');
 if(l<5){const mw=w*(.2-l*.025),mh=h*(.26-l*.03);can(w*.64,mw,mh,l>=3?'#d9dde3':'#80868f',l>=2?'esportivo':'abafador')}
 // ponteiras
 const tips=[1,1,2,2,4,2][l],tr=[8,12,12,15,12,17][l];for(let i=0;i<tips;i++){const ty=y+(i-(tips-1)/2)*tr*2.1;tube(x,()=>{x.moveTo(w*.86,y);x.lineTo(w*.9,ty)},5,col,.4);
  const tg=x.createLinearGradient(0,ty-tr,0,ty+tr);tg.addColorStop(0,'#5b6068');tg.addColorStop(.2,'#ffffff');tg.addColorStop(.5,ti?'#9b7cd8':'#c9ced6');tg.addColorStop(1,'#3a3e45');x.fillStyle=tg;rr(x,w*.9,ty-tr,w*.07,tr*2,3);x.fill();
  const ig=x.createRadialGradient(w*.97,ty,0,w*.97,ty,tr);ig.addColorStop(0,'#000');ig.addColorStop(.7,'#1a1a1e');ig.addColorStop(1,'#6b7078');x.fillStyle=ig;x.beginPath();x.ellipse(w*.97,ty,5,tr*.85,0,0,7);x.fill();
  if(l>=3){x.fillStyle='rgba(90,60,40,.35)';x.beginPath();x.ellipse(w*.97,ty,3,tr*.6,0,0,7);x.fill()}}}
function drawNos(x,w,h,l){const n=l?(l>=3?2:1):1;for(let i=0;i<n;i++){const bx=w*(.26+i*.24),by=h*.16,bw=w*.16,bh=h*.66;x.globalAlpha=l?1:.25;
  x.save();x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=14;x.shadowOffsetY=8;const g=x.createLinearGradient(bx,0,bx+bw,0);g.addColorStop(0,'#0f1f5c');g.addColorStop(.25,'#3b82f6');g.addColorStop(.38,'#bcd6ff');g.addColorStop(.5,'#2f6fe0');g.addColorStop(1,'#0b1a4a');x.fillStyle=g;rr(x,bx,by,bw,bh,bw/2);x.fill();x.restore();
  // faixa e etiqueta sem texto
  x.fillStyle='rgba(255,255,255,.85)';x.fillRect(bx,by+bh*.42,bw,bh*.16);x.fillStyle='#e0231b';x.fillRect(bx,by+bh*.47,bw,bh*.06);
  // suportes
  [.2,.8].forEach(u=>{x.fillStyle=metal(x,by+bh*u-5,by+bh*u+5,'#2b2f38');x.fillRect(bx-4,by+bh*u-5,bw+8,10);bolt(x,bx-2,by+bh*u,2.5);bolt(x,bx+bw+2,by+bh*u,2.5)});
  // válvula
  x.fillStyle=metal(x,by-20,by,'#d9dde3');rr(x,bx+bw*.3,by-18,bw*.4,20,4);x.fill();x.fillStyle='#111';x.beginPath();x.arc(bx+bw/2,by-22,bw*.22,0,7);x.fill();x.fillStyle=metal(x,by-30,by-14,'#c9ced6');x.beginPath();x.arc(bx+bw/2,by-22,bw*.16,0,7);x.fill();x.globalAlpha=1}
 if(l){tube(x,()=>{x.moveTo(w*.34,h*.1);x.quadraticCurveTo(w*.6,-h*.02,w*.86,h*.3)},5,'#c1121f',.4);x.fillStyle=metal(x,h*.26,h*.4,'#9aa1aa');rr(x,w*.83,h*.27,w*.07,h*.1,4);x.fill();x.fillStyle='#111';x.fillRect(w*.85,h*.37,w*.03,h*.04);
  if(l>=4){for(let i=0;i<4;i++)tube(x,()=>{x.moveTo(w*.86,h*.4);x.quadraticCurveTo(w*(.88-i*.03),h*.6,w*(.74+i*.06),h*.86)},2.5,'#60a5fa',.5)}}}
function drawSus(x,w,h,l){const cx=w/2,top=h*.1,bot=h*.9,sh=1-l*.05;
 x.save();x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=12;x.shadowOffsetY=6;
 // corpo do amortecedor
 const bg=x.createLinearGradient(cx-13,0,cx+13,0);bg.addColorStop(0,'#3a3e45');bg.addColorStop(.35,'#c9ced6');bg.addColorStop(.6,'#6b7078');bg.addColorStop(1,'#2b2f38');x.fillStyle=bg;rr(x,cx-13,top+24,26,(bot-top-24),9);x.fill();x.restore();
 // haste cromada
 const hg=x.createLinearGradient(cx-5,0,cx+5,0);hg.addColorStop(0,'#8d939b');hg.addColorStop(.4,'#fff');hg.addColorStop(1,'#6b7078');x.fillStyle=hg;x.fillRect(cx-5,top+10,10,30);
 // olhais
 [[top,'#2b2f38'],[bot-20,'#2b2f38']].forEach(([yy,cc])=>{x.fillStyle=metal(x,yy,yy+24,cc);rr(x,cx-30,yy,60,24,8);x.fill();bolt(x,cx,yy+12,6)});
 const sc=['#c9ced6','#e0231b','#ffd23f','#1d4ed8','#8fd14f','#ff7a00'][l];const s0=top+30,s1=top+30+(bot-top-76)*sh,nC=5+Math.round(l/2),st=(s1-s0)/nC;
 // mola com volume: espiras de trás escuras, da frente claras
 x.lineCap='round';for(let pass=0;pass<2;pass++){for(let i=0;i<nC;i++){const yy=s0+st*i;x.beginPath();if(pass===0){x.moveTo(cx+32,yy+st*.5);x.quadraticCurveTo(cx,yy+st*.5-7,cx-32,yy+st)}else{x.moveTo(cx-32,yy);x.quadraticCurveTo(cx,yy+st*.5+7,cx+32,yy+st*.5)}
   x.strokeStyle=pass?sc:shade(sc,-.5);x.lineWidth=8;x.stroke();if(pass){x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=2.5;x.stroke()}}}
 // pratos e anel de regulagem
 const pl=(yy,wd)=>{x.fillStyle=metal(x,yy-5,yy+5,l>=2?'#d4af37':'#8d939b');rr(x,cx-wd/2,yy-5,wd,10,4);x.fill()};pl(s0-4,76);pl(s1+10,70);if(l>=2){pl(s1+24,52);for(let i=0;i<6;i++){x.fillStyle='rgba(0,0,0,.35)';x.fillRect(cx-24+i*9,s1+20,3,8)}}
 if(l>=4){tube(x,()=>{x.moveTo(cx+13,bot-60);x.quadraticCurveTo(cx+60,bot-70,cx+62,bot-110)},5,'#2b2f38',.3);const rg=x.createLinearGradient(cx+50,0,cx+76,0);rg.addColorStop(0,'#0f2a7a');rg.addColorStop(.4,'#5b8cff');rg.addColorStop(1,'#0f2a7a');x.fillStyle=rg;rr(x,cx+50,bot-170,26,64,10);x.fill();x.fillStyle='#d9dde3';x.beginPath();x.arc(cx+63,bot-172,8,0,7);x.fill()}}
/* estúdio: parede escura, luz de cima e chão com reflexo */
function studio(x,w,h){const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1c2233');g.addColorStop(.7,'#0e121c');g.addColorStop(.71,'#151a26');g.addColorStop(1,'#07090e');x.fillStyle=g;x.fillRect(0,0,w,h);
 const sp=x.createRadialGradient(w/2,-h*.1,10,w/2,h*.3,w*.65);sp.addColorStop(0,'rgba(255,240,215,.22)');sp.addColorStop(1,'rgba(255,240,215,0)');x.fillStyle=sp;x.fillRect(0,0,w,h);
 const fl=x.createRadialGradient(w/2,h*.92,5,w/2,h*.92,w*.55);fl.addColorStop(0,'rgba(120,140,190,.18)');fl.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=fl;x.fillRect(0,h*.6,w,h*.4);
 x.strokeStyle='rgba(255,255,255,.04)';x.lineWidth=1;for(let i=-h;i<w+h;i+=26){x.beginPath();x.moveTo(i,h);x.lineTo(i+(w/2-i)*.35,h*.71);x.stroke()}}
function drawClutch(x,w,h,l){const cx=w*.5,cy=h*.5,R=h*.4;
 // volante do motor
 x.fillStyle=metal(x,cy-R,cy+R,l>=3?'#c9ced6':'#7c828c');x.beginPath();x.arc(cx,cy,R,0,7);x.fill();
 x.strokeStyle='#3a3d44';x.lineWidth=3;for(let i=0;i<60;i++){const t=i/60*Math.PI*2;x.beginPath();x.moveTo(cx+Math.cos(t)*R,cy+Math.sin(t)*R);x.lineTo(cx+Math.cos(t)*R*.95,cy+Math.sin(t)*R*.95);x.stroke()}
 if(l>=3){x.fillStyle='rgba(0,0,0,.35)';for(let i=0;i<8;i++){const t=i/8*Math.PI*2;x.beginPath();x.arc(cx+Math.cos(t)*R*.78,cy+Math.sin(t)*R*.78,R*.07,0,7);x.fill()}}
 // disco: pastilhas (orgânico = anel inteiro, cerâmica = pastilhas laranja)
 const pad=l>=2?'#d97706':'#6b4f3a';if(l<2){x.strokeStyle=pad;x.lineWidth=R*.2;x.beginPath();x.arc(cx,cy,R*.6,0,7);x.stroke()}
 else{const n=l>=5?4:6;for(let i=0;i<n;i++){const t=i/n*Math.PI*2;x.save();x.translate(cx+Math.cos(t)*R*.6,cy+Math.sin(t)*R*.6);x.rotate(t);x.fillStyle=pad;rr(x,-R*.12,-R*.16,R*.24,R*.32,6);x.fill();x.restore()}}
 if(l>=4){x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=2;x.beginPath();x.arc(cx,cy,R*.72,0,7);x.stroke()}
 // centro com molas
 x.fillStyle=metal(x,cy-R*.35,cy+R*.35,l>=5?'#60a5fa':'#9aa1aa');x.beginPath();x.arc(cx,cy,R*.35,0,7);x.fill();
 for(let i=0;i<6;i++){const t=i/6*Math.PI*2+.3;x.fillStyle='#2b2f38';rr(x,cx+Math.cos(t)*R*.22-6,cy+Math.sin(t)*R*.22-4,12,8,3);x.fill()}
 x.fillStyle='#111';x.beginPath();x.arc(cx,cy,R*.1,0,7);x.fill()}
function drawDiff(x,w,h,l){const cx=w*.5,cy=h*.52,R=h*.34;
 // semieixos
 x.fillStyle=metal(x,cy-10,cy+10,'#6b7078');x.fillRect(w*.06,cy-9,w*.88,18);
 // coroa
 x.fillStyle=metal(x,cy-R,cy+R,l>=5?'#d4af37':'#9aa1aa');x.beginPath();for(let i=0;i<=72;i++){const t=i/72*Math.PI*2,r=R*(i%2?1:.93);x.lineTo(cx+Math.cos(t)*r,cy+Math.sin(t)*r)}x.fill();
 x.fillStyle=l>=3?'#c1121f':'#3a3f47';x.beginPath();x.arc(cx,cy,R*.72,0,7);x.fill();
 // satélites e planetárias
 const gear=(gx,gy,r,c)=>{x.fillStyle=c;x.beginPath();for(let i=0;i<=24;i++){const t=i/24*Math.PI*2,rr2=r*(i%2?1:.82);x.lineTo(gx+Math.cos(t)*rr2,gy+Math.sin(t)*rr2)}x.fill();x.fillStyle='#111';x.beginPath();x.arc(gx,gy,r*.25,0,7);x.fill()};
 gear(cx-R*.38,cy,R*.24,'#d1d5db');gear(cx+R*.38,cy,R*.24,'#d1d5db');gear(cx,cy-R*.36,R*.2,'#b4bac2');gear(cx,cy+R*.36,R*.2,'#b4bac2');
 if(l>=1&&l<5){x.strokeStyle='#f59e0b';x.lineWidth=4;for(let i=0;i<l;i++){x.beginPath();x.moveTo(cx-R*.6,cy-R*.5+i*6);x.lineTo(cx-R*.45,cy-R*.5+i*6);x.stroke()}}
 if(l>=5){x.fillStyle='#e5e7eb';rr(x,cx-R*.55,cy-R*.18,R*1.1,R*.36,8);x.fill()}}
function drawGearbox(x,w,h,c,l){const n=c.g.length,bx=w*.12,by=h*.32,bw=w*.72,bh=h*.48;
 x.fillStyle=metal(x,by,by+bh,'#8a8f98');x.beginPath();x.moveTo(bx,by-h*.12);x.lineTo(bx+bw*.2,by);x.lineTo(bx+bw,by+bh*.1);x.lineTo(bx+bw,by+bh*.9);x.lineTo(bx+bw*.2,by+bh);x.lineTo(bx,by+bh+h*.12);x.closePath();x.fill();
 x.fillStyle='rgba(10,12,18,.85)';rr(x,bx+bw*.25,by+bh*.12,bw*.7,bh*.76,10);x.fill();
 const s1=by+bh*.33,s2=by+bh*.7;x.strokeStyle='#c9ced6';x.lineWidth=4;[s1,s2].forEach(yy=>{x.beginPath();x.moveTo(bx+bw*.27,yy);x.lineTo(bx+bw*.93,yy);x.stroke()});
 for(let i=0;i<n;i++){const gx=bx+bw*(.3+.6*i/(n-1||1)),rt=c.g[i],ra=Math.min(bh*.17,8+rt*7),rb=Math.min(bh*.2,10+(4-rt)*5);
  const gear=(cx,cy,r,col)=>{x.fillStyle=col;x.beginPath();const teeth=Math.round(r*.9);for(let t=0;t<teeth*2;t++){const a=t*Math.PI/teeth,rad=t%2?r:r*.82;x.lineTo(cx+Math.cos(a)*rad,cy+Math.sin(a)*rad)}x.fill()};
  gear(gx,s1,rb,l>=5?'#d4af37':'#b8bec6');gear(gx,s2,ra,l>=3?'#60a5fa':'#9aa1aa');x.fillStyle='#fff';x.font='800 11px system-ui';x.textAlign='center';x.fillText(i+1,gx,by+bh*.98)}
 // alavanca
 const kx=bx+bw*.5,ky=by-h*.02,len=h*(.24-l*.025);x.strokeStyle='#2b2f38';x.lineWidth=8;x.beginPath();x.moveTo(kx,ky);x.lineTo(kx+(l>=5?14:0),ky-len);x.stroke();
 if(l>=5){x.fillStyle='#111';rr(x,kx+4,ky-len-26,22,30,8);x.fill();x.fillStyle='#e0231b';x.fillRect(kx+8,ky-len-20,14,4)}else{x.fillStyle=l>=1?'#d1d5db':'#111';x.beginPath();x.arc(kx,ky-len,13,0,7);x.fill();x.fillStyle=l>=1?'#111':'#fff';x.font='800 9px system-ui';x.textAlign='center';x.fillText('1 3 5',kx,ky-len-1);x.fillText('2 4 R',kx,ky-len+8)}
 if(c.shift<.25){x.fillStyle='#d1d5db';rr(x,w*.82,h*.08,34,12,4);x.fill();rr(x,w*.82,h*.22,34,12,4);x.fill();x.fillStyle='#fff';x.font='700 10px system-ui';x.fillText('borboletas',w*.86,h*.06)}}
function drawTire(x,w,h,c,l){const t=c.tire[0].split('/'),wd=+t[0]+l*10,asp=+t[1].split(' ')[0];const cx=w*.3,cy=h*.5,R=h*.42,rr0=R*(1-asp/100*.55);
 x.save();x.shadowColor='rgba(0,0,0,.7)';x.shadowBlur=18;x.shadowOffsetY=10;x.fillStyle='#121214';x.beginPath();x.arc(cx,cy,R,0,7);x.fill();x.restore();
 // banda de rodagem (blocos na borda)
 const nb=[48,44,36,30,0,0][l];x.fillStyle='#1d1d21';for(let i=0;i<nb;i++){const a=i*Math.PI*2/nb;x.save();x.translate(cx+Math.cos(a)*R*.965,cy+Math.sin(a)*R*.965);x.rotate(a);x.fillRect(-R*.035,-R*.045,R*.07,R*.09);x.restore()}
 // flanco com volume
 const sg=x.createRadialGradient(cx-R*.25,cy-R*.3,rr0*.9,cx,cy,R*.95);sg.addColorStop(0,'#3a3a40');sg.addColorStop(.5,'#1c1c20');sg.addColorStop(1,'#0c0c0e');x.fillStyle=sg;x.beginPath();x.arc(cx,cy,R*.92,0,7);x.arc(cx,cy,rr0,0,7,true);x.fill();
 x.strokeStyle='rgba(255,255,255,.08)';x.lineWidth=R*.03;x.beginPath();x.arc(cx,cy,R*.86,3.5,5.2);x.stroke();
 if(l>=2){x.save();x.fillStyle=l>=4?'#ffd23f':'#e8ecf1';x.globalAlpha=.85;x.font='800 '+Math.round(R*.09)+'px system-ui';x.textAlign='center';const txt=l>=5?'SLICK · COMPETIÇÃO':l>=4?'DRAG RADIAL':'ALTA PERFORMANCE';const rad=(R*.92+rr0)/2;const arc=txt.length*R*.06/rad;for(let i=0;i<txt.length;i++){const a=-Math.PI/2-arc/2+arc*(i+.5)/txt.length;x.save();x.translate(cx+Math.cos(a)*rad,cy+Math.sin(a)*rad);x.rotate(a+Math.PI/2);x.fillText(txt[i],0,R*.03);x.restore()}x.restore()}
 // disco de freio e pinça
 const dg=x.createRadialGradient(cx,cy,0,cx,cy,rr0*.9);dg.addColorStop(0,'#5b6068');dg.addColorStop(.6,'#9aa1aa');dg.addColorStop(1,'#4a4e55');x.fillStyle=dg;x.beginPath();x.arc(cx,cy,rr0*.9,0,7);x.fill();
 x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1;for(let i=0;i<24;i++){const a=i*Math.PI/12;x.beginPath();x.moveTo(cx+Math.cos(a)*rr0*.55,cy+Math.sin(a)*rr0*.55);x.lineTo(cx+Math.cos(a+.2)*rr0*.86,cy+Math.sin(a+.2)*rr0*.86);x.stroke()}
 x.save();x.translate(cx,cy);x.rotate(-.7);x.fillStyle=l>=3?'#e0231b':'#6b7078';rr(x,rr0*.5,-rr0*.32,rr0*.32,rr0*.64,rr0*.12);x.fill();gloss(x,rr0*.5,-rr0*.32,rr0*.32,rr0*.64,rr0*.12,.5);x.restore();
 // aro com raios
 const rc=l>=4?'#1b1d22':l>=2?'#c9ced6':'#9aa1aa',sp=l>=4?10:l>=2?6:5;x.strokeStyle=metal(x,cy-rr0,cy+rr0,rc);x.lineWidth=rr0*.08;x.beginPath();x.arc(cx,cy,rr0*.96,0,7);x.stroke();
 for(let i=0;i<sp;i++){const a=i*Math.PI*2/sp-.3;x.save();x.translate(cx,cy);x.rotate(a);const g=x.createLinearGradient(0,-rr0*.09,0,rr0*.09);g.addColorStop(0,shade(rc.length===7?rc:'#9aa1aa',.5));g.addColorStop(1,shade(rc.length===7?rc:'#9aa1aa',-.4));x.fillStyle=g;x.beginPath();x.moveTo(rr0*.2,-rr0*.1);x.lineTo(rr0*.93,-rr0*(l>=4?.04:.13));x.lineTo(rr0*.93,rr0*(l>=4?.04:.13));x.lineTo(rr0*.2,rr0*.1);x.closePath();x.fill();x.restore()}
 const hg=x.createRadialGradient(cx-rr0*.08,cy-rr0*.08,0,cx,cy,rr0*.26);hg.addColorStop(0,'#fff');hg.addColorStop(.5,rc);hg.addColorStop(1,'#2b2f38');x.fillStyle=hg;x.beginPath();x.arc(cx,cy,rr0*.26,0,7);x.fill();for(let i=0;i<5;i++){const a=i*1.2566;bolt(x,cx+Math.cos(a)*rr0*.17,cy+Math.sin(a)*rr0*.17,Math.max(1.6,rr0*.035))}
 // perfil do pneu (largura e sulcos)
 const pw=Math.min(w*.36,wd*.5),ph=h*.62,px=w*.6,py=h*.19;x.save();x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=14;x.shadowOffsetY=8;const pg=x.createLinearGradient(px,0,px+pw,0);pg.addColorStop(0,'#0c0c0e');pg.addColorStop(.15,'#2a2a2f');pg.addColorStop(.5,'#1a1a1d');pg.addColorStop(.85,'#2a2a2f');pg.addColorStop(1,'#0c0c0e');x.fillStyle=pg;rr(x,px,py,pw,ph,Math.max(8,pw*.18*(l>=4?1.3:1)));x.fill();x.restore();
 const grooves=[4,4,3,2,1,0][l];for(let i=0;i<grooves;i++){const gx=px+pw*(i+1)/(grooves+1);x.fillStyle='#050506';x.fillRect(gx-3,py+4,6,ph-8);x.fillStyle='rgba(255,255,255,.06)';x.fillRect(gx+3,py+4,1.5,ph-8)}
 if(l<4){x.strokeStyle='#050506';x.lineWidth=2.5;for(let yy=py+12;yy<py+ph-8;yy+=14-l*2){x.beginPath();x.moveTo(px+6,yy);x.lineTo(px+pw*.3,yy+5);x.moveTo(px+pw*.7,yy+5);x.lineTo(px+pw-6,yy);x.stroke()}}
 x.fillStyle='rgba(255,255,255,.07)';rr(x,px+pw*.1,py+3,pw*.18,ph-6,6);x.fill();
 x.fillStyle='#fff';x.font='800 13px system-ui';x.textAlign='center';x.fillText(wd+' mm',px+pw/2,py+ph+18)}
/* peças visuais */
const pr=(old,arr,f)=>old.concat(arr.map((x,j)=>f(x,j)));
const VIS=[
{k:'fin',n:'Acabamento da pintura',o:['Sólida','Metálica','Perolizada','Fosca','Cromada','Camaleão'].concat(FINX.map(f=>f.n)),p:pr([0,60,90,70,260,320],FINX,(f,j)=>90+j*14)},
{k:'wing',n:'Aerofólio',o:['Original','Lip no porta-malas','Aerofólio de rua','Aerofólio GT pescoço de cisne','Asa de pista'].concat(WNGX.map(f=>f.n)),p:pr([0,60,140,260,420],WNGX,(f,j)=>150+j*14)},
{k:'kit',n:'Bodykit',o:['Original','Lip e saias laterais','Kit completo com difusor','Widebody (paralamas alargados)'].concat(KITX.map(f=>f.n)),p:pr([0,90,220,480],KITX,(f,j)=>(f.lv===1?110:f.lv===2?240:520)+(j%5)*20)},
{k:'rim',n:'Rodas',o:['Originais','Raio duplo','Multirraios','Raios em Y','Deep dish (aba funda)','Competição trava central'].concat(RIMX.map(f=>f.n)),p:pr([0,70,110,130,160,240],RIMX,(f,j)=>100+j*9)},
{k:'rimc',n:'Cor das rodas',o:RIMCN,p:pr([0,25,40,40,30,60],RIMC.slice(6),(f,j)=>30+j*2),sw:i=>RIMC[i]},
{k:'tint',n:'Película dos vidros',o:TINTX.map(f=>f.n),p:pr([0,25,40],TINTX.slice(3),(f,j)=>30+j*3)},
{k:'decal',n:'Adesivos e vinil',o:DECN,p:pr([0,40,40,50,70,70,60,50,60,80],DECN.slice(10),(f,j)=>60+j*5)},
{k:'hood',n:'Capô',o:['Original','Com entrada de ar','Fibra de carbono','Com saídas de calor'].concat(HOODX.map(f=>f.n)),p:pr([0,80,140,110],HOODX,(f,j)=>90+j*8)},
{k:'light',n:'Faróis',o:LIGHTX.map(f=>f.n),p:pr([0,40,70],LIGHTX.slice(3),(f,j)=>50+j*4),sw:i=>LIGHTX[i].c},
{k:'neon',n:'Neon embaixo',o:NEONX.map(f=>f[0]),p:pr([0,60,60,60,60],NEONX.slice(5),(f,j)=>70+j*3),sw:i=>{const q=NEONC[i];return Array.isArray(q)?'linear-gradient(90deg,'+q.join(',')+')':q||'transparent'}}];
const visCost=(c,v,i)=>Math.round(v.p[i]*(1+c.i*.12)*disc()/5)*5;
const visOf=id=>{const v=C.vis[id]||(C.vis[id]={eq:{},own:{}});if(!v.eq)v.eq={};if(!v.own)v.own={};return v};
const rivalVis=st=>({fin:st.s%6,hood:st.s%4,rim:st.s%6,rimc:(st.s*3)%6,kit:st.L>=2?Math.min(3,st.L-1):0,wing:st.L>=3?3+(st.s%2):0,decal:st.s%10,light:st.s%3,neon:boss(st.s)?1+st.s%4:0});
/* ---------- peças ---------- */
let PV=null;
function buyPart(c,k){const up=ups(c.id),l=lvl(up,k);if(l>=MAXL)return false;const cost=partCost(c,k,l+1);if(!pay(cost))return false;up[k]=l+1;api.save();api.toast(partName(c,k,l+1)+' instalado');return true}
function partScr(el){stopEng();const c=CBY[PV.id],own=C.own.includes(c.id),k=PV.k,p=PARTS.find(x=>x.k===k),cur=own?lvl(ups(c.id),k):0,l=PV.l;
 const title=k==='trb'&&!c.turbo&&c.sc?'Compressor':p.n;
 el.innerHTML=`<div class="crhd"><button id="crbk">‹ ${PV.back==='shop'?'Concessionária':PV.back==='mine'?'Minha garagem':PV.back==='home'?'Garagem':'Peças'}</button><h3>${title} · ${esc(c.n)}</h3></div>
 <div class="crcard"><div class="cv crbig"><canvas id="crpc"></canvas></div>
 <div class="crlv">${Array.from({length:MAXL+1},(_,i)=>`<button data-l="${i}" class="${i===l?'on':''} ${i<=cur?'own':''}">${i?'Nv '+i:'Original'}</button>`).join('')}</div>
 <h4>${esc(partName(c,k,l))}</h4><ul class="crinfo">${partInfo(c,k,l).map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
 <div class="cv" id="crpcar"></div>
 <div class="crrow">${!own?`<span class="sp">Compre o carro para instalar peças.</span>`:l<=cur?`<span class="sp">${l===cur?'Instalado no seu carro':'Você já passou deste nível'}</span>`:l===cur+1?`<span class="sp"></span><button class="crbtn" id="crbuy" ${S.coins<partCost(c,k,l)?'disabled':''}>Instalar · ${fmt(partCost(c,k,l))}</button>`:`<span class="sp">Instale o nível ${cur+1} antes</span>`}</div></div>`;
 $('crbk').onclick=()=>go(PV.back);
 const cv=$('crpc'),w=Math.min(520,cv.parentElement.clientWidth||320),h=Math.round(w*.62),d=Math.min(2,window.devicePixelRatio||1);cv.width=w*d;cv.height=h*d;cv.style.width=w+'px';cv.style.height=h+'px';const x=cv.getContext('2d');x.scale(d,d);drawPart(x,w,h,c,k,l);
 const u=Object.assign({},own?ups(c.id):{});u[k]=l;$('crpcar').appendChild(thumb(c,paint(c),300,110,u,own?visOf(c.id).eq:{}));
 el.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{PV.l=+b.dataset.l;partScr(el)});
 const bb=$('crbuy');if(bb)bb.onclick=()=>{if(buyPart(c,k)){PV.l=Math.min(MAXL,l+1);partScr(el)}}}

/* ---------- visual: pintura, aerofólio, bodykit, rodas... ---------- */
let VP=null;
function paintScr(el){stopEng();const c=car(),vo=visOf(c.id);if(!VP||VP.id!==c.id)VP={id:c.id,eq:Object.assign({},vo.eq),col:paint(c)};
 const owned=(k,i)=>!i||(vo.own[k]||[]).includes(i);
 const pend=VIS.filter(v=>(VP.eq[v.k]|0)!==(vo.eq[v.k]|0)&&!owned(v.k,VP.eq[v.k]|0)),cost=pend.reduce((a,v)=>a+visCost(c,v,VP.eq[v.k]|0),0)+(VP.col!==paint(c)&&VP.col!==c.c?PAINT_COST:0);
 el.innerHTML=`<div class="crhd"><button id="crbk">‹ Garagem</button><h3>Visual · ${esc(c.n)}</h3></div>
 <div class="crcard crstick"><div class="cv" id="crpv"></div>${cost||VP.col!==paint(c)?`<div class="crrow"><span class="sp">${cost?'Total das mudanças: <b>'+mny(cost)+'</b>':'Cor de fábrica: grátis'}</span><button class="crbtn alt" id="crvx">Desfazer</button><button class="crbtn" id="crvok" ${S.coins<cost?'disabled':''}>${cost?'Comprar':'Aplicar'}</button></div>`:''}</div>
 <div class="crcard"><h4>Pintura</h4><p>${mny(PAINT_COST)} por cor. A de fábrica é grátis.</p><div class="crpal" id="crpal"></div></div>
 <div class="crl" id="crvl" style="margin-top:12px"></div>`;
 $('crbk').onclick=()=>{VP=null;go('home')};const pv=$('crpv');pv.appendChild(thumb(c,VP.col,320,120,ups(c.id),VP.eq));
 const pal=$('crpal');[c.c,...PAINTS.filter(x=>x!==c.c)].forEach((col,i)=>{const b=document.createElement('button');b.style.background=col;b.setAttribute('aria-label',i?'Cor '+col:'Cor de fábrica');if(VP.col===col)b.className='on';b.onclick=()=>{VP.col=col;paintScr(el)};pal.appendChild(b)});
 const vl=$('crvl');VIS.forEach(v=>{const d=document.createElement('div');d.className='crcard';const ce=VP.eq[v.k]|0;
  d.innerHTML=`<h4>${v.n}</h4><div class="crchips">${v.o.map((n,i)=>`<button data-i="${i}" class="${i===ce?'on':''}">${v.sw&&i?'<i class="crsw" style="background:'+v.sw(i)+'"></i>':''}${esc(n)}<small>${owned(v.k,i)?(i===(vo.eq[v.k]|0)?'em uso':'seu'):fmt(visCost(c,v,i))}</small></button>`).join('')}</div>`;
  d.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{VP.eq[v.k]=+b.dataset.i;paintScr(el)});vl.appendChild(d)});
 const ok=$('crvok');if(ok)ok.onclick=()=>{if(cost&&!pay(cost))return;pend.forEach(v=>{(vo.own[v.k]=vo.own[v.k]||[]).push(VP.eq[v.k]|0)});vo.eq=Object.assign({},VP.eq);if(VP.col===c.c)delete C.paint[c.id];else C.paint[c.id]=VP.col;api.save();api.toast('Visual aplicado!');VP=null;paintScr(el)};
 const ux=$('crvx');if(ux)ux.onclick=()=>{VP=null;paintScr(el)}}

/* ---------- fases ---------- */
function stagesScr(el){stopEng();buildStages();el.innerHTML=`<div class="crhd"><button id="crbk">‹ Garagem</button><h3>Fases</h3></div><p class="note" style="margin:0 0 12px">Cada 5 fases tem um chefe (★) e um lugar novo. Fase vencida pode ser repetida quantas vezes quiser e paga 25% do prêmio: ótimo para juntar dólares para peças.</p><div id="crsd" style="margin-bottom:14px"></div><div class="crst2" id="crsg"></div>`;
 $('crbk').onclick=()=>go('home');const g=$('crsg');const show=s=>{const st=STAGES[s-1],won=s<C.stage;const P=spec(st.c,allUp(st.L));P.hp*=st.m;
  $('crsd').innerHTML=`<div class="crcard"><div class="crriv"><div class="crav" style="background:${st.c.c}">${esc(st.n.split(' ').map(w=>w[0]).slice(0,2).join(''))}</div><div><h4>${boss(s)?'Chefe · ':''}${esc(st.n)}</h4><p>Fase ${s} · ${esc(st.v.n)}</p></div></div>
  <div class="cv"></div><div class="crspec"><span>${esc(st.c.n)}</span><span>${fmt(P.hp)} cv</span><span>peças nível ${st.L}</span><span>habilidade ${Math.round(st.sk*100)}%</span><span>prêmio ${fmt(won?rep(st):st.prize)}</span></div>
  <button class="crbtn" id="crgo2" ${s>C.stage?'disabled':''}>${s>C.stage?'Vença a fase '+(s-1)+' primeiro':won?'Correr de novo':'Correr'}</button></div>`;
  $('crsd').querySelector('.cv').appendChild(thumb(st.c,rivalCol(st,paint(car())),300,110,allUp(st.L),rivalVis(st)));const b=$('crgo2');if(b&&s<=C.stage)b.onclick=()=>startRace(s)};
 for(let s=1;s<=NST;s++){const b=document.createElement('button');b.className='crstg'+(s<C.stage?' crok':s===C.stage?' crnx':' crlk')+(boss(s)?' crbs':'');b.textContent=s;b.onclick=()=>{show(s);const d=$('crsd');if(d&&d.scrollIntoView)d.scrollIntoView({behavior:'smooth',block:'start'})};g.appendChild(b)}
 show(Math.min(NST,C.stage))}
const allUp=L=>{const u={};PARTS.forEach(p=>u[p.k]=L);return u};

/* ================= CORRIDA ================= */
let R=null;
function startRace(s){buildStages();stopEng();R={s,st:STAGES[s-1]};scr='race';render();toTop()}
function raceScr(el){const st=R.st,c=car(),up=ups(c.id);
 el.innerHTML=`<div class="crrace" id="crrace"><canvas id="crcv"></canvas><button class="crx" id="crq">✕ Sair</button>${muteBtn()}
 <div class="crctl"><button class="crsh" id="crshift">EMBRE-<br>AGEM</button><button class="crnos" id="crnos">NITRO</button><button class="crdn" id="crdn">▼<br>REDUZ</button><button class="crgas" id="crgas">ACELE-<br>RADOR</button></div></div>`;
 const P=spec(c,up),BP=spec(st.c,st.up||allUp(st.L));BP.T*=st.m;BP.hp*=st.m;P.dist=BP.dist=R.dist||DIST;if(R.mode==='cop')BP.dist=1e6;const me=racer(P),bot=racer(BP);if(R.start)bot.pos=R.start;const lw=bestLaunch(P),bl=bestLaunch(BP);
 const ai={rt:R.mode==='cop'?.9:lerp(.55,.17,st.sk)+Math.random()*.12*(1-st.sk),lr:clamp(bl.lr+(Math.random()-.5)*(1-st.sk)*.5,.3,1),sr:()=>clamp(.95+(Math.random()-.55)*(1-st.sk)*.35,.8,.995),nx:0};ai.nx=ai.sr();
 R=Object.assign(R,{rc:st.col||(R.mode==='cop'?'#111418':rivalCol(st,paint(c))),rv:st.vis||(R.mode==='cop'?{rim:1,rimc:1,light:2}:rivalVis(st)),me,bot,P,BP,lw,ai,ph:'stage',sp:{},post:null,t:0,tree:-1,green:0,thr:0,msg:'',msgT:0,parts:[],marks:[],fin:0,done:0,wa:0,wb:0,ft:0,fls:[],jump:0,cam:0,bi:(!R.mode&&!R.net&&R.s&&boss(R.s))?3.4:0});if(R.net)R.net.begin(R);
 if(R.polc){const PP=spec(R.polc,allUp(3));PP.T*=R.polm||1;PP.hp*=R.polm||1;PP.dist=1e6;R.pol=racer(PP);R.pol.pos=-60;R.wp=0}
 // som
 (async()=>{await Snd.init();if(!Snd.ok||!R||R.me!==me)return;if(gv){gv.set({g:0})}R.vm=gv||Snd.voice();gv=R.vm;R.vb=Snd.voice();if(R.mode==='cop'||R.polc)Snd.siren();if(R.vm){R.vm.set({cfg:sndCfg(c,up),rpm:c.idle,jump:1,g:1,st:0,exh:lvl(up,'exh')});R.vm.vol(.95);R.vm.panTo(0)}if(R.vb){R.vb.set({cfg:sndCfg(st.c,st.up||allUp(st.L)),rpm:st.c.idle,jump:1,g:1,exh:st.up?lvl(st.up,'exh'):st.L});R.vb.vol(.3)}})();
 const gas=$('crgas'),sh=$('crshift'),nb=$('crnos');
 $('crrace').addEventListener('pointerdown',()=>{if(Snd.ctx&&Snd.ctx.state!=='running')Snd.ctx.resume().catch(()=>{});if(Snd.ok&&R&&R.me===me&&!R.vm&&!mute()){R.vm=gv=Snd.voice();if(R.vm){R.vm.set({cfg:sndCfg(c,up),rpm:me.rpm,jump:1,g:1,exh:lvl(up,'exh')});R.vm.vol(.95)}}},true);
 const gd=e=>{e.preventDefault();try{gas.setPointerCapture(e.pointerId)}catch(x){}R.thr=1;gas.classList.add('dn')},gu=()=>{R.thr=0;gas.classList.remove('dn')};
 gas.addEventListener('pointerdown',gd);['pointerup','pointercancel','lostpointercapture'].forEach(v=>gas.addEventListener(v,gu));
 sh.addEventListener('pointerdown',e=>{e.preventDefault();sh.classList.add('dn');doShift()});['pointerup','pointercancel','pointerleave'].forEach(v=>sh.addEventListener(v,()=>sh.classList.remove('dn')));
 nb.addEventListener('pointerdown',e=>{e.preventDefault();doNos()});
 const dn=$('crdn');dn.addEventListener('pointerdown',e=>{e.preventDefault();doDown()});dn.addEventListener('contextmenu',e=>e.preventDefault());
 [gas,sh,nb].forEach(b=>b.addEventListener('contextmenu',e=>e.preventDefault()));
 nb.hidden=!P.nc;nb.innerHTML='NITRO<br>×'+P.nc;
 $('crq').onclick=()=>{if(R&&R.ph!=='res'){if(R.mode&&R.done)return;const ab=!!R.mode;killRace();if(ab)abandon();go('home')}};
 let last=performance.now();const loop=t=>{const dt=Math.min(.05,(t-last)/1000);last=t;if(!R||R.me!==me)return;tickRace(dt);drawRace(t/1000);raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop)}
const say=(m,col)=>{R.msg=m;R.msgC=col||'#fff';R.msgT=1.4};
function doShift(){if(!R)return;const me=R.me;
 if(me.st==='pre'){if(R.ph==='stage'||R.ph==='tree'){if(R.ph==='tree'&&R.green){launchR(me,R.t-R.green);const q=me.rpm/R.P.red;const ok=q>=R.lw.lo-.02&&q<=R.lw.hi+.02;say(me.rt<.25?'Reação incrível! '+(me.rt*1000|0)+' ms':(ok?'Boa largada':q>R.lw.hi?'Giro alto: vai patinar!':'Giro baixo: o carro afogou'),ok?'#5ee87a':'#ffd23f');const b=$('crshift');if(b){b.classList.remove('crgreen');b.innerHTML='MARCHA<br>▲'}}
  else if(R.ph==='tree'){if(R.mode==='cop'){launchR(me,0);say('Saiu antes! A polícia vem atrás.','#ffd23f');return}R.jump=1;me.st='out';say('Queimou a largada!','#ff6b6b');endRace(false,'Você soltou antes do verde.')}}return}
 const k=shiftR(me);if(k){say(k==='Perfeita!'?'TROCA PERFEITA!':k==='Tarde'?'TROCA NO LIMITADOR!':k==='Cedo'?'Trocou cedo':'Boa troca',k==='Perfeita!'?'#60a5fa':k==='Boa'?'#5ee87a':k==='Tarde'?'#f97316':'#ffd23f');if(k==='Perfeita!')R.zk=Math.max(R.zk||0,.45);else if(k==='Tarde')R.zk=Math.max(R.zk||0,.8);if(R.vm)R.vm.set({clunk:1,brap:(R.P.shift<.25||lvl(ups(car().id),'gbx')>=3)?3:(R.P.exh>=1?2:1),bov:me.boost>.4?1:0})}}
function doDown(){if(!R)return;const k=downR(R.me);if(!k)return;say((k==='alto'?'Reduziu no talo! ':'Reduziu para a ')+(k==='alto'?(R.me.gi+1)+'ª':(R.me.gi+1)+'ª'),k==='alto'?'#ff8a3d':'#ffd23f');
 const vm=R.vm;if(vm){vm.set({clunk:1,brap:k==='alto'?6:4});[160,330,520,760].forEach((t,i)=>setTimeout(()=>{if(R&&R.vm===vm)vm.set({brap:k==='alto'?3:2-(i>1)})},t))}}
function doNos(){if(!R)return;if(nosR(R.me)){say('NITRO!','#60a5fa');const b=$('crnos');if(b){b.classList.add('on');b.innerHTML='NITRO<br>×'+R.me.nl}}}
addEventListener('keydown',e=>{if(!R||scr!=='race'||!raf)return;const k=e.key.toLowerCase();if(k==='arrowup'||k==='w'){e.preventDefault();R.thr=1;const g=$('crgas');if(g)g.classList.add('dn')}else if((k===' '||k==='arrowright'||k==='d')&&!e.repeat){e.preventDefault();doShift()}else if((k==='n'||k==='shift')&&!e.repeat){doNos()}else if((k==='arrowdown'||k==='s'||k==='arrowleft'||k==='a')&&!e.repeat){e.preventDefault();doDown()}});
addEventListener('keyup',e=>{if(!R)return;const k=e.key.toLowerCase();if(k==='arrowup'||k==='w'){R.thr=0;const g=$('crgas');if(g)g.classList.remove('dn')}});
const CUTM=['CORTOU!','NO LIMITADOR!','ESTOUROU O GIRO!','BATEU NO CORTE!','NO TALO!','PISOU FUNDO!'];
function tickRace(dt){if(R.net)R.net.pre(R,dt);else R.t+=dt;const me=R.me,bot=R.bot,P=R.P,ai=R.ai;if(R.msgT>0)R.msgT-=dt;
 if(R.zk>0)R.zk=Math.max(0,R.zk-dt*2.6);
 if(me.st==='go'&&!me.fin){const ct=me.cut?1:0;if(ct&&!R.cutP&&R.t-(R.cutAt==null?-9:R.cutAt)>.9){R.cutAt=R.t;R.cutN=(R.cutN||0)+1;R.zk=1;say(CUTM[(R.cutN-1)%CUTM.length],R.cutN%2?'#ff5a36':'#ffb020')}R.cutP=ct}
 // árvore: pré-estágio, estágio, 3 amarelas, verde
 if(R.ph==='stage'&&R.t>1.6+(R.bi||0)){R.ph='tree';R.treeT=R.net?R.net.treeT:R.t+.8+Math.random()*1.4;R.tree=0}
 if(R.ph==='tree'&&!R.green){const k=Math.floor((R.t-R.treeT)/.5);if(R.t>=R.treeT&&k>R.tree-1&&k<3&&k>=0&&R.tree!==k+1){R.tree=k+1;Snd.beep(660,.09,.05)}if(R.t>=R.treeT+1.5){R.green=R.t;R.tree=4;Snd.beep(1320,.25,.07);const b=$('crshift');if(b&&me.st==='pre'){b.classList.add('crgreen');b.innerHTML='SOLTAR!'}}}
 // bot
if(!R.net){if(bot.st==='pre'){if(R.bi&&R.vb&&!R.biV){R.biV=1;R.vb.vol(.8)}if(R.bi&&R.biV===1&&R.t>R.bi){R.biV=2;R.vb.vol(.3)}if(R.bi&&!R.biS&&R.t>.05){R.biS=1;Snd.beep(70,.6,.12);Snd.beep(55,.9,.1)}
 bot.rpm+=((R.ph==='tree'?BPl():R.bi&&R.t>.6&&R.t<R.bi&&(R.t%.85)<.3?bot.P.red*.82:bot.P.idle)-bot.rpm)*Math.min(1,dt*5);bot.load=R.ph==='tree'?.7:.1;if(R.green&&R.t-R.green>=ai.rt)launchR(bot,ai.rt)}
 else if(bot.st==='go'&&!bot.fin){const q=bot.rpm/bot.P.red;if(!bot.sh&&q>=ai.nx&&bot.gi<bot.P.g.length-1){shiftR(bot);ai.nx=ai.sr();if(R.vb)R.vb.set({clunk:.6,brap:bot.P.shift<.25?2:0,bov:bot.boost>.4?.8:0})}if(bot.gi>=1&&bot.nl>0&&!bot.nt&&Math.random()<dt*2)nosR(bot)}}
 if(R.pol){const pl=R.pol;if(pl.st==='pre'){pl.rpm=pl.P.idle;if(R.green&&R.t-R.green>=1)launchR(pl,1)}else if(pl.st==='go'&&!pl.sh&&pl.rpm/pl.P.red>=.95&&pl.gi<pl.P.g.length-1)shiftR(pl);
  if(!R.done&&!me.fin&&me.st==='go'&&pl.st==='go'&&pl.pos>=me.pos-1)endRace(false,'A polícia encostou em você.');if(Snd.sir)Snd.sir.set(.05/(1+Math.max(0,me.pos-pl.pos)/30))}
 const steps=Math.max(1,Math.round(dt*240)),h=dt/steps;
 for(let i=0;i<steps;i++){stepR(me,h,me.st==='go'&&!me.fin?R.thr:(me.st==='pre'?R.thr:0));if(!R.net)stepR(bot,h,bot.st==='go'&&!bot.fin?1:0);if(R.pol&&R.pol.st==='go')stepR(R.pol,h,1);if(me.bov&&R.vm)R.vm.set({bov:1});if(bot.bov&&R.vb)R.vb.set({bov:.8})}
 if(me.st==='go'&&me.fin){me.v*=Math.pow(.55,dt);
  // depois da chegada: freia e reduz as marchas com "punta-tacco" (aceleradinha a cada reduzida)
  const po=R.post||(R.post={bl:0});if(po.bl>0)po.bl-=dt;else if(me.gi>0&&wheelRpm(me,me.gi)<me.P.red*.45&&me.v>5){me.gi--;po.bl=.17;if(R.vm)R.vm.set({clunk:.75})}
  if(po.bl>0){me.load=po.bl>.07?.9:0;me.rpm=Math.max(me.rpm,wheelRpm(me,me.gi)*(1+po.bl*.6))}}if(bot.fin)bot.v*=Math.pow(.6,dt);
 if(me.st==='pre'&&R.ph==='tree'&&R.green&&R.t-R.green>2.5&&!R.done){me.st='out';endRace(false,'Você não largou a tempo.')}
 // som
 const dx=bot.pos-me.pos;
 // parciais: aviso a cada trecho (201, 402, 603 m) com a diferença para o rival
 if(me.st==='go'&&!me.fin&&R.mode!=='cop'){const sp=R.sp||(R.sp={});[201,402,603].forEach(m=>{if(!sp[m]&&me.pos>=m){sp[m]=me.t;const bt=bot.pos>=m?(bot.rt+(sp['b'+m]||bot.t)):0,mt=me.rt+me.t;const d=bt?mt-bt:-(bot.pos<m?1:0);say(m+' m · '+mt.toFixed(2).replace('.',',')+' s'+(bt?(d<=0?'  ▲ '+(-d).toFixed(2).replace('.',','):'  ▼ '+d.toFixed(2).replace('.',',')):'  ▲ na frente'),d<=0?'#5ee87a':'#ff6b6b')}if(!sp['b'+m]&&bot.pos>=m)sp['b'+m]=bot.t})}
 if(me.eng){me.eng=0;if(R.vm)R.vm.set({clunk:.55})}if(bot.eng){bot.eng=0;if(R.vb)R.vb.set({clunk:.4})}
 if(R.vm)R.vm.set({rpm:me.rpm,ld:me.st==='out'?0:me.load,cut:me.cut,sq:me.spin*(me.v>.5||me.st==='go'?1:0),nos:me.nt>0?1:0,bst:me.boost});
 if(R.vb){R.vb.set({rpm:bot.rpm,ld:bot.load,cut:bot.cut,sq:bot.spin*.7,nos:bot.nt>0?1:0,bst:bot.boost});R.vb.vol(.55/(1+Math.abs(dx)/12));R.vb.panTo(dx/25)}
 // partículas
 [[me,0],[bot,1]].forEach(([r,ln])=>{if(r.spin>.15&&r.st==='go'&&Math.random()<r.spin*1.6)R.parts.push({x:r.pos-3.6+Math.random()*.4,ln,y:0,vx:r.v*.2+Math.random()*2,vy:.5+Math.random(),r:.35,a:.55,k:'s'});
  if(r.nt>0&&Math.random()<.8)R.fls.push({x:r.pos-4.5,ln,a:1,blue:1});else if((r.cut||r.lift&&!r.fin)&&r.P.exh>=1&&Math.random()<.08)R.fls.push({x:r.pos-4.5,ln,a:1})});
 R.parts=R.parts.filter(p=>(p.a-=dt*.45)>0);R.parts.forEach(p=>{p.x+=p.vx*dt*.2;p.y+=p.vy*dt;p.r+=dt*1.6});R.fls=R.fls.filter(f=>(f.a-=dt*9)>0);
 if(R.mode==='cop'){if(Snd.sir)Snd.sir.set(.05/(1+Math.max(0,me.pos-bot.pos)/30));
  if(!R.done&&R.green&&bot.st==='go'&&bot.pos>=me.pos-1&&!me.fin){bot.v=me.v=Math.min(bot.v,me.v);endRace(false,'A viatura encostou em você.')}
  if(!R.done&&me.fin)endRace(true);
  if(me.st==='pre'&&R.green&&R.t-R.green>1.2&&!R.done){me.st='out';endRace(false,'Você ficou parado e a polícia chegou.')}
  return}
if(R.net){R.net.post(R);R.net.end(R);return}
 if(!R.done&&me.fin&&bot.fin)endRace(me.fin+me.rt<=bot.fin+bot.rt);
 if(!R.done&&(me.fin||bot.fin)){const a=me.fin?me.fin+me.rt:0,b=bot.fin?bot.fin+bot.rt:0;if(me.fin&&!bot.fin&&R.t-R.green>a+.01)endRace(true);else if(bot.fin&&!me.fin&&R.t-R.green>b+.01)endRace(false)}}
const BPl=()=>R.bot.P.red*R.ai.lr;
/* força do rival (multiplicador de torque) para ele fazer um tempo alvo na distância dada */
function tuneM(c,L,dist,target){let lo=.06,hi=3;for(let i=0;i<16;i++){const m=(lo+hi)/2,P=spec(c,allUp(L));P.T*=m;P.dist=dist;if(simRun(P,{lr:P.red*.62,sr:.94}).et>target)lo=m;else hi=m}return(lo+hi)/2}
const myET=(dist)=>{const c=car(),P=spec(c,ups(c.id));P.dist=dist;const b=bestLaunch(P,.1);return simRun(P,{lr:P.red*b.lr,sr:.95}).et};
const avgLvl=id=>{const u=ups(id);return Math.round(PARTS.reduce((a,p)=>a+lvl(u,p.k),0)/PARTS.length)};
/* valendo a chave: três desafiantes com carros que você ainda não tem */
let PK=null;
function pinkOffers(){const c=car(),mine=etOf0(c,ups(c.id)),L=avgLvl(c.id);const pool=CARS.filter(x=>!C.own.includes(x.id));
 const sc=pool.map(x=>({x,d:Math.abs(etOf(x,Math.min(5,L)).et-mine)})).sort((a,b)=>a.d-b.d).slice(0,6);const out=[];
 while(out.length<3&&sc.length){const k=Math.floor(Math.random()*Math.min(sc.length,4));out.push(sc.splice(k,1)[0].x)}
 return out.map((x,i)=>{const rl=clamp(L+(i-1),0,5),tg=mine*(1.005+Math.random()*.035);return{c:x,L:rl,m:tuneM(x,rl,DIST,tg-.3),n:RIV[(x.i*7+i*3)%RIV.length]}})}
function pinkScr(el){stopEng();const c=car();if(!PK){el.innerHTML='<div class="crhd"><h3>Valendo a chave</h3></div><p class="note">Procurando desafiantes à sua altura…</p>';PK={offers:[],sel:-1,load:1};setTimeout(()=>{if(scr!=='pink'||!PK||!PK.load)return;PK.offers=pinkOffers();PK.load=0;render()},60);return}if(PK.load)return;
 const can=C.own.length>=2;
 el.innerHTML=`<div class="crhd"><button id="crbk">‹ Garagem</button><h3>Valendo a chave</h3></div>
 <p class="note" style="margin:0 0 12px">Corrida de meia milha. <b>Ganhou, leva o carro do rival</b> (com as peças dele). <b>Perdeu, entrega o seu ${esc(c.n)}</b> com tudo que tem nele. Os rivais escolhem carros do mesmo nível do seu.</p>
 ${can?'':'<div class="crcard"><h4>Você precisa de pelo menos 2 carros</h4><p>Ninguém aposta o único carro da garagem. Compre outro carro na Concessionária para liberar.</p></div>'}
 <div class="crl" id="crpk"></div><div class="crrow" style="margin-top:12px"><button class="crbtn alt" id="crpkr">Outros desafiantes</button></div>`;
 $('crbk').onclick=()=>{PK=null;go('home')};$('crpkr').onclick=()=>{PK=null;pinkScr(el)};
 const l=$('crpk');PK.offers.forEach((o,i)=>{const d=document.createElement('div');d.className='crcard';const sel=PK.sel===i;
  d.innerHTML=`<div class="cv"></div><h4>${esc(o.n)} · ${esc(o.c.n)}</h4><p>${esc(o.c.ds)} · peças nível ${o.L} · vale ${mny(o.c.p)} + peças</p><div class="crrow"><span class="sp"></span>${!can?'':sel?`<button class="crbtn alt" data-x>Cancelar</button><button class="crbtn" data-go>Apostar meu ${esc(c.n)}</button>`:`<button class="crbtn" data-s>Desafiar</button>`}</div>`;
  d.querySelector('.cv').appendChild(thumb(o.c,o.c.c,300,110,allUp(o.L),{fin:1+i,rim:(i*2+1)%6,wing:o.L>=3?2:0,kit:o.L>=2?1:0}));
  const b=d.querySelector('[data-s]');if(b)b.onclick=()=>{PK.sel=i;pinkScr(el)};const x=d.querySelector('[data-x]');if(x)x.onclick=()=>{PK.sel=-1;pinkScr(el)};
  const g=d.querySelector('[data-go]');if(g)g.onclick=()=>{const st={s:12+o.c.i,n:o.n,c:o.c,L:o.L,m:o.m,sk:.9,v:VENUES[(o.c.i)%VENUES.length],prize:0};PK=null;startMode('pink',st,{bet:c.id})};
  l.appendChild(d)})}
/* fuga da polícia: uma milha com a viatura saindo 60 m atrás e um pouco depois do verde */
function copStart(){const heat=C.heat=clamp(C.heat||1,1,5);const dist=1609,me=myET(dist);const pc=CBY.rel||CARS[CARS.length-1];
 const tgt=me*(1.04-heat*.007)-.7;const m=tuneM(pc,3,dist+60,tgt);const st={s:5*heat,n:'Polícia',c:pc,L:3,m,sk:.95,v:VENUES[(heat+2)%VENUES.length],prize:0};
 startMode('cop',st,{dist,heat,start:-60})}
function startMode(mode,st,o){buildStages();stopEng();R=Object.assign({s:0,st,mode,dist:o.dist||DIST},o);C.pend={mode,bet:o.bet,heat:o.heat||C.heat||1,opp:st.n};api.save();scr='race';render();toTop()}
const rivalCol=(st,mine)=>{let col=st.c.c;if(col===mine)col=PAINTS[(st.s*7)%PAINTS.length];if(col===mine)col=PAINTS[(st.s*7+3)%PAINTS.length];return col};
function endRace(win,why){if(R.done)return;R.done=1;R.win=win;R.why=why||'';R.endT=R.t;setTimeout(()=>{if(R&&R.done)showRes()},win||why?1300:1100)}
function showRes(){if(!R||R.ph==='res')return;if(R.mode)return showModeRes();R.ph='res';const me=R.me,bot=R.bot,st=R.st,first=R.s>=C.stage;let prize=0;
 C.races=(C.races||0)+1;if(R.win){C.wins++;prize=first?st.prize:rep(st);if(first){C.stage=R.s+1;addResp(8+R.s*2+(boss(R.s)?40:0))}else addResp(2)}else prize=me.st==='out'?0:5;
 const c=car(),et=me.fin?me.fin:0;if(et){C.best[c.id]=Math.min(C.best[c.id]||99,et)}if(prize)gain(prize);api.save();
 const tr=(a,b,c)=>`<span>${a}</span><b>${b}</b><b>${c}</b>`;const v=x=>x?fmt(x*3.6)+' km/h':'—',T=x=>x?sec(x):'—';
 const box=document.createElement('div');box.className='crres';box.innerHTML=`<div class="crbox"><h3 class="${R.win?'w':'l'}">${R.win?'VITÓRIA!':'DERROTA'}</h3>${R.why?`<p style="margin:0;text-align:center;opacity:.8">${esc(R.why)}</p>`:''}
 <div class="crtab"><span class="h"></span><b class="h">Você</b><b class="h">${esc(st.n.split(' ')[0])}</b>${tr('Reação',me.st!=='out'?(me.rt*1000|0)+' ms':'—',(bot.rt*1000|0)+' ms')}${tr('18 m (60 pés)',T(me.ft),T(bot.ft))}${tr('201 m',T(me.ht),T(bot.ht))}${tr('402 m',T(me.qt),T(bot.qt))}${tr('804 m',me.fin?T(me.fin):'faltou '+Math.max(1,Math.round(DIST-me.pos))+' m',bot.fin?T(bot.fin):'faltou '+Math.max(1,Math.round(DIST-bot.pos))+' m')}${tr('Velocidade final',v(me.top),v(bot.top))}</div>
 ${prize?`<div class="crprize">+${mny(prize)}</div>`:''}${R.win&&first&&R.s===NST?'<div class="crprize">Você é a nova Lenda do Asfalto!</div>':''}
 ${!R.win&&!R.why?`<p style="margin:0;font-size:13px;opacity:.8;text-align:center">Dica: ${tip()}</p>`:''}
 <div class="crrow">${R.win&&R.s<NST?`<button class="crbtn" data-nx>Próxima fase</button>`:''}<button class="crbtn ${R.win?'alt':''}" data-again>Correr de novo</button><span class="sp"></span><button class="crbtn alt" data-gar>Garagem</button></div></div>`;
 $('crrace').appendChild(box);
 const nx=box.querySelector('[data-nx]');if(nx)nx.onclick=()=>{const ns=R?R.s+1:C.stage;killRace();startRace(Math.min(NST,ns))};
 box.querySelector('[data-again]').onclick=()=>{const s=R.s;killRace();startRace(s)};box.querySelector('[data-gar]').onclick=()=>{killRace();go('home')}}
/* derrotas dos modos (usadas no resultado e no abandono) */
function copFine(heat){const fine=Math.min(S.coins,Math.round((40+heat*30)/5)*5);if(fine)S.coins-=fine;if(api&&api.coins)api.coins();C.heat=1;return 'Multa de '+mny(fine)+' e o nível da polícia volta para 1.'}
function loseKey(id,opp){if(C.own.length>1&&C.own.includes(id)){C.own=C.own.filter(x=>x!==id);delete C.up[id];delete C.vis[id];delete C.paint[id];if(C.cur===id)C.cur=C.own[0]}return (CBY[id]?CBY[id].n:'Seu carro')+' agora é de '+String(opp||'o rival').split(' ')[0]+'.'}
/* abandono: quem aposta a chave e sai perde o carro; quem foge da polícia e sai leva multa */
const ZOA={pink:['Arregou! Saiu correndo a pé e deixou a chave na mão do rival.','Amarelou na hora H. O rival agradece o carro novo.','Pediu pra sair? A chave ficou. Volta quando tiver coragem.','Abandonou o racha... o rival já está tirando foto com o seu carro.'],
 cop:['Desligou o carro no meio da fuga? A viatura só encostou e escreveu a multa.','Fugiu da corrida mas não fugiu da multa.','Achou que sair do jogo apagava a placa? A polícia anotou.','Encostou e se entregou. O guarda até riu.']};
function abandon(){const p=C.pend;delete C.pend;if(!p)return;let h,msg;
 if(p.mode==='cop'){h='ARREGOU!';msg=copFine(p.heat||1)}else if(p.mode==='car'){h='ARREGOU!';addResp(-10);msg='Você largou a corrida da carreira. A cidade comentou: -10 de respeito.'}else if(p.mode==='net'&&!p.bet){h='ARREGOU!';msg='As '+mny(p.coins||0)+' apostadas ficaram com '+String(p.opp||'o rival').split(' ')[0]+'.'}else{h='ARREGOU!';msg=loseKey(p.bet,p.opp)}
 C.races=(C.races||0)+1;const z=ZOA[p.mode==='cop'?'cop':'pink'];C.shame={h,z:z[Math.floor(Math.random()*z.length)],msg};if(api&&api.save)api.save()}
function showShame(el){const sh=C.shame;if(!sh)return;delete C.shame;if(api&&api.save)api.save();const box=document.createElement('div');box.className='crres crshame';
 box.innerHTML=`<div class="crbox"><div style="font-size:44px;text-align:center">🐔</div><h3 class="l">${esc(sh.h)}</h3><p style="margin:0;text-align:center;font-weight:800">${esc(sh.z)}</p><p style="margin:0;text-align:center;opacity:.85">${esc(sh.msg)}</p><div class="crrow"><span class="sp"></span><button class="crbtn" data-ok>Tá bom, fui fraco</button><span class="sp"></span></div></div>`;
 el.appendChild(box);box.querySelector('[data-ok]').onclick=()=>box.remove()}
function showModeRes(){delete C.pend;R.ph='res';if(R.mode==='car'&&window.RachaCareer){C.races=(C.races||0)+1;api.save();return window.RachaCareer.finish(R)}const me=R.me,st=R.st,c=car();let h,msg='',pz=0;C.races=(C.races||0)+1;
 if(R.mode==='cop'){if(R.win){pz=Math.round((60+R.heat*45)*(1+c.i*.04)/5)*5;C.heat=Math.min(5,(C.heat||1)+1);C.esc=(C.esc||0)+1;h='ESCAPOU!';msg='Você sumiu na madrugada. Recompensa da fuga: +'+mny(pz)+'. A polícia agora vai mais forte (nível '+C.heat+').'}
  else{h='PRESO!';msg=(R.why?R.why+' ':'')+copFine(R.heat)}}
 else if(R.mode==='net'){const o=R.net.result(R);h=o.h;msg=o.msg}
 else{if(R.win){C.wins++;if(!C.own.includes(st.c.id))C.own.push(st.c.id);C.up[st.c.id]=allUp(st.L);C.vis[st.c.id]={eq:Object.assign({},R.rv),own:{}};h='O CARRO É SEU!';msg=st.c.n+' entrou na sua garagem com as peças nível '+st.L+'.'}
  else{h='PERDEU A CHAVE';msg=(R.why?R.why+' ':'')+loseKey(R.bet,st.n)}}
 if(pz)gain(pz);if(R.win)addResp(R.mode==='cop'?20+R.heat*6:45);else if(R.mode==='pink')addResp(-20);api.save();
 const box=document.createElement('div');box.className='crres';box.innerHTML=`<div class="crbox"><h3 class="${R.win?'w':'l'}">${h}</h3><p style="margin:0;text-align:center">${esc(msg)}</p>
 ${me.fin?`<p style="margin:0;text-align:center;opacity:.8">Seu tempo: ${sec(me.fin)} · ${fmt(me.top*3.6)} km/h</p>`:''}
 <div class="crrow"><button class="crbtn" data-again>${R.mode==='cop'?'Fugir de novo':R.mode==='net'?'Revanche':'Outro desafio'}</button><span class="sp"></span><button class="crbtn alt" data-gar>Garagem</button></div></div>`;
 $('crrace').appendChild(box);const mode=R.mode;
 box.querySelector('[data-again]').onclick=()=>{killRace();if(mode==='cop')copStart();else if(mode==='net')window.RachaNet.again();else go('pink')};box.querySelector('[data-gar]').onclick=()=>{killRace();go(mode==='net'?'net':'home')}}
function tip(){const me=R.me,P=R.P;if(me.ft>2.6)return 'a largada foi fraca. Segure o giro dentro da faixa verde do conta-giros e solte no verde.';if(me.rt>.4)return 'solte a embreagem assim que acender o verde.';return P.nc?'use o nitro a partir da 2ª marcha e troque quando as luzes ficarem azuis.':'melhore o carro em Peças (motor, pneus e câmbio ajudam muito) ou compre um carro mais forte.'}
function killRace(){if(!R)return;const s=R.s;if(R.net&&R.net.kill)R.net.kill(R);if(Snd.sir)Snd.sir.kill();if(R.vb)R.vb.kill();if(R.vm){R.vm.set({g:0,sq:0,nos:0})}R=null;cancelAnimationFrame(raf);raf=0;return s}

/* ---------- desenho da corrida ---------- */
let bgSeed=null;
function drawRace(T){const cv=$('crcv');if(!cv||!R)return;const d=Math.min(2,window.devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
 if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
 const x=cv.getContext('2d');x.setTransform(d,0,0,d,0,0);const V=R.st.v,me=R.me,bot=R.bot,c=car();
 const zk=R.zk||0;x.save();if(zk>0){const kk=1+.14*zk*zk*(3-2*zk>1?1:1),px=w*.64,py=h*.58;x.translate(px,py);x.scale(kk,kk);x.translate(-px,-py)}
 const L=4.5,cl=Math.min(w*.44,h*.3,300),ppm=cl/L;
 const gap=Math.max(0,bot.pos-me.pos);const want=clamp(Math.min(1-.25*clamp(me.v/70,0,1),(w*.3)/(gap*ppm+1)),.42,1);R.zm=R.zm?R.zm+(want-R.zm)*Math.min(1,(R.lastT?T-R.lastT:0)*2.5):want;const zoom=R.zm;const pp=ppm*zoom;
 const camX=me.pos-(w*.64)/pp;const sx=m=>(m-camX)*pp;
 const ctl=Math.max(150,Math.min(175,h*.26)),laneA=h-ctl-14,roadB=laneA+16,laneB=laneA-cl*.44,top=laneB-cl*.36;
 const dT=R.lastT?Math.min(.05,T-R.lastT):0;R.lastT=T;
 // céu
 const sk=x.createLinearGradient(0,0,0,top);sk.addColorStop(0,V.sky[0]);sk.addColorStop(.6,V.sky[1]);sk.addColorStop(1,V.sky[2]);x.fillStyle=sk;x.fillRect(0,0,w,top+2);
 const night=V.sky[2]<'#9';
 if(night){x.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<40;i++){const px=((i*97.3-camX*pp*.02)%w+w)%w,py=(i*53.7)%(top*.7);x.fillRect(px,py,1.3,1.3)}x.fillStyle='#f4efd6';x.beginPath();x.arc(w*.82,top*.22,Math.min(18,w*.04),0,7);x.fill()}
 else{x.fillStyle='rgba(255,240,200,.85)';x.beginPath();x.arc(w*.8,top*.55,Math.min(26,w*.06),0,7);x.fill()}
 // prédios (paralaxe)
 [[.12,V.far,.55,1],[.3,V.bld,.85,2]].forEach(([f,col,hm,sd])=>{const off=camX*pp*f;const bw=46;const i0=Math.floor(off/bw)-1;for(let i=i0;i<i0+w/bw+3;i++){const r=hash(i*7+sd),bh=top*(.25+r*.6)*hm,bx=i*bw-off;x.fillStyle=col;x.fillRect(bx,top-bh,bw-4,bh);
   if(sd===2){x.fillStyle=V.win;let ry=0;for(let yy=top-bh+6;yy<top-6;yy+=9,ry++)for(let cx2=0;cx2<4;cx2++)if(hash(i*131+ry*7+cx2*3)>.55){x.globalAlpha=.5+.4*hash(i+ry);x.fillRect(bx+5+cx2*9,yy,4,5)}x.globalAlpha=1}}});
 // muro e público
 x.fillStyle='#1a1c22';x.fillRect(0,top-6,w,10);
 // estrada
 const rg=x.createLinearGradient(0,top,0,roadB);rg.addColorStop(0,shade(V.road,.08));rg.addColorStop(1,V.road);x.fillStyle=rg;x.fillRect(0,top+4,w,roadB-top);
 x.fillStyle='#0b0c10';x.fillRect(0,roadB,w,h-roadB);
 // faixas
 x.fillStyle='rgba(255,255,255,.75)';const dash=6;for(let m=Math.floor(camX/dash)*dash;m<camX+w/pp+dash;m+=dash){if(Math.floor(m/dash)%2)continue;x.fillRect(sx(m),(laneB+laneA)/2-14,3*pp,3)}
 x.fillStyle='#ffd23f';x.fillRect(0,top+8,w,2);x.fillRect(0,roadB-4,w,3);
 // postes com luz
 for(let m=Math.floor(camX/25)*25;m<camX+w/pp+25;m+=25){const px=sx(m);x.fillStyle='#2b2f38';x.fillRect(px-2,top-h*.22,4,h*.22+8);x.fillRect(px-2,top-h*.22,26,3);const lg=x.createRadialGradient(px+22,top-h*.21,1,px+22,top+h*.1,h*.35);lg.addColorStop(0,V.lamp+'cc');lg.addColorStop(1,V.lamp+'00');x.fillStyle=lg;x.globalAlpha=night?.55:.18;x.beginPath();x.moveTo(px+22,top-h*.21);x.lineTo(px-60,roadB);x.lineTo(px+110,roadB);x.fill();x.globalAlpha=1;x.fillStyle=V.lamp;x.fillRect(px+16,top-h*.215,12,4)}
 // placas de distância
 for(let m=100;m<RD();m+=100){const px=sx(m);if(px<-60||px>w+60)continue;x.fillStyle='#f4f4f4';x.fillRect(px-20,top-38,40,22);x.fillStyle='#111';x.font='900 12px system-ui';x.textAlign='center';x.fillText(m+' m',px,top-23);x.fillStyle='#555';x.fillRect(px-1,top-16,2,18)}
 // linha de largada e chegada
 const sl=sx(0);if(sl>-40&&sl<w+40){x.fillStyle='#fff';x.fillRect(sl,top+10,4,roadB-top-14)}
 const fl=sx(RD());if(fl>-80&&fl<w+80){for(let i=0;i<14;i++)for(let j=0;j<2;j++){x.fillStyle=(i+j)%2?'#111':'#fff';x.fillRect(fl+j*6,top+10+i*(roadB-top-14)/14,6,(roadB-top-14)/14)}
  x.fillStyle='#d1d5db';x.fillRect(fl-4,top-h*.25,5,h*.25+10);x.fillRect(fl+40,top-h*.25,5,h*.25);x.fillStyle='#e8432e';x.fillRect(fl-6,top-h*.27,54,18);x.fillStyle='#fff';x.font='900 11px system-ui';x.textAlign='center';x.fillText('CHEGADA',fl+21,top-h*.27+13)}
 // fumaça atrás
 drawParts(x,sx,pp,laneB,laneA,0);
 // carros (rival atrás, menor)
 const bs=pp*L*.86,ms=pp*L;
 R.wb+=bot.v/.31*dT*(bot.spin>.3?1.4:1);R.wa+=me.v/.31*dT*(me.spin>.3?1.4:1);
 drawFl(x,sx(bot.pos-L),bs,laneB,1);drawCar(x,R.st.c,R.rc,sx(bot.pos-L),laneB,bs,{wa:R.wb,up:allUp(R.st.L),vis:R.rv,night,num:R.mode?0:R.s,police:R.mode==='cop',t:T,shake:bot.st==='pre'?Math.sin(T*40)*.6:0});
 if(R.pol){R.wp+=R.pol.v/.31*dT;drawCar(x,R.polc,'#111418',sx(R.pol.pos-L),laneA,ms*.98,{wa:R.wp,up:allUp(3),vis:{rim:1,rimc:1,light:2},night,police:1,t:T})}
 drawFl(x,sx(me.pos-L),ms,laneA,0);drawCar(x,c,paint(c),sx(me.pos-L),laneA,ms,{wa:R.wa,up:ups(c.id),vis:visOf(c.id).eq,night,shake:me.st==='pre'?Math.sin(T*(R.thr?60:30))*(R.thr?1:.5):0,brake:me.fin>0});
 drawParts(x,sx,pp,laneB,laneA,1);
 // linhas de velocidade
 if(me.v>25){x.strokeStyle='rgba(255,255,255,'+clamp((me.v-25)/60,0,.35)+')';x.lineWidth=1.5;for(let i=0;i<10;i++){const yy=top+hash(i+Math.floor(T*20))*(roadB-top),xx=hash(i*3+Math.floor(T*20))*w;x.beginPath();x.moveTo(xx,yy);x.lineTo(xx-40-me.v,yy);x.stroke()}}
 // rival fora da tela
 const bx=sx(bot.pos);if(bx>w+10||bx<-10){const ah=bx>w;x.fillStyle='rgba(0,0,0,.55)';const ax=ah?w-86:8;x.fillRect(ax,laneB-44,78,24);x.fillStyle='#fff';x.font='800 12px system-ui';x.textAlign='center';x.fillText((ah?'▶ ':'◀ ')+Math.abs(bot.pos-me.pos).toFixed(0)+' m',ax+39,laneB-27)}
 if(R.pol&&R.pol.st==='go'&&!R.done){const g=Math.max(0,me.pos-R.pol.pos);x.font='900 14px system-ui';x.textAlign='center';x.fillStyle=g<15?'#ff4d4d':g<35?'#ffd23f':'#5ee87a';x.fillText('Polícia a '+g.toFixed(0)+' m',w/2,78)}
 R.lay={laneA,roadB,ctl};
 x.restore();if(zk>0){const g=x.createRadialGradient(w/2,h/2,Math.min(w,h)*.3,w/2,h/2,Math.max(w,h)*.7);g.addColorStop(0,'rgba(255,90,40,0)');g.addColorStop(1,'rgba(255,90,40,'+(.3*zk)+')');x.fillStyle=g;x.fillRect(0,0,w,h)}
 hud(x,w,h,T);if(R.bi&&R.t<R.bi+.5)bossFx(x,w,h,T)}
/* entrada de chefão: tela escurece, raios, CHEFÃO bate na tela, carro do chefe entra cantando pneu */
function bossFx(x,w,h,T){const t=R.t,bi=R.bi,a=t<bi?Math.min(1,t/.25):Math.max(0,1-(t-bi)/.5),st=R.st,ez=u=>1-Math.pow(1-clamp(u,0,1),3);x.save();x.globalAlpha=a;
 x.fillStyle='rgba(8,0,0,.72)';x.fillRect(0,0,w,h);const g=x.createRadialGradient(w/2,h*.42,10,w/2,h*.42,Math.max(w,h)*.7);g.addColorStop(0,'rgba(255,40,40,.35)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,w,h);
 // raios
 const fl=hash(Math.floor(T*7)+3);if(fl>.72){x.fillStyle='rgba(255,255,255,'+(fl-.72)*.9+')';x.fillRect(0,0,w,h);x.strokeStyle='rgba(220,230,255,.95)';x.lineWidth=3;x.shadowColor='#9ecbff';x.shadowBlur=18;x.beginPath();let bx=w*(.15+hash(Math.floor(T*7))*.7),by=0;x.moveTo(bx,by);while(by<h*.55){bx+=(hash(by+T)-.5)*60;by+=20+hash(bx)*30;x.lineTo(bx,by)}x.stroke();x.shadowBlur=0}
 // faixas de perigo
 const sy=h*.18,off=(T*120)%40;x.save();x.beginPath();x.rect(0,sy,w,26);x.rect(0,h*.62,w,26);x.clip();for(let i=-2;i<w/20+4;i++){x.fillStyle=i%2?'#ffd23f':'#111';x.beginPath();const xx=i*20-off;x.moveTo(xx,sy);x.lineTo(xx+20,sy);x.lineTo(xx+46,sy+26);x.lineTo(xx+26,sy+26);x.fill();x.beginPath();x.moveTo(w-xx,h*.62);x.lineTo(w-xx-20,h*.62);x.lineTo(w-xx-46,h*.62+26);x.lineTo(w-xx-26,h*.62+26);x.fill()}x.restore();
 // CHEFÃO batendo na tela
 const u=clamp(t/.35,0,1),sc=1+(1-ez(u))*2.2,sh=t<.8?(1-t/.8)*10:0;x.save();x.translate(w/2+(Math.random()-.5)*sh,h*.3+(Math.random()-.5)*sh);x.scale(sc,sc);x.textAlign='center';x.textBaseline='middle';
 x.font='900 '+Math.round(Math.min(64,w*.15))+'px system-ui';x.lineWidth=8;x.strokeStyle='#000';x.strokeText('CHEFÃO',0,0);const tg=x.createLinearGradient(0,-30,0,30);tg.addColorStop(0,'#fff6b0');tg.addColorStop(.5,'#ffb300');tg.addColorStop(1,'#ff3d00');x.fillStyle=tg;x.shadowColor='#ff3d00';x.shadowBlur=24+Math.sin(T*12)*10;x.fillText('CHEFÃO',0,0);x.restore();
 // nome e carro
 const nu=ez((t-.45)/.5);x.globalAlpha=a*nu;x.textAlign='center';x.fillStyle='#fff';x.font='900 22px system-ui';x.fillText(st.n,w/2,h*.3+48);x.fillStyle='#ffd23f';x.font='800 13px system-ui';x.fillText(st.c.n+' · Fase '+R.s+' · prêmio '+fmt(st.prize),w/2,h*.3+70);x.globalAlpha=a;
 const s=Math.min(w*.78,280),cu=ez((t-.6)/.9),cx=lerp(w+s*.2,(w-s)/2,cu),gy=h*.6;
 if(t>.6&&cu<.99){for(let i=0;i<10;i++){const r=6+hash(i+Math.floor(T*30))*16;x.fillStyle='rgba(210,210,220,'+(.25*(1-cu))+')';x.beginPath();x.arc(cx+s*(.85+hash(i*7)*.4),gy-r*.5,r,0,7);x.fill()}}
 x.fillStyle='rgba(255,40,40,.35)';x.beginPath();x.ellipse(cx+s/2,gy+2,s*.5,8,0,0,7);x.fill();
 try{drawCar(x,st.c,R.rc,cx,gy,s,{up:st.up||allUp(st.L),vis:R.rv,night:1,shake:(R.bot.rpm>R.bot.P.red*.6?(Math.random()-.5)*1.4:0)})}catch(e){}
 if(t>1.6){x.globalAlpha=a*(.6+.4*Math.sin(T*8));x.fillStyle='#fff';x.font='800 13px system-ui';x.fillText('Prepare a largada…',w/2,h*.62+46)}
 x.restore()}
function drawParts(x,sx,pp,laneB,laneA,front){R.parts.forEach(p=>{if((p.ln===0)!==!!front)return;const gy=p.ln?laneB:laneA,sc=p.ln?.86:1;x.fillStyle='rgba(220,222,228,'+p.a*.6+')';x.beginPath();x.arc(sx(p.x),gy-(p.y+.3)*pp*sc,p.r*pp*sc,0,7);x.fill()})}
function drawFl(x,x0,s,gy,ln){R.fls.forEach(f=>{if(f.ln!==ln)return;const pp=s/4.5,px=x0-s*.02,py=gy-s*.083,len=pp*(f.blue?1.2:.6)*(.6+Math.random()*.6);const g=x.createLinearGradient(px,0,px-len,0);g.addColorStop(0,f.blue?'rgba(180,220,255,'+f.a+')':'rgba(255,230,140,'+f.a+')');g.addColorStop(.5,f.blue?'rgba(80,140,255,'+f.a*.8+')':'rgba(255,120,30,'+f.a*.8+')');g.addColorStop(1,'rgba(255,80,0,0)');x.fillStyle=g;x.beginPath();x.moveTo(px,py-pp*.08);x.lineTo(px-len,py);x.lineTo(px,py+pp*.08);x.fill()})}
const hash=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
function hud(x,w,h,T){const me=R.me,bot=R.bot,P=R.P;
 // progresso
 const pw=w-200,px=100;x.fillStyle='rgba(0,0,0,.5)';x.fillRect(px,14,pw,8);x.fillStyle='#ffd23f';x.fillRect(px,14,pw*clamp(me.pos/RD(),0,1),8);
 const dot=(p,col,yy)=>{x.fillStyle=col;x.beginPath();x.arc(px+pw*clamp(Math.max(0,p)/RD(),0,1),yy,6,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=2;x.stroke()};dot(bot.pos,R.rc,18);dot(me.pos,paint(car()),18);
 x.fillStyle='#fff';x.font='800 11px system-ui';x.textAlign='center';x.fillText((R.mode==='cop'?'Fuga · nível '+R.heat:R.mode==='pink'?'Valendo a chave':R.mode==='net'?'Online · '+R.st.n:R.mode==='car'?'Carreira · '+R.st.n:'Fase '+R.s)+' · '+R.st.v.n+' · '+Math.max(0,RD()-me.pos).toFixed(0)+' m',w/2,38);
 if(R.mode==='cop'&&me.st==='go'&&!R.done){const gap=me.pos-bot.pos;x.font='900 14px system-ui';x.fillStyle=gap<15?'#ff4d4d':gap<35?'#ffd23f':'#5ee87a';x.fillText('Polícia a '+Math.max(0,gap).toFixed(0)+' m',w/2,58)}
 // árvore
 if(R.ph!=='res'&&(!R.green||R.t-R.green<1.2)){const tx=w/2,ty=56;x.fillStyle='rgba(0,0,0,.65)';x.fillRect(tx-34,ty,68,R.tree>=0?118:40);
  const L=(i,on,col)=>{x.fillStyle=on?col:'#2a2d34';x.beginPath();x.arc(tx-14,ty+14+i*21,8,0,7);x.arc(tx+14,ty+14+i*21,8,0,7);x.fill();if(on){x.fillStyle=col.replace(')',',.35)').replace('rgb','rgba');}};
  L(0,true,'#fff7d1');if(R.tree>=0){L(1,R.tree>=1&&R.tree<4,'#ffb020');L(2,R.tree>=2&&R.tree<4,'#ffb020');L(3,R.tree>=3&&R.tree<4,'#ffb020');L(4,R.tree>=4,'#34e06b')}}
 // dica antes da largada
 if(me.st==='pre'&&R.ph!=='res'&&!(R.net&&R.t<0)){x.fillStyle='rgba(0,0,0,.55)';const tw=Math.min(w-20,330);x.fillRect(w/2-tw/2,182,tw,40);x.fillStyle='#fff';x.font='800 12.5px system-ui';x.textAlign='center';x.fillText(R.green?'SOLTE A EMBREAGEM!':'Segure o ACELERADOR com o giro na faixa verde',w/2,198);x.fillText(R.green?'':'e toque na EMBREAGEM quando acender o verde',w/2,215)}
 // mensagem
 if(R.msgT>0){x.globalAlpha=clamp(R.msgT*2,0,1);x.font='900 '+Math.round(Math.min(30,w*.07))+'px system-ui';x.textAlign='center';x.lineWidth=5;x.strokeStyle='rgba(0,0,0,.7)';x.strokeText(R.msg,w/2,h*.36);x.fillStyle=R.msgC;x.fillText(R.msg,w/2,h*.36);x.globalAlpha=1}
 // conta-giros
 const r=Math.min(66,(w-250)/2-6,R.lay?R.lay.ctl*.4:60),cx=w/2+(w<500?6:0),cy=h-r-16;
 x.fillStyle='rgba(8,10,16,.85)';x.beginPath();x.arc(cx,cy,r+8,0,7);x.fill();x.strokeStyle='rgba(255,255,255,.2)';x.lineWidth=2;x.stroke();
 const a0=Math.PI*.75,a1=Math.PI*2.25,ang=q=>a0+(a1-a0)*clamp(q,0,1.05);
 if(me.st==='pre'){x.strokeStyle='#34e06b';x.lineWidth=9;x.beginPath();x.arc(cx,cy,r-4,ang(R.lw.lo),ang(R.lw.hi));x.stroke()}
 x.strokeStyle='#e0231b';x.lineWidth=6;x.beginPath();x.arc(cx,cy,r-3,ang(.9),ang(1));x.stroke();
 const max=Math.ceil(P.red/1000);x.fillStyle='#fff';x.font='700 '+Math.round(r*.16)+'px system-ui';x.textAlign='center';x.textBaseline='middle';
 for(let k=0;k<=max;k++){const q=k*1000/P.red;if(q>1.02)break;const a=ang(q);x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.moveTo(cx+Math.cos(a)*(r-2),cy+Math.sin(a)*(r-2));x.lineTo(cx+Math.cos(a)*(r-10),cy+Math.sin(a)*(r-10));x.stroke();x.fillText(k,cx+Math.cos(a)*(r-20),cy+Math.sin(a)*(r-20))}
 const na=ang(me.rpm/P.red);x.strokeStyle='#ff5a36';x.lineWidth=3;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(na)*(r-6),cy+Math.sin(na)*(r-6));x.stroke();x.fillStyle='#ddd';x.beginPath();x.arc(cx,cy,5,0,7);x.fill();
 x.font='900 '+Math.round(r*.42)+'px system-ui';x.fillStyle='#ffd23f';x.fillText(me.st==='pre'?'N':me.sh>0?'–':String(me.gi+1),cx,cy+r*.38);
 x.font='800 '+Math.round(r*.2)+'px system-ui';x.fillStyle='#fff';x.fillText(Math.round(me.v*3.6)+' km/h',cx,cy+r*.75);
 // luzes de troca
 const q=me.rpm/P.red,n=8,lw=Math.min(14,r*.17);for(let i=0;i<n;i++){const on=q>=.6+i*.045;let col=i<3?'#34e06b':i<6?'#ffd23f':'#ff3b30';if(q>=.87&&me.st==='go')col=Math.floor(T*14)%2?'#60a5fa':'#1d4ed8';x.fillStyle=on?col:'#2a2d34';x.beginPath();x.arc(cx-(n-1)*lw*.5+i*lw,cy-r-13,lw*.34,0,7);x.fill()}
 if(P.tb){x.fillStyle='rgba(8,10,16,.8)';x.fillRect(cx-r,cy-r-26,2*r,12);x.fillStyle='#60a5fa';x.fillRect(cx-r+2,cy-r-24,(2*r-4)*clamp(me.boost,0,1),8);x.fillStyle='#fff';x.font='800 9px system-ui';x.fillText('TURBO',cx,cy-r-31)}
 x.textBaseline='alphabetic'}


/* ================= INTERFACE 2: cards de arrastar, imagens de apresentação, concessionária lateral e oficina ================= */
const MIDE=c=>c.b==='super'||c.id==='jac'||c.id==='cor';
const sceneCache={};
/* imagem de apresentação de cada tela (desenhada na hora com os próprios carros, nada de arquivo) */
function scene(kind,w,h){const d=Math.min(2,window.devicePixelRatio||1),cv=document.createElement('canvas');cv.width=Math.round(w*d);cv.height=Math.round(h*d);cv.style.width='100%';cv.style.height=h+'px';
 const x=cv.getContext('2d');x.scale(d,d);try{drawScene(x,kind,w,h)}catch(e){x.fillStyle='#111622';x.fillRect(0,0,w,h)}return cv}
function sky(x,w,h,a,b){const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,w,h)}
function city(x,w,gy,col,seed){const r=seeded(seed);x.fillStyle=col;let u=0;while(u<w){const bw=18+r()*34,bh=20+r()*60;x.fillRect(u,gy-bh,bw,bh);x.fillStyle='rgba(255,220,140,.55)';for(let yy=gy-bh+6;yy<gy-6;yy+=9)for(let xx=u+4;xx<u+bw-4;xx+=8)if(r()<.35)x.fillRect(xx,yy,3,4);x.fillStyle=col;u+=bw+2}}
function glow(x,cx,cy,r,col){const g=x.createRadialGradient(cx,cy,1,cx,cy,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(cx-r,cy-r,2*r,2*r)}
function mirrorCar(x,c,col,cx,gy,s,o){x.save();x.translate(cx,0);x.scale(-1,1);drawCar(x,c,col,-s/2,gy,s,o);x.restore()}
function drawScene(x,k,w,h){const c=car(),up=ups(c.id),vis=visOf(c.id).eq,col=paint(c),s=Math.min(w*.6,h*1.9),gy=h*.86;
 const mine=(xx,sc,o)=>drawCar(x,c,col,xx,gy,sc||s,Object.assign({up,vis},o||{}));
 if(k==='race'){sky(x,w,h,'#2b1240','#0b0e18');glow(x,w*.8,h*.25,h*.6,'rgba(255,140,60,.35)');city(x,w,gy-10,'#160f24',7);x.fillStyle='#14161d';x.fillRect(0,gy-12,w,h);x.fillStyle='#fff';for(let i=0;i<8;i++)x.fillRect(w*.72+(i%2)*6,gy-12+Math.floor(i/2)*3,6,3);
  x.fillStyle='#222';x.fillRect(w*.86,gy-h*.62,6,h*.62);x.fillStyle='#111';x.fillRect(w*.86-12,gy-h*.66,30,h*.3);['#ffb020','#ffb020','#34e06b'].forEach((cc,i)=>{glow(x,w*.86+3,gy-h*.6+i*h*.09+8,14,cc+'aa');x.fillStyle=cc;x.beginPath();x.arc(w*.86+3,gy-h*.6+i*h*.09+8,5,0,7);x.fill()});
  const rv=CARS[(c.i+5)%CARS.length];drawCar(x,rv,rivalCol({c:rv,s:3},col),w*.1,gy-14,s*.82,{vis:{rim:2,light:1},night:1});mine(w*.02,s,{night:1})}
 else if(k==='career'){if(window.RachaCareer)window.RachaCareer.scene(x,w,h)}
 else if(k==='online'){const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#1d4ed8');g.addColorStop(.5,'#3b1d8f');g.addColorStop(1,'#7c3aed');x.fillStyle=g;x.fillRect(0,0,w,h);
  x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=3;for(let i=1;i<4;i++){x.beginPath();x.arc(w/2,h*.38,i*h*.14,Math.PI*1.15,Math.PI*1.85);x.stroke()}x.fillStyle='#0b0e18';x.fillRect(0,gy,w,h);
  const rv=CARS[(c.i+9)%CARS.length];mine(w*.5-s*.98,s*.9);mirrorCar(x,rv,PAINTS[(c.i*5+3)%PAINTS.length],w*.5+s*.53,gy,s*.9,{vis:{rim:3,kit:1}});
  x.font='italic 900 '+Math.round(h*.3)+'px system-ui';x.textAlign='center';x.lineWidth=6;x.strokeStyle='#0b0e18';x.strokeText('VS',w/2,h*.5);x.fillStyle='#ffd23f';x.fillText('VS',w/2,h*.5)}
 else if(k==='pink'){sky(x,w,h,'#3a0d12','#0b0607');glow(x,w*.72,h*.42,h*.7,'rgba(255,200,60,.35)');x.fillStyle='#120809';x.fillRect(0,gy,w,h);mine(w*.02,s*.95);
  x.save();x.translate(w*.76,h*.42);x.rotate(-.5);x.shadowColor='#ffd23f';x.shadowBlur=20;x.fillStyle='#ffd23f';x.beginPath();x.arc(0,0,h*.13,0,7);x.fill();x.fillStyle='#3a0d12';x.beginPath();x.arc(0,0,h*.05,0,7);x.fill();x.fillStyle='#ffd23f';x.fillRect(h*.1,-h*.03,h*.38,h*.06);x.fillRect(h*.36,h*.02,h*.04,h*.07);x.fillRect(h*.43,h*.02,h*.04,h*.05);x.restore()}
 else if(k==='cop'){sky(x,w,h,'#070b1c','#05060c');glow(x,w*.25,h*.3,h*.8,'rgba(255,40,40,.4)');glow(x,w*.05,h*.35,h*.7,'rgba(40,90,255,.45)');city(x,w,gy-8,'#0a0d18',3);x.fillStyle='#0d0f14';x.fillRect(0,gy-8,w,h);
  x.strokeStyle='rgba(255,210,63,.5)';x.setLineDash([16,12]);x.lineWidth=2;x.beginPath();x.moveTo(0,gy+4);x.lineTo(w,gy+4);x.stroke();x.setLineDash([]);
  const pc=CBY.rel||CARS[CARS.length-1];drawCar(x,pc,'#111418',-s*.18,gy,s*.9,{police:1,t:.3,vis:{rim:1,rimc:1,light:2},night:1});mine(w-s*1.02,s,{night:1})}
 else if(k==='shop'){sky(x,w,h,'#d9dee8','#9aa3b5');x.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<4;i++){x.beginPath();x.moveTo(w*(.15+i*.24)-8,0);x.lineTo(w*(.15+i*.24)+8,0);x.lineTo(w*(.15+i*.24)+60,gy);x.lineTo(w*(.15+i*.24)-60,gy);x.fill()}
  const g=x.createLinearGradient(0,gy,0,h);g.addColorStop(0,'#5b6477');g.addColorStop(1,'#2a3040');x.fillStyle=g;x.fillRect(0,gy,w,h);
  const sc=CARS.filter(z=>!C.own.includes(z.id)).sort((a,b)=>b.p-a.p)[0]||c;const sx=(w-s)/2;
  x.save();x.globalAlpha=.22;x.translate(0,gy*2);x.scale(1,-1);drawCar(x,sc,sc.c,sx,gy,s,{vis:{fin:1}});x.restore();drawCar(x,sc,sc.c,sx,gy,s,{vis:{fin:1}});
  x.fillStyle='#e0231b';x.fillRect(w*.05,h*.1,w*.3,h*.13);x.fillStyle='#fff';x.font='900 '+Math.round(h*.08)+'px system-ui';x.textAlign='left';x.fillText('À VENDA',w*.07,h*.195)}
 else if(k==='mine'){sky(x,w,h,'#3a3f4a','#1d2129');x.fillStyle='#2b3039';for(let yy=h*.08;yy<gy;yy+=10){x.fillRect(w*.08,yy,w*.84,6)}glow(x,w/2,0,h*.9,'rgba(255,240,200,.35)');
  x.fillStyle='#22262e';x.fillRect(0,gy,w,h);x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(w*.6,gy+8,w*.12,5,0,0,7);x.fill();mine((w-s)/2,s)}
 else if(k==='work'){sky(x,w,h,'#2f3a2f','#151a15');x.fillStyle='#3c4a3c';x.fillRect(w*.05,h*.08,w*.9,h*.38);x.strokeStyle='#b8c2b8';x.lineWidth=3;
  for(let i=0;i<9;i++){const u=w*(.1+i*.095),v=h*.16;x.beginPath();x.moveTo(u,v);x.lineTo(u,v+h*.18);x.stroke();x.beginPath();x.arc(u,v,5,0,7);x.stroke()}
  x.fillStyle='#1a1d22';x.fillRect(0,gy,w,h);x.fillStyle='#e0b800';x.fillRect(w*.18,gy-h*.08,8,h*.08);x.fillRect(w*.8,gy-h*.08,8,h*.08);x.fillStyle='#444';x.fillRect(w*.16,gy-h*.09,w*.68,5);
  const sx=(w-s)/2;drawCar(x,c,col,sx,gy-h*.09,s,{up,vis});openBay(x,c,col,sx,gy-h*.09,s,up,null,0)}
 else if(k==='paint'){sky(x,w,h,'#f1f3f7','#c4cad6');const r=seeded(11);for(let i=0;i<70;i++){x.fillStyle=PAINTS[i%PAINTS.length]+'40';x.beginPath();x.arc(r()*w,r()*h*.8,4+r()*18,0,7);x.fill()}x.fillStyle='#9aa3b5';x.fillRect(0,gy,w,h);mine((w-s)/2,s)}
 else if(k==='stages'){sky(x,w,h,'#0f2a1c','#08130d');x.strokeStyle='#3a3f47';x.lineWidth=18;x.lineCap='round';x.beginPath();x.moveTo(-10,h*.85);x.bezierCurveTo(w*.3,h*.1,w*.5,h*1.1,w*.75,h*.35);x.lineTo(w+10,h*.2);x.stroke();
  x.strokeStyle='#ffd23f';x.lineWidth=2;x.setLineDash([8,8]);x.stroke();x.setLineDash([]);
  [[.12,.62],[.34,.42],[.55,.62],[.75,.35],[.92,.22]].forEach(([u,v],i)=>{const px=w*u,py=h*v;x.fillStyle='#ddd';x.fillRect(px,py-28,3,28);x.fillStyle=i<Math.min(5,C.stage-1)?'#34c759':i===4?'#ff3b30':'#ffd23f';x.beginPath();x.moveTo(px+3,py-28);x.lineTo(px+22,py-21);x.lineTo(px+3,py-14);x.fill()})}
 else{sky(x,w,h,'#1b2236','#0b0e18');mine((w-s)/2,s)}
 // escurece embaixo para o texto
 const v=x.createLinearGradient(0,h*.55,0,h);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.35)');x.fillStyle=v;x.fillRect(0,0,w,h)}
const HERO={career:['career','Carreira'],shop:['shop','Concessionária'],mine:['mine','Minha garagem'],paint:['paint','Visual'],stages:['stages','Fases'],pink:['pink','Valendo a chave'],copi:['cop','Fuga da polícia'],net:['online','Racha online']};
function addHero(el){const k=HERO[scr];if(!k||el.querySelector('.crhero'))return;const hd=el.querySelector('.crhd');const d=document.createElement('div');d.className='crhero';
 const w=Math.max(280,Math.min(720,(el.clientWidth||360)+32)),ck=k[0]+w+C.cur+paint(car())+C.stage+JSON.stringify(visOf(C.cur).eq);d.appendChild(sceneCache[ck]||(sceneCache[ck]=scene(k[0],w,Math.round(Math.min(200,w*.46)))));if(hd)hd.after(d);else el.prepend(d)}

/* ---------- carrossel: arrastar com o dedo, encaixa no card ---------- */
function carousel(box,dots,start,onSel){const items=[...box.children];let cur=-1;
 const upd=()=>{const r=box.getBoundingClientRect(),mid=r.left+r.width/2;let best=0,bd=1e9;items.forEach((it,i)=>{const q=it.getBoundingClientRect(),d=Math.abs(q.left+q.width/2-mid);if(d<bd){bd=d;best=i}});
  if(best!==cur){cur=best;items.forEach((it,i)=>it.classList.toggle('on',i===cur));if(dots)[...dots.children].forEach((d,i)=>d.classList.toggle('on',i===cur));if(onSel)onSel(cur)}};
 if(dots){dots.innerHTML=items.map(()=>'<i></i>').join('');[...dots.children].forEach((d,i)=>d.onclick=()=>items[i].scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'}))}
 box.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});
 if(start>0&&items[start]){const it=items[start];box.scrollLeft=it.offsetLeft-(box.clientWidth-it.clientWidth)/2}
 requestAnimationFrame(upd);return{go:i=>{const it=items[clamp(i,0,items.length-1)];if(it)box.scrollTo({left:it.offsetLeft-(box.clientWidth-it.clientWidth)/2,behavior:'smooth'})},cur:()=>cur}}

/* ---------- garagem: só o carro, o tempo e dois carrosséis ---------- */
let HM={m:0};
function homeCards(){buildStages();const nx=Math.min(NST,C.stage),st=STAGES[nx-1],L=[];
 if(window.RachaCareer)L.push({k:'career',img:'career',t:'Modo carreira',s:window.RachaCareer.line(),hot:1,go:()=>go('career')});
 L.push({k:'race',img:'race',t:C.stage>NST?'Campeão! Correr de novo':'Racha · Fase '+nx+(boss(nx)?' ★ chefe':''),s:C.stage>NST?'Você venceu todas as fases':'Contra '+st.n+' de '+st.c.n+' · prêmio '+mny(st.prize)+'',hot:1,go:()=>startRace(nx)});
 if(window.RachaNet)L.push({k:'net',img:'online',t:'Racha online',s:'Desafie seus amigos valendo dólares ou a chave',go:()=>go('net')});
 if(C.stage>1){const r=Math.min(NST,C.stage-1);L.push({k:'rep',img:'race',t:'Repetir fase '+r,s:'+'+mny(rep(STAGES[r-1]))+' por vitória contra '+STAGES[r-1].n,go:()=>startRace(r)})}
 L.push({k:'pink',img:'pink',t:'Valendo a chave',s:'Ganhe o carro do rival ou perca o seu',go:()=>{PK=null;go('pink')}});
 L.push({k:'cop',img:'cop',t:'Fuga da polícia',s:'Uma milha com a viatura atrás · nível '+clamp(C.heat||1,1,5),go:()=>go('copi')});
 L.push({k:'stg',img:'stages',t:'Fases',s:Math.min(C.stage-1,NST)+' de '+NST+' vencidas · escolha qualquer uma',go:()=>go('stages')});
 return L}
const RGIFTS=['TWwfZbLXf/mY79Y9.iF+fIKPBKkbJUaK1+enV59LB2L2EgntdOqTcwjpL+M/cb4/l39sEbSPhg60ajsn0a1ZbvbpnQyU5mmwlxA0xHigV8YeE/ZovbNah2/Gxz7Bn0E9ZX3RlK2H9xyf36euE3RZnLxng98voEZJskAKKjFPFoj6Mf0O8P6gaiCvT+2WnimjL'];
async function redeemCode(txt){try{const n=String(txt).toUpperCase().replace(/[\s-]+/g,'');if(n.length<10)return 0;const te=new TextEncoder(),b64=x=>Uint8Array.from(atob(x),c=>c.charCodeAt(0));
 const base=await crypto.subtle.importKey('raw',te.encode(n),'PBKDF2',false,['deriveKey']),key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:te.encode('racha-vini-resgate-v1'),iterations:200000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt']);
 for(const g of RGIFTS){const [iv,ct]=g.split('.');let o;try{o=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(iv)},key,b64(ct))))}catch(e){continue}
  const k=CBY[o.c];if(!k)return 0;C.used=C.used||{};if(C.used[o.id]){api.toast('Esse código já foi usado');return 1}
  C.used[o.id]=1;if(!C.own.includes(k.id))C.own.push(k.id);C.up[k.id]=Object.assign(allUp(0),o.u||{});C.vis[k.id]=C.vis[k.id]||{eq:{},own:{}};C.cur=k.id;api.save();api.toast(k.n+' voltou para sua garagem!');go('home');return 1}}catch(e){}return 0}
function garCards(){return[{img:'mine',t:'Minha garagem',s:C.own.length+(C.own.length>1?' carros':' carro'),go:()=>go('mine')},{img:'shop',t:'Concessionária',s:(CARS.length-C.own.filter(x=>CBY[x]).length)+' à venda',go:()=>go('shop')},
 {img:'work',t:'Oficina',s:'Motor, turbo, câmbio, nitro…',go:()=>go('parts')},{img:'paint',t:'Visual',s:'Pintura, rodas, aerofólio',go:()=>go('paint')}]}
function fillCards(box,list,w,h){list.forEach(m=>{const b=document.createElement('button');b.className='crmc'+(m.hot?' crhot':'');b.appendChild(scene(m.img,w,h));const t=document.createElement('div');t.className='crmt';t.innerHTML=`<b>${esc(m.t)}</b><span>${esc(m.s)}</span>`;b.appendChild(t);b.onclick=m.go;box.appendChild(b)})}

/* ---------- concessionária e minha garagem: um carro por vez, de lado ---------- */
const SHI={};
function shop(el,mine){stopEng();const list=CARS.slice().sort((a,b)=>a.p-b.p).filter(c=>mine?C.own.includes(c.id):!C.own.includes(c.id));const key=mine?'m':'s';
 el.innerHTML=`<div class="crhd"><button id="crbk">‹ Garagem</button><h3>${mine?'Minha garagem':'Concessionária'}</h3><span class="crcnt" id="crcnt"></span></div>
 ${!mine&&!list.length?'<div class="crcard"><h4>Você já tem todos os carros!</h4><p>Não sobrou nenhum à venda. Veja todos em Minha garagem.</p></div>':''}
 <div class="crslw"><button class="crar l" id="crpv" aria-label="Anterior">‹</button><div class="crcar crfull" id="crls"></div><button class="crar r" id="crnx" aria-label="Próximo">›</button></div><div class="crdn2" id="crdt"></div>`;
 $('crbk').onclick=()=>go('home');const ls=$('crls'),W=Math.max(260,Math.min(680,(el.clientWidth||360)-8));
 list.forEach(c=>{const own=C.own.includes(c.id),cur=C.cur===c.id,u=own?ups(c.id):{},P=spec(c,u),et=etOf0(c,u);
  const d=document.createElement('div');d.className='crsl';
  d.innerHTML=`<div class="crsv"></div><div class="crrow"><h4 class="sp">${esc(c.n)}</h4>${own?(cur?'<span class="crtag ok">EM USO</span>':''):`<span class="crprice">${c.p?mny(carPrice(c)):'Grátis'}</span>`}</div>
  <p class="crds">${esc(c.ds)}</p><p>${esc(c.tag)}</p>${statBars(c,u).replace('class="crst"','class="crst crst3"')}
  <div class="crspec"><span>${c.g.length} marchas</span><span>${c.awd?'tração 4x4':'tração traseira'}</span><span>${esc(c.gb||'')}</span><span>804 m: ${sec(et)}</span></div>
  <div class="crrow"><button class="crbtn alt" data-hear>Ouvir</button><button class="crbtn alt" data-mot>Motor</button>${own&&window.CarGame.canSell&&!window.CarGame.canSell(c.id)?'<button class="crbtn alt" data-sell>Vender</button>':''}<span class="sp"></span>${cur?'<button class="crbtn crok" data-work>Oficina</button>':own?'<button class="crbtn" data-use>Usar</button>':`<button class="crbtn" data-buy ${S.coins<carPrice(c)?'disabled':''}>Comprar</button>`}</div>`;
  d.querySelector('.crsv').appendChild(thumb(c,paint(c),W-24,Math.round((W-24)*.4),u,own?visOf(c.id).eq:{}));
  d.querySelector('[data-hear]').onclick=e=>hear(c,e.currentTarget);d.querySelector('[data-mot]').onclick=()=>{cancelAnimationFrame(hearT);if(gv)gv.set({g:0});PV={id:c.id,k:'eng',l:own?lvl(u,'eng'):0,back:mine?'mine':'shop'};go('part')};
  const us=d.querySelector('[data-use]');if(us)us.onclick=()=>{C.cur=c.id;api.save();api.toast('Agora você corre com o '+c.n);go('home')};
  const wk=d.querySelector('[data-work]');if(wk)wk.onclick=()=>go('parts');
  const sl=d.querySelector('[data-sell]');if(sl)sl.onclick=()=>{if(!sl.dataset.ok){sl.dataset.ok=1;sl.classList.remove('alt');sl.classList.add('crwarn');sl.textContent='Vender por '+mny(window.CarGame.sellVal(c.id))+'? Toque de novo';setTimeout(()=>{if(sl.isConnected){delete sl.dataset.ok;sl.classList.add('alt');sl.classList.remove('crwarn');sl.textContent='Vender'}},4000);return}if(window.CarGame.sell(c.id))shop(el,mine)};
  const b=d.querySelector('[data-buy]');if(b)b.onclick=()=>{if(!pay(carPrice(c)))return;C.own.push(c.id);C.cur=c.id;api.save();api.toast('Comprou o '+c.n+'!');go('home')};
  ls.appendChild(d)});
 const st=SHI[key]!=null?SHI[key]:Math.max(0,list.findIndex(c=>c.id===C.cur));
 const cr=carousel(ls,null,Math.min(st,list.length-1),i=>{SHI[key]=i;const n=$('crcnt');if(n)n.textContent=list.length?(i+1)+'/'+list.length:''});
 $('crpv').onclick=()=>cr.go(cr.cur()-1);$('crnx').onclick=()=>cr.go(cr.cur()+1);if(!list.length){$('crpv').hidden=$('crnx').hidden=true}}

/* ---------- oficina: capô aberto e a câmera vai até a peça ---------- */
let WS={k:'eng'};
/* onde fica cada peça no carro (u = traseira 0 até frente 1, v = altura), em comprimentos do carro */
function partSpot(c,k){const B=bodyOf(c),mid=MIDE(c),e=mid?[(B.ra+.06)/2+.02,B.tail-.06]:[(B.wx+.94)/2,B.hood-.06];
 const m={eng:[e[0],e[1],2.3],trb:mid?[e[0]-.05,e[1]+.02,3]:[.89,B.hood-.06,3],exh:[.06,.07,2.6],gbx:mid?[.1,.1,2.6]:[B.wx-.07,.1,2.6],emb:mid?[B.ra-.02,.1,3]:[B.wx-.005,.1,3],
  dif:[B.wr,B.rad,3],tir:[B.wr,B.rad,2.8],sus:[B.wf,B.rad+.05,2.6],wgt:[(B.ra+B.rb)/2,B.belt-.04,2],nos:mid?[.9,B.nose-.04,2.6]:[.12,B.tail-.05,2.6]};return m[k]||[.5,.15,1]}
/* motor à mostra: tampa aberta e o compartimento com motor, coletor, turbo e radiador */
function openBay(x,c,col,X0,gy,s,up,sel,t){const B=bodyOf(c),mid=MIDE(c),X=u=>X0+u*s,Y=v=>gy-v*s,L=k=>lvl(up,k),tb=c.turbo||L('trb')>0;
 const hv=u=>B.hood+.014+(B.nose+.006-B.hood-.014)*(u-B.wx)/(.955-B.wx);
 let u0,u1,top,bot;if(mid){u0=.05;u1=B.ra-.01;top=()=>B.tail+.004;bot=Math.max(.085,B.tail-.1)}else{u0=B.wx+.012;u1=.945;top=hv;bot=Math.max(.085,Math.min(B.nose,B.hood)-.1)}
 // compartimento
 x.save();x.beginPath();x.moveTo(X(u0),Y(top(u0)));for(let u=u0;u<=u1;u+=.01)x.lineTo(X(u),Y(top(u)-.003));x.lineTo(X(u1),Y(bot));x.lineTo(X(u0),Y(bot));x.closePath();
 const g=x.createLinearGradient(0,Y(top(u0)),0,Y(bot));g.addColorStop(0,'#1a1c22');g.addColorStop(1,'#050506');x.fillStyle=g;x.fill();x.clip();
 // bloco do motor
 const a=u0+.025,b=u1-(mid?.02:.07),tp=Math.min(top(a),top(b))-.012,bt=bot+.006;
 x.fillStyle=metal(x,Y(tp),Y(bt),'#5b6170');x.fillRect(X(a),Y(tp-.018),(b-a)*s,(tp-.018-bt)*s);
 const vc=VCOL[L('eng')]||'#3a3f47';x.fillStyle=vc==='carbon'?'#1b1d22':metal(x,Y(tp),Y(tp-.02),vc);x.fillRect(X(a+.008),Y(tp),(b-a-.016)*s,.02*s);
 x.fillStyle='rgba(255,255,255,.35)';const n=Math.min(8,c.snd.cyl);for(let i=0;i<n;i++)x.fillRect(X(a+.015+(b-a-.03)*(i+.5)/n)-s*.004,Y(tp-.004),s*.008,s*.008);
 x.strokeStyle=EXC[L('exh')]==='ti'?'#8b5cf6':EXC[L('exh')]||'#9aa1aa';x.lineWidth=s*.008;for(let i=0;i<Math.min(4,n);i++){x.beginPath();x.moveTo(X(a+.02+i*.03),Y(tp-.03));x.quadraticCurveTo(X(a+.02+i*.03),Y(bt+.01),X(a-.01),Y(bt+.005));x.stroke()}
 if(tb){const tx=mid?a+.02:u1-.045,ty=(tp+bt)/2;turboSnail(x,X(tx),Y(ty),s*.026,1)}
 if(!mid){x.fillStyle='#2b2f36';x.fillRect(X(u1-.022),Y(top(u1-.022)-.004),s*.018,(top(u1-.022)-.004-bot)*s);x.strokeStyle='#454b55';x.lineWidth=1;for(let v=bot;v<top(u1)-.004;v+=.008){x.beginPath();x.moveTo(X(u1-.022),Y(v));x.lineTo(X(u1-.004),Y(v));x.stroke()}}
 x.restore();
 // tampa levantada
 const hx=mid?u1:u0-.005,hy=top(hx)+.004,len=(u1-u0)+.01,th=mid?Math.PI-1.05:1.05,ex=hx+Math.cos(th)*len,ey=hy+Math.sin(th)*len;
 x.strokeStyle='#9aa1aa';x.lineWidth=s*.004;x.beginPath();x.moveTo(X(mid?u0+.03:u1-.03),Y(top(mid?u0+.03:u1-.03)));x.lineTo(X(hx+Math.cos(th)*len*.7),Y(hy+Math.sin(th)*len*.7));x.stroke();
 const nx=-Math.sin(th)*.012,ny=Math.cos(th)*.012;x.beginPath();x.moveTo(X(hx),Y(hy));x.quadraticCurveTo(X((hx+ex)/2+nx*1.5),Y((hy+ey)/2+ny*1.5),X(ex),Y(ey));x.lineTo(X(ex-nx),Y(ey-ny));x.quadraticCurveTo(X((hx+ex)/2),Y((hy+ey)/2),X(hx-nx),Y(hy-ny));x.closePath();
 const hg=x.createLinearGradient(X(hx),Y(hy),X(ex),Y(ey));hg.addColorStop(0,shade(col,-.3));hg.addColorStop(.5,shade(col,.25));hg.addColorStop(1,shade(col,-.2));x.fillStyle=L('wgt')>=3?'#1b1d22':hg;x.fill();x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=1;x.stroke();
 if(sel)xray(x,c,X0,gy,s,sel,t,up)}
/* raio-x da peça escolhida (brilho pulsando) */
function xray(x,c,X0,gy,s,k,t,up){const B=bodyOf(c),mid=MIDE(c),X=u=>X0+u*s,Y=v=>gy-v*s,p=partSpot(c,k),a=.55+.45*Math.sin(t*5);
 x.save();x.strokeStyle='rgba(94,234,255,'+a+')';x.fillStyle='rgba(94,234,255,'+(a*.18)+')';x.lineWidth=Math.max(2,s*.004);x.shadowColor='#5eeaff';x.shadowBlur=14;
 const box=(u0,v0,u1,v1,r)=>{x.beginPath();x.roundRect(X(u0),Y(v1),(u1-u0)*s,(v1-v0)*s,r||6);x.fill();x.stroke()};const circ=(u,v,r)=>{x.beginPath();x.arc(X(u),Y(v),r*s,0,7);x.fill();x.stroke()};
 if(k==='eng')box(p[0]-.08,p[1]-.05,p[0]+.08,p[1]+.04);
 else if(k==='trb')circ(p[0],p[1],.032);
 else if(k==='exh'){x.beginPath();x.moveTo(X(mid?B.ra-.05:B.wx),Y(.06));x.lineTo(X(.02),Y(.06));x.lineTo(X(-.01),Y(.07));x.stroke();box(.05,.045,.16,.08)}
 else if(k==='gbx')box(p[0]-.06,p[1]-.03,p[0]+.06,p[1]+.03);
 else if(k==='emb'){circ(p[0],p[1],.035);circ(p[0],p[1],.012)}
 else if(k==='dif'){circ(p[0],p[1],.026);x.beginPath();x.moveTo(X(p[0]),Y(p[1]));x.lineTo(X(mid?B.ra-.05:B.wx-.13),Y(.1));x.stroke()}
 else if(k==='tir'){x.beginPath();x.arc(X(B.wr),Y(B.rad),B.rad*1.12*s,0,7);x.stroke();x.beginPath();x.arc(X(B.wf),Y(B.rad),B.rad*1.12*s,0,7);x.stroke()}
 else if(k==='sus'){[B.wr,B.wf].forEach(w=>{x.beginPath();for(let i=0;i<=10;i++){const v=B.rad+.01+i*.007;x.lineTo(X(w+(i%2?.018:-.018)),Y(v))}x.stroke()})}
 else if(k==='wgt'){box(p[0]-.09,p[1]-.07,p[0]-.02,p[1]+.02,10);box(p[0]+.01,p[1]-.07,p[0]+.08,p[1]+.02,10)}
 else if(k==='nos'){const n=lvl(up,'nos')>=3?2:1;for(let i=0;i<n;i++)box(p[0]-.05+i*.045,p[1]-.03,p[0]-.015+i*.045,p[1]+.03,12)}
 x.restore()}
const invL=()=>C.inv||(C.inv=[]);
const invAdd=(k,l)=>{invL().push({k,l,id:Date.now().toString(36)+Math.random().toString(36).slice(2,5)});api.save()};
const invVal=it=>{const c=car();return Math.max(5,Math.round(partCost(c,it.k,it.l)*.5/5)*5)};
function invSell(i){const it=invL()[i];if(!it)return;const v=invVal(it);invL().splice(i,1);gain(v);api.toast('Peça vendida por '+mny(v))}
function invEquip(i,cid){const it=invL()[i],c=CBY[cid];if(!it||!c||!C.own.includes(cid))return;const up=ups(cid),cur=lvl(up,it.k);if(cur>=it.l){api.toast('Esse carro já tem peça igual ou melhor');return}invL().splice(i,1);if(cur>0)invL().push({k:it.k,l:cur,id:Date.now().toString(36)});up[it.k]=it.l;api.save();api.toast(partName(c,it.k,it.l)+' instalado no '+c.n)}
function invBox(el,again){const L=invL();if(!L.length)return '';return `<div class="crcard"><h4>Peças ganhas (${L.length})</h4><p>Instale em qualquer carro seu ou venda.</p>${L.map((it,i)=>{const pt=PARTS.find(p=>p.k===it.k);return `<div class="crrow" style="margin:6px 0;flex-wrap:wrap"><b class="sp">${esc(pt.n)} · nível ${it.l}</b><select data-s="${i}">${C.own.map(id=>`<option value="${id}" ${id===car().id?'selected':''}>${esc(CBY[id].n)} (nv ${lvl(ups(id),it.k)})</option>`).join('')}</select><button class="crbtn" data-e="${i}">Instalar</button><button class="crbtn alt" data-v="${i}">Vender · ${fmt(invVal(it))}</button></div>`}).join('')}</div>`}
function invBind(box,again){box.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{const i=+b.dataset.e;invEquip(i,box.querySelector('[data-s="'+i+'"]').value);again()});box.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{invSell(+b.dataset.v);again()})}
function partsScr(el){stopEng();const c=car(),up=ups(c.id);if(!PARTS.some(p=>p.k===WS.k))WS.k='eng';
 el.innerHTML=`<div class="crhd"><button id="crbk">‹ Garagem</button><h3>Oficina</h3><span class="crcnt">${esc(c.n)}</span></div>
 <div class="crws"><canvas id="crwc"></canvas><div class="crwet"><span>804 m</span><b>${sec(etOf0(c,up))}</b></div></div>
 <div class="crcar crwsp" id="crpch"></div><div id="crpin"></div><div id="crinv">${invBox()}</div>`;
 $('crbk').onclick=()=>go('home');invBind($('crinv'),()=>partsScr(el));const ch=$('crpch');
 PARTS.forEach(p=>{const l=lvl(up,p.k),b=document.createElement('button');b.className='crchip'+(p.k===WS.k?' on':'');b.dataset.k=p.k;
  b.innerHTML=`<canvas width="96" height="64"></canvas><b>${p.k==='trb'&&!c.turbo&&c.sc?'Compressor':p.n}</b><div class="crdots">${Array.from({length:MAXL},(_,i)=>`<i class="${i<l?'on':''}"></i>`).join('')}</div>`;
  const x=b.querySelector('canvas').getContext('2d');x.scale(96/252,64/168);drawPart(x,252,168,c,p.k,l);
  b.onclick=()=>{WS.k=p.k;ch.querySelectorAll('.crchip').forEach(z=>z.classList.toggle('on',z===b));b.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'});info()};ch.appendChild(b)});
 const info=()=>{const p=PARTS.find(z=>z.k===WS.k),l=lvl(up,p.k),cost=l<MAXL?partCost(c,p.k,l+1):0;
  $('crpin').innerHTML=`<div class="crcard"><div class="crrow"><h4 class="sp">${p.k==='trb'&&!c.turbo&&c.sc?'Compressor':p.n}</h4><div class="crdots">${Array.from({length:MAXL},(_,i)=>`<i class="${i<l?'on':''}"></i>`).join('')}</div></div>
  <p><b>${esc(partName(c,p.k,l))}</b> · ${p.fx(l,c)}${l<MAXL?' → <b>'+p.fx(l+1,c)+'</b> com '+esc(partName(c,p.k,l+1)):''}</p><p>${p.d}</p>
  <div class="crrow"><button class="crbtn alt" id="crlvs">Ver níveis</button><span class="sp"></span>${l<MAXL?`<button class="crbtn" id="crins" ${S.coins<cost?'disabled':''}>Instalar nível ${l+1} · ${fmt(cost)}</button>`:'<button class="crbtn crok" disabled>No máximo</button>'}</div></div>`;
  $('crlvs').onclick=()=>{PV={id:c.id,k:p.k,l:Math.min(MAXL,l+(l<MAXL?1:0)),back:'parts'};go('part')};
  const ins=$('crins');if(ins)ins.onclick=()=>{if(buyPart(c,p.k)){WS.fx=1;partsScr(el)}}};
 info();requestAnimationFrame(()=>{const on=ch.querySelector('.on');if(on)ch.scrollLeft=on.offsetLeft-(ch.clientWidth-on.clientWidth)/2});
 // cena da oficina com câmera
 const cv=$('crwc');const cam=WS.cam||(WS.cam={x:0,y:0,z:1});let last=performance.now(),T0=last;
 const loop=t=>{const d=Math.min(2,window.devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;if(!w){raf=requestAnimationFrame(loop);return}if(cv.width!==Math.round(w*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
  const x=cv.getContext('2d'),dt=Math.min(.05,(t-last)/1000);last=t;const s=Math.min(w*.84,h*2.2),X0=(w-s)/2,gy=h*.8;
  const p=partSpot(c,WS.k),tx=X0+p[0]*s,ty=gy-p[1]*s,tz=Math.min(p[2],Math.max(1.4,w/(s*.42)));if(!cam.x){cam.x=w/2;cam.y=h/2}
  const f=1-Math.pow(.02,dt);cam.x+=(tx-cam.x)*f;cam.y+=(ty-cam.y)*f;cam.z+=(tz-cam.z)*f;
  x.setTransform(d,0,0,d,0,0);x.fillStyle='#14171c';x.fillRect(0,0,w,h);
  x.save();x.translate(w/2,h/2);x.scale(cam.z,cam.z);x.translate(-cam.x,-cam.y);
  // parede, ferramentas e piso da oficina
  const wall=x.createLinearGradient(0,-h,0,gy);wall.addColorStop(0,'#2a332a');wall.addColorStop(1,'#3a463a');x.fillStyle=wall;x.fillRect(-w,-h,w*3,gy+h);
  x.strokeStyle='rgba(200,210,200,.35)';x.lineWidth=2;for(let i=-6;i<16;i++){const u=i*w*.09,v=gy-h*.72;x.beginPath();x.arc(u,v,4,0,7);x.moveTo(u,v+4);x.lineTo(u,v+h*.2);x.stroke()}
  x.fillStyle='#1b1e24';x.fillRect(-w,gy,w*3,h*2);x.strokeStyle='rgba(255,210,63,.35)';x.setLineDash([12,10]);x.beginPath();x.moveTo(-w,gy+h*.06);x.lineTo(w*2,gy+h*.06);x.stroke();x.setLineDash([]);
  glow(x,w/2,gy-h*.9,h*1.1,'rgba(255,245,220,.18)');x.fillStyle='rgba(0,0,0,.45)';x.beginPath();x.ellipse(w/2,gy+3,s*.48,6,0,0,7);x.fill();
  drawCar(x,c,paint(c),X0,gy,s,{up,vis:visOf(c.id).eq});openBay(x,c,paint(c),X0,gy,s,up,WS.k,(t-T0)/1000);
  x.restore();raf=requestAnimationFrame(loop)};
 raf=requestAnimationFrame(loop)}

/* tela de entrada da fuga */
function copIntro(el){stopEng();const heat=clamp(C.heat||1,1,5);el.innerHTML=`<div class="crhd"><button id="crbk">‹ Garagem</button><h3>Fuga da polícia</h3></div>
 <div class="crcard"><h4>Nível ${heat} de 5 ${'★'.repeat(heat)}</h4><p>Uma milha (1.609 m). A viatura sai 60 m atrás, um pouco depois do verde. Se ela encostar, é multa. Se você chegar no fim, ganha a recompensa e a polícia sobe de nível.</p>
 <p>Fugidas com sucesso: <b>${C.esc||0}</b></p><div class="crrow"><span class="sp"></span><button class="crbtn" id="crcopgo">Fugir agora</button></div></div>`;
 $('crbk').onclick=()=>go('home');$('crcopgo').onclick=()=>copStart()}

/* ================= CONTROLE ================= */
function stopLoops(){cancelAnimationFrame(raf);raf=0;cancelAnimationFrame(hearT)}
function initC(s){if(!s.cars||typeof s.cars!=='object')s.cars={};const c=s.cars;if(!Array.isArray(c.own)||!c.own.length)c.own=['fag'];if(!c.cur||!CBY[c.cur]||!c.own.includes(c.cur))c.cur=c.own[0];if(!c.up||typeof c.up!=='object')c.up={};if(!c.paint||typeof c.paint!=='object')c.paint={};if(!(c.stage>=1))c.stage=1;c.wins=c.wins|0;c.races=c.races|0;if(!c.best||typeof c.best!=='object'||c.dist!==804){c.best={};c.dist=804}if(!c.vis||typeof c.vis!=='object')c.vis={};if(c.mute==null)c.mute=false}
function bind(){if(!document.getElementById('crcss')){const st=document.createElement('style');st.id='crcss';st.textContent=CSS;document.head.appendChild(st)}
 root.addEventListener('click',e=>{if(e.target.closest('[data-mute]'))setMute()});
 document.addEventListener('visibilitychange',()=>{if(!raf&&scr!=='home')return;if(document.hidden)Snd.suspend();else if(api&&root&&!root.closest('[hidden]'))Snd.resume()})}
window.CarGame={_part:(...a)=>drawPart(...a),sell:id=>sellCar(id),sellVal:id=>sellVal(id),canSell:id=>canSell(id),_draw:(...a)=>drawCar(...a),_end:(w,why)=>{if(R&&!R.done)endRace(w,why)},_sim:{racer,stepR,shiftR,launchR},_rec:{recBank,DSP,recBankFor,sndCfg,REC,Snd,recKey},_R:()=>R,_start:s=>startRace(s),_snd:()=>({ok:Snd.ok,wk:Snd.wk,st:Snd.ctx&&Snd.ctx.state,vs:Snd.vs.length}),CARS,PARTS,spec,simRun,bestLaunch,etOf,buildStages,DSP,partCost,
 net:{invAdd,invL,redeemCode,killRace,CARS,startMode,thumb,tuneM,spec,simRun,bestLaunch,myET,lvl,partName,MAXL,VIS,PAINTS,RESP,respLv,respV,disc,shade,bodyOf,rivalCol,draw:(...a)=>drawCar(...a),C:()=>C,S:()=>S,api:()=>api,car,ups,paint,visOf,CBY,thumb,fmt,mny,esc,sec,pay,gain,addResp,loseKey,allUp,racer,stepR,shiftR,downR,nosR,launchR,PARTS,DIST,VENUES,go,render,toTop,stopEng,
  hero:el=>addHero(el),start:(st,o)=>{buildStages();stopEng();R=Object.assign({s:0,st,mode:'net',dist:DIST},o);C.pend={mode:'net',bet:o.bet,coins:o.coins,opp:st.n};api.save();scr='race';render();toTop()},
  scr:()=>scr,R:()=>R},
 init(s){initC(s)},
 open(a){api=a;S=a.S;initC(S);C=S.cars;if(C.pend)abandon();root=$('cars');if(!bound){bind();bound=true}scr='home';engOn=false;Snd.init().then(()=>{if(Snd.master)Snd.master.gain.value=mute()?0:.9;setTimeout(recPreload,1200)});render();toTop()},
 close(){stopLoops();if(R){if(R.mode&&R.done&&R.ph!=='res')showModeRes();const ab=R.mode&&!R.done&&R.ph!=='res';killRace();if(ab)abandon()}stopEng();R=null;Snd.killAll();gv=null;Snd.suspend()}};
})();
