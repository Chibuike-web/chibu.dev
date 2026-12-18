"use client";

import { useRef, useState } from "react";
import { playSound } from "@/lib/sound";

export function useCopyEmail() {
	const [copied, setCopied] = useState(false);
	const timerId = useRef<ReturnType<typeof setTimeout>>(undefined);

	const copyEmail = async () => {
		try {
			await navigator.clipboard.writeText("chibuikemaduabuchi2023@gmail.com");
		} catch {
			setCopied(false);
			return;
		}

		clearTimeout(timerId.current);
		setCopied(true);
		timerId.current = setTimeout(() => setCopied(false), 2000);
		playSound("success");
	};

	return { copied, copyEmail };
}
