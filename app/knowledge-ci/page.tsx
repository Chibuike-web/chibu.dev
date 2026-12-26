import type { Metadata } from "next";
import { CaseStudyLink, CaseStudyReveal } from "@/components/case-study-reveal";
import { BackToHome } from "@/components/layouts/back-to-home";
import { LoopVideo } from "@/components/loop-video";
import { ZoomableImageGroup } from "@/components/zoomable-image-group";
import { cn } from "@/lib/utils";
import { ArrowUpLeft } from "lucide-react";
import runningLight from "@/assets/knowledge-ci/running-light.webp";
import runningDark from "@/assets/knowledge-ci/running-dark.webp";
import decisionLight from "@/assets/knowledge-ci/decision-light.webp";
import decisionDark from "@/assets/knowledge-ci/decision-dark.webp";
import askLight from "@/assets/knowledge-ci/ask-light.webp";
import askDark from "@/assets/knowledge-ci/ask-dark.webp";
import settingsLight from "@/assets/knowledge-ci/settings-light.webp";
import settingsDark from "@/assets/knowledge-ci/settings-dark.webp";

import { CaseStudyNavigation } from "@/components/case-study-navigation";

export const metadata: Metadata = {
	title: "Knowledge CI: Content Checks for Sanity",
	alternates: { canonical: "/knowledge-ci", types: { "text/markdown": "/knowledge-ci.md" } },
	description:
		"How I built Knowledge CI, a Sanity Studio tool that checks a Knowledge Base for conflicts after every publish.",
	openGraph: {
		url: "/knowledge-ci",
		siteName: "Chibuike Maduabuchi",
		type: "article",
	},
	twitter: {
		card: "summary_large_image",
	},
};

const headingClass = "font-medium tight text-balance";
const bodyClass = "font-medium tight text-muted-foreground text-pretty";
const screenImages = [
	{
		src: runningLight,
		darkSrc: runningDark,
		alt: "Knowledge CI checks screen with a run on step 3 of 4, rebuilding changed pages, above the open conflicts",
	},
	{
		src: decisionLight,
		darkSrc: decisionDark,
		alt: "Conflict card for snake plant pet safety showing what the document says and asking whether to use it",
	},
	{
		src: askLight,
		darkSrc: askDark,
		alt: "Ask tab with a chat answering questions from the Knowledge Base and suggested questions above the input",
	},
	{
		src: settingsLight,
		darkSrc: settingsDark,
		alt: "Settings dialog on the Agents section showing the MCP endpoint and setup for Claude Code, Cursor, and Codex",
	},
];

const navItems = [
	{
		id: "overview",
		label: "Overview",
	},
	{
		id: "checks",
		label: "Checks",
	},
	{
		id: "decisions",
		label: "Decisions",
	},
	{
		id: "ask-and-settings",
		label: "Ask and Settings",
	},
];

function ThemedVideo({
	name,
	label,
	siblingIndex,
}: {
	name: string;
	label: string;
	siblingIndex: number;
}) {
	return (
		<CaseStudyReveal
			siblingIndex={siblingIndex}
			className="w-full mb-6 overflow-hidden rounded-xl ring ring-surface-hover isolate"
		>
			<div className="flex dark:hidden">
				<LoopVideo
					src={`/videos/${name}-light.mp4`}
					poster={`/videos/${name}-light.webp`}
					width={800}
					height={450}
					label={label}
				/>
			</div>
			<div className="hidden dark:flex">
				<LoopVideo
					src={`/videos/${name}-dark.mp4`}
					poster={`/videos/${name}-dark.webp`}
					width={800}
					height={450}
					label={label}
				/>
			</div>
		</CaseStudyReveal>
	);
}

export default function KnowledgeCiPage() {
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "Article",
		headline: "Knowledge CI",
		description:
			"How I built Knowledge CI, a Sanity Studio tool that checks a Knowledge Base for conflicts after every publish.",
		url: "https://chibu.dev/knowledge-ci",
		image: "https://chibu.dev/knowledge-ci/opengraph-image.jpg",
		datePublished: "2026-11-02",
		dateModified: "2026-11-06",
		author: {
			"@type": "Person",
			name: "Chibuike Maduabuchi",
			url: "https://chibu.dev",
		},
	};

	return (
		<main className="page-shell case-study-page">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
			/>
			<CaseStudyReveal as="nav" className="flex items-center justify-between">
				<BackToHome />
			</CaseStudyReveal>
			<CaseStudyReveal
				as="header"
				siblingIndex={1}
				className="mt-16 mb-8 md:mt-22 flex flex-col gap-3"
			>
				<h1
					id="overview"
					tabIndex={-1}
					className="text-[1.125rem] font-semibold tight text-balance outline-none"
				>
					Knowledge CI
				</h1>
				<p className="text-[1rem] font-medium text-muted-foreground text-balance tight no-line-height">
					Content checks for Sanity Knowledge Bases
				</p>
			</CaseStudyReveal>
			<section className="mb-22 flex flex-col gap-6">
				<CaseStudyReveal as="p" siblingIndex={2} className="font-medium tight text-pretty">
					Knowledge CI checks a Sanity Knowledge Base against the content it was built from. After
					every publish it rebuilds the Knowledge Base and lists the conflicts an editor has to
					decide.
				</CaseStudyReveal>
				<CaseStudyReveal siblingIndex={3} className="flex flex-col gap-3">
					<h2 className={headingClass}>Why I built it</h2>
					<p className={bodyClass}>
						A Knowledge Base is a summary of a site’s content, and AI agents answer from that
						summary. A shop changes its returns policy from 30 days to 14 and publishes. The site
						updates at once. The Knowledge Base keeps saying 30 days, and so does the agent, until a
						customer complains.
					</p>
					<p className={bodyClass}>
						I built this to answer one question after every content change: do the entries agents
						read still match the content? Sanity’s Knowledge Base is in beta, so the tool covers
						what the beta offers today.
					</p>
				</CaseStudyReveal>
				<CaseStudyReveal className="flex flex-col gap-3">
					<h2 className={headingClass}>My role</h2>
					<p className={bodyClass}>
						Product Engineer. I designed and built it, from the backend to the Studio screen. The
						recordings use a rebuilt interface with sample data.
					</p>
				</CaseStudyReveal>
			</section>
			<section id="checks" tabIndex={-1} className="outline-none">
				<CaseStudyReveal as="h2" className={cn(headingClass, "mb-3")}>
					Checks
				</CaseStudyReveal>
				<CaseStudyReveal as="p" siblingIndex={1} className={cn(bodyClass, "mb-3")}>
					The Checks screen lists conflicts and warnings, hidden issues, and the history of past
					runs. In the recording, a check runs and finds a new conflict.
				</CaseStudyReveal>
				<ThemedVideo
					name="knowledge-ci-checks"
					siblingIndex={2}
					label="Screen recording of Knowledge CI: browsing conflicts and warnings, viewing hidden issues and the check history, then running a check that finds a new conflict."
				/>
				<CaseStudyReveal as="p" siblingIndex={3} className={cn(bodyClass, "mb-3")}>
					Publishing in Sanity starts a check. The check rebuilds the Knowledge Base first and then
					reads the issues Sanity raises, so the result reflects the latest content.
				</CaseStudyReveal>
				<CaseStudyReveal as="p" className={bodyClass}>
					Sanity’s issue list contains duplicates and issues quoting text that has left the entry.
					Knowledge CI merges the duplicates and marks those issues stale.
				</CaseStudyReveal>
			</section>
			<section id="decisions" tabIndex={-1} className="mt-22 outline-none">
				<CaseStudyReveal as="h2" className={cn(headingClass, "mb-3")}>
					Decisions
				</CaseStudyReveal>
				<ThemedVideo
					name="knowledge-ci-decision"
					siblingIndex={1}
					label="Screen recording of Knowledge CI: the chat calls snake plants safe for cats, a check finds the conflict, an editor uses the document, and the chat now says they are toxic."
				/>
				<CaseStudyReveal as="p" siblingIndex={1} className={cn(bodyClass, "mb-3")}>
					Each conflict shows the two claims side by side. An administrator picks a claim or
					dismisses the conflict, and Sanity follows that choice in later builds. Knowledge CI never
					decides which claim is true.
				</CaseStudyReveal>
				<CaseStudyReveal as="p" siblingIndex={2} className={cn(bodyClass, "mb-3")}>
					The Ask tab is a chat over the Knowledge Base, so an editor sees what an agent would
					answer. In the recording it calls snake plants safe for cats, then calls them toxic once
					the conflict is settled. Checks do not use an AI model.
				</CaseStudyReveal>
				<CaseStudyReveal as="p" siblingIndex={3} className={bodyClass}>
					The screen opens with one line saying whether the Knowledge Base can be trusted, followed
					by the conflicts. Sanity does not flag every conflict, so an empty list does not prove the
					content is right.
				</CaseStudyReveal>
			</section>
			<section id="ask-and-settings" tabIndex={-1} className="mt-22 outline-none">
				<CaseStudyReveal as="h2" className={cn(headingClass, "mb-3")}>
					Ask and Settings
				</CaseStudyReveal>
				<ThemedVideo
					name="knowledge-ci-settings"
					siblingIndex={1}
					label="Screen recording of Knowledge CI: the settings sections and agent setup, then the rejected token, all clear, and first run states."
				/>
				<CaseStudyReveal as="p" siblingIndex={1} className={cn(bodyClass, "mb-6")}>
					Settings holds the Sanity token, the AI key, and MCP setup for Claude Code, Cursor, and
					Codex. Tokens stay encrypted on the backend, because anything kept in Studio reaches every
					Studio user.
				</CaseStudyReveal>
				<ZoomableImageGroup images={screenImages} width={2560} height={1600} />
			</section>
			<CaseStudyLink href="/synctask" className="case-study-nav-card">
				<ArrowUpLeft className="size-6" />

				<div className="flex flex-col items-end gap-3">
					<p className="text-muted-foreground font-medium no-line-height">Previous</p>
					<p className="text-foreground font-medium no-line-height">SyncTask</p>
				</div>
			</CaseStudyLink>
			<CaseStudyNavigation items={navItems} />
		</main>
	);
}
