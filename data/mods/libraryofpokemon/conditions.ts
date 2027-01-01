export const Conditions: import('../../../sim/dex-conditions').ModdedConditionDataTable = {
	trapper: {
		name: 'trapper',
		noCopy: true,
	},

	bleed: {
	name: 'bleed',

    duration: 4,

    durationCallback(target, source) {
		if (source?.hasAbility('bloodbath')) {
			this.add('-activate', source, 'ability: Bloodbath', this.effect);
			return this.effectState.duration += 20
		};

		if (source.volatiles['leanbloodywings']) {
			return this.effectState.duration += 2
		}

		if (source.volatiles['laceration']) {
         return this.effectState.duration += 6
		}

		return this.effectState.duration +=  4;
	},

	onStart(target, source, sourceEffect) {
        this.add('-start', target, 'bleed' + this.effectState.duration, '[silent]');
        this.add('-message', `${target.name} is bleeding!`);
        },
 

	onResidualOrder: 24,
	onResidual(pokemon) {
    this.damage(this.effectState.duration * 0.01 * pokemon.baseMaxhp, pokemon, pokemon);
	this.add('-message', `${pokemon.name} is continuing to bleed!`)
	this.effectState.duration /= 2;
	const count = this.effectState.duration;
	pokemon.removeVolatile('bleed');
	this.add('-start', pokemon, 'bleed' + count);
	this.effectState.duration = count;
	},

	
    
	onBeforeSwitchOutPriority: 3,
	onBeforeSwitchOut(pokemon) {
	this.damage(this.effectState.duration * 0.01 * pokemon.baseMaxhp, pokemon, pokemon);
	},

	onEnd(pokemon) {
    this.add('-end', pokemon, 'bleed');
	},

},

};
