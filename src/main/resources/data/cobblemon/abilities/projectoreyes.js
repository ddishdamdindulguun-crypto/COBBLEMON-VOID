{
	name: "Projector Eyes",
	num: 9153,
	rating: 2,
	// Projects an illusion onto a teammate at the start of the battle (approximated as +1 evasion).
	onStart(pokemon) {
		const ally = pokemon.allies().find(p => !p.fainted);
		if (!ally) return;
		this.add('-activate', pokemon, 'ability: Projector Eyes');
		this.boost({evasion: 1}, ally, pokemon, this.effect);
	},
}
