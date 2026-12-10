{
	name: "Corrupted Cowardice",
	num: 9151,
	rating: 3,
	onDamagingHit(damage, target, source, move) {
		if (target.getMoveHitData(move).typeMod > 0 && target.side.pokemonLeft > 1) {
			this.add('-activate', target, 'ability: Corrupted Cowardice');
			target.switchFlag = true;
		}
	},
}
