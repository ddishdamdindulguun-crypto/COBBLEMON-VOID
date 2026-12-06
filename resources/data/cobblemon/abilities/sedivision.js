{
	name: "Sedi-Vision",
	num: 9122,
	rating: 3,
	onStart(pokemon) { pokemon.m.visionDone = false; },
	onDamagingHit(damage, target, source, move) {
		if (target.m.visionDone) return;
		target.m.visionDone = true;
		this.boost(move.category === 'Physical' ? {def: 1} : {spd: 1}, target);
	},
}
