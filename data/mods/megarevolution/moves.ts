export const Moves: {[k: string]: ModdedMoveData} = {
	sparklingbless: {
		num: -1,
		accuracy: 100,
		basePower: 95,
		category: "Special",
		shortDesc: "Cures the user's party of all status conditions.",
		name: "Sparkling Bless",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Sparkly Swirl", target);
		},
		self: {
			onHit(pokemon, source, move) {
				this.add('-activate', source, 'move: Aromatherapy');
				for (const ally of source.side.pokemon) {
					if (ally !== source && (ally.volatiles['substitute'] && !move.infiltrates)) {
						continue;
					}
					ally.cureStatus();
				}
			},
		},
		secondary: null,
		target: "normal",
		type: "Fairy",
	},
	maliciousslash: {
		num: -2,
		accuracy: 100,
		basePower: 60,
		category: "Physical",
		shortDesc: "50% psn. 2x power if target already poisoned.",
		name: "Malicious Slash",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, slicing: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Barb Barrage", target);
		},
		onBasePower(basePower, pokemon, target) {
			if (target.status === 'psn' || target.status === 'tox') {
				return this.chainModify(2);
			}
		},
		secondary: {
			chance: 50,
			status: 'psn',
		},
		target: "normal",
		type: "Poison",
	},
};
