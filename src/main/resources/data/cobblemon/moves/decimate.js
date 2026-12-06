{
	num: 9013,
	name: "Decimate",
	accuracy: 100, basePower: 260, category: "Special", pp: 5, priority: 0,
	flags: {protect: 1, mirror: 1, metronome: 1, noparentalbond: 1},
	selfdestruct: "always",
	onAfterMove(source) {
		this.field.clearWeather();
		this.field.clearTerrain();
		for (const id in this.field.pseudoWeather) this.field.removePseudoWeather(id);
		for (const side of this.sides) {
			for (const cond in side.sideConditions) side.removeSideCondition(cond);
		}
	},
	target: "allAdjacent", type: "Cosmic",
	contestType: "Cool",
}
