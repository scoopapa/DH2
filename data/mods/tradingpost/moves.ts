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
	
	fling: {
		inherit: true,
		onModifyPriority(priority, source, target, move) {
			if (source.ignoringItem()) return;
			const item = source.getItem();
			if (item.fling.priority) {
				return item.fling.priority;
			}
		},
		onPrepareHit(target, source, move) {
			if (source.ignoringItem()) return false;
			const item = source.getItem();
			if (!this.singleEvent('TakeItem', item, source.itemState, source, source, move, item)) return false;
			if (!item.fling) return false;
			
			move.basePower = item.fling.basePower;
			if (item.fling.damageCallback) move.damageCallback = item.fling.damageCallback;
			if (item.fling.multihit) move.multihit = item.fling.multihit;
			if (item.fling.priority) move.priority = item.fling.priority;
			if (item.fling.type) move.type = item.fling.type;
			if (item.fling.onEffectiveness) move.onEffectiveness = item.fling.onEffectiveness;
			
			this.debug('BP: ' + move.basePower);
			if (item.isBerry) {
				move.onHit = function (foe) {
					if (this.singleEvent('Eat', item, null, foe, null, null)) {
						this.runEvent('EatItem', foe, null, null, item);
						if (item.id === 'leppaberry') foe.staleness = 'external';
					}
					if (item.onEat) foe.ateBerry = true;
				};
			} else if (item.fling.effect) {
				move.onHit = item.fling.effect;
			} else {
				if (!move.secondaries) {
					move.secondaries = [];
					if (item.fling.status) {
					move.secondaries.push({status: item.fling.status});
					} else if (item.fling.volatileStatus) {
						move.secondaries.push({volatileStatus: item.fling.volatileStatus});
					} else if (item.fling.secondaries) {
						move.secondaries.push(item.fling.secondary);
					}
				}
				
			}
			source.addVolatile('fling');
		},
	},
	recycle: {
		inherit: true,
		onHit(pokemon) {
			const unrecyclable = ['Bottled Lightning', 'Sticky Bomb'];
			if (pokemon.item || !pokemon.lastItem || unrecyclable.includes(pokemon.lastItem)) return false;
			const item = pokemon.lastItem;
			pokemon.lastItem = '';
			this.add('-item', pokemon, this.dex.items.get(item), '[from] move: Recycle');
			pokemon.setItem(item);
		},
	},
	gravity: {
		inherit: true,
		condition: {
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasAbility('persistent')) {
					this.add('-activate', source, 'ability: Persistent', '[move] Gravity');
					return 7;
				}
				if (source?.hasItem('ironball')) {
					this.add('-activate', pokemon, 'item: Iron Ball');
					return 10;
				}
				return 5;
			},
			onFieldStart(target, source) {
				if (source?.hasAbility('persistent')) {
					this.add('-fieldstart', 'move: Gravity', '[persistent]');
				} else {
					this.add('-fieldstart', 'move: Gravity');
				}
				for (const pokemon of this.getAllActive()) {
					let applies = false;
					if (pokemon.removeVolatile('bounce') || pokemon.removeVolatile('fly')) {
						applies = true;
						this.queue.cancelMove(pokemon);
						pokemon.removeVolatile('twoturnmove');
					}
					if (pokemon.volatiles['skydrop']) {
						applies = true;
						this.queue.cancelMove(pokemon);

						if (pokemon.volatiles['skydrop'].source) {
							this.add('-end', pokemon.volatiles['twoturnmove'].source, 'Sky Drop', '[interrupt]');
						}
						pokemon.removeVolatile('skydrop');
						pokemon.removeVolatile('twoturnmove');
					}
					if (pokemon.volatiles['magnetrise']) {
						applies = true;
						delete pokemon.volatiles['magnetrise'];
					}
					if (pokemon.volatiles['telekinesis']) {
						applies = true;
						delete pokemon.volatiles['telekinesis'];
					}
					if (applies) this.add('-activate', pokemon, 'move: Gravity');
				}
			},
			onModifyAccuracy(accuracy) {
				if (typeof accuracy !== 'number') return;
				return this.chainModify([6840, 4096]);
			},
			onDisableMove(pokemon) {
				for (const moveSlot of pokemon.moveSlots) {
					if (this.dex.moves.get(moveSlot.id).flags['gravity']) {
						pokemon.disableMove(moveSlot.id);
					}
				}
			},
			// groundedness implemented in battle.engine.js:BattlePokemon#isGrounded
			onBeforeMovePriority: 6,
			onBeforeMove(pokemon, target, move) {
				if (move.flags['gravity'] && !move.isZ) {
					this.add('cant', pokemon, 'move: Gravity', move);
					return false;
				}
			},
			onModifyMove(move, pokemon, target) {
				if (move.flags['gravity'] && !move.isZ) {
					this.add('cant', pokemon, 'move: Gravity', move);
					return false;
				}
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 2,
			onFieldEnd() {
				this.add('-fieldend', 'move: Gravity');
			},
		},
	},
	
	//metronome
	metronome: {
		inherit: true,
		onHit(target, source, effect) {
			const moves = this.dex.moves.all().filter(move => (
				(![2, 4].includes(this.gen) || !source.moves.includes(move.id)) &&
				(!move.isNonstandard || move.isNonstandard === 'Unobtainable') &&
				move.flags['metronome']
			));
			let randomMove = '';
			if (moves.length) {
				moves.sort((a, b) => a.num - b.num);
				randomMove = this.sample(moves).id;
			}
			if (!randomMove) return false;
			const move = this.dex.getActiveMove(randomMove);
			if (this.activeMove?.isZ && move.category === 'Status') this.actions.runZPower(move, target);
			this.actions.useMove(randomMove, target);
		},
	},
	
	//max moves
	maxairstream: {
		inherit: true,
		onDisableMove(pokemon) {
			if (pokemon.side.usedMaxMove) pokemon.disableMove('maxairstream');
		},
		self: {
			onHit(source) {
				if (!source.volatiles['dynamax'] && !this.activeMove?.maxCandy) return;
				for (const pokemon of source.alliesAndSelf()) {
					this.boost({ spe: 1 }, pokemon);
				}
			},
		},
	},
	maxdarkness: {
		inherit: true,
		onDisableMove(pokemon) {
			if (pokemon.side.usedMaxMove) pokemon.disableMove('maxdarkness');
		},
		self: {
			onHit(source) {
				if (!source.volatiles['dynamax'] && !this.activeMove?.maxCandy) return;
				for (const pokemon of source.foes()) {
					this.boost({ spd: -1 }, pokemon);
				}
			},
		},
	},
	maxflare: {
		inherit: true,
		onDisableMove(pokemon) {
			if (pokemon.side.usedMaxMove) pokemon.disableMove('maxflare');
		},
		self: {
			onHit(source) {
				if (!source.volatiles['dynamax'] && !this.activeMove?.maxCandy) return;
				this.field.setWeather('sunnyday');
			},
		},
	},
	maxflutterby: {
		inherit: true,
		onDisableMove(pokemon) {
			if (pokemon.side.usedMaxMove) pokemon.disableMove('maxflutterby');
		},
		self: {
			onHit(source) {
				if (!source.volatiles['dynamax'] && !this.activeMove?.maxCandy) return;
				for (const pokemon of source.foes()) {
					this.boost({ spa: -1 }, pokemon);
				}
			},
		},
	},
	maxgeyser: {
		inherit: true,
		onDisableMove(pokemon) {
			if (pokemon.side.usedMaxMove) pokemon.disableMove('maxgeyser');
		},
		self: {
			onHit(source) {
				if (!source.volatiles['dynamax'] && !this.activeMove?.maxCandy) return;
				this.field.setWeather('raindance');
			},
		},
	},
	maxhailstorm: {
		inherit: true,
		onDisableMove(pokemon) {
			if (pokemon.side.usedMaxMove) pokemon.disableMove('maxhailstorm');
		},
		self: {
			onHit(source) {
				if (!source.volatiles['dynamax'] && !this.activeMove?.maxCandy) return;
				this.field.setWeather('hail');
			},
		},
	},
	maxknuckle: {
		inherit: true,
		onDisableMove(pokemon) {
			if (pokemon.side.usedMaxMove) pokemon.disableMove('maxknuckle');
		},
		self: {
			onHit(source) {
				if (!source.volatiles['dynamax'] && !this.activeMove?.maxCandy) return;
				for (const pokemon of source.alliesAndSelf()) {
					this.boost({ atk: 1 }, pokemon);
				}
			},
		},
	},
	maxlightning: {
		inherit: true,
		onDisableMove(pokemon) {
			if (pokemon.side.usedMaxMove) pokemon.disableMove('maxlightning');
		},
		self: {
			onHit(source) {
				if (!source.volatiles['dynamax'] && !this.activeMove?.maxCandy) return;
				this.field.setTerrain('electricterrain');
			},
		},
	},
	maxmindstorm: {
		inherit: true,
		onDisableMove(pokemon) {
			if (pokemon.side.usedMaxMove) pokemon.disableMove('maxmindstorm');
		},
		self: {
			onHit(source) {
				if (!source.volatiles['dynamax'] && !this.activeMove?.maxCandy) return;
				this.field.setTerrain('psychicterrain');
			},
		},
	},
	maxooze: {
		inherit: true,
		onDisableMove(pokemon) {
			if (pokemon.side.usedMaxMove) pokemon.disableMove('maxooze');
		},
		self: {
			onHit(source) {
				if (!source.volatiles['dynamax'] && !this.activeMove?.maxCandy) return;
				for (const pokemon of source.alliesAndSelf()) {
					this.boost({ spa: 1 }, pokemon);
				}
			},
		},
	},
	maxovergrowth: {
		inherit: true,
		onDisableMove(pokemon) {
			if (pokemon.side.usedMaxMove) pokemon.disableMove('maxovergrowth');
		},
		self: {
			onHit(source) {
				if (!source.volatiles['dynamax'] && !this.activeMove?.maxCandy) return;
				this.field.setTerrain('grassyterrain');
			},
		},
	},
	maxphantasm: {
		inherit: true,
		onDisableMove(pokemon) {
			if (pokemon.side.usedMaxMove) pokemon.disableMove('maxphantasm');
		},
		self: {
			onHit(source) {
				if (!source.volatiles['dynamax'] && !this.activeMove?.maxCandy) return;
				for (const pokemon of source.foes()) {
					this.boost({ def: -1 }, pokemon);
				}
			},
		},
	},
	maxquake: {
		inherit: true,
		onDisableMove(pokemon) {
			if (pokemon.side.usedMaxMove) pokemon.disableMove('maxquake');
		},
		self: {
			onHit(source) {
				if (!source.volatiles['dynamax'] && !this.activeMove?.maxCandy) return;
				for (const pokemon of source.alliesAndSelf()) {
					this.boost({ spd: 1 }, pokemon);
				}
			},
		},
	},
	maxrockfall: {
		inherit: true,
		onDisableMove(pokemon) {
			if (pokemon.side.usedMaxMove) pokemon.disableMove('maxrockfall');
		},
		self: {
			onHit(source) {
				if (!source.volatiles['dynamax'] && !this.activeMove?.maxCandy) return;
				this.field.setWeather('sandstorm');
			},
		},
	},
	maxstarfall: {
		inherit: true,
		onDisableMove(pokemon) {
			if (pokemon.side.usedMaxMove) pokemon.disableMove('maxstarfall');
		},
		self: {
			onHit(source) {
				if (!source.volatiles['dynamax'] && !this.activeMove?.maxCandy) return;
				this.field.setTerrain('mistyterrain');
			},
		},
	},
	maxsteelspike: {
		inherit: true,
		onDisableMove(pokemon) {
			if (pokemon.side.usedMaxMove) pokemon.disableMove('maxsteelspike');
		},
		self: {
			onHit(source) {
				if (!source.volatiles['dynamax'] && !this.activeMove?.maxCandy) return;
				for (const pokemon of source.alliesAndSelf()) {
					this.boost({ def: 1 }, pokemon);
				}
			},
		},
	},
	maxstrike: {
		inherit: true,
		onDisableMove(pokemon) {
			if (pokemon.side.usedMaxMove) pokemon.disableMove('maxstrike');
		},
		self: {
			onHit(source) {
				if (!source.volatiles['dynamax'] && !this.activeMove?.maxCandy) return;
				for (const pokemon of source.foes()) {
					this.boost({ spe: -1 }, pokemon);
				}
			},
		},
	},
	maxwyrmwind: {
		inherit: true,
		onDisableMove(pokemon) {
			if (pokemon.side.usedMaxMove) pokemon.disableMove('maxwyrmwind');
		},
		self: {
			onHit(source) {
				if (!source.volatiles['dynamax'] && !this.activeMove?.maxCandy) return;
				for (const pokemon of source.foes()) {
					this.boost({ atk: -1 }, pokemon);
				}
			},
		},
	},
	
	//fake moves
	deoxysspikes: {
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "deoxysspikes",
		pp: 1,
		priority: 0,
		flags: {reflectable: 1, nonsky: 1, mustpressure: 1, nosketch: 1},
		sideCondition: 'deoxysspikes',
		condition: {
			// this is a side condition
			onSideStart(side) {
				this.add('-sidestart', side, 'deoxysspikes', '[silent]');
			},
			onEntryHazard(pokemon) {
				pokemon.addVolatile('deoxys');
				this.add('-sideend', pokemon.side, 'move: deoxysspikes', '[of] ' + pokemon, '[silent]');
			},
		},
		secondary: null,
		target: "allySide",
		type: "Psychic",
	},
	deoxysatkspikes: {
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "deoxysatkspikes",
		pp: 1,
		priority: 0,
		flags: {reflectable: 1, nonsky: 1, mustpressure: 1, nosketch: 1},
		sideCondition: 'deoxysatkspikes',
		condition: {
			// this is a side condition
			onSideStart(side) {
				this.add('-sidestart', side, 'deoxysatkspikes', '[silent]');
			},
			onEntryHazard(pokemon) {
				pokemon.addVolatile('deoxysatk');
				this.add('-sideend', pokemon.side, 'move: deoxysatkspikes', '[of] ' + pokemon, '[silent]');
			},
		},
		secondary: null,
		target: "allySide",
		type: "Psychic",
	},
	deoxysdefspikes: {
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "deoxysdefspikes",
		pp: 1,
		priority: 0,
		flags: {reflectable: 1, nonsky: 1, mustpressure: 1, nosketch: 1},
		sideCondition: 'deoxysdefspikes',
		condition: {
			// this is a side condition
			onSideStart(side) {
				this.add('-sidestart', side, 'deoxysdefspikes', '[silent]');
			},
			onEntryHazard(pokemon) {
				pokemon.addVolatile('deoxysdef');
				this.add('-sideend', pokemon.side, 'move: deoxysdefspikes', '[of] ' + pokemon, '[silent]');
			},
		},
		secondary: null,
		target: "allySide",
		type: "Psychic",
	},
	deoxysspespikes: {
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "deoxysspespikes",
		pp: 1,
		priority: 0,
		flags: {reflectable: 1, nonsky: 1, mustpressure: 1, nosketch: 1},
		sideCondition: 'deoxysspespikes',
		condition: {
			// this is a side condition
			onSideStart(side) {
				this.add('-sidestart', side, 'deoxysspespikes', '[silent]');
			},
			onEntryHazard(pokemon) {
				pokemon.addVolatile('deoxysspe');
				this.add('-sideend', pokemon.side, 'move: deoxysspespikes', '[of] ' + pokemon, '[silent]');
			},
		},
		secondary: null,
		target: "allySide",
		type: "Psychic",
	},
};
