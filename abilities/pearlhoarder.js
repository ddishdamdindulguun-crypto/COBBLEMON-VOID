{
	name: "Pearl Hoarder",
	num: 9140,
	rating: 3,
	onModifyDef(def, pokemon) {
		if (pokemon.item === 'pearl') return def + 10;
		if (pokemon.item === 'bigpearl') return def + 30;
	},
}
