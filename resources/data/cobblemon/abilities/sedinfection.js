{
	name: "Sedi-nfection",
	num: 9126,
	rating: 3,
	onAnyEatItem(item, pokemon) {
		const holder = this.effectState.target;
		if (!pokemon || pokemon === holder || pokemon.isAlly(holder)) return;
		pokemon.trySetStatus('psn', holder);
	},
}
