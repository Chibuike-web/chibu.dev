import type { Metadata } from "next";
import Image from "next/image";
import { CaseStudyLink, CaseStudyReveal } from "@/components/case-study-reveal";
import { BackToHome } from "@/components/layouts/back-to-home";
import { ZoomableImageGroup } from "@/components/zoomable-image-group";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import reportsLight from "@/assets/ledgerly/reports-light.webp";
import reportsDark from "@/assets/ledgerly/reports-dark.webp";
import categoriesLight from "@/assets/ledgerly/categories-light.webp";
import categoriesDark from "@/assets/ledgerly/categories-dark.webp";
import overviewLight from "@/assets/ledgerly/overview-light.webp";
import overviewDark from "@/assets/ledgerly/overview-dark.webp";
import expenseAddLight from "@/assets/ledgerly/expense-add-light.webp";
import expenseAddDark from "@/assets/ledgerly/expense-add-dark.webp";
import dateRangeLight from "@/assets/ledgerly/date-range-light.webp";
import dateRangeDark from "@/assets/ledgerly/date-range-dark.webp";
import recurringLight from "@/assets/ledgerly/recurring-light.webp";
import recurringDark from "@/assets/ledgerly/recurring-dark.webp";
import inboxLight from "@/assets/ledgerly/inbox-light.webp";
import inboxDark from "@/assets/ledgerly/inbox-dark.webp";
import budgetOverLight from "@/assets/ledgerly/budget-over-light.webp";
import budgetOverDark from "@/assets/ledgerly/budget-over-dark.webp";
import budgetRaiseLight from "@/assets/ledgerly/budget-raise-light.webp";
import budgetRaiseDark from "@/assets/ledgerly/budget-raise-dark.webp";
import askLight from "@/assets/ledgerly/ask-light.webp";
import askDark from "@/assets/ledgerly/ask-dark.webp";
import statementLight from "@/assets/ledgerly/statement-light.webp";
import statementDark from "@/assets/ledgerly/statement-dark.webp";
import receiptLight from "@/assets/ledgerly/receipt-light.webp";
import receiptDark from "@/assets/ledgerly/receipt-dark.webp";
import claudeLight from "@/assets/ledgerly/claude-light.webp";
import claudeDark from "@/assets/ledgerly/claude-dark.webp";
import emptyLight from "@/assets/ledgerly/empty-light.webp";
import emptyDark from "@/assets/ledgerly/empty-dark.webp";
import errorLight from "@/assets/ledgerly/error-light.webp";
import errorDark from "@/assets/ledgerly/error-dark.webp";
import phoneLight from "@/assets/ledgerly/phone-light.webp";
import phoneDark from "@/assets/ledgerly/phone-dark.webp";
import expensePhoneLight from "@/assets/ledgerly/expense-phone-light.webp";
import expensePhoneDark from "@/assets/ledgerly/expense-phone-dark.webp";
import budgetPhoneLight from "@/assets/ledgerly/budget-phone-light.webp";
import budgetPhoneDark from "@/assets/ledgerly/budget-phone-dark.webp";
import askPhoneLight from "@/assets/ledgerly/ask-phone-light.webp";
import askPhoneDark from "@/assets/ledgerly/ask-phone-dark.webp";

import { CaseStudyNavigation } from "@/components/case-study-navigation";

export const metadata: Metadata = {
	title: "Ledgerly: Expense Tracking and Reports",
	alternates: { canonical: "/ledgerly", types: { "text/markdown": "/ledgerly.md" } },
	description:
		"How I designed Ledgerly, an expense tracker with charts that show unfinished months, budget changes, and unusual days.",
	openGraph: {
		url: "/ledgerly",
		siteName: "Chibuike Maduabuchi",
		type: "article",
	},
	twitter: {
		card: "summary_large_image",
	},
};

const headingClass = "font-medium tight text-balance";
const bodyClass = "font-medium tight text-muted-foreground text-pretty";
const reportsAlt =
	"Ledgerly Reports screen with total spent, a monthly spending chart against the budget, the top categories, and a month by month table";
const chartImages = [
	{
		src: categoriesLight,
		darkSrc: categoriesDark,
		alt: "Reports screen with each month split into housing, food, transport, utilities, and lifestyle",
	},
	{
		src: overviewLight,
		darkSrc: overviewDark,
		alt: "Overview screen with a daily spending chart where the ₦185,500 rent day has a broken bar and today is hatched",
	},
];
const expenseImages = [
	{
		src: expenseAddLight,
		darkSrc: expenseAddDark,
		alt: "Add an expense dialog with quick amounts, a description, a category, and a date",
	},
	{
		src: recurringLight,
		darkSrc: recurringDark,
		alt: "Recurring screen with the monthly total, the next payment, and a list of four active payments and one paused",
	},
	{
		src: dateRangeLight,
		darkSrc: dateRangeDark,
		alt: "Date range picker with 3 to 12 August selected across two months",
	},
	{
		src: inboxLight,
		darkSrc: inboxDark,
		alt: "Inbox with alerts for a limit that was passed, rent that is due, and a weekly summary",
	},
];
const budgetImages = [
	{
		src: budgetOverLight,
		darkSrc: budgetOverDark,
		alt: "Budgets screen warning that Transport is ₦5,000 over its limit, with a Raise limit button",
	},
	{
		src: budgetRaiseLight,
		darkSrc: budgetRaiseDark,
		alt: "Edit limits dialog with the Transport limit raised to ₦70,000 and the amount spent so far beside each category",
	},
];
const askImages = [
	{
		src: askLight,
		darkSrc: askDark,
		alt: "Ask screen with a message box and three things that need a look, each with a button to act on it",
	},
	{
		src: statementLight,
		darkSrc: statementDark,
		alt: "Bank statement checked against the ledger, with five missing expenses and a question about one of them",
	},
	{
		src: receiptLight,
		darkSrc: receiptDark,
		alt: "Receipt photo in the chat beside the Overview, with the details read from it ready to check and save",
	},
	{
		src: claudeLight,
		darkSrc: claudeDark,
		alt: "Claude asking for permission to add a ₦4,500 taxi expense to Ledgerly",
	},
];
const stateImages = [
	{
		src: emptyLight,
		darkSrc: emptyDark,
		alt: "Reports screen before there is enough data, saying that trends will show after a few months of expenses",
	},
	{
		src: errorLight,
		darkSrc: errorDark,
		alt: "Reports screen that couldn't load, with a message and a Try again button",
	},
	{
		src: phoneLight,
		darkSrc: phoneDark,
		alt: "Three phone screens: the Overview, the key figures in Reports, and monthly spending by category",
	},
	{
		src: expensePhoneLight,
		darkSrc: expensePhoneDark,
		alt: "Three phone screens: three expenses selected in the list, choosing a date range, and recurring payments",
	},
	{
		src: budgetPhoneLight,
		darkSrc: budgetPhoneDark,
		alt: "Three phone screens: Budgets with Transport over its limit, the Edit limits dialog, and the Inbox",
	},
	{
		src: askPhoneLight,
		darkSrc: askPhoneDark,
		alt: "Three phone screens: Ask with things that need a look, a receipt read into an expense, and Claude asking to add an expense",
	},
];

const navItems = [
	{
		id: "overview",
		label: "Overview",
	},
	{
		id: "reports",
		label: "Reports",
	},
	{
		id: "charts",
		label: "Charts",
	},
	{
		id: "expenses",
		label: "Expenses",
	},
	{
		id: "budgets",
		label: "Budgets",
	},
	{
		id: "ask",
		label: "Ask",
	},
	{
		id: "states-and-phone",
		label: "States and Phone",
	},
];

export default function LedgerlyPage() {
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "Article",
		headline: "Ledgerly",
		description:
			"How I designed Ledgerly, an expense tracker with charts that show unfinished months, budget changes, and unusual days.",
		url: "https://chibu.dev/ledgerly",
		image: "https://chibu.dev/ledgerly/opengraph-image.jpg",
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
					Ledgerly
				</h1>
				<p className="text-[1rem] font-medium text-muted-foreground text-balance tight no-line-height">
					Expense tracking and reports
				</p>
			</CaseStudyReveal>
			<section className="mb-22 flex flex-col gap-6">
				<CaseStudyReveal as="p" siblingIndex={2} className="font-medium tight text-pretty">
					Ledgerly is an expense tracker with budgets, recurring payments, and reports. It shows
					what you have spent, what is left, and which months or categories need a closer look. I
					also designed an AI chat that adds expenses from receipts, and an MCP connection for using
					Ledgerly from Claude and Codex.
				</CaseStudyReveal>
				<CaseStudyReveal siblingIndex={3} className="flex flex-col gap-2">
					<h2 className={headingClass}>My role</h2>
					<p className={bodyClass}>
						This is a personal project. I designed every screen, including the layout, the charts,
						and the states, and I am building it with React and Hono.
					</p>
				</CaseStudyReveal>
			</section>
			<section id="reports" tabIndex={-1} className="outline-none">
				<CaseStudyReveal as="h2" className={cn(headingClass, "mb-3")}>
					Reports
				</CaseStudyReveal>
				<CaseStudyReveal
					siblingIndex={1}
					className="w-full mb-6 overflow-hidden rounded-xl ring ring-surface-hover isolate"
				>
					<Image
						src={reportsLight}
						unoptimized
						alt={reportsAlt}
						className="h-auto w-full dark:hidden"
					/>
					<Image
						src={reportsDark}
						unoptimized
						alt={reportsAlt}
						className="hidden h-auto w-full dark:block"
					/>
				</CaseStudyReveal>
				<CaseStudyReveal as="p" siblingIndex={2} className={cn(bodyClass, "mb-3")}>
					Reports is the densest screen in the product. The four figures at the top answer the
					common questions first: how much, how much a month, which month was highest, and how often
					spending stayed on budget. The chart and the table below them explain those figures.
				</CaseStudyReveal>
				<CaseStudyReveal as="p" siblingIndex={3} className={bodyClass}>
					Amounts are right-aligned and use digits of equal width, so you can compare them down a
					column. Colour is kept for meaning: red marks spending over the budget, and green marks
					spending under it.
				</CaseStudyReveal>
			</section>
			<section id="charts" tabIndex={-1} className="mt-22 outline-none">
				<CaseStudyReveal as="h2" className={cn(headingClass, "mb-3")}>
					Charts
				</CaseStudyReveal>
				<CaseStudyReveal as="p" siblingIndex={1} className={cn(bodyClass, "mb-3")}>
					August is still in progress, so its bar is hatched and labelled “so far”. A solid bar
					would make a half-finished month look like a cheap one.
				</CaseStudyReveal>
				<CaseStudyReveal as="p" siblingIndex={2} className={cn(bodyClass, "mb-3")}>
					The budget changed from ₦500,000 to ₦650,000 in August, and each month is judged against
					the budget it had. In March, only the part over the budget is red, so you can see how far
					over it went.
				</CaseStudyReveal>
				<CaseStudyReveal as="p" siblingIndex={3} className={cn(bodyClass, "mb-6")}>
					On the Overview, rent takes one day to ₦185,500 while most days stay under ₦40,000. Drawn
					to scale, that day would flatten all the others. Its bar is broken and labelled with the
					amount, which keeps the other days readable.
				</CaseStudyReveal>
				<ZoomableImageGroup images={chartImages} width={2880} height={1800} />
			</section>
			<section id="expenses" tabIndex={-1} className="mt-22 outline-none">
				<CaseStudyReveal as="h2" className={cn(headingClass, "mb-3")}>
					Expenses
				</CaseStudyReveal>
				<CaseStudyReveal as="p" siblingIndex={1} className={cn(bodyClass, "mb-6")}>
					You add an expense without leaving the list, and you can select several to change their
					category, export them, or delete them together. Recurring payments have their own page,
					which shows what is due next and what is paused. The Inbox collects alerts, such as a
					limit you passed or rent that is due soon.
				</CaseStudyReveal>
				<ZoomableImageGroup images={expenseImages} width={2880} height={1800} />
			</section>
			<section id="budgets" tabIndex={-1} className="mt-22 outline-none">
				<CaseStudyReveal as="h2" className={cn(headingClass, "mb-3")}>
					Budgets
				</CaseStudyReveal>
				<CaseStudyReveal as="p" siblingIndex={1} className={cn(bodyClass, "mb-6")}>
					The budget bar marks today, so you can see when spending is ahead of the month. When a
					category goes over its limit, the page says by how much and lets you raise the limit
					there.
				</CaseStudyReveal>
				<ZoomableImageGroup images={budgetImages} width={2880} height={1800} />
			</section>
			<section id="ask" tabIndex={-1} className="mt-22 outline-none">
				<CaseStudyReveal as="h2" className={cn(headingClass, "mb-3")}>
					Ask
				</CaseStudyReveal>
				<CaseStudyReveal as="p" siblingIndex={1} className={cn(bodyClass, "mb-3")}>
					Ask is a chat that works on your ledger. You can give it a receipt or a bank statement,
					and it lists what it read so you can check each expense before it is saved. When it can’t
					tell what a payment was for, it asks.
				</CaseStudyReveal>
				<CaseStudyReveal as="p" siblingIndex={2} className={cn(bodyClass, "mb-6")}>
					You can also use Ledgerly from Claude, which asks you before it adds anything. Ask and the
					Claude connection are designed and not built yet.
				</CaseStudyReveal>
				<ZoomableImageGroup images={askImages} width={2880} height={1800} />
			</section>
			<section id="states-and-phone" tabIndex={-1} className="mt-22 outline-none">
				<CaseStudyReveal as="h2" className={cn(headingClass, "mb-3")}>
					States and Phone
				</CaseStudyReveal>
				<CaseStudyReveal as="p" siblingIndex={1} className={cn(bodyClass, "mb-3")}>
					A new account sees when reports will appear. When the page can’t load, it says so and
					offers another try.
				</CaseStudyReveal>
				<CaseStudyReveal as="p" siblingIndex={2} className={cn(bodyClass, "mb-6")}>
					On a phone, the figures stack in one column and the main pages move to a bar at the bottom
					of the screen.
				</CaseStudyReveal>
				<ZoomableImageGroup images={stateImages} width={2880} height={1800} />
			</section>
			<CaseStudyLink href="/synctask" className="case-study-nav-card">
				<div className="flex flex-col gap-3">
					<p className="text-muted-foreground font-medium no-line-height">Next</p>
					<p className="text-foreground font-medium no-line-height">SyncTask</p>
				</div>
				<ArrowUpRight className="size-6" />
			</CaseStudyLink>
			<CaseStudyNavigation items={navItems} />
		</main>
	);
}
