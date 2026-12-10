{
	name: "Handout",
	num: 9114,
	rating: 3,
	onResidualOrder: 5,
	onResidualSubOrder: 4,
	onResidual(pokemon) {
		for (const p of this.getAllActive()) {
			if (!p.fainted) this.heal(p.baseMaxhp / 16, p, pokemon);
		}
	},
}
