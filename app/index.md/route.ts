import { homepageDescription } from "@/lib/metadata";
import { llms } from "../llms.txt/llms";

const markdown = `---
title: Chibuike Maduabuchi
description: ${homepageDescription}
canonical: https://chibu.dev/
last_updated: 2026-12-13
---

${llms}`;

export function GET() {
	return new Response(markdown, {
		headers: {
			"Content-Type": "text/markdown; charset=utf-8",
			Vary: "Accept",
			Link: '<https://chibu.dev/>; rel="canonical"',
		},
	});
}
