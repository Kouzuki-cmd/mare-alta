# Maré Alta — Design da expansão

Documento vivo: o que a gente decidiu junto, e o que já foi feito. ✅ = pronto · 🔨 = em andamento · ⬜ = planejado

## Decisões
- **Só PC.** O suporte a celular sai na Fase 1. No celular aparece um aviso de que o jogo é feito pra PC.
- **Código dividido em arquivos** (`css/`, `js/`), sem nada externo. Roda no GitHub Pages, abrindo o `index.html` direto e, no futuro, como app de PC.
- **Não é MMO.** Um jogador só, mundo grande e cheio de vida.
- **Rankings entre jogadores (bem lá na frente):** XP de pesca, quantidade de peixes raros, épicos e lendários pescados, e todo ranking que der pra criar. Por isso o progresso precisa ser contado com cuidado desde já.
- **Cardumes de tier alto são raros**, quase como no Albion (sem exagero, porque é solo). Ficam espalhados pelo mar inteiro: você está navegando e de repente acha um T8. Cada água tem uma raridade (`rar`): cada tier acima aparece `rar` vezes o anterior, ou pesos fixos (`tw`). Abismo: T6 80%, T7 16%, T8 4%.
- **Começo do jogo leve:** T2 pede 80 de fama e vara de 100 moedas; T3 pede 400 de fama e vara de 350. A Jangada não se vende (`gift` em `BOATS`): é presente do Silas, com diálogo próprio, ao completar as 5 primeiras missões (até a vara T3). Lago: T1 42%, T2 42%, T3 16%. Costa: T1 38%, T2 41%, T3 15%, T4 6%. Mar Aberto: T1 a T3 perto da ilha e T4 a T6 espalhados (`deep` em `ZONES`: cardume T4+ só dá peixe graúdo). Cada água da ilha inicial tem um mínimo garantido por tier (`min` em `ZONES`), para ninguém acabar com os T2 pescando. Cardume esgotado renasce longe do lugar antigo.
- **Ritmo Equilibrado:** fama e moedas chegam quase juntas em cada tier. Fama T4–T8: 2.500, 9.000, 27.000, 80.000, 200.000. Varas T4–T8: 1.700, 6.000, 16.000, 42.000, 105.000. Bote 6.000 e Traineira 50.000. Na simulação, do zero até ter tudo leva umas 4h40, já com as bolsas.
- **Varas e bolsas seguem as mesmas regras** (`js/gear.js`): T1 a T8 liberados pela fama, qualidade sorteada ao fabricar (60/25/10/4/1%). A qualidade é da peça e não muda: quem quer uma melhor compra outra (não existe reroll). Bolsas: Tião Retalho, o bolseiro. Preços, espaços e quilos em `BAGP`, `BAGN` e `BAGK`.
- **Cor de cada tier** (`TIERC`): cinza, bronze, verde, azul, vermelho, laranja, amarelo e branco com dourado. Vale para cardumes, varas, bolsas e para as costas, nadadeiras e cauda dos peixes. Corpo, desenho da pele e traços (`FEAT`) são de cada espécie.
- **Guia do jogo** (tecla H, `js/guide.js`): todo sistema novo ganha uma explicação curta lá.
- **Ilhas grandes:** raio de ~45 tiles no Anzol e ~58 na Brasa (`isle` em `ZONES`), em mapas de 420×420, com vila e lago perto do cais, trilhas, matas, clareiras e lagoas. As próximas ilhas usam o mesmo gerador (`genIsle`). As clareiras são espaço para povoados, casa, caça e missões.
- **Conquistas** (tecla J, `js/achievements.js`): todas medem evolução e ficam em `S.ach`. **Tempo de jogo** em `S.play` e moedas ganhas com vendas em `S.earned`, já pensando nos rankings.

## Mundo: biomas e tiers (estilo Albion)
- **Ilha do Anzol** é a ilha inicial e o centro: vila, cais e lojas. Tem peixes T1–T3.
- **4 biomas**, cada um com **3 mapas de tier**:

| Bioma | Mapa T1 | Mapa T2 | Mapa T3 |
|---|---|---|---|
| 🔥 Fogo (vulcânico) | peixes T1–T3 | peixes T3–T6 | peixes T6–T8 |
| ❄️ Gelo | T1–T3 | T3–T6 | T6–T8 |
| 🌲 Floresta | T1–T3 | T3–T6 | T6–T8 |
| 🐊 Pântano | T1–T3 | T3–T6 | T6–T8 |

- Cada mapa é uma **ilha grande** com sua própria vila ou povoado nos tiers mais baixos e postos avançados nos mais altos.
- **Viagem por barco:** no cais você abre o **mapa-múndi** e escolhe o destino. O barco precisa ter classe suficiente pro tier. Cada mapa carrega separado (tela de viagem), pra não pesar. Dentro de cada mapa, o desenho é feito em pedaços (chunks).

## Peixes por habitat
Cada peixe tem bioma, tier e **habitat**: lago, rio, mangue, costa, recife, alto mar ou abismo. Alguns também dependem de hora ou clima.
- Tubarão: só em alto mar, longe da costa.
- Bagre e enguia: em lagos e rios.
- Peixes de lava no Fogo, peixes do gelo no Gelo, e assim por diante.

## Peso, bolsas, barco e armazém
- ✅ A bolsa conta **espaços e quilos** e enche quando acaba um dos dois. O último peixe pode passar do peso, para ninguém perder uma captura rara.
- ✅ **Porão do barco:** por enquanto, cada barco soma espaços e quilos à bolsa.
- **Descarregar no cais:** o peixe fica no barco e você leva ao vendedor só o que a bolsa aguenta, fazendo várias viagens.
- **Armazém:** um baú na sua casa e um armazém no centro de cada povoado. Cada um guarda só o que está naquele lugar.

## Peixe estraga + gelo
- O peixe perde frescor com o tempo: **fresco → passado (vale menos) → estragado** (serve só de isca ou adubo).
- O **gelo** no porão ou na bolsa conserva o peixe por mais tempo.
- O gelo é coletado com uma **picaretinha** em blocos de gelo, principalmente no bioma Gelo, e tem tiers de picareta.

## Profissões (especialização estilo Albion)
- 🎣 **Pesca** (já existe), especializada por água ou bioma.
- ⛏️ **Coleta de gelo** com picareta.
- 🏹 **Caça** de animais para pegar couro, ossos e penas, com tiers por bioma.
- 🧵 **Artesão de couro:** fabrica **bolsas** T1–T8.
- **Venda de bolsas só sob encomenda:** as lojas pedem uma quantidade limitada, que se renova com o tempo, pra não sobrar dinheiro sem ter onde gastar.

## Povoados e NPCs
- Moradores com rotina (casa, trabalho, taverna à noite), gostos e desgostos.
- **Amizade com corações**, presentes e conversas novas.
- **Flerte, namoro e casamento** com pretendentes mulheres. Depois de casar, ela vem morar na sua casa e ajuda no dia a dia.
- **Casa do pescador** melhorável: baú, aquário e decoração.

## Mais tarde
Clima e iscas, missões dos lojistas, recompensas da jornada, torneios de pesca e o app de PC (Tauri).

## Fases
1. ✅ **Fundação:** dividir o código, tirar o suporte a celular, criar o sistema de mapas por zona (viagem e carregamento) e habitats, preparar o save pra crescer (versão 2).
   - Feito: código em `css/` e `js/`; só PC; câmera mais distante em tela cheia; zonas em `ZONES` (`js/data.js`) com águas, tiers e cardumes por mapa; cada peixe tem `bio` (bioma) e `z` (habitat); mapa-múndi no cais (tecla **M**) com tela de viagem; save versão 2 lembra a ilha atual (`S.zone`).
   - Ilha de teste: **Ilha Brasa** (Fogo T1) com 9 peixes de fogo. Os outros 11 mapas aparecem como "Em breve".
   - Pendente pra decidir: a Ilha do Anzol ainda tem peixes T1–T8 (pra não tirar conteúdo de quem já joga). Quando os biomas estiverem prontos, ela passa a ser só T1–T3.
2. 🔨 **Peso (feito), porão separado, descarregar e armazém** + frescor e gelo (com picareta).
3. ⬜ **Primeiro bioma completo** (3 mapas) com peixes novos, pra testar o ciclo inteiro.
4. ⬜ **Caça + artesão de couro + bolsas sob encomenda.**
5. ⬜ **Os outros 3 biomas.**
6. ⬜ **Moradores, amizade e presentes.**
7. ⬜ **Romance, casamento e casa.**
8. ⬜ **Clima, iscas, missões e torneios.**
