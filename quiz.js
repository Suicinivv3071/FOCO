/*! Foco — © 2026 Vini (github.com/Suicinivv3071). Todos os direitos reservados. Proibido copiar, alterar ou redistribuir sem autorização por escrito. Veja LICENSE. */
/* Mente Afiada: jogo interativo e informativo. Trilhas, cartas "Você sabia?", estrelas, coleção e desafio relâmpago. */
(()=>{
const T=[
{id:'cerebro',n:'Cérebro e foco',c:'#9b5de5',ic:'M12 3a5 5 0 0 0-5 5 4 4 0 0 0-2 7 4 4 0 0 0 7 4 4 4 0 0 0 7-4 4 4 0 0 0-2-7 5 5 0 0 0-5-5z',q:[
['Quantos neurônios, aproximadamente, tem o cérebro humano?',['86 bilhões','1 milhão','10 trilhões','500 mil'],'A estimativa de 86 bilhões veio de uma pesquisa da neurocientista brasileira Suzana Herculano-Houzel, que contou células dissolvendo cérebros em uma "sopa".'],
['O cérebro pesa cerca de 2% do corpo. Quanto da energia em repouso ele consome?',['Cerca de 20%','Cerca de 2%','Cerca de 50%','Quase nada'],'Pensar gasta muita energia. Por isso pausas, sono e comida boa fazem diferença real no foco.'],
['"Pomodoro", nome da técnica de foco, significa o quê em italiano?',['Tomate','Relógio','Trabalho','Pausa'],'Francesco Cirillo criou a técnica no fim dos anos 1980 usando um timer de cozinha em forma de tomate.'],
['Em que momento o cérebro consolida boa parte do que você aprendeu?',['Durante o sono','Só quando relê','Enquanto come','Ao ver TV'],'Durante o sono o cérebro "repassa" o que viveu no dia e fortalece as memórias. Dormir bem também é estudar.'],
['O que acontece quando você fica alternando entre várias tarefas?',['Perde tempo a cada troca','Fica mais rápido','Nada muda','Memoriza melhor'],'Cada troca tem um custo: o cérebro precisa "recarregar" o contexto. Uma tarefa de cada vez rende mais.'],
['O cérebro adulto ainda consegue criar novas conexões?',['Sim, a vida toda','Não, só na infância','Só até os 18 anos','Só dormindo'],'Isso se chama neuroplasticidade. Cada vez que você pratica algo, as conexões ligadas a isso ficam mais fortes.'],
['Pesquisas ligam a procrastinação principalmente a:',['Fugir de emoções ruins','Preguiça pura','Falta de inteligência','Excesso de tempo'],'Procrastinar é muitas vezes uma forma de evitar tédio, medo ou ansiedade ligados à tarefa. Começar pequeno diminui essa barreira.'],
['A dopamina está mais ligada a:',['Motivação e expectativa de recompensa','Digestão','Crescimento dos ossos','Visão noturna'],'A dopamina sobe quando você espera uma recompensa. Por isso o app troca foco por minutos de jogo.'],
['Pela "regra dos 2 minutos" do método GTD, se algo leva menos de 2 minutos você deve:',['Fazer agora','Anotar para depois','Delegar','Ignorar'],'A regra é de David Allen: anotar e organizar uma tarefa tão curta dá mais trabalho do que simplesmente fazê-la.'],
['Exercício aeróbico ajuda o cérebro porque:',['Aumenta o fluxo de sangue e fatores de crescimento','Diminui o oxigênio','Desliga a memória','Não tem efeito'],'Mexer o corpo aumenta substâncias como o BDNF, que ajudam neurônios a crescer e se conectar.']]},
{id:'corpo',n:'Corpo humano',c:'#e8432e',ic:'M12 21s-8-5-8-11a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 6-8 11-8 11z',q:[
['Quantos ossos tem um adulto?',['206','150','300','412'],'Bebês nascem com cerca de 300 peças ósseas, e muitas se fundem com o crescimento.'],
['Qual é o maior órgão do corpo humano?',['A pele','O fígado','O cérebro','O intestino'],'A pele de um adulto cobre perto de 2 metros quadrados e se renova o tempo todo.'],
['Quantas vezes, aproximadamente, o coração bate por dia?',['Cerca de 100 mil','Cerca de 1 mil','Cerca de 10 milhões','Cerca de 500'],'Com uns 70 batimentos por minuto, são mais de 100 mil batidas por dia, sem pausa.'],
['Qual é o osso mais longo do corpo?',['Fêmur','Úmero','Tíbia','Coluna'],'O fêmur fica na coxa e é também um dos ossos mais fortes do corpo.'],
['Onde fica o menor osso do corpo?',['No ouvido','No dedo mindinho','No nariz','No pé'],'O estribo, dentro do ouvido médio, tem uns 3 milímetros e ajuda a transmitir o som.'],
['Quantos litros de sangue tem, em média, um adulto?',['Cerca de 5 litros','Cerca de 1 litro','Cerca de 15 litros','Cerca de 30 litros'],'Esse sangue dá a volta completa no corpo em mais ou menos um minuto.'],
['Quanto do corpo de um adulto é água?',['Cerca de 60%','Cerca de 10%','Cerca de 90%','Cerca de 30%'],'Até uma desidratação leve já atrapalha atenção e humor. Beber água ajuda no foco.'],
['Qual parte do corpo não tem vasos sanguíneos?',['A córnea','O coração','A língua','O fígado'],'A córnea, na frente do olho, recebe oxigênio direto do ar e das lágrimas, por isso é transparente.'],
['Quantos dentes tem um adulto, contando os sisos?',['32','28','24','36'],'São 28 sem os quatro sisos. Muita gente nunca chega a ter todos eles.'],
['Quanto tempo vive, em média, um glóbulo vermelho?',['Cerca de 120 dias','Cerca de 1 dia','Cerca de 10 anos','A vida toda'],'O corpo produz milhões de glóbulos vermelhos novos a cada segundo para repor os antigos.']]},
{id:'espaco',n:'Espaço',c:'#2f63c9',ic:'M12 2l2.5 6.5L21 9l-5 4.5L17.5 21 12 17l-5.5 4L8 13.5 3 9l6.5-.5z',q:[
['Qual é o maior planeta do Sistema Solar?',['Júpiter','Saturno','Terra','Netuno'],'Caberiam mais de 1.300 Terras dentro de Júpiter.'],
['Quanto tempo a luz do Sol leva para chegar à Terra?',['Cerca de 8 minutos','Instantâneo','Cerca de 1 dia','Cerca de 1 segundo'],'Quando você olha o Sol, está vendo como ele era uns 8 minutos atrás.'],
['Qual é o planeta mais quente do Sistema Solar?',['Vênus','Mercúrio','Marte','Júpiter'],'Mesmo mais longe do Sol que Mercúrio, Vênus tem uma atmosfera grossa que prende o calor: passa de 400 °C.'],
['Quantos planetas tem o Sistema Solar?',['8','9','7','12'],'Plutão foi reclassificado como planeta-anão em 2006.'],
['Quem foi o primeiro ser humano a pisar na Lua?',['Neil Armstrong','Yuri Gagarin','Buzz Aldrin','Marcos Pontes'],'Foi em 20 de julho de 1969, na missão Apollo 11. Buzz Aldrin desceu logo depois.'],
['Quem foi o primeiro brasileiro a ir ao espaço?',['Marcos Pontes','Santos Dumont','Ayrton Senna','César Lattes'],'Marcos Pontes foi à Estação Espacial Internacional em 2006.'],
['Quantas luas tem Marte?',['2','0','1','16'],'Elas se chamam Fobos e Deimos e são pequenas e irregulares, parecidas com batatas.'],
['Em Vênus, o que dura mais?',['Um dia','Um ano','Os dois são iguais','Nenhum dos dois existe'],'Vênus gira tão devagar que um dia (uns 243 dias terrestres) é mais longo que a volta ao redor do Sol (uns 225).'],
['A Via Láctea é:',['Uma galáxia espiral','Uma estrela','Um planeta','Um buraco negro'],'Nosso Sol é só uma entre centenas de bilhões de estrelas da Via Láctea.'],
['Qual é a estrela mais próxima da Terra?',['O Sol','Proxima Centauri','Sirius','Estrela Polar'],'Pegadinha! É o Sol. Depois dele vem Proxima Centauri, a mais de 4 anos-luz.']]},
{id:'natureza',n:'Natureza e animais',c:'#3f9a4a',ic:'M5 21c0-9 6-15 15-16-1 9-7 15-15 16zM5 21l7-7',q:[
['Qual é o maior animal que já existiu na Terra?',['Baleia-azul','Tiranossauro','Elefante-africano','Tubarão-baleia'],'A baleia-azul pode passar de 30 metros e seu coração é do tamanho de um carro pequeno.'],
['Quantos corações tem um polvo?',['3','1','2','8'],'Dois bombeiam sangue para as brânquias e um para o resto do corpo. E o sangue dele é azul.'],
['Qual é a maior floresta tropical do mundo?',['Amazônia','Mata Atlântica','Floresta do Congo','Taiga'],'A Amazônia se espalha por nove países, e a maior parte dela fica no Brasil.'],
['Qual árvore deu nome ao Brasil?',['Pau-brasil','Ipê','Araucária','Jacarandá'],'A madeira avermelhada, cor de brasa, era usada para fazer tinta e foi muito explorada pelos portugueses.'],
['Qual é o animal terrestre mais rápido?',['Guepardo','Leão','Cavalo','Avestruz'],'O guepardo passa de 100 km/h em arrancadas curtas, mas cansa rápido.'],
['Quanto da superfície da Terra é coberta por água?',['Cerca de 71%','Cerca de 30%','Cerca de 50%','Cerca de 95%'],'Mas só uma parte pequena dessa água é doce e fácil de usar.'],
['Como as abelhas mostram às outras onde estão as flores?',['Com uma dança','Com cores','Gritando','Deixando folhas'],'A "dança do requebrado" indica a direção e a distância das flores em relação ao Sol.'],
['Qual é o maior rio do mundo em volume de água?',['Amazonas','Nilo','Mississippi','São Francisco'],'O Amazonas despeja no oceano mais água que os sete rios seguintes juntos.'],
['O bambu é, na verdade, um tipo de:',['Grama','Árvore','Cacto','Alga'],'Ele é uma gramínea gigante e algumas espécies crescem quase um metro em um dia.'],
['Qual é a maior ave do mundo?',['Avestruz','Águia','Pinguim-imperador','Ema'],'O avestruz não voa, mas corre muito e bota o maior ovo entre as aves vivas.']]},
{id:'brasil',n:'Brasil e história',c:'#f6a21b',ic:'M4 21V4l8-1 8 1v17M4 10h16M9 21v-5h6v5',q:[
['Em que ano foi a Independência do Brasil?',['1822','1500','1889','1922'],'Em 7 de setembro de 1822, às margens do riacho Ipiranga, em São Paulo.'],
['Qual era a capital do Brasil antes de Brasília?',['Rio de Janeiro','Salvador','São Paulo','Belo Horizonte'],'Brasília foi inaugurada em 1960. Antes do Rio, a capital foi Salvador.'],
['Em que ano foi assinada a Lei Áurea, que aboliu a escravidão?',['1888','1822','1900','1850'],'O Brasil foi o último país das Américas a abolir a escravidão.'],
['Quantos estados tem o Brasil?',['26 e o Distrito Federal','27 e o Distrito Federal','25','30'],'São 26 estados mais o Distrito Federal, onde fica Brasília.'],
['Onde Santos Dumont fez o voo histórico com o 14-Bis em 1906?',['Paris','Rio de Janeiro','Nova York','Londres'],'O voo foi diante de uma plateia e reconhecido oficialmente na época.'],
['Qual é o maior estado brasileiro em área?',['Amazonas','Pará','Mato Grosso','Minas Gerais'],'O Amazonas ocupa mais de 18% do território do país.'],
['Qual é o ponto mais alto do Brasil?',['Pico da Neblina','Pico da Bandeira','Pão de Açúcar','Monte Roraima'],'O Pico da Neblina fica no Amazonas, perto da Venezuela, e tem cerca de 2.995 metros.'],
['Em que ano foi proclamada a República no Brasil?',['1889','1822','1930','1808'],'Em 15 de novembro de 1889, encerrando o período do Império.'],
['Quantas Copas do Mundo masculinas o Brasil venceu?',['5','4','3','6'],'1958, 1962, 1970, 1994 e 2002. É o maior campeão da história.'],
['Quem escreveu "Dom Casmurro"?',['Machado de Assis','José de Alencar','Clarice Lispector','Jorge Amado'],'Até hoje se discute: Capitu traiu ou não Bentinho?']]},
{id:'habitos',n:'Hábitos e dinheiro',c:'#14a3a3',ic:'M3 17l6-6 4 4 8-8M15 7h6v6',q:[
['Em média, quanto tempo um novo hábito leva para ficar automático, segundo um estudo de 2009?',['Cerca de 66 dias','21 dias exatos','1 semana','1 ano'],'Na pesquisa de Phillippa Lally variou de 18 a 254 dias. Falhar um dia não estragou o progresso.'],
['O "efeito Zeigarnik" diz que lembramos mais de:',['Tarefas inacabadas','Tarefas fáceis','Coisas de manhã','Nomes'],'Começar uma tarefa, nem que seja por 5 minutos, deixa ela "aberta" na cabeça e dá vontade de terminar.'],
['A "Lei de Parkinson" diz que o trabalho:',['Se expande para ocupar o tempo disponível','Fica pronto mais rápido sozinho','Sempre atrasa um dia','Diminui com o tempo'],'Por isso prazos curtos e blocos de foco com tempo definido ajudam tanto.'],
['O princípio de Pareto (80/20) sugere que:',['Poucas ações geram a maior parte do resultado','Deve-se trabalhar 80 horas','Só 20% das tarefas importam para os outros','Descansar 80% do tempo'],'Vale perguntar: quais 20% das minhas tarefas dão 80% do resultado?'],
['"Engolir o sapo", no mundo da produtividade, significa:',['Fazer primeiro a tarefa mais difícil','Aceitar uma bronca','Pular uma tarefa','Trabalhar com fome'],'A ideia, popularizada por Brian Tracy, é tirar a tarefa mais pesada do caminho logo cedo.'],
['Um plano do tipo "quando acontecer X, eu farei Y" é chamado de:',['Intenção de implementação','Lista de desejos','Meta vaga','Procrastinação estruturada'],'Pesquisas de Peter Gollwitzer mostram que planos concretos assim aumentam muito a chance de agir.'],
['Juros compostos são juros calculados sobre:',['O valor inicial mais os juros já acumulados','Só o valor inicial','Só os impostos','Nada, é um mito'],'É o "juro sobre juro": com tempo, faz o dinheiro crescer (ou uma dívida explodir).'],
['Inflação é:',['O aumento geral dos preços ao longo do tempo','Quando o salário sobe','Um tipo de imposto','Quando a bolsa cai'],'Com inflação, o mesmo dinheiro compra menos coisas no futuro.'],
['Uma reserva de emergência normalmente é recomendada para cobrir:',['Alguns meses de gastos','Só um dia','Uma viagem','Nada específico'],'É comum a recomendação de 3 a 6 meses de gastos guardados em algo fácil de resgatar.'],
['Por que se fala em "diversificar" os investimentos?',['Para reduzir o risco','Para pagar mais taxas','Para ganhar sempre','Porque é obrigatório'],'Não colocar tudo num lugar só diminui o estrago se uma aplicação for mal. (Isso é informação geral, não recomendação.)']]}
];
const LV=5,N=T.length;let api,S,Q,run=null,tmr=0;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const stars=(t,l)=>Q.st[t.id+':'+l]||0;
const unlocked=(ti,l)=>l===0?(ti===0||stars(T[ti-1],0)>0||ti<3):stars(T[ti],l-1)>0;
const cards=()=>Object.keys(Q.cards).length;
const totStars=()=>Object.values(Q.st).reduce((a,b)=>a+b,0);
const rank=()=>{const s=totStars();return s>=36?'Mestre':s>=24?'Sábio':s>=12?'Curioso':s>=4?'Aprendiz':'Iniciante'};
const ICON=(d,c,w=26)=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const tone=(f,d=.12)=>{if(!S.prefs||!S.prefs.sound)return;try{const a=window._qa||(window._qa=new AudioContext()),o=a.createOscillator(),g=a.createGain();o.frequency.value=f;o.type='triangle';g.gain.setValueAtTime(.08*(S.prefs.vol||60)/60,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+d);o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+d)}catch(e){}};
const confetti=n=>{const box=$('qz');for(let i=0;i<n;i++){const e=document.createElement('i');e.className='qcf';e.style.left=Math.random()*100+'%';e.style.background=['#ffd23f','#ff6fa8','#3f9a4a','#2f63c9','#9b5de5','#e8432e'][i%6];e.style.animationDelay=Math.random()*.4+'s';e.style.setProperty('--r',(Math.random()*720-360)+'deg');box.appendChild(e);setTimeout(()=>e.remove(),2200)}};
/* ---------- telas ---------- */
const home=()=>{run=null;clearInterval(tmr);const s=totStars(),max=N*2*3;
 $('qz').innerHTML=`<div class="qhead"><div class="qrank"><svg viewBox="0 0 80 80" width="74" height="74"><circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="8"/><circle cx="40" cy="40" r="34" fill="none" stroke="#ffd23f" stroke-width="8" stroke-linecap="round" stroke-dasharray="${(s/max*213.6).toFixed(1)} 214" transform="rotate(-90 40 40)"/><text x="40" y="46" text-anchor="middle" font-size="20" font-weight="900" fill="#fff">${s}</text></svg><div><b>${rank()}</b><span>${s} de ${max} estrelas · ${cards()} de ${N*10} cartas</span><span>Sequência recorde: ${Q.best} · Relâmpago: ${Q.flash} pts</span></div></div>
 <div class="qacts"><button class="qbig" id="qflash"><b>Desafio relâmpago</b><span>60 segundos, perguntas de tudo</span></button><button class="qbig alt" id="qcol"><b>Coleção</b><span>Suas cartas "Você sabia?"</span></button></div></div>
 <div class="qtr">${T.map((t,ti)=>`<div class="qtrail" style="--c:${t.c}"><div class="qt-h">${ICON(t.ic,t.c)}<b>${t.n}</b><span>${t.q.filter((_,i)=>Q.cards[t.id+i]).length}/10</span></div><div class="qnodes">${[0,1].map(l=>{const ok=unlocked(ti,l),st=stars(t,l);return `<button class="qnode${ok?'':' qlk'}${st===3?' gold':''}" data-t="${ti}" data-l="${l}" ${ok?'':'disabled'}><span>Fase ${l+1}</span><i>${ok?'★'.repeat(st)+'☆'.repeat(3-st):'bloqueada'}</i></button>`}).join('<span class="qline"></span>')}</div></div>`).join('')}</div>
 <p class="note">Cada fase tem 5 perguntas. Acertou, ganha moedas e a carta com a curiosidade. 3 estrelas = acertou tudo.</p>`;
 $('qflash').onclick=flash;$('qcol').onclick=collection;document.querySelectorAll('.qnode[data-t]').forEach(b=>b.onclick=()=>play(+b.dataset.t,+b.dataset.l))};
const play=(ti,l)=>{const t=T[ti];run={mode:'trail',t,ti,l,qs:t.q.slice(l*LV,l*LV+LV).map((q,i)=>({q,ti,qi:l*LV+i})),i:0,ok:0,combo:0,coins:0};ask()};
const flash=()=>{const pool=[];T.forEach((t,ti)=>t.q.forEach((q,qi)=>pool.push({q,ti,qi})));run={mode:'flash',qs:shuf(pool),i:0,ok:0,combo:0,coins:0,end:Date.now()+60000,pts:0};ask();clearInterval(tmr);tmr=setInterval(()=>{if(!run||run.mode!=='flash')return clearInterval(tmr);const left=run.end-Date.now();const b=$('qtime');if(b)b.style.width=Math.max(0,left/600)+'%';const n=$('qsec');if(n)n.textContent=Math.max(0,Math.ceil(left/1000))+'s';if(left<=0){clearInterval(tmr);result()}},200)};
const ask=()=>{const it=run.qs[run.i],t=T[it.ti],[txt,opts]=it.q,order=shuf(opts.map((o,i)=>({o,ok:i===0})));run.cur={it,order};
 $('qz').innerHTML=`<div class="qplay" style="--c:${t.c}"><div class="qtop"><button class="chip" id="qback">Sair</button>${run.mode==='flash'?`<div class="qtbar"><i id="qtime" style="width:100%"></i></div><b id="qsec">60s</b>`:`<div class="qdots">${run.qs.map((_,i)=>`<i class="${i<run.i?(run.res&&run.res[i]?'ok':'no'):i===run.i?'cur':''}"></i>`).join('')}</div>`}<span class="qcombo${run.combo>1?' on':''}">x${run.combo}</span></div>
 <div class="qcard"><span class="qcat">${ICON(t.ic,'#fff',18)} ${t.n}</span><h3>${esc(txt)}</h3></div>
 <div class="qopts">${order.map((o,i)=>`<button class="qopt" data-i="${i}" style="animation-delay:${i*70}ms"><b>${'ABCD'[i]}</b>${esc(o.o)}</button>`).join('')}</div><div id="qfact"></div></div>`;
 $('qback').onclick=home;document.querySelectorAll('.qopt').forEach(b=>b.onclick=()=>answer(+b.dataset.i))};
const answer=i=>{if(run.locked)return;run.locked=true;const{it,order}=run.cur,ok=order[i].ok,t=T[it.ti];run.res=run.res||[];run.res[run.i]=ok;
 document.querySelectorAll('.qopt').forEach((b,j)=>{b.disabled=true;if(order[j].ok)b.classList.add('right');else if(j===i)b.classList.add('wrong')});
 if(ok){run.ok++;run.combo++;const c=run.mode==='flash'?2:3+Math.min(run.combo,5)-1;run.coins+=c;if(run.mode==='flash')run.pts+=10*Math.min(run.combo,5);Q.best=Math.max(Q.best,run.combo);const k=t.id+it.qi,isNew=!Q.cards[k];Q.cards[k]=Date.now();tone(660);setTimeout(()=>tone(880),90);
  if(run.combo>=3)confetti(14);run.newCard=isNew}else{run.combo=0;tone(220,.25);if(navigator.vibrate&&S.prefs&&S.prefs.vib)navigator.vibrate(80)}
 if(run.mode==='flash'){setTimeout(()=>{run.locked=false;run.i++;if(Date.now()<run.end&&run.i<run.qs.length)ask();else result()},ok?450:900);return}
 $('qfact').innerHTML=`<div class="qfact ${ok?'ok':'no'}"><b>${ok?(run.combo>=3?'Sequência de '+run.combo+'!':'Acertou!'):'Quase!'}${ok&&run.newCard?' <em>Carta nova</em>':''}</b><p><strong>Você sabia?</strong> ${esc(it.q[2])}</p><button class="pri" id="qnext">${run.i<run.qs.length-1?'Próxima':'Ver resultado'}</button></div>`;
 $('qnext').onclick=()=>{run.locked=false;run.i++;run.i<run.qs.length?ask():result()};api.save()};
const result=()=>{clearInterval(tmr);const r=run;let st=0,msg='';
 if(r.mode==='trail'){st=r.ok===LV?3:r.ok>=4?2:r.ok>=3?1:0;const key=r.t.id+':'+r.l,prev=Q.st[key]||0;if(st>prev)Q.st[key]=st;if(st===3&&prev<3)r.coins+=10;msg=st?'Fase concluída!':'Precisa de 3 acertos para passar.'}
 else{r.coins=Math.min(r.coins,60);const rec=r.pts>Q.flash;if(rec)Q.flash=r.pts;msg=rec?'Novo recorde!':'Fim do tempo!'}
 S.coins+=r.coins;Q.played++;api.save();api.coins();if(st===3||(r.mode==='flash'&&r.pts>=Q.flash&&r.pts>0))confetti(40);tone(523);setTimeout(()=>tone(659),120);setTimeout(()=>tone(784),240);
 $('qz').innerHTML=`<div class="qres"><h3>${msg}</h3>${r.mode==='trail'?`<div class="qstars">${[0,1,2].map(i=>`<span class="${i<st?'on':''}" style="animation-delay:${i*.25}s">★</span>`).join('')}</div><p>${r.ok} de ${LV} acertos</p>`:`<div class="qpts">${r.pts}<small>pontos</small></div><p>${r.ok} acertos · recorde ${Q.flash}</p>`}
 <p class="qgain">+${r.coins} moedas</p><div class="row"><button id="qagain">${r.mode==='flash'?'Jogar de novo':st?'Refazer':'Tentar de novo'}</button>${r.mode==='trail'&&st&&r.l===0?`<button class="pri" id="qnextl">Fase 2</button>`:''}<button class="pri" id="qhome">Trilhas</button></div></div>`;
 $('qhome').onclick=home;$('qagain').onclick=()=>r.mode==='flash'?flash():play(r.ti,r.l);if($('qnextl'))$('qnextl').onclick=()=>play(r.ti,1)};
const collection=()=>{$('qz').innerHTML=`<div class="qtop"><button class="chip" id="qback">Voltar</button><b>Coleção · ${cards()}/${N*10}</b><span></span></div>${T.map(t=>`<h4 style="color:${t.c}">${t.n}</h4><div class="qcols">${t.q.map((q,i)=>Q.cards[t.id+i]?`<button class="qcc" style="--c:${t.c}" data-f="${esc(q[2])}" data-q="${esc(q[0])}" data-a="${esc(q[1][0])}">${ICON(t.ic,'#fff',20)}<span>${esc(q[1][0])}</span></button>`:`<div class="qcc off">?</div>`).join('')}</div>`).join('')}`;
 $('qback').onclick=home;document.querySelectorAll('.qcc[data-f]').forEach(b=>b.onclick=()=>api.modal(`<h3>${b.dataset.a}</h3><p class="meta">${b.dataset.q}</p><p>${b.dataset.f}</p><div class="row"><button class="pri" id="mx">Fechar</button></div>`)||($('mx').onclick=api.close))};
window.QuizGame={TRAILS:T,
 init(s){if(!s.quiz)s.quiz={st:{},cards:{},best:0,flash:0,played:0}},
 stats:s=>{const q=s.quiz||{st:{},cards:{}};return{stars:Object.values(q.st).reduce((a,b)=>a+b,0),cards:Object.keys(q.cards).length,flash:q.flash||0}},
 open(a){api=a;S=a.S;Q=S.quiz;home()},close(){clearInterval(tmr);run=null}};
})();
