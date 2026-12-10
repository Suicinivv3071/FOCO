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
/* ---------- perguntas extras (fases 3 e 4) e trilhas novas ---------- */
const ADD={
cerebro:[
['Qual parte do cérebro é mais ligada ao planejamento e ao autocontrole?',['Córtex pré-frontal','Cerebelo','Bulbo','Hipotálamo'],'Ela fica logo atrás da testa e é uma das últimas a amadurecer, por volta dos 25 anos.'],
['O cerebelo é mais conhecido por cuidar de:',['Equilíbrio e coordenação dos movimentos','Visão','Olfato','Digestão'],'É graças a ele que você anda de bicicleta sem pensar em cada pedalada.'],
['O hipocampo é importante principalmente para:',['Formar novas memórias','Controlar a respiração','Produzir insulina','Ouvir sons'],'Um estudo famoso mostrou que taxistas de Londres, que decoram milhares de ruas, tinham uma parte do hipocampo maior.'],
['Quantas horas de sono por noite são recomendadas para a maioria dos adultos?',['De 7 a 9 horas','De 4 a 5 horas','De 10 a 12 horas','3 horas bastam'],'Dormir pouco derruba atenção, memória e humor. Muitas vezes o sono é o primeiro ajuste para focar melhor.'],
['Quem descreveu a "curva do esquecimento"?',['Hermann Ebbinghaus','Sigmund Freud','Ivan Pavlov','Albert Einstein'],'Ele mostrou que esquecemos rápido nos primeiros dias. Revisar em intervalos (repetição espaçada) segura a memória.'],
['Estudar testando a si mesmo, com perguntas ou flashcards, costuma ser:',['Mais eficaz do que só reler','Menos eficaz do que reler','Igual a não estudar','Prejudicial'],'Isso se chama prática de recuperação: puxar a resposta da memória fortalece a lembrança. É o que você está fazendo agora!'],
['Quantos itens a memória de trabalho consegue segurar ao mesmo tempo?',['Poucos, cerca de 4 a 7','Uns 100','Infinitos','Só 1'],'Por isso anotar ideias na hora (como na aba Ideias) libera a cabeça para focar na tarefa.'],
['O "estado de fluxo" (flow) costuma aparecer quando:',['O desafio está na medida da sua habilidade','A tarefa é fácil demais','Você está entediado','Faz várias coisas ao mesmo tempo'],'O conceito é do psicólogo Mihaly Csikszentmihalyi. Fácil demais dá tédio, difícil demais dá ansiedade.'],
['Segundo um estudo de 2017, deixar o celular à vista, mesmo virado para baixo, pode:',['Diminuir a concentração','Aumentar a inteligência','Não fazer diferença nenhuma','Melhorar a memória'],'Na pesquisa, quem deixou o celular em outra sala foi melhor nos testes. Parte da atenção fica "vigiando" o aparelho.'],
['A cafeína deixa a gente desperto porque bloqueia no cérebro a:',['Adenosina','Dopamina','Insulina','Vitamina C'],'A adenosina se acumula ao longo do dia e dá sono. O efeito do café dura horas, por isso tomar à noite atrapalha o sono.']],
corpo:[
['Qual órgão produz a insulina?',['Pâncreas','Fígado','Rim','Estômago'],'A insulina ajuda o açúcar do sangue a entrar nas células. Quando ela falta ou não funciona bem, surge o diabetes.'],
['Qual é o órgão interno mais pesado do corpo?',['Fígado','Pulmão','Coração','Baço'],'O fígado pesa cerca de 1,5 kg, faz centenas de funções e consegue se regenerar.'],
['Qual tipo de sangue é chamado de "doador universal" de hemácias?',['O negativo','AB positivo','A positivo','B negativo'],'Ele pode ser dado a quase todo mundo em emergências. Doar sangue é rápido e salva vidas.'],
['Quantos pares de cromossomos tem o ser humano?',['23','46','12','30'],'São 46 cromossomos no total, metade vinda da mãe e metade do pai.'],
['Para que servem principalmente os rins?',['Filtrar o sangue e formar a urina','Bombear o sangue','Produzir bile','Ajudar a respirar'],'Os rins filtram todo o sangue do corpo dezenas de vezes por dia.'],
['Qual vitamina o corpo produz com a luz do sol na pele?',['Vitamina D','Vitamina C','Vitamina A','Vitamina B12'],'Ela ajuda a fixar o cálcio nos ossos. Uns minutos de sol fora dos horários mais fortes já ajudam.'],
['Quantos músculos, aproximadamente, tem o corpo humano?',['Mais de 600','Cerca de 50','Cerca de 5 mil','Exatamente 206'],'Só para sorrir ou franzir a testa você usa vários músculos do rosto ao mesmo tempo.'],
['O que fazem os glóbulos brancos?',['Defendem o corpo contra infecções','Levam oxigênio','Fazem o sangue coagular','Digerem a comida'],'Eles são o "exército" do sistema imunológico e aumentam quando você está doente.'],
['Onde acontece a troca de oxigênio nos pulmões?',['Nos alvéolos','Na traqueia','No diafragma','Na laringe'],'São centenas de milhões de saquinhos de ar. Abertos, ocupariam uma área do tamanho de um apartamento grande.'],
['Onde fica a tíbia?',['Na perna, na canela','No braço','No crânio','Na mão'],'É o segundo maior osso do corpo, só perde para o fêmur.']],
espaco:[
['Qual planeta tem os anéis mais visíveis?',['Saturno','Júpiter','Marte','Mercúrio'],'Todos os planetas gigantes têm anéis, mas os de Saturno, de gelo e rocha, são os mais brilhantes.'],
['Qual é o planeta mais próximo do Sol?',['Mercúrio','Vênus','Terra','Marte'],'Mercúrio dá a volta no Sol em só 88 dias.'],
['Por que Marte parece vermelho?',['Tem óxido de ferro (ferrugem) no solo','Tem lava por todo lado','Está pegando fogo','Reflete um Sol vermelho'],'A poeira de ferrugem cobre o planeta e até deixa o céu de Marte meio alaranjado.'],
['Um "ano-luz" é uma medida de:',['Distância','Tempo','Velocidade','Brilho'],'É a distância que a luz percorre em um ano: cerca de 9,5 trilhões de quilômetros.'],
['Quem foi o primeiro ser humano a ir ao espaço?',['Yuri Gagarin','Neil Armstrong','John Glenn','Marcos Pontes'],'Em 12 de abril de 1961, ele deu uma volta na Terra e disse: "A Terra é azul".'],
['Qual foi o primeiro animal a orbitar a Terra?',['A cachorra Laika','Um macaco','Um gato','Uma tartaruga'],'Laika foi lançada na nave soviética Sputnik 2, em 1957.'],
['Quanto tempo a Lua leva para dar uma volta ao redor da Terra?',['Cerca de 27 dias','1 dia','1 ano','7 dias'],'Ela gira em torno de si no mesmo tempo, por isso vemos sempre a mesma face da Lua.'],
['Qual é a grande galáxia mais próxima da Via Láctea?',['Andrômeda','Órion','Plêiades','Centauro'],'Ela fica a uns 2,5 milhões de anos-luz e deve se fundir com a nossa daqui a alguns bilhões de anos.'],
['O Sol é feito principalmente de:',['Hidrogênio e hélio','Ferro','Rocha','Oxigênio e carbono'],'No centro do Sol, o hidrogênio vira hélio e libera a energia que chega até nós como luz e calor.'],
['A constelação Cruzeiro do Sul aparece:',['Na bandeira do Brasil','Na bandeira dos Estados Unidos','Na bandeira do Japão','Em nenhuma bandeira'],'A bandeira mostra o céu do Rio na manhã de 15 de novembro de 1889. Austrália e Nova Zelândia também usam o Cruzeiro.']],
natureza:[
['Qual bioma existe só no Brasil?',['Caatinga','Amazônia','Pantanal','Mata de Araucárias'],'A Caatinga, no sertão nordestino, tem plantas que perdem as folhas na seca e ficam verdes com a chuva.'],
['O Pantanal é conhecido como:',['Uma das maiores áreas alagáveis do mundo','O maior deserto do Brasil','Uma cadeia de montanhas','Uma floresta de pinheiros'],'Na época das cheias, grande parte dele fica debaixo d’água, o que atrai muitas aves e jacarés.'],
['Como se chama o processo em que as plantas fazem alimento usando a luz?',['Fotossíntese','Respiração','Digestão','Fermentação'],'Elas usam luz, água e gás carbônico para produzir açúcar.'],
['Qual gás as plantas liberam na fotossíntese?',['Oxigênio','Gás carbônico','Nitrogênio','Hélio'],'Boa parte do oxigênio do planeta vem de algas minúsculas do oceano, o fitoplâncton.'],
['Os golfinhos são:',['Mamíferos','Peixes','Anfíbios','Répteis'],'Eles respiram ar, amamentam os filhotes e dormem com metade do cérebro de cada vez.'],
['Os camaleões mudam de cor principalmente para:',['Se comunicar e controlar a temperatura','Ficar invisíveis o tempo todo','Assustar plantas','Nada, é lenda'],'A cor muda por causa de cristais na pele. Camuflagem é só uma parte da história.'],
['Qual ave consegue voar para trás?',['Beija-flor','Pardal','Águia','Papagaio'],'O beija-flor bate as asas dezenas de vezes por segundo e consegue até ficar parado no ar.'],
['Quantas patas tem uma aranha?',['8','6','10','4'],'Aranhas não são insetos: são aracnídeos. Insetos têm 6 patas.'],
['Qual é o único mamífero capaz de voar de verdade?',['Morcego','Esquilo-voador','Pinguim','Avestruz'],'O esquilo-voador só plana. Morcegos batem as asas e ainda ajudam a espalhar sementes e polinizar.'],
['Qual é o maior felino das Américas?',['Onça-pintada','Puma','Jaguatirica','Leão'],'A onça-pintada tem uma das mordidas mais fortes entre os felinos e nada muito bem.']],
brasil:[
['Quem comandava a frota portuguesa que chegou ao Brasil em 1500?',['Pedro Álvares Cabral','Cristóvão Colombo','Vasco da Gama','Américo Vespúcio'],'A chegada foi em 22 de abril de 1500, no litoral sul da Bahia.'],
['Qual é a cidade mais populosa do Brasil?',['São Paulo','Rio de Janeiro','Brasília','Salvador'],'A capital paulista tem mais de 11 milhões de moradores.'],
['Quem projetou os principais prédios de Brasília?',['Oscar Niemeyer','Lúcio Costa','Burle Marx','Tarsila do Amaral'],'Lúcio Costa desenhou o plano da cidade, em forma de avião, e Niemeyer os prédios curvos.'],
['Quem pintou o quadro "Abaporu"?',['Tarsila do Amaral','Anita Malfatti','Candido Portinari','Di Cavalcanti'],'Pintado em 1928, ele inspirou o Movimento Antropofágico. "Abaporu" quer dizer "homem que come gente" em tupi.'],
['Em que ano aconteceu a Semana de Arte Moderna, em São Paulo?',['1922','1822','1950','1964'],'Ela marcou o início do modernismo no Brasil, cem anos depois da Independência.'],
['Quem foi o primeiro presidente do Brasil?',['Deodoro da Fonseca','Getúlio Vargas','Dom Pedro II','Floriano Peixoto'],'Ele assumiu logo após a Proclamação da República, em 1889.'],
['Quem foi Zumbi dos Palmares?',['Líder do Quilombo dos Palmares','Um imperador','Um bandeirante','Um padre jesuíta'],'O dia da morte dele, 20 de novembro, virou o Dia da Consciência Negra.'],
['Em qual estado fica a Ilha de Marajó?',['Pará','Amapá','Maranhão','Amazonas'],'É uma das maiores ilhas fluviomarinhas do mundo e tem muitos búfalos.'],
['Em que ano foi inaugurado o Cristo Redentor?',['1931','1889','1960','1822'],'Em 2007, ele foi eleito uma das sete maravilhas do mundo moderno.'],
['Qual é o nome da moeda brasileira lançada em 1994?',['Real','Cruzeiro','Cruzado','Réis'],'O Plano Real conseguiu frear a hiperinflação que fazia os preços subirem todo dia.']],
habitos:[
['A Matriz de Eisenhower separa as tarefas por:',['Urgência e importância','Cor e tamanho','Hora do dia','Preço'],'O importante e não urgente é onde mora o crescimento, e é o que mais costuma ser adiado.'],
['No livro "Hábitos Atômicos", James Clear fala em melhorar quanto por dia?',['1%','50%','10%','100%'],'Melhorar 1% por dia durante um ano deixa você cerca de 37 vezes melhor. Pouco, mas todo dia.'],
['"Empilhar hábitos" significa:',['Encaixar um hábito novo logo depois de um que você já faz','Fazer todos os hábitos de uma vez','Ter o máximo de hábitos possível','Desistir de um hábito'],'Exemplo: "Depois de escovar os dentes, leio uma página." O hábito antigo vira o gatilho do novo.'],
['"Timeboxing" é:',['Reservar um bloco fixo de tempo para uma tarefa','Guardar coisas em caixas','Trabalhar sem horário','Adiar para amanhã'],'É o que o relógio de foco faz: você decide o tempo antes e a tarefa cabe dentro dele.'],
['Pagar só o valor mínimo da fatura do cartão de crédito geralmente:',['Gera juros muito altos sobre o resto','Zera a dívida','Dá desconto','Aumenta o limite de graça'],'O rotativo do cartão está entre os juros mais caros que existem. (Informação geral, não recomendação.)'],
['"Pague-se primeiro" é a ideia de:',['Guardar uma parte do dinheiro assim que ele entra','Comprar algo para você antes de tudo','Pagar só as contas atrasadas','Não pagar ninguém'],'Se você guarda só o que sobra no fim do mês, quase nunca sobra nada.'],
['Por que dividir uma tarefa grande em passos pequenos ajuda contra a procrastinação?',['Diminui a sensação de peso e facilita começar','Deixa a tarefa mais longa','Não ajuda em nada','Aumenta a ansiedade'],'"Escrever o trabalho" assusta. "Abrir o arquivo e escrever o título" é fácil de começar.'],
['"Custo de oportunidade" é:',['O que você deixa de ganhar ao escolher outra opção','O preço de uma promoção','Uma taxa do banco','Um imposto'],'Uma hora rolando o feed custa a hora que poderia ser de outra coisa.'],
['Juntar algo que você gosta com uma tarefa chata (ex.: ouvir um podcast só enquanto lava a louça) é chamado de:',['Agrupar tentações','Multitarefa','Procrastinação ativa','Pomodoro invertido'],'A ideia foi estudada pela pesquisadora Katy Milkman. É parecido com o que o app faz: foco vira tempo de jogo.'],
['A "regra dos 5 segundos", de Mel Robbins, sugere:',['Contar 5-4-3-2-1 e agir antes de pensar demais','Esperar 5 segundos antes de responder','Dormir 5 horas','Fazer 5 tarefas por dia'],'A contagem interrompe a hesitação e o cérebro não tem tempo de inventar desculpas.']]
};
const NEW=[
{id:'mundo',n:'Geografia do mundo',c:'#e76f51',ic:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',q:[
['Qual é o maior país do mundo em área?',['Rússia','Canadá','China','Brasil'],'A Rússia tem mais de 17 milhões de km² e 11 fusos horários. O Brasil é o quinto.'],
['Qual é o país mais populoso do mundo hoje?',['Índia','China','Estados Unidos','Indonésia'],'Segundo a ONU, a Índia passou a China em 2023.'],
['Qual é o maior oceano?',['Pacífico','Atlântico','Índico','Ártico'],'O Pacífico é maior que todos os continentes juntos.'],
['Qual é a montanha mais alta do mundo?',['Monte Everest','K2','Aconcágua','Kilimanjaro'],'O Everest tem cerca de 8.849 metros e fica na fronteira entre Nepal e China.'],
['Qual é o maior deserto quente do mundo?',['Saara','Atacama','Gobi','Kalahari'],'Contando os desertos frios, o maior é a Antártida, porque quase não chove lá.'],
['Qual é a capital da Argentina?',['Buenos Aires','Córdoba','Montevidéu','Santiago'],'Montevidéu é a capital do Uruguai e Santiago a do Chile.'],
['Qual é o menor país do mundo?',['Vaticano','Mônaco','Malta','San Marino'],'O Vaticano tem menos de meio quilômetro quadrado e fica dentro de Roma.'],
['Em qual continente fica a maior parte do Egito?',['África','Ásia','Europa','Oceania'],'Só a Península do Sinai, do outro lado do Canal de Suez, fica na Ásia.'],
['Qual é a capital do Japão?',['Tóquio','Kyoto','Osaka','Pequim'],'Kyoto foi a capital por mais de mil anos antes de Tóquio.'],
['Qual rio disputa com o Amazonas o título de mais longo do mundo?',['Nilo','Yangtzé','Mississippi','Danúbio'],'O resultado depende de onde se marca a nascente. Em volume de água, o Amazonas ganha de longe.'],
['Qual é a capital do Canadá?',['Ottawa','Toronto','Vancouver','Montreal'],'Toronto é a maior cidade, mas a capital é Ottawa.'],
['A Linha do Equador divide a Terra em:',['Hemisfério Norte e Sul','Leste e Oeste','Dia e noite','Terra e mar'],'Ela passa pelo Brasil: em Macapá existe o monumento Marco Zero, bem em cima da linha.'],
['Qual país tem o formato de uma bota?',['Itália','Grécia','Portugal','Chile'],'A "ponta da bota" parece chutar a ilha da Sicília.'],
['Qual é o país mais comprido e estreito da América do Sul?',['Chile','Peru','Argentina','Equador'],'O Chile tem mais de 4 mil km de norte a sul e, em média, menos de 200 km de largura.'],
['Em qual país fica Machu Picchu?',['Peru','Bolívia','México','Chile'],'A cidade inca fica no alto dos Andes, a mais de 2.400 metros de altitude.'],
['Em qual país fica a Grande Muralha?',['China','Japão','Índia','Mongólia'],'Ao contrário da lenda, não dá para ver a muralha do espaço a olho nu.'],
['Qual é a capital da Austrália?',['Camberra','Sydney','Melbourne','Perth'],'Camberra foi criada como meio-termo entre Sydney e Melbourne, que disputavam o título.'],
['Qual país tem mais fusos horários, contando seus territórios pelo mundo?',['França','Rússia','Estados Unidos','China'],'Com ilhas e territórios espalhados pelos oceanos, a França chega a 12 fusos.'],
['Qual é o ponto mais profundo dos oceanos?',['Fossa das Marianas','Triângulo das Bermudas','Fossa de Porto Rico','Mar Morto'],'Fica no Pacífico e passa de 10.900 metros. O Everest caberia lá dentro com folga.'],
['Qual é o maior lago de água doce do mundo em área?',['Lago Superior','Lago Titicaca','Lago Baikal','Lago Vitória'],'O Superior fica entre EUA e Canadá. Em volume de água, o maior é o Baikal, na Rússia.']]},
{id:'ciencia',n:'Ciência e invenções',c:'#ef476f',ic:'M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3',q:[
['Qual é a fórmula química da água?',['H2O','CO2','O2','NaCl'],'Duas partes de hidrogênio e uma de oxigênio. NaCl é o sal de cozinha.'],
['A que temperatura a água ferve ao nível do mar?',['100 °C','80 °C','0 °C','150 °C'],'No alto de montanhas a água ferve antes, porque a pressão do ar é menor.'],
['Quem formulou a teoria da relatividade?',['Albert Einstein','Isaac Newton','Galileu Galilei','Nikola Tesla'],'Dela vem a famosa equação E = mc², que liga massa e energia.'],
['Quem descobriu a penicilina, o primeiro antibiótico?',['Alexander Fleming','Louis Pasteur','Marie Curie','Oswaldo Cruz'],'Em 1928 ele notou que um fungo tinha matado as bactérias de uma placa esquecida no laboratório.'],
['Qual é o elemento químico mais abundante no universo?',['Hidrogênio','Oxigênio','Ferro','Carbono'],'É o elemento mais simples e o principal combustível das estrelas.'],
['Qual é o símbolo químico do ouro?',['Au','Ag','Ou','Go'],'Vem do latim "aurum". Ag é a prata, de "argentum", que deu nome à Argentina.'],
['Quem foi a primeira pessoa a ganhar dois prêmios Nobel?',['Marie Curie','Albert Einstein','Charles Darwin','Linus Pauling'],'Ela ganhou o de Física em 1903 e o de Química em 1911, estudando a radioatividade.'],
['Qual é a velocidade aproximada da luz no vácuo?',['300 mil km por segundo','300 km por hora','1.000 km por segundo','3 milhões de km por segundo'],'A luz daria mais de 7 voltas na Terra em um segundo.'],
['Quem propôs a teoria da evolução por seleção natural?',['Charles Darwin','Gregor Mendel','Isaac Newton','Louis Pasteur'],'A viagem do navio Beagle e os animais das Ilhas Galápagos ajudaram Darwin a chegar na ideia.'],
['Um pH abaixo de 7 indica uma substância:',['Ácida','Básica','Neutra','Salgada'],'O suco de limão tem pH perto de 2. A água pura fica em 7.'],
['Qual força mantém a gente preso ao chão?',['Gravidade','Magnetismo','Atrito','Eletricidade'],'Na Lua a gravidade é cerca de 6 vezes menor, por isso os astronautas pulavam tão alto.'],
['Quem criou a vacina contra a raiva, em 1885?',['Louis Pasteur','Edward Jenner','Alexander Fleming','Oswaldo Cruz'],'Antes dele, Edward Jenner já tinha criado a primeira vacina, contra a varíola, em 1796.'],
['A estrutura em "dupla hélice" do DNA foi descrita em 1953 por:',['Watson e Crick, com dados de Rosalind Franklin','Darwin e Mendel','Marie e Pierre Curie','Newton e Hooke'],'Uma imagem de raio X feita por Rosalind Franklin foi essencial para a descoberta.'],
['O som se propaga mais rápido:',['Na água do que no ar','No vácuo','No ar do que na água','Igual em todo lugar'],'Na água ele anda uns 1.500 m/s, mais de 4 vezes mais rápido que no ar. No vácuo, não existe som.'],
['Quem patenteou o telefone em 1876?',['Alexander Graham Bell','Thomas Edison','Guglielmo Marconi','Santos Dumont'],'Dom Pedro II viu uma demonstração do aparelho na Exposição de Filadélfia, naquele mesmo ano.'],
['Qual metal é líquido na temperatura ambiente?',['Mercúrio','Ferro','Alumínio','Cobre'],'O gálio é outro metal curioso: derrete na palma da mão.'],
['O diamante é feito de:',['Carbono','Vidro','Quartzo','Ferro'],'É o mesmo elemento do grafite do lápis. Só muda o jeito como os átomos se organizam.'],
['Quem organizou a tabela periódica em 1869?',['Dmitri Mendeleev','Antoine Lavoisier','John Dalton','Niels Bohr'],'Ele deixou espaços vazios para elementos que ainda não tinham sido descobertos, e acertou.'],
['Qual é a temperatura do zero absoluto?',['-273,15 °C','0 °C','-100 °C','-1.000 °C'],'É o ponto mais frio possível. Nada no universo consegue ficar abaixo disso.'],
['Quem descobriu os raios X, em 1895?',['Wilhelm Röntgen','Thomas Edison','Marie Curie','Galileu Galilei'],'Uma das primeiras imagens de raio X foi da mão da esposa dele, com a aliança aparecendo.']]},
{id:'lingua',n:'Português e palavras',c:'#06a77d',ic:'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5',q:[
['Complete: "Eu queria ir, ___ choveu."',['mas','mais','más','maz'],'"Mas" indica oposição (porém). "Mais" indica quantidade.'],
['Qual palavra está escrita corretamente?',['Exceção','Excessão','Esceção','Eceção'],'Dica: vem de "exceto". Já "excesso" é com dois S.'],
['"Por que", separado e sem acento, é usado em:',['Perguntas, como "Por que você foi?"','Respostas, como "Fui ___ quis"','Antes de ponto final em pergunta','Nunca se usa'],'Na resposta é "porque". No fim da pergunta é "por quê?". E "o porquê" é o motivo.'],
['Qual é o plural de "cidadão"?',['Cidadãos','Cidadões','Cidadães','Cidadaos'],'Palavras terminadas em -ão podem ir para -ãos, -ões ou -ães. Não tem regra fixa: é decorar ou consultar.'],
['Qual frase está correta?',['Faz dois anos que comecei','Fazem dois anos que comecei','Fizeram dois anos que comecei','Fazemos dois anos que comecei'],'Quando indica tempo, o verbo "fazer" fica sempre no singular.'],
['Qual é um sinônimo de "procrastinar"?',['Adiar','Antecipar','Concluir','Organizar'],'Vem do latim "cras", que significa "amanhã". Procrastinar é deixar para amanhã.'],
['Qual é o antônimo de "efêmero"?',['Duradouro','Passageiro','Breve','Rápido'],'Efêmero é o que dura pouco, como uma bolha de sabão.'],
['Quantas letras tem o alfabeto da língua portuguesa hoje?',['26','23','24','30'],'Desde o Acordo Ortográfico, K, W e Y voltaram oficialmente ao alfabeto.'],
['Qual destas palavras é oxítona?',['Café','Mesa','Lâmpada','Livro'],'Oxítona tem a sílaba forte na última: ca-FÉ. Lâmpada é proparoxítona.'],
['Usando "haver" no sentido de existir, qual frase está correta?',['Houve muitos problemas','Houveram muitos problemas','Haviam muitos problemas','Houveram muitas problemas'],'No sentido de "existir", o verbo "haver" fica no singular.'],
['Por que a palavra "saudade" é famosa?',['Dizem que é difícil traduzir com uma só palavra','É a palavra mais longa','Veio do inglês','Não tem vogais'],'Outras línguas costumam precisar de uma frase inteira para dizer o mesmo.'],
['Qual destas é apontada como a maior palavra dos dicionários de português?',['Pneumoultramicroscopicossilicovulcanoconiótico','Inconstitucionalissimamente','Otorrinolaringologista','Paralelepípedo'],'Tem 46 letras e é o nome de uma doença do pulmão causada por cinzas vulcânicas.'],
['Qual é o coletivo de lobos?',['Alcateia','Cardume','Enxame','Manada'],'Cardume é de peixes, enxame é de abelhas e manada é de bois ou elefantes.'],
['Qual é o coletivo de estrelas?',['Constelação','Arquipélago','Matilha','Frota'],'Arquipélago é de ilhas, matilha é de cães e frota é de navios ou veículos.'],
['Por que existe crase em "Vou à praia"?',['Junta a preposição "a" com o artigo "a"','Porque vem antes de verbo','Só para dar ênfase','Não deveria ter crase'],'Truque: troque por uma palavra masculina. "Vou ao clube" tem "ao", então "à praia" tem crase.'],
['Qual palavra se usa para o filme no cinema?',['Sessão','Seção','Cessão','Secção'],'Seção é parte ou departamento. Cessão é o ato de ceder algo.'],
['O que significa "ratificar"?',['Confirmar','Corrigir','Apagar','Copiar'],'Não confunda: "retificar" é que significa corrigir.'],
['Qual é o feminino de "ator"?',['Atriz','Atora','Atriza','Atoa'],'Outros parecidos: imperador vira imperatriz, embaixador vira embaixatriz (esposa) ou embaixadora (cargo).'],
['Qual destas palavras veio do tupi?',['Abacaxi','Futebol','Sofá','Chocolate'],'Futebol veio do inglês, sofá do árabe e chocolate de uma língua indígena do México. O tupi deu muitas palavras ao português.'],
['Quem escreveu "Os Lusíadas"?',['Luís de Camões','Fernando Pessoa','Machado de Assis','Eça de Queirós'],'Publicado em 1572, o poema conta a viagem de Vasco da Gama até a Índia.']]},
{id:'mat',n:'Matemática e lógica',c:'#4361ee',ic:'M4 4h16v16H4zM8 8h3M9.5 6.5v3M13 8h3M8 14l3 3M11 14l-3 3M13 14.5h3M13 16.5h3',q:[
['Quanto é 7 × 8?',['56','54','64','48'],'Truque: 5, 6, 7, 8. O 56 é igual a 7 × 8.'],
['Qual é o próximo número: 2, 4, 8, 16, ...?',['32','24','20','18'],'Cada número é o dobro do anterior. Dobrar várias vezes cresce muito rápido, como os juros compostos.'],
['Quanto é 15% de 200?',['30','15','20','35'],'10% de 200 é 20, e 5% é a metade disso, 10. Somando: 30.'],
['Quantos lados tem um hexágono?',['6','5','7','8'],'As abelhas constroem favos hexagonais porque é um formato que gasta pouca cera e encaixa sem sobrar espaço.'],
['Qual é o valor aproximado de pi (π)?',['3,14','2,71','1,61','4,20'],'O dia 14 de março (3/14 no jeito americano) é comemorado como o Dia do Pi.'],
['Qual é o único número primo par?',['2','4','0','6'],'Todo outro número par pode ser dividido por 2, então não é primo.'],
['Quanto dá a soma dos ângulos internos de um triângulo?',['180°','90°','360°','270°'],'Não importa o formato do triângulo: sempre dá 180°.'],
['Se 3 pessoas fazem 3 bolos em 3 horas, quanto tempo 1 pessoa leva para fazer 1 bolo?',['3 horas','1 hora','9 horas','20 minutos'],'Cada pessoa faz um bolo em 3 horas. Mais gente faz mais bolos, mas não deixa cada bolo mais rápido.'],
['Como se escreve 0,5 em fração?',['1/2','1/5','5/1','2/5'],'Meio é o mesmo que 50%, 0,5 e 1/2.'],
['Qual número romano vale 50?',['L','C','V','D'],'C vale 100, D vale 500 e M vale 1000.'],
['Quantos zeros tem um milhão?',['6','5','7','9'],'Um milhão é 1.000.000. Um bilhão tem 9 zeros.'],
['Qual é a raiz quadrada de 144?',['12','14','72','11'],'12 × 12 = 144. Uma dúzia de dúzias se chama "grosa".'],
['Um taco e uma bola custam R$ 1,10 juntos. O taco custa R$ 1,00 a mais que a bola. Quanto custa a bola?',['R$ 0,05','R$ 0,10','R$ 0,01','R$ 0,15'],'Se a bola custasse 10 centavos, o taco custaria R$ 1,10 e o total daria R$ 1,20. A resposta rápida engana muita gente.'],
['Na sequência de Fibonacci (1, 1, 2, 3, 5, 8...), qual número vem depois do 8?',['13','11','12','16'],'Cada número é a soma dos dois anteriores. A sequência aparece nas espirais de girassóis e pinhas.'],
['Quantos minutos tem um dia?',['1.440','1.000','2.400','3.600'],'São 24 horas × 60 minutos. Um foco de 25 minutos é menos de 2% do seu dia.'],
['Quem é chamado de "pai da geometria"?',['Euclides','Pitágoras','Arquimedes','Tales'],'O livro dele, "Os Elementos", foi usado para ensinar geometria por mais de 2 mil anos.'],
['O teorema de Pitágoras vale para qual tipo de triângulo?',['Retângulo','Equilátero','Qualquer triângulo','Isósceles'],'Num triângulo com ângulo de 90°, a² + b² = c². Pedreiros usam o truque 3-4-5 para fazer cantos retos.'],
['Quanto é 2 elevado a 10?',['1.024','1.000','100','2.048'],'Por isso, na computação, 1 kilobyte já foi contado como 1.024 bytes.'],
['Quando o relógio marca 3h em ponto, qual é o ângulo entre os ponteiros?',['90°','45°','180°','30°'],'Cada hora do relógio vale 30°. Três horas dão 90°, um ângulo reto.'],
['Quanto é 8 ÷ 2 × 4, fazendo na ordem certa?',['16','1','4','8'],'Divisão e multiplicação têm a mesma prioridade: faz da esquerda para a direita. 8 ÷ 2 = 4, e 4 × 4 = 16.']]},
{id:'tec',n:'Tecnologia e internet',c:'#7b2cbf',ic:'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',q:[
['Quem é considerada a primeira programadora da história?',['Ada Lovelace','Grace Hopper','Marie Curie','Hedy Lamarr'],'Em 1843 ela escreveu um algoritmo para a "máquina analítica" de Charles Babbage, que nunca chegou a ser construída.'],
['Em que ano foi lançado o primeiro iPhone?',['2007','2001','2010','1999'],'Ele popularizou a tela sensível ao toque sem teclado físico.'],
['O que significa "www" nos endereços da internet?',['World Wide Web','Web World Wide','World Web Wire','Wide Web World'],'A web foi criada por Tim Berners-Lee no início dos anos 1990, no CERN, na Suíça.'],
['Quantos bits tem um byte?',['8','2','10','16'],'Um bit é um 0 ou 1. Com 8 bits dá para fazer 256 combinações diferentes.'],
['Qual empresa é dona do sistema Android?',['Google','Apple','Microsoft','Samsung'],'O Google comprou a empresa que criou o Android em 2005. Hoje ele roda na maioria dos celulares do mundo.'],
['O que é "phishing"?',['Golpe que imita sites ou mensagens para roubar dados','Um vírus de pescaria','Um jogo online','Um tipo de cabo'],'Desconfie de mensagens com urgência e links estranhos. Confira sempre o endereço do site.'],
['Para que serve a verificação em duas etapas?',['Pedir uma segunda prova além da senha','Usar duas senhas iguais','Entrar mais rápido','Desligar a conta'],'Mesmo se alguém descobrir sua senha, ainda vai precisar do código que chega no seu celular.'],
['O que faz a CPU (processador)?',['Executa as instruções do computador','Guarda fotos para sempre','Mostra imagens na tela','Conecta na internet'],'Ela é chamada de "cérebro" do computador e faz bilhões de operações por segundo.'],
['Quem propôs o famoso "jogo da imitação" para testar se uma máquina pensa?',['Alan Turing','Bill Gates','Steve Jobs','Elon Musk'],'Foi em 1950. Durante a guerra, Turing também ajudou a quebrar os códigos da máquina Enigma.'],
['O famoso "primeiro bug" registrado num computador, em 1947, foi:',['Uma mariposa presa na máquina','Um vírus da internet','Um erro de digitação','Um cabo solto'],'A equipe de Grace Hopper colou a mariposa no caderno de anotações. "Bug" quer dizer inseto em inglês.'],
['O que significa guardar arquivos "na nuvem"?',['Guardar em servidores acessados pela internet','Guardar dentro das nuvens do céu','Guardar só no pen drive','Guardar na tela'],'A "nuvem" é só o computador de outra empresa, ligado à internet o tempo todo.'],
['O que é a memória RAM?',['Memória de acesso rápido que se apaga ao desligar','Um tipo de cabo de rede','O armazenamento permanente de fotos','A bateria do celular'],'Ela guarda o que está aberto agora. Fotos e arquivos ficam no armazenamento, que não se apaga.'],
['Em que ano o Pix foi lançado no Brasil?',['2020','2015','2018','2022'],'Criado pelo Banco Central, em poucos anos virou o meio de pagamento mais usado do país.'],
['Qual destas senhas é mais forte?',['Uma frase longa com palavras aleatórias','123456','Seu nome e aniversário','senha'],'O tamanho conta muito. Um gerenciador de senhas ajuda a ter uma diferente para cada site.'],
['Quem fundou a Microsoft junto com Paul Allen?',['Bill Gates','Steve Jobs','Mark Zuckerberg','Larry Page'],'A empresa nasceu em 1975 e ficou famosa com o Windows.'],
['O primeiro vídeo postado no YouTube, em 2005, mostrava:',['Um rapaz no zoológico','Um clipe musical','Um gato tocando piano','Um trailer de filme'],'O vídeo tem 19 segundos e mostra um dos fundadores na frente dos elefantes.'],
['O que é uma URL?',['O endereço de uma página na internet','Um tipo de vírus','Uma marca de celular','Um cabo de rede'],'Este app também tem a sua: é o endereço que você abre no navegador.'],
['Qual linguagem dá a estrutura das páginas da web?',['HTML','Python','Excel','MP3'],'Este app é feito com HTML, CSS e JavaScript, as três bases da web.'],
['A "Lei de Moore" previa que:',['Os chips dobrariam de transistores a cada cerca de 2 anos','Computadores ficariam maiores','A internet acabaria','Celulares seriam proibidos'],'Gordon Moore, um dos fundadores da Intel, fez a previsão nos anos 1960 e ela valeu por décadas.'],
['Rolagem infinita e notificações nos apps costumam ser feitas para:',['Prender sua atenção por mais tempo','Economizar bateria','Deixar você mais focado','Nada, são aleatórias'],'O criador da rolagem infinita, Aza Raskin, disse depois que se arrependeu. Desligar notificações ajuda no foco.']]},
{id:'cultura',n:'Arte, música e esporte',c:'#d6336c',ic:'M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM21 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',q:[
['Quem pintou a "Mona Lisa"?',['Leonardo da Vinci','Michelangelo','Van Gogh','Picasso'],'O quadro fica no Louvre, em Paris, e é bem menor do que muita gente imagina: uns 77 × 53 cm.'],
['Quem pintou "A Noite Estrelada"?',['Vincent van Gogh','Claude Monet','Leonardo da Vinci','Salvador Dalí'],'Ele pintou em 1889, inspirado na vista da janela do quarto onde estava internado.'],
['Quem compôs "Garota de Ipanema" junto com Vinicius de Moraes?',['Tom Jobim','Chico Buarque','Caetano Veloso','Roberto Carlos'],'É uma das músicas mais gravadas do mundo e um símbolo da bossa nova.'],
['Quantas teclas tem um piano padrão?',['88','76','100','64'],'São 52 teclas brancas e 36 pretas.'],
['Quantos jogadores de cada time ficam em campo numa partida de futebol?',['11','10','12','9'],'Contando o goleiro. No futsal são 5 de cada lado.'],
['Quem é conhecido como o "Rei do Futebol"?',['Pelé','Maradona','Zico','Garrincha'],'Ele é o único jogador a ganhar três Copas do Mundo: 1958, 1962 e 1970.'],
['Quantas vezes Ayrton Senna foi campeão mundial de Fórmula 1?',['3','1','5','7'],'Em 1988, 1990 e 1991. Até hoje ele é lembrado como um dos maiores pilotos da história.'],
['De quantos em quantos anos acontecem os Jogos Olímpicos de Verão?',['4','2','5','1'],'Em 2016 o Rio de Janeiro foi a primeira cidade da América do Sul a receber os Jogos.'],
['Quantos anéis tem o símbolo olímpico?',['5','4','6','7'],'Os anéis entrelaçados representam a união dos continentes.'],
['Qual destes instrumentos tem 6 cordas na versão mais comum?',['Violão','Violino','Cavaquinho','Ukulele'],'Violino, cavaquinho e ukulele têm 4 cordas.'],
['Quem escreveu "Romeu e Julieta"?',['William Shakespeare','Miguel de Cervantes','Luís de Camões','Victor Hugo'],'A peça é do fim do século 16 e até hoje inspira filmes e novelas.'],
['"Pelo Telefone", de 1917, é considerado o primeiro ___ gravado:',['Samba','Forró','Funk','Sertanejo'],'A música foi registrada por Donga e ajudou o samba a ganhar o Brasil.'],
['Luiz Gonzaga ficou conhecido como o "Rei do":',['Baião','Rock','Samba','Pagode'],'"Asa Branca", de 1947, virou um hino do sertão nordestino.'],
['Quem pintou o teto da Capela Sistina, no Vaticano?',['Michelangelo','Rafael','Leonardo da Vinci','Botticelli'],'Ele levou cerca de 4 anos, de 1508 a 1512, e pintou de pé sobre um andaime, olhando para cima.'],
['Quantas notas musicais básicas existem (dó, ré, mi...)?',['7','5','8','12'],'Contando os sustenidos e bemóis, a escala tem 12 sons diferentes.'],
['Oscar Schmidt, o "Mão Santa", é lenda de qual esporte?',['Basquete','Vôlei','Tênis','Handebol'],'Ele é o maior pontuador da história dos Jogos Olímpicos, com mais de mil pontos.'],
['Quem é a atleta com mais medalhas olímpicas da história do Brasil?',['Rebeca Andrade','Daiane dos Santos','Marta','Formiga'],'A ginasta chegou a 6 medalhas, com 4 conquistadas em Paris 2024, incluindo o ouro no solo.'],
['Em que cidade fica o Museu do Louvre?',['Paris','Londres','Roma','Madri'],'É o museu de arte mais visitado do mundo, com sua famosa pirâmide de vidro na entrada.'],
['Quem escreveu "O Pequeno Príncipe"?',['Antoine de Saint-Exupéry','Júlio Verne','Monteiro Lobato','Hans Christian Andersen'],'O autor era aviador, e o livro é um dos mais traduzidos do mundo.'],
['Quem criou o "Sítio do Picapau Amarelo"?',['Monteiro Lobato','Ziraldo','Mauricio de Sousa','Ariano Suassuna'],'A boneca de pano Emília, que fala tudo o que pensa, é uma das personagens mais famosas.']]}
];
T.forEach(t=>{if(ADD[t.id])t.q.push(...ADD[t.id])});T.push(...NEW);
const LV=5,N=T.length,NL=t=>Math.ceil(t.q.length/LV),TOTQ=T.reduce((a,t)=>a+t.q.length,0),TOTL=T.reduce((a,t)=>a+NL(t),0);let api,S,Q,run=null,tmr=0;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const stars=(t,l)=>Q.st[t.id+':'+l]||0;
const unlocked=(ti,l)=>l===0?(ti===0||stars(T[ti-1],0)>0||ti<3):stars(T[ti],l-1)>0;
const cards=()=>Object.keys(Q.cards).length;
const totStars=()=>Object.values(Q.st).reduce((a,b)=>a+b,0);
const rank=()=>{const s=totStars();return s>=130?'Gênio':s>=96?'Lenda':s>=48?'Mestre':s>=24?'Sábio':s>=12?'Curioso':s>=4?'Aprendiz':'Iniciante'};
const ICON=(d,c,w=26)=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const tone=(f,d=.12)=>{if(!S.prefs||!S.prefs.sound)return;try{const a=window._qa||(window._qa=new AudioContext()),o=a.createOscillator(),g=a.createGain();o.frequency.value=f;o.type='triangle';g.gain.setValueAtTime(.08*(S.prefs.vol||60)/60,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+d);o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+d)}catch(e){}};
const confetti=n=>{const box=$('qz');for(let i=0;i<n;i++){const e=document.createElement('i');e.className='qcf';e.style.left=Math.random()*100+'%';e.style.background=['#ffd23f','#ff6fa8','#3f9a4a','#2f63c9','#9b5de5','#e8432e'][i%6];e.style.animationDelay=Math.random()*.4+'s';e.style.setProperty('--r',(Math.random()*720-360)+'deg');box.appendChild(e);setTimeout(()=>e.remove(),2200)}};
/* ---------- telas ---------- */
const home=()=>{run=null;clearInterval(tmr);const s=totStars(),max=TOTL*3;
 $('qz').innerHTML=`<div class="qhead"><div class="qrank"><svg viewBox="0 0 80 80" width="74" height="74"><circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="8"/><circle cx="40" cy="40" r="34" fill="none" stroke="#ffd23f" stroke-width="8" stroke-linecap="round" stroke-dasharray="${(s/max*213.6).toFixed(1)} 214" transform="rotate(-90 40 40)"/><text x="40" y="46" text-anchor="middle" font-size="20" font-weight="900" fill="#fff">${s}</text></svg><div><b>${rank()}</b><span>${s} de ${max} estrelas · ${cards()} de ${TOTQ} cartas</span><span>Sequência recorde: ${Q.best} · Relâmpago: ${Q.flash} pts</span></div></div>
 <div class="qacts"><button class="qbig" id="qflash"><b>Desafio relâmpago</b><span>60 segundos, perguntas de tudo</span></button><button class="qbig alt" id="qcol"><b>Coleção</b><span>Suas cartas "Você sabia?"</span></button></div></div>
 <div class="qtr">${T.map((t,ti)=>`<div class="qtrail" style="--c:${t.c}"><div class="qt-h">${ICON(t.ic,t.c)}<b>${t.n}</b><span>${t.q.filter((_,i)=>Q.cards[t.id+i]).length}/${t.q.length}</span></div><div class="qnodes">${[...Array(NL(t)).keys()].map(l=>{const ok=unlocked(ti,l),st=stars(t,l);return `<button class="qnode${ok?'':' qlk'}${st===3?' gold':''}" data-t="${ti}" data-l="${l}" ${ok?'':'disabled'}><span style="font-size:13px;white-space:nowrap">Fase ${l+1}</span><i>${ok?'★'.repeat(st)+'☆'.repeat(3-st):'bloqueada'}</i></button>`}).join('<span class="qline" style="flex-basis:8px"></span>')}</div></div>`).join('')}</div>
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
 <p class="qgain">+${r.coins} moedas</p><div class="row"><button id="qagain">${r.mode==='flash'?'Jogar de novo':st?'Refazer':'Tentar de novo'}</button>${r.mode==='trail'&&st&&r.l<NL(r.t)-1?`<button class="pri" id="qnextl">Fase ${r.l+2}</button>`:''}<button class="pri" id="qhome">Trilhas</button></div></div>`;
 $('qhome').onclick=home;$('qagain').onclick=()=>r.mode==='flash'?flash():play(r.ti,r.l);if($('qnextl'))$('qnextl').onclick=()=>play(r.ti,r.l+1)};
const collection=()=>{$('qz').innerHTML=`<div class="qtop"><button class="chip" id="qback">Voltar</button><b>Coleção · ${cards()}/${TOTQ}</b><span></span></div>${T.map(t=>`<h4 style="color:${t.c}">${t.n}</h4><div class="qcols">${t.q.map((q,i)=>Q.cards[t.id+i]?`<button class="qcc" style="--c:${t.c}" data-f="${esc(q[2])}" data-q="${esc(q[0])}" data-a="${esc(q[1][0])}">${ICON(t.ic,'#fff',20)}<span>${esc(q[1][0])}</span></button>`:`<div class="qcc off">?</div>`).join('')}</div>`).join('')}`;
 $('qback').onclick=home;document.querySelectorAll('.qcc[data-f]').forEach(b=>b.onclick=()=>api.modal(`<h3>${b.dataset.a}</h3><p class="meta">${b.dataset.q}</p><p>${b.dataset.f}</p><div class="row"><button class="pri" id="mx">Fechar</button></div>`)||($('mx').onclick=api.close))};
window.QuizGame={TRAILS:T,
 init(s){if(!s.quiz)s.quiz={st:{},cards:{},best:0,flash:0,played:0}},
 stats:s=>{const q=s.quiz||{st:{},cards:{}};return{stars:Object.values(q.st).reduce((a,b)=>a+b,0),cards:Object.keys(q.cards).length,flash:q.flash||0}},
 open(a){api=a;S=a.S;Q=S.quiz;home()},close(){clearInterval(tmr);run=null}};
})();
