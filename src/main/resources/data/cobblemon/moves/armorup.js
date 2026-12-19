{
	num: 9041,
	name: "Armor Up!",
	accuracy: true, basePower: 0, category: "Status", pp: 10, priority: 0,
	flags: {snatch: 1, metronome: 1},
	boosts: {def: 2, spd: 2, spe: -1},
	// Dorsquire and Quipquatic become Water/Steel while armored.
	onHit(target, source) {
		const id = this.toID(source.species.baseSpecies);
		if (id === 'dorsquire' || id === 'quipquatic') {
			if (source.setType(['Water', 'Steel'])) this.add('-start', source, 'typechange', 'Water/Steel', '[from] move: Armor Up!');
		}
	},
	target: "self", type: "Steel",
	contestType: "Cool",
}
