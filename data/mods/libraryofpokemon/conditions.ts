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
			return 21
		};
		return 4;
	},

	onStart(target, source, sourceEffect) {
            this.add('-start', target, 'bleed' + this.effectState.duration, "[silent]");
            this.add('-message', `${target.name} is bleeding!`);
        },
 
	onRestart(pokemon) {
    this.effectState.duration++;
	this.add('-start', pokemon, 'bleed' + this.effectState.duration);
	},

	onResidualOrder: 24,
	onResidual(pokemon) {
    this.damage(this.effectState.duration, pokemon, pokemon);
	this.effectState.duration /= 2;
	},

	onEnd(target) {
    this.add('-end', target, 'bleed')
	if (this.effectState.duration <= 1) {
    target.removeVolatile('bleed');
	};
	},
    
	onBeforeSwitchOutPriority: 3,
	onBeforeSwitchOut(pokemon) {
	this.damage(this.effectState.duration, pokemon, pokemon);
	},

},

};