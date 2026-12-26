import Negotiator from "negotiator";
import { NextResponse, type NextRequest } from "next/server";

const markdownRoutes = new Map([
	["/", "/index.md"],
	["/orta", "/orta.md"],
	["/knowledge-ci", "/knowledge-ci.md"],
	["/ledgerly", "/ledgerly.md"],
	["/synctask", "/synctask.md"],
]);
const markdownMediaType = "text/markdown; charset=utf-8";
const markdownFallbackHeader = "x-portfolio-markdown";

export function proxy(request: NextRequest) {
	const destination = markdownRoutes.get(request.nextUrl.pathname);
	const accept = request.headers.get("accept") ?? "*/*";
	const preferred = new Negotiator({ headers: { accept } }).mediaType([
		"text/html; charset=utf-8",
		markdownMediaType,
	]);

	if (destination && preferred === markdownMediaType) {
		const url = request.nextUrl.clone();
		url.pathname = destination;
		return NextResponse.rewrite(url);
	}

	if (preferred !== markdownMediaType && !request.headers.has(markdownFallbackHeader)) {
		return NextResponse.next();
	}

	const headers = new Headers(request.headers);
	headers.delete(markdownFallbackHeader);
	if (preferred === markdownMediaType) {
		headers.set(markdownFallbackHeader, "1");
	}

	return NextResponse.next({ request: { headers } });
}

export const config = {
	matcher: [
		"/",
		"/orta",
		"/knowledge-ci",
		"/ledgerly",
		"/synctask",
		{
			source: "/:path*",
			has: [
				{
					type: "header",
					key: "accept",
					value: ".*[Tt][Ee][Xx][Tt]/[Mm][Aa][Rr][Kk][Dd][Oo][Ww][Nn].*",
				},
			],
		},
		{
			source: "/:path*",
			has: [{ type: "header", key: "x-portfolio-markdown" }],
		},
	],
};
