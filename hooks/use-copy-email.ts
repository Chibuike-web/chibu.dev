"use client";

import { useRef, useState } from "react";

export function useCopyEmail() {
	const [copied, setCopied] = useState(false);
	const timerId = useRef<ReturnType<typeof setTimeout>>(undefined);

	const copyEmail = async () => {
		try {
			await navigator.clipboard.writeText("chibuikemaduabuchi2023@gmail.com");
			clearTimeout(timerId.current);
			setCopied(true);
			timerId.current = setTimeout(() => setCopied(false), 2000);
		} catch {
			setCopied(false);
		}
	};

	return { copied, copyEmail };
}
