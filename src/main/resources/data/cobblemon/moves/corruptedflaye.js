{
	num: 9024,
	name: "Corrupted Flaye",
	accuracy: 100, basePower: 0, category: "Special", pp: 10, priority: 0,
	flags: {protect: 1, mirror: 1, metronome: 1},
	basePowerCallback(pokemon, target) {
		const spa = target.getStat('spa', false, true);
		return Math.max(40, Math.min(140, Math.floor(spa * 0.7)));
	},
	target: "normal", type: "Cosmic",
	contestType: "Cool",
}
