import { FormatData } from '../../../sim/dex-formats';

export const Formats: FormatData[] = [
	{
		name: "[Gen 9] One Buff One Chance",
		mod: 'onebuffonechance',
		desc: `Every Pokemon gets only one opportunity to improve. Each Pokemon may receive exactly one buff.`,
	  /* threads: [
	        `&bullet; <a href="https://www.smogon.com/forums/threads/.3783761/">Thread</a>,`
	        `&bullet; <a href="https://docs.google.com/spreadsheets/d/1kxUL3kICKCxj6EkUJCZiAOrBaYmMp09sUblkjYeCoO0/edit?gid=152753293#gid=152753293">Spreadsheet</a>`,
	   ], */
		ruleset: ['Standard', 'Team Preview', 'Data Mod'],
    	banlist: ['AG', 'Uber', 'Arena Trap', 'Moody', 'Shadow Tag', 'King\'s Rock', 'Baton Pass', 'Last Respects', 'Shed Tail'],
		teambuilderFormat: 'National Dex',
	},
];
