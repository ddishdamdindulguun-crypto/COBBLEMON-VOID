{
	name: "Grand Rising",
	num: 9136,
	rating: 3,
	onTryHit(target, source, move) {
		if (move.type === 'Ground' && target !== source) {
			this.add('-immune', target, '[from] ability: Grand Rising');
			return null;
		}
	},
	onAllyTryHit(target, source, move) {
		if (move.type === 'Ground' && target !== source) {
			this.add('-immune', target, '[from] ability: Grand Rising');
			return null;
		}
	},
}
