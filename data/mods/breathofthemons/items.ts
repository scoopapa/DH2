export const Items: import('../../../sim/dex-items').ModdedItemsDataTable = {
	silverbokoblinite: {
	    name: "Silverbokoblinite",
	    spritenum: 578,
	    megaStone: { "Silver Bokoblin": "Silver Bokoblin-Mega" },
	    itemUser: ["Silver Bokoblin"],
	    onTakeItem(item, source) {
	        return !item.megaStone?.[source.baseSpecies.baseSpecies];
	    },
    shortDesc: "If held by a Silver Bokoblin, allows it to mega evolve into Silver Bokoblin-Mega",
	},
	molduganite: {
		name: "Molduganite",
		spritenum: 578,
	    megaStone: { "Molduga": "Molduga-Mega" },
    itemUser: ["Molduga"],
    onTakeItem(item, source) {
        return !item.megaStone?.[source.baseSpecies.baseSpecies];
    },
		shortDesc: "if held by a Molduga, allows it to mega evolve into Molduga-Mega",
	},
	zonaiupgrade: {
		name: "Zonai Upgrade",
		spritenum: 578,
	    megaStone: { "Captain Construct": "Captain Construct-Mega" },
		itemUser: ["Captain Construct"],
		onTakeItem(item, source) {
			if (item.megaEvolves === source.baseSpecies.baseSpecies) return false;
			return true;
		},
		shortDesc: "If held by a Captain Construct, allows it to mega evolve into Captain Construct-Mega",
	},
	likelikite: {
		name: "Like Likite",
		spritenum: 578,
	    megaStone: { "Like Like": "Like Like-Mega" },
		itemUser: ["Like Like"],
		onTakeItem(item, source) {
			if (item.megaEvolves === source.baseSpecies.baseSpecies) return false;
			return true;
		},
		shortDesc: "If held by a Like Like, allows it to mega evolve into Like Like-Mega",
	},
	secretstone: {
		name: "Secret Stone",
		spritenum: 578,
	    megaStone: { "Ganondorf": "Ganondorf-Mega" },
		itemUser: ["Ganondorf"],
		onTakeItem(item, source) {
			if (item.megaEvolves === source.baseSpecies.baseSpecies) return false;
			return true;
		},
		shortDesc: "If held by a Ganondorf, allows it to mega evolve into Ganondorf-Mega.",
	},
	fiercedeitymask: {
		name: "Fierce Deity Mask",
		spritenum: 578,
	    megaStone: { "Link": "Link-Mega" },
		itemUser: ["Link"],
		onTakeItem(item, source) {
			if (item.megaEvolves === source.baseSpecies.baseSpecies) return false;
			return true;
		},
		shortDesc: "If held by a Link, allows it to mega evolve into Link-Mega",
	},
	mightybanana: {
		onUpdate(pokemon) {
	        if (pokemon.hp <= pokemon.maxhp / 4) {
    	        pokemon.eatItem();
    	    }
	    },
	    onEat(pokemon) {
	        this.heal(pokemon.baseMaxhp / 4, pokemon);
	        this.boost({atk: 1, spa: 1}, pokemon);
	    },
		name: "Mighty Banana",
		isBerry: true,
		naturalGift: {
			basePower: 80,
			type: "Psychic",
		},
		fling: {
			basePower: 30,
		},
		shortDesc: "If this pokemon hits 25% or less max HP, heals 25% HP then grants +1 attack and +1 special attack. Single-Use.",
	},
	mastersword: {
	    onModifyMove(move, pokemon) {
	        if (
	            move.flags['slicing'] &&
	            ['Normal', 'Fighting'].includes(move.type)
	        ) {
	            if (typeof move.ignoreImmunity !== 'object') {
	                if (!move.ignoreImmunity) move.ignoreImmunity = {};
	            }
	            if (typeof move.ignoreImmunity === 'object') {
	                move.ignoreImmunity.Ghost = true;
	            }
	        }
	    },
	    onBasePowerPriority: 15,
	    onBasePower(basePower, attacker, defender, move) {
	        if (!move.flags['slicing']) return;

	        let modifier = 1.2;
	        if (defender.hasType('Ghost')) modifier *= 2;

	        return this.chainModify(modifier);
	    },
		name: "Master Sword",
		fling: {
			basePower: 115,
		},
		shortDesc: "This pokemon's slicing moves deal 1.2x damage, and they also deal doubled damage to ghost types. Slicing fighting or normal type moves can hit ghost.",
	},
	thunderhelm: {
	    onBasePowerPriority: 15,
	    onBasePower(basePower, attacker, defender, move) {
	        if (move.type === 'Electric') {
	            return this.chainModify(0.75);
	        }
	    },
	    onSourceDamagingHit(damage, target, source, move) {
	        if (move.type === 'Electric') {
	            this.heal(Math.floor(damage / 2), source, source, this.effect);
	        }
	    },
		name: "Thunder Helm",
		fling: {
			basePower: 90,
		},
		shortDesc: "This pokemon's electric-type moves drain 50% of damage dealt, but deal 0.75x damage.",
	},
	vahniumz: {
	    zMove: "Malice-Melting Beam",
	    zMoveFrom: "Psycho Boost",
	    itemUser: ["Vah Ruta", "Vah Medoh", "Vah Rudania", "Vah Naboris"],
	    onTakeItem: false,
		name: "Vahnium Z",
		fling: {
			basePower: 185,
		},
		shortDesc: "If held by a Vah Ruta, Vah Medoh, Vah Rudania or Vah Naboris with Psycho Boost, it can use Malice-Melting Beam",
	},
};
