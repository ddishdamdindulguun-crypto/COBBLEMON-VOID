{
	num: 9014,
	name: "Crimson Call",
	accuracy: 100, basePower: 70, category: "Special", pp: 10, priority: 0,
	flags: {protect: 1, mirror: 1, metronome: 1, heal: 1},
	drain: [1, 5],
	onHit(target, source) {
		if (target.hp > 0) target.setType('Dark');
	},
	target: "normal", type: "Dark",
	contestType: "Cool",
}
