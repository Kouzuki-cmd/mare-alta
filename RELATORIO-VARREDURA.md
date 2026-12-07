# Relatório da varredura (06/12/2026)

Leitura do código, testes no navegador contra a versão anterior e um robô que joga com entradas aleatórias.

## Erros consertados

| # | Problema | Agora |
|---|---|---|
| 1 | Ctrl+C, Ctrl+O, Ctrl+J etc. também abriam painéis do jogo ou faziam o pescador andar | Atalhos com Ctrl, Alt ou Windows/Command são ignorados pelo jogo |
| 2 | O preenchimento automático do navegador causava erro no teclado | Teclas sem nome são ignoradas |
| 3 | Dava para trocar para a Jangada com o casco encostado no Abismo, e ela ficava presa | O jogo confere os quatro cantos do casco |
| 4 | Comprar um barco pior trocava o barco em uso por ele | Só troca se o novo for melhor |
| 5 | "Confirmar?" vencia em 4 segundos, mas o texto continuava no botão | O botão volta ao texto normal |
| 6 | Quem usa o teclado perdia o botão selecionado a cada ação nos painéis | A seleção fica no mesmo botão |
| 7 | Abrir um painel segurando o clique podia fazer o pescador andar ao soltar | Abrir painel ou conversa solta o clique |
| 8 | Avisos longos sumiam em 3 segundos | O tempo acompanha o tamanho do texto (3 a 8 segundos) |
| 9 | Save editado podia ter peixe com peso negativo ou travar a abertura | Peso inválido é descartado e a versão do save é conferida |
| 10 | Se a ilha falhasse ao carregar, a tela de viagem travava para sempre | O jogo recarrega do último save |
| 11 | Depois de uma atualização, o navegador podia misturar arquivos velhos e novos | Cada arquivo leva a própria versão no endereço (`tools/versao.js`) |

Os itens 8, 10 e 11 foram revisados no código, sem teste próprio. Os outros têm teste, menos a parte de conversa do item 7.

**Não era erro:** a suspeita de que o peso em gramas arredondava errado. Todos os valores de 0,01 a 0,99 kg saem certos.

## Otimização

Medido no mesmo computador, em 1920×1080. Os números variam um pouco a cada medição.

| O quê | Antes | Depois |
|---|---|---|
| Abrir o jogo | 918 ms | 420 ms |
| Desenhar um quadro no mar | 5,6 ms | 1,8 ms |
| Desenhar um quadro no cais | 5,2 ms | 2,2 ms |
| Desenhar um quadro na vila | 3,0 ms | 2,6 ms |
| Montar a Ilha do Anzol (mapa, chão, minimapa e cardumes) | 521 ms | 248 ms |
| Criar todos os ícones (travava ao abrir a Coleção) | 685 ms | 12 ms |
| Criar 48 poses dos pescadores (microtravadas ao andar) | 224 ms | 7 ms |

Como foi feito:

- O mar fundo em volta da câmera fica guardado e só é refeito quando ela anda 8 tiles.
- Árvores, casas e lampiões são ordenados uma vez por ilha, não a cada quadro.
- Os anéis dos cardumes são desenhos prontos.
- O chão e o minimapa só misturam cores onde dois terrenos se encontram.
- Ícones e contornos não são mais lidos de volta da placa de vídeo.
- As letras da internet não seguram mais a abertura do jogo.

## O visual mudou?

Chão, água, minimapa, ícones e pescadores são idênticos pixel por pixel. Nos quadros comparados, no máximo 81 de 230.400 pixels mudam, por causa das ondinhas e dos anéis dos cardumes.

## Testes

- 14 verificações dos consertos: todas passaram.
- 300 buscas de caminho, a pé e de barco: resultado igual ao da versão anterior.
- Robô: 80 mil passos, com painéis, pesca e 36 viagens, sem nenhum erro.

## Limites

- Os testes foram feitos em um só computador, no navegador embutido (Chromium). Firefox, Safari e PCs fracos não foram testados.
- O robô pescou pouco (19 capturas), então ele testa mais movimento e painéis do que a pesca.
