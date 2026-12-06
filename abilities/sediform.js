{
	name: "Sedi-Form",
	num: 9125,
	rating: 3,
	onAfterMoveSecondarySelf(source, target, move) {
		if (move && move.type === 'Water' && this.field.isWeather('')) {
			this.field.setWeather('raindance', source, this.effect);
			if (this.field.weatherState) this.field.weatherState.duration = 1;
		}
	},
}
