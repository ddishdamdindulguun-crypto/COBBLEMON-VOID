{
	num: 9036,
	name: "Sedi-Form",
	accuracy: 100, basePower: 10, category: "Physical", pp: 15, priority: 0,
	flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
	basePowerCallback(pokemon, target, move) {
		const n = pokemon.m.sediformUses || 0;
		pokemon.m.sediformUses = n + 1;
		return 10 + 10 * n;
	},
	target: "normal", type: "Rock",
	contestType: "Cool",
}
