import { motion } from "motion/react";

const GROW = { type: "spring", stiffness: 120, damping: 15 } as const;

/** One mint leaf, stem end at 0,0, pointing right. */
const LEAF = "M0 0C8-20 26-30 44-28l3-5 5 6 8-4 3 8 9-1-1 9 8 4-6 6C62 12 24 18 0 0Z";

/** A leaf pair: where it leaves the stem, its size and its tilt. */
const PAIRS = [
	{ y: 196, size: 1, tilt: 8 },
	{ y: 148, size: 0.9, tilt: -6 },
	{ y: 98, size: 0.72, tilt: -20 },
];
const STEM = [0.42, 0.72, 1];

/** The project as a mint plant: every sponsor tier grows it one leaf pair. `stage` is 0 to 3. */
export function SponsorPlant({ stage }: { stage: number }) {
	return (
		<svg viewBox="0 0 260 330" className="h-full w-full" aria-hidden="true">
			<ellipse cx="130" cy="312" rx="88" ry="9" fill="#0c0c0e" />
			<motion.path
				d="M130 236C126 196 136 172 131 140S128 92 130 66"
				fill="none"
				stroke="#3f8a63"
				strokeWidth="6"
				strokeLinecap="round"
				initial={false}
				animate={{ pathLength: stage === 0 ? 0.12 : STEM[stage - 1] }}
				transition={GROW}
			/>
			{PAIRS.map(({ y, size, tilt }, i) =>
				[1, -1].map((side) => (
					<g key={`${y}${side}`} transform={`translate(130 ${y}) scale(${side * size} ${size})`}>
						<motion.g
							initial={false}
							animate={{ scale: stage > i ? 1 : 0, rotate: stage > i ? tilt : 40 }}
							transition={{ ...GROW, delay: stage > i ? 0.08 + (side === 1 ? 0 : 0.07) : 0 }}
							style={{ originX: 0, originY: 1, transformBox: "fill-box" }}
						>
							<path d={LEAF} fill={side === 1 ? "#56b07e" : "#469a6c"} />
							<path
								d="M3-1C24-8 42-13 66-14M22-7l8-10M36-11l9-10M30-9l9 8M45-12l10 7"
								fill="none"
								stroke="#2c6e4c"
								strokeWidth="2"
								strokeLinecap="round"
							/>
						</motion.g>
					</g>
				)),
			)}
			{/* Crown leaves, once fully grown */}
			<motion.g
				initial={false}
				animate={{ scale: stage > 2 ? 1 : 0 }}
				transition={{ ...GROW, delay: stage > 2 ? 0.2 : 0 }}
				style={{ originX: 0.5, originY: 1, transformBox: "fill-box" }}
			>
				<path d="M130 70c-20-10-24-30-14-48 14 10 20 28 14 48Z" fill="#6cc592" />
				<path d="M130 70c20-10 24-30 14-48-14 10-20 28-14 48Z" fill="#56b07e" />
			</motion.g>
			{/* Pot */}
			<path d="M78 246h104l-11 56a10 10 0 0 1-10 8H99a10 10 0 0 1-10-8Z" fill="#ffb21a" />
			<path d="M143 246h39l-11 56a10 10 0 0 1-10 8h-26Z" fill="#e39a0c" />
			<rect x="70" y="230" width="120" height="22" rx="8" fill="#ffc247" />
			<circle cx="130" cy="281" r="13" fill="#121212" />
			<circle cx="130" cy="281" r="7" fill="#ffb21a" />
		</svg>
	);
}
