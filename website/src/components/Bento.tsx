import { type ReactNode, useId } from "react";
import { usePlay } from "../lib/play";
import { Landscape } from "./art/Scene";
import { AppleIcon, LinuxIcon, WindowsIcon } from "./BrandIcons";
import { SectionTitle } from "./Chapters";

/*
 * Every drawing below is its finished picture in plain markup; the `loop` classes in index.css only
 * move it. With motion off, or before the cell is on screen, that finished picture is what shows.
 */

const LINE = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** A monitor whose selection frame moves from the whole display to one window. */
function CaptureArt() {
	const id = useId();
	return (
		<svg viewBox="0 0 520 392" className="w-full" aria-hidden="true">
			<defs>
				<clipPath id={id}>
					<rect x="38" y="30" width="444" height="278" rx="10" />
				</clipPath>
			</defs>
			<path d="M212 322h96l12 46H200Z" fill="#2a2a2e" />
			<rect x="164" y="362" width="192" height="12" rx="6" fill="#38383d" />
			<rect x="24" y="16" width="472" height="308" rx="22" fill="#38383d" />
			<rect x="28" y="20" width="464" height="300" rx="18" fill="#0c0c0e" />
			<g clipPath={`url(#${id})`}>
				<svg
					x="38"
					y="30"
					width="444"
					height="278"
					viewBox="0 0 760 380"
					preserveAspectRatio="xMidYMid slice"
				>
					<Landscape />
				</svg>
				{/* Document window */}
				<g transform="translate(78 66)">
					<rect y="6" width="228" height="156" rx="12" fill="#0e2f28" opacity=".35" />
					<rect width="228" height="156" rx="12" fill="#fbf9f4" />
					<path d="M0 12A12 12 0 0 1 12 0h204a12 12 0 0 1 12 12v12H0Z" fill="#e9e4d8" />
					<g fill="#bdb5a2">
						<circle cx="14" cy="12" r="3.5" />
						<circle cx="26" cy="12" r="3.5" />
						<circle cx="38" cy="12" r="3.5" />
					</g>
					<rect x="18" y="42" width="98" height="10" rx="5" fill="#26312d" />
					<rect x="18" y="64" width="84" height="7" rx="3.5" fill="#cfc8b8" />
					<rect x="18" y="79" width="92" height="7" rx="3.5" fill="#cfc8b8" />
					<rect x="18" y="94" width="66" height="7" rx="3.5" fill="#cfc8b8" />
					<rect x="18" y="118" width="58" height="20" rx="7" fill="#1d4d40" />
					<rect x="132" y="42" width="78" height="96" rx="8" fill="#8fb5a1" />
					<path
						d="m132 122 26-34 18 20 12-14 22 30v6a8 8 0 0 1-8 8h-62a8 8 0 0 1-8-8Z"
						fill="#28604f"
					/>
					<circle cx="190" cy="62" r="9" fill="#fff3d2" />
				</g>
				{/* Terminal window */}
				<g transform="translate(272 158)">
					<rect y="6" width="178" height="116" rx="12" fill="#0e2f28" opacity=".35" />
					<rect width="178" height="116" rx="12" fill="#1c1d21" />
					<g fill="#55565c">
						<circle cx="14" cy="13" r="3.5" />
						<circle cx="26" cy="13" r="3.5" />
						<circle cx="38" cy="13" r="3.5" />
					</g>
					<path d="m16 38 6 5-6 5" stroke="#ffb21a" strokeWidth="2.5" {...LINE} />
					<rect x="30" y="40" width="72" height="6" rx="3" fill="#d8d8dc" />
					<rect x="16" y="60" width="116" height="6" rx="3" fill="#6b6c73" />
					<rect x="16" y="76" width="92" height="6" rx="3" fill="#6b6c73" />
					<rect
						className="loop loop-caret"
						x="16"
						y="92"
						width="9"
						height="12"
						rx="2"
						fill="#d8d8dc"
					/>
				</g>
			</g>
			{/* The two things you can record */}
			<g className="loop loop-pick-a">
				<rect
					className="loop loop-ants"
					x="46"
					y="38"
					width="428"
					height="262"
					rx="8"
					stroke="#ffb21a"
					strokeWidth="3"
					strokeDasharray="9 7"
					fill="none"
				/>
				<rect x="394" y="48" width="70" height="26" rx="8" fill="#ffb21a" />
				<text x="429" y="66" textAnchor="middle" fontSize="13" fontWeight="600" fill="#121212">
					Display
				</text>
			</g>
			<g className="loop loop-pick-b" opacity="0">
				<rect
					className="loop loop-ants"
					x="70"
					y="58"
					width="244"
					height="172"
					rx="16"
					stroke="#ffb21a"
					strokeWidth="3"
					strokeDasharray="9 7"
					fill="none"
				/>
				<rect x="236" y="68" width="68" height="26" rx="8" fill="#ffb21a" />
				<text x="270" y="86" textAnchor="middle" fontSize="13" fontWeight="600" fill="#121212">
					Window
				</text>
			</g>
		</svg>
	);
}

/** Bar heights for a voice (bursts) and for music (a steady swell). */
const VOICE = Array.from({ length: 40 }, (_, i) =>
	Math.round(8 + Math.abs(Math.sin(i * 0.42) * Math.sin(i * 1.7)) * 44),
);
const MUSIC = Array.from({ length: 40 }, (_, i) =>
	Math.round(14 + (Math.sin(i * 0.9) + 1) * 9 + (Math.sin(i * 2.3) + 1) * 6),
);

function Wave({ bars, y, fill }: { bars: number[]; y: number; fill: string }) {
	return (
		<g fill={fill}>
			{bars.map((h, i) => (
				<rect
					key={i}
					className="loop loop-bar"
					style={{ animationDelay: `${-((i * 37) % 23) / 10}s` }}
					x={78 + i * 9.6}
					y={y - h / 2}
					width="5"
					height={h}
					rx="2.5"
				/>
			))}
		</g>
	);
}

/** Two sources, two live tracks. */
function AudioArt() {
	return (
		<svg viewBox="0 0 480 168" className="w-full" aria-hidden="true">
			<rect x="8" y="16" width="50" height="50" rx="14" fill="#2c2c30" />
			<g stroke="#fff" strokeWidth="2.5" {...LINE}>
				<rect x="28" y="28" width="10" height="16" rx="5" fill="#fff" />
				<path d="M23 40a10 10 0 0 0 20 0M33 50v5" />
			</g>
			<Wave bars={VOICE} y={41} fill="#ffb21a" />
			<rect x="8" y="102" width="50" height="50" rx="14" fill="#2c2c30" />
			<g stroke="#fff" strokeWidth="2.5" {...LINE}>
				<path d="M24 122h5l8-7v24l-8-7h-5Z" fill="#fff" />
				<path d="M42 121q4 6 0 12" />
			</g>
			<Wave bars={MUSIC} y={127} fill="#8fb5a1" />
		</svg>
	);
}

/** A clip being trimmed from its right edge, with a sped-up middle. */
function TrimArt() {
	const id = useId();
	const frames = Array.from({ length: 6 }, (_, i) => i);
	return (
		<svg viewBox="0 0 480 168" className="w-full" aria-hidden="true">
			<defs>
				<clipPath id={id}>
					<rect x="14" y="34" width="452" height="72" rx="12" />
				</clipPath>
			</defs>
			<g clipPath={`url(#${id})`}>
				{frames.map((i) => (
					<svg
						key={i}
						x={14 + i * 75.4}
						y="34"
						width="75.4"
						height="72"
						viewBox={`${60 + i * 74} 30 300 330`}
						preserveAspectRatio="xMidYMid slice"
					>
						<Landscape />
					</svg>
				))}
				<path
					d="M89.4 34v72M164.8 34v72M240.2 34v72M315.6 34v72M391 34v72"
					stroke="#18181a"
					strokeWidth="2"
				/>
				<rect
					className="loop loop-trim-shade"
					x="360"
					y="34"
					width="106"
					height="72"
					fill="#121212"
					opacity=".82"
				/>
			</g>
			<g className="loop loop-trim">
				<rect x="352" y="28" width="16" height="84" rx="7" fill="#ffb21a" />
				<path d="M360 60v20" stroke="#121212" strokeWidth="2.5" strokeLinecap="round" />
			</g>
			<rect x="7" y="28" width="16" height="84" rx="7" fill="#fff" />
			<path d="M15 60v20" stroke="#121212" strokeWidth="2.5" strokeLinecap="round" />
			{/* Speed section */}
			<rect x="164" y="124" width="152" height="32" rx="9" fill="#2c2c30" />
			<text x="184" y="145" fontSize="14" fontWeight="600" fill="#fff">
				2× speed
			</text>
			<g stroke="#fff" strokeWidth="2.5" {...LINE}>
				<path className="loop loop-chevron" d="m268 134 6 6-6 6" />
				<path
					className="loop loop-chevron"
					style={{ animationDelay: ".18s" }}
					d="m280 134 6 6-6 6"
				/>
				<path
					className="loop loop-chevron"
					style={{ animationDelay: ".36s" }}
					d="m292 134 6 6-6 6"
				/>
			</g>
		</svg>
	);
}

/** An arrow and a note drawn over a recording. */
function AnnotateArt() {
	return (
		<svg viewBox="0 0 320 200" className="w-full" aria-hidden="true">
			<rect x="14" y="14" width="292" height="172" rx="14" fill="#fbf9f4" />
			<path d="M14 28a14 14 0 0 1 14-14h264a14 14 0 0 1 14 14v10H14Z" fill="#e9e4d8" />
			<g fill="#bdb5a2">
				<circle cx="30" cy="26" r="3.5" />
				<circle cx="42" cy="26" r="3.5" />
				<circle cx="54" cy="26" r="3.5" />
			</g>
			<rect x="32" y="56" width="92" height="10" rx="5" fill="#26312d" />
			<rect x="32" y="76" width="120" height="7" rx="3.5" fill="#cfc8b8" />
			<rect x="32" y="90" width="102" height="7" rx="3.5" fill="#cfc8b8" />
			<rect x="32" y="138" width="86" height="28" rx="9" fill="#1d4d40" />
			<rect x="50" y="149" width="50" height="6" rx="3" fill="#fff" />
			<path
				className="loop loop-draw"
				pathLength="1"
				d="M232 98c6 40-38 62-100 54m16-14-17 14 18 13"
				stroke="#d9480f"
				strokeWidth="6"
				{...LINE}
			/>
			<g className="loop loop-pop">
				<rect x="178" y="54" width="108" height="36" rx="11" fill="#121212" />
				<text x="232" y="77" textAnchor="middle" fontSize="14.5" fontWeight="600" fill="#fff">
					Start here
				</text>
			</g>
		</svg>
	);
}

function FileSheet({
	x,
	label,
	fill,
	delay,
}: {
	x: number;
	label: string;
	fill: string;
	delay: string;
}) {
	return (
		<g className="loop loop-file" style={{ animationDelay: delay }}>
			<path
				d={`M${x} 90a10 10 0 0 1 10-10h50l24 24v66a10 10 0 0 1-10 10h-64a10 10 0 0 1-10-10Z`}
				fill="#f4f4f5"
			/>
			<path d={`M${x + 60} 80l24 24h-16a8 8 0 0 1-8-8Z`} fill="#c9c9ce" />
			<rect x={x + 12} y="132" width="60" height="28" rx="8" fill={fill} />
			<text x={x + 42} y="151" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#121212">
				{label}
			</text>
		</g>
	);
}

/** One clip, two file types. */
function FormatArt() {
	return (
		<svg viewBox="0 0 320 200" className="w-full" aria-hidden="true">
			<rect x="104" y="12" width="112" height="40" rx="11" fill="#2c2c30" />
			<path d="m122 24 13 8-13 8Z" fill="#fff" />
			<rect x="146" y="29" width="54" height="6" rx="3" fill="#55565c" />
			<rect
				className="loop loop-progress"
				x="146"
				y="29"
				width="54"
				height="6"
				rx="3"
				fill="#ffb21a"
			/>
			<path
				d="M160 52v8q0 8-10 8h-24q-12 0-12 8v4M160 52v8q0 8 10 8h24q12 0 12 8v4"
				stroke="#55565c"
				strokeWidth="2.5"
				{...LINE}
			/>
			<FileSheet x={72} label="MP4" fill="#ffb21a" delay="0s" />
			<FileSheet x={164} label="GIF" fill="#8fb5a1" delay=".35s" />
		</svg>
	);
}

/** A project file as its separate layers, floating apart and settling together. */
function ProjectArt() {
	// A 30° isometric tile, 104 wide on each side.
	const tile = "M160 0 250 52 160 104 70 52Z";
	return (
		<svg viewBox="0 0 320 200" className="w-full" aria-hidden="true">
			<g transform="translate(0 88)">
				<path d="M70 52v8l90 52 90-52v-8l-90 52Z" fill="#143c32" />
				<path d={tile} fill="#28604f" />
				<path d="m70 52 52-30 38 34-40 25Z" fill="#4d8a74" />
				<path d="m160 0 90 52-34 20-56-46-30-9Z" fill="#f4b65c" />
			</g>
			<g className="loop loop-layer-mid">
				<g transform="translate(0 46)">
					<path d="M70 52v6l90 52 90-52v-6l-90 52Z" fill="#a49c8a" />
					<path d={tile} fill="#fbf9f4" />
					<path d="m98 52 40-23 26 15-40 23Z" fill="#8fb5a1" />
					<path
						d="m176 50 30-17M190 58l22-13M138 80l36-21"
						stroke="#cfc8b8"
						strokeWidth="6"
						{...LINE}
					/>
				</g>
			</g>
			<g className="loop loop-layer-top">
				<g transform="translate(0 4)">
					<path
						d={tile}
						fill="#ffb21a"
						fillOpacity=".16"
						stroke="#ffb21a"
						strokeWidth="2.5"
						strokeLinejoin="round"
					/>
					<path d="m132 52 28-16 28 16-28 16Z" fill="#ffb21a" />
					<path d="M160 45v14M148 52h24" stroke="#121212" strokeWidth="3.5" strokeLinecap="round" />
				</g>
			</g>
		</svg>
	);
}

/** The three systems' own capture feeding the app. */
function NativeArt() {
	const rows = [
		{ y: 18, Icon: AppleIcon, name: "ScreenCaptureKit" },
		{ y: 78, Icon: WindowsIcon, name: "Windows.Graphics.Capture" },
		{ y: 138, Icon: LinuxIcon, name: "Desktop capture" },
	];
	return (
		<svg viewBox="0 0 640 200" className="w-full" aria-hidden="true">
			{rows.map(({ y, Icon, name }, i) => {
				const d = `M262 ${y + 22}H${300}C390 ${y + 22} 380 100 486 100`;
				return (
					<g key={name}>
						<path d={d} stroke="#3a3a3f" strokeWidth="2.5" {...LINE} />
						<path
							className="loop loop-pulse"
							style={{ animationDelay: `${i * 0.45}s` }}
							pathLength="1"
							d={d}
							stroke="#ffb21a"
							strokeWidth="3.5"
							{...LINE}
						/>
						<rect x="8" y={y} width="254" height="44" rx="12" fill="#26262a" />
						<svg x="24" y={y + 12} width="20" height="20" viewBox="0 0 24 24" color="#fff">
							<Icon />
						</svg>
						<text x="58" y={y + 27.5} fontSize="15" fontWeight="500" fill="#e4e4e7">
							{name}
						</text>
					</g>
				);
			})}
			<image href="/images/screenmint-180.png" x="486" y="38" width="124" height="124" />
		</svg>
	);
}

/** A laptop that keeps its files, with the cloud struck out. */
export function PrivateArt() {
	return (
		<svg viewBox="0 0 320 200" className="w-full" aria-hidden="true">
			<path d="M34 170h252l12 14a4 4 0 0 1-3 6H25a4 4 0 0 1-3-6Z" fill="#55565c" />
			<rect x="52" y="44" width="216" height="130" rx="13" fill="#38383d" />
			<rect x="61" y="53" width="198" height="112" rx="7" fill="#fbf9f4" />
			{/* Folder with the recording dropping in */}
			<path
				d="M84 96a7 7 0 0 1 7-7h20l8 9h32a7 7 0 0 1 7 7v38a7 7 0 0 1-7 7H91a7 7 0 0 1-7-7Z"
				fill="#d98a0b"
			/>
			<g className="loop loop-drop">
				<rect x="98" y="80" width="46" height="34" rx="6" fill="#1d4d40" />
				<path d="m116 90 12 7-12 7Z" fill="#fff" />
			</g>
			<path d="M80 110h82l-6 34a7 7 0 0 1-7 6H93a7 7 0 0 1-7-6Z" fill="#ffb21a" />
			{/* Padlock */}
			<g transform="translate(184 74)">
				<path
					className="loop loop-shackle"
					d="M10 34V20a16 16 0 0 1 32 0v14"
					stroke="#26312d"
					strokeWidth="7"
					{...LINE}
				/>
				<rect y="32" width="52" height="42" rx="10" fill="#26312d" />
				<circle cx="26" cy="50" r="5" fill="#ffb21a" />
				<path d="M26 52v9" stroke="#ffb21a" strokeWidth="4" strokeLinecap="round" />
			</g>
			{/* No cloud */}
			<g opacity=".95">
				<path
					d="M232 38h42a13 13 0 0 0 1-26 19 19 0 0 0-35-5 14 14 0 0 0-19 10 11 11 0 0 0 11 21Z"
					fill="#2c2c30"
					stroke="#77787f"
					strokeWidth="2.5"
				/>
				<path
					className="loop loop-strike"
					pathLength="1"
					d="M222 44 286 2"
					stroke="#ff7a59"
					strokeWidth="5"
					{...LINE}
				/>
			</g>
		</svg>
	);
}

const CELLS: {
	title: string;
	body: string;
	art: ReactNode;
	className: string;
	artClass?: string;
}[] = [
	{
		title: "Display or window",
		body: "Record a whole display or just one window.",
		art: <CaptureArt />,
		className: "sm:col-span-2 lg:col-span-3 lg:row-span-2",
		artClass: "max-w-[500px]",
	},
	{
		title: "Mic and system audio",
		body: "Capture your voice and your computer's sound, where your OS allows.",
		art: <AudioArt />,
		className: "lg:col-span-3",
		artClass: "max-w-[460px]",
	},
	{
		title: "Trim, speed and crop",
		body: "Cut the slow parts and tidy the frame on the timeline.",
		art: <TrimArt />,
		className: "lg:col-span-3",
		artClass: "max-w-[460px]",
	},
	{
		title: "Annotations",
		body: "Point things out on their own timeline track.",
		art: <AnnotateArt />,
		className: "lg:col-span-2",
		artClass: "max-w-[290px]",
	},
	{
		title: "MP4 or GIF",
		body: "GPU-accelerated export for players, docs and chat.",
		art: <FormatArt />,
		className: "lg:col-span-2",
		artClass: "max-w-[290px]",
	},
	{
		title: "Reopen any project",
		body: "Projects save as .screenmint files you can edit later.",
		art: <ProjectArt />,
		className: "lg:col-span-2",
		artClass: "max-w-[290px]",
	},
	{
		title: "Native capture",
		body: "ScreenCaptureKit on macOS, Windows.Graphics.Capture on Windows.",
		art: <NativeArt />,
		className: "sm:order-last sm:col-span-2 lg:order-none lg:col-span-4",
		artClass: "max-w-[600px]",
	},
	{
		title: "Private by default",
		body: "Recordings stay on your machine. There is no account and no telemetry.",
		art: <PrivateArt />,
		className: "lg:col-span-2",
		artClass: "max-w-[290px]",
	},
];

function Cell({ title, body, art, className, artClass }: (typeof CELLS)[number]) {
	const [ref, playing] = usePlay<HTMLLIElement>();
	return (
		<li
			ref={ref}
			data-play={playing}
			className={`panel flex flex-col overflow-hidden ${className}`}
		>
			<div className="flex flex-1 items-center justify-center px-6 pb-2 pt-7 md:px-8">
				<div className={`w-full ${artClass ?? ""}`}>{art}</div>
			</div>
			<div className="p-6 pt-4 sm:min-h-[8.25rem] md:px-7">
				<h3 className="text-[18px] font-semibold tracking-[-0.015em] text-white">{title}</h3>
				<p className="mt-1.5 max-w-[44ch] text-[15px] leading-relaxed text-white/65">{body}</p>
			</div>
		</li>
	);
}

/** The rest of the feature set as a bento grid: one illustrated cell per capability. */
export function Bento() {
	return (
		<section id="details" className="px-5 pt-24 md:px-8 md:pt-32">
			<div className="mx-auto max-w-[1120px]">
				<SectionTitle title="The details are covered too.">
					The small things that make a recording tool pleasant to use every day.
				</SectionTitle>
				<ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
					{CELLS.map((cell) => (
						<Cell key={cell.title} {...cell} />
					))}
				</ul>
			</div>
		</section>
	);
}
