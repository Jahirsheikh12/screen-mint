import { ArrowLeft, Mail } from "lucide-react";
import { useEffect } from "react";
import {
	buildFundingPageHref,
	type FundingPage,
	getFundingPageContent,
	SUPPORT_EMAIL,
	SUPPORT_EMAIL_HREF,
} from "../lib/sponsors";
import { LegalArt } from "./art/LegalArt";
import { PauseButton } from "./PauseButton";

const PAGES = ["terms", "privacy", "refund", "support"] as const;
const slug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export function LegalPage({ page }: { page: FundingPage }) {
	const content = getFundingPageContent(page);

	useEffect(() => {
		document.title = `${content.title} | ScreenMint`;
	}, [content.title]);

	return (
		<div className="site min-h-screen font-body">
			<header className="mx-auto flex h-20 max-w-[1120px] items-center justify-between px-5 md:px-8 xl:px-0">
				<a href="/" className="flex h-11 items-center gap-2.5" aria-label="ScreenMint home">
					<img src="/images/screenmint-64.png" alt="" width={26} height={26} />
					<span className="text-[16px] font-semibold tracking-[-0.01em]">ScreenMint</span>
				</a>
				<div className="flex items-center gap-2">
					<PauseButton />
					<a href="/" className="btn-secondary group h-11 px-4 text-[14px]">
						<ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-[3px]" />
						<span>
							Back<span className="hidden sm:inline"> to ScreenMint</span>
						</span>
					</a>
				</div>
			</header>

			<main className="mx-auto max-w-[1120px] px-5 pb-24 pt-10 md:px-8 md:pt-16 xl:px-0">
				<div className="grid items-center gap-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
					<div>
						<h1 className="text-balance font-display text-[clamp(2.5rem,5.4vw,4.25rem)] font-semibold leading-[1.04] tracking-[-0.038em] text-white">
							{content.title.split(" ").map((word, i) => (
								<span key={word}>
									<span className="word">
										<span style={{ animationDelay: `${i * 80}ms` }}>{word}</span>
									</span>{" "}
								</span>
							))}
						</h1>
						<p
							className="enter mt-5 max-w-[520px] text-pretty text-[18px] leading-[1.6] text-white/65"
							style={{ animationDelay: "240ms" }}
						>
							{content.description}
						</p>
					</div>
					<LegalArt page={page} />
				</div>

				<nav
					aria-label="Policies and support"
					className="panel mt-14 grid grid-cols-2 gap-1 rounded-[16px] p-1.5 md:grid-cols-4"
				>
					{PAGES.map((item) => (
						<a
							key={item}
							href={buildFundingPageHref(item)}
							aria-current={item === page ? "page" : undefined}
							className={`flex h-12 items-center justify-center rounded-[11px] px-3 text-center text-[15px] font-semibold transition-colors duration-200 ${
								item === page
									? "bg-white text-ink"
									: "text-white/65 hover:bg-white/[0.06] hover:text-white"
							}`}
						>
							{getFundingPageContent(item).title}
						</a>
					))}
				</nav>

				<div className="mt-16 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
					<nav aria-label="On this page" className="hidden lg:block">
						<ul className="sticky top-10 space-y-1">
							{content.sections.map((section) => (
								<li key={section.title}>
									<a
										href={`#${slug(section.title)}`}
										className="group flex h-11 items-center gap-3 text-[15px] font-medium text-white/65 transition-colors hover:text-white"
									>
										<span className="h-px w-5 bg-white/25 transition-[width,background-color] duration-300 group-hover:w-8 group-hover:bg-reel" />
										{section.title}
									</a>
								</li>
							))}
						</ul>
					</nav>
					<div>
						{content.sections.map((section) => (
							<section
								key={section.title}
								id={slug(section.title)}
								className="border-t border-white/[0.1] py-9 first:border-t-0 first:pt-0"
							>
								<h2 className="text-[26px] font-semibold leading-tight tracking-[-0.025em] text-white">
									{section.title}
								</h2>
								{section.body.map((paragraph) => (
									<p
										key={paragraph}
										className="mt-4 max-w-[66ch] break-words text-pretty text-[17px] leading-[1.7] text-white/70"
									>
										{paragraph}
									</p>
								))}
							</section>
						))}
						<div className="panel mt-6 flex flex-col items-start justify-between gap-5 p-7 sm:flex-row sm:items-center md:p-8">
							<p className="text-[18px] font-semibold tracking-[-0.015em] text-white">
								Still have a question?
								<span className="mt-1 block break-all text-[15px] font-normal tracking-normal text-white/65">
									{SUPPORT_EMAIL}
								</span>
							</p>
							<a href={SUPPORT_EMAIL_HREF} className="btn-primary h-12 px-6 text-[16px]">
								<Mail className="h-[17px] w-[17px]" />
								Send an email
							</a>
						</div>
					</div>
				</div>
			</main>
		</div>
	);
}
