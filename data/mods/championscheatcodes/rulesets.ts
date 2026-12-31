import { validateCCTeam } from './scripts';

export const Rulesets: import('../../../sim/dex-formats').ModdedFormatDataTable = {
	ccv: {
		name: "CCV",
		effectType: 'ValidatorRule',
		onValidateTeam(team) {
			return validateCCTeam(team, this.dex);
		},
	},
	speciesclause: {
		inherit: true,
		// if we add it to the rules in onBegin, the client will
		// know about it, and can get confused with codes like GOD.
		onBegin() {},
	},
};
