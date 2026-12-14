## tl;dr

O Bruinar é um revisor de pull request, o urso pardo. É um GitHub App que roda o **Claude Code no GitHub Actions do próprio repositório**, com o **plano do Claude de quem é dono do repo**: sem servidor e sem chave de API. Ele lê o código em volta da mudança, não só o diff, e comenta no PR como um colega. A regra que define o projeto: **toda suspeita precisa de um caso concreto** (esta entrada, este resultado errado). A que não tem caso é descartada antes de chegar no PR.

[site](https://bruinar.di0rio.dev) · [instalar o App](https://github.com/apps/bruinar/installations/new) · [código da landing](https://github.com/di0rio/bruinar-landing)

## o problema

revisor automático que comenta demais (sugestão de estilo, "considere", preocupação vaga) acaba ignorado, e aí o comentário que importa passa junto.

e eu não queria mais um serviço pago nem um servidor pra manter. eu já pago o plano do Claude.

## como funciona

```text
PR aberto, label `bruinar` ou comentário `@bruinar`
              │
              ▼
GitHub Actions do repo ─► Claude Code (com o plano do dono)
              │
              ▼
     método `bruinar.md`: entender → procurar → checar
              │
              ▼
comentários inline + resumo com veredito (como o urso, via App)
```

- **quando roda:** quando o PR é aberto, reaberto ou sai de rascunho, quando alguém põe a label `bruinar` ou quando alguém com acesso de escrita comenta `@bruinar`. não roda a cada push, porque cada revisão gasta o limite do plano;
- **quem paga:** o workflow usa o `CLAUDE_CODE_OAUTH_TOKEN` (gerado com `claude setup-token`). a `ANTHROPIC_API_KEY` fica de fora de propósito: se ela existir, o Claude Code prefere ela e cobra pela API;
- **o App é opcional:** ele só dá o nome e o avatar do urso aos comentários. sem ele a revisão roda igual, postada como `github-actions`.

## o método

o `bruinar.md` fica no repositório revisado, então cada time pode ajustar. ele manda revisar como o dev sênior que vai ser acordado quando quebrar, nesta ordem: correto, seguro, aguenta carga, testado, rápido, enxuto.

1. **entender:** ler a descrição, o diff e o código em volta, inclusive quem chama cada função que mudou;
2. **procurar:** bug, risco (segurança, perda de dado), escala, teste faltando e código que não precisava existir;
3. **checar:** cada achado precisa de um caso concreto, e as linhas são relidas pra confirmar. sem caso, sem achado. sem gosto de estilo e sem "considere";
4. **postar:** um comentário inline por achado (com problema e correção) e um resumo com veredito, `Ship.` ou "corrija 1 e 3 antes".

## a landing

o site é Next.js 16, Tailwind 4 e Motion, com Lenis pra rolagem suave (desligada com movimento reduzido), em inglês e português, sem rastreamento. o destaque é uma demo de revisão: um PR com comentários inline, um resumo e o checklist. o PR, o código e os tempos da demo são inventados, e a página diz isso.

## decisões

**rodar no Actions de quem instala.** sem servidor, o custo de manter o Bruinar é zero, e não tem servidor meu no meio do caminho do código.

**plano, nunca API.** a revisão sai do limite que a pessoa já paga. por isso também não roda em todo push.

**PR de fork não é revisado.** fork não recebe os secrets do repositório, então rodar ali só daria erro. o mesmo vale pros PRs do Dependabot e do Renovate.

## o que eu aprendi

- **menos comentário vale mais.** a exigência de um caso concreto cortou a maior parte do ruído, e o que sobra é lido;
- **o método é texto, não código.** ajustar o revisor é editar um markdown no repositório, sem deploy.

## status

o App tá publicado no GitHub e o workflow já revisa os PRs do facet. a landing não tem licença ainda e o projeto não é afiliado à Anthropic nem ao GitHub.
