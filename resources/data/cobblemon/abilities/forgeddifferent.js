{
	name: "Forged Different",
	num: 9111,
	rating: 3,
	onTryBoost(boost, target, source, effect) {
		if (effect.name === 'Intimidate' && boost.atk) {
			delete boost.atk;
			this.add('-fail', target, 'unboost', 'Attack', '[from] ability: Forged Different', '[of] ' + target);
		}
	},
	onStart(pokemon) {
		let activated = false;
		for (const other of this.getAllActive()) {
			if (other === pokemon || other.fainted) continue;
			if (!activated) { this.add('-ability', pokemon, 'Forged Different', 'boost'); activated = true; }
			if (other.volatiles['substitute']) {
				this.add('-immune', other);
			} else {
				this.boost({atk: -1}, other, pokemon, null, true);
			}
		}
	},
}
