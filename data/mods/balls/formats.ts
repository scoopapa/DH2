import { FormatData } from '../../../sim/dex-formats';

export const Formats: FormatData[] = [
	{
		name: "[Gen 9] Balls",
		mod: 'mixandmegaballs',
		desc: `A hilarious metagame filled with nothing but balls (and guns fsr).`,
		ruleset: ['Standard', 'Data Mod'],
		onValidateTeam(team, format) {
			/**@type {{[k: string]: true}}*/
			let speciesTable = {};
			let allowedTiers = ['Balls', 'Guns'];
			for (const set of team) {
				let template = this.dex.species.get(set.species);
				if (!allowedTiers.includes(template.tier)) {
					return [set.species + ' doesnt exist.'];
				}
			}
		},
	},
	{
		name: "[Gen 9] Just the Balls",
		mod: 'mixandmegaballs',
		desc: `A hilarious metagame filled with nothing but balls.`,
		ruleset: ['Standard', 'Data Mod'],
		onValidateTeam(team, format) {
			/**@type {{[k: string]: true}}*/
			let speciesTable = {};
			let allowedTiers = ['Balls'];
			for (const set of team) {
				let template = this.dex.species.get(set.species);
				if (!allowedTiers.includes(template.tier)) {
					return [set.species + ' doesnt exist.'];
				}
			}
		},
	}
];