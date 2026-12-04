export const Moves: import('../../../sim/dex-moves').ModdedMovesDataTable = {
	/*
	placeholder: {
		name: "",
		type: "",
		category: "",
		basePower: 0,
		accuracy: 100,
		pp: 10,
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

	ragingflame: {
		accuracy: 100,
		basePower: 100,
		category: "Special",
		name: "Raging Flame",
		pp: 15,
		desc: "The user shoots a ball of fire at the enemy. This moves sheer strength ignores negative effects of weather.",
		shortDesc: "Ignores rain debuff.",
		priority: 0,
		flags: { protect: 1, mirror: 1, defrost: 1, metronome: 1 },
		// Ignoring Rain is applied in conditions.ts
		thawsTarget: true,
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Flare Blitz", pokemon);
			this.add('-anim', pokemon, "Pyro Ball", target);
		},
		target: "normal",
		type: "Fire",
	},

	pinkbomb: {
		accuracy: 100,
		basePower: 140,
		category: "Physical",
		name: "Pink Bomb",
		pp: 10,
		desc: "The user summons a small pink bomb which flaps around the area before exploding on the opponent in two turns.",
		shortDesc: "Hits in 2 turns",
		priority: 0,
		flags: { allyanim: 1, metronome: 1, futuremove: 1 },
		ignoreImmunity: true,
		onTry(source, target) {
			if (!target.side.addSlotCondition(target, 'futuremove')) return false;
			Object.assign(target.side.slotConditions[target.position]['futuremove'], {
				move: 'pinkbomb',
				source,
				moveData: {
					id: 'pinkbomb',
					name: "Pink Bomb",
					accuracy: 100,
					basePower: 140,
					category: "Physical",
					priority: 0,
					flags: { allyanim: 1, metronome: 1, futuremove: 1 },
					ignoreImmunity: false,
					effectType: 'Move',
					onPrepareHit(target, pokemon, move) {
					this.attrLastMove('[still]');
					this.add('-anim', target, "Explosion", target);
					},
					type: 'Dark',
				},
			});
			this.add('-start', source, 'move: Pink Bomb');
			return this.NOT_FAIL;
		},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Fling", target);
		},
		target: "normal",
		type: "Dark",
		contestType: "Clever",
	},

	cymbalslam: {
		name: "Cymbal Slam",
		type: "Steel",
		category: "Special",
		basePower: 70,
		accuracy: 100,
		pp: 10,
		shortDesc: "Torments the opponent. Bypasses Substitute.",
		desc: "The user clashes their cymbals together, releasing an ear piercing sound that torments the opponent.",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, sound: 1, bypasssub: 1},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Boomburst", target);
		},
		secondary: {
			chance: 100,
			volatileStatus: 'torment',
		},
		target: "allAdjacent",
	},

	ballspin: {
		accuracy: 100,
		basePower: 55,
		category: "Physical",
		name: "Ball Spin",
		pp: 30,
		desc: "The user spins around in an attempt to boost their strength and to remove any nearby hazards.",
		shortDesc: " +1 Attack. Removes bind/leech/hazards.",
		priority: 0,
		flags: { contact: 1, protect: 1, mirror: 1, metronome: 1, dance: 1 },
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Victory Dance", target);
			this.add('-anim', pokemon, "Rapid Spin", target);
		},
		onAfterHit(target, pokemon, move) {
			if (!move.hasSheerForce) {
				if (pokemon.removeVolatile('leechseed')) {
					this.add('-end', pokemon, 'Leech Seed', '[from] move: Ball Spin', `[of] ${pokemon}`);
				}
				const sideConditions = ['spikes', 'toxicspikes', 'stealthrock', 'stickyweb', 'gmaxsteelsurge'];
				for (const condition of sideConditions) {
					if (pokemon.side.removeSideCondition(condition)) {
						this.add('-sideend', pokemon.side, this.dex.conditions.get(condition).name, '[from] move: Rapid Spin', `[of] ${pokemon}`);
					}
				}
				if (pokemon.volatiles['partiallytrapped']) {
					pokemon.removeVolatile('partiallytrapped');
				}
			}
		},
		onAfterSubDamage(damage, target, pokemon, move) {
			if (!move.hasSheerForce) {
				if (pokemon.hp && pokemon.removeVolatile('leechseed')) {
					this.add('-end', pokemon, 'Leech Seed', '[from] move: Rapid Spin', `[of] ${pokemon}`);
				}
				const sideConditions = ['spikes', 'toxicspikes', 'stealthrock', 'stickyweb', 'gmaxsteelsurge'];
				for (const condition of sideConditions) {
					if (pokemon.hp && pokemon.side.removeSideCondition(condition)) {
						this.add('-sideend', pokemon.side, this.dex.conditions.get(condition).name, '[from] move: Rapid Spin', `[of] ${pokemon}`);
					}
				}
				if (pokemon.hp && pokemon.volatiles['partiallytrapped']) {
					pokemon.removeVolatile('partiallytrapped');
				}
			}
		},
		secondary: {
			chance: 100,
			self: {
				boosts: {
					atk: 1,
				},
			},
		},
		target: "normal",
		type: "Steel",
		contestType: "Cool",
	},

	constrictingsmoke: {
		accuracy: 100,
		basePower: 0,
		category: "Status",
		name: "Constricting Smoke",
		pp: 15,
		desc: "The user whips up a horrid smoke, burning all Pokémon and removing hazards.",
		shortDesc: "Burns and removes bind/leech/hazards.",
		priority: 0,
		flags: { protect: 1, reflectable: 1, mirror: 1, bypasssub: 1, metronome: 1 },
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Haze", target);
		},
		onHit(target, source, move) {
			let success = false;
			if (pokemon.removeVolatile('leechseed')) {
					this.add('-end', pokemon, 'Leech Seed', '[from] move: Constricting Smoke', `[of] ${pokemon}`);
				}
			if (!target.volatiles['substitute'] || move.infiltrates) success = !!target.trySetStatus('brn', source, move);
			const removeAll = ['spikes', 'toxicspikes', 'stealthrock', 'stickyweb', 'gmaxsteelsurge'];
			const removeTarget = ['reflect', 'lightscreen', 'auroraveil', 'safeguard', 'mist', ...removeAll];
			for (const targetCondition of removeTarget) {
				if (target.side.removeSideCondition(targetCondition)) {
					if (!removeAll.includes(targetCondition)) continue;
					this.add('-sideend', target.side, this.dex.conditions.get(targetCondition).name, '[from] move: Defog', `[of] ${source}`);
					success = true;
				}
			}
			for (const sideCondition of removeAll) {
				if (source.side.removeSideCondition(sideCondition)) {
					this.add('-sideend', source.side, this.dex.conditions.get(sideCondition).name, '[from] move: Defog', `[of] ${source}`);
					success = true;
				}
			}
			this.field.clearTerrain();
			return success;
		},
		target: "normal",
		type: "Fire",
		zMove: { boost: { spa: 1 } },
	},

	hattrick: {
		accuracy: 100,
		basePower: 0,
		category: "Special",
		name: "Hat Trick",
		pp: 10,
		desc: "The user pulls both themselves and its item out of its hat, tossing both the item and itself at the opponent. Power varies depending on item thrown with an additional 80 Base Power.",
		shortDesc: "Fling calc + 80BP",
		priority: 0,
		flags: { protect: 1, mirror: 1, allyanim: 1, metronome: 1, noparentalbond: 1 },
		onPrepareHit(target, source, move) {
			if (source.ignoringItem(true)) return false;
			const item = source.getItem();
			if (!this.singleEvent('TakeItem', item, source.itemState, source, source, move, item)) return false;
			if (!item.fling) return false;
			move.basePower = item.fling.basePower + (80);
			this.debug(`BP: ${move.basePower}`);
			if (item.isBerry) {
				if (source.hasAbility('cudchew')) {
					this.singleEvent('EatItem', source.getAbility(), source.abilityState, source, source, move, item);
				}
				move.onHit = function (foe) {
					if (this.singleEvent('Eat', item, source.itemState, foe, source, move)) {
						this.runEvent('EatItem', foe, source, move, item);
						if (item.id === 'leppaberry') foe.staleness = 'external';
					}
					if (item.onEat) foe.ateBerry = true;
				};
			} else if (item.fling.effect) {
				move.onHit = item.fling.effect;
			} else {
				if (!move.secondaries) move.secondaries = [];
				if (item.fling.status) {
					move.secondaries.push({ status: item.fling.status });
				} else if (item.fling.volatileStatus) {
					move.secondaries.push({ volatileStatus: item.fling.volatileStatus });
				}
			}
			source.addVolatile('fling');
			this.attrLastMove('[still]');
			this.add('-anim', source, "Fling", target);
			this.add('-anim', source, "Double Edge", target);
		},
		condition: {
			onUpdate(pokemon) {
				const item = pokemon.getItem();
				pokemon.setItem('');
				pokemon.lastItem = item.id;
				pokemon.usedItemThisTurn = true;
				this.add('-enditem', pokemon, item.name, '[from] move: Fling');
				this.runEvent('AfterUseItem', pokemon, null, null, item);
				pokemon.removeVolatile('fling');
			},
		},
		target: "normal",
		type: "Psychic",
		contestType: "Cute",
	},

	peashooter: {
		accuracy: 100,
		basePower: 25,
		category: "Special",
		name: "Peashooter",
		pp: 30,
		desc: "User fires a random amount of easily adaptable bullets out of their finger. Uses the highest attacking stat.",
		shortDesc: "Hits 3-5 times. Uses highest attacking stat.",
		priority: 0,
		flags: { protect: 1, mirror: 1, metronome: 1, bullet: 1 },
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Water Shuriken", target);
			this.add('-anim', pokemon, "Water Shuriken", target);
		},
		onModifyMove(move, pokemon) {
			if (pokemon.getStat('atk', false, true) > pokemon.getStat('spa', false, true)) move.category = 'Physical';
		},
		multihit: [3, 5],
		target: "normal",
		type: "Normal",
	},

	"megablast": {
		accuracy: true,
		basePower: 50,
		category: "Special",
		name: "Mega Blast",
		pp: 1,
		desc: "The user forms one giant blast that pierces enemies stat boosts while unleashing its energy five times.",
		shortDesc: "Ignores opponents stat changes, hits 5 times.",
		priority: 0,
		flags: { bullet: 1 },
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Steel Beam", target);
		},
		multihit: [5, 5],
		isZ: "shootiumz",
		ignoreDefensive: true,
		target: "normal",
		type: "Normal",
		contestType: "Cool",
	},

	"radialbarrage": {
		accuracy: true,
		basePower: 180,
		category: "Physical",
		name: "Radial Barrage",
		pp: 1,
		desc: "User charges up an explosion before firing it, spreading ions and removing stat changes.",
		shortDesc: "Spreads Ions. Removes all stat changes.",
		priority: 0,
		flags: { bullet: 1 },
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Charge", target);
			this.add('-anim', pokemon, "Focus Blast", target);
		},
		pseudoWeather: 'iondeluge',
		onHit(target) {
			target.clearBoosts();
			this.add('-clearboost', target);
		},
		isZ: "chargiumz",
		target: "normal",
		type: "Electric",
		contestType: "Cool", 
	},

	"eightway": {
		accuracy: true,
		basePower: 200,
		category: "Physical",
		name: "Eight Way",
		pp: 1,
		desc: "User fires 8 giant blasts of red light, any mons that happen to be in the way take incredible damage. This move always crits but the user takes 2/3 damage dealt as recoil.",
		shortDesc: "Always crits. 2/3rd recoil taken.",
		priority: 0,
		flags: { bullet: 1 },
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Heat Wave", target);
			this.add('-anim', target, "Explosion", target);
		},
		recoil: [66, 100],
		willCrit: true,
		isZ: "spreadiumz",
		target: "allAdjacent",
		type: "Normal",
		contestType: "Cool", 
	},

	"jumborebound": {
		accuracy: true,
		basePower: 125,
		category: "Special",
		name: "Jumbo Rebound",
		pp: 1,
		desc: "The user summons a floating disc that hits both enemies before switching the user out while flipping the field. This move usually goes first.",
		shortDesc: "Switches user out and switches side effects. +1 Prio.",
		priority: 1,
		flags: { bullet: 1 },
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Teeter Dance", target);
			this.add('-anim', pokemon, "Razor Shell", target);
		},
		onHit(target, source) {
			const sideConditions = [
				'mist', 'lightscreen', 'reflect', 'spikes', 'safeguard', 'tailwind', 'toxicspikes', 'stealthrock', 'waterpledge', 'firepledge', 'grasspledge', 'stickyweb', 'auroraveil', 'luckychant', 'gmaxsteelsurge', 'gmaxcannonade', 'gmaxvinelash', 'gmaxwildfire', 'gmaxvolcalith',
			];
			let success = false;
			if (this.gameType === 'freeforall') {
				// the list of all sides in clockwise order
				const sides = [this.sides[0], this.sides[3]!, this.sides[1], this.sides[2]!];
				const temp: { [k: number]: typeof source.side.sideConditions } = { 0: {}, 1: {}, 2: {}, 3: {} };
				for (const side of sides) {
					for (const id in side.sideConditions) {
						if (!sideConditions.includes(id)) continue;
						temp[side.n][id] = side.sideConditions[id];
						delete side.sideConditions[id];
						success = true;
					}
				}
				for (let i = 0; i < 4; i++) {
					const sourceSideConditions = temp[sides[i].n];
					const targetSide = sides[(i + 1) % 4]; // the next side in rotation
					for (const id in sourceSideConditions) {
						targetSide.sideConditions[id] = sourceSideConditions[id];
						targetSide.sideConditions[id].target = targetSide;
					}
				}
			} else {
				const sourceSideConditions = source.side.sideConditions;
				const targetSideConditions = source.side.foe.sideConditions;
				const sourceTemp: typeof sourceSideConditions = {};
				const targetTemp: typeof targetSideConditions = {};
				for (const id in sourceSideConditions) {
					if (!sideConditions.includes(id)) continue;
					sourceTemp[id] = sourceSideConditions[id];
					delete sourceSideConditions[id];
					success = true;
				}
				for (const id in targetSideConditions) {
					if (!sideConditions.includes(id)) continue;
					targetTemp[id] = targetSideConditions[id];
					delete targetSideConditions[id];
					success = true;
				}
				for (const id in sourceTemp) {
					targetSideConditions[id] = sourceTemp[id];
					targetSideConditions[id].target = source.side.foe;
				}
				for (const id in targetTemp) {
					sourceSideConditions[id] = targetTemp[id];
					sourceSideConditions[id].target = source.side;
				}
			}
			if (!success) return false;
			this.add('-swapsideconditions');
			this.add('-activate', source, 'move: Court Change');
		},
		selfSwitch: true,
		isZ: "roundiumz",
		target: "allAdjacentFoes",
		type: "Psychic",
		contestType: "Cool", 
	},

	kablooey: {
		accuracy: true,
		basePower: 100,
		category: "Physical",
		name: "Kablooey",
		pp: 1,
		desc: "User fires several purple balls of energy into the air. Some may hit the target while other may wait for another victim. For the next 10 turns, all mons will take 1/10th of their HP unless they are non-grounded.",
		shortDesc: "Sets Kablooey.",
		priority: 0,
		flags: { bullet: 1 },
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Psystrike", target);
		},
		pseudoWeather: 'Kablooey',
		condition: {
			duration: 10,
			onFieldStart(target, source, sourceEffect) {
				this.add('-message', "Lobbers bounce around!");
				this.add('-fieldstart', 'move: Kablooey');
				this.hint(`All grounded Pokemon lose 1/10 of their HP per turn.`);
			},
			onResidualOrder: 5,
			onResidualSubOrder: 1,
			onResidual(pokemon) {
				if (pokemon.isGrounded()) this.damage(pokemon.baseMaxhp / 10, pokemon);
			},
			onFieldEnd() {
				this.add('-fieldend', 'move: Kablooey');
				this.add('-message', "All chaos must come to an end...");
			},
				},
		isZ: "lobbiumz",
		target: "normal",
		type: "Poison",
		contestType: "Cool", 
	},

	"orbitalchaos": {
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Orbital Chaos",
		pp: 1,
		desc: "The user surrounds the battlefield with green stars, activating the Orbital Chaos field effect and sacrificing the user. Orbital Chaos lasts for 7 turns and doubles the accuracy of all moves. Meteor Beam no longer needs charge in Orbital Chaos",
		shortDesc: "Faints user and sets Orbital Chaos.",
		priority: 0,
		flags: { bullet: 1 },
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Power Gem", pokemon);
			this.add('-anim', pokemon, "Extreme Evoboost", pokemon);
		},
		pseudoWeather: 'orbitalchaos',
		condition: {
			duration: 7,
			onFieldStart(field, source, effect) {
				this.add('-message', "Green Stars dance around the arena!");
				this.add('-fieldstart', 'Orbital Chaos');
				this.hint(`All moves have doubled accuracy. Meteor Beam is one turn.`);
			},
			onModifyAccuracy(accuracy) {
				if (typeof accuracy !== 'number') return;
				return this.chainModify(2);
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 2,
			onFieldEnd(field, source, effect) {
				this.add('-message', "The stars shine no longer...");
				this.add('-fieldend', 'Orbital Chaos');
			},
                },
		selfdestruct: "ifHit",
		isZ: "chasiumz",
		target: "self",
		type: "Rock",
		contestType: "Cool", 
	},

	"pturret": {
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "P-Turret",
		pp: 1,
		desc: "The user makes a turret out of sheer energy to defend their side. This turret damages all mons on switch in, depending on how weak they are to normal.",
		shortDesc: "Sets Normal Type Stealth Rocks (P-Turret)",
		priority: 0,
		flags: { bullet: 1 },
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', target, "Tera Starstorm", target);
		},
		sideCondition: 'pturret',
		condition: {
			// this is a side condition
			onSideStart(side) {
				this.add('-message', "A shining turret spawns!");
				this.add('-sidestart', side, 'move: P-Turret');
			},
			onSwitchIn(pokemon) {
				if (pokemon.hasItem('heavydutyboots')) return;
				const typeMod = this.clampIntRange(pokemon.runEffectiveness(this.dex.getActiveMove('pturret')), -6, 6);
				this.damage(pokemon.maxhp * (2 ** typeMod) / 8);
			},
		},
		isZ: "crackiumz",
		target: "normal",
		type: "Normal",
		contestType: "Cool", 
	},

	"electrobolt": {
		accuracy: true,
		basePower: 200,
		category: "Special",
		name: "Electro Bolt",
		pp: 1,
		desc: "User fires a piercing bolt of pure electricity. This ignores the abilities of any foe’s and will paralyze if able.",
		shortDesc: "Ignores Abilities. 100% Chance to para.",
		priority: 0,
		flags: { bullet: 1 },
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Thunderclap", target);
			this.add('-anim', pokemon, "Wildbolt Storm", target);
		},
		onHit(target) {
			if (target.getAbility().flags['cantsuppress']) return;
			if (target.newlySwitched || this.queue.willMove(target)) return;
			target.addVolatile('gastroacid');
		},
		onAfterSubDamage(damage, target) {
			if (target.getAbility().flags['cantsuppress']) return;
			if (target.newlySwitched || this.queue.willMove(target)) return;
			target.addVolatile('gastroacid');
		},
		secondary: {
			chance: 100,
			status: 'par',
		},
		isZ: "convergiumz",
		target: "normal",
		type: "Electric",
		contestType: "Cool", 
	},

	"cyclonespiral": {
		accuracy: true,
		basePower: 100,
		category: "Special",
		name: "Cyclone Spiral",
		pp: 1,
		desc: "User releases a powerful tornado that causes a strong tailwind on the users side before pivoting them out.",
		shortDesc: "Sets tailwind then the user switches.",
		priority: 0,
		flags: { bullet: 1 },
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Hurricane", target);
			this.add('-anim', pokemon, "G-Max Wind Rage", target);
		},
		self: {
		sideCondition: 'tailwind',
		},
		selfSwitch: true,
		isZ: "twistiumz",
		target: "normal",
		type: "Flying",
		contestType: "Cool", 
	},

	meteorbeam: {
	inherit: true,
		num: 800,
		accuracy: 90,
		basePower: 120,
		category: "Special",
		name: "Meteor Beam",
		pp: 10,
		priority: 0,
		flags: { charge: 1, protect: 1, mirror: 1, metronome: 1 },
		onTryMove(attacker, defender, move) {
			if (attacker.removeVolatile(move.id)) {
				return;
			}
			this.add('-prepare', attacker, move.name);
			this.boost({ spa: 1 }, attacker, attacker, move);
			if (this.field.getPseudoWeather('orbitalchaos')) {
				this.attrLastMove('[still]');
				this.addMove('-anim', attacker, move.name, defender);
				return;
			}
			if (!this.runEvent('ChargeMove', attacker, defender, move)) {
				return;
			}
			attacker.addVolatile('twoturnmove', defender);
			return null;
		},
		target: "normal",
		type: "Rock",
	},

	blazingball: {
		accuracy: 100,
		basePower: 50,
		category: "Special",
		name: "Blazing Ball",
		pp: 30,
		desc: "The user throws out a ball of blazing fire which scatters flames across the arena. This move usually goes first and has a 10% chance to burn.",
		shortDesc: "Priority +1. 10% Chance to Burn",
		priority: 1,
		flags: { protect: 1, mirror: 1, metronome: 1, bullet: 1 },
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Night Shade", target);
			this.add('-anim', pokemon, "Torch Song", target);
		},
		target: "normal",
		type: "Fire",
	},

	sparklingsong: {
		accuracy: 100,
		basePower: 50,
		category: "Special",
		name: "Sparkling Song",
		pp: 30,
		desc: "The user sings a sweet song to engage with the opponent, throwing sparkles of light everywhere. This move usually goes first and has a 10% chance to paralyze.",
		shortDesc: "Priority +1. 10% Chance to Para",
		priority: 1,
		flags: { protect: 1, mirror: 1, metronome: 1, sound: 1, bypasssub: 1 },
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Night Shade", target);
			this.add('-anim', pokemon, "Snipe Shot", target);
		},
		target: "normal",
		type: "Water",
	},

	freezeflip: {
		accuracy: 100,
		basePower: 60,
		category: "Special",
		name: "Freeze Flip",
		pp: 20,
		desc: "Seems you’re frozen by my trick, so it’s bout' time that I ought' to switch!",
		shortDesc: "Switches user out.",
		priority: 0,
		flags: { protect: 1, mirror: 1, metronome: 1 },
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Powder Snow", target);
			this.add('-anim', target, "Powder Snow", pokemon);
		},
		selfSwitch: true,
		target: "normal",
		type: "Ice",
	},

	soultrap: {
		name: "Soul Trap",
		type: "Steel",
		category: "Physical",
		basePower: 50,
		basePowerCallback(pokemon, target, move) {
			if (target.beingCalledBack || target.switchFlag) {
				this.debug('Soul Trap boost');
				return move.basePower * 1.5;
			}
			return move.basePower;
		},
		accuracy: 100,
		pp: 20,
		shortDesc: "Acts before switching. 1.5x damage if target is switching.",
		desc: "The users attempts to eat the opponents soul with their steel-like teeth before they can escape. This move hits opponents before they switch and gains a slight power increase.",
		priority: 0,
		flags: { protect: 1, mirror: 1, metronome: 1, bite: 1 },
		beforeTurnCallback(pokemon) {
			for (const side of this.sides) {
				if (side.hasAlly(pokemon)) continue;
				side.addSideCondition('soultrap', pokemon);
				const data = side.getSideConditionData('soultrap');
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
			target.side.removeSideCondition('soultrap');
		},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Smart Strike", target);
			this.add('-anim', pokemon, "Crunch", target);
		},
		//Copied from Pursuit
		condition: {
			duration: 1,
			onBeforeSwitchOut(pokemon) {
				this.debug('Soul Trap start');
				let alreadyAdded = false;
				pokemon.removeVolatile('destinybond');
				for (const source of this.effectState.sources) {
					if (!source.isAdjacent(pokemon) || !this.queue.cancelMove(source) || !source.hp) continue;
					if (!alreadyAdded) {
						this.add('-activate', pokemon, 'move: Soul Trap');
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
					this.actions.runMove('soultrap', source, source.getLocOf(pokemon));
				}
			},
		},
		secondary: null,
		target: "normal",
	},

	pharpharaway: {
		accuracy: 90,
		basePower: 60,
		category: "Special",
		name: "Phar Phar Away",
		pp: 10,
		desc: "The user rams into the opponent with their chair(?), knocking both the opponent and the user away. This move usually goes last.",
		shortDesc: "Switches both user and foe out.",
		priority: -6,
		flags: { contact: 1, protect: 1, mirror: 1, metronome: 1, noassist: 1, failcopycat: 1 },
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Infernal Parade", target);
			this.add('-anim', pokemon, "U-Turn", target);
		},
		forceSwitch: true,
		selfSwitch: true,
		target: "normal",
		type: "Ghost",
	},

	duckstorm: {
		num: 331,
		accuracy: 100,
		basePower: 25,
		category: "Physical",
		name: "Duck Storm",
		pp: 30,
		desc: "The user sends an army of small fake ducks to charge at the opponent. Hits 3-5 times and results in a crit more often.",
		shortDesc: "Hits 3-5 times. High Crit rate.",
		priority: 0,
		flags: { protect: 1, mirror: 1, metronome: 1 },
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Steel Wing", target);
			this.add('-anim', pokemon, "Wing Attack", target);
		},
		critRatio: 2,
		multihit: [3, 5],
		target: "normal",
		type: "Steel",
	},

	cannonballcrusade: {
		accuracy: 100,
		basePower: 70,
		category: "Special",
		name: "Cannonball Crusade",
		pp: 20,
		desc: "The user fires a cannonball at incredible speed.",
		shortDesc: "Pulse Move.",
		priority: 0,
		flags: { protect: 1, mirror: 1, distance: 1, metronome: 1, pulse: 1 },
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Weather Ball", target);
			this.add('-anim', target, "Earthquake", target);
		},
		target: "any",
		type: "Rock",
	},

	tazerwall: {
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Tazer Wall",
		pp: 10,
		desc: "I have the perfect equation to hinder yer evasion. Any mons that make contact will find themselves rendered immobile from my paralytic wall!",
		shortDesc: "Protects user. Paralyzes on contact.",
		priority: 4,
		flags: { metronome: 1, noassist: 1, failcopycat: 1 },
		stallingMove: true,
		volatileStatus: 'tazerwall',
		onPrepareHit(pokemon) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Charge", pokemon);
			this.add('-anim', pokemon, "Protect", pokemon);
			return !!this.queue.willAct() && this.runEvent('StallMove', pokemon);
		},
		onHit(pokemon) {
			pokemon.addVolatile('stall');
		},
		condition: {
			duration: 1,
			onStart(target) {
				this.add('-singleturn', target, 'move: Protect');
			},
			onTryHitPriority: 3,
			onTryHit(target, source, move) {
				if (this.checkMoveBypassesProtect(move, source, target, false)) return;
				if (move.smartTarget) {
					move.smartTarget = false;
				} else {
					this.add('-activate', target, 'move: Protect');
				}
				const lockedmove = source.getVolatile('lockedmove');
				if (lockedmove) {
					// Outrage counter is reset
					if (source.volatiles['lockedmove'].duration === 2) {
						delete source.volatiles['lockedmove'];
					}
				}
				if (this.checkMoveMakesContact(move, source, target)) {
					source.trySetStatus('par', target, this.dex.getActiveMove('Tazer Wall'));
				}
				return this.NOT_FAIL;
			},
			onHit(target, source, move) {
				if (move.isZOrMaxPowered && this.checkMoveMakesContact(move, source, target)) {
					source.trySetStatus('par', target, this.dex.getActiveMove('Tazer Wall'));
				}
			},
		},
		target: "self",
		type: "Electric",
	},

	futuresight: {
		inherit: true,
		num: 248,
		accuracy: 100,
		basePower: 120,
		category: "Special",
		name: "Future Sight",
		pp: 10,
		priority: 0,
		flags: { allyanim: 1, metronome: 1, futuremove: 1 },
		ignoreImmunity: true,
		onTry(source, target) {
			if (!target.side.addSlotCondition(target, 'futuremove')) return false;
			Object.assign(target.side.slotConditions[target.position]['futuremove'], {
				move: 'futuresight',
				source,
				moveData: {
					id: 'futuresight',
					name: "Future Sight",
					accuracy: 100,
					basePower: 120,
					category: "Special",
					priority: 0,
					flags: { allyanim: 1, metronome: 1, futuremove: 1 },
					ignoreImmunity: false,
					onPrepareHit(target, source, move) {
						if (move.multihit) return;
						if (!source.side.futurestore) source.side.futurestore = 0;
						source.side.futurestore ++;
					},
					onTryHit(target, source, move) {
						if (!move.multihit) return;
						if (!source.side.futurestore) source.side.futurestore = 0;
						source.side.futurestore ++;
					},
					effectType: 'Move',
					type: 'Psychic',
				},
			});
			this.add('-start', source, 'move: Future Sight');
			return this.NOT_FAIL;
		},
		target: "normal",
		type: "Psychic",
		contestType: "Clever",
	},

	doomdesire: {
		inherit: true,
		num: 353,
		accuracy: 100,
		basePower: 140,
		category: "Special",
		name: "Doom Desire",
		pp: 5,
		priority: 0,
		flags: { metronome: 1, futuremove: 1 },
		onTry(source, target) {
			if (!target.side.addSlotCondition(target, 'futuremove')) return false;
			Object.assign(target.side.slotConditions[target.position]['futuremove'], {
				move: 'doomdesire',
				source,
				moveData: {
					id: 'doomdesire',
					name: "Doom Desire",
					accuracy: 100,
					basePower: 140,
					category: "Special",
					priority: 0,
					flags: { metronome: 1, futuremove: 1 },
					onPrepareHit(target, source, move) {
						if (move.multihit) return;
						if (!source.side.futurestore) source.side.futurestore = 0;
						source.side.futurestore ++;
					},
					onTryHit(target, source, move) {
						if (!move.multihit) return;
						if (!source.side.futurestore) source.side.futurestore = 0;
						source.side.futurestore ++;
					},
					effectType: 'Move',
					type: 'Steel',
				},
			});
			this.add('-start', source, 'Doom Desire');
			return this.NOT_FAIL;
		},
		target: "normal",
		type: "Steel",
		contestType: "Beautiful",
	},

	thefutureisnow: {
		name: "THE FUTURE IS NOW",
		category: "Special",
		basePower: 20,
		basePowerCallback(pokemon, target, move) {
			if (!pokemon.side.futurestore) pokemon.side.futurestore = 0;
			const bp = move.basePower + 40 * pokemon.side.futurestore;
			this.debug('BP: ' + bp);
			this.add('-message', `${move.name} has ${bp} BP!`);
			return bp;
		},
		accuracy: 100,
		pp: 10,
		desc: "THE FUTURE IS NOW. I CAN SEE IT. IT WILL HURT.",
		shortDesc: "+40 power for each time an ally used Future Sight or Doom Desire",
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Night Shade", target);
			this.add('-anim', pokemon, "Prismatic Laser", target);
		},
		secondary: null,
		type: "Psychic",
		target: "allAdjacentFoes",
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

	fallingtiles: {
		accuracy: 100,
		basePower: 75,
		category: "Physical",
		name: "Falling Tiles",
		pp: 15,
		desc: "The user drops tiles from the sky. This move does 2x damage if tiles where brought up before this move was used.",
		shortDesc: "This move has 2x base power if Rising Tiles was used last turn.",
		priority: 0,
		flags: { protect: 1, mirror: 1, distance: 1, metronome: 1 },
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Fling", target);
			this.add('-anim', pokemon, "Gigaton Hammer", target);
		},
		onBasePower(basePower) {
			if (this.field.getPseudoWeather('risentiles')) {
				this.debug('Falling Tiles boost');
				return this.chainModify(2);
			}
		},
		onHit(target, source) {
		this.field.removePseudoWeather('risentiles');
		},
		pseudoWeather: 'fallentiles',
		condition: {
			duration: 1,
			onFieldStart(field, source, effect) {
			this.add('-message', "The tiles have fallen!");
			this.add('-fieldstart', 'Fallen Tiles');
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 2,
			onFieldEnd(field, source, effect) {
			this.add('-message', "The tiles regulate themselves...");
			this.add('-fieldend', 'Fallen Tiles');
			},
		},
		target: "allAdjacentFoes",
		type: "Dark",
	},

	risingtiles: {
		accuracy: 100,
		basePower: 75,
		category: "Physical",
		name: "Rising Tiles",
		pp: 15,
		desc: "The user brings tiles up from the ground. This move does 2x damage if tiles where dropped before this move was used.",
		shortDesc: "This move has 2x base power if Falling Tiles was used last turn.",
		priority: 0,
		flags: { protect: 1, mirror: 1, distance: 1, metronome: 1 },
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Fling", target);
			this.add('-anim', target, "Circle Throw", target);
		},
		onBasePower(basePower) {
			if (this.field.getPseudoWeather('fallentiles')) {
				this.debug('Rising Tiles boost');
				return this.chainModify(2);
			}
		},
		onHit(target, source) {
		this.field.removePseudoWeather('fallentiles');
		},
		pseudoWeather: 'risentiles',
		condition: {
			duration: 1,
			onFieldStart(field, source, effect) {
			this.add('-message', "The tiles have risen!");
			this.add('-fieldstart', 'Risen Tiles');
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 2,
			onFieldEnd(field, source, effect) {
			this.add('-message', "The tiles regulate themselves...");
			this.add('-fieldend', 'Risen Tiles');
			},
		},
		target: "allAdjacentFoes",
		type: "Fairy",
	},

	healorder: {
	inherit: true,
		num: 456,
		accuracy: true,
		basePower: 0,
		category: "Status",
		isNonstandard: "Past",
		name: "Heal Order",
		pp: 5,
		priority: 0,
		flags: {snatch: 1, heal: 1, metronome: 1},
		heal: [1, 2],
		secondary: null,
		target: "self",
		type: "Bug",
		zMove: {effect: 'clearnegativeboost'},
		contestType: "Clever",
	},
};