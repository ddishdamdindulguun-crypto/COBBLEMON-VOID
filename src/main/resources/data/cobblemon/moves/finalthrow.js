{
	num: 9015,
	name: "Final Throw",
	accuracy: 100, basePower: 65, category: "Physical", pp: 10, priority: 0,
	flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
	onAfterMoveSecondarySelf(source, target, move) {
		if (target && target.hp <= 0) this.heal(source.maxhp, source, source);
	},
	target: "normal", type: "Poison",
	contestType: "Cool",
}
