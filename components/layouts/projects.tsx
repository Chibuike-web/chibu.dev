import Image from "next/image";
import Link from "next/link";
import ortaThumbnail from "../../assets/thumbnails/light/orta-project-thumbnail.png";
import knowledgeCiThumbnail from "../../assets/thumbnails/light/knowledge-ci-project-thumbnail.png";
import ledgerlyThumbnail from "../../assets/thumbnails/light/ledgerly-project-thumbnail.png";
import synctaskThumbnail from "../../assets/thumbnails/light/synctask-project-thumbnail.png";

const projects = [
	{
		href: "/orta",
		name: "Orta",
		description: "Healthcare management system",
		image: ortaThumbnail,
	},
	{
		href: "/knowledge-ci",
		name: "Knowledge CI",
		description: "Content checks for Sanity Knowledge Bases",
		image: knowledgeCiThumbnail,
	},
	{
		href: "/ledgerly",
		name: "Ledgerly",
		description: "Expense tracking and reports",
		image: ledgerlyThumbnail,
	},
	{
		href: "/synctask",
		name: "SyncTask",
		description: "Task planning with an assistant",
		image: synctaskThumbnail,
	},
] as const;

export function Projects() {
	return (
		<section data-enter="7" className="py-16" aria-labelledby="projects-heading">
			<h2 id="projects-heading" className="tight font-medium text-[1rem] text-foreground">
				Projects
			</h2>
			<div className="-mb-4 mt-2 ml-[calc(50%-50vw)] flex w-screen max-w-none snap-x snap-mandatory gap-8 overflow-x-auto overscroll-x-contain scroll-px-(--gutter) px-(--gutter) py-4 [scrollbar-width:none] [--gutter:max(1rem,calc(50vw-19rem))] lg:[--gutter:calc(50vw-20rem)]">
				{projects.map((project) => (
					<Link
						key={project.href}
						href={project.href}
						className="group block w-[82vw] shrink-0 snap-start rounded-xl sm:w-76"
					>
						<Image
							src={project.image}
							width={1200}
							sizes="(min-width: 40rem) 19rem, 82vw"
							quality={95}
							alt={`${project.name} project preview`}
							className="block h-auto w-full rounded-xl shadow-(--project-image-shadow)"
						/>
						<p className="mt-4 text-[1rem] font-medium text-foreground decoration-accent underline-offset-3 group-hover:underline">
							{project.name}
						</p>
						<p className="mt-1 text-[0.875rem] text-pretty text-muted-foreground">
							{project.description}
						</p>
					</Link>
				))}
			</div>
		</section>
	);
}
