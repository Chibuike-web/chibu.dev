const markdown = `---
title: SyncTask
description: How I designed SyncTask, a task management app that combines scheduling, workload visualisation, and an AI assistant.
canonical: https://chibu.dev/synctask
last_updated: 2026-12-26
---

# SyncTask

Task planning with an assistant

SyncTask is a task management application that combines task scheduling, workload visualisation, and an AI assistant for planning and reorganising work.

## My role

Product Engineer. I designed and built the application end to end.

## Task Management

SyncTask helps you notice when you have taken on too much. It works out how your open tasks fall across days and weeks, and how far behind an overdue task is.

## AI Assistant

I designed an assistant that creates, reschedules, and manages tasks through conversation. It adds a single task straight away, and it needs your approval to move several tasks or delete one.

It can work with apps such as Google Calendar, and AI tools such as Claude can use SyncTask. You decide what each one can access.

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
