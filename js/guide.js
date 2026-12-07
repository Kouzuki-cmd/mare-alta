/* Maré Alta · guide.js */
/* ---------- Guia do jogo (tecla H): explica cada sistema em poucas linhas. Preços e limites vêm de data.js */
let guideTab='inicio';
const gRow=(ic,t,d)=>`<div class="gr"><i>${ic}</i><div><b>${t}</b><small>${d}</small></div></div>`;
const gTable=(hd,row)=>`<div class="gt">${hd.map(x=>`<u>${x}</u>`).join('')}${[1,2,3,4,5,6,7,8].map(t=>`<b style="color:${TIERC[t]}">T${t}</b>${row(t).map(x=>`<span>${x}</span>`).join('')}`).join('')}</div>`;
const TCOR=['','Cinza','Bronze','Verde','Azul','Vermelho','Laranja','Amarelo','Branco e dourado'];
const NPCJOB={mercado:'Compra seus peixes.',varas:'Forja varas de todos os tiers.',bolsas:'Costura bolsas de todos os tiers.',taverna:'Recruta pescadores, cada um com um bônus.',estaleiro:'Vende barcos e dá a Jangada de presente.'};
const GUIDE={
 inicio:['Começo',()=>'<p class="sub">O caminho é sempre este: <b>pescar, vender, melhorar o equipamento e pescar peixes maiores</b>.</p>'
  +gRow('🎣','1. Pesque','Vá a um cardume (os círculos na água), mire nele, segure o clique e solte.')
  +gRow('💰','2. Venda','Leve os peixes ao Seu Barnabé, no Mercado. Peixe pesado, raro e de tier alto vale mais.')
  +gRow('⭐','3. Ganhe fama','Cada peixe dá fama. Ela sobe seu tier de Pescador e libera varas e bolsas melhores.')
  +gRow('🛠️','4. Melhore','Vara nova pesca cardumes de tier maior. Bolsa nova carrega mais peixes e mais peso.')
  +gRow('⛵','5. Navegue','Complete as missões iniciais e ganhe a Jangada do Capitão Silas.')
  +'<h3>Quem é quem na vila</h3>'+Object.entries(NPCS).map(([k,n])=>`<div class="gr"><img src="${portraitOf(n.id,n.c)}" alt=""><div><b>${n.n}</b><small>${NPCJOB[k]}</small></div></div>`).join('')
  +'<h3>Teclas</h3><p class="sub"><b>WASD</b> andar · <b>E</b> falar e embarcar · <b>Espaço</b> pescar · <b>M</b> viajar (no cais) · <b>I</b> Bolsa · <b>K</b> Destino · <b>C</b> Coleção · <b>J</b> Conquistas · <b>H</b> Guia · <b>O</b> Ajustes · <b>N</b> música</p>'],
 pesca:['Pesca',()=>gRow('🎯','Arremesso','Segure o clique mirando na água. Quanto mais cheia a barra, mais longe vai a isca. Acerte os círculos do cardume.')
  +gRow('❗','Fisgada','Quando aparecer o <b>!</b>, clique rápido. Se precisar de mais tempo, ligue a Fisgada fácil nos Ajustes.')
  +gRow('🟩','Cabo de guerra','Segure para puxar a boia e solte para ela voltar. No <b>verde</b> a barra enche, no <b>amarelo</b> ela desce e no <b>vermelho</b> a linha arrebenta.')
  +gRow('🐟','Cardumes','O número é o tier. Um <b>X</b> ao lado quer dizer que sua vara não aguenta. Depois de algumas fisgadas o cardume some e outro nasce longe dali.')
  +gRow('🍀','Sorte','Aumenta a chance de peixes raros. Vem da vara, do pescador, da especialização na água e da noite (+15%).')
  +gRow('🌊','Especialização','Pescar muito numa água dá mais sorte e faixa verde maior nela. Veja seu nível no Destino (K).')],
 tiers:['Tiers e cores',()=>'<p class="sub">Tudo vai do T1 ao T8, sempre com a mesma cor: cardumes, varas, bolsas e os detalhes dos peixes.</p>'
  +gTable(['Tier','Cor','Pescador','Fama'],t=>[TCOR[t],TIERN[t],fmt(FAME_REQ[t])])
  +`<p class="sub">Você tem <b>${fmt(S.fame)}</b> de fama: Pescador ${TIERN[tierOf(S.fame)]} (T${tierOf(S.fame)}).</p>`
  +gRow('💎','Tier não é raridade','O tier diz o quanto o peixe é forte. A raridade diz o quanto ele é difícil de aparecer: '+RAR.map(r=>r.n).join(', ')+'.')],
 qualidade:['Qualidade',()=>`<p class="sub">Toda vara e toda bolsa tem um <b>tier</b>, que você escolhe, e uma <b>qualidade</b>, que sai na sorte:</p>${qOdds()}`
  +gRow('🔨','Fabricar','Pague o preço do tier e receba uma peça com qualidade sorteada.')
  +gRow('🎲','Quer uma melhor?','A qualidade da peça não muda depois de pronta. Faça outra do mesmo tier e tente a sorte de novo.')
  +gRow('🎣','O que melhora na vara','Alcance, sorte, faixa verde e rapidez da mordida.')
  +gRow('🎒','O que melhora na bolsa','Mais quilos e mais espaços.')
  +gRow('♻️','Desmontar','Na Bolsa (I), peças que você não usa devolvem 25% do preço.')],
 bolsa:['Bolsa e peso',()=>`<p class="sub">A bolsa tem dois limites: <b>espaços</b> (quantos peixes) e <b>quilos</b> (quanto eles pesam juntos). Ela enche quando acaba um dos dois. A sua agora:</p>${meters()}`
  +gTable(['Tier','Espaços','Peso','Preço'],t=>[BAGN[t],fmt(BAGK[t])+' kg',fmt(BAGP[t])])
  +gRow('⛵','O porão soma',BOATS.map(b=>`${b.n}: +${b.bag} espaços e +${fmt(b.kg)} kg`).join(' · ')+'. Vale só o barco em uso.')
  +gRow('🐋','O último peixe sempre entra','Se ainda sobra um pouco de peso, dá pra pescar, e o peixe entra mesmo passando do limite.')
  +gRow('💡','Dica','Se a bolsa enche com poucos peixes, o que falta são quilos: suba o tier dela.')],
 mundo:['Barcos e ilhas',()=>BOATS.map(b=>gRow('⛵',b.n,`${b.d} ${b.gift?'Presente do Capitão Silas.':fmt(b.p)+' moedas.'}`)).join('')
  +gRow('🗺️','Viajar','No cais, aperte <b>M</b> e escolha a ilha. As lojas ficam só na Ilha do Anzol, então volte para vender.')
  +'<h3>Águas da Ilha do Anzol</h3>'+Object.entries(ZINFO).map(([z,w])=>gRow({lago:'🏞️',costa:'🏖️',mar:'🌊',abismo:'🌑'}[z],`${w.n} · T${w.t[0]} a T${w.t[1]}`,{lago:'A pé, ao lado da vila.',costa:'A pé, em volta da ilha.',mar:'De barco. T1 a T3 perto da ilha, T4 em diante espalhados pelo mar.',abismo:`Só de ${boatCls(ABYSS_CLS).n} ou melhor.`}[z])).join('')
  +'<h3>Tripulação</h3>'+gRow('🍻','Pescadores',`A Dona Mel recruta por ${fmt(RECRUIT)} moedas. Você usa um por vez. Os repetidos viram estrelas, e cada estrela dá +20% no bônus.`)]};
PANELS.guia=()=>['Guia do jogo',`<div class="tabs">${Object.entries(GUIDE).map(([k,g])=>`<button data-a="gtab" data-v="${k}" class="${guideTab===k?'on':''}">${g[0]}</button>`).join('')}</div>${GUIDE[guideTab][1]()}`];
