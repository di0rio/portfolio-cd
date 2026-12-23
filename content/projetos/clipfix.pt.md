## tl;dr

O clipfix acha a parte corrompida de um clipe de vídeo e corta fora **sem re-encodar**, então o que sobra fica com a qualidade original. Ele nasceu de 8 clipes de Valorant que o Instant Replay da NVIDIA salvou com o começo quebrado. É um executável só, em Rust, e varre um clipe de 1,1 GB em 0,17 s. É open source (MIT).

[baixar](https://github.com/di0rio/clipfix/releases/latest) · [código](https://github.com/di0rio/clipfix)

## o problema

eu tinha 14 clipes de Valorant salvos pelo Instant Replay, e 8 abriam cinza, verdes ou borrados. depois de uns segundos a imagem voltava, e o áudio tava bom o tempo todo.

o arquivo parecia inteiro: duração certa, tabelas do MP4 certas, e o tamanho de cada frame também. o que vinha depois do tamanho é que era lixo.

a primeira varredura me enganou. ela aceitava qualquer cabeçalho que parecesse possível, e lixo aleatório acerta isso umas 11% das vezes, então o estrago parecia espalhado em 284 buracos. com uma checagem mais rígida apareceu o que era de verdade: **um bloco contínuo no começo de cada clipe, de 7 a 26 segundos, e tudo intacto depois**.

## a causa

no dia seguinte medi os 28 clipes da máquina. os 15 com até 850 MiB de vídeo tavam limpos, e os 13 com 874 MiB ou mais tavam corrompidos. nesses 13, a parte boa tinha sempre de 853 a 858 MiB.

e o lixo não era aleatório: eram frames mais novos do mesmo clipe. a leitura mais simples é um buffer circular de 900 MB que dá a volta e escreve por cima do começo quando o replay não cabe. a NVIDIA não confirmou nada disso, é o que os números mostram.

## como ele resolve

os frames perdidos não tão no arquivo, então nenhuma ferramenta traz de volta. o que dá pra fazer é cortar no lugar certo:

1. o `scan` lê as tabelas do MP4 e confere a estrutura de cada frame, sem decodificar nada;
2. o `fix` corta no primeiro keyframe limpo depois do estrago e copia o resto como tá;
3. o arquivo novo é varrido de novo, e precisa sair limpo.

se você quer manter a duração, o modo `pad` deixa o áudio inteiro e pinta de preto o que se perdeu. o `watch` vigia a pasta e corrige cada clipe novo. e se você tem outra gravação do mesmo momento, o `refill` alinha as duas pela imagem e preenche o buraco com ela.

funciona com H.264, HEVC e AV1, porque ele confere o vídeo em si e não quem gravou.

## números

| o que eu medi | resultado |
| --- | --- |
| varrer um clipe de 1,1 GB e 100 s | **0,17 s** |
| a mesma varredura na primeira versão, em Python | 1,84 s |
| lixo aleatório pego em H.264 | 99,87% |
| lixo aleatório pego em HEVC | 99,91% |
| alarme falso nos 6 clipes limpos | 0 |

## decisões

**nunca mexer no original.** a saída é sempre um arquivo novo, e ele não escreve por cima de nada sem o `--force`.

**sair do Python.** quem joga não devia precisar instalar Python pra consertar um clipe. a versão em Rust é um executável só e lê o MP4 direto, sem o ffprobe, que era onde ia quase todo o tempo.

**cortar em vez de inventar.** eu olhei interpolação de frames e modelos que completam vídeo. todos precisam de algum pedaço bom por perto, e aqui faltam até 26 segundos seguidos.

## status

v0.3.1, com binário pra Windows, Linux e macOS. o `fix` e o `watch` precisam do ffmpeg, o `scan` não precisa de nada. tem também um app de desktop feito em egui, ainda em prévia: por enquanto só compilando do código.

o `refill` passou no teste com um clipe bom que eu apaguei de propósito. falta testar com o replay de um clipe que corrompeu de verdade.
