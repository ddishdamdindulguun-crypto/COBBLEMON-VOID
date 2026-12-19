{
	num: 9040,
	name: "Fossil Cannon",
	accuracy: 100, basePower: 75, category: "Special", pp: 10, priority: 0,
	flags: {protect: 1, mirror: 1, metronome: 1, bullet: 1},
	target: "normal", type: "Rock",
	contestType: "Cool",
	// Launches the held fossil: 60 Rock + 60 of the fossil's second type (Claw = Bug, Shield = Steel, ...). The fossil is used up.
	onModifyMove(move, pokemon) {
		const item = pokemon.item;
		if (!item) return;
		const id = String(item);
		const map = {
			oldamber: 'Flying', amber: 'Flying', helixfossil: 'Water', domefossil: 'Water', rootfossil: 'Grass',
			clawfossil: 'Bug', skullfossil: 'Dark', armorfossil: 'Steel', shieldfossil: 'Steel', coverfossil: 'Normal',
			plumefossil: 'Flying', shellfossil: 'Water', jawfossil: 'Dark', sailfossil: 'Ice',
		};
		const sec = map[id];
		if (!sec) return;
		move.basePower = 120;
		move.fossilType = sec;
		move.fossilUsed = true;
	},
	onEffectiveness(typeMod, target, type, move) {
		if (!move.fossilType || !target) return;
		return typeMod + this.dex.getEffectiveness(move.fossilType, target) / (target.getTypes().length || 1);
	},
	onAfterMove(pokemon, target, move) {
		if (move.fossilUsed && pokemon.item) {
			this.add('-enditem', pokemon, pokemon.getItem().name, '[from] move: Fossil Cannon');
			pokemon.setItem('');
		}
	},
}
