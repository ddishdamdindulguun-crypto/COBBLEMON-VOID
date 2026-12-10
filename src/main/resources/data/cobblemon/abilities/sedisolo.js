{
	name: "Sedi-Solo",
	num: 9128,
	rating: 3,
	onStart(pokemon) {
		if (pokemon.side.pokemonLeft === 1 && pokemon.foes().length > 1) {
			this.boost({atk: 1, def: 1, spa: 1, spd: 1, spe: 1}, pokemon);
		}
	},
}
