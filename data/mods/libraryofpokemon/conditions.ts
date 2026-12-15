export const Conditions: import('../../../sim/dex-conditions').ModdedConditionDataTable = {
	trapper: {
		name: 'trapper',
		noCopy: true,
	},

	bleed: {
	name: 'bleed',
    nocopy: true,
    
	onStart(target, source, duration) {
		this.effectState.layers = this.effectState.duration; 
		this.add('-start', target, 'bleed' + this.effectState.layers);

	},
	onRestart(target) {
				this.effectState.layers++;
				this.add('-start', target, 'bleed' + this.effectState.layers);
	}, 

	onEnd(target) {
		target.damage(this.effectState.layers);
		this.effectState.duration = this.effectState.duration/2;
		this.add('-end', target, 'bleed');
	},


	onBeforeSwitchOutPriority: 3,
	onBeforeSwitchOut(pokemon) {
		pokemon.damage(this.effectState.layers);
	},

	

},

};