import type { Metadata } from "next";
import { CaseStudyLink, CaseStudyReveal } from "@/components/case-study-reveal";
import { BackToHome } from "@/components/layouts/back-to-home";
import { ZoomableImageGroup } from "@/components/zoomable-image-group";
import { cn } from "@/lib/utils";
import { ArrowUpLeft } from "lucide-react";
import workspaceLight from "@/assets/synctask/workspace-light.webp";
import workspaceDark from "@/assets/synctask/workspace-dark.webp";
import detailsLight from "@/assets/synctask/details-light.webp";
import detailsDark from "@/assets/synctask/details-dark.webp";
import filtersLight from "@/assets/synctask/filters-light.webp";
import filtersDark from "@/assets/synctask/filters-dark.webp";
import calendarLight from "@/assets/synctask/calendar-light.webp";
import calendarDark from "@/assets/synctask/calendar-dark.webp";
import createLight from "@/assets/synctask/create-light.webp";
import createDark from "@/assets/synctask/create-dark.webp";
import accountLight from "@/assets/synctask/account-light.webp";
import accountDark from "@/assets/synctask/account-dark.webp";
import phoneLight from "@/assets/synctask/phone-light.webp";
import phoneDark from "@/assets/synctask/phone-dark.webp";
import taskPhoneLight from "@/assets/synctask/task-phone-light.webp";
import taskPhoneDark from "@/assets/synctask/task-phone-dark.webp";
import assistantAsksLight from "@/assets/synctask/assistant-asks-light.webp";
import assistantAsksDark from "@/assets/synctask/assistant-asks-dark.webp";
import assistantMovedLight from "@/assets/synctask/assistant-moved-light.webp";
import assistantMovedDark from "@/assets/synctask/assistant-moved-dark.webp";
import connectedAppsLight from "@/assets/synctask/connected-apps-light.webp";
import connectedAppsDark from "@/assets/synctask/connected-apps-dark.webp";
import appAccessLight from "@/assets/synctask/app-access-light.webp";
import appAccessDark from "@/assets/synctask/app-access-dark.webp";
import assistantPhoneLight from "@/assets/synctask/assistant-phone-light.webp";
import assistantPhoneDark from "@/assets/synctask/assistant-phone-dark.webp";
import appsPhoneLight from "@/assets/synctask/apps-phone-light.webp";
import appsPhoneDark from "@/assets/synctask/apps-phone-dark.webp";

import { CaseStudyNavigation } from "@/components/case-study-navigation";

export const metadata: Metadata = {
	title: "SyncTask: Task Planning With an Assistant",
	alternates: { canonical: "/synctask", types: { "text/markdown": "/synctask.md" } },
	description:
		"How I designed SyncTask, a task planner that shows how busy each day is and an assistant that asks before it changes several tasks.",
	openGraph: {
		url: "/synctask",
		siteName: "Chibuike Maduabuchi",
		type: "article",
	},
	twitter: {
		card: "summary_large_image",
	},
};

const headingClass = "font-medium tight text-balance";
const bodyClass = "font-medium tight text-muted-foreground text-pretty";
const workspaceImages = [
	{
		src: workspaceLight,
		darkSrc: workspaceDark,
		alt: "SyncTask workspace with task counts, a chart of scheduled tasks each day, and open tasks by priority",
	},
	{
		src: detailsLight,
		darkSrc: detailsDark,
		alt: "Task details dialog for a task that is overdue by one day, with its schedule bar and activity",
	},
	{
		src: filtersLight,
		darkSrc: filtersDark,
		alt: "Task list filtered by status, priority, and overdue dates, with two tasks left",
	},
	{
		src: calendarLight,
		darkSrc: calendarDark,
		alt: "Due date picker open over the Create task dialog, showing September and October",
	},
	{
		src: createLight,
		darkSrc: createDark,
		alt: "Create task dialog with a name, description, status, priority, and due date",
	},
	{
		src: accountLight,
		darkSrc: accountDark,
		alt: "Account page with a profile image, name, email, theme, and preferences for priority, week start, and date format",
	},
	{
		src: phoneLight,
		darkSrc: phoneDark,
		alt: "Three phone screens: the workspace by week, task details, and sign in",
	},
	{
		src: taskPhoneLight,
		darkSrc: taskPhoneDark,
		alt: "Three phone screens: choosing a due date, the filter menu, and the account page",
	},
];
const assistantImages = [
	{
		src: assistantAsksLight,
		darkSrc: assistantAsksDark,
		alt: "Assistant asking to move two due dates, with the old and new dates shown in the chat and in the task list",
	},
	{
		src: assistantMovedLight,
		darkSrc: assistantMovedDark,
		alt: "Assistant after moving the overdue tasks, with the new dates listed and an Undo button",
	},
	{
		src: connectedAppsLight,
		darkSrc: connectedAppsDark,
		alt: "Connected apps page listing the apps the assistant can use and the AI apps that can use SyncTask",
	},
	{
		src: appAccessLight,
		darkSrc: appAccessDark,
		alt: "Request to let Claude use SyncTask, with a choice of access and a note of what it can see",
	},
	{
		src: assistantPhoneLight,
		darkSrc: assistantPhoneDark,
		alt: "Three phone screens: the assistant suggesting what to do next, asking to add a calendar event, and settings for what it must ask about",
	},
	{
		src: appsPhoneLight,
		darkSrc: appsPhoneDark,
		alt: "Three phone screens: a change where one task was not moved, a request to confirm a delete, and connected apps",
	},
];

const navItems = [
	{
		id: "overview",
		label: "Overview",
	},
	{
		id: "workspace",
		label: "Workspace",
	},
	{
		id: "assistant",
		label: "Assistant",
	},
];

export default function SyncTaskPage() {
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "Article",
		headline: "SyncTask",
		description:
			"How I designed SyncTask, a task planner that shows how busy each day is and an assistant that asks before it changes several tasks.",
		url: "https://chibu.dev/synctask",
		image: "https://chibu.dev/synctask/opengraph-image.jpg",
		datePublished: "2026-12-26",
		dateModified: "2026-12-26",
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
					SyncTask
				</h1>
				<p className="text-[1rem] font-medium text-muted-foreground text-balance tight no-line-height">
					Task planning with an assistant
				</p>
			</CaseStudyReveal>
			<section className="mb-22 flex flex-col gap-6">
				<CaseStudyReveal as="p" siblingIndex={2} className="font-medium tight text-pretty">
					SyncTask is a task planner. It shows how much work falls on each day and which tasks are
					overdue.
				</CaseStudyReveal>
				<CaseStudyReveal siblingIndex={3} className="flex flex-col gap-2">
					<h2 className={headingClass}>My role</h2>
					<p className={bodyClass}>
						This is a personal project. I designed the screens and built the workspace in Next.js,
						with sign-in on Express and SQLite. Tasks are sample data for now, and saving them is
						not connected yet. The assistant is designed and not built yet.
					</p>
				</CaseStudyReveal>
			</section>
			<section id="workspace" tabIndex={-1} className="outline-none">
				<CaseStudyReveal as="h2" className={cn(headingClass, "mb-3")}>
					Workspace
				</CaseStudyReveal>
				<CaseStudyReveal as="p" siblingIndex={1} className={cn(bodyClass, "mb-3")}>
					The chart draws one block for each open task on each day it is scheduled. A tall column is
					a busy day, and the colours show how urgent the work is. You can switch to weeks to look
					further ahead.
				</CaseStudyReveal>
				<CaseStudyReveal as="p" siblingIndex={2} className={cn(bodyClass, "mb-6")}>
					On desktop, an overdue task says so in words as well as in red. Its details show the
					planned time and the extra days on one bar, so you can see how late it is.
				</CaseStudyReveal>
				<ZoomableImageGroup images={workspaceImages} width={2880} height={1800} />
			</section>
			<section id="assistant" tabIndex={-1} className="mt-22 outline-none">
				<CaseStudyReveal as="h2" className={cn(headingClass, "mb-3")}>
					Assistant
				</CaseStudyReveal>
				<CaseStudyReveal as="p" siblingIndex={1} className={cn(bodyClass, "mb-3")}>
					You can ask the assistant to fit overdue tasks into the week. It lists what it read, then
					asks before it changes several tasks. The old and new dates appear in the chat and in the
					task list, so you can check them before you agree.
				</CaseStudyReveal>
				<CaseStudyReveal as="p" siblingIndex={2} className={cn(bodyClass, "mb-3")}>
					When only some of the changes succeed, it names the task that did not move and offers Undo
					and Try again.
				</CaseStudyReveal>
				<CaseStudyReveal as="p" siblingIndex={3} className={cn(bodyClass, "mb-3")}>
					It adds a single task straight away and offers Undo. It always asks before it deletes one.
				</CaseStudyReveal>
				<CaseStudyReveal as="p" siblingIndex={4} className={cn(bodyClass, "mb-6")}>
					It can read other apps, such as Google Calendar, and AI apps such as Claude can use
					SyncTask. You choose what each one can read or change, and what the assistant must ask you
					about first.
				</CaseStudyReveal>
				<ZoomableImageGroup images={assistantImages} width={2880} height={1800} />
			</section>
			<CaseStudyLink href="/ledgerly" className="case-study-nav-card">
				<ArrowUpLeft className="size-6" />

				<div className="flex flex-col items-end gap-3">
					<p className="text-muted-foreground font-medium no-line-height">Previous</p>
					<p className="text-foreground font-medium no-line-height">Ledgerly</p>
				</div>
			</CaseStudyLink>
			<CaseStudyNavigation items={navItems} />
		</main>
	);
}
