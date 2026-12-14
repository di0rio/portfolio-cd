import type { CSSProperties, ReactNode } from "react";

// Traços "à mão" num quadro 100x40 esticado sobre o texto. O círculo passa do ponto de partida de propósito:
// caneta de verdade não fecha a volta exata.
const paths = {
	circle:
		"M10 24 C6 10 38 3 68 5 C94 7 99 28 74 35 C46 41 6 37 5 22 C5 13 18 8 34 6",
	underline: "M2 30 C24 25 58 35 98 27",
} as const;

/**
 * Marca um trecho do texto com um rabisco de caneta que se desenha uma vez (CSS, `.scribble` em globals.css).
 * Só decoração: o SVG é aria-hidden e o texto continua o mesmo pra leitor de tela e busca.
 */
export function Scribble({
	children,
	mark = "circle",
	delay = 600,
}: {
	children: ReactNode;
	mark?: keyof typeof paths;
	delay?: number;
}) {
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
				style={{ "--delay": `${delay}ms` } as CSSProperties}
				viewBox="0 0 100 40"
			>
				<path d={paths[mark]} pathLength={1} />
			</svg>
		</span>
	);
}

/** Troca a primeira ocorrência de `mark` em `text` pelo rabisco; se a tradução não tiver o trecho, fica o texto puro. */
export function withScribble(
	text: string,
	mark: string,
	kind: keyof typeof paths,
	delay?: number,
): ReactNode {
	const at = text.indexOf(mark);
	if (at < 0) return text;
	return (
		<>
			{text.slice(0, at)}
			<Scribble delay={delay} mark={kind}>
				{mark}
			</Scribble>
			{text.slice(at + mark.length)}
		</>
	);
}
