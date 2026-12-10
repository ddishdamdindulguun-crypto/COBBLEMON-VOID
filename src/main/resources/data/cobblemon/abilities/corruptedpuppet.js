{
	name: "Corrupted Puppet",
	num: 9119,
	rating: 3,
	onStart(pokemon) {
		if (pokemon.volatiles['substitute']) return;
		const hp = pokemon.hp;
		pokemon.addVolatile('substitute');
		if (pokemon.volatiles['substitute']) {
			pokemon.hp = hp;
			pokemon.volatiles['substitute'].hp = pokemon.maxhp;
		}
	},
}
