import { Codes } from "./scripts";
import { Utils } from '../../../lib';

export const Conditions: import("../../../sim/dex-conditions").ModdedConditionDataTable = {
	// #region TEAM CODES
	aaaaaa: {
		name: "AAAAAA",
		noCopy: true,
		onModifyMove(move, pokemon, target) {
			if (move.flags['sound']) move.willCrit = true;
		},
	},
	ablaze: {
		name: 'ABLAZE',
		onModifyAtkPriority: 5,
		onModifyAtk(atk, source, target, move) {
			const boostTypes = source.getTypes();
			if (boostTypes.includes(move?.type) && source.hp <= source.maxhp / 3) {
				Codes.activate(this, 'ablaze', source.side.name);
				return this.chainModify(1.5);
			}
		},
		onModifySpAPriority: 5,
		onModifySpA(atk, source, target, move) {
			const boostTypes = source.getTypes();
			if (boostTypes.includes(move?.type) && source.hp <= source.maxhp / 3) {
				Codes.activate(this, 'ablaze', source.side.name);
				return this.chainModify(1.5);
			}
		},
	},
	absent: {
		name: "ABSENT",
		noCopy: true,
		onTryBoost(boost, target, source, effect) {
			let activated = false;
			let i: BoostID;
			for (i in boost) {
				if (boost[i]! < 0) {
					delete boost[i];
					activated = true;
				}
			}
			if (activated) {
				this.add("-fail", target, "unboost", "[from] code: ABSENT", `[of] ${target}`, '[silent]');
			};
		},
	},
	apples: {
		name: "APPLES",
		noCopy: true,
	},
	arctic: {
		name: "ARCTIC",
		noCopy: true,
		onSourceEffectiveness(typeMod, target, type, move) {
			if (typeMod !== 0) return;
			return typeMod = 2;
		},
		onSourceModifyDamage(dmg, source, target, move) {
			if (!target.hasAbility('Snow Warning')) return;
			return this.chainModify([2744, 4096]);
		},
	},
	aurora: {
		name: "AURORA",
		noCopy: true,
		onResidual(target, source, effect) {
			let count;
			if (!count || count > 4) count = 0;
			const weathers: { [k: number]: string } = {
				1: 'snowscape',
				2: 'raindance',
				3: 'sunnyday',
				4: 'sandstorm',
			};
			count++;
			this.field.setWeather(weathers[count], target, Codes.Format);
		},
	},
	bees: {
		name: "BEES",
		noCopy: true,
		onResidual(pokemon) {
			const move = this.dex.moves.get(this.sample(['Attack Order', 'Heal Order']));
			this.actions.useMove(move, pokemon);
		},
	},
	block: {
		name: "BLOCK",
		noCopy: true,
		onFoeTryMove(source, target, move) {
			if (target.isAlly(source) || !move.selfSwitch) return;
			this.add('cant', target, 'code: BLOCK', move, `[of] ${target}`);
			return false;
		},
	},
	bootie: {
		name: "BOOTIE",
		noCopy: true,
		// hardcoded in each hazard
	},
	bounty: {
		name: "BOUNTY",
		noCopy: true,
		onSourceAfterFaint(length, target, source, effect) {
			if (effect?.effectType === 'Move') {
				const bestStat = source.getBestStat(true, true);
				this.boost({ [bestStat]: length }, source);
			}
		},
	},
	bugsy: {
		name: "BUGSY",
		noCopy: true,
	},
	chaos: {
		name: "CHAOS",
		noCopy: true,
		onResidualPriority: 5,
		onResidualSubOrder: 2,
		onResidual(pokemon) {
			this.actions.useMove('Metronome', pokemon);
		},
	},
	chroma: {
		name: "CHROMA",
		noCopy: true,
		onModifyAtk(relayVar, source, target, move) {
			if (source.m.codeEffects['chroma']) return this.chainModify(source.m.codeEffects['chroma']);
		},
		onModifyDef(relayVar, source, target, move) {
			if (source.m.codeEffects['chroma']) return this.chainModify(source.m.codeEffects['chroma']);
		},
		onModifySpA(relayVar, source, target, move) {
			if (source.m.codeEffects['chroma']) return this.chainModify(source.m.codeEffects['chroma']);
		},
		onModifySpD(relayVar, source, target, move) {
			if (source.m.codeEffects['chroma']) return this.chainModify(source.m.codeEffects['chroma']);
		},
	},
	climax: {
		name: "CLIMAX",
		noCopy: true,
		onStart(pokemon) {
			if (pokemon.side.pokemonLeft > 1) return;
			this.boost({ atk: 1, spa: 1, spe: 1 });
			Codes.disable(this, 'team', pokemon.side);
		}
	},
	cobras: {
		name: "COBRAS",
		noCopy: true,
	},
	coffee: {
		name: "COFFEE",
		noCopy: true,
		onSourceTryAddVolatile(status, target, source, sourceEffect) {
			if (status.id === 'mustrecharge') return false;
		},
		/*onModifyDamage(dmg, source, target, move) {
			if (move.self?.volatileStatus && move.self.volatileStatus === 'mustrecharge') {
				return this.chainModify(0.8);
			}
		},*/
		onTryBoost(boost, target, source, effect) {
			if (boost.spe && boost.spe < 0) {
				Codes.activate(this, 'coffee', target.side.name);
				delete boost.spe;
			}
		},
	},
	coven: {
		name: "COVEN",
		noCopy: true,
	},
	cowboy: {
		name: "COWBOY",
		noCopy: true,
		onBasePowerPriority: 23,
		onBasePower(basePower, source, target, move) {
			if (move.flags['bullet']) {
				Codes.activate(this, 'cowboy', source.side.name);
				return this.chainModify(1.3);
			}
		},
	},
	crash: {
		name: "CRASH",
		noCopy: true,
		onStart(pokemon) {
			const foe = pokemon.foes()[0];
			if (!Codes.tryPush(foe.m.abilities, 'slowstart')) return;
			// hack to instantly activate
			foe.addVolatile('slowstart');
			this.add('-start', foe, 'ability: Slow Start');
			Codes.disable(this, 'team', pokemon.side);
		},
	},
	drake: {
		name: "DRAKE",
		noCopy: true,
		onModifyMovePriority: -5,
		onModifyMove(move) {
			if (!move.ignoreImmunity) move.ignoreImmunity = {};
			if (move.ignoreImmunity !== true) {
				move.ignoreImmunity['Dragon'] = true;
			}
		},
	},
	enby: {
		name: "ENBY",
		noCopy: true,
		onModifyDamage(dmg, source, target, move) {
			if (source.gender === 'N') return this.chainModify(1.5);
		},
	},
	espeon: {
		name: "ESPEON",
		noCopy: true,
	},
	exequy: {
		name: "EXEQUY",
		noCopy: true,
	},
	fluffy: {
		name: "FLUFFY",
		noCopy: true,
	},
	forest: {
		name: "FOREST",
		noCopy: true,
		onHit(target, source, move) {
			if (move?.type === 'Grass' && !target.hasType('Grass') && target.addType('Grass')) {
				this.add('-start', target, 'typeadd', 'Grass', '[from] move: Forest\'s Curse');
			}
		},
	},
	four: {
		name: "FOUR",
		noCopy: true,
	},
	gitgud: {
		name: "GITGUD",
		noCopy: true,
		onSourceAfterFaint(length, target, source, effect) {
			if (effect?.effectType !== 'Move') return;
			this.heal(source.maxhp / 8, source, source, this.effect);
			this.boost({ [Codes.getWorstStat(source)]: 1 }, source);
		},
	},
	god: {
		name: "GOD",
		noCopy: true,
	},
	gofish: {
		name: "GOFISH",
		noCopy: true,
		onModifyAtk(relayVar, source, target, move) {
			if (source.m.codeEffects['gofish']) return this.chainModify(source.m.codeEffects['gofish']);
		},
		onModifyDef(relayVar, source, target, move) {
			if (source.m.codeEffects['gofish']) return this.chainModify(source.m.codeEffects['gofish']);
		},
		onModifySpA(relayVar, source, target, move) {
			if (source.m.codeEffects['gofish']) return this.chainModify(source.m.codeEffects['gofish']);
		},
		onModifySpD(relayVar, source, target, move) {
			if (source.m.codeEffects['gofish']) return this.chainModify(source.m.codeEffects['gofish']);
		},
	},
	groovy: {
		name: "GROOVY",
		noCopy: true,
		onResidual(pokemon) {
			if (this.turn % 3 !== 0) return;
			const dances = ['aquastep', 'clangoroussoul', 'dragondance',
				'featherdance', 'fierydance', 'petaldance', 'quiverdance',
				'revelationdance', 'swordsdance', 'teeterdance', 'victorydance'];
			this.add('-activate', pokemon, 'GROOVY');
			const foe = pokemon.foes()[0];
			if (foe) {
				const order = pokemon.getActionSpeed() >= foe.getActionSpeed() ?
					[pokemon, foe] : [foe, pokemon];
				for (const p of order) {
					this.actions.useMove(this.sample(dances), p);
				}
			} else {
				this.actions.useMove(this.sample(dances), pokemon);
			}
		},
	},
	i: {
		name: "I",
		noCopy: true,
		onStart(pokemon) {
			this.boost({ atk: 1, def: 1, spa: 1, spd: 1, spe: 1 });
		},
	},
	inject: {
		name: "INJECT",
		noCopy: true,
		onStart(pokemon) {
			if (pokemon.side.pokemonLeft > 1) return pokemon.removeVolatile('inject');
			const code = this.sample(pokemon.side.pokemon.map(p => p.m.codes.set).filter(c => !!c));
			Codes.activate(this, 'inject', pokemon.side.name, `adding effect of ${code}`);
			pokemon.addVolatile(code);
		}
	},
	iron: {
		name: "IRON",
		noCopy: true,
		onStart(pokemon) {
			this.add('-activate', pokemon, 'code: IRON]');
			this.effectState.bestStat = pokemon.getBestStat(false, true);
			this.add('-start', pokemon, pokemon.hasAbility('quarkdrive') ? 'IRON' : 'Quark Drive' + this.effectState.bestStat);
		},
		onModifyAtkPriority: 5,
		onModifyAtk(atk, pokemon) {
			if (this.effectState.bestStat !== 'atk' || pokemon.ignoringAbility()) return;
			this.debug(`[${pokemon.name}: IRON] atk boost`);
			return this.chainModify([5325, 4096]);
		},
		onModifyDefPriority: 6,
		onModifyDef(def, pokemon) {
			if (this.effectState.bestStat !== 'def' || pokemon.ignoringAbility()) return;
			this.debug(`[${pokemon.name}: IRON] def boost`);
			return this.chainModify([5325, 4096]);
		},
		onModifySpAPriority: 5,
		onModifySpA(spa, pokemon) {
			if (this.effectState.bestStat !== 'spa' || pokemon.ignoringAbility()) return;
			this.debug(`[${pokemon.name}: IRON] spa boost`);
			return this.chainModify([5325, 4096]);
		},
		onModifySpDPriority: 6,
		onModifySpD(spd, pokemon) {
			if (this.effectState.bestStat !== 'spd' || pokemon.ignoringAbility()) return;
			this.debug(`[${pokemon.name}: IRON] spd boost`);
			return this.chainModify([5325, 4096]);
		},
		onModifySpe(spe, pokemon) {
			if (this.effectState.bestStat !== 'spe' || pokemon.ignoringAbility()) return;
			this.debug(`[${pokemon.name}: IRON] spe boost`);
			return this.chainModify(1.5);
		},
		onSwitchOut(pokemon) {
			this.add('-end', pokemon, 'IRON');
		},
		onFaint(pokemon) {
			this.add('-end', pokemon, 'IRON', `[silent]`);
		},
		onModifyMove(move, pokemon, target) {
			if (!(pokemon.getStat('def', true, true) > pokemon.getStat('atk', true, true)) ||
				!pokemon.hasType('Steel') || move.category !== 'Physical') return;
			Codes.activate(this, 'iron', pokemon.side.name, `overriding stat to Def`);
			move.overrideOffensiveStat = 'def';
		},
		onDamage(damage, target, source, effect) {
			if (effect.effectType !== 'Move' && target.hasType('Steel')) {
				return false;
			}
		},
	},
	latios: {
		name: "LATIOS",
		noCopy: true,
		onModifyAtkPriority: 5,
		onModifyAtk(atk, source, target, move) {
			if (move?.type === 'Dragon' || move?.type === 'Psychic') {
				Codes.activate(this, 'latios', source.side.name);
				return this.chainModify(1.2);
			}
		},
		onModifySpAPriority: 5,
		onModifySpA(atk, source, target, move) {
			if (move?.type === 'Dragon' || move?.type === 'Psychic') {
				Codes.activate(this, 'latios', source.side.name);
				return this.chainModify(1.2);
			}
		},
		onStart(pokemon) {
			if (this.turn !== 0) return;
			if (Codes.tryPush(pokemon.m.abilities, 'levitate')) {
				pokemon.addVolatile('ability: Levitate');
			}
		},
	},
	lmfao: {
		name: "LMFAO",
		noCopy: true,
		onModifyMove(move, pokemon, target) {
			if (!move.terrain && !move.weather) return;
			move.selfSwitch = true;
		},
	},
	lowest: {
		name: "LOWEST",
		noCopy: true,
		onStart(pokemon) {
			this.boost({ [Codes.getWorstStat(pokemon)]: 1 }, pokemon);
			pokemon.removeVolatile('lowest');
		},
	},
	misty: {
		name: 'MISTY',
		noCopy: true,
		onStart(pokemon) {
			for (const side of [pokemon.side, pokemon.side.foe]) {
				side.addSideCondition('mist', pokemon, Codes.Format);
			}
		},
		onBasePowerPriority: 6,
		onBasePower(basePower, attacker, defender, move) {
			if (move?.type === 'Water' && attacker.side.sideConditions['mist']) {
				return this.chainModify([4915, 4096]);
			}
			if (move?.type === 'Fairy' && this.field.isTerrain('mistyterrain')) {
				return this.chainModify([4915, 4096]);
			}
		},
	},
	muscle: {
		name: "MUSCLE",
		noCopy: true,
	},
	neuter: {
		name: "NEUTER",
		noCopy: true,
	},
	noclip: {
		name: "NOCLIP",
		noCopy: true,
		onModifyMove(move) {
			move.infiltrates = true;
		},
		// terrain effect implemented in each terrain
		// hazard immunity effect hardcoded in each hazard
	},
	papers: {
		name: "PAPERS",
		noCopy: true,
		// hardcoded in Stealth Rock
	},
	petmod: {
		name: "PETMOD",
		noCopy: true,
	},
	pride: {
		name: "PRIDE",
		noCopy: true,
		onModifyDamage(dmg, source, target, move) {
			if (!source.m.prideBoost) return;
			return this.chainModify(source.m.prideBoost);
		},
	},
	quetta: {
		name: "QUETTA",
		noCopy: true,
		// implemented in the scripts
	},
	quip: {
		name: "QUIP",
		noCopy: true,
		onStart(pokemon) {
			this.actions.useMove('taunt', pokemon);
		},
	},
	return: {
		name: "RETURN",
		noCopy: true,
		onStart(pokemon) {
			if (pokemon.side.pokemonLeft > 3) return;
			this.actions.useMove('revivalblessing', pokemon);
			Codes.disable(this, 'team', pokemon.side);
		},
	},
	rubber: {
		name: "RUBBER",
		noCopy: true,
		onTryHit(target, source, move) {
			if (move?.type === 'Electric') return false;
		},
		onStart(pokemon) {
			pokemon.addVolatile('magiccoat');
		},
		onResidual(pokemon) {
			pokemon.removeVolatile('magiccoat');
		},
	},
	scamp: {
		name: "SCAMP",
		noCopy: true,
	},
	screen: {
		name: "SCREEN",
		noCopy: true,
		onStart(pokemon) {
			let cond;
			const stat = pokemon.getBestStat(true);
			if (stat === "def")	cond = "Reflect";
			if (stat === "spd") cond = 'Light Screen';
			if (cond) {
				pokemon.side.removeSideCondition('reflect');
				pokemon.side.removeSideCondition('lightscreen');
				pokemon.side.addSideCondition(cond, pokemon, Codes.Format);
			};
		},
	},
	shift: {
		name: "SHIFT",
		noCopy: true,
	},
	shower: {
		name: "SHOWER",
		noCopy: true,
	},
	silent: {
		name: "SILENT",
		noCopy: true,
	},
	sleuth: {
		name: "SLEUTH",
		noCopy: true,
		onStart(pokemon) {
			pokemon.addVolatile('foresight', pokemon, Codes.Format);
		},
	},
	spooky: {
		name: "SPOOKY",
		noCopy: true,
		onSourceModifyDamage(relayVar, source, target, move) {
			if (move?.type === 'Dark' || move?.type === 'Ghost') {
				Codes.activate(this, 'spooky', target.side.name);
				return this.chainModify(0.75);
			}
		},
	},
	stone: {
		name: "STONE",
		onStart(pokemon) {
			if (!pokemon.m.codeEffects['stone']) return;
			this.add('-start', pokemon, pokemon.m.codeEffects['stone']);
		},
		onEnd(pokemon) {
			this.add('-end', pokemon, pokemon.m.codeEffects['stone'], '[silent]');
		},
	},
	suivez: {
		name: "SUIVEZ",
		noCopy: true,
		onStart(pokemon) {
			if (!pokemon.m.codeEffects['suivez']) pokemon.m.codeEffects['suivez'] = [];
		},
		onModifyDamage(dmg, source, target, move) {
			if (source.m.codeEffects['suivez'].includes(move?.type)) {
				return this.chainModify(1.2);
			}
		},
		onAfterMoveSecondarySelf(source, target, move) {
			if (move.flags['sound'] && target !== source && !target.isProtected() && target.hurtThisTurn) {
				if (Codes.tryPush(source.m.codeEffects['suivez'], move?.type)) {
					Codes.activate(this, 'suivez', source.side.name, `added ${move?.type} to list`)
				};
			}
		},
	},
	sunny: {
		name: "SUNNY",
		noCopy: true,
		onStart(pokemon) {
			if (!Codes.tryPush(pokemon.m.abilities, 'drought')) return;
			pokemon.addVolatile('ability: Drought');
			Codes.disable(this, 'team', pokemon.side);
		},
	},
	survey: {
		name: "SURVEY",
		noCopy: true,
		onStart(pokemon) {
			const name = Utils.escapeHTML(pokemon.species.name);
			const item = pokemon.set.item ? this.dex.items.get(pokemon.set.item).name : `No Item${pokemon.m.codes.team === 'quetta' ? ' (Removed by QUETTA)' : ''}`;
			const moves = pokemon.set.moves
				.map(m => `- ${this.dex.moves.get(m).name}`)
				.join('<br />');

			this.add('html', `<div class="infobox"><details><summary>Set for ${name}:</summary>Item: ${item}<br />Moves:<br />${moves}</details></div>`);
		},
	},
	tackle: {
		name: "TACKLE",
		noCopy: true,
		onAnySwitchIn(pokemon) {
			if (!pokemon.hp || pokemon.fainted) return;
			this.actions.useMove('Tackle', pokemon);
		},
	},
	tracks: {
		name: "TRACKS",
		noCopy: true,
		onAnyAccuracy(accuracy, target, source, move) {
			return true;
		},
	},
	ubers: {
		name: "UBERS",
		noCopy: true,
		// coded in the validator
	},
	victor: {
		name: "VICTOR",
		noCopy: true,
		onStart(pokemon) {
			if (pokemon.m.codeEffects['victor']) return;
			pokemon.moveSlots.push({
				id: 'vcreate' as ID,
				move: 'V-Create',
				pp: 1,
				maxpp: 1,
				target: 'normal',
				disabled: false,
				used: false,
				virtual: true,
			});
		},
		onAfterMove(source, target, move) {
			if (move.id !== 'vcreate') return;
			for (const p of source.side.pokemon) {
				p.m.codeEffects['victor'] = true;
			}
			source.moveSlots.slice(0, source.moveSlots.length - 1);
		},
		onSourceModifyAccuracy(accuracy) {
			if (typeof accuracy === 'number') return accuracy * 1.1;
		},
	},
	voodoo: {
		name: "VOODOO",
		noCopy: true,
		onStart(pokemon) {
			if (!pokemon.baseMoveSlots.map(m => m.id).includes('curse' as ID)) return;
			if (pokemon.hasType('Ghost')) return;
			if (!pokemon.addType('Ghost')) return;
			this.add('-start', pokemon, 'typeadd', 'Ghost', '[from] code: VOODOO');
			for (const m of ['hex', 'shadowsneak']) {
				const move = this.dex.moves.get(m);
				pokemon.moveSlots.push({
					move: move.name,
					id: move.id,
					pp: 5,
					maxpp: 5,
					target: move.target,
					disabled: false,
					disabledSource: '',
					used: false,
				});
			}
		},
	},
	walker: {
		name: "WALKER",
		noCopy: true,
	},
	wizard: {
		name: "WIZARD",
		noCopy: true,
	},
	zekrom: {
		name: "ZEKROM",
		noCopy: true,
		onStart(pokemon) {
			pokemon.formeChange('Zekrom', Codes.Format, true);
			pokemon.baseTypes = ['Dragon', 'Electric'];
			pokemon.m.moddedTypes = Codes.calculateTypes(pokemon);
			pokemon.types = pokemon.m.moddedTypes || pokemon.types;
			Codes.disable(this, 'team', pokemon.side);
		}
	},
	yoink: {
		name: "YOINK",
		noCopy: true,
		onAfterHit(target, source, move) {
			if (!target || target === source || target.isAlly(source)) return;
			if (source.item || source.volatiles['gem']) return;
			const yourItem = target.takeItem(source);
			if (!yourItem) return;
			if (!this.singleEvent('TakeItem', yourItem, target.itemState, source, target, move, yourItem) ||
				!source.setItem(yourItem)) {
				target.item = yourItem.id;
				return;
			}
			Codes.activate(this, 'yoink', source.side.name, `stole ${yourItem.name} from ${target.name}`);
			this.add('-enditem', target, yourItem, '[silent]', '[from] code: YOINK', `[of] ${source}`);
			this.add('-item', source, yourItem, '[from] code: YOINK', `[of] ${target}`);
		},
	},
	zigzag: {
		name: "ZIGZAG",
		noCopy: true,
		onBeforeMove(source, target, move) {
			if (source.newlySwitched || !source.lastMoveUsed) return;
			if (move.id === source.lastMoveUsed.id) {
				if (source.m.codeEffects['zigzag'] === 'false') return;
				source.m.codeEffects['zigzag'] = false;
				this.debug(`[${source.name}: ZIGZAG] deactivated`);
			} else {
				if (source.m.codeEffects['zigzag'] === 'true') return;
				source.m.codeEffects['zigzag'] = true;
				this.debug(`[${source.name}: ZIGZAG] activated`);
			}
		},
		onSwitchOut(pokemon) {
			pokemon.m.codeEffects['zigzag'] = false;
		},
		onModifyDamage(dmg, source, target, move) {
			if (!source.m.codeEffects['zigzag']) return;
			Codes.activate(this, 'zigzag', source.side.name, `attacking boost`);
			return this.chainModify(1.2);
		},
		onSourceModifyDamage(dmg, source, target, move) {
			if (!source.m.codeEffects['zigzag']) return;
			Codes.activate(this, 'zigzag', source.side.name, `defending boost`);
			return this.chainModify(0.75);
		},
	},
	// #region SET CODES
	alt: {
		name: "ALT",
		noCopy: true,
		effectType: 'Condition',
		onStart(pokemon) {
			this.field.addPseudoWeather('Trick Room', pokemon, Codes.Format);
		},
		onResidual(pokemon) {
			if (pokemon.newlySwitched) return;
			this.field.addPseudoWeather('Trick Room', pokemon, Codes.Format);
		},
		onSwitchOut(pokemon) {
			this.field.removePseudoWeather('Trick Room');
		},
		onFaint(target, source, effect) {
			this.field.removePseudoWeather('Trick Room');
		},
	},
	baby: {
		name: "BABY",
		noCopy: true,
		onBeforeFaint(pokemon, effect) {
			if (effect.effectType !== 'Move') return;
			const target = pokemon.foes()[0];
			if (!target || !target.species.prevo) return;
			// evo chains max at 3 so we don't really need to loop this
			const baby =  Dex.species.get(target.species.prevo).prevo;
			const prevo = baby || target.species.prevo;
			target.formeChange(prevo, this.effect, true);
			target.m.moddedTypes = Codes.calculateTypes(target);
			if (target.m.moddedTypes) target.types = target.m.moddedTypes;
		},
	},
	beat: {
		name: "BEAT",
		noCopy: true,
		onModifyDamage(dmg, source, target, move) {
			if (this.turn % 2 === 1) return;
			Codes.activate(this, 'beat', source);
			return this.chainModify([5461, 4096]);
		},
	},
	buns: {
		name: 'BUNS',
		noCopy: true,
		onModifyMove(move, pokemon) {
			this.effectState.logStart = this.log.length;
		},
		onAfterMove(pokemon, target, move) {
			const start = this.effectState.logStart;
			if (start === undefined) return;
			delete this.effectState.logStart;
			// there's literally no way to directly read a miss, blunder policy is right in the script
			const missed = this.log.slice(start).some(line => line.startsWith(`|-miss|${pokemon}|`));
			if (!missed) return;
			const stat = pokemon.storedStats.atk >= pokemon.storedStats.spa ? 'atk' : 'spa';
			const boosts=  { atk: 0, spa: 0, accuracy: 1 };
			boosts[stat] = 1;
			this.boost(boosts, pokemon);
		},
	},
	burp: {
		name: "BURP",
		noCopy: true,
	},
	burn: {
		name: "BURN",
		noCopy: true,
		onAfterMoveSecondarySelf(source, target, move) {
			if (move.flags['contact'] && target !== source && !target.isProtected() && target.hurtThisTurn) {
				target.trySetStatus('brn', source, Codes.Format)
			}
		},
	},
	card: {
		name: "CARD",
		noCopy: true,
		onModifyDamage(dmg, source, target, move) {
			if (source.m.codeEffects['card']) return this.chainModify(source.m.codeEffects['card']);
		},
	},
	chip: {
		name: "CHIP",
		noCopy: true,
		onAfterMoveSecondarySelf(source, target, move) {
			if (!target.hp || move.category === 'Status' || target.isAlly(source)) return;
			this.damage(target.maxhp / 16, target, source, this.effect);
		},
	},
	claw: {
		name: "CLAW",
		noCopy: true,
		onBasePowerPriority: 21,
		onBasePower(basePower, attacker, defender, move) {
			if (move.flags['contact']) {
				return this.chainModify(1.3);
			}
		},
	},
	coal: {
		name: "COAL",
		noCopy: true,
		onAfterMoveSecondarySelf(source, target, move) {
			if (move.flags['contact'] && target !== source && !target.isProtected() && target.hurtThisTurn) {
				target.addVolatile('tarshot', source, Codes.Format);
			}
		},
	},
	debt: {
		name: "DEBT",
		noCopy: true,
	},
	dmax: {
		name: "DMAX",
		noCopy: true,
		onStart(pokemon) {
			pokemon.addVolatile('dynamax', pokemon, Codes.Format);
		},
		onResidual(pokemon) {
			if (pokemon.activeMoveActions > 1) {
				pokemon.removeVolatile('dynamax');
				pokemon.removeVolatile('dmax');
			}
		},
	},
	eels: {
		name: "EELS",
		noCopy: true,
	},
	eggs: {
		name: "EGGS",
		noCopy: true,
	},
	evil: {
		name: "EVIL",
		noCopy: true,
		onModifyMove(move, pokemon, target) {
			if (move.id === pokemon.getMoveSlot(0)?.id) {
				move.type = 'Dark';
			};
		},
		onBasePower(bp, source, target, move) {
			if (move.id === source.getMoveSlot(0)?.id) {
				Codes.activate(this, 'star', source, `new BP: ${bp * 1.2}`);
				return bp * 1.2;
			};
		},
	},
	fam: {
		name: "FAM",
		noCopy: true,
	},
	fast: {
		name: "FAST",
		noCopy: true,
		onStart(pokemon) {
			this.boost({ spe: 1 }, pokemon, pokemon, Codes.Format, false, true);
			Codes.disable(this, 'set', null, pokemon);
		},
	},
	fat: {
		name: "FAT",
		noCopy: true,
		onModifyWeightPriority: 1,
		onModifyWeight(weighthg) {
			return weighthg * 4;
		},
		onModifyTypePriority: -1,
		onModifyType(move, pokemon) {
			if (move.id === 'heavyslam') move.type = pokemon.getTypes()[0];
		},
	},
	fest: {
		name: "FEST",
		noCopy: true,
	},
	fire: {
		name: "FIRE",
		noCopy: true,
		onModifyMove(move, pokemon, target) {
			if (move.id === pokemon.getMoveSlot(0)?.id) {
				move.type = 'Fire';
			};
		},
		onBasePower(bp, source, target, move) {
			if (move.id === source.getMoveSlot(0)?.id) {
				Codes.activate(this, 'fire', source, `new BP: ${bp * 1.2}`);
				return bp * 1.2;
			};
		},
	},
	fish: {
		name: "FISH",
		noCopy: true,
	},
	fist: {
		name: "FIST",
		noCopy: true,
		onModifyMove(move, pokemon, target) {
			if (move.flags['punch']) {
				delete move.flags['contact'];
			}
		},
		onBasePower(basePower, attacker, defender, move) {
			if (move.flags['punch']) {
				Codes.activate(this, 'fist', attacker);
				return this.chainModify(1.3);
			}
		},
	},
	gatr: {
		name: "GATR",
		noCopy: true,
	},
	gene: {
		name: "GENE",
		noCopy: true,
		onStart(pokemon) {
			if (pokemon.item) return;
			this.boost({ 'atk': 2 }, pokemon, pokemon, Codes.Format, false, true);
			pokemon.addVolatile('confusion', null, Codes.Format);
		},
	},
	go: {
		name: "GO",
		noCopy: true,
		onModifyPriority(priority, source, target, move) {
			if (move.category === 'Status') return;
			Codes.activate(this, 'go', source);
			return priority + 2;
		},
		onAfterMoveSecondarySelf(source, target, move) {
			this.add('-message', 'Coins were scattered everywhere!');
		},
	},
	gold: {
		name: "GOLD",
		noCopy: true,
	},
	hail: {
		name: "HAIL",
		noCopy: true,
		onSwitchIn(pokemon) {
			if (!pokemon.hp || pokemon.fainted) return;
			this.actions.useMove('Hail', pokemon);
		},
	},
	haze: {
		name: "HAZE",
		noCopy: true,
		onStart(pokemon) {
			this.actions.useMove('haze', pokemon);
		},
	},
	heal: {
		name: "HEAL",
		noCopy: true,
		onStart(pokemon) {
			this.actions.useMove('healbell', pokemon);
		},
	},
	juke: {
		name: "JUKE",
		noCopy: true,
		onSourceImmunity(type, pokemon) {
			Codes.disable(this, 'set', null, pokemon);
			return true;
		},
	},
	king: {
		name: "KING",
		noCopy: true,
	},
	larp: {
		name: "LARP",
		noCopy: true,
		onDamagingHit(damage, target, source, move) {
			const noCopy = ['comeuppance', 'counter', 'doomdesire', 'fakeout', 'futuresight', 'lastresort',
				'metalburst', 'mirrorcoat', 'skydrop', 'suckerpunch', 'thunderclap', 'upperhand'];
			if (!target.hp || !source.hp || !move ||
				move.isZOrMaxPowered || noCopy.includes(move.id)) return;

			this.actions.useMove(move, target);
			target.removeVolatile('larp');
		},
	},
	lazy: {
		name: "LAZY",
		noCopy: true,
		onFoeTrapPokemon(pokemon) {
			if (pokemon.volatiles['yawn']) pokemon.tryTrap(true);
		},
	},
	less: {
		name: "LESS",
		noCopy: true,
		onModifyDamage(dmg, source, target, move) {
			if (source.side.pokemonLeft >= target.side.pokemonLeft) return;
			Codes.activate(this, 'less', source);
			return this.chainModify(1.2);
		},
	},
	lets: {
		name: "LETS",
		noCopy: true,
	},
	life: {
		name: "LIFE",
		noCopy: true,
		onAfterMoveSecondarySelf(pokemon, target, move) {
			if (!pokemon.hp || move.category === 'Status') return;
			const heal = Math.trunc(pokemon.maxhp / 8);
			Codes.activate(this, 'life', pokemon, `healing ${heal}`);
			this.heal(heal, pokemon, pokemon, this.effect);
		},
	},
	luck: {
		name: "LUCK",
		noCopy: true,
		onModifyCritRatio(critRatio, source, target, move) {
			return critRatio + 2;
		},
		onModifyMovePriority: 5,
		onModifyMove(move, pokemon, target) {
			if (move.secondary?.chance) {
				return move.secondary.chance = move.secondary.chance * 2;
			};
			if (move.secondaries) {
				for (const s of move.secondaries) {
					if (s.chance) s.chance = s.chance * 2;
				}
			};
		},
	},
	mega: {
		name: "MEGA",
		noCopy: true,
		onStart(pokemon) {
			if (!pokemon.species.otherFormes) return;
			const megas = pokemon.species.otherFormes
				.map(f => Dex.species.get(f))
				.filter(m => m.forme.startsWith('Mega'));
			const preferMegaX = pokemon.getNature().plus === 'atk';
			const mega =
				(preferMegaX && megas.find(s => s.forme === 'Mega-X')) ||
				megas.find(s => s.forme === 'Mega-Y') ||
				megas.find(s => s.forme === 'Mega');
			if (mega) {
				pokemon.formeChange(mega.id, this.effect, true);
			};
		},
	},
	monk: {
		name: "MONK",
		noCopy: true,
	},
	nuke: {
		name: "NUKE",
		noCopy: true,
		onBeforeFaint(pokemon, effect) {
			pokemon.boosts.atk = -2;
			this.actions.useMove('explosion', pokemon);
		},
	},
	okay: {
		name: "OKAY",
		noCopy: true,
		onImmunity(type, pokemon) {
			return false;
		},
		onSourceImmunity(type, pokemon) {
			return false;
		},
		onEffectiveness(effectiveness, target, type, move) {
			return 0;
		},
		onSourceEffectiveness(effectiveness, target, type, move) {
			return 0;
		},
	},
	paid: {
		name: "PAID",
		noCopy: true,
	},
	pawn: {
		name: "PAWN",
		noCopy: true,
		// effect implemented in moves.ts
	},
	pika: {
		name: "PIKA",
		noCopy: true,
	},
	pulp: {
		name: "PULP",
		noCopy: true,
		onAfterMoveSecondarySelf(source, target, move) {
			if (!source.hp || !source.item) return;
			const item = this.dex.items.get(source.item);
			if (!item.isBerry || !item.onEat) return;
			item.onEat.call(this, source);
		},
	},
	qa: {
		name: "QA",
		noCopy: true,
		onStart(pokemon) {
			let i = 2;
			let skip;
			while (i > 0) {
				const move = this.dex.moves.get(this.sample(pokemon.m.codeEffects['qa']));
				if (move.id === skip) continue;
				pokemon.moveSlots[pokemon.moveSlots.length] = {
					move: move.name,
					id: move.id,
					pp: 1,
					maxpp: 1,
					target: move.target,
					disabled: false,
					disabledSource: '',
					used: false,
				}
				skip = move.id;
				i--;
			}
		},
		onResidual(pokemon) {
			if (!pokemon.hp) return;

			let i = 2;
			let skip;
			while (i > 0) {
				const move = this.dex.moves.get(this.sample(pokemon.m.codeEffects['qa']));
				if (move.id === skip) continue;
				pokemon.moveSlots[pokemon.moveSlots.length - i] = {
					move: move.name,
					id: move.id,
					pp: 1,
					maxpp: 1,
					target: move.target,
					disabled: false,
					disabledSource: '',
					used: false,
				}
				skip = move.id;
				i--;
			}
		},
	},
	rest: {
		name: "REST",
		noCopy: true,
	},
	rise: {
		name: "RISE",
		noCopy: true,
		onSourceAfterFaint(length, target, source, effect) {
			if (effect?.effectType === 'Move') {
				const bestStat = source.getBestStat(true, true);
				this.boost({ [bestStat]: length }, source);
			}
		},
	},
	rock: {
		name: "ROCK",
		noCopy: true,
		onImmunity(type) {
			if (type === 'sandstorm') return false;
		},
		onModifySpD(spd, pokemon) {
			if (this.field.isWeather('sandstorm')) {
				Codes.activate(this, 'rock', pokemon);
				return this.chainModify(1.5);
			}
		},
	},
	sick: {
		name: "SICK",
		noCopy: true,
		onModifyMove(move) {
			if (!move.flags['contact']) return;
			if (!move.secondaries) move.secondaries = [];
			const canAlreadyPoison = move.secondaries.some(
				secondary => secondary.status === 'psn' || secondary.status === 'tox'
			);
			move.secondaries.push({
				chance: 20,
				status: canAlreadyPoison ? 'tox' : 'psn',
			});
			this.debug(`[SICK] secondaries: ${move.secondaries.join(', ')}`)
		},
	},
	sips: {
		name: "SIPS",
		noCopy: true,
		onTryHit(target, source, move) {
			if (target !== source && move?.type === 'Water') {
				this.add('-immune', target, '[from] code: SIPS');
				return null;
			}
		},
	},
	ski: {
		name: "SKI",
		noCopy: true,
		onAfterMoveSecondarySelf(source, target, move) {
			if (!move || move.category === 'Status' || !target ||
				target === source || target.isAlly(source)) return;
			this.field.setWeather('snowscape', source, Codes.Format);
		},
	},
	spin: {
  		name: "SPIN",
  		noCopy: true,
	},
	stab: {
		name: 'STAB',
		onModifyDamage(dmg, source, target, move) {
			if (move.forceSTAB || source.hasType(move?.type)) {
				Codes.activate(this, 'stab', source);
				return this.chainModify(1.2);
			}
		},
	},
	star: {
		name: "STAR",
		noCopy: true,
		onModifyMove(move, pokemon, target) {
			if (move.id === pokemon.getMoveSlot(0)?.id) {
				move.type = 'Fairy';
			};
		},
		onBasePower(bp, source, target, move) {
			if (move.id === source.getMoveSlot(0)?.id) {
				Codes.activate(this, 'star', source, `new BP: ${bp * 1.2}`);
				return bp * 1.2;
			};
		},
	},
	swap: {
		name: "SWAP",
		noCopy: true,
		onStart(pokemon) {
			this.actions.useMove('trick', pokemon, { sourceEffect: Codes.Format });
		}
	},
	tear: {
		name: "TEAR",
		noCopy: true,
		onStart(pokemon) {
			let activated = false;
			for (const target of pokemon.adjacentFoes()) {
				if (!activated) {
					activated = true;
				}
				const stat = this.sample(['atk', 'def', 'spa', 'spd', 'spe', 'accuracy', 'evasion']);
				this.boost({ [stat]: -1 }, target, pokemon, Codes.Format);
			}
		},
	},
	tier: {
		name: "TIER",
		noCopy: true,
		onModifyDamage(dmg, source, target, move) {
			return this.chainModify(source.m.codeEffects['tier'] || 1.1);
		},
	},
	trap: {
		name: "TRAP",
		noCopy: true,
		onAfterMoveSecondarySelf(source, target, move) {
			if (!target || target === source || target.fainted) return;
			if (target.addVolatile('trapped', source, move, 'trapper')) {
				Codes.activate(this, 'trap', source);
			}
		},
	},
	trek: {
		name: "TREK",
		noCopy: true,
	},
	true: {
		name: "TRUE",
		noCopy: true,
		onModifyMove(move, pokemon, target) {
			const normalPrimary = pokemon.getTypes(false, true)[0];
			if (move?.type === 'Normal' && normalPrimary !== 'Normal') {
				move.type = normalPrimary;
			}
		},
	},
	tune: {
		name: "TUNE",
		noCopy: true,
		onSourceDamagingHit(damage, target, source, move) {
			for (const pokemon of this.getAllActive()) {
				pokemon.addVolatile('perishsong', target, Codes.Format);
				this.add('-start', pokemon, 'perish3', '[silent]');
			}
		},
	},
	vine: {
		name: "VINE",
		noCopy: true,
		onModifyMovePriority: -1,
		onModifyMove(move, pokemon, target) {
			if (move.id !== 'vinewhip') return;
			move.basePower = 90;
			if (pokemon.getStat('spa') > pokemon.getStat('atk')) {
				move.category = 'Special';
			}
			Codes.activate(this, 'vine', pokemon, `move category: ${move.category}`);
		},
	},
	volt: {
		name: "VOLT",
		noCopy: true,
		onBasePower(basePower, attacker, defender, move) {
			if (move?.type === 'Electric') {
				Codes.activate(this, 'volt', attacker);
				return this.chainModify(1.1);
			}
		},
	},
	warp: {
		name: "WARP",
		noCopy: true,
		onModifyMove(move) {
			move.ignoreImmunity = true;
		},
		onFoeEffectiveness(typeMod, target, type, move) {
			// The effectiveness of Freeze Dry on Water isn't reverted
			if (move?.id === 'freezedry' && type === 'Water') return;
			if (move && !this.dex.getImmunity(move, type)) return 1;
			// Ignore normal effectiveness, prevents bug with Tera Shell
			if (typeMod) return -typeMod;
		},
	},
	waxy: {
		name: "WAXY",
		noCopy: true,
		onResidual(target, source, effect) {
			this.actions.useMove('Wish', target);
		},
	},
	what: {
		name: "WHAT",
		noCopy: true,
		onSourceTryAddVolatile(status, target, source, sourceEffect) {
			if (status.id === 'mustrecharge') return false;
		},
		onModifyMove(move, pokemon, target) {
			const spa = pokemon.getStat('spa', false, true);
			const atk = pokemon.getStat('atk', false, true);
			if (atk > spa && move.category === 'Special') {
				Codes.activate(this, 'what', pokemon, "Atk used in place of SpA");
				move.category = 'Physical';
			} else if (spa > atk && move.category === 'Physical') {
				Codes.activate(this, 'what', pokemon, "SpA used in place of Atk");
				move.category = 'Special';
			}
		}
	},
	wimp: {
		name: "WIMP",
		noCopy: true,
		onEmergencyExit(hp, target) {
			if (!this.canSwitch(target.side) || target.forceSwitchFlag || target.switchFlag) return;
			target.switchFlag = true;
		},
	},
	wind: {
		name: "WIND",
		noCopy: true,
		onResidual(pokemon) {
			if (pokemon.activeMoveActions > 1) return;
			pokemon.side.addSideCondition('Tailwind', pokemon, Codes.Format);
		},
	},
	x: {
		name: "X",
		noCopy: true,
		onStart(pokemon) {
			// this already ran
			if (pokemon.baseMoveSlots.length > 1) return;

			const MOVE_REPLACE: { [k: string]: string[] } = {
				bug: ['firstimpression', 'bugbuzz', 'stickyweb'],
				dark: ['knockoff', 'darkpulse', 'taunt'],
				dragon: ['dragonclaw', 'dragonpulse', 'dragontail'],
				electric: ['thunderpunch', 'thunderbolt', 'thunderwave'],
				fairy: ['playrough', 'moonblast', 'charm'],
				fighting: ['brickbreak', 'aurasphere', 'detect'],
				fire: ['firepunch', 'flamethrower', 'willowisp'],
				flying: ['acrobatics', 'airslash', 'tailwind'],
				ghost: ['shadowclaw', 'shadowball', 'curse'],
				grass: ['leafblade', 'energyball', 'synthesis'],
				ground: ['earthquake', 'earthpower', 'shoreup'],
				ice: ['icepunch', 'icebeam', 'icywind'],
				poison: ['poisonjab', 'sludgebomb', 'toxic'],
				psychic: ['zenheadbutt', 'psychic', 'wish'],
				rock: ['rockslide', 'powergem', 'stealthrock'],
				steel: ['ironhead', 'flashcannon', 'irondefense'],
				water: ['waterfall', 'surf', 'aquaring'],
			};

			if (!pokemon.foes().length) return;
			const foe = this.sample(pokemon.foes());

			const weaknesses = Object.keys(MOVE_REPLACE).filter(type => {
				const typeName = this.dex.types.get(type).name;
				return this.dex.getImmunity(typeName, foe) && this.dex.getEffectiveness(typeName, foe) > 0;
			});
			if (!weaknesses.length) return;
			const TYPE = this.sample(weaknesses);

			for (const moveid of MOVE_REPLACE[TYPE]) {
				const move = this.dex.moves.get(moveid);
				pokemon.moveSlots[pokemon.moveSlots.length] =
				pokemon.baseMoveSlots[pokemon.baseMoveSlots.length] =
					{
						move: move.name,
						id: move.id,
						pp: this.calculatePP(move),
						maxpp: this.calculatePP(move),
						target: move.target,
						disabled: false,
						disabledSource: '',
						used: false,
					}
			};
			this.debug(`[${pokemon.name}: X]: Added moves from the ${TYPE} type` +
				`(${MOVE_REPLACE[TYPE]
					.map(m => this.dex.moves.get(m).name)
					.join(', ')
				})`);
		},
	},
};
