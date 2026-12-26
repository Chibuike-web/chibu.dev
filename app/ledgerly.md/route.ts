const markdown = `---
title: Ledgerly
description: How I designed Ledgerly, a personal expense tracker for understanding where money goes and how spending compares with a budget.
canonical: https://chibu.dev/ledgerly
last_updated: 2026-12-26
---

# Ledgerly

Personal finance and budgeting

Ledgerly is a personal expense tracker that brings together transaction management, budgeting, and financial reporting. I designed it to make it easier to understand where money goes, how spending changes over time, and how it compares with a budget.

## My role

Product Engineer. I designed and built the application end to end.

## Expense Management

Ledgerly keeps everyday expenses and recurring payments together, so you know about a bill before it is due. Expenses are easy to correct, one at a time or many at once.

## Budgets and Reports

You can set a budget for the month and a limit for each category. Ledgerly tells you when you are spending too fast, while there is still time to adjust.

Each month is compared with the budget that applied at the time, so a new budget doesn’t change how past months are judged. The current month is treated as unfinished, so it is never mistaken for a cheap one.

## AI Assistant

I designed an assistant that records expenses from receipts and bank statements. It asks about anything it can’t identify and saves nothing until you confirm.

I also designed an MCP integration for using Ledgerly from Claude and Codex.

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
