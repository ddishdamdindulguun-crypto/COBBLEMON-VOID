{
	num: 9026,
	name: "Corrupted Charm",
	accuracy: 100, basePower: 0, category: "Status", pp: 15, priority: 0,
	flags: {protect: 1, reflectable: 1, mirror: 1, metronome: 1},
	onHit(target, source) {
		const tg = target.gender, sg = source.gender;
		target.gender = 'M';
		source.gender = 'F';
		target.addVolatile('attract', source);
		target.gender = tg;
		source.gender = sg;
	},
	target: "normal", type: "Fairy",
	contestType: "Cool",
}
