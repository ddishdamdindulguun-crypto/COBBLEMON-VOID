{
	num: 9011,
	name: "Acidic Downpour",
	accuracy: 100, basePower: 65, category: "Special", pp: 10, priority: 0,
	flags: {protect: 1, mirror: 1, metronome: 1},
	onModifyMove(move, pokemon, target) {
		if (this.field.isWeather(['raindance', 'primordialsea'])) {
			move.secondary = {chance: 100, status: 'psn'};
		}
	},
	target: "allAdjacentFoes", type: "Poison",
	contestType: "Cool",
}
