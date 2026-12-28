export const Abilities: import('../../../sim/dex-abilities').ModdedAbilitiesDataTable = {
	batteringram: {
	    onAfterMove(pokemon, target, move) {
     		if (move.category !== 'Physical') return;

     		if (move.hitTargets?.length) {
        	    this.boost({spe: 1}, pokemon, pokemon, this.effect);
        	} else {
        	    this.boost({spe: -2}, pokemon, pokemon, this.effect);
        	    this.damage(Math.max(1, Math.floor(pokemon.maxhp / 6)), pokemon, pokemon, this.effect);
        	}
    	},
		name: "Battering Ram",
		shortDesc: "After this pokemon uses any physical move succesfully it gains +1 speed. If this pokemon fails any move (missing, hitting into protect, etc), it gains -2 speed and takes 1/6 of its HP worth of recoil damage",
		flags: {},
	},
	incinerate: {
		onModifyTypePriority: -1,
			onModifyType(move, pokemon) {
			const noModifyType = [
				'judgment', 'multiattack', 'naturalgift', 'revelationdance', 'technoblast', 'terrainpulse', 'weatherball',
			];
			if (move.type === 'Normal' && (!noModifyType.includes(move.id) || this.activeMove?.isMax) &&
				!(move.isZ && move.category !== 'Status') && !(move.name === 'Tera Blast' && pokemon.terastallized)) {
				move.type = 'Fire';
					move.typeChangerBoosted = this.effect;
				}
			},
		onBasePowerPriority: 23,
			onBasePower(basePower, pokemon, target, move) {
			if (move.typeChangerBoosted === this.effect) return this.chainModify([4915, 4096]);
		},
		name: "Incinerate",
		shortDesc: "This pokemon's normal type moves become fire type and deal 1.2x damage",
		flags: {},
	},
	elementalsponge: {
	    onTryHit(target, source, move) {
    	    if (move.category === 'Status') return;
    	    if (!['Fire', 'Ice', 'Electric'].includes(move.type)) return;

    	    this.add('-immune', target, '[from] ability: Elemental Sponge');
    	    this.heal(target.baseMaxhp / 4, target, target, this.effect);

    	    if (target.species.id === 'chuchu') {
        	    const forms: {[type: string]: {forme: string, ability: string}} = {
        	        Fire: {forme: 'Chuchu-Fire', ability: 'incinerate'},
        		        Ice: {forme: 'Chuchu-Ice', ability: 'refrigerate'},
            	    Electric: {forme: 'Chuchu-Electric', ability: 'galvanize'},
        	    };

        	    const form = forms[move.type];

        	    if (target.formeChange(form.forme, this.effect, true)) {
        	        target.setAbility(form.ability, target, this.effect, true);
        	    }
    	    }

    	    return null;
    	},
		name: "Elemental Sponge",
		shortDesc: "This pokemon is immune to Fire, Ice and Electric -Type attacks. Upon being hit by one: Heal 25% HP and (if this pokemon is Chuchu) transform into the corresponding form.",
		flags: {},
	},
	swarming: {
		onSwitchInPriority: -1,
		onStart(pokemon) {
			if (pokemon.baseSpecies.baseSpecies !== 'Keese' || pokemon.level < 20 || pokemon.transformed) return;
			if (pokemon.hp > pokemon.maxhp / 4) {
				if (pokemon.species.id === 'keese') {
					pokemon.formeChange('Keese-Swarm');
				}
			} else {
				if (pokemon.species.id === 'keeseswarm') {
					pokemon.formeChange('Keese');
				}
			}
		},
		onResidualOrder: 29,
		onResidual(pokemon) {
			if (
				pokemon.baseSpecies.baseSpecies !== 'Keese' || pokemon.level < 20 ||
				pokemon.transformed || !pokemon.hp
			) return;
			if (pokemon.hp > pokemon.maxhp / 4) {
				if (pokemon.species.id === 'keese') {
					pokemon.formeChange('Keese-Swarm');
				}
			} else {
				if (pokemon.species.id === 'keeseswarm') {
					pokemon.formeChange('Keese');
				}
			}
		},
		name: "Swarming",
		shortDesc: "On switch-in, if this Pokemon is a Keese that is level 20 or above and has more than 1/4 of its maximum HP left, it changes to Swarm Form. If it is in Swarm Form and its HP drops to 1/4 of its maximum HP or less, it changes to Solo Form at the end of the turn. If it is in Solo Form and its HP is greater than 1/4 its maximum HP at the end of the turn, it changes to Swarm Form.",
		flags: {},
	},
	scourge: {
        onStart(pokemon) {
    	    let activated = false;

			const targets = [
				...pokemon.adjacentAllies(),
    			...pokemon.adjacentFoes(),
			];

			for (const target of targets) {
    	        if (!target.hp || target.hasAbility('scourge')) continue;

        	    const def = target.getStat('def');
        	    const spd = target.getStat('spd');
        	    const boosts: {[stat: string]: number} = {};

        	    if (def < spd) boosts.def = -1;
        	    if (spd <= def) boosts.spd = -1;

        	    if (!activated) {
        	        this.add('-ability', pokemon, 'Scourge');
        	        activated = true;
        	    }

        	    this.boost(boosts, target, pokemon, this.effect);
        	}
   		},
		name: "Scourge",
		shortDesc: "Whenever this pokemon switches in, it lowers all adjacent pokemon's (including allies) lowest defense stat by 1 stage, unless they have the ability Scourge.",
		flags: {},
	},
	permafrost: {
	    onStart(source) {
	        this.field.setWeather('permafrost', source, this.effect);
	    },
	    onAnySetWeather(target, source, weather) {
	        const strongWeathers = ['desolateland', 'primordialsea', 'deltastream', 'permafrost'];
	        if (this.field.isWeather('permafrost') && !strongWeathers.includes(weather.id)) {
	            return false;
	        }
	    },
	    onEnd(pokemon) {
	        if (!this.field.isWeather('permafrost') || this.field.weatherState.source !== pokemon) return;
	
	        for (const target of this.getAllActive()) {
	            if (target === pokemon) continue;
	            if (target.hasAbility('permafrost')) {
	                this.field.weatherState.source = target;
	                return;
	            }
	        }
	        this.field.clearWeather();
	    },
		name: "Permafrost",
		shortDesc: "Whilst this pokemon is active, it summons Permafrost. Snow + All pokemon who aren't Ice, Water, or Steel -Type have 0.66x Speed.",
		flags: {},
	},
	heartysongs: {
		// heal every turn
	    onResidualOrder: 5,
	    onResidual(pokemon) {
	        this.heal(pokemon.baseMaxhp / 16, pokemon);
	    },
		// buff sound in grassy terrain
	    onModifyMove(move, pokemon) {
	        if (!this.field.isTerrain('grassyterrain')) return;
	        if (!move.flags['sound'] || move.category === 'Status') return;

	        if (move.target === 'normal' || move.target === 'adjacentFoe') {
	            move.target = 'allAdjacentFoes';
	        }

	        move.drain = [1, 2];
	    },
		name: "Hearty Songs",
		shortDesc: "This pokemon heals 1/16 HP at the end of every turn. In grassy terrain: All sound moves become spread and drain 50% HP.",
		flags: {},
	},
	threehead: {
	    onModifyAtkPriority: 5,
    onModifyAtk(atk, attacker, defender, move) {
        if (['Fire', 'Ice', 'Electric'].includes(move.type)) {
            return this.chainModify(1.2);
        }
    },
    onModifySpAPriority: 5,
    onModifySpA(atk, attacker, defender, move) {
        if (['Fire', 'Ice', 'Electric'].includes(move.type)) {
            return this.chainModify(1.2);
        }
    },
		name: "Three-Head",
		shortDesc: "This pokemon's Fire, Electric, and Ice -Type moves deal 1.2x damage.",
		flags: {},
	},

	plague: {
    	onStart(pokemon) {
        	let activated = false;

        	const targets = [
        	    ...pokemon.adjacentAllies(),
        	    ...pokemon.adjacentFoes(),
        	];

        	for (const target of targets) {
        	    if (!target.hp || target.hasAbility('plague')) continue;

        	    if (!activated) {
        	        this.add('-ability', pokemon, 'Plague');
        	        activated = true;
        	    }

        	    this.boost({spa: -1}, target, pokemon, this.effect);
        	}
    	},
    	name: "Plague",
    	shortDesc: "Whenever this pokemon switches in, it lowers all adjacent pokemon's (including allies) special attack by 1 stage, unless they have the ability Plague. muahahaha im unleashing special intimidate on you all and there's nothing you can do to stop it.",
    	flags: {},
	},
	catalogue: {
	    onAllyAfterUseItem(item, pokemon) {
	        if (pokemon.item) return;

	        const consumables = [
	            'sitrusberry',
	            'lumberry',
	            'aguavberry',
	            'mightybanana',
	            'liechiberry',
	            'salacberry',
	            'petayaberry',
	            'marangaberry',
	            'keeberry',
	            'redcard',
    	        'buggem',
    	        'darkgem',
    	        'dragongem',
    	        'electricgem',
    	        'fairygem',
    	        'fightinggem',
    	        'firegem',
    	        'flyinggem',
    	        'ghostgem',
    	        'grassgem',
    	        'groundgem',
    	        'icegem',
    	        'normalgem',
    	        'poisongem',
    	        'psychicgem',
    	        'rockgem',
    	        'steelgem',
    	        'watergem',
    	        'airballoon',
    	        'weaknesspolicy',
    	        'blunderpolicy',
    	        'focussash',
    	        'snowball',
    	        'absorbbulb',
    	        'cellbattery',
    	        'berserkgene',
    	        'roomservice',
    	        'whiteherb',
    	        'mentalherb',
    	        'mirrorherb',
    	        'ejectbutton',
    	        'ejectpack',
    	        'adrenalineorb',
    	        'luminousmoss',
        ];

        const newItem = this.sample(consumables);

        if (pokemon.setItem(newItem, pokemon, this.effect)) {
            this.add('message', `${pokemon.name}'s item was replaced with ${this.dex.items.get(newItem).name}!`);
        }
    },
    name: "Catalogue",
    shortDesc: "Whenever this pokemon or an ally consumes an item whilst this ability is active, it obtains a new random consumable item.",
    flags: {},
},
	divine: {
	    onStart(pokemon) {
        this.add('-ability', pokemon, 'Divine');

        for (const target of pokemon.side.active) {
            if (!target || !target.hp) continue;

            const def = target.getStat('def');
            const spd = target.getStat('spd');
            const boosts: {[stat: string]: number} = {};

            if (def < spd) boosts.def = 1;
            if (spd <= def) boosts.spd = 1;

            this.boost(boosts, target, pokemon, this.effect);
        }
   		},
		name: "Divine",
		shortDesc: "Whenever this pokemon switches in, it raises all its side's lowest defense stats by 1 stage.",
		flags: {},
	},
	gloomy: {
		// ignore how dumb this code is it's copied from toxic chain im lazy smh
		onSourceDamagingHit(damage, target, source, move) {
			// Despite not being a secondary, Shield Dust / Covert Cloak block Gloomy's effect
			if (target.hasAbility('shielddust') || target.hasItem('covertcloak')) return;

			if (this.randomChance(1, 1)) {
				target.addVolatile('healblock', source, move);
			}
		},
		name: "Gloomy",
		shortDesc: "All of this pokemon's attacks apply the Heal Block effect to the target.",
		flags: {},
	},

	// permafrost stuff

		icebody: {
			inherit: true,
			onWeather(target, source, effect) {
				if (effect.id === 'hail' || effect.id === 'snow' || effect.id === 'permafrost') {
					this.heal(target.baseMaxhp / 16);
				}
			},
			onImmunity(type, pokemon) {
				if (type === 'hail') return false;
			},
			flags: {},
			name: "Ice Body",
			rating: 1,
			num: 115,
		},
	iceface: {
		inherit: true,
		onStart(pokemon) {
			if (this.field.isWeather(['hail', 'snow', 'permafrost']) && pokemon.species.id === 'eiscuenoice') {
				this.add('-activate', pokemon, 'ability: Ice Face');
				this.effectState.busted = false;
				pokemon.formeChange('Eiscue', this.effect, true);
			}
		},
		onDamagePriority: 1,
		onDamage(damage, target, source, effect) {
			if (effect?.effectType === 'Move' && effect.category === 'Physical' && target.species.id === 'eiscue') {
				this.add('-activate', target, 'ability: Ice Face');
				this.effectState.busted = true;
				return 0;
			}
		},
		onCriticalHit(target, type, move) {
			if (!target) return;
			if (move.category !== 'Physical' || target.species.id !== 'eiscue') return;
			if (target.volatiles['substitute'] && !(move.flags['bypasssub'] || move.infiltrates)) return;
			if (!target.runImmunity(move.type)) return;
			return false;
		},
		onEffectiveness(typeMod, target, type, move) {
			if (!target) return;
			if (move.category !== 'Physical' || target.species.id !== 'eiscue') return;

			const hitSub = target.volatiles['substitute'] && !move.flags['bypasssub'] && !(move.infiltrates && this.gen >= 6);
			if (hitSub) return;

			if (!target.runImmunity(move.type)) return;
			return 0;
		},
		onUpdate(pokemon) {
			if (pokemon.species.id === 'eiscue' && this.effectState.busted) {
				pokemon.formeChange('Eiscue-Noice', this.effect, true);
			}
		},
		onWeatherChange(pokemon, source, sourceEffect) {
			// snow/hail resuming because Cloud Nine/Air Lock ended does not trigger Ice Face
			if ((sourceEffect as Ability)?.suppressWeather) return;
			if (!pokemon.hp) return;
			if (this.field.isWeather(['hail', 'snow', 'permafrost']) && pokemon.species.id === 'eiscuenoice') {
				this.add('-activate', pokemon, 'ability: Ice Face');
				this.effectState.busted = false;
				pokemon.formeChange('Eiscue', this.effect, true);
			}
		},
		flags: {
			failroleplay: 1, noreceiver: 1, noentrain: 1, notrace: 1, failskillswap: 1, cantsuppress: 1,
			breakable: 1, notransform: 1,
		},
		name: "Ice Face",
		rating: 3,
		num: 248,
	},
		forecast: {
			inherit: true,
			onStart(pokemon) {
				this.singleEvent('WeatherChange', this.effect, this.effectState, pokemon);
			},
			onWeatherChange(pokemon) {
					if (pokemon.baseSpecies.baseSpecies !== 'Castform' || pokemon.transformed) return;
				let forme = null;
				switch (pokemon.effectiveWeather()) {
				case 'sunnyday':
				case 'desolateland':
					if (pokemon.species.id !== 'castformsunny') forme = 'Castform-Sunny';
				break;
				case 'raindance':
				case 'primordialsea':
					if (pokemon.species.id !== 'castformrainy') forme = 'Castform-Rainy';
				break;
				case 'hail':
				case 'snow':
				case 'permafrost':
					if (pokemon.species.id !== 'castformsnowy') forme = 'Castform-Snowy';
					break;
				default:
					if (pokemon.species.id !== 'castform') forme = 'Castform';
					break;
			}
			if (pokemon.isActive && forme) {
				pokemon.formeChange(forme, this.effect, false, '[msg]');
			}
		},
		flags: {failroleplay: 1, noreceiver: 1, noentrain: 1, notrace: 1},
		name: "Forecast",
		rating: 2,
		num: 59,
	},
	slushrush: {
		inherit: true,
		onModifySpe(spe, pokemon) {
			if (this.field.isWeather(['hail', 'snow', 'permafrost'])) {
				return this.chainModify(2);
			}
		},
		flags: {},
		name: "Slush Rush",
		rating: 3,
		num: 202,
	},
	snowcloak: {
		onImmunity(type, pokemon) {
			if (type === 'hail') return false;
		},
		onModifyAccuracyPriority: -1,
		onModifyAccuracy(accuracy) {
			if (typeof accuracy !== 'number') return;
			if (this.field.isWeather(['hail', 'snow', 'permafrost'])) {
				this.debug('Snow Cloak - decreasing accuracy');
				return this.chainModify([3277, 4096]);
			}
		},
		flags: {breakable: 1},
		name: "Snow Cloak",
		rating: 1.5,
		num: 81,
	},
};
