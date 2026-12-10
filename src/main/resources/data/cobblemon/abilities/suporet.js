{
	name: "Suporet",
	num: 9137,
	rating: 3,
	onStart(pokemon) {
		const stoneHat = ['cawnndore', 'pandore', 'finroar'];
		for (const p of this.getAllActive()) {
			if (p === pokemon || p.fainted) continue;
			if (stoneHat.includes(this.toID(p.species.baseSpecies))) {
				const mine = this.toID(pokemon.species.baseSpecies);
				this.boost(mine === 'pandore' ? {def: 1} : {atk: 1}, pokemon);
				return;
			}
		}
	},
}
