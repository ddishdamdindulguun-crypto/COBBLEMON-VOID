{
	name: "Sedi-Found",
	num: 9153,
	rating: 3,
	onStart(pokemon) {
		for (const p of pokemon.side.pokemon) {
			if (p !== pokemon && !p.fainted && this.toID(p.species.baseSpecies) === 'sedibeetle') {
				this.boost({atk: 1, spa: 1, spe: 1}, pokemon);
				return;
			}
		}
	},
}
