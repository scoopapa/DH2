export const Conditions: import('../../../sim/dex-conditions').ModdedConditionDataTable = {
	trapper: {
		name: 'trapper',
		noCopy: true,
	},

	bleed: {
	name: 'bleed',

	onEnd(target) {
    target.damage(target.volatiles['bleed'].duration);
	this.add('-end', target, 'bleed');
	},

	onResidualOrder: 24,
	onResidual(pokemon) {
    const duration = pokemon.volatiles['bleed'].duration/2;
    this.add('-start', pokemon, 'bleed' + duration);
	pokemon.damage(pokemon.volatiles['bleed'].duration);
	},
    
	onBeforeSwitchOutPriority: 3,
	onBeforeSwitchOut(pokemon) {
	pokemon.damage(pokemon.volatiles['bleed'].duration);
	},

},

};