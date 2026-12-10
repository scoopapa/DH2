export const Abilities: import('../../../sim/dex-abilities').ModdedAbilitiesDataTable = {
	commander: {
		inherit: true,
		onAnySwitchInPriority: -2,
		onAnySwitchIn() {
			((this.effect as any).onUpdate as (p: Pokemon) => void).call(this, this.effectState.target);
		},
		onStart(pokemon) {
			((this.effect as any).onUpdate as (p: Pokemon) => void).call(this, pokemon);
		},
		onUpdate(pokemon) {
			if (this.gameType !== 'doubles') return;
			// don't run between when a Pokemon switches in and the resulting onSwitchIn event
			if (this.queue.peek()?.choice === 'runSwitch') return;

			const ally = pokemon.allies()[0];
			if (pokemon.switchFlag || ally?.switchFlag) return;
			if (!ally || (pokemon.baseSpecies.baseSpecies !== 'Tatsugiri' || ally.baseSpecies.baseSpecies !== 'Dondozo') && (pokemon.baseSpecies.baseSpecies !== 'Ribby' || ally.baseSpecies.baseSpecies !== 'Croaks')) {
				// Handle any edge cases
				if (pokemon.getVolatile('commanding')) pokemon.removeVolatile('commanding');
				return;
			}

			if (!pokemon.getVolatile('commanding')) {
				// If Dondozo already was commanded this fails
				if (ally.getVolatile('commanded')) return;
				// Cancel all actions this turn for pokemon if applicable
				this.queue.cancelAction(pokemon);
				// Add volatiles to both pokemon
				this.add('-activate', pokemon, 'ability: Commander', `[of] ${ally}`);
				pokemon.addVolatile('commanding');
				ally.addVolatile('commanded', pokemon);
				// Continued in conditions.ts in the volatiles
			} else {
				if (!ally.fainted) return;
				pokemon.removeVolatile('commanding');
				}
			},
		flags: { failroleplay: 1, noreceiver: 1, noentrain: 1, notrace: 1, failskillswap: 1 },
		name: "Commander",
		rating: 0,
		num: 279,
		shortDesc: "If Tatsugiri has this ability and is next to Dondozo, Tatsugiri will jump into Dondozo's mouth, giving it a sharp omniboost and leaving tatsugiri unable to attack or switch. This works for Ribby and Croaks as well.",
	},

	damp: {
		inherit: true,
		onAnyTryMove(target, source, effect) {
			if (['explosion', 'mindblown', 'mistyexplosion', 'selfdestruct', 'pinkbomb'].includes(effect.id)) {
				this.attrLastMove('[still]');
				this.add('cant', this.effectState.target, 'ability: Damp', effect, `[of] ${target}`);
				return false;
			}
		},
		onAnyDamage(damage, target, source, effect) {
			if (effect?.name === 'Aftermath') {
				return false;
			}
		},
		flags: { breakable: 1 },
		name: "Damp",
		rating: 0.5,
		num: 6,
		shortDesc: "This pokemon stops the moves Mind Blown, Explosion, Misty Explosion, Self Destruct and Pink Bomb from activating.",
	},

	//Made by iforgetwhyimhere, I'm too dumb for this stuff
	/*schooling: {
        inherit: true,
        onSwitchInPriority: -1,
        onStart(pokemon) {
            if (!['wishiwashi', 'gatheringghost'].includes(pokemon.baseSpecies.id) ||
                pokemon.level < 20 || pokemon.transformed) return;
            const s = pokemon.species.id;
            const f = pokemon.formeChange;
            if (pokemon.hp > pokemon.maxhp / 4) {
                if (s === 'wishiwashi') f('wishiwashischool');
                if (s === 'gatheringghost') f('gatheringghostcombined');
            } else {
                if (s === 'wishiwashischool') f('wishiwashi');
                if (s === 'gatheringghostcombined') f('gatheringghost');
            }
        },
        onResidualOrder: 29,
        onResidual(pokemon) {
            if (!['wishiwashi', 'gatheringghost'].includes(pokemon.baseSpecies.id) ||
                pokemon.level < 20 || pokemon.transformed) return;
            const s = pokemon.species.id;
            const f = pokemon.formeChange;
            if (pokemon.hp > pokemon.maxhp / 4) {
                if (s === 'wishiwashi') f('wishiwashischool');
                if (s === 'gatheringghost') f('gatheringghostcombined');
            } else {
                if (s === 'wishiwashischool') f('wishiwashi');
                if (s === 'gatheringghostcombined') f('gatheringghost');
            }
        },
    },*/

	spectresyndicate: {
		onSwitchInPriority: -1,
		onStart(pokemon) {
			if (pokemon.baseSpecies.baseSpecies !== 'Gathering Ghost' || pokemon.level < 20 || pokemon.transformed) return;
			if (pokemon.hp > pokemon.maxhp / 4) {
				if (pokemon.species.id === 'gatheringghost') {
					pokemon.formeChange('Gathering Ghost-Combined');
				}
			} else {
				if (pokemon.species.id === 'gatheringghostcombined') {
					pokemon.formeChange('Gathering Ghost');
				}
			}
		},
		onResidualOrder: 29,
		onResidual(pokemon) {
			if (
				pokemon.baseSpecies.baseSpecies !== 'Gathering Ghost' || pokemon.level < 20 ||
				pokemon.transformed || !pokemon.hp
			) return;
			if (pokemon.hp > pokemon.maxhp / 4) {
				if (pokemon.species.id === 'gatheringghost') {
					pokemon.formeChange('Gathering Ghost-Combined');
				}
			} else {
				if (pokemon.species.id === 'gatheringghostcombined') {
					pokemon.formeChange('Gathering Ghost');
				}
			}
		},
		flags: { failroleplay: 1, noreceiver: 1, noentrain: 1, notrace: 1, failskillswap: 1, cantsuppress: 1 },
		name: "Spectre Syndicate",
		rating: 3,
		shortDesc: "Gathering Ghost transforms into Gathering Ghost-Combined if above 1/4th HP. If below, it transforms into Gathering Ghost.",
	},
	
	intoxication: {
		onAnyInvulnerabilityPriority: 1,
		onAnyInvulnerability(target, source, move) {
            if (move.type === 'Poison' || move.type === 'Ice' || move.type === 'Water') {
			if (move && (source === this.effectState.target || target === this.effectState.target)) return 0;
            }
		},
		onAnyAccuracy(accuracy, target, source, move) {
            if (move.type === 'Poison' || move.type === 'Ice' || move.type === 'Water') {
			if (move && (source === this.effectState.target || target === this.effectState.target)) {
				return true;
			}
			return accuracy;
        }
		},
		onSourceDamagingHit(damage, target, source, move) {
			// Despite not being a secondary, Shield Dust / Covert Cloak block Toxic Chain's effect
			if (target.hasAbility('shielddust') || target.hasItem('covertcloak')) return;
				target.trySetStatus('tox', source);
		},
		flags: {},
		name: "Intoxication",
		rating: 4.5,
		shortDesc: "This Pokemons has 1.2x damage and cannot miss with all poison, ice and water moves. Your moves always Badly Poison.",
	},
	
	checkmate: {
		onModifySTAB(stab, source, target, move) {
			if (move.forceSTAB || source.hasType(move.type)) {
				if (stab === 2 || stab === 1.8) {
					return 2.25;
				}
				return 1.8;
			}
		},
		onStart(pokemon) {
			if (this.field.getPseudoWeather('endgame')) {
				pokemon.addVolatile('checkmate');
			}
		},
		onEnd(pokemon) {
			delete pokemon.volatiles['checkmate'];
			this.add('-end', pokemon, 'Checkmate', '[silent]');
		},
		condition: {
			noCopy: true,
			onStart(pokemon, source, effect) {
				this.effectState.bestStat = pokemon.getBestStat(false, true);
				this.add('-start', pokemon, 'checkmate' + this.effectState.bestStat);
			},
			onModifyAtkPriority: 5,
			onModifyAtk(atk, pokemon) {
				if (this.effectState.bestStat !== 'atk' || pokemon.ignoringAbility()) return;
				this.boost({ atk: 1 }, pokemon);
				delete pokemon.volatiles['checkmate'];
			},
			onModifyDefPriority: 6,
			onModifyDef(def, pokemon) {
				if (this.effectState.bestStat !== 'def' || pokemon.ignoringAbility()) return;
				this.boost({ def: 1 }, pokemon);
				delete pokemon.volatiles['checkmate'];
			},
			onModifySpAPriority: 5,
			onModifySpA(spa, pokemon) {
				if (this.effectState.bestStat !== 'spa' || pokemon.ignoringAbility()) return;
				this.boost({ spa: 1 }, pokemon);
				delete pokemon.volatiles['checkmate'];
			},
			onModifySpDPriority: 6,
			onModifySpD(spd, pokemon) {
				if (this.effectState.bestStat !== 'spd' || pokemon.ignoringAbility()) return;
				this.boost({ spd: 1 }, pokemon);
				delete pokemon.volatiles['checkmate'];
			},
			onModifySpePriority: 6,
			onModifySpe(spe, pokemon) {
				if (this.effectState.bestStat !== 'spe' || pokemon.ignoringAbility()) return;
				this.boost({ spe: 1 }, pokemon);
				delete pokemon.volatiles['checkmate'];
			},
			onEnd(pokemon) {
				this.add('-end', pokemon, 'Checkmate');
			},
		},
		onSourceAfterFaint(length, target, source, effect) {
			if (effect?.effectType === 'Move') {
				const bestStat = source.getBestStat(true, true);
				this.boost({ [bestStat]: length }, source);
			}
		},
		flags: {},
		name: "Checkmate",
		rating: 3.5,
		shortDesc: "This mon has it's highest attacking stat boosted upon a kill. STAB bonus becomes 1.8 instead of 1.5.",
	},

	lookaround: {
		onResidualOrder: 29,
		onResidual(pokemon) {
			if (pokemon.species.baseSpecies !== 'Sweetdream' && pokemon.species.baseSpecies !== 'Nightmare' || pokemon.terastallized) return;
			const targetForme = pokemon.species.name === 'Sweetdream' ? 'Nightmare' : 'Sweetdream';
			pokemon.formeChange(targetForme);
		},
		flags: { failroleplay: 1, noreceiver: 1, noentrain: 1, notrace: 1, failskillswap: 1, cantsuppress: 1 },
		name: "Look Around",
		rating: 4,
		shortDesc: "Transform into Nightmare at the end of the turn if this is Sweetdream and vice versa.",
	},

	metamorphosis: {
		onModifyAtkPriority: 5,
		onModifyAtk(atk, attacker, defender, move) {
			if (move.type === 'Dragon' || move.type === 'Ground' || move.type === 'Bug') {
				this.debug('Metamorphosis boost');
				return this.chainModify(1.3);
		}
	},
		onModifySpAPriority: 5,
		onModifySpA(atk, attacker, defender, move) {
			if (move.type === 'Dragon' || move.type === 'Ground' || move.type === 'Bug') {
				this.debug('Metamorphosis boost');
				return this.chainModify(1.3);
		}
	},
		flags: {},
		name: "Metamorphosis",
		rating: 3.5,
		shortDesc: "This Pokémon’s Ground, Bug and Dragon moves have a 1.3x boost.",
	},

	deadlydances: {
		onBasePowerPriority: 19,
		onBasePower(basePower, attacker, defender, move) {
			if (move.flags['dance']) {
				return this.chainModify(1.5);
			}
		},
		flags: {},
		name: "Deadly Dances",
		rating: 3,
		shortDesc: "All dance moves have 1.5x damage.",
	},

	suitsyou: {
		onModifyCritRatio(critRatio) {
			return critRatio + 5;
		},
		flags: {},
		name: "Suits You",
		rating: 1.5,
		shortDesc: "This Pokémon always crits.",
	},

	nohesitation: {
		onUpdate(pokemon) {
			if (pokemon.volatiles['mustrecharge']) {
				this.add('-activate', pokemon, 'ability: No Hesitation');
				pokemon.removeVolatile('mustrecharge');
			}
		},
		onTryAddVolatile(status, pokemon) {
			if (status.id === 'mustrecharge') return null;
		},
		onHit(target, source, move) {
			if (move?.volatileStatus === 'mustrecharge') {
				this.add('-immune', target, 'mustrecharge', '[from] ability: No Hesitation');
			}
		},
		flags: { breakable: 1 },
		name: "No Hesitation",
		rating: 1.5,
		shortDesc: "This Pokémon does not have to recharge after using a powerful attack.",
	},

	cryoforce: {
		onSwitchInPriority: -2,
		onStart(pokemon) {
			this.singleEvent('WeatherChange', this.effect, this.effectState, pokemon);
		},
		onWeatherChange(pokemon) {
			// Protosynthesis is not affected by Utility Umbrella
			if (this.field.isWeather(['hail', 'snow'])) {
				pokemon.addVolatile('cryoforce');
			} else if (!pokemon.volatiles['cryoforce']?.fromBooster && !this.field.isWeather(['hail', 'snow'])) {
				pokemon.removeVolatile('cryoforce');
			}
		},
		onEnd(pokemon) {
			delete pokemon.volatiles['cryoforce'];
			this.add('-end', pokemon, 'Cryo Force', '[silent]');
		},
		condition: {
			noCopy: true,
			onStart(pokemon, source, effect) {
				if (effect?.name === 'Booster Energy') {
					this.effectState.fromBooster = true;
					this.add('-activate', pokemon, 'ability: Cryo Force', '[fromitem]');
				} else {
					this.add('-activate', pokemon, 'ability: Cryo Force');
				}
				this.effectState.bestStat = pokemon.getBestStat(false, true);
				this.add('-start', pokemon, 'cryoforce' + this.effectState.bestStat);
			},
			onModifyAtkPriority: 5,
			onModifyAtk(atk, pokemon) {
				if (this.effectState.bestStat !== 'atk' || pokemon.ignoringAbility()) return;
				this.debug('Cryo Force atk boost');
				return this.chainModify([5325, 4096]);
			},
			onModifyDefPriority: 6,
			onModifyDef(def, pokemon) {
				if (this.effectState.bestStat !== 'def' || pokemon.ignoringAbility()) return;
				this.debug('Cryo Force def boost');
				return this.chainModify([5325, 4096]);
			},
			onModifySpAPriority: 5,
			onModifySpA(spa, pokemon) {
				if (this.effectState.bestStat !== 'spa' || pokemon.ignoringAbility()) return;
				this.debug('Cryo Force spa boost');
				return this.chainModify([5325, 4096]);
			},
			onModifySpDPriority: 6,
			onModifySpD(spd, pokemon) {
				if (this.effectState.bestStat !== 'spd' || pokemon.ignoringAbility()) return;
				this.debug('Cryo Force spd boost');
				return this.chainModify([5325, 4096]);
			},
			onModifySpe(spe, pokemon) {
				if (this.effectState.bestStat !== 'spe' || pokemon.ignoringAbility()) return;
				this.debug('Cryo Force spe boost');
				return this.chainModify(1.5);
			},
			onEnd(pokemon) {
				this.add('-end', pokemon, 'Cryo Force');
			},
		},
		flags: { failroleplay: 1, noreceiver: 1, noentrain: 1, notrace: 1, failskillswap: 1, notransform: 1 },
		name: "Cryo Force",
		rating: 3,
		shortDesc: "The users highest stat is multiplied by 1.3 when in snow, 1.5 if speed. Can be activated by a booster energy instead.",
	},

	soulkeeper: {
		onTryHit(target, source, move) {
			if (target !== source && move.type === 'Ghost') {
				move.accuracy = true;
				if (!target.addVolatile('soulkeeper')) {
					this.add('-immune', target, '[from] ability: Soul Keeper');
				}
				return null;
			}
		},
		onEnd(pokemon) {
			pokemon.removeVolatile('soulkeeper');
		},
		condition: {
			noCopy: true, // doesn't get copied by Baton Pass
			onStart(target) {
				this.add('-start', target, 'ability: Soul Keeper');
			},
			onModifyAtkPriority: 5,
			onModifyAtk(atk, attacker, defender, move) {
				if (move.type === 'Dark' && attacker.hasAbility('soulkeeper')) {
					this.debug('Soul Keeper boost');
					return this.chainModify(1.5);
				}
			},
			onModifySpAPriority: 5,
			onModifySpA(atk, attacker, defender, move) {
				if (move.type === 'Dark' && attacker.hasAbility('soulkeeper')) {
					this.debug('Soul Keeper boost');
					return this.chainModify(1.5);
				}
			},
			onEnd(target) {
				this.add('-end', target, 'ability: Soul Keeper', '[silent]');
			},
		},
		flags: { breakable: 1 },
		name: "Soul Keeper",
		rating: 3.5,
		shortDesc: "This Pokémon gets a 1.5x boost to its next dark move when hit by a ghost move. Ghost Type immunity.",
	},

	crybaby: {
		onModifyAtkPriority: 5,
		onModifyAtk(atk, attacker, defender, move) {
			if (move.type === 'Water') {
				this.debug('Cry-Baby boost');
				return this.chainModify(1.5);
			}
		},
		onModifySpAPriority: 5,
		onModifySpA(atk, attacker, defender, move) {
			if (move.type === 'Water') {
				this.debug('Cry-Baby boost');
				return this.chainModify(1.5);
			}
		},
		flags: {},
		name: "Cry-Baby",
		rating: 3.5,
		shortDesc: "This Pokémon has a 1.5x boost to all its water moves.",
	},

	handleit: {
		onBasePowerPriority: 19,
		onBasePower(basePower, attacker, defender, move) {
			if (move.flags['bullet']) {
				return this.chainModify(1.3);
			}
		},
		onModifyMove(move) {
			if (move.multihit && Array.isArray(move.multihit) && move.multihit.length) {
				move.multihit = move.multihit[1];
			}
			if (move.multiaccuracy) {
				delete move.multiaccuracy;
			}
		},
		flags: {},
		name: "Handle It",
		rating: 3,
		shortDesc: "This Pokémon has a 1.3x boost to all bullet moves and its multi hit moves hit 5 times.",
	},

	spectralate: {
		onModifyTypePriority: -1,
		onModifyType(move, pokemon) {
			const noModifyType = [
				'judgment', 'multiattack', 'naturalgift', 'revelationdance', 'technoblast', 'terrainpulse', 'weatherball',
			];
			if (move.type === 'Normal' && (!noModifyType.includes(move.id) || this.activeMove?.isMax) &&
				!(move.isZ && move.category !== 'Status') && !(move.name === 'Tera Blast' && pokemon.terastallized)) {
				move.type = 'Ghost';
				move.typeChangerBoosted = this.effect;
			}
		},
		onBasePowerPriority: 23,
		onBasePower(basePower, pokemon, target, move) {
			if (move.typeChangerBoosted === this.effect) return this.chainModify([4915, 4096]);
		},
		flags: {},
		name: "Spectralate",
		rating: 4,
		shortDesc: "All Normal type moves become ghost type with 1.2x base power.",
	},

	stonestorm: {
		onModifySpAPriority: 5,
		onModifySpA(spa, pokemon) {
			if (['sunnyday', 'desolateland', 'raindance', 'primordialsea', 'hail', 'snowscape', 'sandstorm'].includes(pokemon.effectiveWeather())) {
				return this.chainModify(1.5);
			}
		},
		onModifyTypePriority: -1,
		onModifyType(move, pokemon) {
			if (move.flags['wind'] && !pokemon.volatiles['dynamax']) { // hardcode
				move.type = 'Rock';
			}
		},
		flags: {},
		name: "Stone Storm",
		rating: 2,
		shortDesc: "All wind moves become rock type. Sun, Rain, Snow and Sand boost this mons SpAtk by 1.5.",
	},

	allin: {
		onModifyAtkPriority: 5,
			onModifyAtk(atk) {
				return this.chainModify(1.5);
			},
		onModifySpAPriority: 5,
			onModifySpA(atk) {
				return this.chainModify(1.5);
			},
		onStart(pokemon) { 
			for (const move of pokemon.moveSlots) { move.pp = 1; } 
		},
		flags: {},
		name: "All In",
		rating: 2,
		shortDesc: "The user has 1.5x damage on all attacks. All moves are set to 1pp upon switch in.",
	},

	endgame: {
		onStart(pokemon, source) {
			const chessPiece = pokemon.side.pokemon.filter(p => p != pokemon && p.fainted && p.baseSpecies.chessPiece);
			if (chessPiece.length > 2) {
				this.add('-activate', pokemon, 'ability: Endgame');
				this.add('-start', pokemon, `chessPiece${chessPiece.length}`, '[silent]');
				this.field.addPseudoWeather('endgame', source);
			}
		},
		onEnd(pokemon) {
			this.add('-end', pokemon, `chessPiece${this.effectState.chessPiece}`, '[silent]');
		},
		flags: {},
		name: "Endgame",
		shortDesc: "If this Pokemon is sent out on field with 3 or more chess allies fainted, activate the Endgame field effect. While Endgame is active, Checkmate will boost your highest non-HP stat before you attack.",
	},

	/*endgame: {
		onStart(pokemon) {
			const chessPiece = pokemon.side.pokemon.filter(p => p != pokemon && !p.fainted && p.baseSpecies.chessPiece);
			if (chessPiece.length > 0) {
				this.add('-activate', pokemon, 'ability: Endgame');
				this.add('-start', pokemon, `chessPiece${chessPiece.length}`, '[silent]');
				this.effectState.chessPiece = chessPiece.length;
				this.boost({atk: -1 * chessPiece.length, spa: -1 * chessPiece.length}, pokemon, pokemon);
			}
		},
		onEnd(pokemon) {
			this.add('-end', pokemon, `chessPiece${this.effectState.chessPiece}`, '[silent]');
		},
		flags: {},
		name: "Endgame",
		shortDesc: "This Pokemon's Atk/SpA -1, but crit rate +1 for each other unfainted Diamond Hand ally.",
	}, */
}