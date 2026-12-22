{
	name: "Dune Titan",
	num: 9151,
	rating: 3,
	// Digs underground before every Ground move, so attacks that come after it this turn miss.
	onBeforeMove(pokemon, target, move) {
		if (move.type === 'Ground' && move.category !== 'Status') pokemon.addVolatile('dunetitandig');
	},
	condition: {
		duration: 1,
		onInvulnerability(target, source, move) {
			if (['earthquake', 'magnitude'].includes(move.id)) return;
			return false;
		},
	},
}
