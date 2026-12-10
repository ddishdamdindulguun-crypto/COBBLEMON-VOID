{
	name: "Worm Warp",
	num: 9133,
	rating: 3,
	onStart(pokemon) {
		if (this.turn > 0 && !pokemon.m.wormWarped) {
			pokemon.m.wormWarped = true;
			pokemon.addVolatile('protect');
		}
	},
}
