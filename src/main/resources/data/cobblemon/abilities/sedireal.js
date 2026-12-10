{
	name: "Sedi-Real",
	num: 9123,
	rating: 3,
	onStart(pokemon) {
		for (const foe of pokemon.foes()) {
			if (foe.weightkg > pokemon.weightkg) {
				this.boost({spe: 1, evasion: 1}, pokemon);
				return;
			}
		}
	},
}
