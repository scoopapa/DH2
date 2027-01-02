import { Teams } from "../../../sim";
import {Pokemon} from '../../../sim/pokemon';
import {Dex} from '../../../sim/dex';

const BONUS_ABILITY_CODES: { [k: IDEntry]: string } = {
	// team
	'cobras': 'corrosion',
	'coven': 'magicguard',
	'espeon': 'synchronize',
	'exequy': 'supremeoverlord',
	'fluffy': 'fluffy',
	'neuter': 'neutralizinggas',
	'silent': 'soundproof',
	// set
	'debt': 'neutralizinggas',
	'eels': 'eelevate',
	'fam': 'parentalbond',
	'gatr': 'sheerforce',
	'gold': 'goodasgold',
	'king': 'supremeoverlord',
	'lets': 'levitate',
	'monk': 'gorillatactics',
	'ski': 'slushrush',
	'volt': 'teravolt',
}
const BONUS_MOVE_CODES: { [k: IDEntry]: string[] } = {
	// team
	'coven':  ['mysticalfire'],
	'cowboy': ['milkdrink'],
	'wizard': ['magiccoat', 'magicpowder', 'magicroom'],
	// set
	'burp': ['stockpile', 'spitup', 'swallow', 'belch'],
	'eggs': ['softboiled'],
	'fat':  ['heavyslam'],
	'fest': ['celebrate'],
	'king': ['kingsshield'],
	'paid': ['makeitrain'],
	'pawn': ['revivalblessing'],
	'pika': ['volttackle'],
	'spin': ['rapidspin'],
	'rest': ['rest'],
	'trek': ['trailblaze'],
	'vine': ['vinewhip'],
}
const BONUS_POKEMON_CODES: { [k: IDEntry]: PokemonSet } = {
	'apples': {
		name: "Appletunfans Child",
		species: 'Appletun',
		item: 'Leftovers',
		ability: 'Parental Bond',
		moves: [
			'Apple Acid',
			'Dragon Pulse',
			'Leech Seed',
			'Recover',
		],
		nature: 'Bold',
		gender: 'M',
		evs: { hp: 248, atk: 0, def: 252, spa: 0, spd: 8, spe: 0 },
		ivs: { hp: 31, atk: 0, def: 31, spa: 31, spd: 31, spe: 31 },
		level: 100,
	},
	'bugsy': {
		name: "Bugsy's Ledian",
		species: "Ledian",
		item: 'Life Orb',
		ability: 'Iron Fist',
		moves: [
			'U-turn',
			'Drain Punch',
			'Ice Punch',
			'Thunder Punch',
		],
		nature: 'Jolly',
		gender: 'M',
		evs: { hp: 0, atk: 252, def: 0, spa: 0, spd: 4, spe: 252 },
		ivs: { hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 },
		level: 100,
	},
	'pride': {
		name: "Pyroar-Midga",
		species: "Pyroar-Mega",
		item: 'Charcoal',
		ability: 'Fire Mane',
		moves: [
			'Fire Lash',
			'Fire Blast',
			'Hyper Voice',
			'Work Up',
		],
		nature: 'Naive',
		gender: 'N',
		evs: { hp: 0, atk: 128, def: 0, spa: 128, spd: 0, spe: 252 },
		ivs: { hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 },
		level: 100,
	},
	'petmod': {
		name: "John Pet Mod",
		species: 'Sableye',
		item: 'Sablenite',
		ability: 'Prankster',
		moves: [
			'Foul Play',
			'Will-O-Wisp',
			'Recover',
			'Fake Out',
		],
		nature: 'Impish',
		gender: 'M',
		evs: { hp: 248, atk: 0, def: 252, spa: 0, spd: 8, spe: 0 },
		ivs: { hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 },
		level: 100,
	},
	'walker': {
		name: "he walk",
		species: 'Furret',
		item: 'Choice Scarf',
		ability: 'Frisk',
		moves: [
			'Trick',
			'Knock Off',
			'Tidy Up',
			'Facade',
		],
		nature: 'Jolly',
		gender: 'M',
		evs: { hp: 0, atk: 252, def: 0, spa: 0, spd: 4, spe: 252 },
		ivs: { hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 },
		level: 100,
	},
}
const BONUS_TYPE_CODES: { [c: IDEntry]: string } = {
	// set
	'fish': 'Water',
	'paid': 'Steel',
	// team
	'cobras': 'Poison',
	'espeon': 'Psychic',
	'spooky': 'Ghost',
};
const PRIMARY_TYPE_CODES: { [c: IDEntry]: string } = {
	// set
	'evil': 'Dark',
	'fire': 'Fire',
	'star': 'Fairy',
	// team
};
const CUSTOM_TYPES: { [c: IDEntry]: string[] } = {
	'ledian': ['Bug', 'Fighting'],
}

// #region Module
export namespace Codes {
	export const Format = Dex.formats.get('gen9natdexcheatcodes');

	export interface CodeDetails {
		id: ID,
		name: string,
		desc: string,
		type: 'set' | 'team',
		behavior?: 'pokemon' | 'ability' | 'move' | 'unique',
		effectDetails?: string,
		banlist?: string[],
	}

	export const CodeInfo: { [code: string]: CodeDetails } = require('./codes-info.json');

	/** A code (with an otherwise invisible effect) triggered. */
	export function activate(
		b: Battle,
		code: CodeDetails | string,
		holder: Pokemon | string,
		message?: string
	) {
		const msg = typeof holder === 'string' ?
			`${holder}'s team` :
			`${holder.side.name}'s ${holder}'s set`;

		if (typeof code === 'string') code = CodeInfo[code];

		b.debug(`${msg} code ` +
			`${code.name} activated${message ? ` (${message})` : ''}`);
	}

	/** Rebuild a Pokemon's types from codes that modify them. */
	export function calculateTypes(p: Pokemon) {
		const originalTypes = p.battle.dex.species.get(p.species.name).types;
		let types: string[] = [...p.species.types];

		const s = p.m.codes?.set;
		const t = p.m.codes?.team;
		const e: string[] = p.m.codes?.effect || [];

		if (s || t || e.length) {
			if (p.m.codeGenerated && CUSTOM_TYPES[p.species.id]) {
				types = [...CUSTOM_TYPES[p.species.id]];
			} else {
				for (const c of [s, t, ...e]) {
					if (PRIMARY_TYPE_CODES[c]) {
						const type2 = types[1];
						types = [PRIMARY_TYPE_CODES[c]];
						if (type2) tryPush(types, type2);
					}
					if (BONUS_TYPE_CODES[c]) {
						tryPush(types, BONUS_TYPE_CODES[c]);
					}
				}
			}
		}
		// did the types even change? don't return types if so
		const unchanged = originalTypes.length === types.length && originalTypes.every((type, i) => type === types[i]);
		p.m.moddedTypes = unchanged ? null : types;
		return p.m.moddedTypes;
	}

	/** Initializes the properties for Cheat Codes. */
	export function init(p: Pokemon, fromCode?: true) {
		const inherit = fromCode ? p.side.pokemon[0].m : null;
		if (fromCode) p.m.codeGenerated = true;
		p.m.codes = {
			'set': null,
			'team': inherit ? `${inherit.codes.team}` : null,
			'effect': inherit ? [...inherit.codes.effect] : [],
		}
		p.m.abilities = [];
		p.m.codeEffects = inherit ? {...inherit.codeEffects} : {};
		p.m.codeShown = false;
		return true;
	}

	/** Disable a set or team code */
	export function disable(b: Battle, type: 'set' | 'team', s?: Side | null, p?: Pokemon) {
		switch (type) {
			case 'team':
				if (!s) throw new Error(`'team' Codes.disable passed no Side`);
				b.debug(`${s.name}'s team code '${s.pokemon[0].m.codes.team}' cleared`);
				for (const p of s.pokemon) {
					if (p.volatiles[p.m.codes.team]) p.removeVolatile(p.m.codes.team);
					delete p.m.codes.team;
				};
				break;
			case 'set':
				if (!p) throw new Error(`'set' Codes.disable passed no Pokemon`);
				b.debug(`${p.name}'s set code '${p.m.codes.set}' cleared`);
				if (p.volatiles[p.m.codes.set]) p.removeVolatile(p.m.codes.set);
				delete p.m.codes.set;
				break;
			default:
				throw new Error(`Invalid code type passed to Codes.disable: ${type}`);
		}
	}

	export function get(type: 'set' | 'team' | 'all'): string[] {
		const all = type === 'all';
		if (!(type === 'set' || type === 'team' || all)) throw new Error(`invalid type ${type} passed to Codes.get`);
		if (all) return Object.keys(CodeInfo);
		return Object.keys(CodeInfo).filter(id => CodeInfo[id].type === type);
	}

	/** pokemon.getBestStat() but its the worst stat */
	export function getWorstStat(p: Pokemon) {
		let statName: StatIDExceptHP = 'atk';
		let worstStat = 8192;
		const stats: StatIDExceptHP[] = ['atk', 'def', 'spa', 'spd', 'spe'];
		for (const i of stats) {
			if (p.getStat(i, false, true) < worstStat) {
				statName = i;
				worstStat = p.getStat(i, false, true);
			}
		}
		return statName;
	}

	/** Adds a value to an array, only if the array does not already have the string. */
	export function tryPush(target: string[], value: string) {
		if (!target || !value || target.includes(value)) return false;
		target.push(value);
		return true;
	}
}

/** Prevents duplicated moves/abilities/species based on codes and brought team, and enforces code banlist. */
export function validateCCTeam(team: PokemonSet[], dex: ModdedDex): string[] {
	const problems: string[] = [];
	// const usedCodes: { [code: string]: string } = {};

	const maybeTeamCode = team.map(set => dex.toID(set.species).charAt(0)).join('');
	const teamCode = Codes.get('team').includes(maybeTeamCode) ? Codes.CodeInfo[maybeTeamCode] : null;
	const givenSpecies = teamCode ? dex.species.get(BONUS_POKEMON_CODES[teamCode.id]?.species || '') : null;
	const otherMoveEffect: { [k: string]: string[] } = {
		'victor': ['vcreate'],
	};
	let allowUber: boolean | string = teamCode?.id === 'ubers';

	for (const set of team) {
		const name = set.name !== set.species ? `${set.name} (${set.species})` : `${set.species}`;
		const species = dex.species.get(set.species);
		// UBERS check
		if (
			(!species.isNonstandard && species.natDexTier === 'Uber') ||
			(species.isNonstandard && species.tier === 'Uber')
		) {
			if (!allowUber) {
				// they don't have the code at all
				problems.push(`${name} is tagged ND Uber, which is banned.`);
			} else {
				if (typeof allowUber === 'string') {
					// they have the code, but it was used
					problems.push(`${name} is tagged ND Uber, which is banned.`);
					problems.push(`(You have the team code UBERS, but you already have an Uber ${allowUber}.)`);
				} else if (Codes.CodeInfo['ubers'].banlist?.includes(Dex.toID(Dex.species.get(set.species).baseSpecies))) {
					// the mon is banned from the code
					problems.push(`${name} is is tagged ND Uber, which is banned.`);
					problems.push(`(You have the team code UBERS, but ${name} is banned from using it.)`);
				} else {
					// pass, and log that is used the Uber validation
					allowUber = name;
				}
			}
		}

		const maybeSetCode = set.moves.map(m => dex.toID(m).charAt(0)).join('');
		const setCode = Codes.get('set').includes(maybeSetCode) ? Codes.CodeInfo[maybeSetCode] : null;
		// Pokemon granted by team code
		if (teamCode && givenSpecies?.exists && species.id === givenSpecies.id) {
			problems.push(`${name} is of species ${givenSpecies.name}, which is granted by the team code ${teamCode.name}.`);
		}

		// Effects that don't use the normal method to activate
		if (teamCode) {
			const offending = set.moves.find(m => (otherMoveEffect[teamCode.id] || []).includes(dex.toID(m)));
			if (offending) {
				problems.push(`${name} has ${dex.moves.get(offending).name}, which is granted by the team code ${teamCode.name}.`);
			}
		}
		if (setCode) {
			const banned = setCode.banlist?.includes(Dex.species.get(Dex.species.get(set.species).baseSpecies).id);
			if (banned) {
				problems.push(`${name} is banned from using ${setCode.name}.`);
				problems.push(`(If this code was unintentional, rearrange your moves, which will remove the code.)`);
			};
			/* if (usedCodes[setCode]) {
				problems.push(`${setCode} is used multiple times. (${pokemon.name} and ${usedCodes[setCode]} both have it.)`);
			};
			usedCodes.push({setCode: species.name}); */
		}

		// Moves granted by team or set code
		for (const [type, code] of [['team', teamCode], ['set', setCode]] as const) {
			if (!code) continue;
			if (BONUS_MOVE_CODES[code.id]) {
				for (const givenMove of BONUS_MOVE_CODES[code.id]) {
					const move = dex.moves.get(givenMove);
					if (move.exists && set.moves.some(m => dex.toID(m) === move.id)) {
						problems.push(`${name} has ${move.name}, which is granted by the ${type} code ${code.name}.`);
					}
				}
			}
		}
	}
	return problems;
}

// #region Scripts
export const Scripts: ModdedBattleScriptsData = {
	gen: 9,
	inherit: 'champions',
	actions: {
		canTerastallize() {
			return null;
		}
	}, // Manual Entries
		statModify(baseStats: StatsTable, set: PokemonSet, statName: StatID): number {
		const tr = this.trunc;
		let stat = baseStats[statName];
		if (statName === 'hp') {
			return tr(tr(2 * stat + set.ivs[statName] + tr(set.evs[statName] / 4) + 100) * set.level / 100 + 10);
		}
		stat = tr(tr(2 * stat + set.ivs[statName] + tr(set.evs[statName] / 4)) * set.level / 100 + 5);
		const nature = this.dex.natures.get(set.nature);
		// Natures are calculated with 16-bit truncation.
		// This only affects Eternatus-Eternamax in Pure Hackmons.
		if (nature.plus === statName) {
			stat = this.ruleTable.has('overflowstatmod') ? Math.min(stat, 595) : stat;
			stat = tr(tr(stat * 110, 16) / 100);
		} else if (nature.minus === statName) {
			stat = this.ruleTable.has('overflowstatmod') ? Math.min(stat, 728) : stat;
			stat = tr(tr(stat * 90, 16) / 100);
		}
		return stat;
		},
				runPickTeam() {
			// onTeamPreview handlers are expected to show full teams to all active sides,
			// and send a 'teampreview' request for players to pick their leads / team order.
			this.format.onTeamPreview?.call(this);
			for (const rule of this.ruleTable.keys()) {
				if ('+*-!'.includes(rule.charAt(0))) continue;
				const subFormat = this.dex.formats.get(rule);
				subFormat.onTeamPreview?.call(this);
			}

			if (this.requestState === 'teampreview') {
				return;
			}

			if (this.ruleTable.pickedTeamSize) {
				// There was no onTeamPreview handler (e.g. Team Preview rule missing).
				// Players must still pick their own Pokémon, so we show them privately.
				this.add('clearpoke');
				for (const pokemon of this.getAllPokemon()) {
					// Still need to hide these formes since they change on battle start
					const details = pokemon.details.replace(', shiny', '')
						.replace(/(Zacian|Zamazenta)(?!-Crowned)/g, '$1-*')
						.replace(/(Xerneas)(-[a-zA-Z?-]+)?/g, '$1-*');
					this.addSplit(pokemon.side.id, ['poke', pokemon.side.id, details, '']);
				}
				this.makeRequest('teampreview');
			}
		},
		
	pokemon: { // Manual Entry of Functions Starts
		getUpdatedDetails(level?: number) {
		let name = this.species.name;
		if (['Greninja-Bond', 'Rockruff-Dusk'].includes(name)) name = this.species.baseSpecies;
		if (!level) level = this.level;
		return name + (level === 100 ? '' : `, L${level}`) +
			(this.gender === '' ? '' : `, ${this.gender}`) + (this.set.shiny ? ', shiny' : '');
		},
		updateMaxHp() {
		const newBaseMaxHp = this.battle.statModify(this.species.baseStats, this.set, 'hp');
		if (newBaseMaxHp === this.baseMaxhp) return;
		this.baseMaxhp = newBaseMaxHp;
		const newMaxHP = this.volatiles['dynamax'] ? (2 * this.baseMaxhp) : this.baseMaxhp;
		this.hp = this.hp <= 0 ? 0 : Math.max(1, newMaxHP - (this.maxhp - this.hp));
		this.maxhp = newMaxHP;
		if (this.hp) this.battle.add('-heal', this, this.getHealth, '[silent]');
		},


	// Manual entries end
		ignoringAbility() {
			if (this.battle.gen >= 5 && !this.isActive) return true;

			// Certain Abilities won't activate while Transformed, even if they ordinarily couldn't be suppressed (e.g. Disguise)
			if (this.getAbility().flags['notransform'] && this.transformed) return true;
			if (this.getAbility().flags['cantsuppress']) return false;
			if (this.volatiles['gastroacid']) return true;

			// Check if any active pokemon have the ability Neutralizing Gas
			if (this.hasItem('Ability Shield') || this.m.abilities?.includes('neutralizinggas') ||
				this.ability === ('neutralizinggas' as ID)) return false;
			for (const pokemon of this.battle.getAllActive()) {
				// can't use hasAbility because it would lead to infinite recursion
				if ((pokemon.m.abilities?.includes('neutralizinggas') || pokemon.ability === ('neutralizinggas' as ID)) &&
					!pokemon.volatiles['gastroacid'] && !pokemon.transformed &&
					!pokemon.abilityState.ending && !this.volatiles['commanding']) {
					return true;
				}
			}

			return false;
		},
		hasAbility(ability) {
			if (this.ignoringAbility()) return false;
			if (Array.isArray(ability)) return ability.some(abil => this.hasAbility(abil));
			ability = this.battle.toID(ability);
			return this.ability === ability || !!this.volatiles['ability:' + ability];
		},
		clearVolatile(includeSwitchFlags = true) {
			this.boosts = {
				atk: 0,
				def: 0,
				spa: 0,
				spd: 0,
				spe: 0,
				accuracy: 0,
				evasion: 0,
			};

			this.moveSlots = this.baseMoveSlots.slice();

			this.transformed = false;
			this.ability = this.baseAbility;
			this.hpType = this.baseHpType;
			this.hpPower = this.baseHpPower;
			if (this.canTerastallize === false) this.canTerastallize = this.teraType;
			for (const i in this.volatiles) {
				if (this.volatiles[i].linkedStatus) {
					this.removeLinkedVolatiles(this.volatiles[i].linkedStatus, this.volatiles[i].linkedPokemon);
				}
			}
			if (this.species.name === 'Eternatus-Eternamax' && this.volatiles['dynamax']) {
				this.volatiles = { dynamax: this.volatiles['dynamax'] };
			} else {
				this.volatiles = {};
			}
			if (includeSwitchFlags) {
				this.switchFlag = false;
				this.forceSwitchFlag = false;
			}

			this.lastMove = null;
			if (this.battle.gen === 2) this.lastMoveEncore = null;
			this.lastMoveUsed = null;
			this.moveThisTurn = '';
			this.moveLastTurnResult = undefined;
			this.moveThisTurnResult = undefined;

			this.lastDamage = 0;
			this.attackedBy = [];
			this.hurtThisTurn = null;
			this.newlySwitched = true;
			this.beingCalledBack = false;

			this.volatileStaleness = undefined;

			delete this.abilityState.started;
			delete this.itemState.started;

			this.setSpecies(this.baseSpecies);

			// the modded part: respect edited baseTypes from codes
			if (this.m.moddedTypes) this.types = [...this.m.moddedTypes];
		},
		formeChange(
				this: Pokemon, speciesId: string | Species, source: Effect | null = this.battle.effect,
				isPermanent?: boolean, abilitySlot = '0', message?: string
			) {
				const rawSpecies = this.battle.dex.species.get(speciesId);

				const species = this.setSpecies(rawSpecies, source);
				if (!species) return false;

				if (this.battle.gen <= 2) return true;

				// The species the opponent sees
				const apparentSpecies =
					this.illusion ? this.illusion.species.name : species.baseSpecies;
				if (isPermanent) {
					this.baseSpecies = rawSpecies;
					this.details = this.getUpdatedDetails();
					let details = (this.illusion || this).details;
					if (this.terastallized) details += `, tera:${this.terastallized}`;
					this.battle.add('detailschange', this, details);
					this.updateMaxHp();
					if (!source) {
						// Tera forme
						// Ogerpon/Terapagos text goes here
						this.formeRegression = true;
					} else if (source.effectType === 'Item') {
						this.canTerastallize = null; // National Dex behavior
						if (source.zMove) {
							this.battle.add('-burst', this, apparentSpecies, species.requiredItem);
							this.moveThisTurnResult = true; // Ultra Burst counts as an action for Truant
						} else if (source.isPrimalOrb) {
							if (this.illusion) {
								this.ability = '';
								this.battle.add('-primal', this.illusion, species.requiredItem);
							} else {
								this.battle.add('-primal', this, species.requiredItem);
							}
						} else {
							this.battle.add('-mega', this, apparentSpecies, species.requiredItem);
							this.moveThisTurnResult = true; // Mega Evolution counts as an action for Truant
						}
						this.formeRegression = true;
					} else if (source.effectType === 'Status') {
						// Shaymin-Sky -> Shaymin
						this.battle.add('-formechange', this, species.name, message);
					}
				} else {
					if (source?.effectType === 'Ability') {
						this.battle.add('-formechange', this, species.name, message, `[from] ability: ${source.name}`);
					} else {
						this.battle.add('-formechange', this, this.illusion ? this.illusion.species.name : species.name, message);
					}
				}
				if (isPermanent && (!source || !['disguise', 'iceface'].includes(source.id))) {
					if (this.illusion && source) {
						// Tera forme by Ogerpon or Terapagos breaks the Illusion
						this.ability = ''; // Don't allow Illusion to wear off
					}
					const ability = species.abilities[abilitySlot] || species.abilities['0'];
					// Ogerpon's forme change doesn't override permanent abilities
					if (source || !this.getAbility().flags['cantsuppress']) this.setAbility(ability, null, null, true);
					// However, its ability does reset upon switching out
					this.baseAbility = this.battle.toID(ability);
				}
				if (this.terastallized) {
					this.knownType = true;
					this.apparentType = this.terastallized;
				}

				this.m.moddedTypes = Codes.calculateTypes(this);
				if (this.m.moddedTypes) {
					this.types = this.m.moddedTypes;
					this.battle.add('-start', this, 'typechange', this.getTypes(true, true).join('/'),
						'[silent]', '[from] format: Cheat Codes');
				}

				this.canMegaEvo = this.battle.actions.canMegaEvo(this);

				return true;
			}
	},
	field: {
		suppressingWeather() {
			for (const pokemon of this.battle.getAllActive()) {
				if (pokemon && !pokemon.fainted && !pokemon.ignoringAbility() &&
					(pokemon.getAbility().suppressWeather ||
						pokemon.m.abilities?.some((k: string) => this.battle.dex.abilities.get(k).suppressWeather))) {
					return true;
				}
			}
			return false;
		},
	},

	start() {
		
		// Deserialized games should use restart()
		if (this.deserialized) return;
		// need all players to start
		if (!this.sides.every(side => !!side)) throw new Error(`Missing sides: ${this.sides}`);

		if (this.started) throw new Error(`Battle already started`);

		const format = this.format;
		this.started = true;
		if (this.gameType === 'multi') {
			this.sides[1].foe = this.sides[2]!;
			this.sides[0].foe = this.sides[3]!;
			this.sides[2]!.foe = this.sides[1];
			this.sides[3]!.foe = this.sides[0];
			this.sides[1].allySide = this.sides[3]!;
			this.sides[0].allySide = this.sides[2]!;
			this.sides[2]!.allySide = this.sides[0];
			this.sides[3]!.allySide = this.sides[1];
			// sync side conditions
			this.sides[2]!.sideConditions = this.sides[0].sideConditions;
			this.sides[3]!.sideConditions = this.sides[1].sideConditions;
		} else {
			this.sides[1].foe = this.sides[0];
			this.sides[0].foe = this.sides[1];
			if (this.sides.length > 2) { // ffa
				this.sides[2]!.foe = this.sides[3]!;
				this.sides[3]!.foe = this.sides[2]!;
			}
		}

		this.add('gen', this.gen);

		this.add('tier', format.name);
		if (this.rated) {
			if (this.rated === 'Rated battle') this.rated = true;
			this.add('rated', typeof this.rated === 'string' ? this.rated : '');
		}

		format.onBegin?.call(this);
		for (const rule of this.ruleTable.keys()) {
			if ('+*-!'.includes(rule.charAt(0))) continue;
			const subFormat = this.dex.formats.get(rule);
			subFormat.onBegin?.call(this);
		}

		if (this.sides.some(side => !side.pokemon[0])) {
			throw new Error('Battle not started: A player has an empty team.');
		}

		if (this.debugMode) {
			this.checkEVBalance();
		}

		if (format.customRules) {
			const plural = format.customRules.length === 1 ? '' : 's';
			const open = format.customRules.length <= 5 ? ' open' : '';
			this.add(`raw|<div class="infobox"><details class="readmore"${open}><summary><strong>${format.customRules.length} custom rule${plural}:</strong></summary> ${format.customRules.join(', ')}</details></div>`);
		}

		// #region Codes initializer
		// Prepare codes
		for (const side of this.sides) {
			for (const p of side.pokemon) {
				Codes.init(p);
			}
			const maybeCode = side.pokemon.map(p => p.species.name.charAt(0).toLowerCase()).join('');
			const code = Codes.get('team').includes(maybeCode) ? Codes.CodeInfo[maybeCode] : null;
			if (code) {
				for (const pokemon of side.pokemon) {
					pokemon.m.codes.team = code.id;
				};
				this.add(`raw|<div class="broadcast-blue"><b>${side.name}'s team code: ${code.name}</b></div>`);
				this.hint(`${code.name}: ${code.desc}`);
			} else {
				this.add(`raw|<div class="broadcast-red"><b>${side.name} has no team code.</b></div>`);
			};
			this.debug(`[${side.name} TEAM]: '${maybeCode}' (${code ? '' : 'in'}valid)`);

			for (const pokemon of side.pokemon) {
				const maybeCode = pokemon.moveSlots.map(m => m.id.charAt(0)).join('');
				const code = Codes.get('set').includes(maybeCode) ? Codes.CodeInfo[maybeCode] : null;
				if (code) pokemon.m.codes.set = code.id;
				this.debug(`[${side.name} SET: ${pokemon.species.name}]: '${maybeCode}' (${code ? '' : 'in'}valid)`);
			};
		};

		// Team codes (read from slot 0)
		for (const side of this.sides) {
			const teamCode = side.pokemon[0].m.codes.team;
			const foeTeamCode = side.foe.pokemon[0].m.codes.team;

			// Codes that give you an extra Pokemon
			if (BONUS_POKEMON_CODES[teamCode]) {
				const codePkmn = side.addPokemon(BONUS_POKEMON_CODES[teamCode]);
				if (codePkmn) Codes.init(codePkmn, true);
			}

			if (
				['cobras', 'noclip', 'sleuth', 'survey', 'tracks']
				.includes(foeTeamCode)
			) {
				for (const p of side.pokemon) {
					p.m.codes.effect.push(foeTeamCode);
				}
			}
			switch (foeTeamCode) {
				case 'cobras':
					for (const p of side.pokemon) {
						Codes.tryPush(p.m.abilities, 'corrosion');
					}
					break;
				case 'four':
					const trim = side.pokemon.splice(4, side.pokemon.length - 4);
					// BUGSY breaks without reassigning
					if (teamCode === 'bugsy') side.pokemon[0].m.bugsyStat = trim[0];
					break;
				case 'sleuth':
					const team = side.pokemon.map(pokemon => {
						const set = pokemon.set;
						const newSet: PokemonSet = {
							name: '',
							species: set.species,
							item: pokemon.m.codes.team === 'quetta' ? 'none (removed by QUETTA)' : set.item,
							ability: pokemon.m.codes.set ? `(Code:)` +
								`${Codes.CodeInfo[pokemon.m.codes.set].name}` : 'none',
							moves: set.moves,
							nature: '',
							gender: pokemon.gender,
							evs: null!,
							ivs: null!,
							level: set.level,
						};
						// This is done so the client doesn't flag Zacian/Zamazenta as illusions
						// when they use their signature move
						if ((this.toID(set.species) === 'zacian' && this.toID(set.item) === 'rustedsword') ||
							(this.toID(set.species) === 'zamazenta' && this.toID(set.item) === 'rustedshield')) {
							newSet.species = Dex.species.get(set.species + 'crowned').name;
							const crowned: { [k: string]: string } = {
								'Zacian-Crowned': 'behemothblade', 'Zamazenta-Crowned': 'behemothbash',
							};
							const ironHeadIndex = set.moves.map(this.toID).indexOf('ironhead' as ID);
							if (ironHeadIndex >= 0) {
								newSet.moves[ironHeadIndex] = crowned[newSet.species];
							}
						}
						return newSet;
					});

					this.add('showteam', side.id, Teams.pack(team));
					break;
				case 'survey':
					Codes.disable(this, 'team', side.foe);
					break;
			}

			switch (teamCode) {
				case 'bugsy':
					const ledian = side.pokemon.find(p => p.m.codeGenerated);
					let [atkMon, defMon, spaMon, spdMon, hpSpeMon] = side.pokemon;
					// If FOUR trims side.pokemon[5], we still need to pull the dormant stats
					if (side.pokemon[0].m.bugsyStat) hpSpeMon = side.pokemon[0].m.bugsyStat;
					if (!ledian || !atkMon || !defMon || !spaMon || !spdMon || !hpSpeMon) {
						// well shit
						throw new Error(`BUGSY code team generation failed: One or more Pokemon are missing.`);
					};

					const stats = {
						atk: atkMon.baseStoredStats.atk,
						def: defMon.baseStoredStats.def,
						spa: spaMon.baseStoredStats.spa,
						spd: spdMon.baseStoredStats.spd,
						spe: hpSpeMon.baseStoredStats.spe,
					};

					let stat: StatIDExceptHP;
					for (stat in stats) {
						ledian.baseStoredStats[stat] = stats[stat];
						ledian.storedStats[stat] = stats[stat];
						if (ledian.modifiedStats) ledian.modifiedStats[stat] = stats[stat];
					}
					ledian.speed = ledian.storedStats.spe;

					// split hp since its qUIrkY
					ledian.baseMaxhp = hpSpeMon.baseMaxhp;
					ledian.maxhp = hpSpeMon.baseMaxhp;
					ledian.hp = ledian.maxhp;

					this.debug(`${ledian.side.name}'s ${ledian.name}'s stats: ` +
						[ledian.hp, stats.atk, stats.def, stats.spa, stats.spd, stats.spe].join(', '));

					// clear unneeded storage
					for (const p of side.pokemon) delete p.m.bugsyStat;

					break;
				case 'chroma':
					const colorCounts: {[color: string]: number} = {};
					for (const p of side.pokemon) {
						colorCounts[p.species.color] = (colorCounts[p.species.color] || 0) + 1;
						const sameColor = colorCounts[p.species.color] - 1;
						p.m.codeEffects['chroma'] = 1 + (0.05 * sameColor);
					}
					break;
				case 'god':
					const pokemonToClone = [...side.pokemon];
					for (const poke of pokemonToClone) {
						const forme = poke.species.types[0];
						const arcForme = `Arceus-${forme}`;
						const holdingItem = Dex.items.get(poke.set.item);
						// Plate, or if Arc-Normal, the donor's item, unless a gimmick item
						const item = arcForme !== 'Arceus-Normal' ?
							Dex.species.get(arcForme).requiredItems![0] :
							((holdingItem.zMove || holdingItem.megaStone) ?
							'' : holdingItem.name);

						const arceus: PokemonSet = {
							name: arcForme,
							species: arcForme,
							item,
							ability: 'Multitype',
							moves: [...poke.moves],
							nature: 'Serious',
							gender: 'N',
							evs: { hp: 84, atk: 84, def: 84, spa: 84, spd: 84, spe: 84 },
							ivs: { hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 },
							level: 90,
						};
						if (side.addPokemon(arceus)) {
							Codes.init(side.pokemon[side.pokemon.length - 1], true);
						};
					};
					break;
				case 'gofish':
					const pairs = Object.values(
						side.pokemon.flatMap(pokemon => pokemon.baseSpecies.types)
							.reduce((counts, type) => {
								counts[type] = (counts[type] || 0) + 1;
								return counts;
							}, {} as {[type: string]: number})
						).reduce((sum, count) => sum + Math.floor(count / 2), 0);
					const Gboost = (100 + Math.min((5 * pairs), 20)) / 100;
					this.debug(`[${side.name}: GOFISH] boost: ${Gboost}`)
					for (const p of side.pokemon) {
						p.m.codeEffects['gofish'] = Gboost;
					}
					break;
case 'muscle':
	for (const p of side.pokemon) {
		if (!(p.types?.includes('Fighting') || p.m.moddedTypes?.includes('Fighting'))) continue;
		const abilities = [];
		for (const a of Object.values(p.species.abilities)) {
			if (p.hasAbility(a)) continue;
			if (Codes.tryPush(p.m.abilities, a)) abilities.push(a);
		}
		this.debug(`[${side.name}: MUSCLE] added ${abilities.join(', ')} to ${p.species.name}`);
	}
	break;

				case 'pride':
					const pyroar = side.pokemon.find(p => p.m.codeGenerated);
					if (!pyroar) throw new Error(`PRIDE code team generation failed: No Pyroar was found.`);
					const M = [];
					const F = [];
					const N = [];
					for (const p of side.pokemon) {
						if (p.gender === 'M') {
							M.push(p);
						} else if (p.gender === 'F') {
							F.push(p);
						} else {
							N.push(p);
						}
					}
					const majority =
						M.length > F.length && M.length > N.length ? M :
						F.length > M.length && F.length > N.length ? F :
						N.length > M.length && N.length > F.length ? N :
						null;
					if (majority) {
						const Pboost = (11 + 1 * majority.length) / 10;
						// hack
						(pyroar as any).gender = majority[0].gender;
						majority.push(pyroar);

						for (const p of majority) {
							p.m.codeEffects['pride'] = Pboost;
						}
						this.debug(`[${side.name}: PRIDE] boost: ${Pboost}`);
					} else {
						this.debug(`[${side.name}: PRIDE] no boost (gender equal)`);
					}
					break;
				case 'scamp':
					let nfe: Pokemon | Pokemon[] = side.pokemon.filter(p => p.species.nfe);
					if (nfe.length !== 1) return;
					nfe = nfe[0]; // escape array
					const scamp = {
						name: nfe.species.name,
						species: nfe.species.evos[0],
						item: nfe.item,
						ability: nfe.ability,
						moves: [...nfe.moves],
						nature: nfe.set.nature,
						gender: nfe.gender,
						evs: { ...nfe.set.evs },
						ivs: { ...nfe.set.ivs },
						level: nfe.level,
					};
					if (side.addPokemon(scamp)) {
						Codes.init(side.pokemon[side.pokemon.length - 1], true);
					};
					break;
				case 'shift':
					const boosted = new WeakSet<Species>();
					const bonuses: {[tier: string]: number} = {UU: 10, RU: 20, NFE: 30, LC: 30};

					for (const pokemon of side.pokemon) {
						const bonus = bonuses[pokemon.baseSpecies.tier];
						if (!bonus) continue;
					
						const boost = (species: Species): Species => {
							const clone = this.dex.deepClone(species);
							for (const stat of ['atk', 'def', 'spa', 'spd', 'spe'] as const) clone.baseStats[stat] += bonus;
							boosted.add(clone);
							return clone;
						};
					
						const base = this.dex.species.get(pokemon.baseSpecies.baseSpecies);
						const eligible = new Set<string>([pokemon.baseSpecies.name]);
						for (const forme of base.otherFormes || []) {
							const species = this.dex.species.get(forme);
							if (species.battleOnly || species.isMega) eligible.add(forme);
						}
					
						const originalSetSpecies = pokemon.setSpecies.bind(pokemon);
						pokemon.setSpecies = (rawSpecies, ...rest) => originalSetSpecies(
							eligible.has(rawSpecies.name) && !boosted.has(rawSpecies) ? boost(rawSpecies) : rawSpecies,
							...rest
						);
					
						pokemon.setSpecies(pokemon.baseSpecies);
					}
					break;
				case 'shower':
					Codes.tryPush(side.pokemon[side.pokemon.length - 1].m.abilities, 'drizzle');
					break;
				case 'stone':
					const legalStones = [
						'Abomasite', 'Absolite', 'Absolite Z', 'Aerodactylite', 'Aggronite', 'Alakazite', 'Altarianite',
						'Ampharosite', 'Audinite', 'Banettite', 'Barbaracite', 'Baxcalibrite', 'Blastoisinite', 'Cameruptite',
						'Chandelurite', 'Charizardite X', 'Charizardite Y', 'Chesnaughtite', 'Chimechite', 'Clefablite',
						'Crabominite', 'Crucibellite', 'Darkranite', 'Delphoxite', 'Diancite', 'Dragalgite', 'Dragoninite',
						'Drampanite', 'Eelektrossite', 'Emboarite', 'Excadrite', 'Falinksite', 'Feraligite', 'Floettite',
						'Froslassite', 'Galladite', 'Garchompite', 'Garchompite Z', 'Gardevoirite', 'Glalitite', 'Glimmoranite',
						'Golisopite', 'Golurkite', 'Greninjite', 'Gyaradosite', 'Hawluchanite', 'Heatranite', 'Heracronite',
						'Houndoominite', 'Latiasite', 'Latiosite', 'Lopunnite', 'Lucarionite', 'Magearnite', 'Manectite', 
						'Meganiumite', 'Meowsticite', 'Metagrossite', 'Mewtwonite X', 'Mewtwonite Y', 'Pinsirite', 'Pyroarite',
						'Raichunite X', 'Sablenite', 'Salamencite', 'Sceptilite', 'Scizorite', 'Scolipite', 'Scraftinite',
						'Sharpedonite', 'Skarmorite', 'Slowbronite', 'Staraptite', 'Steelixite', 'Swampertite', 'Tatsugirinite',
						'Tyranitarite', 'Venusaurite', 'Victreebelite', 'Zeraorite', 'Zygardite'
					];
					for (const poke of side.pokemon) {
						if (poke.species.bst > 450) continue;
						const item = poke.getItem();
						if (!item.megaStone || !legalStones.includes(item.name)) continue;
						const [baseName, megaName] = Object.entries(item.megaStone).find(
							([name]) => name === poke.species.name
						) || Object.entries(item.megaStone)[0];
						const baseForme = this.dex.species.get(baseName);
						const megaForme = this.dex.species.get(megaName);
						const species = this.dex.deepClone(poke.species);
						for (const stat of ['atk', 'def', 'spa', 'spd', 'spe'] as const) {
							const boost = megaForme.baseStats[stat] - baseForme.baseStats[stat];
							species.baseStats[stat] = this.clampIntRange(species.baseStats[stat] + boost, 1, 255);
						}
						species.bst = Object.values(species.baseStats as StatsTable).reduce((total, value) => total + value, 0);
						species.abilities = {0: megaForme.abilities['0']};
						if (megaForme.types.length < baseForme.types.length) {
							species.types = [species.types[0]];
						} else if (megaForme.types[1] !== baseForme.types[1]) {
							const newType = megaForme.types[1];
							species.types = species.types[0] === newType ? [newType] : [species.types[0], newType];
						}
						poke.baseSpecies = species;
						poke.setSpecies(species, null);
						const types = Codes.calculateTypes(poke);
						if (types) {
							species.types = types;
							poke.setType(types, true);
						}
						poke.ability = poke.baseAbility = this.toID(megaForme.abilities['0']);
						poke.abilityState = this.initEffectState({id: poke.ability, target: poke});
						poke.canMegaEvo = false;
						poke.m.codeEffects['stone'] = item.name;
						this.debug(`[STONE] mega'd ${poke.species.id} with ${item}`);
					}
					break;
				case 'quetta':
					const boosted2 = new WeakSet<Species>();
					const boost = (species: Species): Species => {
						const clone = this.dex.deepClone(species);
						for (const stat of ['atk', 'def', 'spa', 'spd', 'spe'] as const) clone.baseStats[stat] += 20;
						boosted2.add(clone);
						return clone;
					};

					for (const pokemon of side.pokemon) {
						pokemon.item = '';
						pokemon.canMegaEvo = false;

						const base = this.dex.species.get(pokemon.baseSpecies.baseSpecies);
						const eligible = new Set<string>([pokemon.baseSpecies.name]);
						for (const forme of base.otherFormes || []) {
							if (this.dex.species.get(forme).battleOnly) eligible.add(forme);
						}

						const originalSetSpecies = pokemon.setSpecies.bind(pokemon);
						pokemon.setSpecies = (rawSpecies, ...rest) => originalSetSpecies(
							eligible.has(rawSpecies.name) && !boosted2.has(rawSpecies) ? boost(rawSpecies) : rawSpecies,
							...rest
						);

						pokemon.setSpecies(pokemon.baseSpecies);
					}
					break;
				};

			// Codes that apply a bonus Ability to the entire team
			if (BONUS_ABILITY_CODES[teamCode]) {
				for (const pokemon of side.pokemon) {
					Codes.tryPush(pokemon.m.abilities, BONUS_ABILITY_CODES[teamCode]);
				}
			}
		}

		// Set codes

		// Codes that give you an extra Ability or set of moves
		for (const pokemon of this.getAllPokemon()) {
			const setCode = pokemon.m.codes.set;
			for (const code of [setCode, pokemon.m.codes.team]) {
				if (!code || !BONUS_MOVE_CODES[code]) continue;
				for (const givenMove of BONUS_MOVE_CODES[code]) {
					const move = this.dex.moves.get(givenMove);
					pokemon.moveSlots[pokemon.moveSlots.length] =
					pokemon.baseMoveSlots[pokemon.baseMoveSlots.length] = {
						id: move.id,
						move: move.name,
						pp: this.calculatePP(move),
						maxpp: this.calculatePP(move),
						disabled: false,
						used: false,
					};
				}
			}
			if (BONUS_ABILITY_CODES[setCode]) {
				Codes.tryPush(pokemon.m.abilities, BONUS_ABILITY_CODES[setCode]);
			};
			switch (setCode) {
				case 'card':
					const mult = pokemon.side.pokemon.filter(p => p.m.codes.set === 'card').length;
					pokemon.m.codeEffects['card'] = (11 - mult) / 10;
					break;
				case 'swap':
					if (pokemon.item || pokemon.m.codes.team === 'quetta') Codes.disable(this, 'set', null, pokemon);
					break;
				case 'tier':
					const tier = pokemon.species.natDexTier;
					const boost: { [k: number]: string[] } = {
						1.1: ['OU', 'Uber', 'AG'],
						1.2: ['UU', 'UUBL'],
						1.3: ['RU', 'RUBL'],
						1.7: ['NFE'],
						1.9: ['LC'],
					};
					// reverse lookup, since an object can't be keyed by an Array
					const key = Object.entries(boost).find(([, tiers]) => tiers.includes(tier));
					const multiplier = key ? Number(key[0]) : 1;
					pokemon.m.codeEffects['tier'] = multiplier;
					this.debug(`[${pokemon.name}: TIER] multipler from ${tier}: ${multiplier}`);
					break;
				case 'qa':
						const moves: string[] = [];
						for (const move of pokemon.side.pokemon.flatMap(p => p.moveSlots.map(m => m.id))) {
							if (pokemon.baseMoveSlots.map(m => m.id).includes(move)) continue;
							Codes.tryPush(moves, move);
						}
						pokemon.m.codeEffects['qa'] = moves;
					break;
			}
			pokemon.m.moddedTypes = Codes.calculateTypes(pokemon);
			if (pokemon.m.moddedTypes) pokemon.types = [...pokemon.m.moddedTypes];
		}

		// Wrap up and begin battle
		this.runPickTeam();
		this.queue.addChoice({ choice: 'start' });
		this.midTurn = true;
		if (!this.requestState) this.turnLoop();
	},


};
