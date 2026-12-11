import { FormatData } from '../../../sim/dex-formats';

export const Formats: FormatData[] = [
	{
		name: "[Gen 9] Library of Pokemon",
		mod: 'libraryofpokemon',
		desc: "A(nother) PMoon fakemon meta!",
		threads: [
			`&bullet; <a href= "https://www.smogon.com/forums/threads/solomods-megathread.3711007/post-11208970"> Pet Mod Thread</a>`,
			`&bullet; <a href= "https://docs.google.com/spreadsheets/d/1MiUBH4V46FMon156SnU0BlMD5Qz6f-KzvH3wozSfLiQ/edit?ouid=104570244201842365133&usp=sheets_home&ths=true"> Pet Mod Spreadsheet</a>`,
		],
		ruleset: ['Standard NatDex', 'Terastal Clause', 'Data Mod', 'Mega Data Mod', 'Species Clause', 'Sleep Clause Mod', 'Evasion Clause', 'OHKO Clause', 'Z-Moves Clause'],
		banlist: [
			'Arena Trap', 'Shadow Tag', 'Moody', 'King\'s Rock', 'Quick Claw', 'Razor Fang',
			'Shed Tail', 'Baton Pass', 'Assist', 'Last Respects', 'Prismatic Omega Petal'
		],
		teambuilderFormat: 'National Dex',
		onValidateTeam(team, format) {
			let speciesTable = {};
			let allowedTiers = ['LOP'];
			for (const set of team) {
				let template = this.dex.species.get(set.species);
				if (!allowedTiers.includes(template.tier)) {
					return [set.species + ' is not a legal unit in Library of Pokemon!'];
				}
			}
		},
	},
];