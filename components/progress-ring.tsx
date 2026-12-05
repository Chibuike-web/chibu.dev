"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

export default function ProgressRing() {
	const reducedMotion = useReducedMotion();
	const { scrollYProgress } = useScroll();
	const smoothed = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
	const progress = reducedMotion ? scrollYProgress : smoothed;

	return (
		<svg
			width={16}
			height={16}
			viewBox="0 0 16 16"
			className="shrink-0 -rotate-90"
			aria-hidden="true"
		>
			<circle
				cx={8}
				cy={8}
				r={7}
				fill="none"
				stroke="currentColor"
				strokeWidth={2}
				className="opacity-20"
			/>
			<motion.circle
				cx={8}
				cy={8}
				r={7}
				fill="none"
				stroke="currentColor"
				strokeWidth={2}
				strokeLinecap="round"
				style={{ pathLength: progress }}
			/>
		</svg>
	);
}
