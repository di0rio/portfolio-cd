import type { CSSProperties, ReactNode } from "react";

// Traços "à mão" num quadro 100x40 esticado sobre o texto. O círculo passa do ponto de partida de propósito:
// caneta de verdade não fecha a volta exata.
export const scribblePaths = {
	circle:
		"M10 24 C6 10 38 3 68 5 C94 7 99 28 74 35 C46 41 6 37 5 22 C5 13 18 8 34 6",
	underline: "M2 30 C24 25 58 35 98 27",
} as const;

type Kind = keyof typeof scribblePaths | "highlight";

/**
 * Marca um trecho do texto com caneta (círculo, sublinhado) ou marca-texto, desenhado uma vez ao carregar
 * (CSS `.scribble` e `.marker` em globals.css). Só decoração: o texto continua o mesmo pra leitor de tela e busca.
 */
export function Scribble({
	children,
	mark = "circle",
	delay = 600,
}: {
	children: ReactNode;
	mark?: Kind;
	delay?: number;
}) {
	const style = { "--delay": `${delay}ms` } as CSSProperties;
	if (mark === "highlight") {
		return (
			<span className="marker" style={style}>
				{children}
			</span>
		);
	}
	return (
		<span className="relative inline-block">
			{children}
			<svg
				aria-hidden="true"
				className={
					mark === "circle"
						? "scribble -inset-x-3 -inset-y-1.5 h-[calc(100%+0.75rem)] w-[calc(100%+1.5rem)]"
						: "scribble -bottom-2 left-0 h-3 w-full"
				}
				preserveAspectRatio="none"
				style={style}
				viewBox="0 0 100 40"
			>
				<path d={scribblePaths[mark]} pathLength={1} />
			</svg>
		</span>
	);
}

type Mark = { text: string; kind: Kind; delay?: number };

/**
 * Aplica as marcas na primeira ocorrência de cada trecho em `text`, na ordem em que aparecem.
 * Trecho que a tradução não tiver é ignorado, e o texto fica puro ali.
 */
export function withScribbles(text: string, marks: Mark[]): ReactNode {
	const found = marks
		.map((m) => ({ ...m, at: text.indexOf(m.text) }))
		.filter((m) => m.at >= 0)
		.sort((a, b) => a.at - b.at);
	const out: ReactNode[] = [];
	let cursor = 0;
	for (const m of found) {
		if (m.at < cursor) continue; // trechos sobrepostos: fica o primeiro
		out.push(text.slice(cursor, m.at));
		out.push(
			<Scribble delay={m.delay} key={m.at} mark={m.kind}>
				{m.text}
			</Scribble>,
		);
		cursor = m.at + m.text.length;
	}
	out.push(text.slice(cursor));
	return out;
}
