{
	num: 9018,
	name: "Roostruption",
	accuracy: 100, basePower: 0, category: "Special", pp: 10, priority: 0,
	flags: {protect: 1, mirror: 1, metronome: 1},
	basePowerCallback(pokemon) {
		return Math.max(10, Math.floor(150 * (1 - pokemon.hp / pokemon.maxhp)));
	},
	target: "normal", type: "Psychic",
	contestType: "Cool",
}
