import { AnimatePresence, animate, motion, useAnimationFrame } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { EASE_OUT } from "../lib/motion";
import { usePlay, useStill } from "../lib/play";
import { Pointer } from "./art/Scene";
import { Media, Slider } from "./ProductUI";

const TAKES = [
	{
		label: "Smooth cursor",
		body: "Shaky movement is evened out after you record, and each click gets a highlight.",
		src: "/images/CursorLoop.mp4",
		poster: "/images/CursorLoop-poster.jpg",
		alt: "A smoothed cursor gliding across a browser window",
	},
	{
		label: "Cursor sway",
		body: "A light sway as the pointer travels, so it moves like a hand is behind it.",
		src: "/images/CursorSwayDemo.mp4",
		poster: "/images/CursorSwayDemo-poster.jpg",
		alt: "A cursor with a light sway moving over a terminal window",
	},
];

/** The three clicks of the example take, on a 640 × 380 board. */
const STOPS = [
	[84, 292],
	[318, 96],
	[552, 262],
] as const;
const STEPS = 72;

/** The hand's route between the clicks, with the wobble of a raw take scaled by `shake` (0 to 1). */
function route(shake: number) {
	return Array.from({ length: STEPS + 1 }, (_, i) => {
		const leg = Math.min(1, Math.floor((i / STEPS) * 2));
		const p = (i / STEPS) * 2 - leg;
		const [ax, ay] = STOPS[leg];
		const [bx, by] = STOPS[leg + 1];
		// No wobble on the clicks themselves: smoothing never moves where you clicked.
		const amount = Math.sin(Math.PI * p) * shake;
		const arc = Math.sin(Math.PI * p) * (leg === 0 ? -42 : -30);
		return [
			ax + (bx - ax) * p + (Math.sin(i * 2.3) * 13 + Math.sin(i * 5.1) * 9) * amount,
			ay + (by - ay) * p + arc + (Math.cos(i * 2.9) * 17 + Math.sin(i * 4.3) * 12) * amount,
		] as const;
	});
}
const toPath = (points: readonly (readonly [number, number])[]) =>
	`M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}`;
const RAW = toPath(route(1));

/** One pass takes 4 seconds: move, click, move, click, then a breath before it starts again. */
function progressAt(t: number) {
	const ease = (p: number) => p * p * (3 - 2 * p);
	if (t < 0.4) return 0;
	if (t < 1.6) return ease((t - 0.4) / 1.2) / 2;
	if (t < 2) return 0.5;
	if (t < 3.2) return 0.5 + ease((t - 2) / 1.2) / 2;
	return 1;
}

function SmoothingBoard() {
	const [ref, playing] = usePlay();
	const still = useStill();
	const [smoothing, setSmoothing] = useState(100);
	const touched = useRef(false);
	const introRef = useRef<ReturnType<typeof animate> | null>(null);
	const pointer = useRef<SVGGElement>(null);
	const rings = useRef<(SVGCircleElement | null)[]>([]);
	const clock = useRef(0);
	const points = useMemo(() => route(1 - smoothing / 100), [smoothing]);

	// First time on screen: start from the raw take and let the slider clean it up.
	useEffect(() => {
		if (!playing || touched.current) return;
		touched.current = true;
		const controls = animate(0, 100, {
			duration: 2.2,
			delay: 1,
			ease: "easeInOut",
			onPlay: () => setSmoothing(0),
			onUpdate: (v) => setSmoothing(Math.round(v)),
		});
		introRef.current = controls;
	}, [playing]);

	useAnimationFrame((_, delta) => {
		if (!playing) return;
		clock.current = (clock.current + Math.min(delta, 50) / 1000) % 4;
		const t = clock.current;
		const at = progressAt(t) * STEPS;
		const i = Math.min(STEPS - 1, Math.floor(at));
		const [ax, ay] = points[i];
		const [bx, by] = points[i + 1];
		const f = at - i;
		pointer.current?.setAttribute(
			"transform",
			`translate(${ax + (bx - ax) * f} ${ay + (by - ay) * f})`,
		);
		for (const [n, start] of [0.05, 1.65, 3.25].entries()) {
			const age = (t - start) / 0.6;
			const ring = rings.current[n];
			ring?.setAttribute("r", String(age > 0 && age < 1 ? 12 + age * 24 : 12));
			ring?.setAttribute("opacity", String(age > 0 && age < 1 ? 1 - age : 0));
		}
	});

	return (
		<div ref={ref} className="flex h-full flex-col">
			<svg
				viewBox="0 0 640 380"
				role="img"
				aria-label="A shaky pointer path and the smooth path ScreenMint makes from it"
				className="w-full flex-1"
			>
				<path
					d="M0 95H640M0 190H640M0 285H640M160 0V380M320 0V380M480 0V380"
					stroke="#fff"
					strokeOpacity=".05"
				/>
				<path
					d={RAW}
					fill="none"
					stroke="#fff"
					strokeOpacity=".26"
					strokeWidth="2"
					strokeDasharray="1 6"
					strokeLinecap="round"
				/>
				<path
					d={toPath(points)}
					fill="none"
					stroke="#ffb21a"
					strokeWidth="3.5"
					strokeLinejoin="round"
					strokeLinecap="round"
				/>
				{STOPS.map(([x, y], i) => (
					<g key={x}>
						<circle cx={x} cy={y} r="7" fill="#18181a" stroke="#fff" strokeWidth="2.5" />
						<circle
							ref={(el) => {
								rings.current[i] = el;
							}}
							cx={x}
							cy={y}
							r="12"
							fill="none"
							stroke="#fff"
							strokeWidth="2.5"
							opacity="0"
						/>
					</g>
				))}
				<g ref={pointer} transform={`translate(${STOPS[2][0]} ${STOPS[2][1]})`}>
					<svg width="36" height="36" viewBox="0 0 24 24" overflow="visible">
						<Pointer className="" />
					</svg>
				</g>
			</svg>
			<div className="px-6 pb-6 md:px-8 md:pb-8">
				<Slider
					label="Cursor smoothing"
					value={smoothing}
					display={smoothing === 0 ? "Off" : `${smoothing}%`}
					onChange={(v) => {
						introRef.current?.stop();
						touched.current = true;
						setSmoothing(v);
					}}
				/>
				<p className="mt-4 text-[15px] leading-relaxed text-white/65">
					{still ? "Move" : "Drag"} the slider. The dotted line is the raw take, the solid one is
					what you export.
				</p>
			</div>
		</div>
	);
}

/** The cursor feature: the smoothing control working on a drawn take, beside two real exports. */
export function CursorStudio() {
	const [active, setActive] = useState(0);
	const take = TAKES[active];

	return (
		<div className="grid gap-3 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]">
			<div className="panel overflow-hidden">
				<SmoothingBoard />
			</div>

			<div className="panel flex flex-col overflow-hidden">
				<AnimatePresence mode="wait" initial={false}>
					<motion.div
						key={take.src}
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={{ duration: 0.2, ease: EASE_OUT }}
						className="m-2 overflow-hidden rounded-[14px]"
					>
						<Media src={take.src} poster={take.poster} alt={take.alt} />
					</motion.div>
				</AnimatePresence>
				<div
					className="flex flex-1 flex-col justify-end gap-1 p-2 pt-0"
					role="group"
					aria-label="Cursor examples"
				>
					{TAKES.map((t, i) => (
						<button
							key={t.label}
							type="button"
							aria-pressed={i === active}
							onClick={() => setActive(i)}
							className="group relative rounded-[14px] px-4 py-3.5 text-left md:px-5"
						>
							{i === active ? (
								<motion.span
									layoutId="cursor-take"
									transition={{ type: "spring", stiffness: 320, damping: 32 }}
									className="absolute inset-0 rounded-[14px] bg-white/[0.07]"
								/>
							) : null}
							<span className="relative flex items-center gap-2.5 text-[16px] font-semibold text-white">
								<span
									className={`h-1.5 w-1.5 rounded-full transition-colors ${i === active ? "bg-reel" : "bg-white/25 group-hover:bg-white/50"}`}
								/>
								{t.label}
							</span>
							<span className="relative mt-1 block pl-4 text-[15px] leading-relaxed text-white/65">
								{t.body}
							</span>
						</button>
					))}
				</div>
			</div>
		</div>
	);
}
