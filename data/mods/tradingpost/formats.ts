import { FormatData } from '../../../sim/dex-formats';

export const Formats: FormatData[] = [
	{
		name: "[Gen 9] Trading Post",
		mod: 'tradingpost',
		ruleset: ['Standard', 'Sleep Moves Clause', '!Sleep Clause Mod', '!Evasion Items Clause', 'Terastal Clause'],
		banlist: ['Uber', 'AG',
				  'Arena Trap', 'Moody', 'Sand Veil', 'Shadow Tag', 'Snow Cloak',
				  'Baton Pass', 'Last Respects', 'Shed Tail'],
	}
];