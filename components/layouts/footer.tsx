"use client";

import { useCopyEmail } from "@/hooks/use-copy-email";
import { clsx } from "cn/lite";
import { Check, CopyIcon } from "lucide-react";
import { ThemeSwitcher } from "../theme-switcher";

export function Footer({ year }: { year: number }) {
	const { copyEmail, copied } = useCopyEmail();
	const iconClass =
		"absolute top-1/2 left-full ml-1 size-3.5 -translate-y-1/2 transition-[opacity,filter,scale,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

	return (
		<div
			data-enter="8"
			className="mount-footer mt-16 flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between font-medium tight"
		>
			<p className="w-full md:max-w-[12.5rem]">Built by Chibuike ©{year}</p>
			<button
				data-js-only
				type="button"
				className="group relative flex max-w-full cursor-pointer items-center break-all rounded border border-transparent text-left text-pretty sm:break-normal"
				onClick={copyEmail}
			>
				chibuikemaduabuchi2023@gmail.com
				<span className="sr-only">, copy email address</span>
				<span aria-hidden="true" className="relative">
					<CopyIcon
						className={clsx(
							iconClass,
							copied
								? "scale-[0.25] opacity-0 blur-[0.25rem]"
								: "scale-100 opacity-100 blur-none md:-translate-x-1 md:opacity-0 md:blur-[0.125rem] md:group-hover:translate-x-0 md:group-hover:opacity-100 md:group-hover:blur-none",
						)}
					/>
					<Check
						className={clsx(
							iconClass,
							copied ? "scale-100 opacity-100 blur-none" : "scale-[0.25] opacity-0 blur-[0.25rem]",
						)}
					/>
				</span>
			</button>
			<output className="sr-only">{copied ? "Email copied to clipboard" : ""}</output>
			<noscript>
				<span className="select-all break-all">chibuikemaduabuchi2023@gmail.com</span>
			</noscript>
			<ThemeSwitcher />
		</div>
	);
}
