{
	name: "Sedi-nsight",
	num: 9124,
	rating: 3,
	onSourceDamagingHit(damage, target, source, move) {
		if (target.item) this.add('-item', target, target.getItem().name, '[from] ability: Sedi-nsight', '[of] ' + source);
		this.add('-ability', target, target.getAbility().name, '[from] ability: Sedi-nsight', '[of] ' + source);
	},
}
