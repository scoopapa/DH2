export const Items: import('../../../sim/dex-items').ModdedItemDataTable = {
	theblacksilencesgloves: {
		name: "The Black Silence's Gloves",
		megaStone: "The Black Silence",
		megaEvolves: "Roland",
		itemUser: ["Roland"],
		onTakeItem(item, source) {
			if (item.megaEvolves === source.baseSpecies.baseSpecies) return false;
			return true;
		},
		
		fling: {
			basePower: 30,
		},
		shortDesc: "When held by Roland it allows him to transform into the Black Silence.",
	},
	deludedwhailing: {
		name: "Deluded Whailing",
		megaStone: "Effloresced E.G.O::GasHarpoon",
		megaEvolves: "Ahab",
		itemUser: ["Ahab"],
		onTakeItem(item, source) {
			if (item.megaEvolves === source.baseSpecies.baseSpecies) return false;
			return true;
		},
		fling: {
			basePower: 30,
		},
		shortDesc: "When held by Ahab it allows her to tranform into Effloresced E.G.O::GasHarpoon.",
	},
	aforgedprescript: {
		name: "A Forged Prescript",
		megaStone: "Distorted Yan",
		megaEvolves: "Yan",
		itemUser: ["Yan"],
		onTakeItem(item, source) {
			if (item.megaEvolves === source.baseSpecies.baseSpecies) return false;
			return true;
		},
		fling: {
			basePower: 30,
		},
		shortDesc: "When held by Yan it allows him to distort into Distorted Yan.",
	},
	aprescript: {
		name: "A Prescript",
		fling: {
			basePower: 30,
		},
		shortDesc: "Turn start: Boost the power of one random move on this unit by 1.2x and announce it in the chat. Turn end: If boosted moveslot was used gain 1 Grace of the Prescript; at 3 gain \"Blade Unlocked\" status. If not gain 1 Karmic Consequence. Gain 1 Feeble and Fragile for every Karmic Consequence on self if the boosted move was not selected. If the unit holding this item is Rien, Sora, Esther, Hubert, Yan, or Gloria this item cannot be removed from them by any means.",
	},
	littleandtobenaughtyplushie: {
		name: "Little-and-to-Be-Naughty Plushie",
		fling: {
			basePower: 30,
		},
		shortDesc: "The unit with this item takes 20% less damage from other units with Bleed and deals 10% more damage to them.",
	},
	voodoodoll: {
		name: "Voodoo Doll",
		fling: {
			basePower: 30,
		},
		shortDesc: "If this unit is under 50% HP deal 15% less damage but take 25% less damage from all sources.",
	},
	tomorrowsfortune: {
		name: "Tomorrow's Fortune",
		fling: {
			basePower: 30,
		},

		onModifyMove(move) {
			if (move.secondaries) {
				this.debug('doubling secondary chance');
				for (const secondary of move.secondaries) {
					if (secondary.chance) secondary.chance *= 1.5;
				}
			}
			if (move.self?.chance) move.self.chance *= 1.5;
		},
		
		shortDesc: "This unit's secondary effects have a 50% higher chance to activate.",
	},
	barbedlasso: {
		name: "Barbed Lasso",
		fling: {
			basePower: 30,
		},
		shortDesc: "When hit by a contact move heal 12% and inflict a -1 Speed debuff and 5 Bleed to the attacker.",
	},
	rustedmuzzle: {
		name: "Rusted Muzzle",
		fling: {
			basePower: 30,
		},
		shortDesc: "If this unit dealt 12+% in damage in a single attack inflict 3 Bleed, 8 if the move was a Slicing move.",
	},
	belloftruth: {
		name: "Bell of Truth",
		fling: {
			basePower: 30,
		},
		shortDesc: "The unit holding this item inflicts 1 Fragile to units it hits with Sound, Pulse, or Wind moves. (The turn after attack.)",
	},
	fragmentofhellfire: {

		name: "Fragment of Hellfire",
    onTryHitPriority: 1,
	onTryHit(target, source, move) {
     if (target !== source && move.type === "Fire") {
	 if (!target.addVolatile('flashfire')) {
    this.add('-immune', target, '[from] item: Fragment of Hellfire')
	this.add('-message', `Their Fragment of Hellfire absorbed the attack!`)
	 };
	 return null;
	 };
	},
    
	onModifyAtkPriority: 5,
	onModifyAtk(atk, attacker, defender, move ) {
    if (defender.status === 'brn') {
    return this.chainModify(1.3);
	};
	},

	onModifySpAPirority: 5,
	onModifySpA(atk, attacker, defender, move) {
    if (defender.status === 'brn') {
		return this.chainModify(1.3);
	};
	},

		fling: {
			basePower: 30,
			status: 'brn',
		},
		shortDesc: "The unit holding this item deals 30% more damage to units that are Burned. Immune to Fire type moves and gains the Flash Fire effect instead.",
	},

	devilssnare: {
		name: "Devil's Snare",

		onSourceDamagingHit(damage, target, source, move) {
        if (move.critRatio === 2 || source.hasAbility('extremeluck') || source.volatiles['focusenergy']) {
        this.boost({spe:1}, source, source);
		};
		},

		fling: {
			basePower: 30,
		},
		shortDesc: "If the unit holding this item uses a high Crit move, has the \"Focus Energy\" status, or has 1+ Crit rate, gain a +1 Speed boost.",
	},
	oldwoodendoll: {
		name: "Old Wooden Doll",
		fling: {
			basePower: 30,
		},
		shortDesc: "If the unit holding this item critical-hits another unit, inflict 1 Fragile next turn.",
	},
	tailorsscissors: {
		name: "Tailor's Scissors",

    onModifyAtk(atk, attacker, defender, move) {
    if (move.flags['slicing']) {
    return this.chainModify(1.3);
	};
	},

	onModifySpA(atk, attacker, defender, move) {
    if (move.flags['slicing']) {
	return this.chainModify(1.3)
	};
	},

		fling: {
			basePower: 30,
		},
		shortDesc: "The unit holding this item does 30% more damage with Slicing moves.",
	},
	brokenviolin: {
		name: "Broken Violin",
		fling: {
			basePower: 30,
		},
		shortDesc: "This unit heals 15% of the damage they deal while they have this item. At 45-% HP deal 1.1x more damage.",
	},
	warningnotice: {
		name: "Warning Notice",

        onBasePowerPriority: 23,
		onBasePower(basePower, attacker, target, move) {
        if (attacker.storedStats.spe >= target.storedStats.spe) {
        return this.chainMody(1.1);
		};
		},

		onAfterMoveSecondarySelf(source, target) {
        if (source.storedStats.spe <= target.storedStats.spe) {
        this.boost({spe:-1}, target)
		};
		},

		fling: {
			basePower: 30,
			status: 'par',
		},
		shortDesc: "On Hit: Inflict a -1 Speed debuff to any opponent faster than this unit. Deal 10% more damage to enemies slower than this unit.",
	},
	snakeslough: {
		name: "Snake Slough",
		fling: {
			basePower: 30,
		},
		shortDesc: "At turn start gain 2 Protection. This unit is immune to the effects of trapping and Substitutes require half as much HP to cast.",
	},
};