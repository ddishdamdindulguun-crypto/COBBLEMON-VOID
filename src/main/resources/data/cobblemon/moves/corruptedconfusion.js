{
	num: 9025,
	name: "Corrupted Confusion",
	accuracy: 100, basePower: 0, category: "Status", pp: 10, priority: 0,
	flags: {protect: 1, reflectable: 1, mirror: 1, metronome: 1},
	onHit(target, source) {
		const s = this.sample(['brn', 'par', 'psn', 'tox', 'slp', 'frz']);
		target.trySetStatus(s, source);
	},
	target: "normal", type: "Cosmic",
	contestType: "Cool",
}
