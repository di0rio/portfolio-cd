## tl;dr

O visual-identity é o meu avatar e uma **família de 5 mascotes desenhados em código**. Cada desenho é um bloco de código Python que escreve um SVG, e um comando (`python3 render.py`) gera todos os PNGs. Nada é desenhado à mão num editor, então corrigir um traço ou criar um bicho novo é uma mudança de código, e a família toda segue as mesmas regras. **Todo mascote precisa ser legível em 32 px.**

[código](https://github.com/di0rio/visual-identity)

## o problema

eu precisava de um avatar e de mascotes pros meus projetos. desenhado à mão num editor, cada um tende a sair com uma espessura de linha, uma pose e um jeito de olho, e mudar um detalhe em todos vira refazer todos.

## como funciona

```text
mascotes/gen.py ──► mascotes/*.svg ──┐
avatar/gen.py   ──► avatar/avatar.svg ┴─► render.py ──► png/
```

- **cada mascote é um adesivo:** a função `sticker()` desenha as formas duas vezes, primeiro com um contorno preto grosso e depois o preenchimento por cima. cabeça e orelhas sobrepostas viram uma silhueta só, com um contorno só, sem operação booleana;
- **a pose vem de graça:** `svg()` inclina a cabeça −18° e encaixa no canvas de 256×256, então todo bicho é construído reto e sai na mesma pose;
- **`render.py`** usa `cairosvg` e `pillow` pra gerar cada mascote em 512 px e as folhas da família em 300, 64, 32 e 20 px, no claro e no escuro.

## a família

urso pardo, axolote, esquilo, panda e tamanduá-bandeira. o urso é o mascote principal e o único com cor (pelo `#9A6234`): em preto e branco ele é "um urso", e o marrom é o que faz dele um urso pardo.

## as regras de estilo

a família começou de uma referência só, um adesivo pequeno de cabeça de gato. as regras são o que faz um bicho novo pertencer a ela:

- **só a cabeça, como adesivo:** fundo branco, contorno preto grosso, sem corpo e sem sombra;
- **duas espessuras de linha:** contorno `W = 16`, traços do rosto `F = 11`. nunca uma terceira;
- **um traço marcante por bicho**, legível em 32 px. esse traço é a identidade inteira;
- **o que sai da cabeça é um tubo branco com contorno** (rabo, guelra, língua), porque uma linha preta fora da cabeça some no fundo escuro;
- **sem fresta fina:** branco espremido entre duas linhas pretas fecha em tamanho pequeno e parece duas peças.

## o avatar

o avatar partiu de um desenho meu feito à mão, que o `avatar/gen.py` redesenha ponto a ponto, mantendo a silhueta e a cara de tédio. o que não se sustentava foi corrigido com medida:

| | original | redesenho |
| --- | --- | --- |
| contorno | 12 a 18 px | **14** |
| sobrancelha e boca | 8 a 14 px | **9** |
| margem do topo | 3 px | **~7%** |

as pontas do cabelo viraram cachos arredondados iguais, o fone virou um círculo limpo e a margem nova deixa o recorte redondo de perfil sem cortar o cabelo.

## decisões

as decisões ficam registradas no README com uma regra: não reabrir sem um motivo novo.

- **sem halo branco no avatar.** foi testado pro fundo escuro e descartado; pra tema escuro existe uma versão com fundo branco;
- **sem cabelo espetado.** a ponta afiada ficava agressiva;
- **cor só no urso.** o resto da família fica em preto e branco;
- **o tamanduá é o único que não tem cabeça redonda.** em 16 px a silhueta dele pode ser confundida com outra coisa, e isso tá anotado.

## o que eu aprendi

- **desenho em código vira sistema.** uma regra nova vale pra família inteira no próximo `render.py`;
- **testar no menor tamanho primeiro.** o que some em 32 px não é detalhe, é ruído;
- **anotar por que algo foi descartado** evita testar a mesma ideia de novo daqui a três meses.

## status

5 mascotes e o avatar, com os PNGs commitados pra o README sempre mostrar a versão atual. não tem licença: é uma identidade pessoal, com todos os direitos reservados.
