{
	name: "Surprise",
	num: 9110,
	rating: 3,
	onStart(pokemon) { pokemon.m.surpriseReady = true; },
	onModifyPriority(priority, pokemon, target, move) {
		if (pokemon.m.surpriseReady && move) return priority + 1;
	},
	onBeforeMove(pokemon) { pokemon.m.surpriseReady = false; },
}
