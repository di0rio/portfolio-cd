import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AchievementBench } from "@/components/lab/achievement-bench";
import { AvatarToy } from "@/components/lab/avatar-toy";
import { CartoonBench } from "@/components/lab/cartoon-bench";
import { Combine } from "@/components/lab/combine";
import { ConfettiBench } from "@/components/lab/confetti-bench";
import { EasingBench } from "@/components/lab/easing-bench";
import { HoldBench } from "@/components/lab/hold-bench";
import { PaletteBench } from "@/components/lab/palette-bench";
import { PaletteDemo } from "@/components/lab/palette-demo";
import { RubberBench } from "@/components/lab/rubber-bench";
import { StaggerBench } from "@/components/lab/stagger-bench";
import { WorkbenchCopy } from "@/components/lab/workbench";
import { PageHeader } from "@/components/page-header";
import { scribblePaths } from "@/components/scribble";
import { alternates, getT } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
	const { t, locale } = await getT();
	return {
		title: t.app.lab.title,
		description: t.app.lab.intro,
		alternates: alternates(locale, "/lab"),
	};
}

export default async function Lab() {
	const { t } = await getT();
	const copy = t.app.lab;

	const steps = [
		{ id: "boneco", label: copy.avatar.title },
		{ id: "juntar", label: copy.combine.title },
		{ id: "segurar", label: copy.hold.title },
		{ id: "cartoon", label: copy.cartoon.title },
		{ id: "confete", label: copy.confetti.title },
		{ id: "easing", label: copy.easing.title },
		{ id: "cascata", label: copy.stagger.title },
		{ id: "elastico", label: copy.rubber.title },
		{ id: "paleta-rapida", label: copy.instant.title },
		{ id: "conquista", label: copy.achievement.title },
	];

	return (
		<WorkbenchCopy
			value={{
				copy: copy.bench.copy,
				copied: copy.bench.copied,
				reset: copy.bench.reset,
				hint: copy.bench.hint,
			}}
		>
			<PageHeader intro={copy.intro} note={copy.note} title={copy.title} />

			{/* Passos compactos no topo: âncoras, sem paginação embaixo. */}
			<nav aria-label={copy.index}>
				<ol className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
					{steps.map((step, i) => (
						<li key={step.id}>
							<a
								className="hand-link rounded-sm text-muted-foreground outline-none transition-colors duration-150 hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand"
								href={`#${step.id}`}
							>
								<span className="mr-1.5 font-mono text-[13px] tabular-nums">
									{String(i + 1).padStart(2, "0")}
								</span>
								{step.label}
							</a>
						</li>
					))}
				</ol>
			</nav>

			<Experiment
				desc={copy.avatar.desc}
				id="boneco"
				hint={copy.hints.avatar}
				n={1}
				teaches={copy.avatar.teaches}
				teachesLabel={copy.teaches}
				title={copy.avatar.title}
			>
				<AvatarToy label={copy.avatar.label} />
			</Experiment>

			<Experiment
				desc={copy.combine.desc}
				id="juntar"
				hint={copy.hints.combine}
				n={2}
				teaches={copy.combine.teaches}
				teachesLabel={copy.teaches}
				title={copy.combine.title}
			>
				<Combine
					copy={{
						piece: copy.combine.piece,
						merged: copy.combine.merged,
						join: copy.combine.join,
						split: copy.combine.split,
					}}
				/>
			</Experiment>

			<Experiment
				desc={copy.hold.benchDesc}
				id="segurar"
				hint={copy.hints.hold}
				n={3}
				teaches={copy.hold.teaches}
				teachesLabel={copy.teaches}
				title={copy.hold.title}
			>
				<HoldBench done={copy.hold.done} label={copy.hold.label} />
			</Experiment>

			<Experiment
				desc={copy.cartoon.desc}
				id="cartoon"
				hint={copy.hints.cartoon}
				n={4}
				teaches={copy.cartoon.teaches}
				teachesLabel={copy.teaches}
				title={copy.cartoon.title}
			>
				<CartoonBench label={copy.cartoon.label} />
			</Experiment>

			<Experiment
				desc={copy.confetti.desc}
				id="confete"
				hint={copy.hints.confetti}
				n={5}
				teaches={copy.confetti.teaches}
				teachesLabel={copy.teaches}
				title={copy.confetti.title}
			>
				<ConfettiBench hint={copy.confetti.hint} label={copy.confetti.label} />
			</Experiment>

			<Experiment
				desc={copy.easing.desc}
				id="easing"
				hint={copy.hints.easing}
				n={6}
				teaches={copy.easing.teaches}
				teachesLabel={copy.teaches}
				title={copy.easing.title}
			>
				<EasingBench play={copy.bench.play} />
			</Experiment>

			<Experiment
				desc={copy.stagger.desc}
				id="cascata"
				hint={copy.hints.stagger}
				n={7}
				teaches={copy.stagger.teaches}
				teachesLabel={copy.teaches}
				title={copy.stagger.title}
			>
				<StaggerBench play={copy.bench.play} />
			</Experiment>

			<Experiment
				desc={copy.rubber.desc}
				id="elastico"
				hint={copy.hints.rubber}
				n={8}
				teaches={copy.rubber.teaches}
				teachesLabel={copy.teaches}
				title={copy.rubber.title}
			>
				<RubberBench label={copy.rubber.label} />
			</Experiment>

			<Experiment
				desc={copy.instant.desc}
				id="paleta-rapida"
				hint={copy.hints.instant}
				n={9}
				teaches={copy.instant.teaches}
				teachesLabel={copy.teaches}
				title={copy.instant.title}
			>
				<PaletteBench
					copy={{
						preload: copy.instant.preload,
						cold: copy.instant.cold,
						open: copy.instant.open,
						close: copy.instant.close,
						search: copy.instant.search,
						rows: [copy.instant.row1, copy.instant.row2, copy.instant.row3],
						took: copy.instant.took,
						idle: copy.instant.idle,
					}}
				/>
			</Experiment>

			<Experiment
				desc={copy.achievement.desc}
				id="conquista"
				hint={copy.hints.achievement}
				n={10}
				teaches={copy.achievement.teaches}
				teachesLabel={copy.teaches}
				title={copy.achievement.title}
			>
				<AchievementBench
					label={copy.achievement.unlocked}
					name={copy.achievement.name}
					play={copy.achievement.play}
					replay={copy.achievement.replay}
				/>
			</Experiment>

			{/* A paleta já vive no site inteiro: aqui é só um atalho pra ela. */}
			<section aria-labelledby="paleta" className="flex flex-col gap-3">
				<h2 className="font-medium text-[17px]" id="paleta">
					{copy.palette.title}
				</h2>
				<p className="max-w-[520px] text-pretty text-muted-foreground text-[15px]">
					{copy.palette.desc}
				</p>
				<div>
					<PaletteDemo label={copy.palette.open} />
				</div>
			</section>
		</WorkbenchCopy>
	);
}

function Experiment({
	id,
	n,
	title,
	desc,
	hint,
	teaches,
	teachesLabel,
	children,
}: {
	id: string;
	n: number;
	title: string;
	desc: string;
	hint: string;
	teaches: string;
	teachesLabel: string;
	children: ReactNode;
}) {
	return (
		<section aria-labelledby={id} className="scroll-mt-24">
			<h2 className="flex items-baseline gap-3 font-medium text-[17px]" id={id}>
				{/* Número circulado à caneta, desenhado quando a peça entra na tela (mesmo traço dos rótulos). */}
				<span className="relative font-mono text-[13px] text-muted-foreground tabular-nums">
					{String(n).padStart(2, "0")}
					<svg
						aria-hidden="true"
						className="pen-stroke section-rule absolute -inset-x-2 -inset-y-1 h-[calc(100%+0.5rem)] w-[calc(100%+1rem)] overflow-visible"
						preserveAspectRatio="none"
						viewBox="0 0 100 40"
					>
						<path d={scribblePaths.circle} pathLength={1} />
					</svg>
				</span>
				{title}
			</h2>
			<p className="mt-1 max-w-[520px] text-pretty text-muted-foreground text-[15px]">
				{desc}
			</p>
			{/* O que fazer, escrito à mão e apontando pro palco. */}
			<p
				aria-hidden="true"
				className="mt-2 mr-6 flex items-end justify-end gap-1 font-hand text-[19px] text-muted-foreground leading-none"
			>
				<span className="-rotate-2">{hint}</span>
				<svg
					aria-hidden="true"
					className="pen-stroke mb-[-14px] h-6 w-6 shrink-0 overflow-visible"
					viewBox="0 0 24 26"
				>
					<path d="M3 3 C12 4 18 10 18 22 M13 17 L18 22 L22 16" />
				</svg>
			</p>
			{/* Palco pontilhado, como tapete de corte; o painel de código cobre os pontos com o fundo liso. */}
			<div className="cutting-mat mt-3 overflow-hidden rounded-xl border bg-card [&_[data-knobs]]:bg-card">
				{children}
			</div>
			<p className="mt-3 max-w-[520px] text-pretty font-hand text-[19px] text-muted-foreground leading-snug">
				{teachesLabel} {teaches}
			</p>
		</section>
	);
}
