import { MotionConfig } from "motion/react";
import { type ReactNode, useMemo, useState } from "react";
import { PauseContext } from "../lib/play";

/** One switch for every animation on the page. Pausing it acts like asking for reduced motion. */
export function MotionRoot({ children }: { children: ReactNode }) {
	const [paused, setPaused] = useState(false);
	const value = useMemo(() => ({ paused, toggle: () => setPaused((p) => !p) }), [paused]);
	return (
		<PauseContext.Provider value={value}>
			<MotionConfig reducedMotion={paused ? "always" : "user"}>{children}</MotionConfig>
		</PauseContext.Provider>
	);
}
