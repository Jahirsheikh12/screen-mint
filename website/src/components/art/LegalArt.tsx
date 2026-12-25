import { usePlay } from "../../lib/play";
import type { FundingPage } from "../../lib/sponsors";
import { PrivateArt } from "../Bento";

const LINE = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** An agreement being signed. */
function TermsArt() {
	return (
		<svg viewBox="0 0 320 200" className="w-full" aria-hidden="true">
			<rect
				x="98"
				y="8"
				width="142"
				height="180"
				rx="12"
				fill="#38383d"
				transform="rotate(5 169 98)"
			/>
			<rect x="88" y="10" width="142" height="180" rx="12" fill="#fbf9f4" />
			<rect x="108" y="32" width="64" height="10" rx="5" fill="#26312d" />
			{[56, 70, 84, 104, 118].map((y, i) => (
				<rect
					key={y}
					x="108"
					y={y}
					width={[102, 94, 70, 102, 58][i]}
					height="6"
					rx="3"
					fill="#cfc8b8"
				/>
			))}
			<path d="M108 170h86" stroke="#cfc8b8" strokeWidth="2.5" strokeLinecap="round" />
			<path
				className="loop loop-draw"
				pathLength="1"
				d="M110 162c10-26 20-26 16-6s10 6 16-6 8 14 16 4 12-10 20 2 10 0 18-4"
				stroke="#1d4d40"
				strokeWidth="4"
				{...LINE}
			/>
			<g transform="translate(200 158) rotate(-42)">
				<path d="M0 0 14-8h62a5 5 0 0 1 5 5v6a5 5 0 0 1-5 5H14Z" fill="#ffb21a" />
				<path d="M0 0 14-8V8Z" fill="#fff3d2" />
				<path d="M0 0 6-3.4v6.8Z" fill="#121212" />
			</g>
		</svg>
	);
}

/** A coin on its way back. */
function RefundArt() {
	return (
		<svg viewBox="0 0 320 200" className="w-full" aria-hidden="true">
			<rect x="44" y="60" width="150" height="104" rx="14" fill="#38383d" />
			<rect x="36" y="52" width="150" height="104" rx="14" fill="#fbf9f4" />
			<path d="M36 76h150v20H36Z" fill="#26312d" />
			<rect x="52" y="114" width="46" height="8" rx="4" fill="#cfc8b8" />
			<rect x="52" y="130" width="72" height="8" rx="4" fill="#cfc8b8" />
			<path
				className="loop loop-draw"
				pathLength="1"
				d="M264 84C250 34 180 14 134 34m18-20-20 19 24 14"
				stroke="#8fb5a1"
				strokeWidth="6"
				{...LINE}
			/>
			<g className="loop loop-coin">
				<circle cx="232" cy="136" r="44" fill="#d98a0b" />
				<circle cx="228" cy="132" r="44" fill="#ffb21a" />
				<circle cx="228" cy="132" r="33" fill="none" stroke="#d98a0b" strokeWidth="3" />
				<path
					d="M240 119c-4-6-24-7-24 3 0 11 25 6 25 18 0 11-21 10-26 2m13-29v38"
					stroke="#7a3d06"
					strokeWidth="5"
					{...LINE}
				/>
			</g>
		</svg>
	);
}

/** A question going out and an answer coming back. */
function SupportArt() {
	return (
		<svg viewBox="0 0 320 200" className="w-full" aria-hidden="true">
			<path d="M52 84h176v84a14 14 0 0 1-14 14H66a14 14 0 0 1-14-14Z" fill="#c9c1ae" />
			<g className="loop loop-letter">
				<rect x="72" y="40" width="136" height="110" rx="9" fill="#fff" />
				<rect x="90" y="60" width="60" height="9" rx="4.5" fill="#26312d" />
				<rect x="90" y="80" width="98" height="6" rx="3" fill="#cfc8b8" />
				<rect x="90" y="94" width="78" height="6" rx="3" fill="#cfc8b8" />
			</g>
			<path d="m52 86 88 58 88-58v82a14 14 0 0 1-14 14H66a14 14 0 0 1-14-14Z" fill="#fbf9f4" />
			<path d="m56 178 62-48m106 48-62-48" stroke="#c9c1ae" strokeWidth="4" strokeLinecap="round" />
			<g className="loop loop-pop">
				<path
					d="M222 18h62a14 14 0 0 1 14 14v26a14 14 0 0 1-14 14h-36l-16 14V72h-10a14 14 0 0 1-14-14V32a14 14 0 0 1 14-14Z"
					fill="#ffb21a"
				/>
				<g fill="#121212">
					<circle cx="234" cy="45" r="5" />
					<circle cx="253" cy="45" r="5" />
					<circle cx="272" cy="45" r="5" />
				</g>
			</g>
		</svg>
	);
}

const ART: Record<FundingPage, () => React.JSX.Element> = {
	terms: TermsArt,
	privacy: PrivateArt,
	refund: RefundArt,
	support: SupportArt,
};

export function LegalArt({ page }: { page: FundingPage }) {
	const [ref, playing] = usePlay();
	const Art = ART[page];
	return (
		<div ref={ref} data-play={playing} className="mx-auto w-full max-w-[340px]">
			<Art />
		</div>
	);
}
