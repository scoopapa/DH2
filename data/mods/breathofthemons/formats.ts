import { FormatData } from '../../../sim/dex-formats';

export const Formats: FormatData[] = [
	{
		name: "[Gen 9] Breath Of The \'Mons Doubles OU",
		desc: "A doubles format where characters from Legend Of Zelda: Breath Of The Wild and Legend Of Zelda: Tears Of The Kingdom are turned into Pokemon.",
		threads: [
			`&bullet; <a href= "https://docs.google.com/spreadsheets/d/1CAgFvxUdMEAk0FQfTZLsv9acOqDGa73vlTLjaWqLpPM/edit?usp=sharing"> Post</a>`,
			`&bullet; <a href= "https://docs.google.com/spreadsheets/d/1CAgFvxUdMEAk0FQfTZLsv9acOqDGa73vlTLjaWqLpPM/edit?usp=sharing"> Spreadsheet</a>`,
		],
		gameType: 'doubles',
		mod: 'breathofthemons',
		ruleset: ['Standard NatDex', 'Terastal Clause', 'Data Preview'],
		banlist: [
		   	'King\'s Rock', 'Razor Fang'
		],
		teambuilderFormat: 'National Dex',
		onValidateTeam(team, format) {
			let speciesTable = {};
			let allowedTiers = ['BOTM DOU', 'BOTM NFE'];
			for (const set of team) {
				let template = this.dex.species.get(set.species);
				if (!allowedTiers.includes(template.doublesTier)) {
					return [set.species + ' is not a legal species in Breath Of The \'Mons Doubles OU!'];
				}
			}
		},
    },
  {
		name: "[Gen 9] Breath Of The \'Mons Doubles Ubers",
		desc: "A doubles format where characters from Legend Of Zelda: Breath Of The Wild and Legend Of Zelda: Tears Of The Kingdom are turned into Pokemon.",
		threads: [
			`&bullet; <a href= "https://docs.google.com/spreadsheets/d/1CAgFvxUdMEAk0FQfTZLsv9acOqDGa73vlTLjaWqLpPM/edit?usp=sharing"> Pet Mod Thread</a>`,
			`&bullet; <a href= "https://docs.google.com/spreadsheets/d/1CAgFvxUdMEAk0FQfTZLsv9acOqDGa73vlTLjaWqLpPM/edit?usp=sharing"> Pet Mod Spreadsheet</a>`,
		],
		gameType: 'doubles',
		mod: 'breathofthemons',
		ruleset: ['Standard NatDex', 'Terastal Clause', 'Data Preview'],
		banlist: [
			'King\'s Rock', 'Razor Fang'
		],
		teambuilderFormat: 'National Dex',
		onValidateTeam(team, format) {
			let speciesTable = {};
			let allowedTiers = ['BOTM DOU', 'BOTM NFE', 'BOTM DUbers'];
			for (const set of team) {
				let template = this.dex.species.get(set.species);
				if (!allowedTiers.includes(template.doublesTier)) {
					return [set.species + ' is not a legal species in Breath Of The \'Mons Doubles Ubers!'];
				}
			}
		},
    },
];
//# sourceMappingURL=formats.js.map
