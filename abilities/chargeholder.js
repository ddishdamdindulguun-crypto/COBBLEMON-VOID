{
	name: "Charge Holder",
	num: 9113,
	rating: 3,
	onStart(pokemon) { pokemon.m.chargeUsed = false; },
	onBasePowerPriority: 23,
	onBasePower(basePower, attacker, defender, move) {
		if (move.type === 'Electric' && !attacker.m.chargeUsed) {
			this.debug('Charge Holder boost');
			return this.chainModify(1.5);
		}
	},
	onAfterMoveSecondarySelf(source, target, move) {
		if (move && move.type === 'Electric') source.m.chargeUsed = true;
	},
}
