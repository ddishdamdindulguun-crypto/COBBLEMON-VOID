{
	num: 9033,
	name: "Sedi-Cover",
	accuracy: true, basePower: 0, category: "Status", pp: 5, priority: 0,
	flags: {metronome: 1, recharge: 1, heal: 1},
	onHit(target) { this.heal(target.maxhp, target); },
	self: {volatileStatus: 'mustrecharge'},
	target: "normal", type: "Grass",
	contestType: "Cool",
}
