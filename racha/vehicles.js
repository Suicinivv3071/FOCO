/*! Racha — © 2026 Vini (github.com/Suicinivv3071). Todos os direitos reservados. */
/* Fonte única dos veículos: carros, peças e física da arrancada. Usado pela arrancada (cars.js), pela carreira, pelo mundo aberto 3D e, no futuro, pelo servidor. Sem dependência de tela, som ou armazenamento. */
(()=>{
const clamp=(x,a,b)=>x<a?a:x>b?b:x;
const lerp=(a,b,t)=>a+(b-a)*t;
const DIST=804;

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
const allUp=L=>{const u={};PARTS.forEach(p=>u[p.k]=L);return u};
window.RachaVehicles={DIST,CARS,CBY,PARTS,MAXL,RW,EFF,GR,tq,lvl,spec,GK,gearK,racer,wheelRpm,stepR,downR,shiftR,nosR,launchR,simRun,bestLaunch,etCache,etOf,allUp};
})();
