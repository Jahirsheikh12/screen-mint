import { useId } from "react";

/** Stylised evening ridge line: the picture inside the illustrated recordings. 760 × 380. */
export function Landscape() {
	return (
		<g>
			<rect width="760" height="380" fill="#f4b65c" />
			<path d="M0 150Q190 118 380 140T760 128V380H0Z" fill="#f8c97d" />
			<path d="M0 196Q210 172 400 190T760 176V380H0Z" fill="#fbdca3" />
			<circle cx="548" cy="138" r="46" fill="#fff3d2" />
			{/* Clouds */}
			<path
				d="M96 88h92a15 15 0 0 0 0-30 13 13 0 0 0-8 2 25 25 0 0 0-46-5 18 18 0 0 0-29 9 12 12 0 0 0-9 24Z"
				fill="#fde9c4"
				opacity=".85"
			/>
			<path
				d="M626 78h66a11 11 0 0 0 0-22 18 18 0 0 0-33-5 13 13 0 0 0-22 7 10 10 0 0 0-11 20Z"
				fill="#fde9c4"
				opacity=".7"
			/>
			{/* Far range with snow */}
			<path
				d="M0 246 86 172l52 40 92-108 78 86 44-34 88 82 74-66 72 58 66-46 108 72v124H0Z"
				fill="#8fb5a1"
			/>
			<path d="m230 104-34 40 18-6 14 14 16-16 20 6Z" fill="#fff8e6" />
			<path d="m352 156-20 15 14 1 10 7 13-7Z" fill="#fff8e6" opacity=".85" />
			{/* Middle and near ridges */}
			<path d="M0 282 102 220l84 48 104-66 96 62 84-40 110 56 86-42 94 44v98H0Z" fill="#4d8a74" />
			<path d="M290 202 194 263l58-14 38 18 42-20 54 17Z" fill="#5f9d85" />
			<path d="M0 312q130-52 262-14t244-10q138-34 254 16v76H0Z" fill="#28604f" />
			{/* Lake */}
			<path d="M286 326q104-22 226-4 74 12 30 28-106 26-240 10-66-14-16-34Z" fill="#f6c778" />
			<path
				d="M356 334h112M330 346h76M432 350h64"
				stroke="#fff3d2"
				strokeWidth="3"
				strokeLinecap="round"
				opacity=".8"
			/>
			{/* Foreground */}
			<path d="M0 340q92-34 196 4t184 30v6H0Z" fill="#153f35" />
			<path d="M760 326q-104-20-188 20t-172 30v4h360Z" fill="#153f35" />
			<g fill="#0e2f28">
				<path d="m62 262-24 42h12l-18 32h60l-18-32h12Zm-3 74h6v14h-6Z" />
				<path d="m112 288-18 32h9l-13 24h44l-13-24h9Zm-2 56h5v12h-5Z" />
				<path d="m664 250-26 46h13l-20 36h66l-20-36h13Zm-3 82h7v14h-7Z" />
				<path d="m716 276-20 35h10l-15 27h50l-15-27h10Zm-3 62h6v12h-6Z" />
				<path d="m618 292-16 28h8l-12 22h40l-12-22h8Zm-2 50h4v10h-4Z" />
			</g>
			{/* Tent */}
			<path d="m208 312-42 44h84Z" fill="#ffb21a" />
			<path d="m208 312-13 44h26Z" fill="#7a3d06" />
			<path d="m208 312 42 44h22Z" fill="#d98a0b" />
		</g>
	);
}

const TRAILS = ["#8fb5a1", "#f4b65c", "#4d8a74", "#e58f5b"];

/** An illustrated trail app, the thing being recorded in every demo on the page. 960 × 600. */
export function Scene({ className }: { className?: string }) {
	const id = useId();
	return (
		<svg viewBox="0 0 960 600" className={className} aria-hidden="true" focusable="false">
			<defs>
				<clipPath id={`${id}p`}>
					<rect x="220" y="72" width="716" height="352" rx="14" />
				</clipPath>
			</defs>
			<rect width="960" height="600" fill="#fbf9f4" />
			{/* Sidebar */}
			<rect width="196" height="600" fill="#f0ece2" />
			<g fill="#cfc8b8">
				<circle cx="24" cy="26" r="6" />
				<circle cx="44" cy="26" r="6" />
				<circle cx="64" cy="26" r="6" />
			</g>
			<rect x="16" y="54" width="164" height="30" rx="8" fill="#fff" />
			<circle cx="34" cy="69" r="5" fill="none" stroke="#a49c8a" strokeWidth="2" />
			<path d="m38 73 4 4" stroke="#a49c8a" strokeWidth="2" strokeLinecap="round" />
			<text x="52" y="74" fontSize="13" fill="#8d8573">
				Find a trail
			</text>
			{["Pine Ridge", "Amber Lake", "Fern Valley", "North Pass"].map((name, i) => (
				<g key={name} transform={`translate(12 ${106 + i * 62})`}>
					{i === 0 ? <rect width="172" height="54" rx="10" fill="#fff" /> : null}
					<rect x="8" y="8" width="38" height="38" rx="8" fill={TRAILS[i]} />
					<path d="m12 42 12-17 8 9 5-6 7 14Z" fill="#1d4d40" opacity=".75" />
					<text x="56" y="25" fontSize="13.5" fontWeight="600" fill="#26312d">
						{name}
					</text>
					<text x="56" y="42" fontSize="11.5" fill="#7d7768">
						{["12.4 km", "6.8 km", "9.1 km", "15.7 km"][i]}
					</text>
				</g>
			))}
			{/* Title bar */}
			<text x="220" y="45" fontSize="22" fontWeight="600" fill="#26312d">
				Pine Ridge
			</text>
			<rect x="764" y="22" width="76" height="34" rx="9" fill="#efebe1" />
			<text x="802" y="44" fontSize="13.5" fontWeight="600" fill="#4b554f" textAnchor="middle">
				Edit
			</text>
			<rect x="850" y="22" width="86" height="34" rx="9" fill="#1d4d40" />
			<text x="893" y="44" fontSize="13.5" fontWeight="600" fill="#fff" textAnchor="middle">
				Share
			</text>
			{/* Picture */}
			<g clipPath={`url(#${id}p)`}>
				<svg
					x="220"
					y="72"
					width="716"
					height="352"
					viewBox="0 0 760 380"
					preserveAspectRatio="xMidYMid slice"
				>
					<Landscape />
				</svg>
				<path
					d="M300 392q60-50 118-46t84-70 74-54 66 26"
					fill="none"
					stroke="#fff"
					strokeWidth="4"
					strokeLinecap="round"
					strokeDasharray="2 10"
				/>
				<circle cx="642" cy="248" r="9" fill="#fff" stroke="#1d4d40" strokeWidth="5" />
			</g>
			{/* Stats and elevation profile */}
			{[
				["Distance", "12.4 km"],
				["Climb", "640 m"],
				["Time", "3 h 50"],
			].map(([label, value], i) => (
				<g key={label} transform={`translate(${220 + i * 104} 452)`}>
					<text fontSize="12" fill="#7d7768" y="10">
						{label}
					</text>
					<text fontSize="20" fontWeight="600" fill="#26312d" y="36">
						{value}
					</text>
				</g>
			))}
			<g transform="translate(540 440)">
				<rect width="396" height="136" rx="14" fill="#f0ece2" />
				<text x="18" y="28" fontSize="12.5" fontWeight="600" fill="#4b554f">
					Elevation
				</text>
				<path
					d="M18 116c38-8 50-34 86-36s44 14 74-4 46-40 78-34 48 34 70 36 38-10 52-14v52Z"
					fill="#8fb5a1"
				/>
				<path
					d="M18 116c38-8 50-34 86-36s44 14 74-4 46-40 78-34 48 34 70 36 38-10 52-14"
					fill="none"
					stroke="#1d4d40"
					strokeWidth="3"
					strokeLinecap="round"
				/>
				<circle cx="256" cy="42" r="6" fill="#ffb21a" stroke="#1d4d40" strokeWidth="3" />
			</g>
			<rect x="220" y="512" width="138" height="40" rx="10" fill="#ffb21a" />
			<text x="289" y="537" fontSize="14" fontWeight="600" fill="#26312d" textAnchor="middle">
				Start walk
			</text>
			<rect x="368" y="512" width="138" height="40" rx="10" fill="#efebe1" />
			<text x="437" y="537" fontSize="14" fontWeight="600" fill="#4b554f" textAnchor="middle">
				Save offline
			</text>
		</svg>
	);
}

/** The macOS-style pointer used in every demo; its tip sits at the element's top left. */
export function Pointer({ className = "h-6 w-6" }: { className?: string }) {
	return (
		<svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
			<path
				d="M1.5 1.2v17.6l4.6-4.2 2.9 6.7 3.3-1.4-2.9-6.6h6.3Z"
				fill="#111"
				stroke="#fff"
				strokeWidth="1.6"
				strokeLinejoin="round"
			/>
		</svg>
	);
}
