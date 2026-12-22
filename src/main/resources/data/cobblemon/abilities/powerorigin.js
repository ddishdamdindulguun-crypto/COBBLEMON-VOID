{
	name: "Power Origin",
	num: 9152,
	rating: 5,
	// Forces every Pokemon on the field that can Mega Evolve to do so on switch-in.
	onStart(pokemon) {
		for (const p of this.getAllActive()) {
			if (p.fainted || !p.canMegaEvo) continue;
			if (this.actions.runMegaEvo(p)) this.add('-activate', pokemon, 'ability: Power Origin');
		}
	},
}
