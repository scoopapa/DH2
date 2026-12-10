import { FormatData } from '../../../sim/dex-formats';

export const Formats: FormatData[] = [
	{
		name: "[Gen 9] Don't Gamble With Giratina OU",
		mod: 'dontgamblewithgiratina',
		desc: "A format with your favourite rubber hose characters from the hit game Cuphead as Pokemon!",
		threads: [
			`&bullet; <a href= "https://docs.google.com/spreadsheets/d/1Rr72iLdKSv3zj_e6R-SvhGkGvXl5b_RfMX1Mbq0Jc2U/edit?pli=1&gid=230597842#gid=230597842"> DGWG Spreadsheet </a>`,
		],
		ruleset: ['Standard NatDex', 'Terastal Clause', 'Data Mod', 'Mega Data Mod', 'Species Clause', 'Sleep Clause Mod', 'Evasion Clause', 'OHKO Clause'],
		banlist: [
			'Arena Trap', 'Shadow Tag', 'Moody', 'King\'s Rock', 'Quick Claw', 'Razor Fang',
			'Shed Tail', 'Baton Pass', 'Assist', 'Last Respects', 'Esthernite', 'Super Art 3 (Cuphead)', 'Super Art 3 (Chalice)', 'Divine Relic'
		],
		teambuilderFormat: 'National Dex',
		onValidateTeam(team, format) {
			let speciesTable = {};
			let allowedTiers = ['CUP OU', 'CUP NFE'];
			for (const set of team) {
				let template = this.dex.species.get(set.species);
				if (!allowedTiers.includes(template.tier)) {
					return [set.species + ' is not allowed to gamble with Giratina!'];
				}
			}
		},
	},
	{
		name: "[Gen 9] Don't Gamble With Giratina Doubles OU",
		mod: 'dontgamblewithgiratina',
		gameType: 'doubles',
		desc: "A format with your favourite rubber hose characters from the hit game Cuphead as Pokemon, now in a doubles format!",
		threads: [
			`&bullet; <a href= "https://docs.google.com/spreadsheets/d/1Rr72iLdKSv3zj_e6R-SvhGkGvXl5b_RfMX1Mbq0Jc2U/edit?pli=1&gid=230597842#gid=230597842"> DGWG Spreadsheet </a>`,
		],
		ruleset: ['Standard NatDex', 'Terastal Clause', 'Data Mod', 'Mega Data Mod', 'Species Clause', 'Evasion Clause', 'OHKO Clause', 'Gravity Sleep Clause'],
		banlist: [
			'Moody', 'King\'s Rock', 'Quick Claw', 'Razor Fang', 'Fissure', 'Guillotine', 'Horn Drill', 'Sheer Cold', 'Assist', 'Devilite X', 'Devilite Y', 'Esthernite', 'Super Art 3 (Cuphead)', 'Super Art 3 (Chalice)', 'Divine Relic'
		],
		teambuilderFormat: 'National Dex',
		onValidateTeam(team, format) {
			let speciesTable = {};
			let allowedTiers = ['MUG OU', 'MUG NFE'];
			for (const set of team) {
				let template = this.dex.species.get(set.species);
				if (!allowedTiers.includes(template.doublesTier)) {
					return [set.species + ' is not allowed to gamble with Giratina!'];
				}
			}
		},
	},

	{
		name: "[Gen 9] Don't Gamble With Giratina Ubers",
		mod: 'dontgamblewithgiratina',
		desc: "A format with all of your favourite rubber hose characters from the hit game Cuphead as Pokemon!",
		threads: [
			`&bullet; <a href= "https://docs.google.com/spreadsheets/d/1Rr72iLdKSv3zj_e6R-SvhGkGvXl5b_RfMX1Mbq0Jc2U/edit?pli=1&gid=230597842#gid=230597842"> DGWG Spreadsheet </a>`,
		],
		ruleset: ['Standard NatDex', 'Terastal Clause', 'Data Mod', 'Mega Data Mod', 'Species Clause', 'Evasion Clause', 'OHKO Clause', 'Gravity Sleep Clause'],
		banlist: [
			'Moody', 'King\'s Rock', 'Quick Claw', 'Razor Fang', 'Fissure', 'Guillotine', 'Horn Drill', 'Sheer Cold', 'Assist', 'Divine Relic'
		],
		teambuilderFormat: 'National Dex',
		onValidateTeam(team, format) {
			let speciesTable = {};
			let allowedTiers = [ 'CUP Uber', 'CUP OU', 'CUP NFE'];
			for (const set of team) {
				let template = this.dex.species.get(set.species);
				if (!allowedTiers.includes(template.tier)) {
					return [set.species + ' is not allowed to gamble with Giratina!'];
				}
			}
		},
	},

	{
		name: "[Gen 9] Don't Gamble With Giratina Divinity",
		mod: 'dontgamblewithgiratina',
		desc: "A format with your favourite rubber hose characters from the hit game Cuphead as Pokemon! Wait a minute... something's missing...",
		threads: [
			`&bullet; <a href= "https://docs.google.com/spreadsheets/d/1Rr72iLdKSv3zj_e6R-SvhGkGvXl5b_RfMX1Mbq0Jc2U/edit?pli=1&gid=230597842#gid=230597842"> DGWG Spreadsheet </a>`,
		],
		ruleset: ['Standard NatDex', 'Data Mod', 'Mega Data Mod', 'Species Clause', 'Evasion Clause', 'OHKO Clause', 'Gravity Sleep Clause'],
		banlist: [
			'Arena Trap', 'Shadow Tag', 'Moody', 'King\'s Rock', 'Quick Claw', 'Razor Fang',
			'Shed Tail', 'Baton Pass', 'Assist', 'Last Respects', 'Esthernite', 'Super Art 3 (Cuphead)', 'Super Art 3 (Chalice)', 'Divine Relic'
		],
		teambuilderFormat: 'National Dex',
		onValidateTeam(team, format) {
			let speciesTable = {};
			let allowedTiers = [ 'CUP OU', 'CUP NFE'];
			for (const set of team) {
				let template = this.dex.species.get(set.species);
				if (!allowedTiers.includes(template.tier)) {
					return [set.species + ' is not allowed to gamble with Giratina!'];
				}
			}
		},
	},

	{
		name: "[Gen 9] Don't Gamble With Giratina Doubles Ubers",
		mod: 'dontgamblewithgiratina',
		gameType: 'doubles',
		desc: "A format with your favourite rubber hose characters from the hit game Cuphead as Pokemon, now in a doubles format!",
		threads: [
			`&bullet; <a href= "https://docs.google.com/spreadsheets/d/1Rr72iLdKSv3zj_e6R-SvhGkGvXl5b_RfMX1Mbq0Jc2U/edit?pli=1&gid=230597842#gid=230597842"> DGWG Spreadsheet </a>`,
		],
		ruleset: ['Standard NatDex', 'Terastal Clause', 'Data Mod', 'Mega Data Mod', 'Species Clause', 'Evasion Clause', 'OHKO Clause', 'Gravity Sleep Clause'],
		banlist: [
			'Moody', 'King\'s Rock', 'Quick Claw', 'Razor Fang', 'Fissure', 'Guillotine', 'Horn Drill', 'Sheer Cold', 'Assist', 'Divine Relic'
		],
		teambuilderFormat: 'National Dex',
		onValidateTeam(team, format) {
			let speciesTable = {};
			let allowedTiers = [ 'MUG Uber', 'MUG OU', 'MUG NFE'];
			for (const set of team) {
				let template = this.dex.species.get(set.species);
				if (!allowedTiers.includes(template.doublesTier)) {
					return [set.species + ' is not allowed to gamble with Giratina!'];
				}
			}
		},
	},
];