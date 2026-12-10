{
	name: "Corrupted-Fu",
	num: 9138,
	rating: 3,
	onModifyMove(move) {
		if (move.multihit) {
			move.type = 'Cosmic';
			if (Array.isArray(move.multihit)) {
				move.multihit = move.multihit[1] + 1;
			} else {
				move.multihit = move.multihit + 1;
			}
		}
	},
}
