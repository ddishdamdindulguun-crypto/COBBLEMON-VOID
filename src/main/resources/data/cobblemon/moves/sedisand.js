{
	num: 9029,
	name: "Sedi-Sand",
	accuracy: true, basePower: 0, category: "Status", pp: 5, priority: 0,
	flags: {metronome: 1},
	onHitField(target, source) {
		if (this.field.setWeather('sandstorm', source, this.effect)) {
			if (this.field.weatherState) this.field.weatherState.duration = 8;
		} else {
			return false;
		}
	},
	target: "all", type: "Ground",
	contestType: "Cool",
}
