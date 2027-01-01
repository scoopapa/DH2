export const Moves: import('../../../sim/dex-moves').ModdedMoveDataTable = {
	minimize: {
		inherit: true,
		condition: {
			onSourceModifyDamage(damage, source, target, move) {
				const boostedMoves = [
					'stomp', 'steamroller', 'bodyslam', 'flyingpress', 'dragonrush',
					'heatcrash', 'heavyslam', 'maliciousmoonsault', 'supercellslam',
				];
				if (boostedMoves.includes(move.id)) return this.chainModify(2);
			},
			onAccuracy(accuracy, target, source, move) {
				const boostedMoves = [
					'stomp', 'steamroller', 'bodyslam', 'flyingpress', 'dragonrush',
					'heatcrash', 'heavyslam', 'maliciousmoonsault', 'supercellslam',
				];
				if (boostedMoves.includes(move.id)) return true;
				return accuracy;
			},
		},
	},
	// Mega Man 1 signature moves.
	firestorm: {
		shortDesc: "Ignores Abilities; preserves Sun.",
		desc: "Ignores the target's Ability. If this move successfully executes while harsh sunlight is active, it increases the weather's remaining duration by 1 turn, offsetting that turn's normal decrease.",
		num: -11006,
		accuracy: 100, basePower: 100, category: "Special", name: "Fire Storm", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Flame Wheel", target);
			this.add('-anim', pokemon, "Pyro Ball", target);
		},
		onAfterMove(source, target, move) {
			if (source.moveThisTurnResult === false) return;
			if (!this.field.isWeather('sunnyday')) return;
			const duration = this.field.weatherState.duration;
			if (typeof duration === 'number' && duration > 0) {
				this.field.weatherState.duration++;
			}
		},
		ignoreAbility: true,
		target: "normal",
		type: "Fire",
	},
	hyperbomb: {
		shortDesc: "Random power; +1 effectiveness vs Rock.",
		desc: "Its base power is randomly chosen: 20% chance of 0, 40% chance of 90, 30% chance of 120, and 10% chance of 150. Its effectiveness is increased by one stage against Rock-type targets.",
		num: -11005,
		accuracy: 90, basePower: 0, category: "Special", name: "Hyper Bomb", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, bullet: 1},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Egg Bomb", target);
			this.add('-anim', pokemon, "Explosion", target);
		},
		onModifyMove(move) {
			const r = this.random(10);
			if (r < 2) {
				move.basePower = 0;
				this.add('-message', 'Hyper Bomb: DUD! (0 power)');
			} else if (r < 6) {
				move.basePower = 90;
				this.add('-message', 'Hyper Bomb: DECENT! (90 power)');
			} else if (r < 9) {
				move.basePower = 120;
				this.add('-message', 'Hyper Bomb: BIG! (120 power)');
			} else {
				move.basePower = 150;
				this.add('-message', 'Hyper Bomb: MASSIVE! (150 power)');
			}
		},
		onEffectiveness(typeMod, target, type) {
			if (type === "Rock") return 1;
		},
		target: "normal",
		type: "Normal",
	},
	iceslasher: {
		shortDesc: "High crit rate; always crits in Snow.",
		desc: "Has an increased critical-hit ratio. If Snow is active, this move always lands a critical hit. This is a slicing move.",
		num: -11004,
		accuracy: 100, basePower: 80, category: "Special", name: "Ice Slasher", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, slicing: 1},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Ice Shard", target);
		},
		critRatio: 2,
		onModifyMove(move) {
			if (this.field.isWeather("snow")) move.willCrit = true;
		},
		target: "normal",
		type: "Ice",
	},
	megabuster: {
		shortDesc: "3 hits; Charge: 120 BP, +1 priority.",
		desc: "Normally hits 3 times, each hit dealing 35 base power. If the user has the Charge volatile, this move instead hits once with 120 base power and +1 priority. Charge is removed after the move.",
		num: -11001,
		accuracy: 100, basePower: 35, category: "Special", name: "Mega Buster", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Flash Cannon", target);
			this.add('-anim', pokemon, "Hyper Beam", target);
		},
		multihit: 3,
		onModifyMove(move, source) {
			if (source.volatiles["charge"]) {
				move.basePower = 120;
				move.multihit = 1;
			}
		},
		onModifyPriority(priority, source) {
			if (source.volatiles["charge"]) return priority + 1;
		},
		onAfterMove(source, target, move) {
			if (move.id === "megabuster") source.removeVolatile("charge");
		},
		target: "normal",
		type: "Normal",
	},
	rollingcutter: {
		shortDesc: "Bypasses resists; Ghosts immune.",
		desc: "This move's effectiveness is not reduced by type resistances, but Ghost types remain immune. This is a slicing move.",
		num: -11002,
		accuracy: 100, basePower: 70, category: "Physical", name: "Rolling Cutter", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, slicing: 1},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Razor Leaf", target);
			this.add('-anim', pokemon, "X-Scissor", target);
		},
		onEffectiveness(typeMod, target, type) {
			if (type !== "Ghost" && typeMod < 0) return 0;
		},
		target: "normal",
		type: "Normal",
	},
	superarm: {
		shortDesc: "Gives Hard Stone; raises Attack +3.",
		desc: "Fails if the user is holding an item. Otherwise, gives the user a Hard Stone and raises its Attack by 3 stages.",
		num: -11003,
		accuracy: true, basePower: 0, category: "Status", name: "Super Arm", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Bulk Up", target);
			this.add('-anim', pokemon, "Wide Guard", target);
		},
		target: "self",
		type: "Fighting",
		onHit(pokemon) {
			if (pokemon.item) return false;
			const item = this.dex.items.get("hardstone");
			if (!item.exists || !pokemon.setItem(item)) return false;
			this.boost({atk: 3}, pokemon, pokemon);
		},
	},
	thunderbeam: {
		shortDesc: "Uses target Defense, not Sp. Def.",
		desc: "Deals Special damage but calculates damage using the target's Defense instead of its Special Defense.",
		num: -11007,
		accuracy: 100, basePower: 90, category: "Special", name: "Thunder Beam", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, pokemon, move) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Thunder Shock", target);
			this.add('-anim', pokemon, "Thunderbolt", target);
		},
		overrideDefensiveStat: "def",
		target: "normal",
		type: "Electric",
	},

	// Mega Man 2 signature moves.
	metalblade: {
		shortDesc: "Super effective against Steel types. Slicing move.",
		num: -12001, accuracy: 100, basePower: 70, category: "Physical", name: "Metal Blade", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, slicing: 1},
		onEffectiveness(typeMod, target, type) {
			if (target?.hasType("Steel") && type === "Steel") return 1;
		},
		target: "normal", type: "Steel",
	},
	airshooter: {
		shortDesc: "Team Speed x2; Wind moves don't miss.",
		desc: "Doubles the Speed of the user's side and allows allied Wind moves to bypass accuracy checks and hit through invulnerability. Fails if the user's side already has Tailwind.",
		num: -12002, accuracy: true, basePower: 0, category: "Status", name: "Air Shooter", pp: 10, priority: 0,
		flags: {metronome: 1, wind: 1},
		onHit(pokemon) {
			if (pokemon.side.sideConditions['tailwind']) return false;
			return pokemon.side.addSideCondition("tailwindplus", pokemon, this.dex.getActiveMove("airshooter"));
		},
		target: "self", type: "Normal",
	},
	bubblelead: {
		shortDesc: "Stronger against faster targets.",
		desc: "Its base power increases as the target's Speed becomes higher relative to the user's Speed. Base power is calculated using the Gyro Ball formula and is capped at 150.",
		num: -12003,
		accuracy: 100, basePower: 0,
		// Uses the exact Gen 9 Gyro Ball relative-Speed formula.
		basePowerCallback(pokemon, target) {
			let power = Math.floor(25 * target.getStat('spe') / pokemon.getStat('spe')) + 1;
			if (!isFinite(power)) power = 1;
			if (power > 150) power = 150;
			this.debug(`BP: ${power}`);
			return power;
		},
		category: "Physical", name: "Bubble Lead", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, bullet: 1},
		target: "normal",
		type: "Water",
	},
	quickboomerang: {
		shortDesc: "Hits twice; can intercept switches.",
		desc: "Hits twice. If the target attempts to switch out, Quick Boomerang can intercept the switch and attack the target before it leaves the field.",
		num: -12004,
		accuracy: 100, basePower: 25, category: "Physical", name: "Quick Boomerang", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		multihit: 2,
		beforeTurnCallback(pokemon, target) {
			pokemon.addVolatile("quickboomerang", pokemon, this.dex.getActiveMove("quickboomerang"));
		},
		onModifyMove(move, source, target) {
			if (target?.beingCalledBack || target?.switchFlag) {
				move.accuracy = true;
				move.tracksTarget = true;
			}
		},
		condition: {
			duration: 1,
			onFoeBeforeSwitchOut(pokemon) {
				const source = this.effectState.source;
				if (
					!source.isAdjacent(pokemon) || !source.hp ||
					(source.volatiles["encore"] && source.volatiles["encore"].move !== "quickboomerang") ||
					!this.queue.cancelMove(source)
				) return;
				if (!this.event.quickBoomerangMessageShown) {
					this.add("-activate", pokemon, "move: Quick Boomerang");
					this.event.quickBoomerangMessageShown = true;
				}
				pokemon.removeVolatile("destinybond");
				this.actions.runMove("quickboomerang", source, source.getLocOf(pokemon), this.effectState.sourceEffect);
			},
		},
		target: "normal",
		type: "Normal",
	},
	crashbomber: {
		shortDesc: "A delayed attack that hits in 2 turns.",
		desc: "Places a delayed Steel-type physical attack on the target's position. It resolves after two turns, using the user's Attack and the target's Defense. The attack can be removed by effects that clear delayed attacks.",
		num: -12005, accuracy: 100, basePower: 100, category: "Physical", name: "Crash Bomber", pp: 10, priority: 0,
		flags: {allyanim: 1, metronome: 1, futuremove: 1, bullet: 1},
		ignoreImmunity: true,
		onTry(source, target) {
			if (!target.side.addSlotCondition(target, "futuremove")) return false;
			Object.assign(target.side.slotConditions[target.position]["futuremove"], {
				move: "crashbomber",
				source,
				moveData: {
					id: "crashbomber", name: "Crash Bomber", accuracy: 100, basePower: 100,
					category: "Physical", priority: 0,
					flags: {allyanim: 1, metronome: 1, futuremove: 1, bullet: 1},
					ignoreImmunity: false, effectType: "Move", type: "Steel",
				},
			});
			this.add("-start", source, "move: Crash Bomber");
			return this.NOT_FAIL;
		},
		target: "normal", type: "Steel",
	},
	flashstopper: {
		shortDesc: "Foes' Speed/Evasion instantly set to -3.",
		desc: "Sets the Speed and Evasion of all opposing targets to -3. At the end of each turn while the effect remains, both stats increase by 1 stage. The effect lasts for three turns after activation.",
		num: -12006, accuracy: true, basePower: 0, category: "Status", name: "Flash Stopper", pp: 10, priority: 0,
		flags: {metronome: 1},
		onHitField(target, source) {
			for (const pokemon of this.getAllActive()) {
				if (pokemon.side === source.side) continue;
				pokemon.addVolatile("flashstopper", source, this.dex.getActiveMove("flashstopper"));
			}
		},
		target: "all", type: "Normal",
	},
	atomicfire: {
		shortDesc: "+20 BP per positive stat stage.",
		desc: "The user channels energy into a powerful coil. Its base power starts at 20 and increases by 20 for each positive stat stage the user has, including Attack, Defense, Special Attack, Special Defense, Speed, Accuracy, and Evasion.",
		num: -12007, accuracy: 100, basePower: 20, category: "Special", name: "Atomic Fire", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		basePowerCallback(pokemon) {
			let positiveStages = 0;
			for (const stat in pokemon.boosts) {
				const stage = pokemon.boosts[stat as keyof typeof pokemon.boosts];
				if (stage > 0) positiveStages += stage;
			}
			return 20 + 20 * positiveStages;
		},
		target: "normal", type: "Fire",
	},
	leafshield: {
		shortDesc: "Substitute + Grassy Terrain; costs 25%.",
		desc: "The user loses one-quarter of its maximum HP to create a Substitute. If successful, the move also starts Grassy Terrain.",
		num: -12008, accuracy: true, basePower: 0, category: "Status", name: "Leaf Shield", pp: 10, priority: 0,
		flags: {metronome: 1},
		onHit(pokemon) {
			// Match Substitute's HP threshold and one-quarter max HP cost.
			if (pokemon.volatiles["substitute"] || pokemon.hp <= pokemon.maxhp / 4 || pokemon.maxhp === 1) return false;
			this.damage(pokemon.maxhp / 4, pokemon, pokemon);
			if (!pokemon.addVolatile("substitute")) return false;
			this.field.setTerrain("grassyterrain");
		},
		target: "self", type: "Grass",
	},

	// Mega Man 3 signature moves.
	needlecannon: {
		shortDesc: "Sets G-Max Steelsurge on the foe's side.",
		desc: "After dealing damage, attempts to set G-Max Steelsurge on the target's side. The Steel-type entry hazard damages opposing targets when they switch in, with damage based on their Steel-type effectiveness. Heavy-Duty Boots prevent this damage.",
		num: -13001, accuracy: 90, basePower: 65, category: "Physical", name: "Needle Cannon", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, bullet: 1},
		// Damage resolves first; then the existing G-Max Steelsurge hazard is set.
		onHit(target, source) {
			target.side.addSideCondition("gmaxsteelsurge", source, this.dex.getActiveMove("needlecannon"));
		},
		target: "normal", type: "Steel",
	},
	magnetmissile: {
		shortDesc: "Grounded Electric Terrain: +30%; Magnet: +20%.",
		desc: "Has 100% accuracy. Its power is increased by 30% in Electric Terrain if the user is grounded, and by 20% if the user holds a Magnet. These bonuses stack.",
		num: -13002, accuracy: 100, basePower: 90, category: "Special", name: "Magnet Missile", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, bullet: 1},
		onBasePower(basePower, pokemon) {
			let modifier = 1;
			if (this.field.isTerrain("electricterrain") && pokemon.isGrounded()) modifier *= 1.3;
			if (pokemon.hasItem("magnet")) modifier *= 1.2;
			if (modifier !== 1) return this.chainModify(modifier);
		},
		target: "normal", type: "Steel",
	},
	geminilaser: {
		shortDesc: "Gains 1 hit per active Room.",
		desc: "Hits twice, plus one additional hit for each active Trick Room, Wonder Room, or Magic Room.",
		num: -13003, accuracy: 100, basePower: 40, category: "Special", name: "Gemini Laser", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		multihit: 2,
		onModifyMove(move) {
			let hits = 2;
			for (const room of ["trickroom", "wonderroom", "magicroom"]) {
				if (this.field.pseudoWeather[room]) hits++;
			}
			move.multihit = hits;
		},
		target: "normal", type: "Psychic",

	},
	hardknuckle: {
		shortDesc: "+1 priority; uses user's Defense.",
		desc: "Has +1 priority. Deals physical damage using the user's Defense instead of its Attack. This is a punching move.",
		num: -13004, accuracy: 100, basePower: 40, category: "Physical", name: "Hard Knuckle", pp: 10, priority: 1,
		flags: {protect: 1, mirror: 1, metronome: 1, punch: 1},
		overrideOffensiveStat: "def",
		target: "normal", type: "Normal",

	},
	topspin: {
		shortDesc: "Uses Speed; clears hazards and effects.",
		desc: "Deals physical damage using the user's Speed instead of its Attack. After hitting, removes entry hazards from the user's side, as well as Leech Seed, partial trapping, and pending Robot Masters delayed attacks affecting the user's side.",
		num: -13005, accuracy: 100, basePower: 70, category: "Physical", name: "Top Spin", pp: 10, priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		overrideOffensiveStat: "spe",
		onAfterHit(target, source) {
			if (!source.hp) return;
			// Match Rapid Spin's removal effects, including Leech Seed and partial trapping.
			if (source.removeVolatile('leechseed')) {
				this.add('-end', source, 'Leech Seed', '[from] move: Top Spin', `[of] ${source}`);
			}
			for (const hazard of ["stealthrock", "spikes", "toxicspikes", "stickyweb", "gmaxsteelsurge"]) {
				if (source.side.removeSideCondition(hazard)) {
					this.add('-sideend', source.side, this.dex.conditions.get(hazard).name, '[from] move: Top Spin', `[of] ${source}`);
				}
			}
			for (let position = 0; position < source.side.slotConditions.length; position++) {
				const delayedMove = source.side.slotConditions[position]['futuremove'];
				if (!delayedMove || !['crashbomber', 'remotemine'].includes(delayedMove.move)) continue;
				delete source.side.slotConditions[position]['futuremove'];
				const move = this.dex.moves.get(delayedMove.move);
				this.add('-end', source.side.active[position], 'move: ' + move.name);
			}
			if (source.volatiles['partiallytrapped']) source.removeVolatile('partiallytrapped');
		},
		onAfterSubDamage(damage, target, source) {
			if (!source.hp) return;
			if (source.removeVolatile('leechseed')) {
				this.add('-end', source, 'Leech Seed', '[from] move: Top Spin', `[of] ${source}`);
			}
			for (const hazard of ["stealthrock", "spikes", "toxicspikes", "stickyweb", "gmaxsteelsurge"]) {
				if (source.side.removeSideCondition(hazard)) {
					this.add('-sideend', source.side, this.dex.conditions.get(hazard).name, '[from] move: Top Spin', `[of] ${source}`);
				}
			}
			for (let position = 0; position < source.side.slotConditions.length; position++) {
				const delayedMove = source.side.slotConditions[position]['futuremove'];
				if (!delayedMove || !['crashbomber', 'remotemine'].includes(delayedMove.move)) continue;
				delete source.side.slotConditions[position]['futuremove'];
				const move = this.dex.moves.get(delayedMove.move);
				this.add('-end', source.side.active[position], 'move: ' + move.name);
			}
			if (source.volatiles['partiallytrapped']) source.removeVolatile('partiallytrapped');
		},
		target: "normal", type: "Normal",
	},
	searchsnake: {
		shortDesc: "Drains 50%; ignores accuracy/evasion.",
		desc: "Restores HP equal to 50% of the damage dealt. Ignores accuracy and evasion modifiers.",
		num: -13006, accuracy: 100, basePower: 80, category: "Physical", name: "Search Snake", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		drain: [1, 2],
		ignoreAccuracy: true,
		ignoreEvasion: true,
		target: "normal", type: "Dragon",

	},
	sparkshock: {
		shortDesc: "10% chance to paralyze.",
		desc: "A 100%-accurate physical Electric-type attack with a 10% chance to paralyze the target.",
		num: -13007, accuracy: 100, basePower: 90, category: "Physical", name: "Spark Shock", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		secondary: {chance: 10, status: "par"},
		target: "normal", type: "Electric",

	},
	shadowblade: {
		shortDesc: "Hits twice; each hit may poison.",
		desc: "Hits twice. Each hit has a 33% chance to poison the target. This is a slicing move.",
		num: -13008, accuracy: 100, basePower: 40, category: "Physical", name: "Shadow Blade", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, slicing: 1},
		multihit: 2,
		secondary: {chance: 33, status: "psn"},
		target: "normal", type: "Dark",

	},

	// Mega Man 4 signature moves.
	brightburst: {
		shortDesc: "+1 priority; 20% chance to flinch.",
		num: -14001, accuracy: 100, basePower: 40, category: "Special", name: "Bright Burst", pp: 10, priority: 1,
		flags: {protect: 1, mirror: 1, metronome: 1},
		secondary: {chance: 20, volatileStatus: "flinch"},
		// King's Rock does not add a separate flinch chance to moves that already have one.
		target: "normal", type: "Normal",
		desc: "Has +1 priority and a 20% chance to make the target flinch. King's Rock does not add an additional flinch chance.",
	},
	rainflush: {
		shortDesc: "Sets Rain; badly poisons active participants.",
		desc: "Sets rain and attempts to badly poison every active participant, including allies. Fails if rain is already active or cannot be set.",
		num: -14002, accuracy: true, basePower: 0, category: "Status", name: "Rain Flush", pp: 10, priority: 0,
		flags: {metronome: 1},
		onTryMove(pokemon) {
			if (['raindance', 'primordialsea', 'desolateland'].includes(this.field.weather)) {
				this.add('-fail', pokemon, 'move: Rain Flush');
				this.attrLastMove('[still]');
				return null;
			}
		},
		weather: "raindance",
		onHitField(target, source, move) {
			let success = false;
			for (const pokemon of this.getAllActive()) {
				if (pokemon.trySetStatus('tox', source, move)) success = true;
			}
			return success;
		},
		secondary: null,
		target: "all", type: "Water",
	},
	drillbomb: {
		shortDesc: "Uses target's Sp. Def, not Defense.",
		desc: "Deals physical damage but calculates damage using the target's Special Defense instead of its Defense. This is a bomb move.",
		num: -14003, accuracy: 100, basePower: 90, category: "Physical", name: "Drill Bomb", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, bullet: 1},
		overrideDefensiveStat: "spd",
		target: "normal", type: "Steel",
	},
	pharaohshot: {
		shortDesc: "Charges 1 turn; skips charge in Sun.",
		desc: "Normally charges on the first turn and attacks on the second. It does not need to charge in harsh sunlight. Has a 30% chance to burn the target.",
		num: -14004, accuracy: 100, basePower: 120, category: "Special", name: "Pharaoh Shot", pp: 10, priority: 0,
		flags: {charge: 1, protect: 1, mirror: 1, metronome: 1},
		onTryMove(attacker, defender, move) {
			if (attacker.removeVolatile(move.id)) return;
			this.add("-prepare", attacker, move.name);
			if (["sunnyday", "desolateland"].includes(attacker.effectiveWeather(true))) {
				this.attrLastMove("[still]");
				this.addMove("-anim", attacker, move.name, defender);
				return;
			}
			if (!this.runEvent("ChargeMove", attacker, defender, move)) return;
			attacker.addVolatile("twoturnmove", defender);
			return null;
		},
		secondary: {chance: 30, status: "brn"},
		target: "normal", type: "Normal",
	},
	ringboomerang: {
		shortDesc: "Hits twice; each hit may lower Defense.",
		desc: "Hits twice. Each hit has a 30% chance to lower the target's Defense by 1 stage.",
		num: -14005, accuracy: 90, basePower: 30, category: "Physical", name: "Ring Boomerang", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		multihit: 2,
		secondary: {chance: 30, boosts: {def: -1}},
		target: "normal", type: "Normal",
	},
	dustcrusher: {
		shortDesc: "Power +50% after the user eats a Berry.",
		desc: "Its base power is multiplied by 1.5 if the user has consumed a Berry.",
		num: -14006, accuracy: 90, basePower: 85, category: "Special", name: "Dust Crusher", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onBasePower(basePower, source) {
			if (source.ateBerry) return this.chainModify(1.5);
		},
		target: "normal", type: "Steel",
	},
	divemissile: {
		shortDesc: "Rain: cant miss; 30% Defense drop.",
		desc: "Has an 80% accuracy rate and a 30% chance to lower the target's Defense by 1 stage. It bypasses accuracy checks while rain is active.",
		num: -14007, accuracy: 80, basePower: 110, category: "Physical", name: "Dive Missile", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, bullet: 1},
		onModifyMove(move) {
			if (this.field.isWeather("raindance")) move.accuracy = true;
		},
		secondary: {chance: 30, boosts: {def: -1}},
		target: "normal", type: "Normal",
	},
	skullbarrier: {
		shortDesc: "Raises defenses; attackers gain Ghost.",
		desc: "Raises the user's Defense and Special Defense by 1 stage. Until the user's next move, any target that hits the user with a damaging move gains the Ghost type, unless it is already Ghost-type. The type change is applied until the attacker switches out.",
		num: -14008, accuracy: true, basePower: 0, category: "Status", name: "Skull Barrier", pp: 10, priority: 0,
		flags: {metronome: 1},
		volatileStatus: "skullbarrier",
		onHit(pokemon) {
			this.boost({def: 1, spd: 1}, pokemon, pokemon);
		},
		condition: {
			onBeforeMove(pokemon) {
				pokemon.removeVolatile("skullbarrier");
			},
			onDamagingHit(damage, target, source) {
				if (!source || source === target || source.hasType("Ghost")) return;
				if (source.addType("Ghost")) {
					this.add("-start", source, "typeadd", "Ghost", "[from] move: Skull Barrier");
				}
			},
		},
		target: "self", type: "Ghost",
	},

	// Mega Man 5 signature moves.
	waterwave: {
		shortDesc: "Priority; fails unless target attacks.",
		desc: "Has +1 priority. Fails if the target did not select a damaging move for use this turn, or if the target moves before the user.",
		num: -15005, accuracy: 100, basePower: 70, category: "Physical", name: "Water Wave", pp: 10, priority: 1,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onTry(source, target) {
			const action = this.queue.willMove(target);
			const move = action?.choice === "move" ? action.move : null;
			if (!move || move.category === "Status" || target.volatiles["mustrecharge"]) {
				return false;
			}
		},
		target: "normal", type: "Water",
	},
	powerstone: {
		shortDesc: "Lowers the user's Attack by 2.",
		desc: "Lowers the user's Attack by 2 stages after successfully executing.",
		num: -15001, accuracy: 90, basePower: 130, category: "Physical", name: "Power Stone", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onAfterMove(source) { if (source.moveThisTurnResult) this.boost({atk: -2}, source); },
		target: "normal", type: "Rock",
	},
	gyroattack: {
		shortDesc: "Higher critical-hit ratio; slicing.",
		desc: "Has an increased critical-hit ratio. This is a slicing move.",
		num: -15002, accuracy: 100, basePower: 90, category: "Physical", name: "Gyro Attack", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, slicing: 1},
		critRatio: 2, target: "normal", type: "Normal",
	},
	starcrash: {
		shortDesc: "Uses the user's Special Defense stat.",
		desc: "Damage is calculated using the user's Special Defense instead of Special Attack.",
		num: -15003, accuracy: 100, basePower: 80, category: "Special", name: "Star Crash", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		overrideOffensiveStat: "spd", target: "normal", type: "Fairy",
	},
	chargekick: {
		shortDesc: "Misses or fails: user loses 50% max HP.",
		desc: "If this move misses or fails, the user loses 50% of its maximum HP.",
		num: -15004, accuracy: 90, basePower: 130, category: "Physical", name: "Charge Kick", pp: 10, priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		hasCrashDamage: true,
		onMoveFail(target, source) {
			this.damage(source.baseMaxhp / 2, source, source, this.dex.conditions.get('High Jump Kick'));
		},
		target: "normal", type: "Normal",
	},
	napalmbomb: {
		shortDesc: "Damages; Speed -1; applies Tar Shot.",
		desc: "Deals damage, lowers the target's Speed by 1 stage, and applies Tar Shot's effect, doubling the target's vulnerability to Fire-type moves.",
		num: -15006, accuracy: 90, basePower: 70, category: "Physical", name: "Napalm Bomb", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		boosts: {spe: -1},
		volatileStatus: "tarshot",
		secondary: null,
		target: "normal", type: "Steel",
	},
	// Mega Man 6 signature moves.
	blizzardattack: {
		shortDesc: "Starts Snow; User's Attack +1.",
		desc: "Sets Snow and raises the user's Attack by 1 stage.",
		num: -16001, accuracy: true, basePower: 0, category: "Status", name: "Blizzard Attack", pp: 10, priority: 0,
		flags: {snatch: 1},
		onHit(source) {
			this.field.setWeather('snow', source, this.dex.getActiveMove('blizzardattack'));
			this.boost({atk: 1}, source);
		},
		target: "self", type: "Ice",
	},
	centaurarrow: {
		shortDesc: "Ignores Defense/Evasion changes.",
		desc: "Ignores the target's defensive stat changes and Evasion changes when calculating damage and accuracy.",
		num: -16002, accuracy: 100, basePower: 90, category: "Physical", name: "Centaur Arrow", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onModifyMove(move) { move.ignoreDefensive = true; move.ignoreEvasion = true; },
		target: "normal", type: "Fairy",
	},
	flameblast: {
		shortDesc: "50% burn chance; 2xBP vs burned foes.",
		desc: "Has a 50% chance to burn the target. Its base power doubles if the target is already burned when damage is calculated.",
		num: -16003, accuracy: 100, basePower: 55, category: "Special", name: "Flame Blast", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onBasePower(basePower, source, target) { if (target.status === 'brn') return this.chainModify(2); },
		secondary: {chance: 50, status: 'brn'},
		target: "normal", type: "Fire",
	},
	knightcrusher: {
		shortDesc: "Uses held item's Fling power; keeps item.",
		desc: "Uses the held item's Fling base power to determine damage without consuming the item. Fails if the user has no held item or the item cannot be thrown.",
		num: -16004, accuracy: 90, basePower: 1, category: "Physical", name: "Knight Crusher", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onTry(source) { if (!source.item || source.ignoringItem()) return false; },
		onModifyMove(move, source) {
			const item = source.getItem();
			if (!item.fling) return false;
			move.basePower = item.fling.basePower;
		},
		onPrepareHit(target, source) { this.add('-anim', source, 'Fling', target); },
		target: "normal", type: "Fighting",
	},
	plantbarrier: {
		shortDesc: "Both defenses +1; +2 in Grassy Terrain.",
		desc: "Raises the user's Defense and Special Defense by 1 stage each. If Grassy Terrain is active, raises both stats by 2 stages instead, then removes Grassy Terrain.",
		num: -16005, accuracy: true, basePower: 0, category: "Status", name: "Plant Barrier", pp: 10, priority: 0,
		flags: {snatch: 1},
		onHit(source) {
			const grassy = this.field.isTerrain('grassyterrain');
			this.boost({def: grassy ? 2 : 1, spd: grassy ? 2 : 1}, source);
			if (grassy) this.field.clearTerrain();
		},
		target: "self", type: "Grass",
	},
	silvertomahawk: {
		shortDesc: "Lowers the user's Attack by 2.",
		desc: "Lowers the user's Attack by 2 stages after successfully executing. This is a slicing move.",
		num: -16006, accuracy: 90, basePower: 130, category: "Physical", name: "Silver Tomahawk", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, slicing: 1},
		onAfterMove(source) { if (source.moveThisTurnResult) this.boost({atk: -2}, source); },
		target: "normal", type: "Fighting",
	},
	windstorm: {
		shortDesc: "Forces switch (-6); 2x in Tailwind.",
		desc: "Has -6 priority and forces the target to switch out. Its base power doubles while Tailwind is active on the user's side.",
		num: -16007, accuracy: 100, basePower: 70, category: "Special", name: "Wind Storm", pp: 10, priority: -6,
		flags: {protect: 1, mirror: 1, metronome: 1, noassist: 1, failcopycat: 1, wind: 1},
		onBasePower(basePower, source) { if (source.side.sideConditions['tailwind']) return this.chainModify(2); },
		forceSwitch: true,
		target: "normal", type: "Flying",
	},
	yamatospear: {
		shortDesc: "+1 priority; hits 2-5 times.",
		desc: "Has +1 priority and strikes the target 2-5 times in one turn.",
		num: -16008, accuracy: 100, basePower: 15, category: "Physical", name: "Yamato Spear", pp: 10, priority: 1,
		flags: {protect: 1, mirror: 1, metronome: 1}, multihit: [2, 5],
		target: "normal", type: "Fighting",
	},

	// Mega Man 5 Stardroid signature moves.
	sparkchaser: {
		shortDesc: "2-5 hits; uses target's Defense.",
		desc: "Hits 2-5 times. Although it is a special move, damage is calculated using the target's Defense instead of its Special Defense.",
		num: -21001, accuracy: 90, basePower: 25, category: "Special", name: "Spark Chaser", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1}, multihit: [2, 5], overrideDefensiveStat: "def",
		target: "normal", type: "Normal",
	},
	grabbuster: {
		shortDesc: "Steals positive boosts, then attacks.",
		desc: "Steals all of the target's positive stat boosts before dealing damage. The stolen boosts are added to the user's corresponding stats, and the target loses those boosts.",
		num: -21002, accuracy: 100, basePower: 90, category: "Special", name: "Grab Buster", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1}, stealsBoosts: true, target: "normal", type: "Normal",
	},
	bubblebomb: {
		shortDesc: "1.5x power in Misty Terrain.",
		desc: "Its base power is multiplied by 1.5 while Misty Terrain is active.",
		num: -21003, accuracy: 100, basePower: 80, category: "Special", name: "Bubble Bomb", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1}, target: "normal", type: "Water",
		onBasePower(basePower) { if (this.field.isTerrain("mistyterrain")) return this.chainModify(1.5); },
	},
	photonmissile: {
		shortDesc: "-3 priority; always crits.",
		desc: "Has -3 priority and always lands a critical hit.",
		num: -21004, accuracy: 100, basePower: 80, category: "Special", name: "Photon Missile", pp: 10, priority: -3,
		flags: {protect: 1, mirror: 1, metronome: 1}, willCrit: true, target: "normal", type: "Steel",
	},
	electricshock: {
		shortDesc: "30% chance to Electrify.",
		desc: "Has a 30% chance to make the target's next move Electric-type.",
		num: -21005, accuracy: 100, basePower: 90, category: "Physical", name: "Electric Shock", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1}, target: "normal", type: "Electric",
		secondary: {chance: 30, volatileStatus: "electrify"},
	},
	blackhole: {
		shortDesc: "Protects; others' Speed -1; +4 priority.",
		desc: "Has +4 priority. Protects the user from damaging moves for the turn and lowers the Speed of every other active target, including allies, by 1 stage. Consecutive uses become less reliable.",
		num: -21006, accuracy: true, basePower: 0, category: "Status", name: "Black Hole", pp: 10, priority: 4,
		flags: {noassist: 1, failcopycat: 1}, stallingMove: true, volatileStatus: "blackhole", target: "self", type: "Psychic",
		onPrepareHit(pokemon) {
			return !!this.queue.willAct() && this.runEvent("StallMove", pokemon);
		},
		onHit(source) {
			source.addVolatile("stall");
			for (const target of this.getAllActive()) if (target !== source) this.boost({spe: -1}, target, source);
		},
		condition: {
			duration: 1,
			onStart(target) {
				this.add("-singleturn", target, "Protect");
			},
			onTryHitPriority: 3,
			onTryHit(target, source, move) {
				if (this.checkMoveBypassesProtect(move, source, target)) return;
				if (move.smartTarget) {
					move.smartTarget = false;
				} else {
					this.add("-activate", target, "move: Black Hole");
				}
				const lockedmove = source.getVolatile("lockedmove");
				if (lockedmove && source.volatiles["lockedmove"].duration === 2) {
					delete source.volatiles["lockedmove"];
				}
				return this.NOT_FAIL;
			},
		},
	},
	crystaleye: {
		shortDesc: "Protects user; Miracle Eye all targets.",
		desc: "Has +4 priority. Protects the user from incoming moves for the turn and applies Miracle Eye to all opposing targets. Consecutive uses become less reliable.",
		num: -15008, accuracy: true, basePower: 0, category: "Status", name: "Crystal Eye", pp: 10, priority: 4,
		flags: {noassist: 1, failcopycat: 1}, stallingMove: true, volatileStatus: "crystaleye", target: "self", type: "Psychic",
		onPrepareHit(pokemon) {
			return !!this.queue.willAct() && this.runEvent("StallMove", pokemon);
		},
		onHit(source) {
			source.addVolatile("stall");
			for (const target of this.getAllActive()) {
				if (target.side === source.side || !target.hp) continue;
				target.addVolatile("miracleeye", source, this.dex.getActiveMove("crystaleye"));
			}
		},
		condition: {
			duration: 1,
			onStart(target) { this.add("-singleturn", target, "Protect"); },
			onTryHitPriority: 3,
			onTryHit(target, source, move) {
				if (this.checkMoveBypassesProtect(move, source, target)) return;
				if (move.smartTarget) move.smartTarget = false;
				else this.add("-activate", target, "move: Crystal Eye");
				const lockedmove = source.getVolatile("lockedmove");
				if (lockedmove && source.volatiles["lockedmove"].duration === 2) delete source.volatiles["lockedmove"];
				return this.NOT_FAIL;
			},
		},
	},
	deepdigger: {
		shortDesc: "Hits ungrounded targets.",
		desc: "Can hit Flying-type and other ungrounded targets.",
		num: -21007, accuracy: 85, basePower: 100, category: "Physical", name: "Deep Digger", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1}, ignoreImmunity: {Ground: true}, target: "normal", type: "Ground",
	},
	breakdash: {
		shortDesc: "Def. -1; 1/3 recoil; switches.",
		desc: "On a successful hit, lowers the target's Defense by 1 stage, then deals recoil damage equal to 1/3 of the damage dealt and switches the user out. The user can select a replacement.",
		num: -21008, accuracy: 100, basePower: 70, category: "Physical", name: "Break Dash", pp: 10, priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		recoil: [1, 3], selfSwitch: true, target: "normal", type: "Normal",
		secondary: {chance: 100, boosts: {def: -1}},
	},
	saltwater: {
		shortDesc: "Applies Salt Cure damage.",
		desc: "Applies a residual effect that damages the target each turn. It deals damage equal to 1/8 of the target's maximum HP, or 1/4 if the target is Water- or Steel-type.",
		num: -21009, accuracy: 100, basePower: 70, category: "Special", name: "Salt Water", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1}, target: "normal", type: "Water",
		secondary: {
			chance: 100,
			onHit(target, source, move) {
				target.addVolatile("saltwater", source, move);
			},
		},
		condition: {
			noCopy: true,
			onStart(target) { this.add("-start", target, "Salt Water"); },
			onResidualOrder: 10,
			onResidual(target) {
				if (!target.hp) return;
				const vulnerable = target.hasType(["Water", "Steel"]);
				this.damage(
					target.baseMaxhp / (vulnerable ? 4 : 8),
					target,
					this.effectState.source,
					this.dex.getActiveMove("saltwater")
				);
			},
		},
	},

	// Mega Man & Bass signature moves.
	dynamobolt: {
		shortDesc: "-4 priority; 2x power if hit that turn",
		desc: "Has -4 priority and targets all adjacent opponents. Its base power doubles if the user takes damage at any point during the turn before using this move.",
		num: -20001, accuracy: 100, basePower: 70, category: "Special", name: "Dynamo Bolt", pp: 10, priority: -4,
		flags: {protect: 1, mirror: 1, metronome: 1}, target: "allAdjacentFoes", type: "Electric",
		onBasePower(basePower, pokemon) {
			// lastDamage is reset when the user starts its move; hurtThisTurn
			// correctly preserves damage taken earlier in the same turn.
			if (pokemon.hurtThisTurn) return this.chainModify(2);
		},
	},
	icewall: {
		shortDesc: "Def/SpD +1; +2 in Snow, ends Snow.",
		desc: "Raises the user's Defense and Special Defense by 1 stage each. If Snow is active, raises both stats by 2 stages instead, then ends Snow.",
		num: -20002, accuracy: true, basePower: 0, category: "Status", name: "Ice Wall", pp: 10, priority: 0,
		flags: {metronome: 1}, target: "self", type: "Ice",
		onHit(pokemon) {
			const inSnow = this.field.isWeather("snow");
			this.boost({def: inSnow ? 2 : 1, spd: inSnow ? 2 : 1}, pokemon);
			if (inSnow) this.field.clearWeather();
		},
	},
	spreaddrill: {
		shortDesc: "Clears hazards, screens, and terrain both sides.",
		desc: "Deals damage, then removes entry hazards and screens from both sides and clears the active terrain, including when the damage is absorbed by a Substitute.",
		num: -20003, accuracy: 100, basePower: 65, category: "Physical", name: "Spread Drill", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1}, target: "normal", type: "Steel",
		onAfterHit(target, source) {
			const removableConditions = [
				"spikes", "toxicspikes", "stealthrock", "stickyweb", "gmaxsteelsurge",
				"reflect", "lightscreen", "auroraveil",
			];
			for (const side of [source.side, source.side.foe]) {
				for (const condition of removableConditions) {
					if (side.removeSideCondition(condition)) {
						this.add("-sideend", side, this.dex.conditions.get(condition).name, "[from] move: Spread Drill", "[of] " + source);
					}
				}
			}
			this.field.clearTerrain();
		},
		onAfterSubDamage(damage, target, source) {
			const removableConditions = [
				"spikes", "toxicspikes", "stealthrock", "stickyweb", "gmaxsteelsurge",
				"reflect", "lightscreen", "auroraveil",
			];
			for (const side of [source.side, source.side.foe]) {
				for (const condition of removableConditions) {
					if (side.removeSideCondition(condition)) {
						this.add("-sideend", side, this.dex.conditions.get(condition).name, "[from] move: Spread Drill", "[of] " + source);
					}
				}
			}
			this.field.clearTerrain();
		},
	},
	remotemine: {
		shortDesc: "Delayed attack; explodes after 2 turns.",
		desc: "Places a delayed Dark-type special attack on the target's position. It explodes after two turns, using the user's Special Attack and the target's Special Defense when damage is calculated. This is a bullet move.",
		num: -20004, accuracy: 100, basePower: 100, category: "Special", name: "Remote Mine", pp: 10, priority: 0,
		flags: {allyanim: 1, metronome: 1, futuremove: 1, bullet: 1}, target: "normal", type: "Dark",
		onTry(source, target) {
			if (!target.side.addSlotCondition(target, "futuremove")) return false;
			Object.assign(target.side.slotConditions[target.position]["futuremove"], {
				move: "remotemine", source,
				moveData: {
					id: "remotemine", name: "Remote Mine", accuracy: 100, basePower: 100,
					category: "Special", priority: 0,
					flags: {allyanim: 1, metronome: 1, futuremove: 1, bullet: 1},
					ignoreImmunity: false, effectType: "Move", type: "Dark",
				},
			});
			this.add("-start", source, "move: Remote Mine");
			return this.NOT_FAIL;
		},
	},
	waveburner: {
		shortDesc: "2x vs. grounded foes in Grassy Terrain.",
		desc: "Its base power doubles against grounded targets while Grassy Terrain is active. If the move successfully executes while Grassy Terrain is active, the terrain ends afterward.",
		num: -20005, accuracy: 100, basePower: 75, category: "Special", name: "Wave Burner", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1}, target: "normal", type: "Fire",
		onBasePower(basePower, source, target) {
			if (this.field.isTerrain("grassyterrain") && target.isGrounded()) return this.chainModify(2);
		},
		onAfterHit(target, source) {
			if (this.field.isTerrain("grassyterrain")) this.field.clearTerrain();
		},
		onAfterSubDamage(damage, target, source) {
			if (this.field.isTerrain("grassyterrain")) this.field.clearTerrain();
		},
	},
	magiccard: {
		shortDesc: "Restores 50% of damage dealt as HP.",
		desc: "Restores HP equal to 50% of the damage dealt.",
		num: -20006, accuracy: 100, basePower: 90, category: "Special", name: "Magic Card", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1}, drain: [1, 2], target: "normal", type: "Psychic",
	},

	// Mega Man 9 signature moves.
	concreteshot: {
		shortDesc: "Changes target to pure Rock; Speed -1.",
		desc: "Changes the target to pure Rock type and lowers its Speed by 1 stage.",
		num: -19001, accuracy: true, basePower: 0, category: "Status", name: "Concrete Shot", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1}, target: "normal", type: "Rock",
		onHit(target) {
			if (target.setType("Rock")) this.add("-start", target, "typechange", "Rock", "[from] move: Concrete Shot");
			this.boost({spe: -1}, target);
		},
	},
	tornadoblow: {
		shortDesc: "Only in Tailwind; removes Tailwind.",
		desc: "Removes Tailwind from the user's side after successfully hitting. Fails if the user's side does not have Tailwind.",
		num: -19002, accuracy: 100, basePower: 160, category: "Special", name: "Tornado Blow", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, wind: 1}, target: "normal", type: "Flying",
		onTry(source) { if (!source.side.sideConditions.tailwind) return false; },
		onHit(target, source) { source.side.removeSideCondition("tailwind"); },
	},
	lasertrident: {
		shortDesc: "Uses target's Defense, not Sp. Def.",
		desc: "Deals special damage but calculates damage using the target's Defense instead of its Special Defense.",
		num: -19003, accuracy: 100, basePower: 90, category: "Special", name: "Laser Trident", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1}, overrideDefensiveStat: "def", target: "normal", type: "Fairy",
	},
	jewelsatellite: {
		shortDesc: "Sets Rainbow; user's Sp. Atk +1.",
		desc: "Starts Rainbow on the user's side for four turns. If Rainbow is successfully set, raises the user's Special Attack by 1 stage.",
		num: -19005, accuracy: true, basePower: 0, category: "Status", name: "Jewel Satellite", pp: 10, priority: 0,
		flags: {metronome: 1}, target: "self", type: "Fairy",
		onHit(pokemon) {
			// Reuse Water Pledge's four-turn Rainbow effect.
			if (pokemon.side.addSideCondition("waterpledge", pokemon, this.dex.getActiveMove("waterpledge"))) {
				this.boost({spa: 1}, pokemon);
			}
		},
	},
	hornetchaser: {
		shortDesc: "Steals positive boosts, then attacks.",
		desc: "Steals all of the target's positive stat boosts before dealing damage. The stolen boosts are added to the user's corresponding stats, and the target loses those boosts. This move can bypass Substitute.",
		num: -19006, accuracy: 100, basePower: 90, category: "Physical", name: "Hornet Chaser", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, bypasssub: 1, metronome: 1}, target: "normal", type: "Bug",
		// Match Spectral Thief's native pre-damage boost-stealing mechanic.
		stealsBoosts: true,
	},
	magmabazooka: {
		shortDesc: "Sets Sea of Fire on a hit.",
		desc: "Deals damage. If it successfully hits, starts Sea of Fire on the target's side.",
		num: -19007, accuracy: 100, basePower: 70, category: "Special", name: "Magma Bazooka", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, bullet: 1}, target: "normal", type: "Fire",
		onHit(target, source) {
			// Reuse the official Fire Pledge side condition (Sea of Fire).
			target.side.addSideCondition("firepledge", source, this.dex.getActiveMove("firepledge"));
		},
	},
	blackholebomb: {
		shortDesc: "Traps for 3 turns; -1 Evasion each turn.",
		desc: "Traps the target for three turns. At the end of each turn while trapped, lowers the target's Evasion by 1 stage. This is a bullet move.",
		num: -19008, accuracy: true, basePower: 0, category: "Status", name: "Black Hole Bomb", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, bullet: 1}, target: "normal", type: "Psychic",
		onTryImmunity(target) {
			return this.dex.getImmunity("trapped", target);
		},
		volatileStatus: "partiallytrapped",
	},
	plugball: {
		shortDesc: "Stronger against faster targets.",
		desc: "Its base power increases as the target's Speed becomes higher relative to the user's Speed. Base power is calculated using the Gyro Ball formula and is capped at 150. This is a bullet move.",
		num: -19004,
		accuracy: 100, basePower: 0,
		// Uses the exact Gen 9 Gyro Ball relative-Speed formula.
		basePowerCallback(pokemon, target) {
			let power = Math.floor(25 * target.getStat('spe') / pokemon.getStat('spe')) + 1;
			if (!isFinite(power)) power = 1;
			if (power > 150) power = 150;
			this.debug(`BP: ${power}`);
			return power;
		},
		category: "Special", name: "Plug Ball", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, bullet: 1},
		target: "normal",
		type: "Electric",
	},

	// Robot Masters sleep-move policy: immediate sleep at 30% accuracy.
	darkvoid: {
		inherit: true,
		shortDesc: "30% accurate; puts target to sleep.",
		desc: "Has 30% accuracy and puts the target to sleep. Removes the usual restriction limiting this move to Darkrai.",
		accuracy: 30,
		onTry() {}, // Remove the base-game Darkrai-only restriction.
	},
	hypnosis: {
		inherit: true,
		shortDesc: "30% accurate; puts target to sleep.",
		desc: "Has 30% accuracy and puts the target to sleep.",
		accuracy: 30,
	},
	sleeppowder: {
		inherit: true,
		shortDesc: "30% accurate; puts target to sleep.",
		desc: "Has 30% accuracy and puts the target to sleep.",
		accuracy: 30,
	},
	// These moves apply Yawn's drowsy volatile instead of immediate sleep.
	sing: {
		inherit: true,
		shortDesc: "100% accurate; makes target drowsy.",
		desc: "Has 100% accuracy. Makes the target drowsy; it falls asleep at the end of the next turn.",
		accuracy: 100,
		status: undefined,
		volatileStatus: 'yawn',
	},
	spore: {
		inherit: true,
		shortDesc: "100% accurate; makes target drowsy.",
		desc: "Has 100% accuracy. Makes the target drowsy; it falls asleep at the end of the next turn.",
		accuracy: 100,
		status: undefined,
		volatileStatus: 'yawn',
	},

	// Dive can be intercepted by Dive Missile while the target is underwater.
	dive: {
		inherit: true,
		condition: {
			duration: 2,
			onImmunity(type, pokemon) {
				if (type === 'sandstorm' || type === 'hail') return false;
			},
			onInvulnerability(target, source, move) {
				if (['surf', 'whirlpool', 'divemissile'].includes(move.id)) return;
				return false;
			},
			onSourceModifyDamage(damage, source, target, move) {
				if (move.id === 'surf' || move.id === 'whirlpool') return this.chainModify(2);
			},
		},
	},

	// Overrides for Robot Masters delayed-attack interactions.
	rapidspin: {
		inherit: true,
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
				for (let position = 0; position < pokemon.side.slotConditions.length; position++) {
					const delayedMove = pokemon.side.slotConditions[position]['futuremove'];
					if (!delayedMove || !['crashbomber', 'remotemine'].includes(delayedMove.move)) continue;
					delete pokemon.side.slotConditions[position]['futuremove'];
					this.add('-end', pokemon.side.active[position], 'move: ' + this.dex.moves.get(delayedMove.move).name, '[from] move: Rapid Spin', '[of] ' + pokemon);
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
				for (let position = 0; position < pokemon.side.slotConditions.length; position++) {
					const delayedMove = pokemon.side.slotConditions[position]['futuremove'];
					if (!delayedMove || !['crashbomber', 'remotemine'].includes(delayedMove.move)) continue;
					delete pokemon.side.slotConditions[position]['futuremove'];
					this.add('-end', pokemon.side.active[position], 'move: ' + this.dex.moves.get(delayedMove.move).name, '[from] move: Rapid Spin', '[of] ' + pokemon);
				}
				if (pokemon.hp && pokemon.volatiles['partiallytrapped']) {
					pokemon.removeVolatile('partiallytrapped');
				}
			}
		},
	},

	mortalspin: {
		inherit: true,
		onAfterHit(target, pokemon, move) {
			if (!move.hasSheerForce) {
				if (pokemon.hp && pokemon.removeVolatile('leechseed')) {
					this.add('-end', pokemon, 'Leech Seed', '[from] move: Mortal Spin', '[of] ' + pokemon);
				}
				const sideConditions = ['spikes', 'toxicspikes', 'stealthrock', 'stickyweb', 'gmaxsteelsurge'];
				for (const condition of sideConditions) {
					if (pokemon.hp && pokemon.side.removeSideCondition(condition)) {
						this.add('-sideend', pokemon.side, this.dex.conditions.get(condition).name, '[from] move: Mortal Spin', '[of] ' + pokemon);
					}
				}
				for (let position = 0; position < pokemon.side.slotConditions.length; position++) {
					const delayedMove = pokemon.side.slotConditions[position]['futuremove'];
					if (!delayedMove || !['crashbomber', 'remotemine'].includes(delayedMove.move)) continue;
					delete pokemon.side.slotConditions[position]['futuremove'];
					this.add('-end', pokemon.side.active[position], 'move: ' + this.dex.moves.get(delayedMove.move).name, '[from] move: Mortal Spin', '[of] ' + pokemon);
				}
				if (pokemon.hp && pokemon.volatiles['partiallytrapped']) {
					pokemon.removeVolatile('partiallytrapped');
				}
			}
		},
		onAfterSubDamage(damage, target, pokemon, move) {
			if (!move.hasSheerForce) {
				if (pokemon.hp && pokemon.removeVolatile('leechseed')) {
					this.add('-end', pokemon, 'Leech Seed', '[from] move: Mortal Spin', '[of] ' + pokemon);
				}
				const sideConditions = ['spikes', 'toxicspikes', 'stealthrock', 'stickyweb', 'gmaxsteelsurge'];
				for (const condition of sideConditions) {
					if (pokemon.hp && pokemon.side.removeSideCondition(condition)) {
						this.add('-sideend', pokemon.side, this.dex.conditions.get(condition).name, '[from] move: Mortal Spin', '[of] ' + pokemon);
					}
				}
				for (let position = 0; position < pokemon.side.slotConditions.length; position++) {
					const delayedMove = pokemon.side.slotConditions[position]['futuremove'];
					if (!delayedMove || !['crashbomber', 'remotemine'].includes(delayedMove.move)) continue;
					delete pokemon.side.slotConditions[position]['futuremove'];
					this.add('-end', pokemon.side.active[position], 'move: ' + this.dex.moves.get(delayedMove.move).name, '[from] move: Mortal Spin', '[of] ' + pokemon);
				}
				if (pokemon.hp && pokemon.volatiles['partiallytrapped']) {
					pokemon.removeVolatile('partiallytrapped');
				}
			}
		},
	},

	defog: {
		inherit: true,
		onHit(target, source, move) {
			let success = false;
			if (!target.volatiles['substitute'] || move.infiltrates) success = !!this.boost({evasion: -1});
			const removeTarget = [
				'reflect', 'lightscreen', 'auroraveil', 'safeguard', 'mist', 'spikes', 'toxicspikes', 'stealthrock', 'stickyweb', 'gmaxsteelsurge',
			];
			const removeAll = [
				'spikes', 'toxicspikes', 'stealthrock', 'stickyweb', 'gmaxsteelsurge',
			];
			for (const targetCondition of removeTarget) {
				if (target.side.removeSideCondition(targetCondition)) {
					if (!removeAll.includes(targetCondition)) continue;
					this.add('-sideend', target.side, this.dex.conditions.get(targetCondition).name, '[from] move: Defog', '[of] ' + source);
					success = true;
				}
			}
			for (const sideCondition of removeAll) {
				if (source.side.removeSideCondition(sideCondition)) {
					this.add('-sideend', source.side, this.dex.conditions.get(sideCondition).name, '[from] move: Defog', '[of] ' + source);
					success = true;
				}
			}
			for (const side of this.sides) {
				for (let position = 0; position < side.slotConditions.length; position++) {
					const delayedMove = side.slotConditions[position]['futuremove'];
					if (!delayedMove || !['crashbomber', 'remotemine'].includes(delayedMove.move)) continue;
					delete side.slotConditions[position]['futuremove'];
					this.add('-end', side.active[position], 'move: ' + this.dex.moves.get(delayedMove.move).name, '[from] move: Defog', '[of] ' + source);
					success = true;
				}
			}
			this.field.clearTerrain();
			return success;
		},
	},

	tidyup: {
		inherit: true,
		onHit(pokemon) {
			let success = false;
			for (const active of this.getAllActive()) {
				if (active.removeVolatile('substitute')) success = true;
			}
			const removeAll = ['spikes', 'toxicspikes', 'stealthrock', 'stickyweb', 'gmaxsteelsurge'];
			const sides = [pokemon.side, ...pokemon.side.foeSidesWithConditions()];
			for (const side of sides) {
				for (const sideCondition of removeAll) {
					if (side.removeSideCondition(sideCondition)) {
						this.add('-sideend', side, this.dex.conditions.get(sideCondition).name);
						success = true;
					}
				}
			}
			for (const side of sides) {
				for (let position = 0; position < side.slotConditions.length; position++) {
					const delayedMove = side.slotConditions[position]['futuremove'];
					if (!delayedMove || !['crashbomber', 'remotemine'].includes(delayedMove.move)) continue;
					delete side.slotConditions[position]['futuremove'];
					this.add('-end', side.active[position], 'move: ' + this.dex.moves.get(delayedMove.move).name, '[from] move: Tidy Up', '[of] ' + pokemon);
					success = true;
				}
			}
			if (success) this.add('-activate', pokemon, 'move: Tidy Up');
			return !!this.boost({atk: 1, spe: 1}, pokemon, pokemon, null, false, true) || success;
		},
	},

	courtchange: {
		inherit: true,
		onHitField(target, source) {
			const sideConditions = [
				'mist', 'lightscreen', 'reflect', 'spikes', 'safeguard', 'tailwind', 'toxicspikes', 'stealthrock', 'waterpledge', 'firepledge', 'grasspledge', 'stickyweb', 'auroraveil', 'gmaxsteelsurge', 'gmaxcannonade', 'gmaxvinelash', 'gmaxwildfire',
			];
			let success = false;
			let offset = 0;
			// The list of all sides in counterclockwise order (used for FFA rotation).
			const sides = [this.sides[0], this.sides[2]!, this.sides[1], this.sides[3]!];
			if (this.gameType === "freeforall") {
				// random integer from 1-3 inclusive
				offset = this.random(3) + 1;
				const temp: {[k: number]: typeof source.side.sideConditions} = {0: {}, 1: {}, 2: {}, 3: {}};
				for (const side of sides) {
					for (const id in side.sideConditions) {
						if (!sideConditions.includes(id)) continue;
						temp[side.n][id] = side.sideConditions[id];
						delete side.sideConditions[id];
						const effectName = this.dex.conditions.get(id).name;
						this.add('-sideend', side, effectName, '[silent]');
						success = true;
					}
				}
				for (let i = 0; i < 4; i++) {
					const sourceSideConditions = temp[sides[i].n];
					const targetSide = sides[(i + offset) % 4]; // the next side in rotation
					for (const id in sourceSideConditions) {
						targetSide.sideConditions[id] = sourceSideConditions[id];
						const effectName = this.dex.conditions.get(id).name;
						let layers = sourceSideConditions[id].layers || 1;
						for (; layers > 0; layers--) this.add('-sidestart', targetSide, effectName, '[silent]');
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
				}
				for (const id in targetTemp) {
					sourceSideConditions[id] = targetTemp[id];
				}
				this.add('-swapsideconditions');
			}
			// Move pending Robot Masters delayed attacks with Court Change, preserving their slot and timer.
			if (this.gameType === 'freeforall') {
				const delayedMoves = sides.map(side => side.slotConditions.map(slot => {
					const delayedMove = slot['futuremove'];
					return delayedMove && ['crashbomber', 'remotemine'].includes(delayedMove.move) ? delayedMove : null;
				}));
				// Clear every source slot before writing any destination slots.
				// Otherwise a later iteration can erase a delayed move just transferred into that side.
				for (let i = 0; i < sides.length; i++) {
					for (let position = 0; position < delayedMoves[i].length; position++) {
						if (delayedMoves[i][position]) delete sides[i].slotConditions[position]['futuremove'];
					}
				}
				for (let i = 0; i < sides.length; i++) {
					for (let position = 0; position < delayedMoves[i].length; position++) {
						const delayedMove = delayedMoves[i][position];
						if (!delayedMove) continue;
						const targetSide = sides[(i + offset) % sides.length];
						targetSide.slotConditions[position]['futuremove'] = delayedMove;
						success = true;
					}
				}
			} else {
				const sourceDelayed = source.side.slotConditions.map(slot => {
					const delayedMove = slot['futuremove'];
					return delayedMove && ['crashbomber', 'remotemine'].includes(delayedMove.move) ? delayedMove : null;
				});
				const targetDelayed = source.side.foe.slotConditions.map(slot => {
					const delayedMove = slot['futuremove'];
					return delayedMove && ['crashbomber', 'remotemine'].includes(delayedMove.move) ? delayedMove : null;
				});
				for (let position = 0; position < source.side.slotConditions.length; position++) {
					if (sourceDelayed[position]) delete source.side.slotConditions[position]['futuremove'];
					if (targetDelayed[position]) delete source.side.foe.slotConditions[position]['futuremove'];
				}
				for (let position = 0; position < sourceDelayed.length; position++) {
					if (sourceDelayed[position]) source.side.foe.slotConditions[position]['futuremove'] = sourceDelayed[position]!;
					if (targetDelayed[position]) source.side.slotConditions[position]['futuremove'] = targetDelayed[position]!;
				}
				if (sourceDelayed.some(Boolean) || targetDelayed.some(Boolean)) success = true;
			}
			if (!success) return false;
			this.add('-activate', source, 'move: Court Change');
		},
	},
	// GravityPlus support: these moves receive the Minimize damage interaction only
	// while GravityPlus is active. No Minimize accuracy bypass is added.
	bodyslam: {
		inherit: true,
		flags: {contact: 1, protect: 1, mirror: 1, nonsky: 1, metronome: 1},
	},
	dragonrush: {
		inherit: true,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
	},
	flyingpress: {
		inherit: true,
		flags: {contact: 1, protect: 1, mirror: 1, gravity: 1, distance: 1, nonsky: 1, metronome: 1},
	},
	heatcrash: {
		inherit: true,
		flags: {contact: 1, protect: 1, mirror: 1, nonsky: 1, metronome: 1},
	},
	heavyslam: {
		inherit: true,
		flags: {contact: 1, protect: 1, mirror: 1, nonsky: 1, metronome: 1},
	},
	maliciousmoonsault: {
		inherit: true,
		flags: {contact: 1},
	},
	steamroller: {
		inherit: true,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
	},
	stomp: {
		inherit: true,
		flags: {contact: 1, protect: 1, mirror: 1, nonsky: 1, metronome: 1},
	},
	supercellslam: {
		inherit: true,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
	},
	gravityhold: {
		shortDesc: "Sets Gravity; Minimize-flag moves 2x power.",
		desc: "Sets Gravity for 5 turns. Minimize-flagged moves deal double damage while this Gravity is active, even if the target has not used Minimize.",
		num: -15007,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Gravity Hold",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1, metronome: 1},
		pseudoWeather: 'gravityplus',
		target: "all",
		type: "Psychic",
	},
	// Recharge-free 140 BP nukes with Blood Moon's repeat restriction.
	blastburn: {
		shortDesc: "No recharge; cannot be used consecutively.",
		desc: "Has 100% accuracy. Does not require a recharge turn after use, but cannot be used on consecutive turns.",
		num: 307, accuracy: 100, basePower: 140, category: "Special", name: "Blast Burn", pp: 5, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, cantusetwice: 1},
		secondary: null, target: "normal", type: "Fire",
	},
	frenzyplant: {
		shortDesc: "No recharge; cannot be used consecutively.",
		desc: "Has 100% accuracy. Does not require a recharge turn after use, but cannot be used on consecutive turns.",
		num: 338, accuracy: 100, basePower: 140, category: "Special", name: "Frenzy Plant", pp: 5, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, cantusetwice: 1},
		secondary: null, target: "normal", type: "Grass",
	},
	hydrocannon: {
		shortDesc: "No recharge; cannot be used consecutively.",
		desc: "Has 100% accuracy. Does not require a recharge turn after use, but cannot be used on consecutive turns.",
		num: 308, accuracy: 100, basePower: 140, category: "Special", name: "Hydro Cannon", pp: 5, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, cantusetwice: 1},
		secondary: null, target: "normal", type: "Water",
	},
	rockwrecker: {
		shortDesc: "No recharge; cannot be used consecutively.",
		desc: "Has 100% accuracy. Does not require a recharge turn after use, but cannot be used on consecutive turns.",
		num: 439, accuracy: 100, basePower: 140, category: "Physical", name: "Rock Wrecker", pp: 5, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, cantusetwice: 1},
		secondary: null, target: "normal", type: "Rock",
	},

	// Mega Man 7 signature moves.
	freezecracker: { shortDesc: "Deals damage, then starts Snow.", desc: "The user attacks with a burst of freezing energy, then summons Snow for 5 turns.", num: -17001, accuracy: 100, basePower: 85, category: "Special", name: "Freeze Cracker", pp: 10, priority: 0, flags: {protect: 1, mirror: 1, metronome: 1}, target: "normal", type: "Ice", onHit(target, source) { this.field.setWeather("snow", source, this.dex.getActiveMove("freezecracker")); } },
	junkshield: { shortDesc: "Consumes item; raises Def/SpD.", desc: "The user consumes its held item to raise its Defense and Special Defense by 2 stages each. Fails if the user has no removable held item.", num: -17002, accuracy: true, basePower: 0, category: "Status", name: "Junk Shield", pp: 10, priority: 0, flags: {snatch: 1}, target: "self", type: "Steel", onTry(source) { if (!source.item) return false; }, onHit(source) { const item = source.takeItem(); if (!item) return false; this.add("-enditem", source, item.name, "[from] move: Junk Shield"); this.boost({def: 2}, source); this.boost({spd: 2}, source); } },
	dangerwrap: { shortDesc: "Deals damage and traps target.", desc: "The user attacks with a binding energy wrap, trapping the target and causing it to lose HP at the end of each turn.", num: -17003, accuracy: 90, basePower: 80, category: "Special", name: "Danger Wrap", pp: 10, priority: 0, flags: {protect: 1, mirror: 1, metronome: 1}, volatileStatus: "partiallytrapped", target: "normal", type: "Normal" },
	lightningcloud: { shortDesc: "Priority +1 in rain.", desc: "The user summons a lightning-charged cloud to strike the target with increased priority while Rain is active.", num: -17004, accuracy: 100, basePower: 70, category: "Special", name: "Lightning Cloud", pp: 10, priority: 0, flags: {protect: 1, mirror: 1, metronome: 1}, target: "normal", type: "Electric", onModifyPriority(priority) { if (this.field.isWeather("raindance")) return priority + 1; } },
	wildcoil: { shortDesc: "+20 BP per positive stat stage.", desc: "The user channels energy into a powerful coil. Its base power starts at 20 and increases by 20 for each positive stat stage the user has, including Attack, Defense, Special Attack, Special Defense, Speed, Accuracy, and Evasion.", num: -17005, accuracy: 100, basePower: 20, category: "Physical", name: "Wild Coil", pp: 10, priority: 0, flags: {protect: 1, mirror: 1, metronome: 1}, basePowerCallback(pokemon) { let positiveStages = 0; for (const stat in pokemon.boosts) { const stage = pokemon.boosts[stat as keyof typeof pokemon.boosts]; if (stage > 0) positiveStages += stage; } return 20 + 20 * positiveStages; }, target: "normal", type: "Steel" },
	slashclaw: { shortDesc: "+2 priority; high crit; slicing.", desc: "The user slashes the target with its claws at +2 priority. This move has an increased critical-hit ratio, is slicing-based, and makes contact.", num: -17006, accuracy: 100, basePower: 50, category: "Physical", name: "Slash Claw", pp: 10, priority: 2, flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1}, critRatio: 2, target: "normal", type: "Normal" },
	noisecrush: { shortDesc: "Sound move; 20% Sp. Def drop.", desc: "The user releases a powerful sound wave that has a 20% chance to lower the target's Special Defense by 1 stage.", num: -17007, accuracy: 100, basePower: 90, category: "Special", name: "Noise Crush", pp: 10, priority: 0, flags: {protect: 1, mirror: 1, metronome: 1, sound: 1}, secondary: {chance: 20, boosts: {spd: -1}}, target: "normal", type: "Dark" },
	scorchwheel: { shortDesc: "Power scales with Speed ratio.", desc: "The user launches a fiery wheel at the target. Its power increases based on the user's Speed compared to the target's Speed: 40 BP if slower, 60 BP if at least as fast, 80 BP if at least twice as fast, 120 BP if at least three times as fast, and 150 BP if at least four times as fast. Has a 10% chance to burn the target.", num: -17008, accuracy: 100, basePower: 40, category: "Physical", name: "Scorch Wheel", pp: 10, priority: 0, flags: {protect: 1, mirror: 1, metronome: 1}, basePowerCallback(pokemon, target) { const userSpeed = pokemon.getStat("spe"); const targetSpeed = target.getStat("spe"); const ratio = targetSpeed > 0 ? userSpeed / targetSpeed : Infinity; if (ratio >= 4) return 150; if (ratio >= 3) return 120; if (ratio >= 2) return 80; if (ratio >= 1) return 60; return 40; }, secondary: {chance: 10, status: "brn"}, target: "normal", type: "Fire" },

	// Mega Man 8 signature moves.
	frostwave: {
		shortDesc: "150 BP; fails if hit before attack.",
		desc: "The user gathers energy before unleashing a powerful wave of ice at -3 priority. If the user is hit by a damaging move before it attacks, Frost Wave fails.",
		num: -18006, accuracy: 100, basePower: 150, category: "Physical", name: "Frost Wave", pp: 10, priority: -3,
		flags: {protect: 1, mirror: 1, failmefirst: 1, nosleeptalk: 1, noassist: 1, failcopycat: 1, failinstruct: 1},
		priorityChargeCallback(pokemon) {
			pokemon.addVolatile('frostwave');
		},
		beforeMoveCallback(pokemon) {
			if (pokemon.volatiles['frostwave']?.lostFocus) {
				this.add('cant', pokemon, 'move: Frost Wave');
				return true;
			}
		},
		condition: {
			duration: 1,
			onStart(pokemon) {
				this.add('-singleturn', pokemon, 'move: Frost Wave');
			},
			onHit(pokemon, source, move) {
				if (move.category !== 'Status') this.effectState.lostFocus = true;
			},
			onTryAddVolatile(status) {
				if (status.id === 'flinch') return null;
			},
		},
		secondary: null,
		target: "normal", type: "Ice",
	},
	tengublade: { shortDesc: "High crit; slicing move.", desc: "The user performs an aerial blade attack with an increased critical-hit ratio. This is a slicing move.", num: -18001, accuracy: 100, basePower: 90, category: "Physical", name: "Tengu Blade", pp: 10, priority: 0, flags: {protect: 1, mirror: 1, metronome: 1, slicing: 1}, critRatio: 1, target: "normal", type: "Flying" },
	astrocrush: {
		shortDesc: "Two-turn; skips charge in Gravity.",
		desc: "The user vanishes into another dimension before unleashing a powerful meteor storm on the following turn. The user is invulnerable while charging. While Gravity is active, Astro Crush skips its charge turn and hits immediately.",
		num: -18002, accuracy: 100, basePower: 120, category: "Special", name: "Astro Crush", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, charge: 1, nosleeptalk: 1, noassist: 1, failinstruct: 1},
		breaksProtect: true,
		onTryMove(attacker, defender, move) {
			if (this.field.getPseudoWeather('gravity')) {
				attacker.removeVolatile('twoturnmove');
				return;
			}
			if (attacker.removeVolatile(move.id)) return;
			this.add('-prepare', attacker, move.name);
			if (!this.runEvent('ChargeMove', attacker, defender, move)) return;
			attacker.addVolatile('twoturnmove', defender);
			return null;
		},
		condition: {
			duration: 2,
			onInvulnerability: false,
		},
		target: "normal", type: "Psychic",
	},
	flamesword: {
		shortDesc: "30% burn chance; slicing.",
		desc: "The user unleashes a fiery sword slash with a 30% chance to burn the target. This is a slicing move that does not make contact.",
		num: -18003, accuracy: 100, basePower: 90, category: "Physical", name: "Flame Sword", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, slicing: 1},
		secondary: {chance: 30, status: "brn"},
		target: "normal", type: "Fighting",
	},
	thunderclaw: {
		shortDesc: "Paralyzes and traps target.",
		desc: "The user strikes the target with an electrified claw, paralyzing it and trapping it until the end of the next turn.",
		num: -18004, accuracy: true, basePower: 0, category: "Status", name: "Thunder Claw", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		status: "par", volatileStatus: "thunderclaw",
		condition: {
			duration: 2,
			onTrapPokemon(pokemon) { pokemon.tryTrap(); },
		},
		target: "normal", type: "Electric",
		},
	homingsniper: {
		shortDesc: "High crit; bypasses redirection.",
		desc: "The user fires a precision-guided shot that homes in on its target, bypassing move redirection. It has an increased critical-hit ratio.",
		num: -18005, accuracy: 100, basePower: 90, category: "Physical", name: "Homing Sniper", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		critRatio: 1, tracksTarget: true,
		secondary: null,
		target: "normal", type: "Normal",
	},	flashbomb: {
		shortDesc: "Super effective vs. Rock; heavy recoil.",
		desc: "The user launches a powerful explosive bomb that is super effective against Rock types. The user takes heavy recoil damage equal to half the damage dealt.",
		num: -18007, accuracy: 80, basePower: 150, category: "Special", name: "Flash Bomb", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, bullet: 1},
		recoil: [1, 2],
		onEffectiveness(typeMod, target, type) {
			if (type === 'Rock') return 1;
		},
		secondary: null,
		target: "normal", type: "Normal",
	},	waterballoon: {
		shortDesc: "150 BP; Water-only; costs 50% max HP.",
		desc: "The user launches a massive water balloon at the target. This move can only be used by Water-type Pokémon. After successfully using the move, the user loses half its maximum HP.",
		num: -18008, accuracy: 90, basePower: 150, category: "Special", name: "Water Balloon", pp: 10, priority: 0,
		flags: {protect: 1, mirror: 1, bullet: 1},
		mindBlownRecoil: true,
		onTryMove(pokemon) {
			if (pokemon.hasType('Water')) return;
			this.add('-fail', pokemon, 'move: Water Balloon');
			this.attrLastMove('[still]');
			return null;
		},

		secondary: null,
		target: "normal", type: "Water",
	},};
