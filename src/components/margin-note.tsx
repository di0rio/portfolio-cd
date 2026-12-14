import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

// Setinha à mão apontando pro conteúdo: da nota (fora da coluna) pra dentro dela.
const arrows = {
	left: "M2 22 C16 24 30 18 40 8 M33 7 L40 8 L39 15",
	right: "M40 8 C28 4 14 10 4 20 M4 12 L4 20 L12 20",
} as const;

/**
 * Notinha escrita à mão na margem, fora da coluna de 640px, com setinha pro que ela comenta.
 * Precisa de um pai `relative`. Só aparece com margem sobrando (xl+; em lg a margem mal cabe a nota): no celular não tem onde escrever.
 * É comentário de canto, então fica aria-hidden: o conteúdo principal não depende dela.
 */
export function MarginNote({
	children,
	side,
	className,
	delay = 1400,
	tilt = side === "left" ? -6 : 4,
}: {
	children: ReactNode;
	side: "left" | "right";
	className?: string;
	delay?: number;
	tilt?: number;
}) {
	return (
		<span
			aria-hidden="true"
			className={cn(
				"margin-note pointer-events-none absolute hidden w-36 font-hand text-[19px] text-muted-foreground leading-[1.05] xl:block",
				side === "left" ? "right-full mr-10 text-right" : "left-full ml-10",
				className,
			)}
			style={
				{ "--delay": `${delay}ms`, "--tilt": `${tilt}deg` } as CSSProperties
			}
		>
			{children}
			<svg
				aria-hidden="true"
				className={cn(
					"absolute top-1 h-6 w-10 overflow-visible",
					side === "left" ? "-right-10" : "-left-10",
				)}
				viewBox="0 0 44 26"
			>
				<path d={arrows[side]} />
			</svg>
		</span>
	);
}
