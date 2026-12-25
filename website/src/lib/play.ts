import { animate, type MotionValue, useInView, useReducedMotionConfig } from "motion/react";
import { createContext, useContext, useEffect, useRef, useState } from "react";

/** The page-wide pause switch; MotionRoot provides it. */
export const PauseContext = createContext<{ paused: boolean; toggle?: () => void }>({
	paused: false,
});

export const useMotionPause = () => useContext(PauseContext);

/**
 * True when motion is paused or reduced. Always false on the first render, so the client's first
 * markup matches the pre-rendered page.
 */
export function useStill() {
	const reduced = useReducedMotionConfig();
	const [still, setStill] = useState(false);
	useEffect(() => setStill(!!reduced), [reduced]);
	return still;
}

/**
 * Whether a looping figure may run: only on screen, never when motion is paused or reduced.
 * Put the result on `data-play` too, which starts and freezes the CSS loops in index.css.
 */
export function usePlay<T extends Element = HTMLDivElement>() {
	const ref = useRef<T>(null);
	const inView = useInView(ref, { margin: "-80px" });
	const still = useStill();
	return [ref, inView && !still] as const;
}

/** Eases a motion value to a target, or sets it at once when motion is off. */
export function useGlide(value: MotionValue<number>, target: number) {
	const still = useStill();
	useEffect(() => {
		if (still) {
			value.set(target);
			return;
		}
		const controls = animate(value, target, { type: "spring", stiffness: 110, damping: 21 });
		return () => controls.stop();
	}, [value, target, still]);
}
