export const Moves: import('../../../sim/dex-moves').ModdedMovesDataTable = {
	// botm stuff

	magicscepter: {
		name: "Magic Scepter",
		type: "Normal",
		category: "Special",
		basePower: 90,
		accuracy: 90,
		pp: 16,
		noPPBoosts: true,
		shortDesc: "Becomes the same type as the user's Secondary Typing. If used in Sun: Becomes spread, 50% chance to lower foe's Special Defense. If used in Snow: Becomes spread, 50% chance to lower foe's Attack. If used in Electric Terrrain: Becomes spread, 50% chance to lower foe's speed",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
	
		onModifyType(move, pokemon) {
  			const types = pokemon.getTypes();
    		move.type = types[1] || types[0] || 'Normal';
		},

    	onModifyMove(move, pokemon) {
        	if (this.field.isWeather('sunnyday', 'desolateland')) {
        	    move.target = 'allAdjacentFoes';
        	    move.secondaries = [{chance: 50, boosts: {spd: -1}}];
        	}
			else if (this.field.isWeather(['hail', 'snowscape', 'permafrost'])) {
        	    move.target = 'allAdjacentFoes';
        	    move.secondaries = [{chance: 50, boosts: {atk: -1}}];
        	}
			 else if (this.field.isTerrain('electricterrain')) {
        	    move.target = 'allAdjacentFoes';
        	    move.secondaries = [{chance: 50, boosts: {spe: -1}}];
        	}
    	},

   		secondary: null,
    	target: "normal",
	},

	// burrowing bite complete
	burrowingbite: {
		name: "Burrowing Bite",
		type: "Ground",
		category: "Physical",
		basePower: 120,
		accuracy: 100,
		pp: 24,
		noPPBoosts: true,
		shortDesc: "This attack charges on the first turn and executes on the second. On the first turn, the user avoids all attacks other than Earthquake and Magnitude but takes double damage from them, and is also unaffected by weather. If the user is holding a Power Herb, the move completes in one turn. Breaks protection. Biting move. Makes Contact.",
		priority: 0,
		flags: {contact: 1, mirror: 1, metronome: 1},
		onTryMove(attacker, defender, move) {
			if (attacker.removeVolatile(move.id)) {
				return;
			}
			this.add('-prepare', attacker, move.name);
			if (!this.runEvent('ChargeMove', attacker, defender, move)) {
				return;
			}
			attacker.addVolatile('twoturnmove', defender);
			return null;
		},
		condition: {
			duration: 2,
			onImmunity(type, pokemon) {
				if (type === 'sandstorm' || type === 'hail') return false;
			},
			onInvulnerability(target, source, move) {
				if (['earthquake', 'magnitude'].includes(move.id)) {
					return;
				}
				return false;
			},
			onSourceModifyDamage(damage, source, target, move) {
				if (move.id === 'earthquake' || move.id === 'magnitude') {
					return this.chainModify(2);
				}
			},
		},
		breaksProtect: true,
		secondary: null,
		target: "normal",
	},

	blightofbenevolence: {
		name: "Blight Of Benevolence",
		type: "Ghost",
		category: "Special",
		basePower: 45,
		accuracy: 100,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "This move has +20 more power for every stat drop the target has. Physical if Atk>SpAtk. Hits all adjacent foes. Caps at +80 power.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},

		onModifyMove(move, pokemon) {
        move.category = pokemon.getStat('atk') > pokemon.getStat('spa') ? 'Physical' : 'Special';
    	},

	    onBasePower(basePower, attacker, defender, move) {
    	    if (!defender) return;

    	    let drops = 0;
    	    for (const stage of Object.values(defender.boosts)) {
    	        if (stage < 0) drops += -stage;
    	    }

    	    return basePower + Math.min(80, drops * 20);
    	},

		secondary: null,
		target: "allAdjacentFoes",
	},

	daruksprotection: {
    	name: "Daruk's Protection",
    	type: "Rock",
    	category: "Status",
    	basePower: 0,
    	accuracy: true,
    	pp: 8,
		noPPBoosts: true,
    	shortDesc: "Protects the user and reflects bounceable moves.",
    	priority: 4,
    	flags: {metronome: 1},
    	volatileStatus: 'protect',
		stallingMove: true,
		onPrepareHit(pokemon) {
			return !!this.queue.willAct() && this.runEvent('StallMove', pokemon);
		},
		onHit(pokemon) {
			pokemon.addVolatile('stall');
		},
		self: {
    	    volatileStatus: 'daruksmagiccoat',
    	},
		// see conditions.ts for darkusmagiccoat
    	secondary: null,
    	target: "self",
	},

	// revali's gale complete
	revalisgale: {
    	name: "Revali's Gale",
	    type: "Flying",
    	category: "Special",
    	basePower: 65,
    	accuracy: 100,
    	pp: 8,
		noPPBoosts: true,
    	shortDesc: "Sets Tailwind on the user's side for the rest of the turn. Wind-Based.",
    	priority: 0,
    	flags: {protect: 1, mirror: 1, metronome: 1, wind: 1},
    	target: "allAdjacentFoes",
    	onAfterMove(source) {
    	    source.side.addSideCondition('revalisgaletailwind', source, this.effect);
    	},
		// see conditions.ts for revalisgaletailwind
	},

	// urbosa's fury complete
	urbosasfury: {
		name: "Urbosa's Fury",
		type: "Electric",
		category: "Special",
		basePower: 60,
		accuracy: 70,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "Hits twice, each hit has a 10% chance to paralyse the target. This move is fully accurate in Sandstorm, or when being used against a steel type.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onModifyMove(move) {
        	if (this.field.isWeather(['sandstorm']) || target.hasType('Steel')) {
            	move.accuracy = true;
			}
		},
		multihit: 2,
		secondary: {
			chance: 10,
			status: 'par',
		},
		target: "normal",
	},

	miphasgrace: {
		name: "Mipha's Grace",
		type: "Water",
		category: "Status",
		basePower: 0,
		accuracy: 100,
		pp: 1,
		noPPBoosts: true,
		shortDesc: "Sets the 'Graced' effect on the target. Graced: When this pokemon faints, it will be revived in 2 turns, and will be brought back with HP equal to the max HP of the pokemon who graced it / 2. Non-Volatile. If you lose the match before the pokemon is revived, then it will not be revived.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onSideResidualOrder: 1,
		onHit(target, source, move) {
			if (!target.isAlly(source)) return false;
			// doesn't work on anything that isn't your ally

			const side = target.side;

			if (!side.getSideCondition('miphasgrace')) {
				side.addSideCondition('miphasgrace', source, move);
			}
			// see conditions.ts for miphasgrace

			const data = side.getSideConditionData('miphasgrace') as any;
			if (!data.targets) data.targets = [];

			const existing = data.targets.find((entry: any) => entry.pokemon === target);

			if (existing) {
				existing.reviveHP = Math.floor(source.maxhp / 2);
				existing.faintTurn = null;
				existing.turnsPassed = 0;
				existing.lastCountedTurn = null;
			} else {
				data.targets.push({
					pokemon: target,
					reviveHP: Math.floor(source.maxhp / 2),
					faintTurn: null,
					turnsPassed: 0,
					lastCountedTurn: null,
				});
			}
		},
		secondary: null,
		target: "normal",
	},

	// enchant complete
	enchant: {
		name: "Enchant",
		type: "Fairy",
		category: "Status",
		basePower: 0,
		accuracy: 100,
		pp: 24,
		noPPBoosts: true,
		shortDesc: "coaching but with special attack and special defense",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		boosts: {spa: 1, spd: 1},
		secondary: null,
		target: "normal",
	},

	// yig a mace complete
	yigamace: {
		name: "Yiga Mace",
		type: "Dark",
		category: "Special",
		basePower: 90,
		accuracy: 100,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "Deals damage based on defense, not special defense. Makes contact.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, contact: 1},
		overrideDefensiveStat: 'def',
		secondary: null,
		target: "normal",
	},

	// sheikamace complete
	sheikamace: {
		name: "Sheika Mace",
		type: "Fighting",
		category: "Physical",
		basePower: 80,
		accuracy: 100,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "Deals damage based on special defense, not defense. Bypasses protect without breaking it.",
		priority: 0,
		flags: {mirror: 1, metronome: 1},
		overrideDefensiveStat: 'spd',
		secondary: null,
		target: "normal",
	},

	// maximize complete
	maximize: {
		name: "Maximize",
		type: "Normal",
		category: "Status",
		basePower: 0,
		accuracy: true,
		pp: 24,
		noPPBoosts: true,
		shortDesc: "Raises the user's Defense, Special Defense and Attack by 2 stages, whilst also lowering the user's speed and evasion by 2 stages.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		self: { boosts: {def: 2, spd: 2, atk: 2, spe: -2, evasion: -2} },
		secondary: null,
		target: "self",
	},

	// triforce of wisdom complete
	triforceofwisdom: {
		name: "Triforce Of Wisdom",
		type: "Ice",
		category: "Special",
		basePower: 80,
		accuracy: 100,
		pp: 16,
		noPPBoosts: true,
		shortDesc: "Calculates damage based on the user's Special Defense stat. Hits all adjacent foes.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		overrideOffensiveStat: 'spd',
		secondary: null,
		target: "allAdjacentFoes",
	},

	// acrid acid complete
	acridacid: {
		name: "Acrid Acid",
		type: "Poison",
		category: "Status",
		basePower: 0,
		accuracy: 100,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "Lowers the Attack and Special attack of all foes by 1 stage. On poisoned foes: Lowers the Attack and Special attack of all foes by another 1 stage.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		boosts: {atk: -1, spa: -1},
   		onHit(target, source, move) {
        	if (target.status === 'psn' || target.status === 'tox') {
            	this.boost({atk: -1, spa: -1}, target, source, move);
        	}
    	},
		secondary: null,
		target: "allAdjacentFoes",
	},

	// triforce of power complete
	triforceofpower: {
		name: "Triforce Of Power",
		type: "Fire",
		category: "Status",
		basePower: 0,
		accuracy: 100,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "Applies Burnt status condition to the target, heals the user based on the target's attack stat / 2. Bounceable.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, reflectable: 1},
		status: 'brn',
   		onHit(target, source, move) {
        	const atk = target.getStat('atk');
        	this.heal(Math.floor(atk / 2), source, target, move);
    	},
		secondary: null,
		target: "normal",
	},

	// malice-melting beam complete
	malicemeltingbeam: {
		name: "Malice-Melting Beam",
		type: "Psychic",
		category: "Special",
		basePower: 185,
		accuracy: true,
		pp: 1,
		noPPBoosts: true,
		shortDesc: "Deals neutral damage to dark types (like Nihil Light). Deals doubled damage to ghost types.",
		priority: 0,
		flags: {},
		onEffectiveness(typeMod, target, type) {
		if (type === 'Ghost') return 1;
		if (type === 'Dark') return 0;
		},
		isZ: "vahniumz",
		secondary: null,
		target: "normal",
	},

	// ultrahand complete
	ultrahand: {
		name: "Ultrahand",
		type: "Psychic",
		category: "Physical",
		basePower: 40,
		accuracy: 100,
		pp: 24,
		noPPBoosts: true,
		shortDesc: "Foes hit and user all become trapped until they faint (like jaw lock). Pivot moves still work. Hits all adjacent foes. Makes contact.",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onHit(target, source, move) {
			source.addVolatile('trapped', target, move, 'trapper');
			target.addVolatile('trapped', source, move, 'trapper');
		},
		secondary: null,
		target: "allAdjacentFoes",
	},

	lurchinggobble: {
		name: "Lurching Gobble",
		type: "Rock",
		category: "Physical",
		basePower: 85,
		accuracy: 90,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "Eats the target's item and heals, then traps the target (1/8 damage per turn for 5 turns).",
		priority: 0,
		flags: {contact: 1, bite: 1, protect: 1, mirror: 1, metronome: 1},

		// fails if the target has no item
		onTryHit(target, source, move) {
			if (!target.item || target.ignoringItem(true)) return false;
		},

		onTryMove(attacker, defender, move) {
			this.add('-message', `${attacker.name} gobbled up ${defender.name}!`);
		},

		// runs after the damage, trapping and secondaries; skipped if a Substitute took the hit
		onAfterHit(target, source, move) {
			if (!source.hp) return;
			const item = target.getItem();
			if (!item.id) return;

			// takeItem runs TakeItem (sticky hold, mega stones, etc) and removes the item
			// if it returns false the item could not be taken, so nothing is eaten
			if (!target.takeItem(source)) return;

			this.add('-enditem', target, item.name, '[from] move: Lurching Gobble', '[of] ' + source);

			const fling = (item as any).fling;

			if (item.isBerry) {
				// eat it as if the user had eaten it (same as bug bite)
				if (source.hasAbility('cudchew')) {
					this.singleEvent('EatItem', source.getAbility(), source.abilityState, source, source, move, item);
				}
				if (this.singleEvent('Eat', item, null, source, null, null)) {
					this.runEvent('EatItem', source, null, null, item);
					if (item.id === 'leppaberry') target.staleness = 'external';
				}
				if (item.onEat) source.ateBerry = true;
			} else if (fling) {
				// apply the item's fling effect to Like Like
				if (fling.effect) {
					fling.effect.call(this, source, target, move);
				} else if (fling.status) {
					source.trySetStatus(fling.status, target, move);
				} else if (fling.volatileStatus) {
					source.addVolatile(fling.volatileStatus, target, move);
				}
			}

			const basePower = fling ? fling.basePower : 0;
			const healAmount = Math.floor(source.maxhp * basePower / 400);
			if (healAmount > 0) this.heal(healAmount, source, target, move);
		},

		volatileStatus: 'partiallytrapped',
		secondary: null,
		target: "normal",
	},

	// triforce of courage complete
	triforceofcourage: {
		name: "Triforce Of Courage",
		type: "Electric",
		category: "Physical",
		basePower: 30,
		accuracy: true,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "Hits three times. Sets gravity after-use. Never Misses. Slicing. Contact",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
		multihit: 3,
		pseudoWeather: 'gravity',
		secondary: null,
		target: "normal",
	},
};
