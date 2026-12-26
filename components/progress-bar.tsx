"use client";

import { clsx } from "cn/lite";
import { ChevronsUpDown } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import ProgressRing from "@/components/progress-ring";

function subscribe() {
	return () => {};
}

function getSavedExpanded() {
	return document.cookie.split("; ").includes("isExpandedValue=true");
}

function getServerSavedExpanded(): boolean | null {
	return null;
}

export function ProgressBar({ items }: { items: { id: string; label: string }[] }) {
	const savedExpanded = useSyncExternalStore<boolean | null>(
		subscribe,
		getSavedExpanded,
		getServerSavedExpanded,
	);
	const [toggledExpanded, setToggledExpanded] = useState<boolean | null>(null);
	const isExpanded = toggledExpanded ?? savedExpanded;
	const [activeSection, setActiveSection] = useState(items[0].id);
	const toggleRef = useRef<HTMLButtonElement>(null);
	const activeIndex = items.findIndex((a) => a.id === activeSection);

	useEffect(() => {
		const updateActiveSection = () => {
			const isAtPageEnd =
				window.scrollY > 0 &&
				window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
			const reachedSection = items.findLast((item) => {
				const section = document.getElementById(item.id);
				return section && section.getBoundingClientRect().top <= window.innerHeight * 0.2;
			});
			const currentSection = isAtPageEnd ? items[items.length - 1] : (reachedSection ?? items[0]);
			setActiveSection(currentSection.id);
		};
		updateActiveSection();
		window.addEventListener("scroll", updateActiveSection, { passive: true });
		window.addEventListener("resize", updateActiveSection);
		return () => {
			window.removeEventListener("scroll", updateActiveSection);
			window.removeEventListener("resize", updateActiveSection);
		};
	}, [items]);

	useEffect(() => {
		if (!isExpanded) return;
		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") {
				setToggledExpanded(false);
				document.cookie = "isExpandedValue=false; path=/; max-age=31536000; samesite=lax";
				toggleRef.current?.focus();
			}
		};
		document.addEventListener("keydown", handleKeyDown);
		return () => document.removeEventListener("keydown", handleKeyDown);
	}, [isExpanded]);

	if (isExpanded === null) return null;

	return (
		<nav
			data-js-only
			aria-label="Case study sections"
			className="progress-mount fixed bottom-4 left-1/2 z-[100] w-[calc(100%_-_2rem)] max-w-85 -translate-x-1/2 overflow-hidden rounded-3xl bg-background text-foreground shadow-[0_8px_24px_var(--panel-shadow)] ring-1 ring-border has-[>button:focus-visible]:outline has-[>button:focus-visible]:outline-(--focus) has-[>button:focus-visible]:ring-4 has-[>button:focus-visible]:ring-(--focus-ring)"
		>
			<button
				className="sticky top-0 z-10 flex w-full cursor-pointer items-center justify-between gap-3 border border-transparent h-10 bg-background px-5 text-left focus-visible:outline-none! focus-visible:shadow-none!"
				aria-expanded={isExpanded}
				ref={toggleRef}
				onClick={() => {
					setToggledExpanded(!isExpanded);
					document.cookie = `isExpandedValue=${!isExpanded}; path=/; max-age=31536000; samesite=lax`;
				}}
			>
				<span className="flex min-w-0 items-center gap-2.5">
					<ProgressRing />
					<span className="sr-only">Sections, current: </span>
					<span className="truncate">{items.find((item) => item.id === activeSection)?.label}</span>
				</span>
				<ChevronsUpDown className="size-4 shrink-0" />
			</button>
			<div
				inert={!isExpanded}
				className={clsx(
					"grid transition-[grid-template-rows,opacity,filter] duration-150 ease-linear motion-reduce:transition-none",
					isExpanded
						? "grid-rows-[1fr] opacity-100 blur-0"
						: "grid-rows-[0fr] opacity-0 blur-[0.25rem]",
				)}
			>
				<div className="min-h-0 overflow-hidden">
					<ul className="relative isolate mt-1 flex max-h-[60vh] flex-col gap-0.5 overflow-y-auto px-2 pb-2">
						{items.map((item) => {
							const isActive = item.id === activeSection;
							return (
								<li
									key={item.id}
									className={clsx(
										"w-full rounded-full text-sm",
										!isActive && "hover:bg-surface-muted",
									)}
								>
									<button
										aria-current={isActive ? "location" : undefined}
										className="flex h-9 w-full cursor-pointer items-center rounded-full border border-transparent px-3 text-left"
										onClick={() => {
											const section = document.getElementById(item.id);
											section?.scrollIntoView();
											section?.focus({ preventScroll: true });
											if (window.innerWidth < 768) setToggledExpanded(false);
										}}
									>
										{item.label}
									</button>
								</li>
							);
						})}
						<li
							aria-hidden="true"
							className="absolute inset-x-2 top-0 -z-10 h-9 rounded-full bg-surface-hover transition-transform duration-150 ease-out"
							style={{ transform: `translateY(${activeIndex * 38}px)` }}
						/>
					</ul>
				</div>
			</div>
		</nav>
	);
}
