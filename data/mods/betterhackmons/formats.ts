import { FormatData } from '../../../sim/dex-formats';

export const Formats: FormatData[] = [
	{
		name: "[Gen 9] Better Hackmons",
		desc: `Anything directly hackable onto a set (EVs, IVs, forme, ability, item, and move) and is usable in local battles is allowed.`,
		mod: 'betterhackmons',
		//teambuilderFormat: 'National Dex',
		ruleset: [
			'Standard Natdex', 
			'!Obtainable', 'Sleep Moves Clause', 'Terastal Clause',
			'Hackmons Forme Legality', 'Species Reveal Clause', 'Data Mod', 'Mega Data Mod'
		],
		banlist: [
			//dexited mons
			//'Ababo', 'Absol-Mega-Z', 'Argalis', 'Arghonaut', 'Astrolotl', 'Aurumoth', 'Barbaracle-Mega', 'Baxcalibur-Mega', 'Brattler', 'Breezi', 'Caimanoe', 'Caribolt', 'Cawdet', 'Cawmodore', 'Chandelure-Mega', 'Chesnaught-Mega', 'Chimecho-Mega', 'Chromera', 'Chuggalong', 'Chuggon', 'Clefable-Mega', 'Colossoil', 'Coribalis', 'Crabominable-Mega', 'Cresceidon', 'Crucibelle', 'Crucibelle-Mega', 'Cupra', 'Cyclohm', 'Delphox-Mega', 'Dorsoil', 'Dragalge-Mega', 'Draggalong', 'Dragonite-Mega', 'Drampa-Mega', 'Duohm', 'Eelektross-Mega', 'Electrelk', 'Embirch', 'Emboar-Mega', 'Equilibra', 'Excadrill-Mega', 'Falinks-Mega', 'Fawnifer', 'Feraligatr-Mega', 'Fidgit', 'Flarelm', 'Floatoy', 'Floette-Mega', 'Garchomp-Mega-Z', 'Glimmora-Mega', 'Golisopod-Mega', 'Golurk-Mega', 'Greninja-Mega', 'Hawlucha-Mega', 'Heatran-Mega', 'Hemogoblin', 'Jumbao', 'Justyke', 'Kerfluffle', 'Kitsunoh', 'Krilowatt', 'Lucario-Mega-Z', 'Malaconda', 'Malamar-Mega', 'Meganium-Mega', 'Miasmaw', 'Miasmite', 'MissingNo.', 'Mollux', 'Monohm', 'Mumbao', 'Naviathan', 'Necturine', 'Necturna', 'Nohface', 'Pajantom', 'Pichu-Spiky-eared', 'Pikachu-Belle', 'Pikachu-Cosplay', 'Pikachu-Libre', 'Pikachu-PhD', 'Pikachu-Pop-Star', 'Pikachu-Rock-Star', 'Plasmanta', 'Pluffle', 'Pokestar Black Belt', 'Pokestar Black Door', 'Pokestar Brycen-Man', 'Pokestar F-00', 'Pokestar F-002', 'Pokestar Giant', 'Pokestar Humanoid', 'Pokestar Monster', 'Pokestar MT', 'Pokestar MT2', 'Pokestar Smeargle', 'Pokestar Spirit', 'Pokestar Transport', 'Pokestar UFO', 'Pokestar UFO-2', 'Pokestar UFO-PropU2', 'Pokestar White Door', 'Privatyke', 'Protowatt', 'Pyroak', 'Pyroar-Mega', 'Raichu-Mega-X', 'Raichu-Mega-Y', 'Ramnarok', 'Ramnarok-Radiant', 'Rebble', 'Revenankh', 'Saharaja', 'Saharascal', 'Scattervein', 'Scolipede-Mega', 'Scovillain-Mega', 'Scrafty-Mega', 'Scratchet', 'Shox', 'Smogecko', 'Smoguana', 'Smokomodo', 'Snaelstrom', 'Snugglow', 'Solotl', 'Staraptor-Mega', 'Starmie-Mega', 'Stratagem', 'Swirlpool', 'Syclant', 'Syclar', 'Tactite', 'Tomohawk', 'Venomicon', 'Venomicon-Epilogue', 'Victreebel-Mega', 'Volkraken', 'Volkritter', 'Voodoll', 'Voodoom', 'Zygarde-Mega',
		
			//banned mons
			'Aerodactyl-Mega', 'Aggron-Mega', 'Ampharos-Mega', 'Arceus', 'Blastoise-Mega', 'Blaziken-Mega', 'Calyrex-Ice', 'Calyrex-Shadow', 'Charizard-Mega-X', 'Charizard-Mega-Y', 'Deoxys-Attack', 'Dialga', 'Diancie-Mega', 'Eternatus', 'Gallade-Mega', 'Garchomp-Mega', 'Gardevoir-Mega', 'Giratina', 'Greninja-Ash', 'Groudon', 'Ho-Oh', 'Hoopa-Unbound', 'Koraidon', 'Kyogre', 'Kyurem', 'Latias-Mega', 'Latios-Mega', 'Lucario-Mega', 'Lugia', 'Lunala', 'Metagross-Mega', 'Mewtwo', 'Miraidon', 'Necrozma-Dawn-Wings', 'Necrozma-Dusk-Mane', 'Necrozma-Ultra', 'Palafin-Hero', 'Palkia', 'Rayquaza', 'Regigigas', 'Reshiram', 'Salamence-Mega', 'Sceptile-Mega', 'Shedinja', 'Slaking', 'Solgaleo', 'Steelix-Mega', 'Swampert-Mega', 'Terapagos-Stellar', 'Tyranitar-Mega', 'Venusaur-Mega', 'Wishiwashi-School', 'Xerneas', 'Zacian', 'Zamazenta-Crowned', 'Zekrom', 'Zygarde-Complete',
			
			//banned abilities
			'Arena Trap', 'Contrary', 'Gorilla Tactics', 'Huge Power', 'Illusion', 'Innards Out', 'Liquid Ooze', 'Magnet Pull', 'Moody', 'Neutralizing Gas', 'Parental Bond', 'Pure Power', 'Shadow Tag', 'Stakeout', 'Water Bubble', 'Wonder Guard',
			
			//dexited moves
			'10,000,000 Volt Thunderbolt', 'Acid Downpour', 'All-Out Pummeling', 'Anchor Shot', 'Aromatherapy', 'Assist', 'Autotomize', 'Baddy Bad', 'Barrage', 'Barrier', 'Bestow', 'Bide', 'Black Hole Eclipse', 'Bloom Doom', 'Bolt Beak', 'Bone Club', 'Bonemerang', 'Bouncy Bubble', 'Breakneck Blitz', 'Bubble', 'Buzzy Buzz', 'Camouflage', 'Captivate', 'Catastropika', 'Chatter', 'Chip Away', 'Clamp', 'Clangorous Soulblaze', 'Comet Punch', 'Constrict', 'Continental Crush', 'Corkscrew Crash', 'Crafty Shield', 'Devastating Drake', 'Dizzy Punch', 'Double Iron Bash', 'Double Slap', 'Dragon Rage', 'Dual Chop', 'Egg Bomb', 'Electrify', 'Embargo', 'Eternabeam', 'Extreme Evoboost', 'Feint Attack', 'Fishious Rend', 'Flame Burst', 'Flash', 'Floaty Fall', 'Flower Shield', 'Foresight', 'Freezy Frost', 'Frustration', 'Gear Grind', 'Gear Up', 'Genesis Supernova', 'Geomancy', 'Gigavolt Havoc', 'Glitzy Glow', 'Grass Whistle', 'Grudge', 'Guardian of Alola', 'Hail', 'Head Charge', 'Heal Block', 'Heart Stamp', 'Hidden Power', 'Hydro Vortex', 'Hyper Fang', 'Ice Ball', 'Inferno Overdrive', 'Ion Deluge', 'Jump Kick', 'Karate Chop', 'Kinesis', 'King\'s Shield', 'Land\'s Wrath', 'Laser Focus', 'Leaf Tornado', 'Let\'s Snuggle Forever', 'Light That Burns the Sky', 'Light of Ruin', 'Lovely Kiss', 'Lucky Chant', 'Magic Coat', 'Magnet Bomb', 'Magnitude', 'Malicious Moonsault', 'Mat Block', 'Max Airstream', 'Max Darkness', 'Max Flare', 'Max Flutterby', 'Max Geyser', 'Max Guard', 'Max Hailstorm', 'Max Knuckle', 'Max Lightning', 'Max Mindstorm', 'Max Ooze', 'Max Overgrowth', 'Max Phantasm', 'Max Quake', 'Max Rockfall', 'Max Starfall', 'Max Steelspike', 'Max Strike', 'Max Wyrmwind', 'Me First', 'Meditate', 'Menacing Moonraze Maelstrom', 'Meteor Assault', 'Mind Blown', 'Mind Reader', 'Miracle Eye', 'Mirror Move', 'Mirror Shot', 'Mud Bomb', 'Mud Sport', 'Multi-Attack', 'Natural Gift', 'Nature Power', 'Nature\'s Madness', 'Needle Arm', 'Never-Ending Nightmare', 'Nightmare', 'Obstruct', 'Oceanic Operetta', 'Octazooka', 'Octolock', 'Odor Sleuth', 'Ominous Wind', 'Pika Papow', 'Plasma Fists', 'Powder', 'Power-Up Punch', 'Psycho Shift', 'Psywave', 'Pulverizing Pancake', 'Punishment', 'Purify', 'Pursuit', 'Rage', 'Razor Wind', 'Refresh', 'Return', 'Revenge', 'Rock Climb', 'Rolling Kick', 'Rototiller', 'Sappy Seed', 'Savage Spin-Out', 'Searing Shot', 'Searing Sunraze Smash', 'Secret Power', 'Shadow Bone', 'Sharpen', 'Shattered Psyche', 'Shell Trap', 'Signal Beam', 'Silver Wind', 'Sinister Arrow Raid', 'Sizzly Slide', 'Skull Bash', 'Sky Drop', 'Sky Uppercut', 'Smelling Salts', 'Snap Trap', 'Snatch', 'Sonic Boom', 'Soul-Stealing 7-Star Strike', 'Sparkly Swirl', 'Spider Web', 'Spike Cannon', 'Splintered Stormshards', 'Splishy Splash', 'Spotlight', 'Steamroller', 'Stoked Sparksurfer', 'Storm Throw', 'Submission', 'Subzero Slammer', 'Supersonic Skystrike', 'Synchronoise', 'Tectonic Rage', 'Telekinesis', 'Thousand Arrows', 'Thousand Waves', 'Trick-or-Treat', 'Trump Card', 'Twineedle', 'Twinkle Tackle', 'Veevee Volley', 'Venom Drench', 'Vital Throw', 'Wake-Up Slap', 'Water Sport', 'Wring Out', 'Zippy Zap',
			
			//banned moves
			'Baton Pass', 'Belly Drum', 'Burning Bulwark', 'Clangorous Soul', 'Dire Claw', 'Electro Shot', 'Fillet Away', 'Imprison', 'Last Respects', 'Lumina Crash', 'No Retreat', 'Photon Geyser', 'Population Bomb', 'Power Trip', 'Quiver Dance', 'Rage Fist', 'Revival Blessing', 'Shed Tail', 'Shell Smash', 'Sleep Talk', 'Substitute', 'Tail Glow', 'Triple Arrows', 'V-Create',
			
			//dexited items
			'Abomasite', 'Absolite', 'Aerodactylite', 'Aggronite', 'Alakazite', 'Altarianite', 'Ampharosite', 'Audinite', 'Banettite', 'Beedrillite', 'Blastoisinite', 'Blazikenite', 'Cameruptite', 'Charizardite X', 'Charizardite Y', 'Diancite', 'Galladite', 'Garchompite', 'Gardevoirite', 'Gengarite', 'Glalitite', 'Gyaradosite', 'Heracronite', 'Houndoominite', 'Kangaskhanite', 'Latiasite', 'Latiosite', 'Lopunnite', 'Lucarionite', 'Manectite', 'Mawilite', 'Medichamite', 'Metagrossite', 'Mewtwonite X', 'Mewtwonite Y', 'Pidgeotite', 'Pinsirite', 'Sablenite', 'Salamencite', 'Sceptilite', 'Scizorite', 'Sharpedonite', 'Slowbronite', 'Steelixite', 'Swampertite', 'Tyranitarite', 'Venusaurite', 'Red Orb', 'Blue Orb', 'Normalium Z', 'Firium Z', 'Waterium Z', 'Electrium Z', 'Grassium Z', 'Icium Z', 'Fightinium Z', 'Poisonium Z', 'Groundium Z', 'Flyinium Z', 'Psychium Z', 'Buginium Z', 'Rockium Z', 'Ghostium Z', 'Dragonium Z', 'Darkinium Z', 'Steelium Z', 'Fairium Z', 'Aloraichium Z', 'Decidium Z', 'Eevium Z', 'Incinium Z', 'Kommonium Z', 'Lunalium Z', 'Lycanium Z', 'Marshadium Z', 'Mewnium Z', 'Mimikium Z', 'Pikanium Z', 'Pikashunium Z', 'Primarium Z', 'Snorlium Z', 'Solganium Z', 'Tapunium Z', 'Ultranecrozium Z', 'Bug Memory', 'Dark Memory', 'Dragon Memory', 'Electric Memory', 'Fairy Memory', 'Fighting Memory', 'Fire Memory', 'Flying Memory', 'Ghost Memory', 'Grass Memory', 'Ground Memory', 'Ice Memory', 'Poison Memory', 'Psychic Memory', 'Rock Memory', 'Steel Memory', 'Water Memory', 'Burn Drive', 'Chill Drive', 'Douse Drive', 'Shock Drive', 'Bug Gem', 'Dark Gem', 'Dragon Gem', 'Electric Gem', 'Fairy Gem', 'Fighting Gem', 'Fire Gem', 'Flying Gem', 'Ghost Gem', 'Grass Gem', 'Ground Gem', 'Ice Gem', 'Poison Gem', 'Psychic Gem', 'Rock Gem', 'Steel Gem', 'Water Gem', 'Stick', 'Leek', 'Lucky Punch', 'Metal Powder', 'Quick Powder', 'Thick Club', 'Deep Sea Scale', 'Deep Sea Tooth', 'Full Incense', 'Odd Incense', 'Rock Incense', 'Rose Incense', 'Sea Incense', 'Wave Incense', 'Macho Brace', 'Berry Juice', 'Berserk Gene',
			
			//banned items
			'King\'s Rock', 'Razor Fang',
		],
		unbanlist: ["Skarmory-Mega", "Froslass-Mega",
					"Spectral Thief", "Core Enforcer", "Heal Order", "Oblivion Wing",
					"Burn Drive", "Chill Drive", "Douse Drive", "Shock Drive", "Mail"],
		onValidateTeam(team, format) {
            let speciesTable = {};
            let allowedTiers = ['Modified', 'Mythical', 'Restricted', 'Regular', 'NFE', 'LC'];
            for (const set of team) {
                let template = this.dex.species.get(set.species);
                if (!allowedTiers.includes(template.tier)) {
                    return [(set.species + ' is illegal.'),
							(set.species + ' does not exist in Gen 9.')];
                }
            }
        },
	},
];
