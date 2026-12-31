import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { Footer } from "@/components/layouts/footer";
import { Experience } from "@/components/layouts/experience";
import { Hero } from "@/components/layouts/hero";
import { Navbar } from "@/components/layouts/navbar";
import { Projects } from "@/components/layouts/projects";
import { homepageDescription } from "@/lib/metadata";

export const metadata: Metadata = {
	title: "Chibuike Maduabuchi - Product Engineer",
	alternates: { canonical: "/", types: { "text/markdown": "/index.md" } },
	description: homepageDescription,
};

async function getCurrentYear() {
	"use cache";
	cacheLife("days");
	return new Date().getFullYear();
}

export default async function Home() {
	const currentYear = await getCurrentYear();
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "Person",
		name: "Chibuike Maduabuchi",
		url: "https://chibu.dev",
		image: "https://chibu.dev/profile.png",
		jobTitle: "Product Engineer",
		knowsAbout: [
			"Design engineering",
			"Product design",
			"Interface design",
			"Engineering",
			"Product engineering",
		],
		description: homepageDescription,
		email: "mailto:chibuikemaduabuchi2023@gmail.com",
		worksFor: {
			"@type": "Organization",
			name: "Roboto Studio",
			url: "https://robotostudio.com",
		},
		sameAs: ["https://github.com/Chibuike-web", "https://www.linkedin.com/in/chibuike-maduabuchi/"],
	};

	return (
		<main className="page-shell home-page">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
			/>
			<Navbar />
			<Hero />
			<Experience />
			<Projects />
			<Footer year={currentYear} />
		</main>
	);
}
