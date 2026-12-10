{
	name: "Celebrate",
	num: 9150,
	rating: 3,
	onAnyAfterBoost(boost, target, source, effect) {
		const holder = this.effectState.target;
		if (!target || !target.isAlly(holder)) return;
		if (effect && effect.name === 'Celebrate') return;
		const pos = {};
		let any = false;
		for (const k in boost) {
			if (boost[k] > 0) { pos[k] = boost[k]; any = true; }
		}
		if (!any) return;
		for (const p of this.getAllActive()) {
			if (p !== target && !p.fainted && p.isAlly(holder)) {
				this.boost(pos, p, holder, this.effect, true);
			}
		}
	},
}
