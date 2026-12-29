export const Abilities: {[k: string]: ModdedAbilityData} = {
	/*
	placeholder: {
		
		flags: {},
		name: "",
		shortDesc: "",
	},
	*/
	specialorder: {
		onStart(pokemon) {
			if (!this.effectState.topgrade) {
				this.effectState.topgrade = true;
				this.boost({spa: 1}, pokemon);
			}
		},
		onSwitchIn() {
			delete this.effectState.topgrade;
		},
		flags: {},
		name: "Special Order",
		shortDesc: "+1 SpA on entering battle.",
	},
};
