import { RotateCcw, ZoomIn } from "lucide-react";
import {
	type MotionValue,
	motion,
	useAnimationFrame,
	useMotionValue,
	useMotionValueEvent,
	useTransform,
} from "motion/react";
import { type MouseEvent, useState } from "react";
import { useGlide, usePlay, useStill } from "../lib/play";
import { Pointer, Scene } from "./art/Scene";

/** The zoom levels the app offers (ZOOM_DEPTH_SCALES in the editor). */
const DEPTHS = [1.25, 1.5, 1.8, 2.2, 3.5, 5];
const LENGTH = 9;
const HOLD = 2.2;
const TRAVEL = 1.1;
const MAX_BLOCKS = 4;

/** A zoom on the timeline: from `start`, held for HOLD seconds, centred on a point of the canvas. */
type Zoom = { id: number; start: number; x: number; y: number; depth: number };

const DEMO: Zoom[] = [
	{ id: 1, start: 1.5, x: 0.853, y: 0.143, depth: 2.2 },
	{ id: 2, start: 5.2, x: 0.77, y: 0.74, depth: 1.8 },
];

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));
const zoomAt = (zooms: Zoom[], t: number) =>
	zooms.find((z) => t >= z.start && t < z.start + HOLD) ?? null;

/** Where the pointer is at time t: resting on the last click, then travelling to the next one. */
function pointerAt(zooms: Zoom[], t: number) {
	const next = zooms.find((z) => z.start > t);
	const last = [...zooms].reverse().find((z) => z.start <= t) ?? zooms[zooms.length - 1];
	if (!last) return { x: 0.5, y: 0.5 };
	if (!next) return last;
	const p = clamp(1 - (next.start - t) / TRAVEL, 0, 1);
	const eased = p * p * (3 - 2 * p);
	return {
		x: last.x + (next.x - last.x) * eased,
		y: last.y + (next.y - last.y) * eased - Math.sin(Math.PI * eased) * 0.05,
	};
}

function Ripple({ time, zoom }: { time: MotionValue<number>; zoom: Zoom }) {
	const age = useTransform(time, (t) => clamp((t - zoom.start) / 0.55, 0, 1));
	const scale = useTransform(age, [0, 1], [0.3, 1.7]);
	const opacity = useTransform(age, [0, 0.01, 1], [0, 0.9, 0]);
	return (
		<motion.span
			className="absolute -ml-5 -mt-5 h-10 w-10 rounded-full border-[3px] border-reel"
			style={{ left: `${zoom.x * 100}%`, top: `${zoom.y * 100}%`, scale, opacity }}
		/>
	);
}

/**
 * Auto zoom, playable. The camera, the pointer and the timeline are all read from one list of zooms
 * and one clock, so a click on the picture simply adds a zoom and everything else follows.
 */
export function ZoomStudio() {
	const [ref, playing] = usePlay();
	const still = useStill();
	const time = useMotionValue(0);
	const [zooms, setZooms] = useState(DEMO);
	const [selected, setSelected] = useState(1);
	const [current, setCurrent] = useState<Zoom | null>(null);
	const [hovering, setHovering] = useState(false);

	useAnimationFrame((_, delta) => {
		// While the visitor aims, the clock waits, unless their click is still playing out.
		if (!playing || (hovering && !zoomAt(zooms, time.get()))) return;
		time.set((time.get() + Math.min(delta, 50) / 1000) % LENGTH);
	});
	useMotionValueEvent(time, "change", (t) => {
		const zoom = zoomAt(zooms, t);
		if (zoom !== current) setCurrent(zoom);
	});

	const scale = useMotionValue(1);
	const panX = useMotionValue(0);
	const panY = useMotionValue(0);
	const depth = current?.depth ?? 1;
	// Keep the clicked point central without showing past the canvas edge.
	const pan = (at: number) => clamp(0.5 - at * depth, 1 - depth, 0) * 100;
	useGlide(scale, depth);
	useGlide(panX, current ? pan(current.x) : 0);
	useGlide(panY, current ? pan(current.y) : 0);
	const x = useTransform(panX, (v) => `${v}%`);
	const y = useTransform(panY, (v) => `${v}%`);

	const left = useTransform(time, (t) => `${pointerAt(zooms, t).x * 100}%`);
	const top = useTransform(time, (t) => `${pointerAt(zooms, t).y * 100}%`);
	const press = useTransform(time, (t) =>
		zooms.some((z) => t >= z.start - 0.06 && t < z.start + 0.14) ? 0.82 : 1,
	);
	const playhead = useTransform(time, (t) => `${(t / LENGTH) * 100}%`);

	const show = (zoom: Zoom, list: Zoom[]) => {
		setZooms(list);
		setSelected(zoom.id);
		setCurrent(zoom);
		time.set(zoom.start);
	};

	const addZoom = (event: MouseEvent<HTMLButtonElement>) => {
		const box = event.currentTarget.getBoundingClientRect();
		// A keyboard press has no pointer position, so it zooms on the middle.
		const fx = event.detail === 0 ? 0.5 : (event.clientX - box.left) / box.width;
		const fy = event.detail === 0 ? 0.5 : (event.clientY - box.top) / box.height;
		const start = clamp(time.get(), 0, LENGTH - HOLD);
		const zoom: Zoom = {
			id: Math.max(0, ...zooms.map((z) => z.id)) + 1,
			start,
			// Undo the camera, so a click while zoomed in lands on what was under the pointer.
			x: clamp((fx - panX.get() / 100) / scale.get(), 0, 1),
			y: clamp((fy - panY.get() / 100) / scale.get(), 0, 1),
			depth: zooms.find((z) => z.id === selected)?.depth ?? 1.8,
		};
		const free = zooms.filter((z) => Math.abs(z.start - start) >= HOLD);
		const kept = free.slice(Math.max(0, free.length - (MAX_BLOCKS - 1)));
		show(
			zoom,
			[...kept, zoom].sort((a, b) => a.start - b.start),
		);
	};

	const setDepth = (value: number) => {
		const target = zooms.find((z) => z.id === selected) ?? zooms[0];
		const zoom = { ...target, depth: value };
		show(
			zoom,
			zooms.map((z) => (z.id === zoom.id ? zoom : z)),
		);
	};

	const reset = () => {
		setZooms(DEMO);
		setSelected(1);
		setCurrent(null);
		time.set(0);
	};

	const selectedDepth = zooms.find((z) => z.id === selected)?.depth;

	return (
		<div
			ref={ref}
			className="window grid overflow-hidden rounded-[18px] lg:grid-cols-[minmax(0,1fr)_272px]"
		>
			<button
				type="button"
				onClick={addZoom}
				onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
				onPointerLeave={() => setHovering(false)}
				aria-label="Example recording. Click anywhere on it to add a zoom there."
				className="relative m-2.5 aspect-[16/10] overflow-hidden rounded-[12px] bg-ink !outline-offset-[-3px] sm:cursor-crosshair"
			>
				<motion.span
					style={{ x, y, scale, transformOrigin: "0 0" }}
					className="absolute inset-0 block"
				>
					<img
						src="/images/wallpapers/green-blue-waves.webp"
						alt=""
						loading="lazy"
						decoding="async"
						className="absolute inset-0 h-full w-full object-cover"
					/>
					<span className="absolute inset-[9%] block overflow-hidden rounded-[1.4%/2.2%] shadow-[0_24px_48px_-12px_rgba(0,0,0,0.6)]">
						<Scene className="block h-full w-full" />
					</span>
					{zooms.map((z) => (
						<Ripple key={z.id} time={time} zoom={z} />
					))}
					<motion.span
						style={{ left, top, scale: press, opacity: hovering ? 0 : 1 }}
						className="absolute origin-top-left transition-opacity duration-200"
					>
						<Pointer className="h-5 w-5 md:h-7 md:w-7" />
					</motion.span>
				</motion.span>
			</button>

			<div className="order-3 flex flex-col gap-5 border-t border-white/[0.07] p-5 lg:order-none lg:border-l lg:border-t-0 lg:py-6">
				<div>
					<p id="zoom-level" className="text-[14px] font-semibold text-white">
						Zoom level
					</p>
					<div
						role="group"
						aria-labelledby="zoom-level"
						className="mt-3 grid grid-cols-6 gap-1.5 lg:grid-cols-3 lg:gap-2"
					>
						{DEPTHS.map((d) => (
							<button
								key={d}
								type="button"
								aria-pressed={d === selectedDepth}
								onClick={() => setDepth(d)}
								className={`h-11 rounded-[10px] text-[13px] font-semibold tabular-nums transition-[background-color,color,transform] duration-200 active:scale-95 lg:text-[14px] ${
									d === selectedDepth
										? "bg-reel text-ink"
										: "bg-white/[0.06] text-white/70 hover:bg-white/[0.11] hover:text-white"
								}`}
							>
								{d}×
							</button>
						))}
					</div>
				</div>
				<p className="text-[15px] leading-relaxed text-white/65">
					Click anywhere in the picture. The camera moves there and the zoom lands on the timeline,
					ready to adjust.
				</p>
				<button
					type="button"
					onClick={reset}
					className="btn-secondary h-11 px-4 text-[14px] lg:mt-auto"
				>
					<RotateCcw className="h-4 w-4" />
					Reset the example
				</button>
			</div>

			<div className="border-white/[0.07] px-5 pb-5 pt-1 lg:col-span-2 lg:border-t lg:pt-3">
				<div
					aria-hidden="true"
					className="flex justify-between text-[11.5px] tabular-nums text-white/65"
				>
					{Array.from({ length: LENGTH / 3 + 1 }, (_, i) => (
						<span key={i}>0:0{i * 3}</span>
					))}
				</div>
				<div
					role="group"
					aria-label="Zooms on the timeline"
					className="relative mt-2 h-11 rounded-[10px] bg-white/[0.04]"
				>
					{zooms.map((z) => (
						<motion.button
							key={z.id}
							type="button"
							initial={z.id > DEMO.length && !still ? { scale: 0.6, opacity: 0 } : false}
							animate={{ scale: 1, opacity: 1 }}
							transition={{ type: "spring", stiffness: 420, damping: 24 }}
							onClick={() => show(z, zooms)}
							aria-pressed={z.id === selected}
							aria-label={`${z.depth}× zoom at ${z.start.toFixed(1)} seconds`}
							style={{
								left: `${(z.start / LENGTH) * 100}%`,
								width: `${(HOLD / LENGTH) * 100}%`,
							}}
							className={`absolute inset-y-0 flex items-center justify-center gap-1.5 rounded-[10px] text-[13px] font-semibold tabular-nums transition-colors duration-200 ${
								z.id === selected
									? "bg-[#4a3a17] text-reel shadow-[inset_0_0_0_1px_rgba(255,178,26,0.6)]"
									: "bg-[#2c2c30] text-white/75 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)] hover:text-white"
							}`}
						>
							<ZoomIn className="hidden h-3.5 w-3.5 sm:block" />
							{z.depth}×
						</motion.button>
					))}
					<motion.span
						aria-hidden="true"
						style={{ left: playhead }}
						className="pointer-events-none absolute -bottom-1 -top-2 w-px bg-white"
					>
						<span className="absolute -left-[4px] -top-1 h-2 w-[9px] rounded-[2px] bg-white" />
					</motion.span>
				</div>
			</div>
		</div>
	);
}
