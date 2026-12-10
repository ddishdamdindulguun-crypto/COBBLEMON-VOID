{
	name: "Void",
	num: 9154,
	rating: 3,
	onStart(pokemon) { pokemon.m.voidUsed = false; },
	onTryHit(target, source, move) {
		const id = this.toID(source.species.baseSpecies);
		if (move.type === 'Cosmic' || id.startsWith('corrupt')) {
			this.add('-immune', target, '[from] ability: Void');
			return null;
		}
	},
	onAnyFaint(target) {
		const holder = this.effectState.target;
		if (this.toID(target.species.baseSpecies).startsWith('corrupt')) {
			this.boost({atk: 1, def: 1, spa: 1, spd: 1, spe: 1}, holder);
		}
	},
	onModifyDef(def, pokemon) {
		let n = 0;
		for (const p of pokemon.side.pokemon) {
			if (!p.fainted && this.toID(p.species.baseSpecies).startsWith('corrupt')) n++;
		}
		return def + 10 * n;
	},
	onModifyMove(move, pokemon) {
		if (!pokemon.m.voidUsed && move.category !== 'Status') {
			pokemon.m.voidUsed = true;
			pokemon.addType(move.type);
		}
	},
}
