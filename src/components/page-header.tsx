import type { ReactNode } from "react";
import { MarginNote } from "@/components/margin-note";
import { Scribble } from "@/components/scribble";
import { cn } from "@/lib/utils";

/**
 * Cabeçalho de página: título (22px) + intro. Único lugar com esse ritmo: 6px entre título e intro,
 * 24px depois do link de voltar. O `-mb-4` encurta o vão até o primeiro bloco (64px do `main` → 48px).
 * O título ganha um sublinhado à caneta e, se vier `note`, uma notinha à mão na margem direita.
 */
export function PageHeader({
	title,
	intro,
	back,
	note,
	children,
}: {
	title: string;
	intro?: ReactNode;
	back?: ReactNode;
	note?: ReactNode;
	children?: ReactNode;
}) {
	return (
		<header className="relative -mb-4">
			{back}
			<h1
				className={cn(
					"font-bold font-heading text-[22px] leading-tight",
					back && "mt-6",
				)}
			>
				<Scribble delay={300} mark="underline">
					{title}
				</Scribble>
			</h1>
			{note && (
				<MarginNote className="top-0" delay={900} side="right">
					{note}
				</MarginNote>
			)}
			{intro && (
				<p className="mt-1.5 max-w-[520px] text-pretty text-muted-foreground">
					{intro}
				</p>
			)}
			{children}
		</header>
	);
}
