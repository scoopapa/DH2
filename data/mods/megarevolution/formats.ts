import { FormatData } from '../../../sim/dex-formats';

export const Formats: FormatData[] = [
	{
		name: "[Gen 9] Mega Revolution",
		threads: [
			`&bullet; <a href="https://www.smogon.com/forums/threads/mega-revolution-slate-1-kanto-starters.3778769/">Thread on the Smogon Forums</a>`,
		],
		mod: 'megarevolution',
		ruleset: ['Standard NatDex', 'OHKO Clause', 'Evasion Clause', 'Species Clause', 'Sleep Clause Mod', 'Mega Stone Clause', 'Terastal Clause', 'Data Mod'],
		banlist: ['AG', 'Uber', 'Arena Trap', 'Moody', 'Shadow Tag', 'King\'s Rock', 'Light Clay', 'Quick Claw', 'Razor Fang', 'Baton Pass'],
		teambuilderFormat: 'National Dex',
	},
	{
		name: "[Gen 9] Mega Revolution Uber",
		threads: [
			`&bullet; <a href="https://www.smogon.com/forums/threads/mega-revolution-slate-1-kanto-starters.3778769/">Thread on the Smogon Forums</a>`,
		],
		mod: 'megarevolution',
		ruleset: ['Standard NatDex', 'OHKO Clause', 'Evasion Clause', 'Species Clause', 'Sleep Clause Mod', 'Mega Stone Clause', 'Terastal Clause', 'Data Mod'],
		banlist: ['AG', 'Arena Trap', 'Moody', 'Shadow Tag', 'Baton Pass'],
		teambuilderFormat: 'National Dex Uber',
	},
];