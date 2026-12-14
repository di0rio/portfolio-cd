// Mapa de seções compartilhado pelo easter egg e pelas conquistas. Puro (sem node:fs, sem React):
// entra no bundle do cliente.

/** Seções com página própria. O valor é a rota (sem idioma) que o `cd` abre. */
export const sections = {
	blog: "/blog",
	lab: "/lab",
	cv: "/cv",
	freela: "/freela",
	agora: "/agora",
	log: "/log",
	projetos: "/projetos",
	conquistas: "/conquistas",
} as const;
