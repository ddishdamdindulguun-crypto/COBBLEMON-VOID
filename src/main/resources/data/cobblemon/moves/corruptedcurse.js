{
	num: 9022,
	name: "Corrupted Curse",
	accuracy: 100, basePower: 0, category: "Status", pp: 10, priority: 0,
	flags: {protect: 1, reflectable: 1, mirror: 1, metronome: 1},
	onTryHit(target, source) {
		if (source.hp <= Math.ceil(source.maxhp / 2)) return false;
	},
	onHit(target, source) {
		this.directDamage(Math.floor(source.maxhp / 2), source, source);
		target.addVolatile('confusion', source);
	},
	target: "normal", type: "Fire",
	contestType: "Cool",
}
