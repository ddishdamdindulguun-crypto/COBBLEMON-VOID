{
	name: "Sedi-Sad",
	num: 9130,
	rating: 3,
	onAllyFaint(target) {
		const holder = this.effectState.target;
		for (const foe of holder.foes()) {
			this.boost({atk: -1, spa: -1}, foe, holder);
		}
	},
}
