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
			return this.effectState.duration + 20
		};

		if (source.volatiles['leanbloodywings']) {
			return this.effectState.duration + 2
		}

		if (source.volatiles['laceration']) {
         return this.effectState.duration + 6
		}

		return this.effectState.duration + 4;
	},

	onRestart(pokemon) {
    this.add('-message', `${pokemon.name}'s bleeding got worse!` + " They now have " + this.effectState.duration + " counts of Bleed!")
	},

	onStart(target, source, sourceEffect) {
        this.add('-start', target, 'bleed', '[silent]');
        this.add('-message', `${target.name} is bleeding!` + " They have " + this.effectState.duration + " count(s) of Bleed left!");
        },
 

	onResidualOrder: 24,
	onResidual(pokemon) {
    this.damage(this.effectState.duration * 0.01 * pokemon.baseMaxhp, pokemon, pokemon);
	this.effectState.duration /= 2;
	this.add('-message', `${pokemon.name} is continuing to bleed! ` + this.effectState.duration + " stack(s) remain.");
	const count = this.effectState.duration;
	if (count < 1) {
	pokemon.removeVolatile('bleed');
	}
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
