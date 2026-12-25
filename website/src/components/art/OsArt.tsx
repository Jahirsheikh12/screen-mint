const LINE = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;
const mark = (x: number, y: number, size = 44) => (
	<image href="/images/screenmint-180.png" x={x} y={y} width={size} height={size} />
);

/** What installing looks like on each system: drag to Applications, run the setup, launch the file. */
export function OsArt({ os }: { os: "mac" | "windows" | "linux" }) {
	return (
		<svg viewBox="0 0 240 132" className="w-full" aria-hidden="true">
			<rect x="1" y="1" width="238" height="130" rx={os === "windows" ? 7 : 13} fill="#26262a" />
			<path d="M1 26h238" stroke="#18181a" strokeWidth="2" />
			{os === "mac" ? (
				<>
					<g fill="#55565c">
						<circle cx="17" cy="14" r="4" />
						<circle cx="31" cy="14" r="4" />
						<circle cx="45" cy="14" r="4" />
					</g>
					<path
						d="M104 78h30m-9-9 9 9-9 9"
						stroke="#77787f"
						strokeWidth="3.5"
						strokeDasharray="1 7"
						{...LINE}
					/>
					<path
						d="M156 60a7 7 0 0 1 7-7h13l6 7h21a7 7 0 0 1 7 7v32a7 7 0 0 1-7 7h-40a7 7 0 0 1-7-7Z"
						fill="#5d8fc7"
					/>
					<path d="M156 70h54v29a7 7 0 0 1-7 7h-40a7 7 0 0 1-7-7Z" fill="#7fb0e6" />
					<path d="m183 77-9 20m9-20 9 20m-20-7h22" stroke="#3b6ba1" strokeWidth="3.5" {...LINE} />
					<g className="loop loop-install">{mark(38, 56)}</g>
				</>
			) : null}
			{os === "windows" ? (
				<>
					<path
						d="M180 14h9M200 9.5h9v9h-9ZM220 9.5l9 9m0-9-9 9"
						stroke="#8b8c93"
						strokeWidth="1.8"
						{...LINE}
					/>
					{mark(22, 44, 52)}
					<rect x="90" y="50" width="86" height="8" rx="4" fill="#d8d8dc" />
					<rect x="90" y="66" width="122" height="6" rx="3" fill="#55565c" />
					<rect x="90" y="84" width="128" height="8" rx="4" fill="#3a3a3f" />
					<rect
						className="loop loop-progress"
						x="90"
						y="84"
						width="128"
						height="8"
						rx="4"
						fill="#ffb21a"
					/>
					<rect x="170" y="104" width="48" height="16" rx="4" fill="#3a3a3f" />
				</>
			) : null}
			{os === "linux" ? (
				<>
					<path d="m218 9 9 9m0-9-9 9" stroke="#8b8c93" strokeWidth="1.8" {...LINE} />
					<circle cx="222.5" cy="13.5" r="9" fill="none" stroke="#55565c" strokeWidth="1.5" />
					<path d="m18 44 7 6-7 6" stroke="#ffb21a" strokeWidth="3" {...LINE} />
					<rect x="34" y="47" width="70" height="6" rx="3" fill="#d8d8dc" />
					<rect x="18" y="68" width="98" height="6" rx="3" fill="#55565c" />
					<rect x="18" y="84" width="76" height="6" rx="3" fill="#55565c" />
					<rect
						className="loop loop-caret"
						x="18"
						y="100"
						width="9"
						height="13"
						rx="2"
						fill="#d8d8dc"
					/>
					<g className="loop loop-launch">
						<rect x="138" y="42" width="84" height="74" rx="14" fill="#38383d" />
						{mark(156, 55, 48)}
					</g>
				</>
			) : null}
		</svg>
	);
}
