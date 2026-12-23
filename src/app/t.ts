export default {
	meta: {
		title: {
			pt: "Cauã Diório · desenvolvedor front-end",
			en: "Cauã Diório · front-end developer",
		},
		description: {
			pt: "Dev front-end júnior na Loopscape. Curto motion e design e estudo segurança no tempo livre.",
			en: "Junior front-end dev at Loopscape. I'm into motion and design, and I study security in my free time.",
		},
	},
	role: {
		pt: "desenvolvedor front-end júnior",
		en: "junior front-end developer",
	},
	bubble: { pt: "salve!", en: "hey!" },
	today: { pt: "hoje", en: "today" },
	bio: {
		pt: "Sou dev front-end júnior na Loopscape e trabalho na Loopvet, um sistema pra clínica veterinária. O que eu mais curto é motion e design, e o lab aqui do site é onde eu demonstro isso.",
		en: "I'm a junior front-end dev at Loopscape, working on Loopvet, a system for veterinary clinics. What I enjoy most is motion and design, and the lab on this site is where I show that.",
	},
	// Trechos da bio e do "side" que ganham rabisco de caneta; têm que existir igualzinho no texto acima/abaixo.
	bioMark: { pt: "motion e design", en: "motion and design" },
	sideMark: { pt: "reviso bastante", en: "I review a lot" },
	bioHighlight: { pt: "Loopvet", en: "Loopvet" },
	// Notinhas à mão na margem da home (components/margin-note.tsx). Voz de rascunho, curtas.
	notes: {
		avatar: { pt: "esse aí sou eu", en: "that's me" },
		links: { pt: "aperta, eles afundam", en: "press them, they sink" },
		stack: { pt: "o que eu uso no trampo", en: "what I use at work" },
	},
	side: {
		pt: "No tempo livre eu toco o cd/ui e o converter-hub e estudo segurança no Sentinel Forge. Uso IA todo dia pra aprender mais rápido, mas tento entender ao máximo o que acontece no código e reviso bastante. Ainda tô aprendendo o que é o ideal.",
		en: "In my free time I work on cd/ui and converter-hub and study security with Sentinel Forge. I use AI every day to learn faster, but I try hard to understand what's going on in the code and I review a lot. I'm still learning what works best.",
	},
	projects: {
		title: { pt: "projetos", en: "projects" },
		cdui: {
			pt: "Meus componentes React. Dá pra ver quanto cada um pesa e instalar direto no seu projeto.",
			en: "My React components. You can see how much each one weighs and install it right into your project.",
		},
		converter: {
			pt: "Converte planilha, imagem e outros arquivos direto no navegador.",
			en: "Converts spreadsheets, images and other files right in your browser.",
		},
		cdai: {
			pt: "Um agente de código em que a IA sugere e o próprio programa confere antes de fazer qualquer coisa.",
			en: "A coding agent where the AI suggests and the program itself checks before doing anything.",
		},
		sentinel: {
			pt: "Lê log de servidor e avisa quando parece ataque. É onde eu estudo segurança.",
			en: "Reads server logs and flags what looks like an attack. It's where I study security.",
		},
		facet: {
			pt: "Claude, Codex, Gemini, Grok, Cursor e OpenCode numa janela só, cada um pela CLI oficial e no plano que você já paga.",
			en: "Claude, Codex, Gemini, Grok, Cursor and OpenCode in one window, each through its official CLI and on the plan you already pay for.",
		},
		milon: {
			pt: "Roda os testes de projetos com Vitest direto no terminal do editor, com motor em Rust. Os testes e a config ficam como estão.",
			en: "Runs the tests of Vitest projects right in your editor's terminal, with a Rust engine. Your tests and config stay as they are.",
		},
		clipfix: {
			pt: "Acha a parte corrompida de um clipe de vídeo e corta fora sem re-encodar. Nasceu dos meus clipes de Valorant que a NVIDIA salvou quebrados.",
			en: "Finds the corrupted part of a video clip and cuts it off without re-encoding. It came out of my Valorant clips that NVIDIA saved broken.",
		},
		bruinar: {
			pt: "Revisor de PR que roda no seu GitHub Actions e só comenta o que consegue provar com um caso concreto.",
			en: "A PR reviewer that runs in your GitHub Actions and only comments on what it can prove with a concrete case.",
		},
		visual: {
			pt: "Meu avatar e uma família de mascotes desenhados em código: cada bicho é um bloco de código Python que escreve um SVG.",
			en: "My avatar and a family of mascots drawn in code: each animal is a block of Python code that writes an SVG.",
		},
		hub: {
			pt: "A ferramenta que eu uso pra trazer os dados de uma clínica de outro sistema pra Loopvet, conferindo tudo antes de importar.",
			en: "The tool I use to bring a clinic's data from another system into Loopvet, checking everything before it imports.",
		},
		fin: {
			pt: "As finanças lá de casa num painel, com aviso no Discord. Só lê os dados do banco, nunca mexe em dinheiro.",
			en: "Our household finances in one dashboard, with alerts on Discord. It only reads bank data and never moves money.",
		},
		// Um número por projeto, tirado do estudo de caso (home e /projetos).
		metric: {
			cdui: {
				pt: "35 componentes e 15 blocos, ~1 kB em gzip em média",
				en: "35 components and 15 blocks, ~1 kB gzipped on average",
			},
			converter: {
				pt: "nenhum arquivo sai do navegador",
				en: "no file ever leaves the browser",
			},
			cdai: {
				pt: "roda 100% no seu computador, com Ollama",
				en: "runs 100% on your computer, with Ollama",
			},
			sentinel: {
				pt: "mil tentativas de login viram um alerta só",
				en: "a thousand login attempts become a single alert",
			},
			facet: {
				pt: "~1.900 tokens de contexto fixo no Chat, contra ~61.500 no terminal",
				en: "~1,900 fixed context tokens in Chat, vs ~61,500 in the terminal",
			},
			milon: {
				pt: "de 2 a 3 vezes mais rápido que o vitest run na maioria dos projetos medidos",
				en: "2 to 3 times faster than vitest run on most of the projects measured",
			},
			clipfix: {
				pt: "varre 1 GB de vídeo em ~0,2 s",
				en: "scans 1 GB of video in ~0.2 s",
			},
			bruinar: {
				pt: "sem servidor: roda no seu Actions, com o seu plano do Claude",
				en: "no server: runs in your Actions, on your Claude plan",
			},
			visual: {
				pt: "5 mascotes, todos legíveis em 32 px",
				en: "5 mascots, all readable at 32 px",
			},
			hub: {
				pt: "de 1 pra até 10 clínicas migradas por dia, em teste",
				en: "from 1 to up to 10 clinics migrated a day, in testing",
			},
			fin: {
				pt: "350+ testes, e nenhum valor fica salvo",
				en: "350+ tests, and no amount is ever stored",
			},
		},
		all: { pt: "todos os repositórios", en: "all repositories" },
		contributions: {
			pt: "{count} contribuições no último ano",
			en: "{count} contributions in the last year",
		},
	},
	// Prévia do lab na home. A página em si usa `lab/t.ts`.
	labTeaser: {
		title: { pt: "lab", en: "lab" },
		intro: {
			pt: "Interações que eu fico lapidando até ficar gostoso de usar. Segura o botão aí:",
			en: "Interactions I keep polishing until they feel right. Go ahead, hold the button:",
		},
		all: { pt: "ver o lab inteiro", en: "see the whole lab" },
	},
	stack: {
		title: { pt: "stack", en: "stack" },
		project: { pt: "tecnologias de {name}", en: "{name} tech stack" },
		learning: { pt: "estudando", en: "learning" },
	},
	error: {
		// Vale pra qualquer falha de página (error.tsx e global-error.tsx), não só pro GitHub fora do ar.
		title: { pt: "essa página não carregou.", en: "this page didn't load." },
		body: {
			pt: "Pode ser o GitHub fora do ar ou uma falha minha. Tenta de novo daqui a pouco.",
			en: "GitHub might be down, or something broke on my end. Give it another try in a bit.",
		},
		retry: { pt: "tentar de novo", en: "try again" },
	},
	repos: {
		title: { pt: "em destaque no github", en: "featured on github" },
		all: { pt: "ver todos", en: "see all" },
		stars: { pt: "{count} estrelas", en: "{count} stars" },
		open: { pt: "ver", en: "view" },
		openLabel: { pt: "ver {name}", en: "view {name}" },
	},
	writing: {
		title: { pt: "escrita", en: "writing" },
		all: { pt: "ver todos os posts", en: "see all posts" },
	},
	notFound: {
		path: { pt: "pagina-que-nao-existe", en: "page-that-doesnt-exist" },
		error: {
			pt: "cd: arquivo ou diretório inexistente",
			en: "cd: no such file or directory",
		},
		title: { pt: "essa página não existe.", en: "this page doesn't exist." },
		body: {
			pt: "Esse caminho não existe por aqui. Manda um cd .. ou usa o link aí embaixo pra voltar.",
			en: "That path doesn’t exist here. Type cd .. or use the link below to head back.",
		},
		home: { pt: "voltar pro começo", en: "back to the start" },
	},
	experience: {
		title: { pt: "experiência", en: "experience" },
		current: { pt: "mar 2026 - atual", en: "mar 2026 - present" },
		role: {
			pt: "desenvolvedor front-end júnior",
			en: "junior front-end developer",
		},
		professional: { pt: "profissional", en: "professional" },
		path: {
			pt: "de estagiário front-end a desenvolvedor front-end júnior",
			en: "from front-end intern to junior front-end developer",
		},
		highlights: {
			label: { pt: "principais entregas", en: "key work" },
			stack: {
				pt: "tecnologias usadas na empresa",
				en: "technologies used at work",
			},
			cms: {
				pt: "Fiz o CMS interno do zero. Um código só atende vários portais de conteúdo da Loopvet e da Domus, com editor de texto, API pública e um encurtador de links que conta os cliques.",
				en: "Built the internal CMS from scratch. One codebase runs several content portals for Loopvet and Domus, with a text editor, a public API and a link shortener that counts clicks.",
			},
			security: {
				pt: "Cuidei da segurança do CMS. Cada pessoa só mexe no que o cargo e o portal dela permitem, e o login tem verificação em duas etapas. O upload de imagem também barra arquivo feito pra derrubar o servidor.",
				en: "Handled the CMS security. Each person can only touch what their role and portal allow, and login uses two-factor authentication. Image uploads also block files made to take the server down.",
			},
			importer: {
				pt: "Fiz o importador de planilhas da Loopvet. Ele lê CSV e Excel, liga as colunas sozinho ou na mão e mostra uma prévia já validada antes de importar.",
				en: "Built Loopvet's spreadsheet importer. It reads CSV and Excel, matches columns automatically or by hand, and shows a validated preview before importing.",
			},
		},
	},
};
