{
	num: 9016,
	name: "Potion Prowess",
	accuracy: 100, basePower: 50, category: "Special", pp: 10, priority: 0,
	flags: {protect: 1, mirror: 1, metronome: 1},
	basePowerCallback(pokemon, target, move) {
		if (pokemon.getItem().isBerry) return move.basePower * 2;
		return move.basePower;
	},
	onModifyMove(move, pokemon) {
		if (pokemon.getItem().isBerry) {
			move.drain = [1, 3];
			move.potionBerry = true;
		}
	},
	onAfterMoveSecondarySelf(source, target, move) {
		if (move.potionBerry) source.setItem('');
	},
	target: "normal", type: "Fairy",
	contestType: "Cool",
}
