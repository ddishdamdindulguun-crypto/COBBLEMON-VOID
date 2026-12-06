{
	name: "Corrupted Constraint",
	num: 9116,
	rating: 3,
	onSourceDamagingHit(damage, target, source, move) {
		if (this.checkMoveMakesContact(move, target, source)) {
			target.addVolatile('trapped', source, move, 'trapper');
		}
	},
}
