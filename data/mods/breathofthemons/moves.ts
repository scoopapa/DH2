export const Moves: {[moveid: string]: ModdedMoveData} = {
	
	//////////////////////
	// CUSTOM MOVES///////
	//////////////////////
	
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
        	if (this.field.isWeather(['sunnyday', 'desolateland'])) {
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
    onPrepareHit(target, pokemon, move) {
        this.attrLastMove('[still]');
        this.add('-anim', pokemon, "Hyper Voice", target);

        if (this.field.isWeather('sunnyday') ||
			this.field.isWeather('desolateland')) {
            this.add('-anim', pokemon, "Heat Wave", target);
        } else if (
            this.field.isWeather('hail') ||
            this.field.isWeather('snowscape') ||
            this.field.isWeather('permafrost')
        ) {
            this.add('-anim', pokemon, "Icy Wind", target);
        } else if (this.field.isTerrain('electricterrain')) {
            this.add('-anim', pokemon, "Discharge", target);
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
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Dig", target);
			this.add('-anim', pokemon, "Earthquake", target);
		},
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
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Ruination", target);
			this.add('-anim', pokemon, "Bitter Malice", target);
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
 		    const result = !!this.queue.willAct() && this.runEvent('StallMove', pokemon);
    		if (result) {
        		this.add('-anim', pokemon, "Burning Bulwark");
    		}
   			return result;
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
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Whirlwind", pokemon);
			this.add('-anim', pokemon, "Sky Attack", target);
		},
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
		shortDesc: "Hits twice, each hit has a 15% chance to paralyse the target. This move is fully accurate in Sandstor.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onModifyMove(move) {
        	if (this.field.isWeather(['sandstorm'])) {
            	move.accuracy = true;
			}
		},
		multihit: 2,
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Volt Tackle", target);
			this.add('-anim', pokemon, "Thunder", target);
		},
		secondary: {
			chance: 15,
			status: 'par',
		},
		target: "normal",
	},

	miphasgrace: {
		num: -1,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Mipha's Grace",
		pp: 5,
		shortDesc: "heals the target for 1/3 max hp and raises their defenses",
		priority: 3,
		flags: {},
		secondary: null,
		target: "adjacentAllyOrSelf",
		type: "Water",
		heal: [1, 3],
		boosts: {def: 1, spd: 1},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Life Dew", target);
			this.add('-anim', pokemon, "Revival Blessing", target);
		},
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
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Lovely Kiss", target);
			this.add('-anim', pokemon, "Charm", target);
		},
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
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Mind Reader", pokemon);
			this.add('-anim', pokemon, "Max Darkness", target);
		},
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
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Mind Reader", pokemon);
			this.add('-anim', pokemon, "G-Max Gravitas", target);
		},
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
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Bulk Up", target);
		},
		zMove: { boost: {spe: 2, evasion: 2} },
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
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Tri-Attack", target);
			this.add('-anim', pokemon, "Blizzard", target);
		},
		zMove: { effect: 'heal' },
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
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Sludge Bomb", target);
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
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Tri-Attack", target);
			this.add('-anim', pokemon, "Fire Blast", target);
		},
		zMove: { effect: 'curse' },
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
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Flash", target);
			this.add('-anim', pokemon, "Core Enforcer", pokemon);
			this.add('-anim', pokemon, "Prismatic Laser", target);
		},
		secondary: null,
		target: "normal",
	},

	// ultrahand complete
	ultrahand: {
		name: "Ultrahand",
		type: "Psychic",
		category: "Physical",
		basePower: 60,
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
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Quash", target);
			this.add('-anim', pokemon, "G-Max Gravitas", target);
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
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Crunch", target);
			this.add('-anim', pokemon, "Rock Slide", target);
		},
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
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Tri-Attack", target);
			this.add('-anim', pokemon, "Sacred Sword", target);
		},
		
		secondary: null,
		target: "normal",
	},

	//////////////////////
	// EDITED MOVES///////
	//////////////////////

	// permafrost moves
	auroraveil: {
		inherit: true,
		onTry() {
			return this.field.isWeather(['hail', 'snowscape', 'permafrost'])
		},
	},
	bleakwindstorm: {
		inherit: true,
		onModifyMove(move, pokemon, target) {
			if (target && ['raindance', 'primordialsea', 'permafrost'].includes(target.effectiveWeather())) {
				move.accuracy = true;
			}
		},
	},
	blizzard: {
		inherit: true,
		onModifyMove(move) {
			if (this.field.isWeather(['hail', 'snowscape', 'permafrost'])) move.accuracy=true;
		},
	},
	moonlight: {
		inherit: true,
		onHit(pokemon) {
			let factor = 0.5;
			switch (pokemon.effectiveWeather(true)) {
			case 'sunnyday':
			case 'desolateland':
				factor = 0.667;
				break;
			case 'raindance':
			case 'primordialsea':
			case 'sandstorm':
			case 'hail':
			case 'snowscape':
			case 'permafrost':
				factor = 0.25;
				break;
			}
			const success = !!this.heal(this.modify(pokemon.maxhp, factor));
			if (!success) {
				this.add('-fail', pokemon, 'heal');
				return this.NOT_FAIL;
			}
			return success;
		},
	},
	morningsun: {
		inherit: true,
		onHit(pokemon) {
			let factor = 0.5;
			switch (pokemon.effectiveWeather(true)) {
			case 'sunnyday':
			case 'desolateland':
				factor = 0.667;
				break;
			case 'raindance':
			case 'primordialsea':
			case 'sandstorm':
			case 'hail':
			case 'snowscape':
			case 'permafrost':
				factor = 0.25;
				break;
			}
			const success = !!this.heal(this.modify(pokemon.maxhp, factor));
			if (!success) {
				this.add('-fail', pokemon, 'heal');
				return this.NOT_FAIL;
			}
			return success;
		},
	},
	solarbeam: {
		inherit: true,
		onBasePower(basePower, pokemon, target) {
			const weakWeathers = ['raindance', 'primordialsea', 'sandstorm', 'hail', 'snowscape', 'permafrost'];
			if (weakWeathers.includes(pokemon.effectiveWeather())) {
				this.debug('weakened by weather');
				return this.chainModify(0.5);
			}
		},
	},
	solarblade: {
		inherit: true,
		onBasePower(basePower, pokemon, target) {
			const weakWeathers = ['raindance', 'primordialsea', 'sandstorm', 'hail', 'snowscape', 'permafrost'];
			if (weakWeathers.includes(pokemon.effectiveWeather())) {
				this.debug('weakened by weather');
				return this.chainModify(0.5);
			}
		},
	},
	synthesis: {
		inherit: true,
		onHit(pokemon) {
			let factor = 0.5;
			switch (pokemon.effectiveWeather(true)) {
			case 'sunnyday':
			case 'desolateland':
				factor = 0.667;
				break;
			case 'raindance':
			case 'primordialsea':
			case 'sandstorm':
			case 'hail':
			case 'snowscape':
			case 'permafrost':
				factor = 0.25;
				break;
			}
			const success = !!this.heal(this.modify(pokemon.maxhp, factor));
			if (!success) {
				this.add('-fail', pokemon, 'heal');
				return this.NOT_FAIL;
			}
			return success;
		},
	},
	weatherball: {
		inherit: true,
		onModifyType(move, pokemon) {
			switch (pokemon.effectiveWeather()) {
			case 'sunnyday':
			case 'desolateland':
				move.type = 'Fire';
				break;
			case 'raindance':
			case 'primordialsea':
				move.type = 'Water';
				break;
			case 'sandstorm':
				move.type = 'Rock';
				break;
			case 'hail':
			case 'snowscape':
			case 'permafrost':
				move.type = 'Ice';
				break;
			}
		},
		onModifyMove(move, pokemon) {
			switch (pokemon.effectiveWeather()) {
			case 'sunnyday':
			case 'desolateland':
				move.basePower *= 2;
				break;
			case 'raindance':
			case 'primordialsea':
				move.basePower *= 2;
				break;
			case 'sandstorm':
				move.basePower *= 2;
				break;
			case 'hail':
			case 'snowscape':
			case 'permafrost':
				move.basePower *= 2;
				break;
			}
			this.debug(`BP: ${move.basePower}`);
		},
	},
};
