{
	num: 9039,
	name: "De-Construct",
	accuracy: 90, basePower: 100, category: "Special", pp: 5, priority: 0,
	flags: {protect: 1, mirror: 1, metronome: 1, recharge: 1},
	secondary: {
		chance: 25,
		onHit(target) { target.setType('???'); },
	},
	self: {volatileStatus: 'mustrecharge'},
	target: "normal", type: "Cosmic",
	contestType: "Cool",
}
