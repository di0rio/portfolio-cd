## tl;dr

O facet é um app desktop em Rust (Tauri) pra conversar com **Claude, Codex, Gemini, Grok, Cursor e OpenCode numa janela só**, no lugar do Claude desktop. Ele nunca chama a API dos modelos: roda a **CLI oficial** de cada empresa como processo filho, então cada agente usa o plano que você já paga. E manda só o que a conversa precisa, então, no Claude, gasta bem menos token que o terminal. É open source (MIT) e tem instalador pra Windows, Linux e macOS.

[site](https://facet.di0rio.dev) · [baixar](https://github.com/di0rio/facet/releases/latest) · [código](https://github.com/di0rio/facet)

## o problema

eu uso vários agentes por dia, cada um no seu terminal ou no seu app, e cada um com o seu plano. trocar de um pro outro era trocar de janela, de atalho e de jeito de ver o histórico.

e tinha um segundo problema, mais escondido: no terminal, todo turno carrega MCP, plugins e arquivo de projeto, mesmo numa pergunta que não precisa de nada disso. isso come o limite do plano.

## a restrição que decidiu a arquitetura

desde fevereiro de 2026, os termos da Anthropic dizem que o login dos planos Free/Pro/Max só pode ser usado no Claude Code e no Claude.ai. um app próprio **não pode** pegar o token do plano e chamar a API direto.

então o facet não chama API nenhuma. ele roda as CLIs oficiais e só desenha a interface:

| agente | como o facet roda |
| --- | --- |
| Claude | `claude -p` com `stream-json` (o próprio Claude Code, headless) |
| Codex | `codex-acp` |
| Gemini | `agy acp` |
| Grok | `grok agent stdio` |
| Cursor | `cursor-agent acp` |
| OpenCode | `opencode acp` |

quem usa o plano é sempre a ferramenta oficial, com o login que a pessoa fez nela. o facet nunca lê esses tokens.

## como é por dentro

- **backend em Rust:** `tokio` pros processos filhos, o crate `agent-client-protocol` pro ACP (JSON-RPC por stdin/stdout), `rusqlite` pro histórico e `portable-pty` pro terminal;
- **interface em React + TypeScript**, gerada pelo Vite. o projeto começou em egui e trocou pra Tauri porque o egui não fazia os efeitos de vidro, gradiente e sombra que eu queria;
- **atualização automática** pelos GitHub Releases nos três sistemas.

## o que ele faz

- **chat enxuto:** no modo Chat os agentes rodam sem MCP, plugins e arquivos de projeto;
- **modo Código:** o agente trabalha numa pasta (ou numa worktree git própria) e pede permissão antes de usar ferramenta, com diff nas edições;
- **até 4 conversas lado a lado**, e a divisão volta igual quando o app reabre;
- **atento ao cache do Claude:** trocar de modelo com muito contexto em cache avisa que a próxima mensagem regrava tudo; com um clique a conversa é resumida enquanto o cache ainda tá quente;
- **continuar com outro agente** quando um plano bate o limite, levando a pasta e um resumo curto;
- **importar conversas** do Claude Code e do Codex, que continuam de onde pararam.

## quanto ele economiza

medido com as CLIs oficiais, o mesmo Claude, no mesmo projeto, com os mesmos prompts:

| tarefa | terminal | facet |
| --- | --- | --- |
| editar o projeto e testar, 2 turnos (Sonnet) | US$ 0,20 | **US$ 0,08** |
| refatorar, criar 4 comandos com testes e revisar, 3 turnos (Sonnet) | US$ 1,28 | **US$ 0,74** |
| contexto fixo em todo turno, modo Chat (Opus) | ~61.500 tokens | **~1.900 tokens** |

os valores tão em preço de API, que é como o limite do plano é contado. o método e os números dos outros agentes ficam no `docs/COMPARATIVO.md` do repositório.

## decisões

**CLI oficial, nunca API.** é a única forma de usar o plano de cada um sem quebrar termo de serviço, e de quebra cada agente continua com as ferramentas e o MCP dele.

**o que pesa em todo turno fica de fora por padrão.** no modo Código enxuto do Claude, plugins e hooks saem, MCP só entra se você marcar e skill entra quando você chama. o resto continua.

**respeitar o cache em vez de brigar com ele.** depois de 1h parado o cache expira e regravar uma conversa grande custa o dobro, então o facet recomeça do texto da conversa em vez de regravar tudo.

## o que eu aprendi

- **restrição de termo de serviço também é requisito de arquitetura.** ela decidiu o desenho logo no começo do projeto;
- **medir antes de dizer que economiza.** os números ali em cima vêm de rodar as duas coisas lado a lado, não de estimativa;
- **trocar de stack cedo é barato.** sair do egui pro Tauri custou pouco porque foi no começo.

## status

v0.15.0, com instalador pra Windows (NSIS/MSI), Linux (AppImage, `.deb`, `.rpm`) e macOS (`.dmg`). o build do macOS não é notarizado, então o Gatekeeper pergunta uma vez na primeira abertura. o CI roda `cargo fmt`, `clippy` e os testes em todo PR.
