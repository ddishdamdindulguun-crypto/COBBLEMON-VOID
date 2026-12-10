{
	name: "Grave Counter",
	num: 9139,
	rating: 3,
	onTryHit(target, source, move) {
		if (target === source || !['Fighting', 'Ground', 'Normal'].includes(move.type)) return;
		if (!target.runImmunity(move.type)) {
			this.damage(Math.max(1, Math.floor(source.maxhp / 4)), source, target);
		}
	},
}
