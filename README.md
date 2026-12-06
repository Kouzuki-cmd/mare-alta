# Maré Alta: Ilha do Anzol 🎣

Um jogo de pesca em pixel art com câmera isométrica, feito num único arquivo HTML (canvas + JavaScript puro, sem imagens externas).

## Como jogar

**Jogue online:** https://kouzuki-cmd.github.io/mare-alta/

Ou abra o `index.html` no navegador. Não precisa instalar nada.

- **WASD** ou clique no chão para andar · **E** para falar e interagir
- **Segure o clique** mirando um cardume para carregar o arremesso
- Quando aparecer **!**, clique rápido para fisgar
- No cabo de guerra: **segure** para puxar a boia, **solte** para ela voltar. Fique no **verde**; o amarelo é perigo e o vermelho arrebenta a linha
- Tem tutorial de pesca na primeira vez, e dá pra escolher seu próprio apelido
- **I** Bolsa · **K** Livro do Destino · **C** Coleção · **O** Ajustes · **M** liga e desliga a música

## O que tem no jogo

- **Pesca em cardumes**: cada cardume tem um tier (T1–T8) e acaba depois de algumas fisgadas.
- **32 peixes em 4 águas**: Lago Sereno, Costa Dourada, Mar Aberto e Abismo Azul, com 5 raridades e uma lenda em cada água.
- **Livro do Destino**: a fama libera os tiers de Pescador (Novato → Ancião), e cada água tem a sua especialização até o nível 100.
- **Varas T1–T8** com qualidade aleatória: Normal, Boa, Excepcional, Excelente e Obra-prima.
- **8 pescadores recrutáveis** na Taverna, de Comum a Lendário, cada um com um bônus passivo.
- **3 barcos** para chegar ao mar aberto e ao Abismo.
- **Lojistas com diálogo** e voz no estilo "blip": Seu Barnabé, Elara Brasa, Dona Mel e Capitão Silas.
- **Ciclo de dia e noite** com lampiões, farol, vagalumes e +sorte à noite.
- **Trilha sonora original em chiptune**, gerada por WebAudio, com opção de tocar a sua própria música.
- **Gráficos Alto/Baixo** para manter o jogo leve.

O progresso fica salvo no `localStorage` do navegador.

## Para desenvolver

O código fica dividido em `css/style.css` e `js/*.js`, carregados em ordem pelo `index.html`. Pra testar localmente com save funcionando:

```
node tools/serve.js
```

Depois abra http://localhost:8080. O plano da expansão está em `DESIGN-EXPANSAO.md`.
