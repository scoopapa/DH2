export const Abilities: import('../../../sim/dex-abilities').ModdedAbilityDataTable = {
	timedial: {
		name: "Time Dial",
		shortDesc: "Upon switch in, the effects of screens will be ended for both sides. The user of the ability will be granted a +1 Speed and Defense boost.",
		flags: {},

		onStart(pokemon) {
			let activated = false;
			for (const sideCondition of ['reflect', 'lightscreen', 'auroraveil']) {
				for (const side of [pokemon.side, ...pokemon.side.foeSidesWithConditions()]) {
					if (side.getSideCondition(sideCondition)) {
						if (!activated) {
							this.add('-activate', pokemon, 'ability: Time Dial');
							activated = true;
						}
						side.removeSideCondition(sideCondition);
					}
				}
			}
        
        this.boost({spe: 1}, pokemon, pokemon);
		this.boost({def: 1}, pokemon, pokemon);
        
		},

	},
	enkephalinrush: {
		name: "Enkephalin Rush",
		shortDesc: "Upon switching in this unit's first move will gain +2 priority",
		flags: {},

		onModifyPriority(priority, pokemon, target, move) {
              if (pokemon.activeMoveActions < 1) {
				return priority + 2;
			  }
		},

    },
	anincompletearbiter: {
		name: "An Incomplete Arbiter",
		shortDesc: "This unit's Fairy, Steel, and Dark type attacks have their power boosted by 33%.",

        onModifySpAPriority: 5,
		onModifySpA(atk, attacker, defender, move) {
			if (move.type === 'Dark' || 'Steel' || 'Fairy') {
				this.debug('Incomplete Arbiter boost');
				return this.chainModify(1.33);
			}
		},

		flags: {},
	},
	bloodbath: {
		name: "Bloodbath",
		shortDesc: "Lose 10% of your max HP if you use an attacking move but inflict Light Possession's effect. Gains 25% of the damage dealt back as health.",
		flags: {},
        
		/*Hope this works...*/
        onSourceDamagingHit(damage, target, source, move) {
		
	    target.addVolatile('bleed', source);
        this.damage(source.baseMaxhp / 10, source, source);
		},
		
	},
	directorofherrolesnamesake: {
		name: "Director of Her Role's Namesake",
		shortDesc: "This unit and its allies take 15% less damage from all direct sources. All moves this unit use deplete 1 extra PP upon use; restore 1 PP to the last used move at the start of each turn.",
		flags: {},

		onStart(pokemon) {
			this.add('-ability', pokemon, 'directorofherrolesnamesake');
		},
    
        onResidual(pokemon) {
			if (pokemon.activeMoveActions >= 2) {
			const lastusedMove = pokemon.lastMove.id;
			pokemon.deductPP(lastusedMove, -1);
			};
		},

		onSourceDeductPP(target, source, move) {
			return 1;
		},

	},
	floorofhistorypatronlibrarian: {
		name: "Floor of History Patron Librarian",
		shortDesc: "All moves this unit use deplete 1 extra PP upon use; restore 1 PP to the last used move at the start of each turn. Unit's moves do not make contact.",
		flags: {},
	},
	flooroflitpatronlibrarian: {
		name: "Floor of Lit. Patron Librarian",
		shortDesc: "All moves this unit use deplete 1 extra PP upon use; restore 1 PP to the last used move at the start of each turn. Unit and their allies have the count of all statuses doubled when applying them on an opponent. Does not apply to Stagger.",
		flags: {},
	},
	floorofartpatronlibrarian: {
		name: "Floor of Art Patron Librarian",
		shortDesc: "All moves this unit use deplete 1 extra PP upon use; restore 1 PP to the last used move at the start of each turn. Unit is immune to nonvolatile status effects with the exception of Sleep, Sleep will always end after 1 turn.",
		flags: {},
	},
	flooroflangpatronlibrarian: {
		name: "Floor of Lang. Patron Librarian",
		shortDesc: "All moves this unit use deplete 1 extra PP upon use; restore 1 PP to the last used move at the start of each turn. When switching in this unit will apply 3 counts of Feeble to 1 adjacent opponent. The unit's STAB moves inflict \"Target.\" When KO'ing a targeted opponent gain a +1 boost to Attack.",
		flags: {},
	},
	floorofsocscipatronlibrarian: {
		name: "Floor of Soc. Sci. Patron Librarian",
		shortDesc: "All moves this unit use deplete 1 extra PP upon use; restore 1 PP to the last used move at the start of each turn. Moves used by this unit will inflict 2 Feeble on itself. * If this unit has Feeble and is targeting an ally their moves will heal the ally for 1/8th of their maximum HP and apply 1 Protection next turn. * If this unit has Feeble and is targeting an opponent deal +15% more damage for each stack of Feeble onnself and heal 10% of the damage dealt. * Status moves and moves that restore PP remove all stacks of Feeble. (Counts of Stagger and Target do not contribute to bonus damage count.)",
		flags: {},
	},
	floorofreligionpatronlibrarian: {
		name: "Floor of Religion Patron Librarian",
		shortDesc: "All moves this unit use deplete 1 extra PP; restore 1 PP to the last used move at the start of each turn. This unit's moves deal 0.5x damage if they are not hit before using them; 2x if they are hit before using them. When above 60% HP take 10% less damage, when under 60% HP take 10% more damage.",
		flags: {},
	},
	floorofphilopatronlibrarian: {
		name: "Floor of Philo. Patron Librarian",
		shortDesc: "All moves this unit use deplete 1 extra PP; restore 1 PP to the last used move at the start of each turn. This unit's Fairy, Dark, and Steel attacks all deal 33% more damage. This unit is immune to redirection and their attacks inflict 1 count of Sin.",
		flags: {},
	},
	floorofgenworkspatronlibrarian: {
		name: "Floor of Gen. Works Patron Librarian",
		shortDesc: "All moves this unit use deplete 1 extra PP; restore 1 PP to the last used move at the start of each turn. This unit takes 15% less damage from non super effective moves. If Angela is on the field gain a +1 Defense boost.",
		flags: {},
	},
	blindingfury: {
		name: "Blinding Fury",
		shortDesc: "This unit takes 10% more damage from all direct sources. If Angela is on the field gain a +1 Attack boost. Deal 1.5x more damage while statused.",
		flags: {},
	},
	flooroftechnologicalsciencespatronlibrarian: {
		name: "Floor of Technological Sciences Patron Librarian",
		shortDesc: "All moves this unit use deplete 1 extra PP; restore 1 PP to the last used move at the start of each turn. Upon taking a kill gain all PP back on all moves.",
		flags: {},
	},
	floorofnatscipatronlibrarian: {
		name: "Floor of Nat. Sci Patron Librarian",
		shortDesc: "All moves this unit use deplete 1 extra PP; restore 1 PP to the last used move at the start of each turn. This unit takes 1.5x less damage from Ground, Poison, Grass, Fire, Rock, and Water type attacks.",
		flags: {},
	},
	forjustice: {
		name: "For Justice",
		shortDesc: "This unit is weaker to Fire and immune to Bleed damage. Bleed heals this unit. If this unit is faster than the target deal 15% more damage on move use.",
		flags: {},
	},
	bloodfeast: {
		name: "Bloodfeast",
		shortDesc: "This unit is weaker to Fire. Gain Bloodfeast equal to the amount of Bleed damage dealt to all units on the field. If targets of moves this unit use have Bleed heal (20+X)% of damage dealt with X being the current stack or Bleed on self. (Maximum of 40%)",
		flags: {},
	},
	whatiscast: {
		name: "What Is Cast",
		shortDesc: "This unit's normal type moves are turned to Ice type and gain a 1.25x boost as well as 1/3rd of their HP being restored upon eating a berry.",

		onModifyTypePriority: -1,
		onModifyType(move, pokemon) {
			const noModifyType = [
				'judgment', 'multiattack', 'naturalgift', 'revelationdance', 'technoblast', 'terrainpulse', 'weatherball',
			];
			if (move.type === 'Normal' && !noModifyType.includes(move.id) &&
				!(move.isZ && move.category !== 'Status') && !(move.name === 'Tera Blast' && pokemon.terastallized)) {
				move.type = 'Ice';
				move.typeChangerBoosted = this.effect;
			}
		},

		onBasePowerPriority: 28,
		onBasePower(basePower, pokemon, target, move) {
			if (move.typeChangerBoosted === this.effect) return this.chainModify([4915, 4096]);
		},

		onEatItem(item, pokemon) {
			this.heal(pokemon.baseMaxhp / 3)
		},
          
		flags: {},
	},
	disposalfailure: {
		name: "Disposal Failure",
		shortDesc: "Upon switch in this unit will begin a 4 turn count down timer. Once the timer hits 0 if this unit has \"Hello\" and \"Goodbye\" in their move slots and are on the field permanently transform into Nothing There (Metamorphisis) and cleanse all status on self.",
		flags: {},
	},
	breaching: {
		name: "Breaching",
		shortDesc: "Upon taking a kill this unit will heal 17% of their maximum HP.",
		flags: {},
	},
	lavacrumsanguinis: {
		name: "Lavacrum Sanguinis",
		shortDesc: "Every hit this unit deals to a target with Bleed gives 1 Heightened Emotions. At 3 H.E transform into the Red Gaze permanently. Moves change while in this form.",
		flags: {},
	},
	bloodytears: {
		name: "Bloody Tears",
		shortDesc: "Take 10% fixed damage at the end of every turn. This unit's moves heal 50% of damage dealt.",
		flags: {},
	},
	blissofexecution: {
		name: "Bliss of Execution",
		shortDesc: "This unit's Normal and Fighting type moves can hit Ghost types. This unit's Normal type moves deal 100% more damage to Steel types while they take 50% less damage from Steel type attacks.",
		flags: {},
	},
	horadefiesta: {
		name: "Hora de Fiesta",
		shortDesc: "This unit's attacks inflict a -1 Speed debuff to anyone they hit. They will also copy any dance moves used by anyone on the field and their adjacent opponent's stat raises.",
		flags: {},
	},
	greatbigbrotherofthemiddle: {
		name: "Great Big Brother of the Middle",
		shortDesc: "This unit gains 1 \"Vendetta Mark\" each time they are hit and/or they land Counter, Your Payback, or Enough Games. If an ally is attacked gain an extra Vendetta Mark. When under 35% HP gain 3 Fragile every turn and deal 30% more damage.",
		flags: {},
	},
	receivingarts9binding: {
		name: "Receiving Arts 9: Binding",
		shortDesc: "When hit by a contact move inflict a -1 Speed debuff on the attacker. When hitting a unit at -6 Speed inflict Stagger on the target and raise their speed to +0.",
		flags: {},
	},
	anunfamiliarbanquet: {
		name: "An Unfamiliar Banquet",
		shortDesc: "This unit is weaker to Fire. Gain Bloodfeast equal to the amount of Bleed damage dealt to all units on the field. If targets of moves this unit use have Bleed heal 30% of damage dealt. If this unit has healed more than 15% of their HP in an attack or has gained bleed gain a 2 Fragile, a -1 Speed debuff, and a +1 Attack boost next turn.",
		flags: {},
	},
	tiantuistarsblade: {
		name: "Tiantui Star's Blade",
		shortDesc: "Start with 6 \"Tigermark Rounds\" upon first time switching into the field. At <60% HP automatically reload and gain 6 \"Savage Tigermark Rounds.\" All moves consume ammo; deal extra damage (10%/25% respectively per type) upon consumption.",
		flags: {},
	},
	extremeluck: {
		name: "Extreme Luck",
		shortDesc: "This unit's critical-hit ratio is raised by 2 stages.",
         
		onModifyMovePriority: -2,
		onModifyCritRatio(critRatio) {
			return critRatio + 2;
		},
		
		flags: {},
	},
	oracledevicecaduceus: {
		name: "Oracle Device [Caduceus]",
		shortDesc: "This unit's Slicing, Punching, Sound, Bullet, Bomb, Wind, and Pulse moves all have their damage boosted by 50%. Gain 1 Procuration [Hermes] after every attack. At turn start 95-%/75-%/65-% HP gain Unlock I/II/III.",
		flags: {},
	},
	efflorescedegoprocuration: {
		name: "Effloresced E.G.O::Procuration",
		shortDesc: "Turn end: Change into Effloresced E.G.O::Procuration if this unit has Unlock. Change back to Sora if this unit does not have Unlock. At 90-%/70-%/45-% HP gain Unlock I/II/III once per switch in.",
		flags: {},
	},
	resentment: {
		name: "Resentment",
		shortDesc: "This unit gains 1 \"The Middle - Grudge\" each time they are hit and/or they land Counter, Mirror Coat, or Rule Violation!!  At turn end if at 40-% HP max out The Middle - Grudge stacks on self. If hit by a contact move inflict 2 Feeble on the attacker at attack end.",
		flags: {},
	},
	imprettysurethemiddleneverforgets: {
		name: "I'm pretty sure the Middle never forgets",
		shortDesc: "This unit gains 1 \"The Middle - Grudge\" each time they are hit and/or they land Counter, Mirror Coat, or I'll Get You Back For This...! At turn end if at 40-% HP max out The Middle - Grudge stacks on self. Attacks dealt by this unit heal X*2% of damage dealt with X being The Middle - Grudge on self.",
		flags: {},
	},
	superposedafterimage: {
		name: "Superposed Afterimage",
		shortDesc: "This unit's critical-hit ratio is increased by 1 stage and gains 2 Bladetrail [Afterimage] after every attack; 4 if the attack is Super Effective. If Bladetrail [Afterimage] stack is >33 gain the \"Focus Energy\" status. Gain Disjunction for every X/2 Bladetrail [Afterimage] on self at turn start.",
		flags: {},
	},
	deepcontemplation: {
		name: "Deep Contemplation",
		shortDesc: "This unit is immune to Taunt, Confusion, Encore, Fake Out, Imprison, Parting Shot and Intimidate; Heal 20% of maximum HP upon one of these being used against it. This unit is immune to entry hazards",
		flags: {},
	},
	dimensionalbagezra: {
		name: "Dimensional Bag [Ezra]",
		shortDesc: "This unit's primary type changes depending on the move used. Upon attacking inflict 1 Feeble to the target.",
		flags: {},
	},
	gugnir: {
		name: "Gugnir",
		shortDesc: "This unit's attacks inflict 2 Bleed. Upon attacking another unit convert all of their Volatile status and their counts into Bleed. Upon attacking a unit with Bleed inflict a -1 Speed debuff. Take 50% less damage from units with status ailments.",
		flags: {},
	},
	dawnofficerookie: {
		name: "Dawn Office - Rookie",
		shortDesc: "When this unit would otherwise faint their HP does not drop to 0; instead fully heal and transform into Effloresced E.G.O::Waxen Pinion permanently and gain a new moveset. If opponents are burned at turn end deal a fixed 6% HP damage to them.",
		flags: {},
	},
	unstableshellofego: {
		name: "Unstable Shell of Ego",
		shortDesc: "Changes between forms depending on moves used. Deal 1.1x more damage at 50-% HP. In Searing Sword form change \"Searing Sword\" to \"Blazing Strike.\"",
		flags: {},
	},
	dawnofficeseonbae: {
		name: "Dawn Office - Seonbae",
		shortDesc: "This unit is immune to and draws in Fire type moves; gain +1 Special Defense boost when hit by one. Heal 25% of damage dealt to Burned targets and apply 2 Feeble to them next turn. If this unit is the last unit available gain a +1 Speed, Special Attack, and Defense boost on switch-in.",
		flags: {},
	},
	dawnofficeguardian: {
		name: "Dawn Office - Guardian",
		shortDesc: "This unit summons Harsh Sunlight upon switching in. If there are Burned targets at turn end deal an extra 6% fixed HP damage to them and all allies and self gain 1 Protection next turn. If 30-% HP gain 2 Protection instead.",
		flags: {},
	},
	resonance: {
		name: "Resonance",
		shortDesc: "This unit's moves gain the Sound tag and bypass Substitute. Immune to Sound moves. If this unit moves before their target deal 1.4x more damage.",
		flags: {},
	},
	ragingtorrent: {
		name: "Raging Torrent",
		shortDesc: "If the Prescript was fulfilled this turn at 4+ Grace of the Prescript copy the move the opponent adjacent to you used at 1.15x power at the end of the turn. Gain one extra Grace of the Prescript from the Prescript.",
		flags: {},
	},
	breakingpressure: {
		name: "Breaking Pressure",
		shortDesc: "If the Prescript was fulfilled this turn attacks hit through Protect for 0.75x of the original damage and resisted hits deal 1.25x more damage.",
		flags: {},
	},
	willoftheprescripts: {
		name: "Will of the Prescripts",
		shortDesc: "When this unit has Feeble, Karmic Consequence, or Fragile consume all or it on self to heal by (Stacks Consumed x 2)%. Gain Grace of the Prescript after every attack regardless of if it would fulfill the Prescript.",
		flags: {},
	},
	distortedblade: {
		name: "Distorted Blade",
		shortDesc: "When this unit would be hit by an ineffective move heal by the amount of damage they would have taken * 1.5 instead, Super-Effective moves deal 1.25x damage. This unit gains an immunity to priority moves and status.",
		flags: {},
	},
	finishingtouch: {
		name: "Finishing Touch",
		shortDesc: "When this unit hits another unit, inflict Target on them. This unit and their allies are immune to priority. If this unit has a stat lowered by another unit lower the attackers stats instead.",
		flags: {},
	},
};
