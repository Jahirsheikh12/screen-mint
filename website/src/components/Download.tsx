import { Check, Copy, Download as DownloadIcon } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { DOWNLOAD_LINKS, REPO_URL } from "../lib/links";
import { EASE_OUT } from "../lib/motion";
import {
	detectMacArchitecture,
	detectPlatform,
	type MacArchitecture,
	type Platform,
} from "../lib/platform";
import { usePlay } from "../lib/play";
import { OsArt } from "./art/OsArt";
import { AppleIcon, GitHubIcon, LinuxIcon, WindowsIcon } from "./BrandIcons";
import { SectionTitle } from "./Chapters";

const XATTR_COMMAND = "xattr -rd com.apple.quarantine /Applications/ScreenMint.app";

const allPlatforms = [
	{
		id: "mac-arm",
		os: "mac",
		name: "macOS",
		chip: "Apple Silicon",
		href: DOWNLOAD_LINKS.macAppleSilicon,
		note: "M1 or newer · .dmg",
		Icon: AppleIcon,
	},
	{
		id: "mac-intel",
		os: "mac",
		name: "macOS",
		chip: "Intel",
		href: DOWNLOAD_LINKS.macIntel,
		note: "macOS 14+ · .dmg",
		Icon: AppleIcon,
	},
	{
		id: "windows",
		os: "windows",
		name: "Windows",
		chip: "x64",
		href: DOWNLOAD_LINKS.windows,
		note: "Windows 10+ · .exe",
		Icon: WindowsIcon,
	},
	{
		id: "linux",
		os: "linux",
		name: "Linux",
		chip: "x64",
		href: DOWNLOAD_LINKS.linux,
		note: "Modern distros · .AppImage",
		Icon: LinuxIcon,
	},
] as const;

function getRecommendedId(platform: Platform, macArch: MacArchitecture): string | null {
	if (platform === "macos") {
		if (macArch === "apple-silicon") return "mac-arm";
		if (macArch === "intel") return "mac-intel";
		return null;
	}
	if (platform === "windows") return "windows";
	if (platform === "linux") return "linux";
	return null;
}

export function Download() {
	const [platform, setPlatform] = useState<Platform>("unknown");
	const [macArch, setMacArch] = useState<MacArchitecture>("unknown");
	const [xattrCopied, setXattrCopied] = useState(false);
	const [listRef, playing] = usePlay<HTMLUListElement>();

	useEffect(() => {
		const detected = detectPlatform();
		setPlatform(detected);
		if (detected === "macos") void detectMacArchitecture().then(setMacArch);
	}, []);

	const handleCopyXattr = async () => {
		try {
			await navigator.clipboard.writeText(XATTR_COMMAND);
			setXattrCopied(true);
			setTimeout(() => setXattrCopied(false), 2000);
		} catch {
			// clipboard not available
		}
	};

	const recommendedId = getRecommendedId(platform, macArch);

	return (
		<section id="download" className="px-5 pt-28 md:px-8 md:pt-40">
			<div className="mx-auto max-w-[1120px]">
				<SectionTitle title="Download ScreenMint">
					The full app, free on every platform. Builds come straight from the latest GitHub release,
					and there is nothing to sign up for.
				</SectionTitle>

				<ul ref={listRef} className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
					{allPlatforms.map((p) => {
						const isRecommended = p.id === recommendedId;
						return (
							<li key={p.id}>
								<a
									href={p.href}
									data-play={playing && isRecommended}
									data-play-hover={playing}
									className={`group flex h-full flex-col rounded-[20px] p-2.5 transition-[background-color,transform] duration-200 hover:-translate-y-0.5 ${
										isRecommended
											? "bg-[#2a2417] shadow-[inset_0_0_0_1px_rgba(255,178,26,0.55)]"
											: "bg-ink-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.07)] hover:bg-ink-3"
									}`}
								>
									<OsArt os={p.os} />
									<span className="mt-5 flex items-center gap-2.5 px-2.5 text-[18px] font-semibold tracking-[-0.01em] text-white">
										<p.Icon className="h-5 w-5 shrink-0" />
										<span>
											{p.name} <span className="font-normal text-white/65">{p.chip}</span>
										</span>
									</span>
									<span className="mt-1.5 px-2.5 text-[14px] text-white/65">
										{isRecommended ? (
											<span className="font-medium text-reel">Your computer · </span>
										) : null}
										{p.note}
									</span>
									<span
										className={`mt-5 h-11 text-[14px] ${isRecommended ? "btn-primary" : "btn-secondary"}`}
									>
										<DownloadIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
										Download
									</span>
								</a>
							</li>
						);
					})}
				</ul>
				<p className="mt-5 text-center text-[14px] text-white/65">
					Need an older version or another file?{" "}
					<a
						href={`${REPO_URL}/releases`}
						target="_blank"
						rel="noopener noreferrer"
						className="text-white underline decoration-white/25 underline-offset-[5px] transition-colors hover:decoration-reel"
					>
						All releases on GitHub
					</a>
				</p>

				{platform === "macos" ? (
					<div className="mt-4 flex flex-col gap-4 rounded-[20px] bg-ink-2 p-5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.07)] md:flex-row md:items-center md:gap-8">
						<div className="md:w-[320px] md:shrink-0">
							<p className="text-[15px] font-semibold text-white">
								macOS says the app can&apos;t be opened?
							</p>
							<p className="mt-1 text-[14px] leading-relaxed text-white/65">
								Move ScreenMint to Applications, then run this once in Terminal.
							</p>
						</div>
						<div className="flex min-w-0 flex-1 items-stretch overflow-hidden rounded-[10px] bg-black/40 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
							<code className="min-w-0 flex-1 px-4 py-3 font-mono text-[13px] leading-relaxed text-white/85">
								{XATTR_COMMAND}
							</code>
							<button
								type="button"
								onClick={handleCopyXattr}
								aria-label={xattrCopied ? "Command copied" : "Copy command"}
								className="flex w-12 shrink-0 items-center justify-center border-l border-white/[0.08] text-white/65 transition-colors hover:text-white"
							>
								{xattrCopied ? (
									<Check className="h-4 w-4 text-white" />
								) : (
									<Copy className="h-4 w-4" />
								)}
							</button>
						</div>
					</div>
				) : null}
			</div>
		</section>
	);
}

/** The page's last word before the footer: one clear way to start, beside the real editor. */
export function ClosingCta() {
	return (
		<section className="px-5 pb-28 pt-28 md:px-8 md:pb-40 md:pt-40">
			<div className="relative isolate mx-auto grid max-w-[1120px] overflow-hidden rounded-[28px] bg-ink-2 lg:min-h-[520px] lg:grid-cols-2">
				<img
					src="/images/wallpapers/green-blue-waves.webp"
					alt=""
					aria-hidden="true"
					loading="lazy"
					decoding="async"
					className="absolute inset-0 -z-10 h-full w-full object-cover"
				/>
				{/* Dark enough under the copy for AA contrast, clear behind the editor */}
				<div
					aria-hidden="true"
					className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(12,14,16,0.9)_45%,rgba(12,14,16,0.25)_80%)] lg:bg-[linear-gradient(90deg,rgba(12,14,16,0.92)_36%,rgba(12,14,16,0.15)_76%)]"
				/>
				<div className="flex flex-col items-start justify-center px-7 pb-10 pt-14 md:px-14 lg:py-16 lg:pr-0">
					<h2 className="text-balance font-display text-[clamp(2.125rem,4.2vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-white">
						Your next demo, minus the editing.
					</h2>
					<p className="mt-5 max-w-[400px] text-pretty text-[18px] leading-[1.6] text-white/75">
						Free and open source on macOS, Windows and Linux.
					</p>
					<div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
						<a href="#download" className="btn-primary h-12 px-6 text-[16px]">
							<DownloadIcon className="h-[17px] w-[17px]" />
							Download for free
						</a>
						<a
							href={REPO_URL}
							target="_blank"
							rel="noopener noreferrer"
							className="btn-secondary h-12 px-6 text-[16px]"
						>
							<GitHubIcon className="h-[17px] w-[17px]" />
							View source
						</a>
					</div>
				</div>
				<div className="relative h-[260px] sm:h-[380px] lg:h-auto">
					<motion.img
						src="/images/preview2.webp"
						alt="The ScreenMint editor: zoom level, shadow, roundness, padding and background controls beside the timeline"
						width={1111}
						height={953}
						loading="lazy"
						decoding="async"
						initial={{ y: 70 }}
						whileInView={{ y: 0 }}
						viewport={{ once: true, amount: 0.25 }}
						transition={{ duration: 1.1, ease: EASE_OUT }}
						className="absolute left-7 top-2 w-[calc(100%-1.75rem)] max-w-none md:left-14 md:w-[calc(100%-3.5rem)] lg:left-10 lg:top-[84px] lg:w-[calc(100%-1.5rem)] [filter:drop-shadow(0_30px_40px_rgba(0,0,0,0.5))]"
					/>
				</div>
			</div>
		</section>
	);
}
