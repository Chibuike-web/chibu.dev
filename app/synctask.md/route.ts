const markdown = `---
title: SyncTask
description: How I designed SyncTask, a task planner that shows how busy each day is and an assistant that asks before it changes several tasks.
canonical: https://chibu.dev/synctask
last_updated: 2026-12-26
---

# SyncTask

Task planning with an assistant

SyncTask is a task planner. It shows how much work falls on each day and which tasks are overdue.

## My role

This is a personal project. I designed the screens and built the workspace in Next.js, with sign-in on Express and SQLite. Tasks are sample data for now, and saving them is not connected yet. The assistant is designed and not built yet.

## Workspace

The chart draws one block for each open task on each day it is scheduled. A tall column is a busy day, and the colours show how urgent the work is. You can switch to weeks to look further ahead.

On desktop, an overdue task says so in words as well as in red. Its details show the planned time and the extra days on one bar, so you can see how late it is.

## Assistant

You can ask the assistant to fit overdue tasks into the week. It lists what it read, then asks before it changes several tasks. The old and new dates appear in the chat and in the task list, so you can check them before you agree.

When only some of the changes succeed, it names the task that did not move and offers Undo and Try again.

It adds a single task straight away and offers Undo. It always asks before it deletes one.

It can read other apps, such as Google Calendar, and AI apps such as Claude can use SyncTask. You choose what each one can read or change, and what the assistant must ask you about first.

## Next

- [Knowledge CI](https://chibu.dev/knowledge-ci.md)
`;

export function GET() {
	return new Response(markdown, {
		headers: {
			"Content-Type": "text/markdown; charset=utf-8",
			Vary: "Accept",
			Link: '<https://chibu.dev/synctask>; rel="canonical"',
		},
	});
}
