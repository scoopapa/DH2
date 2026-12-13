import { FormatData } from '../../../sim/dex-formats';

export const Formats: FormatData[] = [
	{
		name: "[Gen 9] One Buff One Chance",
		desc: 'Each Pokemon gets one chance to buff!',
		threads: [
			`&bullet; <a href="https://docs.google.com/spreadsheets/d/1kxUL3kICKCxj6EkUJCZiAOrBaYmMp09sUblkjYeCoO0/edit?usp=sharing">Spreadsheet</a>`,
		],
		mod: 'onebuffonechance',
		ruleset: ['Standard NatDex', 'Terastal Clause', 'OHKO Clause', 'Evasion Moves Clause', 'Species Clause', 'Dynamax Clause', 'Sleep Clause Mod', 'Data Mod', 'Mega Data Mod'],
		banlist: ['AG', 'Uber', 'Power Construct', 'Berserk Gene', 'Arena Trap', 'Sand Veil', 'Snow Cloak', 'Shadow Tag', 'King\'s Rock', 'Quick Claw', 'Razor Fang', 'Baton Pass', 'Last Respects', 'Shed Tail'],
		teambuilderFormat: 'National Dex',
	},
  ];
