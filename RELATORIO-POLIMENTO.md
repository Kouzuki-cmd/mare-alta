# Maré Alta: relatório consolidado dos 12 especialistas

Os 12 especialistas encontraram 132 problemas. Depois de juntar os repetidos (vários foram achados por 3 ou 4 especialistas), sobraram **52 itens**.
Os IDs entre parênteses são os originais de cada especialista.
**🤖 = conserto automático** (bug puro). **🙋 = precisa da sua aprovação** (muda design, balanceamento ou sensação de jogo).

---

## 🔴 Crítico

| # | Problema | Onde | Origem | Tipo |
|---|---|---|---|---|
| C1 | Tocar ou segurar **em cima da barra do cabo de guerra**, do tutorial ou do cartão de captura não faz nada: a linha arrebenta. No celular, apertar a barra é o gesto natural. | CSS `#reel/#tut/#catch` + `pointerdown` só no canvas (linha 732) | BUG-1, QA-2, UI-1, A11Y-1 | 🤖 |
| C2 | **Save corrompido vira save vazio em 5s.** Se o JSON estiver estragado, o jogo volta pro zero e o autosave grava por cima. Também não há validação: `rods:null`, moedas como texto ou peixe inexistente na bolsa fazem a Bolsa e o Mercado travarem. | linhas 328–341, 1014 | SAVE-1, SAVE-2, SAVE-3, SAVE-4, BUG-11 | 🤖 |
| C3 | **O balão "E · Embarcar" fica em cima do "!".** Clicar no "!" embarca ou desembarca e perde o peixe. Clicar no balão durante um diálogo também reinicia a conversa. | linhas 765, 808 | QA-1, QA-9, BUG-4 | 🤖 |
| C4 | **Arremesso travado.** Alt+Tab, arrastar o mouse pra fora, botão direito ou gesto do sistema no celular durante a carga deixam o boneco preso até o próximo clique, que lança a isca sozinho. | linhas 732–751 | PHY-1, PHY-2, BUG-7, QA-4 | 🤖 |
| C5 | **Bug de sorteio de raridade.** Num cardume T4 da Costa, o Peixe-Sereia (Lendário) sai em ~8% das capturas em vez de ~1%, porque quando falta peixe comum o jogo sorteia qualquer peixe. A Costa T4 vira a estratégia que domina tudo. | linha 617 | BAL-1 | 🤖 *(é bug, mas vai deixar as lendas raras como deveriam)* |
| C6 | **Duas abas abertas apagam o progresso uma da outra.** | autosave, linha 1014 | SAVE-5, QA-3 | 🤖 |
| C7 | **"Tocar minha música" continua tocando com a aba escondida.** | visibilitychange, linha 750 | AUD-1, QA-12 | 🤖 |

## 🟠 Alto

| # | Problema | Origem | Tipo |
|---|---|---|---|
| A1 | "Rever tutorial" dá erro no console; ele também pode ser cancelado por um timer antigo | BUG-2, BUG-8 | 🤖 |
| A2 | **Exploit:** "Rever tutorial" antes de cada lenda deixa o peixe 40% mais fraco (o Kraken vai de 37% para 97% de chance) | BAL-4 | 🤖 |
| A3 | Dá pra pescar no Mar Aberto **a pé** e no Abismo **de Jangada**, porque o alcance passa a faixa de água rasa. Isso pula a trava dos barcos | BUG-3 | 🤖 |
| A4 | Forjar uma vara pior **equipa ela sozinha** (troca a sua Obra-prima T5 por uma T1). Recrutar alguém novo também troca o pescador ativo. Trocar de barco ou pescador pode deixar a bolsa em "70/35" | QA-5, QA-6, QA-8, BUG-6 | 🤖 |
| A5 | Avisos (toasts) ficam **escondidos atrás do painel** (ex.: "Vendido por X") | UI-2 | 🤖 |
| A6 | HUD sobrepondo: o objetivo cobre "Bolsa 0/25". No celular de 375px, o relógio cobre o nível. No celular deitado, o tutorial cobre tudo. Falta área segura do iPhone (notch). O minimapa fica cortado no celular | UI-3, UI-4, UI-5, UI-10, VFX-10 | 🤖 |
| A7 | **Performance:** em telas 4K ou tablets o canvas fica gigante (8 MP por frame). Há 2 camadas de espuma quase vazias pintadas na tela toda. O balão é recriado como HTML a cada frame. O jogo continua desenhando a 60fps atrás do painel aberto | PERF-1, PERF-2, PERF-3, PERF-6, PERF-9, PERF-10 | 🤖 |
| A8 | **Casas tortas:** a parede direita de todas as casas fica 8px acima de onde deveria (degrau escuro no beiral) | VFX-1 | 🤖 |
| A9 | **À noite o "!" fica quase invisível**, porque o escurecimento é aplicado por cima dele e dos rótulos T1–T8 | VFX-3 | 🤖 |
| A10 | O vermelho de "cardume bloqueado" é igual à cor do T5, e T1 e T2 têm a mesma cor. Daltônicos não distinguem. Vou acrescentar um X no rótulo | VFX-4, A11Y-7 | 🤖 |
| A11 | **Quem joga só no teclado não consegue mirar:** o Espaço lança na direção do mouse parado. Vou fazer mirar no cardume mais próximo | A11Y-3, BUG-10 | 🤖 |
| A12 | Botões de compra ficam cinza **sem dizer quanto falta**. O painel abre rolado no fim e a vara forjada aparece fora da tela. Abrir a Bolsa durante o cabo de guerra não responde nada | UI-6, UI-8, UI-11 | 🤖 |
| A13 | Áudio: não há compressor (sons juntos podem estourar). A tecla **M apaga o volume que você escolheu** (20% volta pra 55%). A música gagueja na fronteira entre mar e abismo. No iPhone o som pode morrer depois de uma ligação | AUD-2, AUD-3, AUD-4, AUD-8, AUD-10 | 🤖 |
| A14 | Colisão testa só o centro do boneco: os pés entram nas árvores, o barco sobe meio tile na areia e dá pra passar por quinas na diagonal | PHY-3, PHY-4 | 🤖 |
| A15 | Linha de pesca passa **por cima** das árvores e casas na frente do jogador. O NPC do Estaleiro fica escondido atrás da casa | VFX-2, VFX-8 | 🤖 |

## 🙋 Precisa da sua aprovação (design, balanceamento, sensação)

| # | Proposta | Origem | Minha recomendação |
|---|---|---|---|
| D1 | **Lendas quase impossíveis.** Com reação humana normal (250ms), a chance de pegar um lendário fica abaixo de 2%. Proposta: limitar o puxão do peixe a 1,6 (hoje 1,9), puxões com no mínimo 0,35s, faixa amarela um pouco maior | BAL-5 | ✅ Sim |
| D2 | **Tiers vazios:** a vara T4 no Mar só pesca Cavala, a Costa não tem peixe T2 e o Abismo T6 só tem Peixe-Lanterna. Proposta: Dourado passa a T4, **2 peixes novos na Costa** (Xaréu T2, Corvina T2), uma Barracuda T4 no Mar e a Enguia passa a T6 | BAL-2, BAL-6, BAL-11 | ✅ Sim |
| D3 | **Muro de moedas no fim:** a vara T7 custa 60.000 e a T8 custa 150.000 (~190 capturas cada). Proposta: 40.000 e 90.000 | BAL-3 | ✅ Sim |
| D4 | **Começo monótono:** os primeiros ~28 peixes são todos iguais. Proposta: T2 com 150 de fama (hoje 250) e 5 cardumes no Lago (hoje 3) | BAL-7, BAL-8 | ✅ Sim |
| D5 | Recrutar alguém que já está **5★ gasta 300 moedas à toa**. Opções: (a) sortear só quem não está no máximo, (b) devolver metade | BUG-5, QA-7, BAL-9 | (a) |
| D6 | O bônus de venda da Iara vale na hora de vender, então dá pra trocar pra ela só pra vender. Proposta: o valor fica fixado na hora da captura | BAL-10 | ✅ Sim |
| D7 | **Game feel:** clicar um pouquinho antes do "!" conta como fisgada (150ms de tolerância) em vez de recolher a linha. A carga não perde os 180ms iniciais e dá um "ding" quando enche. A captura tem impacto (pausinha de 0,06s, respingo na boia, flash suave só pra lendário). A linha arrebentando tem tremor. A boia afunda na fisgada e o celular vibra. A câmera acompanha um pouco a boia. Aparece uma marquinha onde você clicou pra andar. O barco tem embalo. Os painéis abrem e fecham com animação | FEEL-1 a FEEL-10 | ✅ Sim, tudo com opção **"Tremor de tela"** em Ajustes, desligado se o sistema pedir menos movimento |
| D8 | **Sons novos:** captura com som diferente por raridade + "ding" de espécie nova, sons de carregar, de zona do cabo de guerra, de desembarcar, de passos e de abrir painel, fanfarra de nível e de objetivo cumprido, música abaixando na fisgada | AUD-5, AUD-6, AUD-7, AUD-9 | ✅ Sim |
| D9 | **Confirmar compras caras** (barco, vara T4+, "vender tudo" com raro) com 2 cliques | UI-7 | ✅ Sim |
| D10 | **Acessibilidade em Ajustes:** "Modo calmo" (sem tremor nem piscar), "Fisgada fácil" (janela 2,5x maior), "!" maior no celular | A11Y-2, A11Y-6, A11Y-9 | ✅ Sim |
| D11 | No celular, o toque só vira arremesso se for na água (hoje um toque lento na grama vira arremesso). Clicar num NPC anda até ele **e já conversa** | PHY-6, PHY-8 | ✅ Sim |
| D12 | **Exportar, importar e apagar o save** em Ajustes (pra levar o progresso do arquivo local pro site) | SAVE-10 | ✅ Sim |
| D13 | A fonte vem do Google (quebra a regra de "sem nada externo", e sem internet a fonte muda). Opções: (a) trocar por fonte do sistema, (b) manter | ARCH-9 | Sua escolha: a fonte atual é bonita |
| D14 | As varas acumulam sem limite na Bolsa. Proposta: botão "Desmontar" que devolve 25% | QA-11 | ✅ Sim |

## 🟡/🟢 Médio e polimento (🤖 automáticos)

- **Arquitetura** (ARCH-1 a ARCH-8, ARCH-10):
  - preços e regras dos barcos e das varas lidos dos dados, sem números fixos no texto;
  - "Abismo exige barco 2" escrito num lugar só;
  - unidade da barra de objetivo sem depender do texto;
  - números formatados igual em todo lugar;
  - "equipe a vara T4" quando você tem a vara mas não está usando;
  - escapar texto em todo `innerHTML`.
- **Save:**
  - salvar ao esconder ou fechar a aba;
  - avisar se o navegador bloquear o save;
  - migração por versão (SAVE-6, SAVE-7, SAVE-8).
- **Performance:**
  - objetos estáticos pré-ordenados;
  - rótulos e anéis de cardume em cache;
  - noite mais barata;
  - menos nós de áudio;
  - menos lixo na inicialização (PERF-4, 5, 7, 8, 11, 12).
- **Visual:**
  - brilho dos lampiões sem tremer (VFX-6);
  - linha grudada na vara (VFX-9);
  - casas sem sumir na borda (VFX-7);
  - NPCs respirando de novo (VFX-11).
- **Acessibilidade:**
  - painel com foco e Tab preso nele, cards clicáveis pelo teclado (A11Y-4);
  - avisos lidos pelo leitor de tela (A11Y-5);
  - hachuras nas faixas perigosas do cabo de guerra (A11Y-8);
  - toast inicial alinhado com o tutorial, que só avança perto de cardume pescável (A11Y-10).
- **UI:**
  - balão maior e "Toque" em vez de "E" no celular (UI-9);
  - botões maiores no toque (UI-12).
- **Controles:**
  - clique em terra mais preciso, por causa da altura do chão (PHY-5);
  - multitoque (PHY-7);
  - teclado AZERTY (PHY-9);
  - suavização independente do FPS (PHY-10).
- **Outros:**
  - "recorde!" só quando bate o recorde mesmo (BUG-9);
  - duplo clique no Zarpar não faz andar (QA-10).

## Conflitos entre especialistas e como resolvi

- **Game Feel quer tremor e flash; Acessibilidade e Performance não.** Tudo fica atrás da opção "Tremor de tela". Vem desligada se o sistema pedir menos movimento. O flash é só pra lendário, fraquinho e sem piscar repetido.
- **Game Feel quer mais partículas; Performance quer menos.** Partículas só nos momentos importantes (captura e linha arrebentando), com o limite de 180 que já existe.
- **UI quer confirmação em compras; Game Feel quer menos atrito.** Confirmação só no que é caro ou raro.
- **Save sugere guardar a posição do jogador.** Não vou fazer: voltar na vila a pé é seguro e evita nascer no meio do mar.

## Ordem de implementação (um commit por lote)
1. 🔴 críticos C1–C7
2. 🟠 bugs A1–A15
3. 🟡/🟢 automáticos
4. 🙋 os itens D que você aprovar

---

# Fase 4 · Relatório final

Todas as mudanças ficaram em `index.html` (mais `README.md` no lote 4), no branch `polish/12-agent-pass`.

## O que foi corrigido

| Lote · commit | IDs | Resumo |
|---|---|---|
| 1 · ab893d2 | C1–C7 | Toque no cabo de guerra, save seguro com backup e checagem, fisgada que não é roubada pelo diálogo, arremesso que não trava, raridade sem sorteio injusto, troca de abas sem perder progresso, música pausando de verdade |
| 2 · b01e91e | A1–A15 | HUD com área segura, limite de pixels, cache de elementos, parede da casa, tutorial sem travar, bloqueio de Mar Aberto/Abismo, vara e pescador só trocam se forem melhores, bolsa não estoura, compressor de áudio, mira no teclado, colisão pelos cantos, linha e boia por cima da noite, marcador X nos cardumes travados |
| 3 · 560ebd3 | médios e polimento | Hachuras nas zonas vermelhas, foco e Tab presos no painel, leitor de tela, "Toque" no celular, clique certo em terra alta, multitoque, AZERTY, suavização independente do FPS, objetivos com textos e unidades certas, migração de save (VER/MIG) |
| 4 · fd55dad | D1–D6 | Lendários mais justos; Xaréu, Corvina e Barracuda; Dourado no T4 e Enguia no T6; varas T7 a 40 mil e T8 a 90 mil; T2 com 150 de fama; lago com cota 5; recrutar só sorteia quem tem menos de 5★ ("Tripulação completa" no fim); valor do peixe fixado na hora da captura |
| 5 · 13c73da | D7–D12, D14 | Fisgada aceita clique até 150 ms antes do "!", carga guarda o tempo já segurado e faz "ding" quando enche, hit-stop, tremor opcional, flash só para lendário, linha estalando, vibração, câmera olha pra boia, marcador de clique e X quando não dá pra ir, barco com embalo, animação de painel e toast, sons por raridade e de espécie nova, fanfarra de nível e de objetivo, sons de zona, passos, painel, erro e desembarque, música abaixa na fisgada, confirmação em duas etapas, Modo calmo, Fisgada fácil, "!" maior no celular, toque só carrega arremesso na água, clicar no NPC leva até ele e abre a conversa, exportar/importar/apagar save, desmontar vara (25%) |

## O que NÃO foi feito, e por quê

- **D13 (fonte do Google):** fica como está, porque não havia recomendação e o visual depende dela.
- **Balanço de passos ao andar (parte do D7):** pulei de propósito. Seria 1 px pra cima e pra baixo enquanto anda, e isso pode parecer de novo o tremor que você pediu pra tirar.
- **Normalização geral de volume (D8):** só ajustei os sons novos. Mexer nos antigos muda o "timbre" do jogo e precisa do seu ouvido.
- **ARCH-10 (escapar textos):** não precisa, porque todos os dados são fixos no código. O apelido já é escapado.
- **PERF-4, PERF-5 e PERF-8** (pré-ordenar objetos, cache dos rótulos, reorganizar os nós de áudio): arriscado demais pro pouco que ganharia.
- **SAVE-9 (salvar a posição do jogador):** de propósito. Recomeçar na vila evita nascer no meio do mar.

## Checklist de teste manual

1. Abra o jogo, escolha um apelido e clique em Zarpar duas vezes rápido. O personagem não pode sair andando.
2. Clique no chão: aparece um círculo onde você clicou. Clique numa árvore ou na água longe: aparece um X vermelho se não der pra ir.
3. Clique num lojista: o personagem anda até ele e a conversa abre sozinha.
4. Segure o clique num cardume T1: tem "tic-tic" subindo e um "ding" quando a barra enche. Solte e a câmera vai um pouco em direção à boia.
5. Clique um tiquinho antes do "!": a fisgada tem que valer.
6. No cabo de guerra, entre no amarelo e no vermelho: cada zona tem som. No vermelho a tela treme de leve, a menos que o Modo calmo esteja ligado.
7. Deixe a linha arrebentar: estalo, tremor e risquinhos brancos. Pegue um peixe: som diferente pra cada raridade, mais um "plim" se for espécie nova.
8. Ajustes → Acessibilidade: ligue o Modo calmo. O "!" para de piscar, o farol para de girar e a tela não treme mais. Ligue a Fisgada fácil e veja se sobra bem mais tempo no "!".
9. Ajustes → Progresso: clique em "Baixar save" (vem um arquivo .json), depois em "Carregar arquivo", escolha esse arquivo e confirme. O jogo recarrega com o mesmo progresso. "Ver código" e "Colar código" continuam funcionando pra quem prefere texto.
10. Na loja da Elara ou do Silas, clique em "Faltam X": tem que tocar um som de erro e aparecer o aviso. Compre uma vara T4+ ou um barco: o botão pede "Confirmar?" antes.
11. Na Bolsa → Varas, desmonte uma vara que não está em uso. Ela some e você recebe 25% do preço. A vara em uso não tem o botão.
12. Na Taverna com todos os pescadores em 5★: o botão vira "Tripulação completa".
13. No celular, toque no chão: o personagem só anda, sem carregar arremesso. Segure na água: carrega o arremesso. O "!" aparece maior.
14. Venda um peixe e depois troque de pescador: o preço daquele peixe não muda.

## Top 5 sugestões para a próxima rodada

1. **Mapa maior em pedaços (chunks)**, com ilhas novas pra cada água. A estrutura de camadas atual já permite isso.
2. **App de PC instalável** com Tauri (leve) ou PWA (mais simples). O exportar/importar save já ajuda a levar o progresso.
3. **Recompensas nos objetivos da jornada** (moedas, isca, cosmético) pra cada passo dar vontade de seguir.
4. **Iscas e clima** (chuva, neblina) mudando quais peixes aparecem, pra dar mais motivo de voltar a cada água.
5. **Missões diárias do Mercado** ("traga 3 Corvinas"), pra ter um loop curto além da progressão longa.
