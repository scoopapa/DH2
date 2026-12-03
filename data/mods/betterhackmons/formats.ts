import { FormatData } from '../../../sim/dex-formats';

export const Formats: FormatData[] = [
	{
		name: "[Gen 9] Better Hackmons",
		desc: `Anything directly hackable onto a set (EVs, IVs, forme, ability, item, and move) and is usable in local battles is allowed.`,
		mod: 'betterhackmons',
		teambuilderFormat: 'National Dex',
		ruleset: [
			'Standard', 
			'!Obtainable', '!Sleep Clause Mod', 'Sleep Moves Clause', 'Terastal Clause',
			'Hackmons Forme Legality', 'Species Reveal Clause', 'Data Mod', 'Mega Data Mod'
		],
		banlist: [
			//mons
			'Aerodactyl-Mega', 'Aggron-Mega', 'Ampharos-Mega', 'Arceus', 'Blastoise-Mega', 'Blaziken-Mega', 'Calyrex-Ice', 'Calyrex-Shadow', 'Charizard-Mega-X', 'Charizard-Mega-Y', 'Deoxys-Attack', 'Dialga', 'Diancie-Mega', 'Eternatus', 'Gallade-Mega', 'Garchomp-Mega', 'Gardevoir-Mega', 'Giratina', 'Greninja-Ash', 'Groudon', 'Ho-Oh', 'Hoopa-Unbound', 'Koraidon', 'Kyogre', 'Kyurem', 'Latias-Mega', 'Latios-Mega', 'Lucario-Mega', 'Lugia', 'Lunala', 'Metagross-Mega', 'Mewtwo', 'Miraidon', 'Necrozma-Dawn-Wings', 'Necrozma-Dusk-Mane', 'Necrozma-Ultra', 'Palafin-Hero', 'Palkia', 'Rayquaza', 'Regigigas', 'Reshiram', 'Salamence-Mega', 'Sceptile-Mega', 'Shedinja', 'Slaking', 'Solgaleo', 'Steelix-Mega', 'Swampert-Mega', 'Terapagos-Stellar', 'Tyranitar-Mega', 'Venusaur-Mega', 'Wishiwashi-School', 'Xerneas', 'Zacian', 'Zamazenta-Crowned', 'Zekrom', 'Zygarde-Complete',
			
			//banned abilities
			'Arena Trap', 'Contrary', 'Gorilla Tactics', 'Huge Power', 'Illusion', 'Innards Out', 'Liquid Ooze', 'Magnet Pull', 'Moody', 'Neutralizing Gas', 'Parental Bond', 'Pure Power', 'Shadow Tag', 'Stakeout', 'Water Bubble', 'Wonder Guard',
			
			//banned moves
			'Baton Pass', 'Belly Drum', 'Burning Bulwark', 'Clangorous Soul', 'Dire Claw', 'Electro Shot', 'Fillet Away', 'Imprison', 'Last Respects', 'Lumina Crash', 'No Retreat', 'Photon Geyser', 'Population Bomb', 'Power Trip', 'Quiver Dance', 'Rage Fist', 'Revival Blessing', 'Shed Tail', 'Shell Smash', 'Sleep Talk', 'Substitute', 'Tail Glow', 'Triple Arrows', 'V-Create',
			
			//banned items
			'King\'s Rock', 'Razor Fang',
		],
		unbanlist: ["Skarmory-Mega", "Froslass-Mega",
					"Spectral Thief", "Core Enforcer", "Heal Order", "Oblivion Wing",
					"Burn Drive", "Chill Drive", "Douse Drive", "Shock Drive", "Mail"],
	},
];
