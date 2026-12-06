{
	name: "Fueling Flames",
	num: 9112,
	rating: 3,
	onSourceAfterFaint(length, target, source, effect) {
		if (effect && effect.effectType === 'Move') {
			let best = 'atk';
			let bestVal = -1;
			for (const s of ['atk', 'def', 'spa', 'spd', 'spe']) {
				if (target.storedStats[s] > bestVal) { bestVal = target.storedStats[s]; best = s; }
			}
			this.boost({[best]: length}, source);
		}
	},
}
