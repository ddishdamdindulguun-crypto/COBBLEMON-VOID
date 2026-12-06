{
	num: 9038,
	name: "Mind Mend",
	accuracy: 100, basePower: 0, category: "Status", pp: 10, priority: 0,
	flags: {protect: 1, reflectable: 1, mirror: 1, metronome: 1},
	volatileStatus: 'confusion',
	onHit(target, source) {
		if (target.hasType('Water')) target.addVolatile('trapped', source, null, 'trapper');
	},
	target: "normal", type: "Dark",
	contestType: "Cool",
}
