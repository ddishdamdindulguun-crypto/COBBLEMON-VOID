{
	name: "Sedi-Duo",
	num: 9154,
	rating: 4,
	// The rider and the steed attack one after the other; the steed hits for 50% damage.
	onModifyMove(move) {
		if (move.category !== 'Status' && !move.multihit && !move.selfdestruct) {
			move.multihit = 2;
			move.multihitType = 'sediduo';
		}
	},
	onBasePower(basePower, pokemon, target, move) {
		if (move.multihitType === 'sediduo' && move.hit === 2) return this.chainModify(0.5);
	},
}
