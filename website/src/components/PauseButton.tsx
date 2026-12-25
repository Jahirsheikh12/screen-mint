import { Pause, Play } from "lucide-react";
import { useMotionPause } from "../lib/play";

/** Stops or restarts everything that moves by itself. Hidden when the system already asks for less motion. */
export function PauseButton() {
	const { paused, toggle } = useMotionPause();
	const Icon = paused ? Play : Pause;
	const label = paused ? "Play page animations" : "Pause page animations";
	return (
		<button
			type="button"
			onClick={toggle}
			aria-label={label}
			title={label}
			className="flex h-11 w-11 items-center justify-center rounded-[8px] text-white/65 transition-colors hover:bg-white/[0.06] hover:text-white motion-reduce:hidden md:h-9 md:w-9"
		>
			<Icon className="h-4 w-4 fill-current" strokeWidth={1.5} />
		</button>
	);
}
