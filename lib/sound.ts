import { play, unlock, type BuiltinCue } from "@anaarsonist/ruido";

export function playSound(cue: BuiltinCue, emphasis: "subtle" | "normal" = "subtle") {
	// Resuming audio after idle can take longer than play's 300 ms timeout.
	void unlock().then((ready) => {
		if (ready) play(cue, { emphasis, volume: 0.3 });
	});
}
