{
	num: 9027,
	name: "Sedi-Rain",
	accuracy: true, basePower: 0, category: "Status", pp: 5, priority: 0,
	flags: {metronome: 1},
	onHitField(target, source) {
		if (this.field.setWeather('raindance', source, this.effect)) {
			if (this.field.weatherState) this.field.weatherState.duration = 8;
		} else {
			return false;
		}
	},
	target: "all", type: "Water",
	contestType: "Cool",
}
