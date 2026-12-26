import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { tintedAccents } from "@/lib/accents";
import { homepageDescription } from "@/lib/metadata";
import "./globals.css";

const sans = localFont({
	src: "../assets/fonts/inter/inter-core.woff2",
	variable: "--font-sans",
	weight: "100 900",
	style: "normal",
	display: "swap",
	declarations: [
		{
			prop: "unicode-range",
			value: "U+20-7E,U+A0,U+A9,U+B7,U+2013-2014,U+2018-2019,U+201C-201D,U+2026",
		},
	],
});

const themeInitScript = String.raw`
(() => {
	const root = document.documentElement;
	const media = window.matchMedia("(prefers-color-scheme: dark)");
	const applyTheme = () => {
		const shouldUseDark =
			root.dataset.theme === "dark" || (root.dataset.theme === "system" && media.matches);

		root.classList.toggle("dark", shouldUseDark);
		root.classList.toggle("light", !shouldUseDark);
	};

	root.dataset.theme = "system";
	try {
		const theme = window.localStorage.getItem("theme");
		if (theme === "light" || theme === "dark") root.dataset.theme = theme;
		const accent = window.localStorage.getItem("accent");
		if (${JSON.stringify(tintedAccents)}.includes(accent)) root.dataset.accent = accent;
		else window.localStorage.removeItem("accent");
	} catch {}
	applyTheme();
	media.addEventListener("change", applyTheme);
})();
`;

export const metadata: Metadata = {
	metadataBase: new URL("https://chibu.dev"),
	title: {
		default: "Chibuike Maduabuchi - Product Engineer",
		template: "%s - Chibuike Maduabuchi",
	},
	description: homepageDescription,
	icons: {
		icon: [{ url: "/profile.png", type: "image/png", sizes: "180x180" }],
	},
	openGraph: {
		title: "Chibuike Maduabuchi - Product Engineer",
		description: homepageDescription,
		url: "/",
		siteName: "Chibuike Maduabuchi",
		images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Chibuike Maduabuchi" }],
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "Chibuike Maduabuchi - Product Engineer",
		description: homepageDescription,
		images: ["/og-image.png"],
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			className={`${sans.variable} antialiased`}
			data-scroll-behavior="smooth"
			suppressHydrationWarning
		>
			<head>
				<script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
				<script src="/webmcp.js" defer />
				<noscript>
					<style>
						{`[data-case-reveal], .home-page [data-enter] {
							opacity: 1 !important;
							transform: none !important;
							filter: none !important;
							animation: none !important;
						}
						[data-js-only] { display: none !important; }`}
					</style>
				</noscript>
			</head>
			<body>
				{children}
				<div
					aria-hidden="true"
					className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-30 select-none"
				>
					<div className="bottom-blur-layer bottom-blur-layer-1" />
					<div className="bottom-blur-layer bottom-blur-layer-2" />
					<div className="bottom-blur-layer bottom-blur-layer-3" />
					<div className="bottom-blur-layer bottom-blur-layer-4" />
					<div className="bottom-blur-layer bottom-blur-layer-5" />
					<div className="bottom-blur-layer bottom-blur-layer-6" />
					<div className="bottom-blur-fade" />
				</div>
				<Analytics />
				<SpeedInsights />
			</body>
		</html>
	);
}
