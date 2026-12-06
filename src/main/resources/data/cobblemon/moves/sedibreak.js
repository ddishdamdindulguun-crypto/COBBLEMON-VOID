{
	num: 9034,
	name: "Sedi-Break",
	accuracy: 100, basePower: 50, category: "Physical", pp: 10, priority: 0,
	flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
	onModifyMove(move, pokemon, target) {
		if (target) {
			const id = this.toID(target.species.baseSpecies);
			if (id.startsWith('sedi') || id === 'sedruid' || id.endsWith('sedimental')) {
				move.ohko = true;
			}
		}
	},
	target: "normal", type: "Rock",
	contestType: "Cool",
}
