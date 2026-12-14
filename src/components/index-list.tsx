import { cn } from "@/lib/utils";

/** Índice no estilo changelog: uma linha por item, fio fino embaixo de cada uma, sem cards. */
export function IndexList({ className, ...props }: React.ComponentProps<"ul">) {
	return (
		<ul className={cn("flex flex-col [&>li]:border-b", className)} {...props} />
	);
}

// Fuso do dono do site: um push às 23h em SP não pode aparecer como o dia seguinte (UTC).
const day = new Intl.DateTimeFormat("en-CA", {
	timeZone: "America/Sao_Paulo",
	year: "numeric",
	month: "2-digit",
	day: "2-digit",
});

/** "2026-12-14": mesmo formato em pt e en e, em mono, alinha como a coluna de um log. */
export function isoDay(date: string): string {
	const parts = Object.fromEntries(
		day.formatToParts(new Date(date)).map((p) => [p.type, p.value]),
	);
	return `${parts.year}-${parts.month}-${parts.day}`;
}

export function IndexDate({
	date,
	className,
}: {
	date: string;
	className?: string;
}) {
	return (
		<time
			className={cn(
				"whitespace-nowrap font-mono text-[13px] text-muted-foreground tabular-nums",
				className,
			)}
			dateTime={date}
		>
			{isoDay(date)}
		</time>
	);
}
