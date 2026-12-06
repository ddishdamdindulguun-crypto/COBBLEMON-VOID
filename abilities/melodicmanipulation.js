{
	name: "Melodic Manipulation",
	num: 9132,
	rating: 3,
	onSourceDamagingHit(damage, target, source, move) {
		if (move.flags['sound'] && this.randomChance(1, 2)) {
			target.addVolatile('attract', source);
		}
	},
}
