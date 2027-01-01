export const Abilities: {[k: string]: ModdedAbilityData} = {
	stormbringer: {
		onAfterMoveSecondarySelf(source, target, move) {
			if (move && target.getMoveHitData(move).typeMod >= 0) {
				this.field.setWeather('raindance');
			}
		},
		flags: {},
		name: "Stormbringer",
		shortDesc: "This Pokemon summons Rain Dance if it deals non-resisted damage.",
		rating: 2,
		num: -1,
	},
	crownofruin: {
		onStart(pokemon) {
			if (this.suppressingAbility(pokemon)) return;
			this.add('-ability', pokemon, 'Crown of Ruin');
		},
		onAnyModifySpe(spe, pokemon) {
			if (!pokemon.hasAbility('Crown of Ruin')) {
				this.debug('Crown of Ruin Spe drop');
				return this.chainModify(0.75);
			}

		},
		flags: {},
		name: "Crown of Ruin",
		shortDesc: "Active Pokemon without this Ability have their Speed multiplied by 0.75.",
		rating: 4.5,
		num: -2,
	},
	silky: {
		onDamagingHit(damage, target, source, move) {
			const side = source.isAlly(target) ? source.side.foe : source.side;
			const stickyWebs = side.sideConditions['stickyweb'];
			if (move.category === 'Physical' && (!stickyWebs)) {
				this.add('-activate', target, 'ability: Silky');
				side.addSideCondition('stickyweb', target);
			}
		},
		flags: {},
		name: "Silky",
		shortDesc: "If this Pokemon is hit by a physical attack, Sticky Webs are set on the opposing side.",
		rating: 3.5,
		num: -3,
	},
	toughshell: {
		onSourceModifyDamage(damage, source, target, move) {
			if (target.hp >= target.maxhp) {
				this.debug('Multiscale weaken');
				return this.chainModify(0.5);
			}
		},
		onDamagingHitOrder: 1,
		onDamagingHit(damage, target, source, move) {
			if (this.checkMoveMakesContact(move, source, target, true)) {
				this.damage(source.baseMaxhp / 8, source, target);
			}
		},
		flags: {breakable: 1},
		name: "Tough Shell",
		rating: 4,
		num: -4,
		shortDesc: "Combination of Multiscale and Rough Skin",
	},
	mechinations: {
		onSwitchOut(pokemon) {
			if (pokemon.baseSpecies.baseSpecies !== 'Porpoisless') return;
			if (pokemon.species.forme !== 'Mechination') {
				pokemon.formeChange('Porpoisless-Mechination', this.effect, true);
			}
		},
		onSwitchIn() {
			this.effectState.switchingIn = true;
		},
		onStart(pokemon) {
			if (!this.effectState.switchingIn) return;
			this.effectState.switchingIn = false;
			if (pokemon.baseSpecies.baseSpecies !== 'Porpoisless') return;
			if (!this.effectState.heroMessageDisplayed && pokemon.species.forme === 'Mechination') {
				this.add('-activate', pokemon, 'ability: Mechinations');
				this.effectState.heroMessageDisplayed = true;
			}
		},
		onDamagingHit(damage, target, source, move) {
			if (target.baseSpecies.baseSpecies !== 'Porpoisless') return;
			if (move.category === 'Physical' && target.species.forme === 'Mechination') {
				this.add('-activate', target, 'ability: Mechinations');
				target.formeChange('Porpoisless', this.effect, true);
			}
		},
		flags: {failroleplay: 1, noreceiver: 1, noentrain: 1, notrace: 1, failskillswap: 1, cantsuppress: 1, notransform: 1},
		name: "Mechinations",
		rating: 4,
		num: -5,
		shortDesc: "Porpoisless: Switching out changes to Mechination. If hit by physical: changes back.",
	},
	sneezingpepper: {
		onModifyMove(move) {
			if (move.status || move.volatileStatus) {
				move.ignoreAbility = true;
				if (!move.ignoreImmunity) move.ignoreImmunity = {};
				if (move.ignoreImmunity !== true) {
					move.ignoreImmunity['Electric'] = true;
					move.ignoreImmunity['Fire'] = true;
					move.ignoreImmunity['Grass'] = true;
					move.ignoreImmunity['Ice'] = true;
					move.ignoreImmunity['Poison'] = true;
					move.ignoreImmunity['Steel'] = true;
				}
			}
		},
		onSourceModifyAtkPriority: 6,
		onSourceModifyAtk(atk, attacker, defender, move) {
			if (move.type === 'Fairy') {
				this.debug('Sneezing Pepper weaken');
				return this.chainModify(0.5);
			}
		},
		onSourceModifySpAPriority: 5,
		onSourceModifySpA(spa, attacker, defender, move) {
			if (move.type === 'Fairy') {
				this.debug('Sneezing Pepper weaken');
				return this.chainModify(0.5);
			}
		},
		flags: {breakable: 1},
		name: "Sneezing Pepper",
		rating: 4,
		num: -6,
		shortDesc: "Takes halved damage from Fairy moves. Ignores any immunities when inflicting status.",
	},
	queensgambit: {
		onStart(pokemon) {
			if (pokemon.side.totalFainted) {
				this.add('-activate', pokemon, 'ability: Queen\'s Gambit');
				const fallen = Math.min(pokemon.side.totalFainted, 5);
				this.add('-start', pokemon, `fallen${fallen}`, '[silent]');
				this.effectState.fallen = fallen;
			}
		},
		onEnd(pokemon) {
			this.add('-end', pokemon, `fallen${this.effectState.fallen}`, '[silent]');
		},
		onSourceModifyDamage(damage, source, target, move) {
			if (this.effectState.fallen) {
				const powMod = [4096, 3684, 3276, 2867, 2457, 2048];
				this.debug(`Queen\'s Gambit decrease: ${powMod[this.effectState.fallen]}/4096`);
				return this.chainModify([powMod[this.effectState.fallen], 4096]);
			}
		},
		flags: {},
		name: "Queen's Gambit",
		rating: 4,
		num: -7,
		shortDesc: "This Pokemon takes 10% less damage for each fainted ally, up to 5 allies.",
	},
	surgeoffender: {
		onDamagingHit(damage, target, source, move) {
			if (['Electric', 'Steel'].includes(move.type)) {
				this.boost({spa: 12});
			}
		},
		flags: {},
		name: "Surge Offender",
		rating: 3,
		num: -8,
		shortDesc: "This Pokemon's Sp. Atk. is maximized after it is damaged by a Electric/Steel-type move.",
	},
	overexerting: {
		onStart(pokemon) {
			pokemon.addVolatile('overexerting');
		},
		onEnd(pokemon) {
			delete pokemon.volatiles['overexerting'];
			this.add('-end', pokemon, 'Overexerting', '[silent]');
		},
		condition: {
			duration: 3,
			onResidualOrder: 28,
			onResidualSubOrder: 2,
			onStart(target) {
				this.add('-start', target, 'ability: Overexerting');
			},
			onResidual(pokemon) {
				if (!pokemon.activeTurns) {
					this.effectState.duration += 1;
				}
			},
			onEnd(target) {
				this.add('-end', target, 'Overexerting');
			},
		},
		onModifyAtkPriority: 5,
		onModifyAtk(atk, pokemon) {
			if (pokemon.volatiles['overexerting']) return;
			return this.chainModify(0.5);
		},
		onModifySpAPriority: 5,
		onModifySpA(atk, pokemon) {
			if (pokemon.volatiles['overexerting']) return;
			return this.chainModify(0.5);
		},
		flags: {},
		name: "Overexerting",
		rating: 2,
		num: -9,
		shortDesc: "After three turns, this Pokémon's Attack and Special Attack are halved.",
	},
	sandypelt: {
		onWeather(target, source, effect) {
			if (effect.id === 'sandstorm') {
				this.heal(target.baseMaxhp / 8);
			}
		},
		flags: {},
		name: "Sandy Pelt",
		rating: 3,
		num: -10,
		shortDesc: "This Pokemon restores 1/8 of its max HP in sandstorm.",
	},
	precognition: {
		onStart(pokemon) {
			let totalatk = 0;
			let totalspa = 0;
			for (const target of pokemon.foes()) {
				totalatk += target.getStat('atk', false, true);
				totalspa += target.getStat('spa', false, true);
			}
			if (totalatk && totalatk >= totalspa) {
				this.boost({def: 1});
			} else if (totalspa) {
				this.boost({spd: 1});
			}
		},
		flags: {},
		name: "Precognition",
		rating: 3.5,
		num: -11,
		shortDesc: "On switch-in, Defense or Sp. Def is raised 1 stage based on the foes' stronger Attack.",
	},
	tacticalgenius: {
		onStart(pokemon) {
			if (pokemon.side.totalFainted) {
				const allies = pokemon.side.pokemon.filter(p => p != pokemon && !p.fainted);
				//const allies = pokemon.side.pokemon.filter(ally => ally === pokemon || !ally.fainted && !ally.status);
				const nonfallen = allies.length;
				this.add('-activate', pokemon, 'ability: Tactical Genius');
				const alive = Math.min(pokemon.side.nonfallen, 5);
				this.add('-start', pokemon, `alive${alive}`, '[silent]');
				this.effectState.alive = alive;
			}
		},
		onEnd(pokemon) {
			this.add('-end', pokemon, `alive${this.effectState.alive}`, '[silent]');
		},
		onBasePowerPriority: 21,
		onBasePower(basePower, attacker, defender, move) {
			if (this.effectState.alive) {
				const powMod = [4096, 4300, 4506, 4710, 5120, 5325];
				this.debug(`Tactical Genius boost: ${powMod[this.effectState.alive]}/4096`);
				return this.chainModify([powMod[this.effectState.alive], 4096]);
			}
		},
		flags: {},
		name: "Tactical Genius",
		rating: 4,
		num: -12,
		shortDesc: "This Pokemon's moves have 5% more power for each non-fainted ally, up to 5 allies.",
	},
	
	
	auraguard: {
		onSourceModifyDamage(damage, source, target, move) {
			if (move.flags['contact']) return this.chainModify(0.5);
		},
		flags: {breakable: 1},
		name: "Aura Guard",
		rating: 3.5,
		num: 319,
		shortDesc: "This Pokemon receives 1/2 damage from contact moves.",
		isNonstandard: null,
	},
	eelevate: {
		inherit: true,
		isNonstandard: null,
	},
	mountaineer: {
		inherit: true,
		isNonstandard: null,
	},
};
