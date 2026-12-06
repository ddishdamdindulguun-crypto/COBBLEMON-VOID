{
	num: 9021,
	name: "Lithify",
	accuracy: 100, basePower: 0, category: "Status", pp: 5, priority: 0,
	flags: {protect: 1, reflectable: 1, mirror: 1, metronome: 1, recharge: 1},
	onHit(target, source) {
		target.setType('Rock');
		target.trySetStatus('par', source);
	},
	self: {volatileStatus: 'mustrecharge'},
	target: "normal", type: "Electric",
	contestType: "Cool",
}
