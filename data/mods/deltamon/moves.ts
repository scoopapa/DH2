export const Moves: {[moveid: string]: ModdedMoveData} = {
	/*
	placeholder: {
		name: "",
		type: "",
		category: "",
		basePower: 0,
		accuracy: 100,
		pp: 10,
		shortDesc: "",
		desc: "",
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
	
	suckypunch: {
		name: "Sucky Punch",
		type: "Water",
		category: "Physical",
		basePower: 75,
		accuracy: 100,
		pp: 10,
		shortDesc: "User recovers 50% of damage dealt.",
		desc: "The user delivers a totally sucky punch. The user's HP is restored by up to half the damage taken by the target.",
		priority: 0,
		flags: { contact: 1, protect: 1, mirror: 1, punch: 1, heal: 1, metronome: 1 },
		drain: [1, 2],
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Surging Strikes", target);
		},
		secondary: null,
		target: "normal",
	},
	
	spadeblast: {
		name: "Spade Blast",
		type: "Dark",
		category: "Physical",
		basePower: 45,
		accuracy: 100,
		pp: 10,
		shortDesc: "Hits twice. Attempts to hit each available foe once.",
		desc: "The user launches two spade-shaped projectiles at the target. If there are two opposing Pokemon, this move hits both of them once.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		multihit: 2,
		smartTarget: true,
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Fling", target);
			this.add('-anim', pokemon, "Fling", target);
		},
		secondary: null,
		target: "normal",
	},
	
	shockingsnare: {
		name: "Shocking Snare",
		type: "Electric",
		category: "Physical",
		basePower: 40,
		basePowerCallback(pokemon, target, move) {
			if (target.beingCalledBack || target.switchFlag) {
				this.debug('Shocking Snare boost');
				return move.basePower * 2;
			}
			return move.basePower;
		},
		accuracy: 100,
		pp: 20,
		shortDesc: "Acts before switching. 2x damage if target is switching.",
		desc: "The user swiftly clasps the target using electricity filled arms. This move inflicts double damage if used on a target that is switching out.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		beforeTurnCallback(pokemon) {
			for (const side of this.sides) {
				if (side.hasAlly(pokemon)) continue;
				side.addSideCondition('shockingsnare', pokemon);
				const data = side.getSideConditionData('shockingsnare');
				if (!data.sources) {
					data.sources = [];
				}
				data.sources.push(pokemon);
			}
		},
		onModifyMove(move, source, target) {
			if (target?.beingCalledBack || target?.switchFlag) move.accuracy = true;
		},
		onTryHit(target, pokemon) {
			target.side.removeSideCondition('shockingsnare');
		},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Thunder Cage", target);
			this.add('-anim', pokemon, "Sucker Punch", target);
		},
		//Copied from Pursuit
		condition: {
			duration: 1,
			onBeforeSwitchOut(pokemon) {
				this.debug('Shocking Snare start');
				let alreadyAdded = false;
				pokemon.removeVolatile('destinybond');
				for (const source of this.effectState.sources) {
					if (!source.isAdjacent(pokemon) || !this.queue.cancelMove(source) || !source.hp) continue;
					if (!alreadyAdded) {
						this.add('-activate', pokemon, 'move: Shocking Snare');
						alreadyAdded = true;
					}
					// Run through each action in queue to check if the Pursuit user is supposed to Mega Evolve this turn.
					// If it is, then Mega Evolve before moving.
					if (source.canMegaEvo || source.canUltraBurst) {
						for (const [actionIndex, action] of this.queue.entries()) {
							if (action.pokemon === source && action.choice === 'megaEvo') {
								this.actions.runMegaEvo(source);
								this.queue.list.splice(actionIndex, 1);
								break;
							}
						}
					}
					this.actions.runMove('shockingsnare', source, source.getLocOf(pokemon));
				}
			},
		},
		secondary: null,
		target: "normal",
	},
	
	buble: {
		name: "Buble",
		type: "Water",
		category: "Special",
		basePower: 135,
		accuracy: 95,
		pp: 5,
		shortDesc: "Buble.",
		desc: "Buble.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Oceanic Operetta", target);
		},
		secondary: null,
		target: "normal",
	},
	
	snowgrave: {
		name: "Snowgrave",
		type: "Ice",
		category: "Special",
		basePower: 140,
		accuracy: true,
		pp: 5,
		shortDesc: "50% of your max HP is used up. 15% freeze.",
		desc: "The user unleashes a fatally chilling spell, using up 50% of their max HP in the process. This move cannot miss, and also has a 15% chance to leave targets frozen.",
		priority: 0,
		flags: {protect: 1},
		mindBlownRecoil: true,
		onAfterMove(pokemon, target, move) {
			if (move.mindBlownRecoil && !move.multihit) {
				const hpBeforeRecoil = pokemon.hp;
				this.damage(Math.round(pokemon.maxhp / 2), pokemon, pokemon, this.dex.conditions.get('Snowgrave'), true);
				if (pokemon.hp <= pokemon.maxhp / 2 && hpBeforeRecoil > pokemon.maxhp / 2) {
					this.runEvent('EmergencyExit', pokemon, pokemon);
				}
			}
		},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Blizzard", target);
			this.add ('-anim', pokemon, "Sheer Cold", target);
		},
		
		secondary: {
			chance: 15,
			status: 'frz'
		},
		target: "normal",
	},
	
	smartzephyr: {
		name: "Smart Zephyr",
		type: "Flying",
		category: "Special",
		basePower: 60,
		accuracy: 100,
		pp: 10,
		shortDesc: "Priority -6. Forces the target to switch to a random ally.",
		desc: "The user sends a gust of wind at the target, knocking them away and dragging out a different Pokemon.",
		priority: -6,
		flags: {protect: 1, mirror: 1, metronome: 1, wind: 1,},
		forceSwitch: true,
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
				this.add('-anim', pokemon, "Nasty Plot", target);
			this.add('-anim', pokemon, "Whirlwind", target);
		},
		secondary: null,
		target: "normal",
		contestType: "Clever",
	},
	
	chaosbomb: {
		name: "Chaos Bomb",
		type: "Ghost",
		category: "Status",
		basePower: 0,
		accuracy: true,
		pp: 10,
		shortDesc: "Sets a random terrain and weather, user switches.",
		desc: "The user throws a bomb that explodes and causes a random Weather and Terrain effect, then switches places with a party Pokemon in waiting.",
		priority: 0,
		flags: {metronome: 1},
		selfSwitch: true,
		onHit(move, pokemon) {
			const randTerrain = this.random(100);
			const randWeather = this.random(100);
			if (randTerrain < 26) {
				this.field.setTerrain('electricterrain');
			} else if (randTerrain < 51) {
				this.field.setTerrain('psychicterrain');
			}  else if (randTerrain < 76) {
				this.field.setTerrain('grassyterrain');
			} else {
				this.field.setTerrain('mistyterrain');
			}
			if (randWeather < 26) {
				this.field.setWeather('sunnyday');
			} else if (randWeather < 51) {
				this.field.setWeather('raindance');
			}  else if (randWeather < 76) {
				this.field.setWeather('snow');
			} else {
				this.field.setWeather('sandstorm');
			}
		},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Mind Blown", target);
		},
		secondary: null,
		target: "normal",
	},
	
	bigshot: {
		name: "BIG SHOT",
		type: "Electric",
		category: "Special",
		basePower: 165,
		accuracy: true,
		pp: 1,
		noPPBoosts: true,
		shortDesc: "Partially hits through Protect.",
		desc: "THE [Valued Customer!] USES ALL ITS [[Hyperlink Blocked]] TO FIRE A [[BIG SHOT!!!]]. THE OPPONENT'S DEFENSES [[Cannot say no to this hot new sale!]]. THIS MOVE IS A [One and done deal].",
		priority: 0,
		flags: {metronome: 1, bullet: 1, pulse: 1, protect: 1},
		onModifyMove(move) {
			delete move.flags['protect'];
		},
		
		onBasePower(basePower, source, target) {
			if (target.volatiles['protect']) {
				this.debug('Big Shot Bypass');
				this.chainModify(0.25);
			}
		},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Gigavolt Havoc", target);
		},
		secondary: null,
		target: "normal",
	},
	
	blackknife: {
		name: "Black Knife",
		type: "Dark",
		category: "Physical",
		basePower: 100,
		accuracy: true,
		pp: 5,
		ohko: false,
		shortDesc: "Targets with 1/3 HP or lower are instantly KOed.",
		desc: "The user swiftly strikes by using a blackened sword. Instantly KOs targets with a third of their HP or less.",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
		onTryHit(target, pokemon, move) {
			if (target.hp * 3 <= target.maxhp) {
				this.add('-message', "SWOON!");
				move.ohko = true;
			}
		},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Ceaseless Edge", target);
		},
		secondary: null,
		target: "normal",
	},
	
	bellchime: {
		name: "Bell Chime",
		type: "Steel",
		category: "Special",
		basePower: 85,
		accuracy: 100,
		pp: 10,
		shortDesc: "10% chance to Confuse. Bypasses Substitute.",
		desc: "The user releases a disorienting bell chime. This move has a 10% chance to confuse the opponent.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, sound: 1, bypasssub: 1},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Heal Bell", target);
			this.add('-anim', pokemon, "Hyper Voice", target);
		},
		secondary: {
			chance: 10,
			volatileStatus: 'confusion',
		},
		target: "normal",
	},
	
	miccheck: {
		name: "Mic Check",
		type: "Normal",
		category: "Special",
		basePower: 20,
		accuracy: 100,
		pp: 15,
		shortDesc: "Hits 2-5 times. Bypasses Substitute.",
		desc: "The user checks the acoustics in the room by making loud noises. This move hits two to five times in a row.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, sound: 1, bypasssub: 1},
		multihit: [2, 5],
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Boomburst", target);
		},
		secondary: null,
		target: "allAdjacent",
	},
	
	rudebuster: {
		name: "Rude Buster",
		type: "Dragon",
		category: "Physical",
		overrideDefensiveStat: 'spd',
		basePower: 85,
		accuracy: 100,
		pp: 10,
		shortDesc: "Hits target's Special Defense rather than Defense.",
		desc: "The user unleashes a wave of energy consisting of their own rude thoughts. This move deals Special damage.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Dragon Pulse", target);
			this.add('-anim', pokemon, "Psyshock", target);
		},
		secondary: null,
		target: "normal",
	},
	
	battleact: {
		name: "Battle Act",
		type: "Fighting",
		category: "Status",
		basePower: 0,
		accuracy: true,
		pp: 10,
		shortDesc: "Opponents: -1 SpD & Def, Allies: +1 SpA & Atk. Priority +1. Bypasses Substitute.",
		desc: "The user encourages the opponent to stop fighting, lowering their Defense and Special Defense by 1 stage. If used on an ally, the user urges them to keep fighting, boosting their Attack and Special Attack by 1 stage. This move bypasses Substitute and usually goes first.",
		priority: 1,
		flags: {protect: 1, mirror: 1, metronome: 1, reflectable: 1, bypasssub: 1, allyanim: 1},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Metronome", target);
			this.add('-anim', pokemon, "Lovely Kiss", target);
		},
		onModifyMove(move, source, target) {
			if(target.isAlly(source)) {
				move.boosts = {atk: 1, spa: 1};
			}
			else {
				move.boosts = {def: -1, spd: -1};
			}
		},
		secondary: null,
		target: "normal",
		zMove: {boost: {spe: 1}},
	},
	
	pacify: {
		name: "Pacify",
		type: "Fairy",
		category: "Status",
		basePower: 0,
		accuracy: 100,
		pp: 5,
		shortDesc: "Enemies below 100% HP: Drowsy. Can't be used twice.",
		desc: "The user casts a spell which makes exhausted opponents Drowsy. This move only works on Pokemon who are under 100% of their HP. This move cannot be used twice in a row.",
		priority: 0,
		flags: {protect: 1, mirror: 1, reflectable: 1, metronome: 1, cantusetwice: 1},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Mist", target);
		},
		onHit(target) {
			if (target.status || !target.runStatusImmunity('slp') || target.hp >= target.maxhp) return;
			target.addVolatile('yawn');
		},

		secondary: null,
		target: "allAdjacentFoes",
		zMove: {boost: {def: 1}},
	},
	
	bedazzlingblade: {
		name: "Bedazzling Blade",
		type: "Fairy",
		category: "Physical",
		basePower: 85,
		accuracy: 100,
		pp: 10,
		shortDesc: "20% chance to confuse.",
		desc: "The user playfully and erratically attacks the target with a sharp blade. This move has a 20% chance to confuse the target.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, slicing: 1,},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Dazzling Gleam", target);
			this.add('-anim', pokemon, "Aqua Cutter", target);
		},
		secondary: {
			chance: 20,
			volatileStatus: 'confusion',
		},
		target: "normal",
	},

	neochaos: {
		name: "Neo Chaos",
		type: "Stellar",
		category: "Special",
		basePower: 180,
		accuracy: true,
		pp: 1,
		shortDesc: "TOX/PSN/PAR/BRN, rand. weather & terrain. User switches.",
		desc: "The user bedazzles the target by unleashing a variety of effects all at once. The opponent is inflicted with toxic poison, sleep, poison, or burn, a random Weather and Terrain effect is set, and the user switches places with a party Pokemon in waiting.",
		priority: 0,
		flags: {},
		selfSwitch: true,
		isZ: "jestersshadowcrystal",
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Nature's Madness", target);
			this.add('-anim', pokemon, "Ruination", target);
			this.add('-anim', pokemon, "Hex", target);
		},
		secondary:
		{
			chance: 100,
			onHit(target, source) {
			const randStatus = this.sample(['psn', 'tox', 'par', 'brn']);
					//Neo Chaos will attempt to inflict a status before the field effects to avoid clashing with Misty Terrain.
					target.trySetStatus(randStatus, source);
			},
			self: { 
				onHit(pokemon, target, source) {
					const randTerrain = this.random(100);
					const randWeather = this.random(100);
					if (randTerrain < 26) {
					this.field.setTerrain('electricterrain');
					} else if (randTerrain < 51) {
						this.field.setTerrain('psychicterrain');
					}  else if (randTerrain < 76) {
						this.field.setTerrain('grassyterrain');
					} else {
						this.field.setTerrain('mistyterrain');
					}
					if (randWeather < 26) {
						this.field.setWeather('sunnyday');
					} else if (randWeather < 51) {
						this.field.setWeather('raindance');
					}  else if (randWeather < 76) {
						this.field.setWeather('snow');
					} else {
						this.field.setWeather('sandstorm');
					}
				}
			}
		},
		target: "normal",
	},
	
	transmitkromer: {
		name: "TRANSMIT KROMER",
		type: "Steel",
		category: "Special",
		basePower: 180,
		accuracy: true,
		pp: 1,
		shortDesc: "User heals 50% of the damage dealt. Speed +1",
		desc: "THE [Esteemed Customer] TRANSMITS ALL [Little Sponge]'S THE DELICIS KROMER TO ITSELF. HEALING 50% OF YOUR [[Ow! Stop! Help Me!]] AND GIVING [You got the Running Shoes!] [[Warning! This is a limited time offer! CLICK NOW!]]",
		priority: 0,
		flags: {heal: 1},
		drain: [1, 2],
		selfBoost: {
			boosts: {
			spe: 1,
			},
		},
		isZ: "puppetsshadowcrystal",
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Giga Drain", target);
			this.add('-anim', pokemon, "Make It Rain", target);
		},
		secondary: null,
		target: "normal",
	},
	
	bellowingstarburstslice: {
		name: "Bellowing Starburst Slice",
		type: "Dark",
		category: "Physical",
		basePower: 180,
		accuracy: true,
		pp: 1,
		ohko: false,
		shortDesc: "Targets with 45% HP or lower are instantly KOed.",
		desc: "The user assaults the targets by unleashing a barrage of star-shaped crystals, then delivers a savage thrust of its sword at blinding speed. Instantly KOs targets with 45% of their HP or less.",
		priority: 0,
		flags: {slicing: 1},
		isZ: "knightsshadowcrystal",
		// I originally wanted this to be a spread move. I'm disabling it for now because I'm not sure if this individual OHKO mechanic is even possible to implement. Until I find a solution that works, Bellowing Starburst Slice will be single-target.
		//onHit(damage, target, pokemon, move) {
			//const hpBeforeHit = target.hp + damage;
			//if (target.hpBeforeHit * 0.45 <= target.maxhp && !target.volatiles ['substitute']) {
				//this.add('-message', `SWOON! On ${target.name}!`);
				//target.faint();
			//}
		//},
		onTryHit(target, pokemon, move) {
			if (target.hp * 100/45 <= target.maxhp) {
				this.add('-message', "SWOON!");
				move.ohko = true;
			}
		},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Snarl", target);
			this.add('-anim', pokemon, "Swift", target);
			this.add('-anim', pokemon, "Spacial Rend", target);
		},

		secondary: null,
		target: "normal",
	},
	
	omegaperseverance: {
		name: "Omega Perseverance",
		type: "Psychic",
		category: "Special",
		basePower: 190,
		accuracy: true,
		pp: 1,
		shortDesc: "Clears stats. Disables ability before damage. 50% confuse.",
		desc: "The user dazes the target and cleverly nullifies their ability and stat changes in the process. This move has a 50% chance to leave the target confused. The target's ability is nullified before damage is dealt.",
		priority: 0,
		flags: {},
		isZ: "violetomegapetal",
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Miracle Eye", target);
			this.add('-anim', pokemon, "Springtide Storm", target);
			this.add('-anim', pokemon, "Block", target);
		},
		onTryHit(target) {
			if (target.getAbility().flags['cantsuppress']) return;
			target.addVolatile('gastroacid');
		},
		onHit(target) {
			target.clearBoosts();
			this.add('-clearboost', target);
		},
		
		secondary: {
			chance: 50,
			volatileStatus: 'confusion'
		},
		target: "normal",
	},
	
	omegajustice: {
		name: "Omega Justice",
		type: "Fighting",
		category: "Special",
		basePower: 130,
		accuracy: true,
		pp: 1,
		shortDesc: "Always crits, bypasses Substitute, ignores abilities.",
		desc: "The user launches a powerful blast from its gun. This move bypasses Substitute, ignores the target's ability, and always results in a critical hit.",
		priority: 0,
		flags: {bullet: 1, bypasssub: 1},
		willCrit: true,
		ignoreAbility: true,
		isZ: "goldenomegapetal",
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Photon Geyser", target);
		},
		secondary: null,
		target: "normal",
	},
	
	omegabravery: {
		name: "Omega Bravery",
		type: "Fighting",
		category: "Physical",
		basePower: 18,
		accuracy: true,
		pp: 1,
		shortDesc: "Hits 10 times. Priority +1. User can't switch.",
		desc: "The user rushes fists-first into the target, hitting them up to ten times. This move usually goes first. After the move is complete, the user is prevented from switching out.",
		priority: 1,
		flags: {fist: 1, contact: 1},
		multihit: 10,
		self: {
		volatileStatus: 'noretreat',
		},
		isZ: "amberomegapetal",
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "All-Out Pummeling", target);
		},
		secondary: null,
		target: "normal",
	},
	
	omegakindness: {
		name: "Omega Kindness",
		type: "Grass",
		category: "Status",
		basePower: 0,
		accuracy: true,
		pp: 1,
		shortDesc: "Full heal + PP, clears negative boosts, cures status + confusion.",
		desc: "The user whips up a delectable meal that heals an ally or itself to maximum HP, removes all negative stat changes, fully restores PP, and cures any non-volatile status conditions as well as confusion.",
		priority: 0,
		flags: {heal: 1},
		isZ: "verdantomegapetal",
		onHit(target) {
			this.heal(Math.ceil(target.baseMaxhp));
			this.add('-curestatus', target, target.status, '[from] move: Omega Kindness');
			target.clearStatus();
			target.removeVolatile('confusion');
			target.setBoost(this.effectState.boosts);
			this.add('-clearnegativeboost', target, '[silent]');
			for (const moveSlot of target.moveSlots) {
				moveSlot.pp = moveSlot.maxpp;
			}
		},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Flower Trick", target);
		},
		secondary: null,
		target: "adjacentAllyOrSelf",
	},
	
	omegaintegrity: {
		name: "Omega Integrity",
		type: "Water",
		category: "Special",
		basePower: 190,
		accuracy: true,
		pp: 1,
		shortDesc: "Defog effect for both sides. Set a rainbow for 4 turns.",
		desc: "The user performs a truly elegant dance, brushing away all clutter on the battlefield, leaving a rainbow to emerge on the user's side of the field, doubling all secondary effect chances for 4 turns.",
		priority: 0,
		flags: {},
		self: {
			sideCondition: 'waterpledge',
		},
		isZ: "azureomegapetal",
		//Copied from Defog
		onHit(target, source, move) {
				let success = false;
				const removeTarget = [
				'spikes', 'toxicspikes', 'stealthrock', 'stickyweb', 'gmaxsteelsurge', 'reflect', 'lightscreen', 'auroraveil', 'safeguard', 'mist',
			];
				const removeSource = ['spikes', 'toxicspikes', 'stealthrock', 'stickyweb', 'gmaxsteelsurge', 'reflect', 'lightscreen', 'auroraveil', 'safeguard', 'mist'];
				for (const targetCondition of removeTarget) {
					if (target.side.removeSideCondition(targetCondition)) {
						if (!removeTarget.includes(targetCondition)) continue;
						this.add('-sideend', target.side, this.dex.conditions.get(targetCondition).name, '[from] move: Omega Integrity', '[of] ' + source);
						success = true;
					}
				}
				for (const sideCondition of removeSource) {
					if (source.side.removeSideCondition(sideCondition)) {
						this.add('-sideend', source.side, this.dex.conditions.get(sideCondition).name, '[from] move: Omega Integrity', `[of] ${source}`);
						success = true;
					}
				}
				this.field.clearTerrain();
				return success;
			},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Lunar Blessing", pokemon);
			this.add('-anim', pokemon, "Hydro Pump", target);
		},
		secondary: null,
		target: "normal",
	},
	
	omegapatience: {
		name: "Omega Patience",
		type: "Fairy",
		category: "Physical",
		basePower: 215,
		accuracy: true,
		pp: 1,
		shortDesc: "Hits 4 turns after use. Ignores stats. Fails if Future Move is up.",
		desc: "The user launches a giant knife-like projectile into the air, and must patiently wait for it to come down and hit the target. This move hits four turns after being used, and ignores the target's stat changes. This move will fail if another Future Move is active.",
		priority: 0,
		flags: {allyanim: 1, futuremove: 1, slicing: 1},
		ignoreDefensive: true,
		isZ: 'cyanomegapetal',
		onTry(source, target) {
			if (!target.side.addSlotCondition(target, 'futuremove')) return false;
			Object.assign(target.side.slotConditions[target.position]['futuremove'], {
				duration: 5,
				move: 'omegapatience',
				source: source,
				moveData: {
					id: 'omegapatience',
					name: "Omega Patience",
					accuracy: true,
					basePower: 215,
					category: "Physical",
					priority: 0,
					flags: {allyanim: 1, futuremove: 1, slicing: 1},
					ignoreDefensive: true,
					ignoreImmunity: false,
					effectType: 'Move',
					type: 'Fairy',
				},
			});
			this.add('-start', source, 'move: Omega Patience');
			return this.NOT_FAIL;
		},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Swords Dance", pokemon);
			this.add('-anim', pokemon, "Aqua Ring", pokemon);
		},
		secondary: null,
		target: "normal",
	},
	
	duckofdoom: {
		name: "Duck of Doom",
		type: "Normal",
		category: "Physical",
		basePower: 1,
		accuracy: 100,
		pp: 1,
		noPPBoosts: true,
		shortDesc: "The ULTIMATE ATTACK! Atk/SpA +6, Spe +1 upon enemy KO.",
		desc: "Seth and Aqua's ULTIMATE ATTACK! Atk/SpA +6, Spe +1 upon enemy KO.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onAfterMoveSecondarySelf(pokemon, target, move) {
			if (target.isAlly(pokemon)) return;
			if (!target || target.fainted || target.hp <= 0) this.boost({atk: 6, spa: 6, spe: 1}, pokemon, pokemon, move);
		},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Feather Dance", target);
			this.add('-anim', target, "Luster Purge", target);
		},
		target: "normal",
	},

	drainingflare: {
		name: "Draining Flare",
		type: "Fire",
		category: "Special",
		basePower: 70,
		accuracy: 100,
		pp: 10,
		shortDesc: "User restores 50% of the damage dealt.",
		desc: "The user expels a life-leeching flame at the opponent. The user heals 1/2 of the damage dealt by this attack, rounded down.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, heal: 1},
		drain: [1, 2],
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Ember", target);
			this.add('-anim', pokemon, "Morning Sun", pokemon);
		},
		secondary: null,
		target: "normal",
	},

	mewmewwand: {
		name: "Mew Mew Wand",
		type: "Psychic",
		category: "Special",
		basePower: 95,
		accuracy: 100,
		pp: 10,
		shortDesc: "Pink: PSY, 50% -SpA, Corporeal. GHST, 50% -Atk, Ghost.",
		desc: "The user fires a blast from its magical wand. This move is Psychic-Type with a 50% chance to lower the target's Special Attack in Pink's Corporeal Forme, and Ghost-Type with a 50% chance to lower the target's Attack in Pink's Ghost Forme.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, pulse: 1},
		onTry(source) {
			if (source.species.baseSpecies === 'Pink') {
				return;
			}
			this.attrLastMove('[still]');
			this.add('-fail', source, 'move: Mew Mew Wand');
			return null;
		},
		onModifyType(move, pokemon) {
			if (pokemon.species.name === 'Pink-Ghost') {
			move.type = 'Ghost';	
			} else {
				move.type = 'Psychic';
			}
		},

		onModifyMove(move, pokemon) {
			if (pokemon.species.name === 'Pink-Ghost') {
				move.secondaries = [{
					chance: 50,
					boosts: {atk: -1},
				}];
			} else {
				move.secondaries = [{
					chance: 50,
					boosts: {spa: -1},
				}];
			}
		},
		
		onPrepareHit(target, pokemon, move) {
			if (pokemon.species.name === 'Pink') {
				this.attrLastMove('[still]');
				this.add('-anim', pokemon, "Fleur Cannon", target);
			} else {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Infernal Parade", target);
			}
		},
		secondary: null,
		target: "normal",
	},

	taintedvines: {
		name: "Tainted Vines",
		type: "Grass",
		category: "Physical",
		basePower: 100,
		basePowerCallback(pokemon, target, move) {
			const bp = move.basePower + 20 * target.positiveBoosts();
			this.debug(`BP: ${bp}`);
				if (bp >= 140) {
					move.drain = [1, 3];
					move.flags.heal = 1;
					this.add('-anim', pokemon, "Giga Drain", target);
				}
				return bp;
			},

		accuracy: 100,
		pp: 10,
		shortDesc: "+20 BP per enemy boost. 140 Power: heal 33% dmg.",
		desc: "The user catches the opponent with energy-draining vines. The more the target's stats are raised, the greater the power of the move. At 140 power or higher, the user heals a third of the damage dealt.",
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Power Whip", target);
		},
		
		secondary: null,
		target: "normal",
	},
	
	jarona: {
		name: "Jarona",
		type: "Grass",
		category: "Physical",
		basePower: 95,
		accuracy: 100,
		pp: 10,
		shortDesc: "30% chance to lower Defense by 1. High critical rate.",
		desc: "The user unleashes a special punch directed at the target. This move has a 30% chance to lower the target's Defense by one stage. This move has a heightened chance of landing a critical hit.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, contact: 1, punch: 1},
		critRatio: 2,
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Leaf Storm", target);
			this.add('-anim', pokemon, "Mach Punch", target);
		},
		secondary: {
			chance: 30,
			boosts: {
				def: -1,
			},
		},
		target: "normal",
	},

	lastjarona: {
		name: "Last Jarona",
		type: "Grass",
		category: "Physical",
		basePower: 215,
		accuracy: true,
		pp: 1,
		isZ: "prismaticomegapetal",
		shortDesc: "Sets the Rose-Gold Garden terrain for 6 turns.",
		desc: "The user channels the Power of Friendship to unleash their ultimate move. This move sets the Rose-Gold Garden effect for 6 turns. Rose-Gold Garden: Grassy Terrain effect + Mitigates Grass-Type weaknesses, and triggers any Pokemon's Blossom Boost. Cannot be overwritten or dispelled by any means.",
		priority: 0,
		flags: {punch: 1},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Prismatic Laser", target);
			this.add('-anim', pokemon, "Mach Punch", target);
		},
		secondary: null,
		target: "normal",
		onHit(target, source, move) {
			if (this.field.getTerrain() !== 'rosegoldgarden') {
				this.field.clearTerrain();
				this.field.setTerrain('rosegoldgarden');
			}
		},
	},

	bramblearrow: {
		name: "Bramble Arrow",
		type: "Grass",
		category: "Physical",
		basePower: 70,
		accuracy: 100,
		pp: 10,
		shortDesc: "First turn only, uses target's Speed in damage calc.",
		desc: "The user disrupts the target by firing an arrow at blinding speed, almost always going first (Priority +3).This move uses the target's Speed stat to calculate its damage. This move can only be used during the first turn the user is on the field.",
		priority: 3,
		overrideOffensiveStat: 'spe',
		overrideOffensivePokemon: 'target',
		flags: {protect: 1, mirror: 1, metronome: 1},
		onTry(source) {
			if (source.activeMoveActions > 1) {
				return false;
			}
		},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Pin Missile", target);
			this.add('-anim', pokemon, "Grass Knot", target);
		},
		target: "normal",
	},

	spiraldance: {
		name: "Spiral Dance",
		type: "Bug",
		category: "Physical",
		basePower: 60,
		accuracy: 100,
		pp: 20,
		shortDesc: "Frees user from hazards/bind/Leech Seed; +1 Spe.",
		desc: "The user performs a twirl that blows away all hazards on their side as well as freeing them from Leech Seed or any binding effects. This also boosts the user's Speed by 1 stage.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, dance: 1},
		onAfterHit(target, pokemon, move) {
			if (!move.hasSheerForce) {
				if (pokemon.hp && pokemon.removeVolatile('leechseed')) {
					this.add('-end', pokemon, 'Leech Seed', '[from] move: Rapid Spin', '[of] ' + pokemon);
				}
				const sideConditions = ['spikes', 'toxicspikes', 'stealthrock', 'stickyweb', 'gmaxsteelsurge'];
				for (const condition of sideConditions) {
					if (pokemon.hp && pokemon.side.removeSideCondition(condition)) {
						this.add('-sideend', pokemon.side, this.dex.conditions.get(condition).name, '[from] move: Rapid Spin', '[of] ' + pokemon);
					}
				}
				if (pokemon.hp && pokemon.volatiles['partiallytrapped']) {
					pokemon.removeVolatile('partiallytrapped');
				}
			}
		},
		onAfterSubDamage(damage, target, pokemon, move) {
			if (!move.hasSheerForce) {
				if (pokemon.hp && pokemon.removeVolatile('leechseed')) {
					this.add('-end', pokemon, 'Leech Seed', '[from] move: Rapid Spin', '[of] ' + pokemon);
				}
				const sideConditions = ['spikes', 'toxicspikes', 'stealthrock', 'stickyweb', 'gmaxsteelsurge'];
				for (const condition of sideConditions) {
					if (pokemon.hp && pokemon.side.removeSideCondition(condition)) {
						this.add('-sideend', pokemon.side, this.dex.conditions.get(condition).name, '[from] move: Rapid Spin', '[of] ' + pokemon);
					}
				}
				if (pokemon.hp && pokemon.volatiles['partiallytrapped']) {
					pokemon.removeVolatile('partiallytrapped');
				}
			}
		},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Teeter Dance", target);
			this.add('-anim', pokemon, "Springtide Storm", target);
		},
		secondary: {
			chance: 100,
			self: {
				boosts: {
					spe: 1,
				},
			},
		},
		target: "normal",
	},
	
	gorgonsgaze: {
		name: "Gorgon's Gaze",
		type: "Rock",
		category: "Special",
		basePower: 65,
		accuracy: 100,
		pp: 10,
		shortDesc: "30% par. chance, 2x power on paralyzed target.",
		desc: "The user strikes a mythical glare at the target which may paralyze them. This move's power is doubled if used on a target who is already paralyzed.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onBasePower(basePower, pokemon, target) {
			if (target.status === 'par') {
				return this.chainModify(2);
			}
		},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Freezing Glare", target);
			this.add('-anim', pokemon, "Glare", target);
		},
		secondary: {
			chance: 30,
			status: 'par'
		},
		target: "normal",
	},
	
	cleansingflame: {
		name: "Cleansing Flame",
		type: "Fire",
		category: "Special",
		basePower: 70,
		accuracy: 100,
		pp: 10,
		shortDesc: "Clears target's stat changes before doing damage.",
		desc: "The user sends forth an enchanted flame that dispels the target's stat changes before dealing damage.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Mystical Fire", target);
			this.add('-anim', pokemon, "Nature's Madness", target);
		},
		
		onTryHit(target) {
			if (!target.volatiles['substitute']) {
			target.clearBoosts();
			this.add('-clearboost', target);
			}
		},
		secondary: null,
		target: "normal",
	},

	blueattack: {
		name: "Blue Attack",
		type: "Ground",
		category: "Physical",
		basePower: 70,
		accuracy: 100,
		pp: 5,
		shortDesc: "Grounds target. Priority +1. Fails if target isn't attacking.",
		desc: "The user sends a blue attack at the target that weighs down their Soul, grounding them. This move can hit aerial Pokemon. This move fails if the target is not using an attacking move.",
		priority: 1,
		flags: {protect: 1, mirror: 1, metronome: 1},
		volatileStatus: 'smackdown',
		ignoreImmunity: {'Ground': true},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Water Pulse", target);
		},
		onTry(source, target) {
			const action = this.queue.willMove(target);
			const move = action?.choice === 'move' ? action.move : null;
			if (!move || (move.category === 'Status' && move.id !== 'mefirst') || target.volatiles['mustrecharge']) {
				return false;
			}
		},
		//copied from Thousand Arrows
		onEffectiveness(typeMod, target, type, move) {
			if (move.type !== 'Ground') return;
			if (!target) return; // avoid crashing when called from a chat plugin
			// ignore effectiveness if the target is Flying type and immune to Ground
			if (!target.runImmunity('Ground')) {
				if (target.hasType('Flying')) return 0;
			}
		},
		secondary: null,
		target: "normal",
	},
	
	rousingmelody: {
		name: "Rousing Melody",
		type: "Water",
		category: "Status",
		basePower: 0,
		accuracy: 100,
		pp: 10,
		shortDesc: "Ally Pokemon gets +1 Speed, cures Sleep or Drowsy. Bypasses Substitute",
		desc: "The user lets loose a rousing song for an ally Pokemon, curing them of Sleep and boosting their Speed by 1 stage.",
		priority: 0,
		flags: {protect: 1, mirror: 1, reflectable: 1, metronome: 1, sound: 1, bypasssub: 1},
		boosts: {
			spe: 1,
		},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Screech", target);
		},
		onHit(target) {
			if (target.status === 'slp') target.cureStatus();
			if (target.volatiles['yawn']) target.removeVolatile('yawn');
		},
		secondary: null,
		target: "adjacentAlly",
		zMove: {boost: {spe: 1}},
	},
	
	//copied from Knock Off
	expelspell: {
		name: "Expel Spell",
		type: "Psychic",
		category: "Special",
		basePower: 70,
		accuracy: 100,
		pp: 20,
		shortDesc: "1.5x damage if target holds an item. Removes item.",
		desc: "The user casts a spell that sends the target's item right out of their hand. This move's power is boosted by 50% if the target is holding an item.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Expanding Force", target);
		},
		onBasePower(basePower, source, target, move) {
			const item = target.getItem();
			if (!this.singleEvent('TakeItem', item, target.itemState, target, target, move, item)) return;
			if (item.id) {
				return this.chainModify(1.5);
			}
		},
		onAfterHit(target, source) {
			const item = target.takeItem();
			if (item) {
				this.add('-enditem', target, item.name, '[from] move: Expel Spell', `[of] ${source}`);
			}
		},
		secondary: null,
		target: "normal",
	},
	
	goodmorningstar: {
		name: "Good Morningstar",
		type: "Steel",
		category: "Physical",
		basePower: 90,
		basePowerCallback(pokemon, target, move) {
			if (target.status === 'slp' || target.hasAbility('comatose')) {
				this.debug('Good Morningstar double damage');
				return move.basePower * 2;
			}
			return move.basePower;
		},
		accuracy: 100,
		pp: 15,
		shortDesc: "2x damage + confusion on sleeping targets. Wakes sleeping targets.",
		desc: "The user bashes the target with a shining weapon. Sleeping targets take double damage from this move and get confused, but are woken up.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onHit(target) {
			if (target.status === 'slp') {
				target.cureStatus();
				target.addVolatile('confusion');
			}
		},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Gigaton Hammer", target);
		},
		secondary: null,
		target: "normal",
	},
	
	spearbarrage: {
		name: "Spear Barrage",
		type: "Water",
		category: "Physical",
		basePower: 20,
		accuracy: 100,
		pp: 10,
		shortDesc: "Hits 4-5 times. Targets a random opponent.",
		desc: "The user rains down a barrage of magical spears directed at the target. This move hits four to five times.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, slicing: 1},
		multihit: [4, 5],
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Water Shuriken", target);
		},
		secondary: null,
		target: "randomNormal",
	},

	steelyshot: {
		name: "Steely Shot",
		type: "Steel",
		category: "Special",
		basePower: 70,
		accuracy: true,
		pp: 15,
		shortDesc: "This move does not check accuracy.",
		desc: "The user fires a blast from their gun. This move cannot miss.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, bullet: 1},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Lock-On", target);
			this.add('-anim', pokemon, "Flash Cannon", target);
		},
		secondary: null,
		target: "normal",
	},

	flamingtrident: {
		name: "Flaming Trident",
		type: "Fire",
		category: "Physical",
		basePower: 90,
		accuracy: 100,
		pp: 10,
		shortDesc: "30% chance to Taunt the target for 3 turns.",
		desc: "The user strikes the target with a searing trident. This move has a 30% chance to force the opponent into attacking for 3 turns.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Fire Lash", target);
		},
		secondary: {
			chance: 30,
			volatileStatus: 'taunt',
		},
		target: "normal",
	},
	
	gasterblaster: {
		name: "Gaster Blaster",
		type: "Ghost",
		category: "Special",
		basePower: 95,
		accuracy: 100,
		pp: 10,
		shortDesc: "Ally fainted last turn: poison the target.",
		desc: "The user fires a Gaster Blaster at the target. If an ally has fainted last turn, this move will poison the target.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Hyper Beam", target);
		},
		onModifyMove(move, pokemon, source) {
			if (pokemon.side.faintedLastTurn) {
				move.status = 'psn';
			}
		},
		secondary: null,
		target: "normal",
	},
	
	umbrallaser: {
		name: "Umbral Laser",
		type: "Dark",
		category: "Special",
		basePower: 140,
		accuracy: 100,
		pp: 5,
		shortDesc: "Def & SpD -2 before attacking.",
		desc: "The user lowers its guard, harshly depleting its Defense and Special Defense stats to fire off a massive black laser using all its might.",
		priority: 0,
		flags: {protect: 1, failcopycat: 1, failmimic: 1},
		onTryMove(attacker, defender, move) {
			this.add('-message', `${attacker.name} lowers its guard!`);
			this.boost({spd: -2, def: -2}, attacker, attacker, move);
		},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Scale Shot", target);
			this.add('-anim', pokemon, "Doom Desire", target);
		},
		secondary: null,
		target: "normal",
	},
	
	starblazing: {
		name: "Star Blazing",
		type: "Normal",
		category: "Special",
		basePower: 130,
		accuracy: 100,
		pp: 5,
		shortDesc: "Ignores the target's stat changes.",
		desc: "The user drops a barrage of prismatic stars at the target. This move ignores the target's stat changes.",
		priority: 0,
		flags: {protect: 1, failcopycat: 1, failmimic: 1},
		ignoreDefensive: true,
		ignoreEvasion: true,
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Tera Starstorm", target);
		},
		secondary: null,
		target: "normal",
	},
	
	hypergoner: {
		name: "Hyper Goner",
		type: "Normal",
		category: "Special",
		basePower: 0,
		accuracy: true,
		pp: 1,
		shortDesc: "Sets the target's HP to 1.",
		desc: "The user drags the target into a malevolent vortex that soon collapses in on them. This move will always leave the target at 1 HP.",
		priority: 0,
		flags: {},
		isZ: "soulcollective",
		ignoreImmunity: true,
		damageCallback(pokemon, target) {
			const hp1 = target.getUndynamaxedHP() - 1;
			return Math.floor(hp1);
		},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Black Hole Eclipse", target);
		},
		secondary: null,
		target: "normal",
	},

 	egg: {
		name: "Egg",
		type: "Normal",
		category: "Status",
		basePower: 0,
		accuracy: true,
		pp: 5,
		shortDesc: "Not too important, not too unimportant. Cannot be escaped.",
		desc: "Not too important, not too unimportant. The receiver cannot escape it",
		priority: 0,
		flags: {reflectable: 1, mustpressure: 1},
		sideCondition: 'egg',
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Mind Blown", target);
		},
		condition: {
			onSideStart(side) {
				this.add('-sidestart', side, 'move: Egg');
			},
		},
		secondary: null,
		target: "foeSide",
	},

	tailofhell: {
		name: "Tail of Hell",
		type: "Ghost",
		category: "Physical",
		basePower: 100,
		accuracy: 100,
		pp: 5,
		shortDesc: "1.5x Power & heals 33% of max HP if target has Egg. Removes Egg hazard.",
		desc: "The user strikes with its long and shadowy tail. This move does increased damage and heals the user if the target has an Egg. The Egg is then used up.",
		priority: 0,
		flags: {contact: 1, protect: 1},

		basePowerCallback(pokemon, target, move) {
			if (target.side.getSideCondition('egg')) {
				this.debug('Egg Boost');
				return move.basePower * 1.5;
			}
			this.debug('No Boost');
			return move.basePower;
		},

		onHit(target, source, move) {
			if (target.side.getSideCondition('egg')) {
				this.heal(source.baseMaxhp * 0.33, source);
				this.add('-message', `${source.name} consumed the Egg!`);
				this.add('-sideend', target.side, 'move: Egg', '[from] move: Tail of Hell', '[of] ' + target);
				target.side.removeSideCondition('egg');
			}
		},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Malignant Chain", target);
			this.add('-anim', source, "Poltergeist", target);
		},
		secondary: null,
		target: "normal",
	},
	
	//Pollen Puff and Sharpshooter
	pollenpuff: {
		inherit: true,
		onHit(target, source, move) {
			if (source.isAlly(target)) {
				if (source.hasAbility('sharpshooter')) {
					(!this.heal(Math.floor(target.baseMaxhp * 0.75))) 
						return this.NOT_FAIL;
				} else {
					(!this.heal(Math.floor(target.baseMaxhp * 0.5))) 
						return this.NOT_FAIL;
					}
				}
			}
		}, 
	//Floral Symbiont and Grassy Terrain
	grassyterrain: {
		inherit: true,
		condition: {
			effectType: 'Terrain',
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('terrainextender')) {
					return 8;
				}
				return 5;
			},
			onBasePowerPriority: 6,
			onBasePower(basePower, attacker, defender, move) {
				const weakenedMoves = ['earthquake', 'bulldoze', 'magnitude'];
				if (weakenedMoves.includes(move.id) && defender.isGrounded() && !defender.isSemiInvulnerable()) {
					this.debug('move weakened by grassy terrain');
					return this.chainModify(0.5);
				}
				if (move.type === 'Grass' && attacker.isGrounded()) {
					this.debug('grassy terrain boost');
					return this.chainModify([5325, 4096]);
				}
			},
			onFieldStart(field, source, effect) {
				if (effect?.effectType === 'Ability') {
					this.add('-fieldstart', 'move: Grassy Terrain', '[from] ability: ' + effect.name, `[of] ${source}`);
				} else {
					this.add('-fieldstart', 'move: Grassy Terrain');
				}
			},
			onResidualOrder: 5,
			onResidualSubOrder: 2,
			onResidual(pokemon) {
				if (pokemon.isGrounded() && !pokemon.isSemiInvulnerable()) {
					if (pokemon.hasAbility('floralsymbiont')) {
						this.heal(pokemon.baseMaxhp / 8, pokemon, pokemon);
					}
					else {
						this.heal(pokemon.baseMaxhp / 16, pokemon, pokemon);
					}
				} else {
					this.debug(`Pokemon semi-invuln or not grounded; Grassy Terrain skipped`);
				}
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Grassy Terrain');
			},
		},
		target: "all",
		type: "Grass",
		zMove: { boost: { def: 1 } },
		contestType: "Beautiful",
	},

	//Moves designed to interact with Grassy Terrain now work with Rose Gold Garden.
	floralhealing: {
		inherit: true,
		onHit(target, source) {
			let success = false;
			if (this.field.isTerrain('grassyterrain') || this.field.isTerrain('rosegoldgarden')) {
				success = !!this.heal(this.modify(target.baseMaxhp, 0.667));
			} else {
				success = !!this.heal(Math.ceil(target.baseMaxhp * 0.5));
			}
			if (success && !target.isAlly(source)) {
				target.staleness = 'external';
			}
			if (!success) {
				this.add('-fail', target, 'heal');
				return this.NOT_FAIL;
			}
			return success;
		},
	},
	camouflage: {
		inherit: true,
		onHit(target) {
			let newType = 'Normal';
			if (this.field.isTerrain('electricterrain')) {
				newType = 'Electric';
			} else if (this.field.isTerrain('grassyterrain') || this.field.isTerrain('rosegoldgarden')) {
				newType = 'Grass';
			} else if (this.field.isTerrain('mistyterrain')) {
				newType = 'Fairy';
			} else if (this.field.isTerrain('psychicterrain')) {
				newType = 'Psychic';
			}
		},
	},
	grassyglide: {
		inherit: true,
		onModifyPriority(priority, source, target, move) {
			if (this.field.isTerrain('grassyterrain') || this.field.isTerrain('rosegoldgarden') && source.isGrounded()) {
				return priority + 1;
			}
		},
	},
	naturepower: {
		inherit: true,
		onTryHit(target, pokemon) {
			let move = 'triattack';
			if (this.field.isTerrain('electricterrain')) {
				move = 'thunderbolt';
			} else if (this.field.isTerrain('grassyterrain') || this.field.isTerrain('rosegoldgarden')) {
				move = 'energyball';
			} else if (this.field.isTerrain('mistyterrain')) {
				move = 'moonblast';
			} else if (this.field.isTerrain('psychicterrain')) {
				move = 'psychic';
			}
			this.actions.useMove(move, pokemon, target);
			return null;
		},
	},
	secretpower: {
		inherit: true,
			onModifyMove(move, pokemon) {
			if (this.field.isTerrain('')) return;
			move.secondaries = [];
			if (this.field.isTerrain('electricterrain')) {
				move.secondaries.push({
					chance: 30,
					status: 'par',
				});
			} else if (this.field.isTerrain('grassyterrain') || this.field.isTerrain('rosegoldgarden')) {
				move.secondaries.push({
					chance: 30,
					status: 'slp',
				});
			} else if (this.field.isTerrain('mistyterrain')) {
				move.secondaries.push({
					chance: 30,
					boosts: {
						spa: -1,
					},
				});
			} else if (this.field.isTerrain('psychicterrain')) {
				move.secondaries.push({
					chance: 30,
					boosts: {
						spe: -1,
					},
				});
			}
		},
	},
	terrainpulse: {
		inherit: true,
		onModifyType(move, pokemon) {
			if (!pokemon.isGrounded()) return;
			switch (this.field.terrain) {
			case 'electricterrain':
				move.type = 'Electric';
				break;
			case 'grassyterrain':
				move.type = 'Grass';
				break;
			case 'rosegoldgarden':
				move.type = 'Grass';
				break;
			case 'mistyterrain':
				move.type = 'Fairy';
				break;
			case 'psychicterrain':
				move.type = 'Psychic';
				break;
			}
		},
	},

	//Torque Moves
	blazingtorque: {
		inherit: true,
		isNonstandard: null,
	},
	wickedtorque: {
		inherit: true,
		isNonstandard: null,
	},
};
