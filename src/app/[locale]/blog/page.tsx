import { ArrowRightIcon } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, ViewTransition } from "react";
import { IndexDate, IndexList } from "@/components/index-list";
import { PageHeader } from "@/components/page-header";
import { localePath } from "@/i18n/path";
import { alternates, getT } from "@/i18n/server";
import { getBlogPosts } from "@/lib/github";
import { readingTime } from "@/lib/reading-time";

export async function generateMetadata(): Promise<Metadata> {
	const { t, locale } = await getT();
	return {
		title: t.app.blog.title,
		description: t.app.blog.intro,
		alternates: {
			...alternates(locale, "/blog"),
			types: { "application/rss+xml": localePath(locale, "/feed.xml") },
		},
	};
}

export default async function Blog() {
	const { t, locale, dateLocale } = await getT();
	const copy = t.app.blog;
	const posts = await getBlogPosts(locale);

	return (
		<>
			{/* Como o changelog do Notion: o desenho ao lado do título, solto, sem moldura de adesivo. */}
			<div className="relative">
				<PageHeader intro={copy.intro} title={copy.title} />
				<Image
					alt=""
					className="absolute top-0 right-0 size-18 -rotate-3 max-sm:hidden dark:invert"
					height={72}
					src="/avatar-cartoon.svg"
					unoptimized
					width={72}
				/>
			</div>

			{posts.length === 0 ? (
				<p className="text-muted-foreground">{copy.empty}</p>
			) : (
				<IndexList>
					{posts.map((post, i) => (
						<li
							className="rise"
							key={post.slug}
							style={{ "--i": Math.min(i, 8) } as CSSProperties}
						>
							<Link
								className="group -mx-2 grid grid-cols-[5.75rem_1fr_auto] items-baseline gap-x-4 gap-y-0.5 max-sm:grid-cols-1 rounded-md px-2 py-3 outline-none focus-visible:ring-2 focus-visible:ring-brand"
								href={localePath(locale, `/blog/${post.slug}`)}
							>
								<IndexDate date={post.date} />
								<span className="min-w-0">
									<span className="block">
										<ViewTransition
											default="none"
											name={`post-title-${post.slug}`}
											share="morph"
										>
											<span className="font-medium underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-150 ease-[ease] group-hover:decoration-brand group-focus-visible:decoration-brand">
												{post.title}
											</span>
										</ViewTransition>
									</span>
									{(post.description || post.note) && (
										<span className="mt-0.5 block text-muted-foreground text-sm">
											{post.description}
											{post.description && post.note && " · "}
											{post.note && readingTime(post.note.markdown, dateLocale)}
										</span>
									)}
									{post.topics.length > 0 && (
										<span className="mt-2 flex flex-wrap gap-1.5">
											{post.topics.map((topic) => (
												<span
													className="rounded-full border px-2 font-mono text-muted-foreground text-xs"
													key={topic}
												>
													{topic}
												</span>
											))}
										</span>
									)}
								</span>
								{/* Seta em coluna própria: no texto ela caía sozinha pra linha de baixo quando o título enchia a linha. */}
								<ArrowRightIcon
									aria-hidden="true"
									className="size-3.5 translate-y-0.5 text-muted-foreground transition-transform duration-150 ease-out group-hover:translate-x-0.5 max-sm:hidden"
								/>
							</Link>
						</li>
					))}
				</IndexList>
			)}
		</>
	);
}
