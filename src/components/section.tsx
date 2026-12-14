import type { ReactNode } from "react";

/** Seção: rótulo discreto em cima, com traço de caneta embaixo, e conteúdo com respiro. */
export function Section({
	id,
	title,
	action,
	children,
}: {
	id: string;
	title: string;
	action?: ReactNode;
	children: ReactNode;
}) {
	return (
		<section aria-labelledby={id} className="scroll-mt-8">
			<div className="mb-5 flex items-baseline justify-between gap-4">
				<h2 className="text-muted-foreground" id={id}>
					<span className="relative">
						{title}
						<svg
							aria-hidden="true"
							className="pen-stroke section-rule absolute -bottom-1.5 -left-0.5 h-2 w-[calc(100%+0.375rem)] overflow-visible"
							preserveAspectRatio="none"
							viewBox="0 0 100 8"
						>
							<path d="M1 5 C30 2 70 7 99 3" pathLength={1} />
						</svg>
					</span>
				</h2>
				{action}
			</div>
			{children}
		</section>
	);
}
