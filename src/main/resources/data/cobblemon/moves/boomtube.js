{
	num: 9019,
	name: "Boom Tube",
	accuracy: 100, basePower: 165, category: "Special", pp: 5, priority: 0,
	flags: {charge: 1, protect: 1, mirror: 1, metronome: 1},
	onTryMove(attacker, defender, move) {
		const v = attacker.volatiles[move.id];
		if (v && attacker.removeVolatile(move.id)) {
			if (v.hit) move.recoil = [1, 2];
			return;
		}
		this.add('-prepare', attacker, move.name);
		if (!this.runEvent('ChargeMove', attacker, defender, move)) return;
		attacker.addVolatile('twoturnmove', defender);
		return null;
	},
	condition: {
		duration: 2,
		onDamagingHit(damage, target, source, move) {
			this.effectState.hit = true;
		},
	},
	target: "normal", type: "Grass",
	contestType: "Cool",
}
