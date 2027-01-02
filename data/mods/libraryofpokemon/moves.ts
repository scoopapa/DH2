export const Moves: import('../../../sim/dex-moves').ModdedMoveDataTable = {

	/*
	placeholder: {
		name: "",
		type: "",
		category: "",
		basePower: 0,
		accuracy: 100,
		pp: 10,
		noPPBoosts: true,
		shortDesc: "",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "", target);
		},
		secondary: null,
		target: "normal",
	},
	*/

	scaldingcoffee: {
		name: "Scalding Coffee",
		type: "Water",
		category: "Special",
		basePower: 80,
		accuracy: 100,
		pp: 12,
		noPPBoosts: true,
		shortDesc: "Spawns the Sea of Fire effect for 4 turns.",
		desc: "For 4 turns any active unit on the opponents side of the field will take 1/10th of their health in damage. Acts like the Sea of Fire effect.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},

        onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Hydro Pump", target);
		},

		onHit(target, source, move) {
        if (!target.side.sideConditions['firepledge']) {
			target.side.addSideCondition('firepledge');
			target.side.sideConditions['firepledge'].duration = 4;
			this.add('-fieldactivate', 'move: Fire Pledge');
		};
		},

		secondary: null,
		target: "normal",
	},
	cascadingclockwork: {
		name: "Cascading Clockwork",
		type: "Normal",
		category: "Special",
		basePower: 80,
		basePowerCallback(pokemon, target, move) {
			let bp = move.basePower;
			if (this.field.pseudoWeather.cascadingclockwork) {
				bp = move.basePower * this.field.pseudoWeather.cascadingclockwork.multiplier;
			}
			this.debug('BP: ' + move.basePower);
			return bp;
		},
		accuracy: 100,
		pp: 18,
		noPPBoosts: true,
		shortDesc: "Powers up with each consecutive use. Target: -1 Spe. 5th hit: -2 SpDef.",
		desc: "This attack powers up with each semi-consecutive use (1 turn margin of error). The 5th consecutive hit will harshly lower the target's Special Defense. Every hit lowers the target's speed.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},

		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Hyper Voice", target);
			this.add('-anim', pokemon, "Psychic", target);
		},

		onTry() {
			this.field.addPseudoWeather('cascadingclockwork');
		},
		condition: {
			duration: 3,
			onFieldStart() {
				this.effectState.multiplier = 1;
			},
			onFieldRestart() {
				if (this.effectState.duration !== 3) {
					this.effectState.duration = 3;
					if (this.effectState.multiplier < 5) {
						this.effectState.multiplier++;
					}
				}
			},

			onHit(target) {
            if (this.effectState.multipler == 5) {
            this.boost({spd: -2}, target)
			};
			},
		},
		secondary: {
			chance: 100,
			boosts: {
            spe: -1,
			},
		},
		target: "normal",
	},
	seedoflight: {
		name: "Seed of Light",
		type: "Grass",
		category: "Special",
		basePower: 80,
		accuracy: 100,
		pp: 24,
		noPPBoosts: true,
		shortDesc: "Upon use, the target will be marked with the (Light Posession) effect.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, bullet: 1},
		volatileStatus: 'seedoflight',
		condition: {
        
		onStart(pokemon) {
		this.add('-start', pokemon, 'move: Seed of Light');
		this.add('-start', pokemon, 'Seed of Light');
		},
        
        onEffectiveness(typeMod, target, type, move) {
				if (move.type !== 'Ghost' || move.type !== 'Psychic') return;
				if (!target) return;
				if (type !== target.getTypes()[0]) return;
				return typeMod + 1;
			},

			onResidualOrder: 8,
			onResidual(pokemon) {
				const target = this.getAtSlot(pokemon.volatiles['seedoflight'].sourceSlot);
				if (!target || target.fainted || target.hp <= 0) {
					this.debug('Nothing to leech into');
					return;
				};
				const damage = this.damage(pokemon.baseMaxhp / 11, pokemon, target);
				if (damage) {
					this.heal(damage, target, pokemon);
				};
		     },
	},
		secondary: null,
		target: "normal",
	},
	wristcutter: {
		name: "Wrist Cutter",
		type: "Ghost",
		category: "Status",
		basePower: 0,
		accuracy: 100,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "Upon use, if target is at 20% HP or lower instantly KO them. Fails otherwise. Does not bypass Protect. Cannot be used two turns in a row.",
		priority: -7,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Aerial Ace", target);
		},

		onTryMove(target, source, move) {
        if (target.hp > target.maxhp * 0.75) {
			this.add('-fail', source);
			this.hint("Bloodbath can only hit if the target is under 20% of their max HP!")
		}
		},

		onHit(target, source, move) {
        if (target.hp <= target.maxhp * 0.75) {
			target.faint();
			this.add('-message', `${target.name} jumped into the Bloodbath! They weren't strong enough..`)
		} 
	    },

		secondary: null,
		target: "normal",
	},
	tokenoffriendship: {
		name: "Token of Friendship",
		type: "Psychic",
		category: "Status",
		basePower: 0,
		accuracy: true,
		pp: 16,
		noPPBoosts: true,
		shortDesc: "\"A teardrop fell from the child's dewy eyes, as stars showered from the sky. The world falls into a slumber, trapped in an ecstatic lullaby.\" (Heal 1/6th of your HP and inflict the target with a -1 Defense drop. If user moves before target reduce damage dealt to user by 15% for the turn.)",
		priority: 0,
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Wish", target);
		},

		onTry(pokemon) {
        pokemon.addVolatile('tokenoffriendship')
		},
		condition: {
           duration: 1,

		   onStart(pokemon) {
			this.add('-message', `${pokemon.name} took the Child of the Galaxy's Token!`)
           this.add('-start', pokemon, 'Token', '[silent]');
		   },


		   onSourceModifyDamage(damage, source, target, move) {
			if (target.newlySwitched || this.queue.willMove(target)) {
			return this.chainModify(0.85);
			};
		   },

		   onEnd(pokemon) {
            this.add('-end', pokemon, 'Token')
		   },
		},
		flags: {protect: 1, mirror: 1, metronome: 1},

		onTryMove(pokemon) {
        this.heal(pokemon.baseMaxhp/6)
		},

		secondary: {
		chance: 100,
		boosts: {
        def: -1
		},
	},
		target: "normal",
	},
	shyness: {
		name: "Shyness",
		type: "Psychic",
		category: "Physical",
		basePower: 80,
		basePowerCallback(pokemon, target, move) {
        if (target.newlySwitched || this.queue.willMove(target)) {
		this.hint("Shyness boost!")
		return move.basePower * 1.25;
		}
		this.hint("No shyness boost..")
		return move.basePower;
	  },
		accuracy: 100,
		pp: 32,
		noPPBoosts: true,
		shortDesc: "Restore 2 PP to last used move. 1.25 power if user moves first.",
		desc: "\"It's a good day! Are you still shy today?\" Restore 2 PP to your move used last turn. Damage is multiplied by 1.25x if the user moves first.",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		beforeMoveCallback(source) {
        if (source.activeMoveActions >= 1) {
        const lastusedmove = source.lastMove?.id;
		source.deductPP(lastusedmove, -2);
		}
		},

		onPrepareHit(target, pokemon, move) {
		this.attrLastMove('[still]');
		this.add('-anim', pokemon, "Bitter Malice", target);
		},

		secondary: null,
		target: "normal",
	},
	leanbloodywings: {
		name: "Lean, Bloody Wings",
		type: "Fire",
		category: "Physical",
		basePower: 90,
		accuracy: 100,
		pp: 16,
		noPPBoosts: true,
		shortDesc: "Restore 3 PP to last move. Apply 2 Bleed.",
		desc: "\"Don't look away, just keep your eyes on it. Contain it in your sight.\" (Restore 3 PP to your move used last turn. (Cannot be this move. If it is, apply to the last used move that is not this.) Apply 2 counts of Bleed.)",
		priority: 0,
		beforeMoveCallback(source) {
        if (source.activeMoveActions >= 1) {
		const lastusedmove = source.lastMove?.id;
		source.deductPP(lastusedmove, -3)
		}
		},

		onTry(pokemon) {
        pokemon.addVolatile('leanbloodywings')
		},
		condition: {
        duration: 1,
		onStart(source, target) {
			this.add('-start', source, "Lean Bloody Wings");
			target.addVolatile('bleed', source);
		},

		onEnd(pokemon) {
			this.add('-end', pokemon, 'Lean Bloody Wings')
		}
		},
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		
		onPrepareHit(target, pokemon, move) {
		this.add('-anim', pokemon, "Multi-Attack", target);
		},

		secondary: null,
		target: "normal",
	},
	displayofaffection: {
		name: "Display of Affection",
		type: "Steel",
		category: "Physical",
		basePower: 85,
		basePowerCallback(pokemon, target, move) {
        if (pokemon.volatiles['displayofaffection']) {
        return move.basePower * 1.2;
		this.hint("DoA boost!")
		};
		this.hint("No DoA boost..")
		return move.basePower;
		},
		accuracy: 100,
		pp: 32,
		noPPBoosts: true,
		shortDesc: "\"Its memories began with a warm hug.\" (Consume 2 PP on your last used move to gain a 1.2x damage boost on this attack and infatuate the target.",
		priority: 0,
		beforeMoveCallback(source) {
		if (source.activeMoveActions >= 1) {
        const lastusedmove = source.lastMove?.id
		source.deductPP(lastusedmove, 2)
		}; 
		},

		onTry(pokemon) {
        pokemon.addVolatile('displayofaffection');
		},
		
		condition: {
        duration: 1,
		onStart(source) {
        this.add('-start', source, 'Affection');

		},
		onEnd(pokemon) {
        this.add('-end', pokemon, 'Affection')
		}
		},
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
		
		onPrepareHit(target, pokemon, move) {
		this.add('-anim', pokemon, "Let's Snuggle Forever", target);
		},

		secondary: {
			chance: 100,
			volatileStatus: 'attract',
		},
		target: "normal",
	},
	coffin: {
		name: "Coffin",
		type: "Ghost",
		category: "Special",
		basePower: 70,
		accuracy: 90,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "\"Where does one go when they die?\" (If user moves before target: Consume 4 PP on the last used move by the user and apply Staggered to the target next turn. Effect will not apply if target moves or switches out before the user. Cannot be used 2 turns in a row.)",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, bullet: 1},
		secondary: null,
		target: "normal",
	},
	loosenup: {
		name: "Loosen Up",
		type: "Fighting",
		category: "Physical",
		basePower: 60,
		accuracy: 100,
		pp: 48,
		noPPBoosts: true,
		shortDesc: "Recover 2 PP on last used move.",
		desc: "\"We're actually leagues nicer than those Office fucks who exploit and abandon each other with every breath.\"  Restore 2 PP to the move used by the user last turn.",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		secondary: null,
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Calm Mind", target);
		},

		beforeMoveCallback(source) {
        if (source.activeMoveActions >= 1) {
        const lastusedmove = source.lastMove?.id;
		source.deductPP(lastusedmove, -2);
		}
		},
		target: "normal",
	},
	fence: {
		name: "Fence",
		type: "Steel",
		category: "Physical",
		basePower: 80,
		accuracy: true,
		pp: 32,
		noPPBoosts: true,
		shortDesc: "1 Protection to you and ally and +1 PP to last used move for you.",
		desc: "(Apply 1 Protection to you and your allies at the start of next turn and restore 1 PP to the moves used by you both last turn.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
		secondary: null,
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Double Team", target);
			this.add('-anim', pokemon, "Mach Punch", target);
		},
		beforeMoveCallback(source) {
        if (source.activeMoveActions >= 1) {
        const lastusedmove = source.lastMove?.id;
		source.deductPP(lastusedmove, -1);
		}
		},
		target: "normal",
	},
	standoff: {
		name: "Standoff",
		type: "Fighting",
		category: "Physical",
		basePower: 75,
		basePowerCallback(pokemon, target, move) {
        if (pokemon.volatiles['standoff']) {
		return move.basePower * 1.15
		}
		return move.basePower
		},
		accuracy: 100,
		pp: 24,
		noPPBoosts: true,
		shortDesc: "Heal 1/4th of damage dealt. Consume 1 PP: 1.15x damage boost.",
		desc: "Recover 25% of damage dealt on this attack. Consume 1 PP on the last used move to boost the damage of this attack by 15%.",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		drain: [1, 4],
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Upperhand", target);
		},

		beforeMoveCallback(source) {
        if (source.activeMoveActions >= 1) {
        const lastusedmove = source.lastMove?.id;
		source.deductPP(lastusedmove, 1);
		source.addVolatile('standoff');
		}
		},
		volatileStatus: 'standoff',
		condition: {
			duration: 1,
			onStart(pokemon) {
            this.add('-start', pokemon, 'Stand Off', '[Silent]')
			},
			onEnd(pokemon) {
            this.add('-end', pokemon, 'Stand Off', '[Silent]')
			},
		},
		secondary: null,
		target: "normal",
	},
	brawl: {
		name: "Brawl",
		type: "Fighting",
		category: "Physical",
		basePower: 60,
		accuracy: 100,
		pp: 16,
		noPPBoosts: true,
		shortDesc: "(Hits 2-3 times, each hit will boost its power by 1.33x. First hit is 100% Accuracy, each subsequent hit is 95% accurate each. Restore 1 PP to the move used last turn.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		// self: { boosts: {accuracy: 100} },
		secondary: null,
		target: "normal",
	},
	silentmist: {
		name: "Silent Mist",
		type: "Steel",
		category: "Physical",
		basePower: 60,
		accuracy: true,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "(Apply 2 Protection to yourself next turn. Inflict 1 stack of Bleed to the target next turn.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
		secondary: null,
		target: "normal",
	},
	cleanup: {
		name: "Clean Up",
		type: "Steel",
		category: "Physical",
		basePower: 60,
		accuracy: 100,
		pp: 16,
		noPPBoosts: true,
		shortDesc: "(Restore 2 PP to the users move used last turn. (Cannot be this move, if it is apply to the last used move that is not this one) Inflict 1 stack of Bleed to the target next turn.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
		secondary: null,
		target: "normal",
	},
	whet: {
		name: "Whet",
		type: "Steel",
		category: "Status",
		basePower: 0,
		accuracy: true,
		pp: 12,
		noPPBoosts: true,
		shortDesc: "(If user is faster than target: Restore 2 PP to the move used last turn. Next attack does 1.15x damage. Fails if user is slower than target.)",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		// boosts: {atk: 1},
		secondary: null,
		target: "normal",
	},
	lowatnighthighatday: {
		name: "Low at Night, High at Day",
		type: "Steel",
		category: "Physical",
		basePower: 60,
		accuracy: 100,
		pp: 12,
		noPPBoosts: true,
		shortDesc: "(Consume 1 PP on the last used move: Gain a +1 Speed boost.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		// self: { boosts: {spe: 1} },
		secondary: null,
		target: "normal",
	},
	shufflehands: {
		name: "Shuffle Hands",
		type: "Psychic",
		category: "Status",
		basePower: 0,
		accuracy: true,
		pp: 16,
		noPPBoosts: true,
		shortDesc: "(Consume 1 PP on the move with the lowest PP to reduce all oncoming damage for this turn by 10%. Sometimes moves first.)",
		priority: 1,
		flags: {protect: 1, mirror: 1, metronome: 1},
		secondary: null,
		target: "Self",
	},
	flipthetable: {
		name: "Flip the Table",
		type: "Fighting",
		category: "Physical",
		basePower: 80,
		accuracy: 100,
		pp: 24,
		noPPBoosts: true,
		shortDesc: "(Consume 2 extra PP (stacks with abilities) on this move to gain a +1 Speed Boost and inflict the enemy with a -2 Speed Debuff.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		// secondary: { chance: 100, boosts: {spe: -2} },
		secondary: null,
		target: "normal",
	},
	laceration: {
		name: "Laceration",
		type: "Poison",
		category: "Physical",
		basePower: 75,
		accuracy: 100,
		pp: 16,
		noPPBoosts: true,
		shortDesc: "(Consume 2 PP on the last used move: Inflict 6 counts of Bleed to the enemy. Then inflict 1 count of Feeble next turn. Cannot be used 2 turns in a row.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
		secondary: null,
		volatileStatus: 'laceration',
		target: "normal",
		beforeMoveCallback(source) {
        const lastusedmove = source.lastMove?.id;
		source.deductPP(lastusedmove, 2);
		},

		onTry(pokemon) {
        pokemon.addVolatile('laceration');
		},

		condition: {
        duration: 1,
		onStart(source, target) {
        this.add('-start', source, 'laceration');
		target.addVolatile('bleed', source)
		},

		onEnd(source) {
        this.add('-end', source, 'laceration')
		},
		},
	},
	strikedown: {
		name: "Strike Down",
		type: "Steel",
		category: "Physical",
		basePower: 100,
		accuracy: 100,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "\"Good… You’re growing strong, slowly but steadily.\" (30% of the damage dealt is returned as health to the user. Consume 2 PP on this move to power up the damage of this move by 1.15x)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
		secondary: null,
		target: "normal",
	},
	todaysexpression: {
		name: "Today's Expression",
		type: "Psychic",
		category: "Special",
		basePower: 80,
		accuracy: 100,
		pp: 12,
		noPPBoosts: true,
		shortDesc: "(Consume 2 PP on the last used move: 10% Damage reduction for this turn and deal 25% more damage to targets under 50% HP.)",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		secondary: null,
		target: "normal",
	},
	sanguinedesire: {
		name: "Sanguine Desire",
		type: "Fire",
		category: "Special",
		basePower: 70,
		accuracy: 100,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "(Consume 2 PP on last used move to deal (X/2)*10% (Will always be 10% if target has 1 Bleed) more damage to the target with X being their current Bleed count. After attack cut current bleed stack on target in half.)",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		// secondary: { chance: 100, boosts: {atk: 1} },
		secondary: null,
		target: "normal",
	},
	redeyes: {
		name: "Red Eyes",
		type: "Poison",
		category: "Special",
		basePower: 60,
		accuracy: 85,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "(Inflict the target with 2 Feeble and a -2 Speed debuff. Consume 2 extra PP on this move.)",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		// secondary: { chance: 100, boosts: {spe: -2} },
		secondary: null,
		target: "normal",
	},
	laetitia: {
		name: "Laetitia",
		type: "Fairy",
		category: "Special",
		basePower: 40,
		accuracy: 100,
		pp: 4,
		noPPBoosts: true,
		shortDesc: "(The targets will be forced to use \"Small Gift\" next turn. Consume 1 PP on the last used move. Cannot be used 2 turns in a row.)",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		secondary: null,
		target: "All Adjacent Opponents",
	},
	smallgift: {
		name: "Small Gift",
		type: "Normal",
		category: "Status",
		basePower: 0,
		accuracy: true,
		pp: 24,
		noPPBoosts: true,
		shortDesc: "(The unit that uses this move takes 15% of their HP as damage. Gain 1 Protection next turn.)",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		secondary: null,
		target: "Self",
	},
	blackswan: {
		name: "Black Swan",
		type: "Dark",
		category: "Special",
		basePower: 70,
		accuracy: 100,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "(Drain 3 PP from the target's last used moves. Restore 3 PP to the user's move used last turn. Cannot be used 2 turns in a row.)",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		secondary: null,
		target: "All Adjacent Opponents",
	},
	pleasure: {
		name: "Pleasure",
		type: "Poison",
		category: "Physical",
		basePower: 50,
		accuracy: 100,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "\"Just a little taste of heaven won’t hurt, right?\" (Hits 4 times. Consume 2 PP on the move used last turn to boost the damage of the first hit by 15%. Inflict 2 counts of Bleed for each hit.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		secondary: null,
		target: "normal",
	},
	dacapo: {
		name: "Da Capo",
		type: "Psychic",
		category: "Special",
		basePower: 10,
		accuracy: true,
		pp: 4,
		noPPBoosts: true,
		shortDesc: "\"Legato. Please don’t try to end this performance.\" (Consume 4 PP on the move used last turn to inflict 1 Feeble on the target next turn. Drain 2 PP from the opponents last used move and reduce their speed to 50% of its value for the next turn only. Cannot be used 2 turns in a row.)",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, sound: 1},
		// secondary: { chance: 100, boosts: {spe: -50} },
		secondary: null,
		target: "All Adjacent Opponents",
	},
	degradedlock: {
		name: "Degraded Lock",
		type: "Fairy",
		category: "Special",
		basePower: 40,
		accuracy: 100,
		pp: 16,
		noPPBoosts: true,
		shortDesc: "(Restore 1 PP to the move used last turn. Remove 2 PP from the target's last used move.)",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		secondary: null,
		target: "normal",
	},
	degradedfairy: {
		name: "Degraded Fairy",
		type: "Fairy",
		category: "Special",
		basePower: 60,
		accuracy: 100,
		pp: 16,
		noPPBoosts: true,
		shortDesc: "(Restore 2 PP to the user's move used last turn. Inflict 2 Fairy to the target.)",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		secondary: null,
		target: "normal",
	},
	degradedshockwave: {
		name: "Degraded Shockwave",
		type: "Dark",
		category: "Special",
		basePower: 60,
		accuracy: 100,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "(Consume 2 PP on the move used last turn to give a +1 Defense boost  and 1 Protection to all allies and self. Inflict 1 Feeble to the target.)",
		priority: 1,
		flags: {protect: 1, mirror: 1, metronome: 1},
		// self: { boosts: {def: 1} },
		secondary: null,
		target: "normal",
	},
	degradedchain: {
		name: "Degraded Chain",
		type: "Steel",
		category: "Special",
		basePower: 90,
		accuracy: 100,
		pp: 12,
		noPPBoosts: true,
		shortDesc: "(Consume 2 PP on the move used last turn to inflict Sealed and 1 count of Fairy to the target. Cannot be used 2 turns in a row.)",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, contact: 1},
		secondary: null,
		target: "normal",
	},
	degradedpillar: {
		name: "Degraded Pillar",
		type: "Dark",
		category: "Special",
		basePower: 70,
		accuracy: 100,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "(Inflict 3 Fairy to the target. Inflict a -1 Speed debuff to the target.)",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, contact: 1, bullet: 1},
		// secondary: { chance: 100, boosts: {spe: -1} },
		secondary: null,
		target: "normal",
	},
	shatteredmirror: {
		name: "Shattered Mirror",
		type: "Flying",
		category: "Special",
		basePower: 80,
		accuracy: 100,
		pp: 16,
		noPPBoosts: true,
		shortDesc: "(+25% damage if target is under 60% HP. Targets the target's lower defensive stat.)",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, contact: 1},
		secondary: null,
		target: "normal",
	},
	theswordsharpenedwithtears: {
		name: "The Sword Sharpened With Tears",
		type: "Fairy",
		category: "Physical",
		basePower: 75,
		accuracy: 100,
		pp: 24,
		noPPBoosts: true,
		shortDesc: "(Inflict 2 Sealed on the opponent next turn.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		secondary: null,
		target: "normal",
	},
	nihil: {
		name: "Nihil",
		type: "Dark",
		category: "Status",
		basePower: 0,
		accuracy: 85,
		pp: 4,
		noPPBoosts: true,
		shortDesc: "(Consume all PP on the move used last turn to inflict 4 Feeble, a -4 Speed debuff, and Sealed to the target next turn.)",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		// boosts: {spe: -4},
		secondary: null,
		target: "All Adjacent Opponents",
	},
	mimicry: {
		name: "Mimicry",
		type: "Normal",
		category: "Status",
		basePower: 0,
		accuracy: true,
		pp: 10,
		noPPBoosts: true,
		shortDesc: "(Copy the opponents last used move. Heal by damage dealt if it is an attacking move. Inflict 10 Bleed.)",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		secondary: null,
		target: "normal",
	},
	internalbleeding: {
		name: "Internal Bleeding",
		type: "Fire",
		category: "Physical",
		basePower: 75,
		accuracy: 100,
		pp: 18,
		noPPBoosts: true,
		shortDesc: "(Deal 1% more damage for every Bleed on target and self. 100% chance to Burn. Inflict 6 Bleed and gain 6 Bleed on self.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
		// secondary: { chance: 100, status: 'brn' },
		secondary: null,
		target: "normal",
	},
	blindingbloodcleaver: {
		name: "Blinding Bloodcleaver",
		type: "Steel",
		category: "Physical",
		basePower: 90,
		accuracy: 100,
		pp: 16,
		noPPBoosts: true,
		shortDesc: "(Deal 1% more damage for every Bleed on target and self. 10% chance to Burn. Inflict 1 Fragile and 3 Bleed next turn.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
		// secondary: { chance: 10, status: 'brn' },
		secondary: null,
		target: "normal",
	},
	drowninblood: {
		name: "Drown In Blood",
		type: "Fire",
		category: "Physical",
		basePower: 80,
		accuracy: 100,
		pp: 12,
		noPPBoosts: true,
		shortDesc: "(Deal 1% more damage for every Bleed on target and self. Gain 11 Bleed, inflict 12 Bleed. 30% chance to Burn.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
		// secondary: { chance: 30, status: 'brn' },
		secondary: null,
		target: "normal",
	},
	funeralforadeadbloodfiend: {
		name: "Funeral for a Dead Bloodfiend",
		type: "Ghost",
		category: "Physical",
		basePower: 100,
		accuracy: 100,
		pp: 12,
		noPPBoosts: true,
		shortDesc: "(Deal 1% more damage for every Bleed on target and self. Gain 15 Bleed, inflict 21 Bleed.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
		secondary: null,
		target: "normal",
	},
	hello: {
		name: "Hello",
		type: "Rock",
		category: "Physical",
		basePower: 60,
		accuracy: 100,
		pp: 18,
		noPPBoosts: true,
		shortDesc: "(Targets the target's lower defensive stat. Deals 1.5x damage if this unit took damage before this attack. Is a Special Attack of SpA>Atk.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, bullet: 1},
		// self: { boosts: {atk: 1} },
		// self: { boosts: {atk: 1, spa: 1} },
		secondary: null,
		target: "normal",
	},
	goodbye: {
		name: "Goodbye",
		type: "Ghost",
		category: "Physical",
		basePower: 120,
		accuracy: 100,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "(This move cannot hit Flying types. Deals 2x damage to Ground, Fighting, Bug, and Steel types.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		secondary: null,
		target: "normal",
	},
	sanguinejoy: {
		name: "Sanguine Joy",
		type: "Fire",
		category: "Physical",
		basePower: 75,
		accuracy: true,
		pp: 16,
		noPPBoosts: true,
		shortDesc: "(Consume 25 Bloodfeast to heal 5% HP. If no Bloodfeast was consumed gain 5 Bleed on self. Deal 5% more damage for each Bleed stack on target. Inflict 5 Bleed on target.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		secondary: null,
		target: "normal",
	},
	hardblood: {
		name: "Hardblood",
		type: "Fire",
		category: "Physical",
		basePower: 60,
		accuracy: true,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "(Consume 200 Bloodfeast to heal 20% of this units current HP. If this unit doesnt have enough Bloodfeast gain 25 Bleed and activate it instantly. Inflict 5 Bleed. Deal 10% more damage for every Bleed on target(s).)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		secondary: null,
		target: "All Adjacent Opponents",
	},
	track: {
		name: "Track",
		type: "Psychic",
		category: "Physical",
		basePower: 80,
		accuracy: true,
		pp: 18,
		noPPBoosts: true,
		shortDesc: "(If target has more Bleed than the user deal 30% extra damage. Consume 50 Bloodfeast for a 5% damage boost. Increase Bloodfeast by damage dealt. Inflict 6 Bleed on self and target.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		secondary: null,
		target: "normal",
	},
	lasangre: {
		name: "La Sangre",
		type: "Fighting",
		category: "Physical",
		basePower: 70,
		accuracy: true,
		pp: 16,
		noPPBoosts: true,
		shortDesc: "(Consume 150 Bloodfeast to inflict a -1 Speed debuff on target and to gain a 50% damage bonus and 16 Bleed on Self. Inflict 8 bleed and heal 25% of damage dealt.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		// drain: [1, 4],
		// self: { boosts: {spe: -1} },
		secondary: null,
		target: "normal",
	},
	ambush: {
		name: "Ambush",
		type: "Fighting",
		category: "Physical",
		basePower: 60,
		accuracy: true,
		pp: 16,
		noPPBoosts: true,
		shortDesc: "(If target has more Bleed than the user deal 30% extra damage. Consume 60 Bloodfeast to gain a 15% extra damage bonus. If there is not enough Bloodfeast gain 10 Bleed and activate immediately. Increase Bloodfeast by damage dealt and inflict 4 Bleed.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		secondary: null,
		target: "normal",
	},
	impaling: {
		name: "Impaling",
		type: "Steel",
		category: "Physical",
		basePower: 80,
		accuracy: true,
		pp: 16,
		noPPBoosts: true,
		shortDesc: "(Increase damage dealt by 2% for every bleed on target. Inflict 4 Bleed on the target then activate every stack on them and return it as Bloodfeast on self.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		secondary: null,
		target: "normal",
	},
	ecstasyofblood: {
		name: "Ecstasy of Blood",
		type: "Fire",
		category: "Physical",
		basePower: 60,
		accuracy: true,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "(Activate every stack of bleed on target. If this effect did not proc gain 30 Bleed on self. Consume 150 Bloodfeast for a 75% damage bonus on this attack. Inflict 10 Bleed. If not enough Bloodfeast was consumed gain 15 Bleed on self.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		// self: { boosts: {atk: 150} },
		secondary: null,
		target: "normal",
	},
	wound: {
		name: "Wound",
		type: "Fighting",
		category: "Physical",
		basePower: 50,
		accuracy: true,
		pp: 24,
		noPPBoosts: true,
		shortDesc: "(Inflict 4 Bleed on target and self. Consume 60 Bloodfeast to deal 30% more damage. If not enough Bloodfeast was consumed gain 12 Bleed on self. Heal 25% of damage dealt.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		// drain: [1, 4],
		secondary: null,
		target: "normal",
	},
	topple: {
		name: "Topple",
		type: "Fighting",
		category: "Physical",
		basePower: 50,
		accuracy: true,
		pp: 24,
		noPPBoosts: true,
		shortDesc: "(Inflict 6 Bleed on self and target. Consume 100 Bloodfeast for a 100% damage bonus. If not enough Bloodfeast is consumed gain 10 Bleed on self.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		secondary: null,
		target: "normal",
	},
	yourpayback: {
		name: "Your Payback",
		type: "Fighting",
		category: "Physical",
		basePower: 0,
		accuracy: 100,
		pp: 32,
		noPPBoosts: true,
		shortDesc: "(If this unit is hit by an attack return double damage and apply 2 Feeble next turn. Gain 1 Vendetta Mark.)",
		priority: -6,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		// self: { boosts: {atk: 1} },
		secondary: null,
		target: "normal",
	},
	enoughgames: {
		name: "Enough Games",
		type: "Steel",
		category: "Physical",
		basePower: 0,
		accuracy: 100,
		pp: 32,
		noPPBoosts: true,
		shortDesc: "(Heal self by 50% of damage taken before this unit attacks. When hit return 1.25x damage. Gain 1 Vendetta Mark.)",
		priority: -6,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		secondary: null,
		target: "normal",
	},
	promisedsuffering: {
		name: "Promised Suffering",
		type: "Fighting",
		category: "Physical",
		basePower: 80,
		accuracy: 100,
		pp: 24,
		noPPBoosts: true,
		shortDesc: "(Consume 3 Vendetta Mark on this unit and raise the power of this attack by 30%. Inflict 1 Fragile next turn. Heal 20% of damage dealt.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		// drain: [20, 100],
		// self: { boosts: {atk: 30} },
		secondary: null,
		target: "normal",
	},
	watchyourback: {
		name: "Watch Your Back",
		type: "Steel",
		category: "Physical",
		basePower: 75,
		accuracy: 100,
		pp: 24,
		noPPBoosts: true,
		shortDesc: "(Heal 5% of this units HP. Inflict 2 Feeble. Deal 5% more damage for each Vendetta Mark on self. Inflict a -1 Speed debuff on the target. Consume 2 Vendetta Mark.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		// secondary: { chance: 100, boosts: {spe: -1} },
		secondary: null,
		target: "normal",
	},
	completeandtotalextermination: {
		name: "COMPLETE AND TOTAL EXTERMINATION!!!",
		type: "Fighting",
		category: "Physical",
		basePower: 95,
		accuracy: 0,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "(This moves accuracy increases by 10% for each Vendetta Mark on the user. At 5+ Vendetta Mark deal 50 + X% more damage with X being the stack of Vendetta Mark on the user. Gain a +1 Attack boost and gain (X - 2) Protection this turn with X being the stack of Vendetta Mark on the user. Consume all Vendetta Mark after attack.)",
		priority: 1,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		// self: { boosts: {accuracy: 10} },
		// self: { boosts: {atk: 1} },
		secondary: null,
		target: "All Adjacent Opponents",
	},
	burningthirst: {
		name: "Burning Thirst",
		type: "Fire",
		category: "Physical",
		basePower: 70,
		accuracy: true,
		pp: 16,
		noPPBoosts: true,
		shortDesc: "(Gain a +10% damage boost for every 10 Bleed on target. Max of 30%. Consume up to 50 Bloodfeast to gain a +1 Speed buff. Inflict 6 Bleed on target.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		// self: { boosts: {spe: 1} },
		secondary: null,
		target: "normal",
	},
	thesphere: {
		name: "The Sphere",
		type: "Fire",
		category: "Physical",
		basePower: 67,
		accuracy: 100,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "(Deal 1% more damage for each Bloodfeast on self (Max of 300%) and heal 30% of damage dealt. Consume all Bloodfeast on self and gain 5 Fragile and a -2 Speed debuff next turn.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, bullet: 1},
		// drain: [30, 100],
		// self: { boosts: {spe: -2} },
		secondary: null,
		target: "All Adjacent Opponents",
	},
	beimpaled: {
		name: "Be Impaled",
		type: "Steel",
		category: "Physical",
		basePower: 80,
		accuracy: 100,
		pp: 12,
		noPPBoosts: true,
		shortDesc: "(Inflict 4 Fragile on the target next turn. Remove all of their Bleed and gain it yourself. Increase Bloodfeast by amount of Bleed gained.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		secondary: null,
		target: "normal",
	},
	tripleslashblast: {
		name: "Triple Slash - Blast",
		type: "Rock",
		category: "Physical",
		basePower: 65,
		accuracy: 100,
		pp: 16,
		noPPBoosts: true,
		shortDesc: "(Consume 1 (2 in total) ammo (Regular/Savage Tigermark Rounds). 50% chance to burn. BP doubles if target is burned.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
		// secondary: { chance: 50, status: 'brn' },
		secondary: null,
		target: "normal",
	},
	blastingshatterslash: {
		name: "Blasting Shatterslash",
		type: "Fire",
		category: "Physical",
		basePower: 70,
		accuracy: 100,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "(Consume 2 (3 in total) ammo. Deal 25% more damage if ammo was consumed. 100% chance to Burn. Apply 10 Tremor - Scorch.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
		// secondary: { chance: 100, status: 'brn' },
		secondary: null,
		target: "normal",
	},
	tanglecleaver: {
		name: "Tanglecleaver",
		type: "Dragon",
		category: "Physical",
		basePower: 80,
		accuracy: 100,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "(Consume ALL ammo on self. Inflict X Tremor - Scorch by amount of ammo consumed. Activate Tremor - Scorch on target 2 times and then reduce their count by 2. 50% chance to burn. Reload ammo after attack. If under 40% and this move is used use \"Savage Tigerslayer's Perfected Flurry of Blades\" instead.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
		// secondary: { chance: 50, status: 'brn' },
		// self: { boosts: {atk: 1} },
		secondary: null,
		target: "normal",
	},
	savagetigerslayersperfectedflurryofblades: {
		name: "Savage Tigerslayer's Perfected Flurry of Blades",
		type: "Dragon",
		category: "Physical",
		basePower: 100,
		accuracy: true,
		pp: 10,
		noPPBoosts: true,
		shortDesc: "(100% chance to burn target. Consume 5 (6 in total) ammo. Apply 10 + X Tremor - Scorch with X being the amount of Volatile status on the target (including their counts). Activate Tremor - Scorch on target 5 times and reduce their count by 5. Deal 25% more damage if target is burned. Reload after attack. Deal 15% of damage back as recoil.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
		// recoil: [1, 3],
		// secondary: { chance: 100, status: 'brn' },
		// self: { boosts: {atk: 1} },
		secondary: null,
		target: "All Adjacent Opponents",
	},
	reloadingtiantuistarsblade: {
		name: "Reloading Tiantui Star's Blade",
		type: "Steel",
		category: "Physical",
		basePower: 0,
		accuracy: true,
		pp: 32,
		noPPBoosts: true,
		shortDesc: "(When hit return 1.25x damage. Reload all ammo (Normal/Savage Tigermark rounds) on self. 25% chance to Burn.)",
		priority: -6,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		// secondary: { chance: 25, status: 'brn' },
		secondary: null,
		target: "normal",
	},
	anatomize: {
		name: "Anatomize",
		type: "Psychic",
		category: "Physical",
		basePower: 100,
		accuracy: true,
		pp: 12,
		noPPBoosts: true,
		shortDesc: "(If target has 6+ Bleed deal 20% more damage. Inflict 8 Bleed and 1 Fragile next turn. Gain 1 Protection next turn)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
		secondary: null,
		target: "normal",
	},
	ruleviolation: {
		name: "Rule Violation!!",
		type: "Dark",
		category: "Physical",
		basePower: 0,
		accuracy: true,
		pp: 24,
		noPPBoosts: true,
		shortDesc: "(When hit by a physical attack return 2x damage. 25% chance to Burn. Deals 40% more damage if the user is under 50% HP.)",
		priority: -6,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		// secondary: { chance: 25, status: 'brn' },
		// self: { boosts: {atk: 1} },
		secondary: null,
		target: "normal",
	},
	stampofcompleteandtotalextermination: {
		name: "Stamp of Complete and Total Extermination!",
		type: "Dark",
		category: "Physical",
		basePower: 100,
		accuracy: 100,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "(Consume 10 The Middle - Grudge on self to gain a +1 Attack and Defense boost. Inflict 16 Bleed. 50% chance to paralyze. If target has 8+ Bleed heal by 10% of damage dealt.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		// secondary: { chance: 50, status: 'par' },
		// self: { boosts: {atk: 1, def: 1} },
		secondary: null,
		target: "normal",
	},
	illgetyoubackforthis: {
		name: "I'll Get You Back for This...!",
		type: "Fighting",
		category: "Physical",
		basePower: 0,
		accuracy: true,
		pp: 24,
		noPPBoosts: true,
		shortDesc: "(When hit, return 2x damage. Inflict 4 Bleed. Gain 1 The Middle - Grudge. Heals 20% of damage dealt if under 40% HP.)",
		priority: -6,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		// drain: [20, 100],
		secondary: null,
		target: "normal",
	},
	violetbreakingslam: {
		name: "Violet~ Breaking Slam!",
		type: "Ground",
		category: "Physical",
		basePower: 100,
		accuracy: true,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "(Consume all The Middle - Grudge on self after this attack to gain 1 \"I Got Praised!\" Inflict 8 Bleed. 75% chance to Paralyze. Deal 5% more damage for every excess The Middle - Grudge on self past 5 and deal 60% more damage if under 40% HP.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		// secondary: { chance: 75, status: 'par' },
		// self: { boosts: {atk: 1} },
		secondary: null,
		target: "normal",
	},
	deathedge: {
		name: "Deathedge [絶命]",
		type: "Ghost",
		category: "Special",
		basePower: 80,
		accuracy: 100,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "(Gain 1 Bladetrail [Afterimage] for every 2% HP from the target. Consume all Bladetrail [Afterimage] on self to deal the amount consumed as flat % HP damage to the target after the attack. Is a Physical attack is Atk>SpA.)",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, contact: 1, slicing: 1},
		// self: { boosts: {atk: 1} },
		// self: { boosts: {atk: 1, spa: 1} },
		secondary: null,
		target: "normal",
	},
	phantomstep: {
		name: "Phantom Step [殘像步]",
		type: "Ghost",
		category: "Special",
		basePower: 90,
		accuracy: 100,
		pp: 24,
		noPPBoosts: true,
		shortDesc: "(Has a higher chance for a critical hit. Consume 25% of Bladetrail [Afterimage] on self to heal 20% of damage deal. Is a Physical attack if Atk>SpA.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, slicing: 1},
		// self: { boosts: {atk: 1, spa: 1} },
		secondary: null,
		target: "normal",
	},
	formlesscut: {
		name: "Formless Cut [無形斬]",
		type: "Fighting",
		category: "Special",
		basePower: 75,
		accuracy: 100,
		pp: 12,
		noPPBoosts: true,
		shortDesc: "(Gain 1 Bladetrail [Afterimage]. Higher chance to critical hit. Hits 4 times. Is a Physical attack is Atk>SpA.)",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, slicing: 1},
		// self: { boosts: {atk: 1, spa: 1} },
		secondary: null,
		target: "All Adjacent Opponents",
	},
	yuriaatelieralloutattackmode: {
		name: "YuRia Atelier - All-out Attack Mode",
		type: "Fighting",
		category: "Physical",
		basePower: 80,
		accuracy: 100,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "(This attack targets the target's lower defensive stat. Base Power doubles if target has a status ailment. Inflict 5 Bleed then activate it and reduce its count by 1.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
		// secondary: { chance: 100, boosts: {atk: -1} },
		secondary: null,
		target: "normal",
	},
	furiosoreplica: {
		name: "Furioso - Replica",
		type: "Dark",
		category: "Physical",
		basePower: 120,
		accuracy: 100,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "(This move targets the target's lower defensive stat. Inflict 3 Bleed, 1 Fragile, and a -1 Speed debuff next turn.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1, bullet: 1, wind: 1, sound: 1, pulse: 1},
		// secondary: { chance: 100, boosts: {spe: -1} },
		secondary: null,
		target: "normal",
	},
	ruefuleventide: {
		name: "Rueful Eventide",
		type: "Rock",
		category: "Physical",
		basePower: 100,
		accuracy: 100,
		pp: 12,
		noPPBoosts: true,
		shortDesc: "(At 40+% HP deal 10% more damage. 50% chance to Burn. Becomes Special if SpA>Atk)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
		// secondary: { chance: 50, status: 'brn' },
		// self: { boosts: {atk: 1, spa: 1} },
		secondary: null,
		target: "normal",
	},
	feathershield: {
		name: "Feather Shield",
		type: "Fire",
		category: "Status",
		basePower: 0,
		accuracy: true,
		pp: 16,
		noPPBoosts: true,
		shortDesc: "(The user protects themself from any incoming attacks for the turn. Burns on contact, gives the user 2 Protection next turn. Changes Philip to Feather Shield form.)",
		priority: 4,
		flags: {protect: 1, mirror: 1, metronome: 1},
		secondary: null,
		target: "Self",
	},
	fiercecharge: {
		name: "Fierce Charge",
		type: "Fire",
		category: "Physical",
		basePower: 80,
		accuracy: 100,
		pp: 32,
		noPPBoosts: true,
		shortDesc: "(This move deals Fire and Rock type damage. Deals 50% more damage if target is Burned. 25% chance to Burn. Is a Special Attack if SpA>Atk.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
		// secondary: { chance: 25, status: 'brn' },
		// self: { boosts: {atk: 1, spa: 1} },
		secondary: null,
		target: "normal",
	},
	searingsword: {
		name: "Searing Sword",
		type: "Fire",
		category: "Physical",
		basePower: 100,
		accuracy: 100,
		pp: 16,
		noPPBoosts: true,
		shortDesc: "(100% chance to Burn. 20% damage bonus if target is Burned. At 45+%HP hit one extra time. Swaps Philip to Searing Sword form. Is a Special Attack if SpA>Atk.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
		// secondary: { chance: 100, status: 'brn' },
		// self: { boosts: {atk: 1, spa: 1} },
		secondary: null,
		target: "normal",
	},
	blazingstrike: {
		name: "Blazing Strike",
		type: "Fire",
		category: "Physical",
		basePower: 60,
		accuracy: 100,
		pp: 8,
		noPPBoosts: true,
		shortDesc: "(100% chance to Burn. BP doubles if target is Burned. Deal 50% more bonus damage if target is Burned. Is a Special Attack if SpA>Atk.)",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
		// secondary: { chance: 100, status: 'brn' },
		// self: { boosts: {atk: 1, spa: 1} },
		secondary: null,
		target: "All Adjacent Opponents",
	},
};
