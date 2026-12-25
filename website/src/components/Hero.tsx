import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { REPO_URL } from "../lib/links";
import { detectPlatform, PLATFORM_LABELS, type Platform } from "../lib/platform";
import { useStill } from "../lib/play";
import { Pointer } from "./art/Scene";
import { AppleIcon, GitHubIcon, LinuxIcon, WindowsIcon } from "./BrandIcons";
import { Media, RecordingBar, Window } from "./ProductUI";

const PLATFORMS = [
	{ id: "macos", label: "macOS", Icon: AppleIcon },
	{ id: "windows", label: "Windows", Icon: WindowsIcon },
	{ id: "linux", label: "Linux", Icon: LinuxIcon },
] as const;

const HEADLINE = "Polished screen recordings, without the editing.".split(" ");

/** The recording bar's one-time opening: a pointer presses Record and a short take runs. */
function OpeningBar() {
	const still = useStill();
	/** -1 before the press, then the seconds of the take, then null for good. */
	const [second, setSecond] = useState<number | null>(-1);

	useEffect(() => {
		if (still || second === null) return;
		const next = second >= 5 ? null : second + 1;
		const timer = setTimeout(() => setSecond(next), second === -1 ? 2100 : 1000);
		return () => clearTimeout(timer);
	}, [second, still]);

	const running = !still && second !== null && second >= 0;

	return (
		<div className="absolute left-1/2 top-0 z-10 hidden -translate-x-1/2 -translate-y-1/2 sm:block">
			<div className="enter" style={{ animationDelay: "700ms" }}>
				<RecordingBar recording={running ? `0:0${second}` : null} />
			</div>
			{still || second === null ? null : (
				<motion.span
					aria-hidden="true"
					initial={{ x: 190, y: 130, opacity: 0 }}
					animate={
						second === -1
							? { x: 0, y: 0, opacity: 1, scale: [1, 1, 0.8] }
							: { x: 70, y: 74, opacity: 0, scale: 1 }
					}
					transition={
						second === -1
							? {
									duration: 0.9,
									delay: 1.05,
									ease: [0.4, 0, 0.2, 1],
									scale: { duration: 1.05, delay: 1.05, times: [0, 0.88, 1] },
								}
							: { duration: 0.8, delay: 0.7 }
					}
					className="absolute left-[46%] top-[58%] origin-top-left"
				>
					<Pointer className="h-7 w-7" />
				</motion.span>
			)}
		</div>
	);
}

export function Hero() {
	const [platform, setPlatform] = useState<Platform>("unknown");

	useEffect(() => setPlatform(detectPlatform()), []);

	const current = PLATFORMS.find((p) => p.id === platform);
	const others = PLATFORMS.filter((p) => p.id !== platform);

	return (
		<section id="top" className="px-5 pt-28 md:px-8 md:pt-32">
			<div className="mx-auto max-w-[1080px] text-center">
				<h1 className="text-balance font-display text-[clamp(2.5rem,6vw,4.625rem)] font-semibold leading-[1.03] tracking-[-0.038em] text-white">
					{HEADLINE.map((word, i) => (
						<span key={word}>
							<span className="word">
								<span style={{ animationDelay: `${60 + i * 55}ms` }}>{word}</span>
							</span>{" "}
						</span>
					))}
				</h1>

				<p
					className="enter mx-auto mt-5 max-w-[760px] text-pretty text-[18px] leading-[1.6] text-white/65 md:text-[19px]"
					style={{ animationDelay: "380ms" }}
				>
					ScreenMint zooms in where you click and smooths your cursor, for free.
				</p>

				<div
					className="enter mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
					style={{ animationDelay: "440ms" }}
				>
					<a href="#download" className="btn-primary h-12 w-full px-6 text-[16px] sm:w-auto">
						{current ? <current.Icon className="h-[17px] w-[17px]" /> : null}
						{current ? `Download for ${PLATFORM_LABELS[platform]}` : "Download for free"}
					</a>
					<a
						href={REPO_URL}
						target="_blank"
						rel="noopener noreferrer"
						className="btn-secondary h-12 w-full px-6 text-[16px] sm:w-auto"
					>
						<GitHubIcon className="h-[17px] w-[17px]" />
						View source
					</a>
				</div>

				<p
					className="enter mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[13.5px] text-white/65"
					style={{ animationDelay: "500ms" }}
				>
					<span className="basis-full text-center sm:basis-auto">
						Free and open source, MIT licensed
					</span>
					<span aria-hidden="true" className="hidden h-3 w-px bg-white/20 sm:block" />
					<span>{current ? "Also on" : "For"}</span>
					{others.map((p) => (
						<a
							key={p.id}
							href="#download"
							className="flex items-center gap-1.5 py-3 text-white/75 transition-colors hover:text-white sm:py-0"
						>
							<p.Icon className="h-3.5 w-3.5" />
							{p.label}
						</a>
					))}
				</p>
			</div>

			<div className="relative mx-auto mt-12 max-w-[1120px] md:mt-14">
				<OpeningBar />
				<div className="settle">
					<Window title="ScreenMint export">
						<Media
							src="/images/demo.mp4"
							poster="/images/demo-poster.jpg"
							alt="A ScreenMint export: the view zooms in on each click automatically"
							priority
						/>
					</Window>
				</div>
			</div>
		</section>
	);
}
