"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/components/lab/workbench";
import { unlock } from "@/lib/achievements";
import { cn } from "@/lib/utils";

type Copy = {
	label: string;
	idle: string;
	hit: string;
	again: string;
	best: string;
};

// Obstáculos são pedaços de código em mono: o "chão" é o fio do rodapé e o personagem é o cartoon da home.
const GLYPHS = ["</>", "{}", ";", "=>", "[]", "()"];
const PLAYER_X = 16;
const PLAYER = 30;
const GRAVITY = 2000; // px/s²
const JUMP = 560; // px/s: pulo de ~78px, cabe no palco de 96px
const START_SPEED = 240; // px/s
const MAX_SPEED = 520;
const GOAL = 100; // pontos pra conquista "corredor"
const BEST_KEY = "cd:runner-best";

type Obstacle = { x: number; w: number; glyph: string; el: HTMLSpanElement };

const pad = (n: number) => String(Math.floor(n)).padStart(5, "0");

/**
 * Minigame do rodapé. Fica parado até alguém clicar no palco (ou focar e apertar espaço), pra nunca roubar
 * o espaço de rolagem da página nem brigar com o `cd ..` do easter egg. Com movimento reduzido, só a cena parada.
 */
export function FooterRunner({ copy }: { copy: Copy }) {
	const stage = useRef<HTMLButtonElement>(null);
	const player = useRef<HTMLSpanElement>(null);
	const track = useRef<HTMLSpanElement>(null);
	const scoreEl = useRef<HTMLSpanElement>(null);
	const game = useRef({
		y: 0,
		vy: 0,
		speed: START_SPEED,
		score: 0,
		gap: 0,
		obstacles: [] as Obstacle[],
		last: 0,
		raf: 0,
	});
	const [state, setState] = useState<"idle" | "running" | "over">("idle");
	const [hit, setHit] = useState({ glyph: "", score: 0 });
	const [best, setBest] = useState(0);
	const [still, setStill] = useState(false);

	useEffect(() => {
		setStill(prefersReducedMotion());
		setBest(Number(localStorage.getItem(BEST_KEY)) || 0);
		return () => cancelAnimationFrame(game.current.raf);
	}, []);

	function spawn(width: number) {
		const g = game.current;
		const glyph = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
		const el = document.createElement("span");
		el.textContent = glyph;
		el.className =
			"absolute bottom-0 left-0 font-bold font-mono text-[15px] text-foreground leading-none will-change-transform";
		track.current?.append(el);
		g.obstacles.push({ x: width, w: glyph.length * 9, glyph, el });
		// Distância até o próximo cresce com a velocidade, senão fica impossível lá pelos 300 pontos.
		g.gap = 220 + Math.random() * 260 + g.speed * 0.35;
	}

	function end(glyph: string) {
		const g = game.current;
		cancelAnimationFrame(g.raf);
		const score = Math.floor(g.score);
		setHit({ glyph, score });
		setState("over");
		if (score >= GOAL) unlock("corredor");
		if (scoreEl.current) scoreEl.current.textContent = pad(score);
		if (score > (Number(localStorage.getItem(BEST_KEY)) || 0)) {
			setBest(score);
			localStorage.setItem(BEST_KEY, String(score));
		}
	}

	function frame(now: number) {
		const g = game.current;
		// Aba em segundo plano pausa o rAF; o clamp evita o salto gigante quando ela volta.
		const dt = Math.min((now - g.last) / 1000, 0.05);
		g.last = now;
		const width = stage.current?.clientWidth ?? 600;

		g.speed = Math.min(MAX_SPEED, g.speed + 8 * dt);
		g.score += g.speed * dt * 0.05;
		g.vy -= GRAVITY * dt;
		g.y = Math.max(0, g.y + g.vy * dt);
		if (g.y === 0) g.vy = 0;
		player.current?.style.setProperty("translate", `0 ${-g.y}px`);
		player.current?.toggleAttribute("data-air", g.y > 0);

		g.gap -= g.speed * dt;
		if (g.gap <= 0) spawn(width);

		for (const o of g.obstacles) {
			o.x -= g.speed * dt;
			o.el.style.translate = `${o.x}px 0`;
			// Caixa do personagem um pouco menor que o desenho: encostar de raspão não conta.
			const overlapX = o.x < PLAYER_X + PLAYER - 6 && o.x + o.w > PLAYER_X + 6;
			if (overlapX && g.y < 14) return end(o.glyph);
		}
		g.obstacles = g.obstacles.filter((o) => {
			if (o.x + o.w > -20) return true;
			o.el.remove();
			return false;
		});
		if (scoreEl.current) scoreEl.current.textContent = pad(g.score);
		g.raf = requestAnimationFrame(frame);
	}

	function start() {
		const g = game.current;
		for (const o of g.obstacles) o.el.remove();
		Object.assign(g, {
			y: 0,
			vy: JUMP,
			speed: START_SPEED,
			score: 0,
			gap: 260,
			obstacles: [],
			last: performance.now(),
		});
		setState("running");
		g.raf = requestAnimationFrame(frame);
	}

	function act() {
		const g = game.current;
		if (state !== "running") return start();
		if (g.y === 0) g.vy = JUMP;
	}

	const base =
		"relative mx-auto h-24 w-full max-w-[640px] select-none overflow-hidden px-4 print:hidden";
	const scene = (
		<>
			{/* Cena (Swap/Notion): nuvem e planta em traço, paradas; só o jogo se mexe. */}
			<Cloud className="absolute top-3 right-[28%] w-14" />
			<Plant className="absolute right-4 bottom-0 h-11" />

			<span className="pointer-events-none absolute inset-x-4 top-2 flex justify-between font-mono text-muted-foreground text-xs tabular-nums">
				<span className="runner-hint transition-colors duration-150">
					{still
						? null
						: state === "idle"
							? copy.idle
							: state === "over"
								? `${copy.hit} ${hit.glyph} · ${hit.score} ${copy.again}`
								: null}
				</span>
				<span className="flex gap-3">
					{best > 0 && <span>{`${copy.best} ${pad(best)}`}</span>}
					{/* Placar escrito direto no DOM a cada quadro (sem re-render); por isso o span não tem filhos do React. */}
					<span
						className={cn("text-foreground", state === "idle" && "hidden")}
						ref={scoreEl}
					/>
				</span>
			</span>

			<span className="absolute inset-x-4 bottom-0 block h-full" ref={track} />

			<span
				className={cn(
					"runner absolute bottom-0",
					state === "running" && "is-running",
				)}
				ref={player}
				style={{ left: 16 + PLAYER_X, width: PLAYER }}
			>
				<Image
					alt=""
					className="relative z-10 size-[30px] dark:invert"
					height={30}
					src="/avatar-cartoon.svg"
					unoptimized
					width={30}
				/>
				<span className="runner-leg left-[10px]" />
				<span className="runner-leg right-[10px]" />
			</span>
		</>
	);

	// Movimento reduzido: a cena fica parada e não tem jogo (é só obstáculo andando sozinho).
	if (still)
		return (
			<div aria-hidden="true" className={base}>
				{scene}
			</div>
		);

	return (
		<button
			aria-label={copy.label}
			className={cn(
				base,
				"block cursor-pointer text-left outline-none [&:focus-visible_.runner-hint]:text-foreground",
			)}
			onKeyDown={(e) => {
				if (e.key === " " || e.key === "ArrowUp" || e.key === "Enter") {
					e.preventDefault();
					act();
				}
			}}
			onPointerDown={act}
			ref={stage}
			type="button"
		>
			{scene}
		</button>
	);
}

function Cloud({ className }: { className?: string }) {
	return (
		<svg
			aria-hidden="true"
			className={cn("doodle", className)}
			viewBox="0 0 60 26"
		>
			<path d="M8 22 C2 22 2 14 9 14 C9 6 20 4 24 11 C27 4 39 4 40 12 C47 10 54 14 51 20 C50 22 46 22 44 22 Z" />
		</svg>
	);
}

function Plant({ className }: { className?: string }) {
	return (
		<svg
			aria-hidden="true"
			className={cn("doodle", className)}
			viewBox="0 0 36 48"
		>
			<path d="M9 32 L12 47 L24 47 L27 32 Z" />
			<path d="M7 32 L29 32" />
			<path d="M18 32 C18 24 17 16 18 6" />
			<path d="M18 20 C12 18 8 13 9 8 C14 9 18 14 18 20" />
			<path d="M18 14 C23 12 27 7 27 3 C22 3 18 8 18 14" />
			<path d="M18 26 C23 25 28 21 29 17 C24 17 19 21 18 26" />
		</svg>
	);
}
