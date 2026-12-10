{
	name: "Shell Shocked",
	num: 9152,
	rating: 3,
	onFoeSwitchIn(pokemon) {
		const holder = this.effectState.target;
		if (this.turn < 1 || holder.fainted || holder.hp <= 0) return;
		this.add('-activate', holder, 'ability: Shell Shocked');
		this.actions.useMove('spark', holder, {target: pokemon});
	},
}
