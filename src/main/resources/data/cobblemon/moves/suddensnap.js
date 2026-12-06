{
	num: 9012,
	name: "Sudden Snap",
	accuracy: 100, basePower: 60, category: "Physical", pp: 15, priority: 0,
	flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
	basePowerCallback(pokemon, target, move) {
		const last = pokemon.lastMove;
		if (!last || last.category === 'Status') return move.basePower * 2;
		return move.basePower;
	},
	target: "normal", type: "Grass",
	contestType: "Cool",
}
