/* Maré Alta · npcs.js */
// ---------- NPCs lojistas
const NPCS={
 mercado:{id:'barnabe',n:'Seu Barnabé',role:'Peixeiro do Mercado',c:{skin:'#f0b890',hair:'#c8c8c8',shirt:'#8a7a68',pants:'#3a5a8a',hat:'#4a6a34',hatT:'cap',mus:'#e0e0e0',apron:'#3a5a8a'},v:{f:125,type:'square',var:.12,sp:34},
  first:['Ora, ora! Cara nova no cais! Eu sou o Barnabé, peixeiro desta ilha há quarenta marés.','Pescou alguma coisa? Traz pra cá que eu pago bem. Peixe grande e raro vale ouro!','Dica de velho: procure as bolhinhas na água. É ali que os cardumes se escondem.'],
  greet:['E aí, {nick}! O que vai ser hoje?','Chegou cheirando a maresia! O que manda?','Balança calibrada, moedas contadas. Bora negociar?'],
  talk:()=>[ 'Sabia que peixe pesado vale mais? Um robalo gordo paga meu almoço da semana!','Minha avó dizia que o Koi Celestial só aparece pra quem tem paciência. Ela nunca pescou um.','Garrafa com mensagem? Eu compro! Adoro uma fofoca de outro continente.',
   isNight()&&'A essa hora os peixes raros ficam mais ousados... a lua mexe com eles.',S.bag.length>=bagCap()-2&&'Essa bolsa tá estourando! Despeja tudo aqui no balcão, vai.',tierOf(S.fame)>=4&&`Pescador ${TIERN[tierOf(S.fame)]}! Já pesca mais que eu na sua idade. Quase.`,FISH.some(f=>f.r===4&&S.dex[f.id])&&'Ouvi dizer que você fisgou uma LENDA. A ilha inteira tá falando!'].filter(Boolean)},
 varas:{id:'elara',n:'Elara Brasa',role:'Ferreira de Varas',c:{skin:'#f4c8a8',hair:'#b05a28',shirt:'#7a6a58',pants:'#4a3a2a',hat:'#c03028',hatT:'bandana',long:1,goggles:1,apron:'#6a4428'},v:{f:250,type:'square',var:.2,sp:42},
  first:['Opa! Cuidado com as faíscas. Eu sou a Elara, ferreira de varas.','Cada vara sai da minha forja com um temperamento: Normal, Boa, Excepcional, Excelente... e, se a maré ajudar, Obra-prima!','Ganhe fama pescando e eu libero varas de tier mais alto pra você.'],
  greet:['Bigorna quente, ideia quente! Precisa de uma vara?','Voltou! Quer arriscar uma forja?','O fogo tá no ponto. Vai querer o quê?'],
  talk:()=>{const t=tierOf(S.fame);return['Obra-prima é rara: uma em cem. Mas quando sai... ah, o brilho!','Vara boa não faz pescador bom. Mas ajuda MUITO.','Já tentei forjar uma vara de coral. Ficou linda e quebrou no primeiro lambari.',
   t<8&&`Uma vara T${t+1} te espera quando você juntar mais ${fmt(FAME_REQ[t+1]-S.fame)} de fama.`,isNight()&&'Trabalho melhor de noite. O fogo da forja fica mais bonito.'].filter(Boolean)}},
 taverna:{id:'mel',n:'Dona Mel',role:'Taverneira da Sereia',c:{skin:'#b07850',hair:'#2a1810',shirt:'#e8dcc8',pants:'#7a2a2a',hat:'#d8a020',hatT:'scarf',long:1,ear:1},v:{f:330,type:'triangle',var:.18,sp:40},
  first:['Bem-vindo à Taverna da Sereia, querido! Eu sou a Mel.','Aqui se reúnem os melhores pescadores do arquipélago. Por algumas moedas, alguém pode entrar pra sua tripulação.','Uns são comuns, outros... lendários. Dizem que até a Iara já sentou naquele banquinho ali.'],
  greet:['Entra, entra! Tem caldo de peixe quentinho.','Olha quem voltou! {nick}, procurando companhia pra pescar?','Senta aí, a casa é sua!'],
  talk:()=>['O Velho Netuno jura que já pescou um Kraken com a mão. Eu sirvo o caldo dele sem perguntar.','Pescador repetido ganha estrela, viu? Experiência conta!','Quer um conselho? O Bento Paciência faz os peixes morderem rapidinho.','A Capitã Coral não sai do mar aberto. Diz que terra firme dá enjoo.',
   isNight()&&'De noite a taverna lota. Todo mundo com uma história de peixe que fugiu.'].filter(Boolean)},
 estaleiro:{id:'silas',n:'Capitão Silas',role:'Mestre do Estaleiro',c:{skin:'#d8a078',hair:'#a8a8a8',shirt:'#5a6a3a',pants:'#3a3028',hat:'#22242c',hatT:'captain',beard:'#b8b8b8'},v:{f:92,type:'sawtooth',var:.1,sp:30},
  first:['Ahoy, marujo! Capitão Silas, mestre do estaleiro.','Da praia você só pega peixe miúdo. Os grandes moram no Mar Aberto, e lá só se chega de barco.','Complete suas missões iniciais, até forjar a vara T3, e a Jangada é presente meu! Depois é só ir até a beira d’água e apertar E.'],
  /* entrega da Jangada (prêmio das missões iniciais) */
  gift:['{nick}! Chega mais, marujo. Andei de olho em você: um peixinho aqui, outro ali... e agora olha só essa vara na sua mão!','Eu também comecei assim, na beira da praia. Até que um velho capitão me deu um barco e só pediu uma coisa em troca.','“Não deixa ele parado no cais.” Foi tudo o que ele disse.','Esse barco já se aposentou. Mas passei umas noites lixando as tábuas dele, e elas viraram outra coisa... Olha ali na água.','É uma Jangada. A SUA Jangada.'],
  gifted:['Ha! Olha só esse brilho no olho! Ela não é bonita, mas boia. E nunca me deixou na mão.','Na beira d’água, aperte E pra embarcar. No cais, aperte M e escolha a Ilha Brasa: com a sua vara, é o melhor lugar pra estrear. Os peixes de fogo valem mais!','Agora a promessa passa pra você, {nick}: não deixa ela parada no cais. Boa maré!'],
  greet:['Ahoy! Vento bom pra navegar hoje.','Precisa de um casco novo, {nick}?','O mar tá chamando. Vai atender?'],
  talk:()=>['O Abismo tem ondas bravas. Só Bote a Vela pra cima aguenta aquilo.','Lá no Abismo dizem que mora um Kraken Bebê. Bebê... de vinte metros.','Cada barco aumenta a sua bolsa. Mais espaço, mais peixe, mais moeda!',
   !S.boats.length&&'Forje uma vara T3 e volte aqui. Tô preparando uma surpresa que boia!',S.boats.includes('jangada')&&'E a Jangada, tá navegando? Lembra da promessa: nada de deixar ela parada no cais!',isNight()&&'Mar de noite é traiçoeiro, mas os peixes raros adoram.',S.boats.includes('traineira')&&'Traineira Real! Agora sim, você é dono do mar.'].filter(Boolean)},
};

