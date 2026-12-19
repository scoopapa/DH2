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
			return 6
		};
		return 4;
	},
 
	onRestart() {
    this.effectState.duration++;
	},

	onEnd(target) {
	this.add('-end', target, 'bleed');
	},

	onResidualOrder: 24,
	onResidual(pokemon) {
    pokemon.damage(pokemon.volatiles['bleed'].duration);
	this.effectState.duration /= 2;
	this.add('-start', pokemon, 'bleed' + this.effectState.duration);
	},
    
	onBeforeSwitchOutPriority: 3,
	onBeforeSwitchOut(pokemon) {
	pokemon.damage(pokemon.volatiles['bleed'].duration);
	},

},

};