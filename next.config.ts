import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	logging: { fetches: { fullUrl: true } },
	reactCompiler: true,
	cacheComponents: true,
	partialPrefetching: true,
	experimental: { optimizePackageImports: ["lucide-react"], turbopackRustReactCompiler: true },
	reactStrictMode: true,
	typedRoutes: true,
	images: {
		deviceSizes: [640, 750, 828, 1080, 1250, 1920, 2400, 3840],
		qualities: [75, 95],
	},
	async redirects() {
		return [{ source: "/medibridge", destination: "/orta", permanent: true }];
	},
	async headers() {
		return [
			{
				source: "/",
				headers: [
					{
						key: "Link",
						value:
							'</sitemap.xml>; rel="sitemap", </index.md>; rel="alternate"; type="text/markdown"',
					},
				],
			},
			{
				source: "/orta",
				headers: [
					{
						key: "Link",
						value:
							'</sitemap.xml>; rel="sitemap", </orta.md>; rel="alternate"; type="text/markdown"',
					},
				],
			},
			{
				source: "/knowledge-ci",
				headers: [
					{
						key: "Link",
						value:
							'</sitemap.xml>; rel="sitemap", </knowledge-ci.md>; rel="alternate"; type="text/markdown"',
					},
				],
			},
			{
				source: "/ledgerly",
				headers: [
					{
						key: "Link",
						value:
							'</sitemap.xml>; rel="sitemap", </ledgerly.md>; rel="alternate"; type="text/markdown"',
					},
				],
			},
			{
				source: "/synctask",
				headers: [
					{
						key: "Link",
						value:
							'</sitemap.xml>; rel="sitemap", </synctask.md>; rel="alternate"; type="text/markdown"',
					},
				],
			},
		];
	},
	async rewrites() {
		return {
			fallback: [
				{
					source: "/:path*",
					has: [{ type: "header", key: "x-portfolio-markdown", value: "1" }],
					destination: "/not-found.md",
				},
			],
		};
	},
};

export default nextConfig;
