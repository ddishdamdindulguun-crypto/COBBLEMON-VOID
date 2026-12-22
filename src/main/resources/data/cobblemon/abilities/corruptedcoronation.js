{
	name: "Corrupted Coronation",
	num: 9155,
	rating: 4,
	// Every turn gains a random Corrupted effect.
	onResidualOrder: 28,
	onResidual(pokemon) {
		const roll = this.random(4);
		if (roll === 0) {
			this.boost({evasion: 1}, pokemon, pokemon, this.effect);
		} else if (roll === 1) {
			this.boost({atk: 1, def: 1, spa: 1, spd: 1, spe: -2}, pokemon, pokemon, this.effect);
		} else if (roll === 2) {
			const foe = pokemon.foes().find(p => !p.fainted);
			if (foe) foe.addVolatile('trapped', pokemon, this.effect, 'trapper');
		} else {
			this.heal(pokemon.baseMaxhp / 8, pokemon, pokemon);
		}
	},
}
