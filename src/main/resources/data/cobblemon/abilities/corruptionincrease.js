{
	name: "Corruption Increase",
	num: 9117,
	rating: 3,
	onStart(pokemon) { pokemon.m.ciDone = false; },
	onResidualOrder: 28,
	onResidualSubOrder: 2,
	onResidual(pokemon) {
		if (pokemon.activeTurns && !pokemon.m.ciDone) {
			pokemon.m.ciDone = true;
			this.boost({spe: -2, atk: 1, def: 1, spa: 1, spd: 1}, pokemon);
		}
	},
}
