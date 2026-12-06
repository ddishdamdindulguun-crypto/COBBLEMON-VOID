{
	num: 9031,
	name: "Sedi-Tect",
	accuracy: true, basePower: 0, category: "Status", pp: 10, priority: 4,
	flags: {noassist: 1, failcopycat: 1},
	stallingMove: true,
	volatileStatus: 'seditect',
	onPrepareHit(pokemon) {
		return !!this.queue.willAct() && this.runEvent('StallMove', pokemon);
	},
	onHit(pokemon) { pokemon.addVolatile('stall'); },
	condition: {
		duration: 1,
		onStart(target) { this.add('-singleturn', target, 'Protect'); },
		onTryHitPriority: 3,
		onTryHit(target, source, move) {
			if (!move.flags['protect'] || move.category === 'Status') return;
			this.add('-activate', target, 'move: Protect');
			if (this.checkMoveMakesContact(move, source, target)) {
				this.boost({spa: 1}, target, target);
			}
			return this.NOT_FAIL;
		},
	},
	target: "self", type: "Psychic",
	contestType: "Cool",
}
