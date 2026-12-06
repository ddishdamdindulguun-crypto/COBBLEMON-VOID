{
	name: "Amalgamation",
	num: 9135,
	rating: 3,
	onModifySTAB(stab, source, target, move) {
		if (['Grass', 'Fire', 'Water'].includes(move.type) && stab === 1) return 1.5;
	},
}
