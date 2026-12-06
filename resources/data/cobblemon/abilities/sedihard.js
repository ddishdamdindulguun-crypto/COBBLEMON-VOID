{
	name: "Sedi-Hard",
	num: 9120,
	rating: 3,
	onBasePowerPriority: 19,
	onBasePower(basePower, attacker, defender, move) {
		if (move.type === 'Rock') return this.chainModify(1.2);
	},
}
