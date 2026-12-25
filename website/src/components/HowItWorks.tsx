import { Check, FileVideo, MessageSquare, MousePointer2, ZoomIn } from "lucide-react";
import {
	AnimatePresence,
	motion,
	type Transition,
	useMotionValueEvent,
	useScroll,
	useSpring,
} from "motion/react";
import { type ReactNode, useRef, useState } from "react";
import { usePlay } from "../lib/play";
import { Scene } from "./art/Scene";
import { SectionTitle } from "./Chapters";
import { RecordingBar } from "./ProductUI";

/** One shared cycle for the three step figures, so the loops stay in step with each other. */
const CYCLE = 6;
const INK = "#121212";
const MUTED = "rgba(255,255,255,0.5)";

/** A keyframe track over the shared cycle; `times` are fractions of it. */
function loop(
	playing: boolean,
	times: number[],
	ease: Transition["ease"] = "easeInOut",
): Transition {
	return playing ? { duration: CYCLE, times, ease, repeat: Infinity } : { duration: 0 };
}

/** The recording bar: a cursor glides to Record, clicks, and the take starts. */
function RecordSketch() {
	const [ref, playing] = usePlay();
	return (
		<div ref={ref} className="relative">
			{/* The "recording" pill that appears once Record is pressed */}
			<div className="absolute inset-x-0 -top-12 flex justify-center">
				<motion.span
					initial={false}
					animate={
						playing ? { opacity: [0, 0, 1, 1, 0, 0], y: [6, 6, 0, 0, 0, 6] } : { opacity: 0 }
					}
					transition={loop(playing, [0, 0.36, 0.42, 0.82, 0.88, 1])}
					className="flex items-center gap-1.5 rounded-full bg-[#2b2b30] px-3 py-1 text-[12px] font-semibold tracking-[0.02em] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_10px_24px_-10px_rgba(0,0,0,0.8)]"
				>
					<motion.span
						animate={playing ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
						transition={playing ? { duration: 1, repeat: Infinity } : { duration: 0 }}
						className="h-1.5 w-1.5 rounded-full bg-[#ff5a4e]"
					/>
					REC
				</motion.span>
			</div>

			<RecordingBar compact />

			{/* Pointer and click ripple, anchored on the Record button */}
			<div className="pointer-events-none absolute left-[54%] top-[44%]">
				<motion.span
					initial={false}
					animate={
						playing ? { opacity: [0, 0.7, 0, 0], scale: [0.3, 0.3, 1.8, 1.8] } : { opacity: 0 }
					}
					transition={loop(playing, [0, 0.34, 0.5, 1], "easeOut")}
					className="absolute -left-4 -top-4 h-8 w-8 rounded-full border-2 border-white/70"
				/>
				<motion.span
					initial={false}
					animate={
						playing
							? {
									opacity: [0, 1, 1, 1, 1, 0, 0],
									x: [64, 56, 0, 0, 0, 0, 64],
									y: [44, 40, 0, 0, 0, 0, 44],
									scale: [1, 1, 1, 0.8, 1, 1, 1],
								}
							: { opacity: 0 }
					}
					transition={loop(playing, [0, 0.08, 0.3, 0.34, 0.38, 0.86, 1])}
					className="absolute left-0 top-0 block"
				>
					<MousePointer2 className="h-5 w-5 fill-white text-ink drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]" />
				</motion.span>
			</div>
		</div>
	);
}

/**
 * A slice of the ScreenMint timeline. The playhead sweeps across on a loop, and the 2.0× zoom
 * block and the annotation light up exactly while the playhead is over them.
 */
function TimelineSketch() {
	const [ref, playing] = usePlay();
	// The playhead runs from 3% to 97% over the first 85% of the cycle. A block spanning a..b%
	// is under it from t = (a - 3) / 94 * 0.85 to t = (b - 3) / 94 * 0.85.
	const zoomOn = {
		backgroundColor: "rgba(255,178,26,0.2)",
		color: "#ffb21a",
		boxShadow: "inset 0 0 0 1px rgba(255,178,26,0.5)",
	};
	const zoomOff = {
		backgroundColor: "rgba(255,255,255,0.06)",
		color: "rgba(255,255,255,0.6)",
		boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.12)",
	};
	const frames = (on: Record<string, string>, off: Record<string, string>) =>
		Object.fromEntries(
			Object.keys(on).map((k) => [k, [off[k], off[k], on[k], on[k], off[k], off[k]]]),
		);

	return (
		<div
			ref={ref}
			role="img"
			aria-label="A timeline with a 2× zoom block and an annotation"
			className="w-full max-w-[340px]"
		>
			<div className="flex justify-between text-[11px] tabular-nums text-white/65">
				<span>0:00</span>
				<span>0:01</span>
				<span>0:02</span>
				<span>0:03</span>
			</div>
			<div className="relative mt-2 space-y-2">
				<div className="h-9 rounded-[8px] bg-white/[0.04]">
					<motion.div
						initial={false}
						animate={playing ? frames(zoomOn, zoomOff) : zoomOn}
						transition={loop(playing, [0, 0.13, 0.15, 0.54, 0.56, 1], "linear")}
						className="ml-[18%] flex h-full w-[46%] items-center justify-center gap-1.5 rounded-[8px] text-[12px] font-semibold"
					>
						<ZoomIn className="h-3.5 w-3.5" />
						2.0×
					</motion.div>
				</div>
				<div className="h-9 rounded-[8px] bg-white/[0.04]">
					<motion.div
						initial={false}
						animate={
							playing
								? frames(
										{ backgroundColor: "rgba(255,255,255,0.16)", color: "rgba(255,255,255,1)" },
										{ backgroundColor: "rgba(255,255,255,0.09)", color: "rgba(255,255,255,0.75)" },
									)
								: { backgroundColor: "rgba(255,255,255,0.09)", color: "rgba(255,255,255,0.75)" }
						}
						transition={loop(playing, [0, 0.32, 0.34, 0.7, 0.72, 1], "linear")}
						className="ml-[40%] flex h-full w-[42%] items-center justify-center gap-1.5 rounded-[8px] text-[12px] font-semibold shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)]"
					>
						<MessageSquare className="h-3.5 w-3.5" />
						Annotation
					</motion.div>
				</div>
				<motion.div
					initial={false}
					animate={
						playing
							? { left: ["3%", "97%", "97%", "3%", "3%"], opacity: [1, 1, 0, 0, 1] }
							: { left: "38%", opacity: 1 }
					}
					transition={loop(playing, [0, 0.85, 0.9, 0.95, 1], "linear")}
					className="absolute -top-2 bottom-0 w-px bg-white"
				>
					<span className="absolute -left-[4px] -top-1 h-2 w-[9px] rounded-[2px] bg-white" />
				</motion.div>
			</div>
		</div>
	);
}

/** The export controls: Good quality slides in, then Export video runs and saves. */
function ExportSketch() {
	const [ref, playing] = usePlay();
	const seg = "relative flex-1 py-1.5 text-center text-[12.5px] font-medium";
	const pick = [0, 0.08, 0.16, 0.92, 1];
	const overlay = "absolute inset-0 flex items-center justify-center gap-1.5";
	return (
		<div
			ref={ref}
			role="img"
			aria-label="Export settings with Good quality, MP4 selected and an Export video button"
			className="w-full max-w-[300px]"
		>
			<p className="text-[12px] font-medium text-white/65">Export quality</p>
			<div className="relative mt-2 flex rounded-[9px] bg-white/[0.05] p-1">
				<motion.span
					aria-hidden="true"
					initial={false}
					animate={{ x: playing ? ["0%", "0%", "100%", "100%", "0%"] : "100%" }}
					transition={loop(playing, pick)}
					className="absolute bottom-1 left-1 top-1 w-[calc((100%-8px)/3)] rounded-[7px] bg-white"
				/>
				<motion.span
					initial={false}
					animate={{ color: playing ? [INK, INK, MUTED, MUTED, INK] : MUTED }}
					transition={loop(playing, pick)}
					className={seg}
				>
					Medium
				</motion.span>
				<motion.span
					initial={false}
					animate={{ color: playing ? [MUTED, MUTED, INK, INK, MUTED] : INK }}
					transition={loop(playing, pick)}
					className={seg}
				>
					Good
				</motion.span>
				<span className={`${seg} text-white/65`}>Source</span>
			</div>
			<p className="mt-4 text-[12px] font-medium text-white/65">Format</p>
			<div className="mt-2 flex gap-2">
				<span className="flex flex-1 items-center justify-center gap-1.5 rounded-[9px] bg-white/[0.08] py-2 text-[13px] font-semibold text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)]">
					<Check className="h-3.5 w-3.5 text-white" />
					MP4
				</span>
				<span className="flex flex-1 items-center justify-center rounded-[9px] bg-white/[0.03] py-2 text-[13px] font-semibold text-white/65">
					GIF
				</span>
			</div>
			<motion.div
				initial={false}
				animate={{ scale: playing ? [1, 1, 0.96, 1, 1] : 1 }}
				transition={loop(playing, [0, 0.24, 0.27, 0.3, 1])}
				className="mt-4"
			>
				<span className="btn-primary relative h-10 w-full overflow-hidden text-[14px]">
					{/* Export progress fills the button, then it reports the save */}
					<motion.span
						aria-hidden="true"
						initial={false}
						animate={{ scaleX: playing ? [0, 0, 1, 1, 0, 0] : 0 }}
						transition={loop(playing, [0, 0.3, 0.72, 0.9, 0.93, 1])}
						className="absolute inset-0 origin-left bg-black/15"
					/>
					<motion.span
						initial={false}
						animate={{ opacity: playing ? [1, 1, 0, 0, 1, 1] : 1 }}
						transition={loop(playing, [0, 0.29, 0.31, 0.9, 0.93, 1])}
						className="relative"
					>
						Export video
					</motion.span>
					<motion.span
						initial={false}
						animate={{ opacity: playing ? [0, 0, 1, 1, 0, 0] : 0 }}
						transition={loop(playing, [0, 0.29, 0.31, 0.7, 0.73, 1])}
						className={overlay}
					>
						Exporting…
					</motion.span>
					<motion.span
						initial={false}
						animate={{ opacity: playing ? [0, 0, 1, 1, 0, 0] : 0 }}
						transition={loop(playing, [0, 0.7, 0.73, 0.9, 0.93, 1])}
						className={overlay}
					>
						<Check className="h-4 w-4" />
						Saved
					</motion.span>
				</span>
			</motion.div>
		</div>
	);
}

const STEPS: { title: string; body: string; figure: ReactNode }[] = [
	{
		title: "Record",
		body: "Pick a display or a window and press Record. Your mic and system audio come along where your OS allows.",
		figure: <RecordSketch />,
	},
	{
		title: "Polish",
		body: "Zooms and cursor smoothing are laid out for you. Move, trim or add anything on the timeline.",
		figure: <TimelineSketch />,
	},
	{
		title: "Export",
		body: "Save an MP4 or GIF to your computer. No account, no watermark, no upload.",
		figure: <ExportSketch />,
	},
];

/** Where the recording sits on the stage at each step: full desktop, editor preview, finished file. */
const TAKE = [
	{ x: "0%", y: "-4%", scale: 0.8 },
	{ x: "0%", y: "-15%", scale: 0.6 },
	{ x: "-23.5%", y: "-2%", scale: 0.46 },
];
const SETTLE = { type: "spring", stiffness: 170, damping: 26 } as const;

/** One recording carried through all three steps; only the tools around it change. */
function Stage({ step }: { step: number }) {
	return (
		<div className="relative aspect-[8/7] w-full overflow-hidden rounded-[24px] bg-ink-2 shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_40px_80px_-40px_rgba(0,0,0,0.9)]">
			<motion.img
				src="/images/wallpapers/black-liquid.webp"
				alt=""
				loading="lazy"
				decoding="async"
				initial={false}
				animate={{ opacity: step === 0 ? 1 : 0, scale: step === 0 ? 1 : 1.08 }}
				transition={{ duration: 0.6, ease: "easeOut" }}
				className="absolute inset-0 h-full w-full object-cover"
			/>

			<motion.div
				initial={false}
				animate={TAKE[step]}
				transition={SETTLE}
				className="absolute inset-x-0 top-1/2 -mt-[31.25%]"
			>
				<div className="relative overflow-hidden rounded-[18px] shadow-[0_30px_60px_-16px_rgba(0,0,0,0.7)]">
					<Scene className="block w-full" />
				</div>
				{/* The finished file's name, once it is saved */}
				<motion.div
					initial={false}
					animate={{ opacity: step === 2 ? 1 : 0, y: step === 2 ? 0 : -10 }}
					transition={{ ...SETTLE, delay: step === 2 ? 0.15 : 0 }}
					className="absolute inset-x-0 top-full mt-8 flex items-center justify-center gap-4 text-[30px] font-semibold text-white"
				>
					<FileVideo className="h-9 w-9 text-white/65" />
					pine-ridge.mp4
				</motion.div>
			</motion.div>

			<AnimatePresence initial={false}>
				<motion.div
					key={step}
					initial={{ opacity: 0, y: 36 }}
					animate={{ opacity: 1, y: 0, transition: { ...SETTLE, delay: 0.12 } }}
					exit={{ opacity: 0, y: 20, transition: { duration: 0.18 } }}
					className={
						step === 2
							? "absolute inset-y-0 right-[6%] flex w-[40%] items-center"
							: "absolute inset-x-0 bottom-[7%] flex justify-center"
					}
				>
					{step === 1 ? (
						<div className="w-[86%] rounded-[16px] bg-[#212124] p-5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] [&>div]:max-w-none">
							{STEPS[step].figure}
						</div>
					) : (
						STEPS[step].figure
					)}
				</motion.div>
			</AnimatePresence>
		</div>
	);
}

/**
 * How it works. On wide screens the steps scroll past one held stage and the recording moves from
 * step to step; below lg each step shows its own figure in the flow.
 */
export function HowItWorks() {
	const listRef = useRef<HTMLOListElement>(null);
	const [step, setStep] = useState(0);
	const { scrollYProgress } = useScroll({
		target: listRef,
		offset: ["start center", "end center"],
	});
	const rail = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });
	useMotionValueEvent(scrollYProgress, "change", (p) =>
		setStep(Math.min(STEPS.length - 1, Math.max(0, Math.floor(p * STEPS.length)))),
	);

	return (
		<section id="how-it-works" className="px-5 pt-28 md:px-8 md:pt-40">
			<div className="mx-auto max-w-[1120px]">
				<SectionTitle title="From take to finished video in three steps." />
				<div className="mt-12 grid gap-16 lg:mt-4 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
					<ol ref={listRef} className="relative space-y-3 lg:space-y-0">
						{/* The rail fills as the steps go by */}
						<span
							aria-hidden="true"
							className="absolute bottom-[31vh] left-[15px] top-[31vh] hidden w-px bg-white/[0.12] lg:block"
						>
							<motion.span
								style={{ scaleY: rail }}
								className="absolute inset-0 origin-top bg-white/70"
							/>
						</span>
						{STEPS.map((s, i) => (
							<li
								key={s.title}
								className="panel overflow-hidden lg:flex lg:h-[62vh] lg:items-center lg:overflow-visible lg:rounded-none lg:bg-transparent lg:shadow-none"
							>
								<div className="flex h-[250px] items-center justify-center bg-white/[0.02] px-6 lg:hidden">
									{s.figure}
								</div>
								<div className="relative flex gap-4 p-6 lg:gap-6 lg:p-0">
									<span
										className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[14px] font-semibold tabular-nums text-ink transition-[background-color,color,box-shadow] duration-300 ${
											i === step
												? "lg:bg-reel lg:shadow-[0_0_0_6px_#121212]"
												: "lg:bg-[#2c2c30] lg:text-white/70 lg:shadow-[0_0_0_6px_#121212]"
										}`}
									>
										{i + 1}
									</span>
									<div
										className={`transition-opacity duration-300 ${i === step ? "" : "lg:opacity-[0.62]"}`}
									>
										<h3 className="text-[24px] font-semibold leading-8 tracking-[-0.025em] text-white lg:text-[30px]">
											{s.title}
										</h3>
										<p className="mt-2 text-[16px] leading-relaxed text-white/65 lg:mt-3 lg:text-[17px]">
											{s.body}
										</p>
									</div>
								</div>
							</li>
						))}
					</ol>
					<div className="hidden lg:block" aria-hidden="true">
						<div className="sticky top-[calc(50vh-250px)]">
							<Stage step={step} />
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
