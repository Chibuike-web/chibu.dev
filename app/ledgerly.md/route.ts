const markdown = `---
title: Ledgerly
description: How I designed Ledgerly, an expense tracker with charts that show unfinished months, budget changes, and unusual days.
canonical: https://chibu.dev/ledgerly
last_updated: 2026-12-26
---

# Ledgerly

Expense tracking and reports

Ledgerly is an expense tracker with budgets, recurring payments, and reports. It shows what you have spent, what is left, and which months or categories need a closer look. I also designed an AI chat that adds expenses from receipts, and an MCP connection for using Ledgerly from Claude and Codex.

## My role

This is a personal project. I designed every screen, including the layout, the charts, and the states, and I am building it with React and Hono.

## Reports

Reports is the densest screen in the product. The four figures at the top answer the common questions first: how much, how much a month, which month was highest, and how often spending stayed on budget. The chart and the table below them explain those figures.

Amounts are right-aligned and use digits of equal width, so you can compare them down a column. Colour is kept for meaning: red marks spending over the budget, and green marks spending under it.

## Charts

August is still in progress, so its bar is hatched and labelled “so far”. A solid bar would make a half-finished month look like a cheap one.

The budget changed from ₦500,000 to ₦650,000 in August, and each month is judged against the budget it had. In March, only the part over the budget is red, so you can see how far over it went.

On the Overview, rent takes one day to ₦185,500 while most days stay under ₦40,000. Drawn to scale, that day would flatten all the others. Its bar is broken and labelled with the amount, which keeps the other days readable.

## Expenses

You add an expense without leaving the list, and you can select several to change their category, export them, or delete them together. Recurring payments have their own page, which shows what is due next and what is paused. The Inbox collects alerts, such as a limit you passed or rent that is due soon.

## Budgets

The budget bar marks today, so you can see when spending is ahead of the month. When a category goes over its limit, the page says by how much and lets you raise the limit there.

## Ask

Ask is a chat that works on your ledger. You can give it a receipt or a bank statement, and it lists what it read so you can check each expense before it is saved. When it can’t tell what a payment was for, it asks.

You can also use Ledgerly from Claude, which asks you before it adds anything. Ask and the Claude connection are designed and not built yet.

## States and Phone

A new account sees when reports will appear. When the page can’t load, it says so and offers another try.

On a phone, the figures stack in one column and the main pages move to a bar at the bottom of the screen.

## Next

- [SyncTask](https://chibu.dev/synctask.md)
`;

export function GET() {
	return new Response(markdown, {
		headers: {
			"Content-Type": "text/markdown; charset=utf-8",
			Vary: "Accept",
			Link: '<https://chibu.dev/ledgerly>; rel="canonical"',
		},
	});
}
