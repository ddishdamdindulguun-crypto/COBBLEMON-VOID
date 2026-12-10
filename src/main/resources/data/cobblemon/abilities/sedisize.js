{
	name: "Sedi-Size",
	num: 9127,
	rating: 3,
	onStart(pokemon) {
		for (const foe of pokemon.foes()) {
			if (foe.heightm > pokemon.heightm) {
				this.boost({atk: 1}, pokemon);
				return;
			}
		}
	},
}
