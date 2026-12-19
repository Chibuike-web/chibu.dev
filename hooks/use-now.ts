"use client";

import { useEffect, useState } from "react";

const minuteMs = 60_000;

export function useNow() {
	const [minute, setMinute] = useState(() => Math.floor(Date.now() / minuteMs));

	useEffect(() => {
		let timer: number;

		function sync() {
			window.clearTimeout(timer);
			if (document.hidden) return;

			const now = Date.now();
			setMinute(Math.floor(now / minuteMs));
			timer = window.setTimeout(sync, minuteMs - (now % minuteMs));
		}

		sync();
		document.addEventListener("visibilitychange", sync);
		return () => {
			window.clearTimeout(timer);
			document.removeEventListener("visibilitychange", sync);
		};
	}, []);

	return new Date(minute * minuteMs);
}
