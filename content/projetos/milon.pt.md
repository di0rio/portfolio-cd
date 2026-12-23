## tl;dr

O milon é um executor de testes pra projetos que usam **Vitest**, com o motor em Rust e uma interface que mora no terminal do editor. Ele usa o `vi`, o `expect` e os snapshots do Vitest que já tá no projeto, então os testes e a config ficam como estão. Na maioria dos projetos que eu medi, rodou de 2 a 3 vezes mais rápido que o `vitest run`. É open source (MIT) e instala pelo npm.

[npm](https://www.npmjs.com/package/milon-cli) · [código](https://github.com/di0rio/milon)

## como usa

num projeto com Vitest, sem instalar nada:

```sh
npx milon-cli
```

ele abre no painel de terminal do Cursor, do VS Code ou do Zed, ocupa poucas linhas e roda de novo o que foi afetado quando você salva. o que quebrou vai pro topo da lista, e o Enter abre a falha com o diff e a linha do código. pra filtrar, é só digitar.

esses editores já usam muito atalho, então o milon fica com tecla simples: letra, `/`, setas, Enter, Esc e Tab. a única combinação é o Ctrl-C.

no CI ele roda uma vez e imprime texto puro.

## como é por dentro

- **o Rust** acha os arquivos de teste, compila TypeScript e JSX, segue os imports, guarda tudo em cache e decide o que roda onde;
- **o Node.js** só executa o código já compilado, em processos que ficam abertos de uma rodada pra outra;
- **cada arquivo de teste** tem os próprios módulos e globais, então nada passa de um pro outro. se um teste trava, cai o processo dele e a interface continua de pé.

`.vue`, `.svelte` e plugins do projeto quem compila é o Vite do próprio projeto, num processo separado.

## quanto ele economiza

| projeto | milon | `vitest run` |
| --- | --- | --- |
| 36 arquivos, Node, mocks | **1,15 s** | 3,53 s |
| 11 arquivos, jsdom + React | **1,01 s** | 2,66 s |
| 35 arquivos, Node | **0,66 s** | 1,54 s |
| 28 arquivos, jsdom + React | **2,68 s** | 5,70 s |
| 6 arquivos, Node | **0,16 s** | 0,49 s |
| 49 arquivos, jsdom + React | **5,73 s** | 6,95 s |

são medianas de 2 a 5 rodadas alternadas, com o cache quente, num computador de 16 threads. a primeira rodada num projeto é mais lenta, porque ele ainda tá compilando os pacotes. na última linha o ganho é pequeno porque um arquivo sozinho leva 4,7 s.

também comparei o resultado: em 2.267 testes de 10 pacotes reais, os dois deram a mesma coisa.

## decisões

**o Vitest continua sendo o do projeto.** a primeira versão era só uma interface em cima dele. o motor em Rust veio depois, e o `vi`, o `expect` e os snapshots seguem vindo do Vitest instalado.

**o que o motor não cobre volta pro Vitest.** modo browser, teste de tipo, benchmark e algumas configs rodam no motor do próprio Vitest, e o milon diz o motivo.

**verde só quando passa.** o verde-limão da marca aparece só em teste que passou, e o vermelho só em teste que falhou. a cor sempre vem com um símbolo do lado, pra não depender dela.

**o pacote se chama `milon-cli`.** o npm recusou `milon` por ser parecido demais com outros nomes. o comando continua `milon`.

## o nome

Mílon de Crotona foi um lutador da Grécia antiga. dizem que ele carregou um bezerro todo dia até o bicho virar touro. o logo é esse touro num disco, e os chifres, as pernas e a cabeça formam um M.

## status

v0.2.0 no npm, pra Linux, macOS e Windows. precisa do Node.js 22.12 e do Vitest 3 ou mais novos, e o motor em Rust entra a partir do Vitest 4.1. os reporters do Vitest não rodam nele. é um projeto pessoal, sem ligação com o time do Vitest.
