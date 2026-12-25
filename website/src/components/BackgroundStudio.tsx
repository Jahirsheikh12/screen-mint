import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { Scene } from "./art/Scene";
import { Slider } from "./ProductUI";

/** Abstract wallpapers that ship with the app (public/wallpapers), copied at web size. */
const WALLPAPERS = [
	{ id: "black-liquid", label: "Black liquid" },
	{ id: "red-abstract", label: "Red abstract" },
	{ id: "purple-folds", label: "Purple folds" },
	{ id: "geometric-gradients", label: "Geometric gradients" },
	{ id: "green-blue-waves", label: "Green and blue waves" },
	{ id: "pink-curves", label: "Pink curves" },
];

/** The framing controls, working: wallpaper, padding, roundness and shadow on one recording. */
export function BackgroundStudio() {
	const [active, setActive] = useState(1);
	const [padding, setPadding] = useState(40);
	const [roundness, setRoundness] = useState(16);
	const [shadow, setShadow] = useState(80);
	const ref = useRef<HTMLDivElement>(null);
	// Only the first wallpaper shown loads up front; the rest arrive as the section approaches.
	const near = useInView(ref, { once: true, margin: "400px" });
	const strength = shadow / 100;

	return (
		<div ref={ref} className="grid gap-3 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
			<div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-ink-2 shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_40px_80px_-40px_rgba(0,0,0,0.9)] sm:aspect-[16/10] lg:aspect-auto">
				{WALLPAPERS.map((w, i) =>
					near || i === active ? (
						<img
							key={w.id}
							src={`/images/wallpapers/${w.id}.webp`}
							alt=""
							aria-hidden="true"
							loading="lazy"
							decoding="async"
							className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[600ms] ease-out motion-reduce:transition-none ${
								i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
							}`}
						/>
					) : null,
				)}
				<div className="absolute inset-0 flex items-center justify-center">
					<motion.div
						role="img"
						aria-label={`A recording framed on the ${WALLPAPERS[active].label.toLowerCase()} background`}
						initial={false}
						animate={{ scale: 1 - padding * 0.0055 }}
						transition={{ type: "spring", stiffness: 380, damping: 32 }}
						style={{
							borderRadius: roundness,
							boxShadow: `0 ${40 * strength}px ${80 * strength}px rgba(0,0,0,${0.7 * strength})`,
						}}
						className="aspect-[16/10] w-full overflow-hidden"
					>
						<Scene className="block h-full w-full" />
					</motion.div>
				</div>
			</div>

			<div className="panel flex flex-col gap-7 p-6 md:p-7">
				<div>
					<p id="background-label" className="text-[14px] font-semibold text-white">
						Background
					</p>
					<div
						role="group"
						aria-labelledby="background-label"
						className="mt-3 grid grid-cols-6 gap-2 lg:grid-cols-3"
					>
						{WALLPAPERS.map((w, i) => (
							<button
								key={w.id}
								type="button"
								aria-pressed={i === active}
								aria-label={`${w.label} background`}
								onClick={() => setActive(i)}
								className={`aspect-square overflow-hidden rounded-[12px] transition-[box-shadow,transform] duration-200 active:scale-95 lg:aspect-[4/3] ${
									i === active
										? "shadow-[0_0_0_2px_#18181a,0_0_0_4px_#ffb21a]"
										: "shadow-[0_0_0_1px_rgba(255,255,255,0.12)] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.4)]"
								}`}
							>
								<img
									src={`/images/wallpapers/thumbs/${w.id}.webp`}
									alt=""
									width={96}
									height={72}
									loading="lazy"
									decoding="async"
									className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.06] motion-reduce:transition-none"
								/>
							</button>
						))}
					</div>
				</div>
				<Slider label="Padding" value={padding} display={`${padding}%`} onChange={setPadding} />
				<Slider
					label="Roundness"
					value={roundness}
					max={40}
					display={`${roundness}px`}
					onChange={setRoundness}
				/>
				<Slider label="Shadow" value={shadow} display={`${shadow}%`} onChange={setShadow} />
				<p className="mt-auto text-[15px] leading-relaxed text-white/65">
					Gradients, solid colors and your own images work too.
				</p>
			</div>
		</div>
	);
}
