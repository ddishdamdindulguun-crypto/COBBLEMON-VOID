{
	name: "Blight Breath",
	num: 9134,
	rating: 3,
	onStart(pokemon) {
		for (const p of this.getAllActive()) {
			if (p !== pokemon && !p.fainted && p.hasType('Grass')) {
				this.boost({atk: -1, def: -1}, p, pokemon, null, true);
			}
		}
	},
}
