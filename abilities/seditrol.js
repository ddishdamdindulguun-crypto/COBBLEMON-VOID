{
	name: "Sedi-Trol",
	num: 9131,
	rating: 3,
	onSourceDamagingHit(damage, target, source, move) {
		target.addVolatile('taunt', source);
	},
}
