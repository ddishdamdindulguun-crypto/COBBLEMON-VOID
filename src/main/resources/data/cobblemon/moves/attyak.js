{
	num: 9010,
	name: "Attyak",
	accuracy: 100, basePower: 85, category: "Special", pp: 10, priority: 0,
	flags: {protect: 1, mirror: 1, metronome: 1},
	secondary: {chance: 20, status: 'brn'},
	onAfterMoveSecondary(target, source, move) {
		if (target && target.hp > 0 && target.status === 'brn') target.addVolatile('confusion', source);
	},
	target: "normal", type: "Fire",
	contestType: "Cool",
}
