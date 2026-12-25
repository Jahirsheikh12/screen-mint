import type { ReactNode } from "react";
import { BackgroundStudio } from "./BackgroundStudio";
import { CursorStudio } from "./CursorStudio";
import { ZoomStudio } from "./ZoomStudio";

/** Section heading: the heading carries its own weight, with one supporting line. */
export function SectionTitle({
	title,
	children,
	align = "center",
}: {
	title: string;
	children?: ReactNode;
	align?: "center" | "left";
}) {
	const centered = align === "center";
	return (
		<div className={centered ? "mx-auto max-w-[760px] text-center" : "max-w-[560px]"}>
			<h2 className="text-balance font-display text-[clamp(2.125rem,4.2vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-white">
				{title}
			</h2>
			{children ? (
				<p
					className={`mt-5 text-pretty text-[18px] leading-[1.6] text-white/65 ${centered ? "mx-auto max-w-[600px]" : ""}`}
				>
					{children}
				</p>
			) : null}
		</div>
	);
}

export function Details({
	items,
	className = "mt-12",
}: {
	items: { title: string; body: string }[];
	className?: string;
}) {
	return (
		<dl className={`grid ${className} gap-x-12 gap-y-6 sm:grid-cols-3`}>
			{items.map((item) => (
				<div key={item.title} className="border-t border-white/[0.08] pt-5">
					<dt className="text-[15px] font-semibold text-white">{item.title}</dt>
					<dd className="mt-1.5 text-[15px] leading-relaxed text-white/65">{item.body}</dd>
				</div>
			))}
		</dl>
	);
}

/** A feature's opening row: the claim on the left, what it means on the right. */
function FeatureHead({ title, children }: { title: string; children: ReactNode }) {
	return (
		<div className="grid gap-x-12 gap-y-4 lg:grid-cols-2 lg:items-end">
			<h3 className="max-w-[480px] text-balance font-display text-[clamp(1.75rem,3.2vw,2.625rem)] font-semibold leading-[1.08] tracking-[-0.032em] text-white">
				{title}
			</h3>
			<p className="max-w-[500px] text-pretty text-[17px] leading-[1.6] text-white/65 lg:justify-self-end">
				{children}
			</p>
		</div>
	);
}

/** The three features, each one playable on the page. */
export function Chapters() {
	return (
		<section id="features" className="px-5 pt-28 md:px-8 md:pt-40">
			<div className="mx-auto max-w-[1120px]">
				<SectionTitle title="Everything a good demo needs, done for you.">
					Record once. ScreenMint takes care of the zooms, the cursor and the framing, and you can
					fine-tune any of it afterwards.
				</SectionTitle>

				<div id="auto-zoom" className="mt-20 md:mt-24">
					<FeatureHead title="Zooms that follow your clicks.">
						While you record, ScreenMint notes where you click. In the editor, those moments become
						smooth zooms with a soft motion blur, and you can move, resize or remove each one.
					</FeatureHead>
					<div className="mt-10">
						<ZoomStudio />
					</div>
				</div>

				<div id="cursor" className="mt-28 md:mt-36">
					<FeatureHead title="A cursor people can actually follow.">
						Raw recordings make the pointer jitter and jump. ScreenMint cleans up its path so
						viewers never lose it.
					</FeatureHead>
					<div className="mt-10">
						<CursorStudio />
					</div>
				</div>

				<div id="backgrounds" className="mt-28 md:mt-36">
					<FeatureHead title="Make every recording look like yours.">
						Set your recording on a wallpaper, then tune the padding, the corners and the shadow
						until it fits.
					</FeatureHead>
					<div className="mt-10">
						<BackgroundStudio />
					</div>
				</div>
			</div>
		</section>
	);
}
