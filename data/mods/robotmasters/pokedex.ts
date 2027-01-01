// Negative num values are internal mod identifiers, not canon Pokédex numbers.
// Height and weight are project-assigned scale estimates for roster consistency, not canon measurements.
export const Pokedex: import('../../../sim/dex-species').ModdedSpeciesDataTable = {

	// Mega Man 1 Robot Masters.
	megaman: {
		num: -11001, // DLN-001
		name: "Mega Man", types: ["Normal"], gender: "M",
		baseStats: {hp: 90, atk: 90, def: 90, spa: 90, spd: 90, spe: 90},
		abilities: {0: "Multitype", H: "Protean"},
		heightm: 1.6, weightkg: 80, color: "Blue", eggGroups: ["Undiscovered"],
	},
	cutman: {
		num: -11002, // DLN-003
		name: "Cut Man", types: ["Normal"], gender: "M",
		baseStats: {hp: 65, atk: 125, def: 100, spa: 55, spd: 90, spe: 105},
		abilities: {0: "Hyper Cutter", H: "Sharpness"},
		heightm: 1.55, weightkg: 65, color: "Red", eggGroups: ["Undiscovered"],
	},
	gutsman: {
		num: -11003, // DLN-004
		name: "Guts Man", types: ["Fighting", "Normal"], gender: "M",
		baseStats: {hp: 105, atk: 140, def: 95, spa: 55, spd: 80, spe: 65},
		abilities: {0: "Guts", H: "Rocky Payload"},
		heightm: 2.1, weightkg: 180, color: "Yellow", eggGroups: ["Undiscovered"],
	},
	iceman: {
		num: -11004, // DLN-005
		name: "Ice Man", types: ["Ice"], gender: "M",
		baseStats: {hp: 56, atk: 60, def: 114, spa: 124, spd: 60, spe: 126},
		abilities: {0: "Overcoat", H: "Fur Coat"},
		heightm: 1.65, weightkg: 70, color: "White", eggGroups: ["Undiscovered"],
	},
	bombman: {
		num: -11005, // DLN-006
		name: "Bomb Man", types: ["Normal"], gender: "M",
		baseStats: {hp: 97, atk: 95, def: 86, spa: 105, spd: 85, spe: 72},
		abilities: {0: "Aftermath", H: "Flare Boost"},
		heightm: 1.9, weightkg: 120, color: "Brown", eggGroups: ["Undiscovered"],
	},
	fireman: {
		num: -11006, // DLN-007
		name: "Fire Man", types: ["Fire"], gender: "M",
		baseStats: {hp: 85, atk: 60, def: 100, spa: 125, spd: 80, spe: 90},
		abilities: {0: "Blaze", H: "Drought"},
		heightm: 1.85, weightkg: 105, color: "Red", eggGroups: ["Undiscovered"],
	},
	elecman: {
		num: -11007, // DLN-008
		name: "Elec Man", types: ["Electric"], gender: "M",
		baseStats: {hp: 70, atk: 60, def: 80, spa: 115, spd: 80, spe: 135},
		abilities: {0: "Teravolt", H: "Transistor"},
		heightm: 1.75, weightkg: 85, color: "Yellow", eggGroups: ["Undiscovered"],
	},


	// Mega Man 2 Robot Masters.
	metalman: {
		num: -12001, // DWN-009
		name: "Metal Man", types: ["Steel"], gender: "M",
		baseStats: {hp: 85, atk: 125, def: 100, spa: 60, spd: 80, spe: 90},
		abilities: {0: "Light Metal", H: "Steelworker"},
		heightm: 1.75, weightkg: 110, color: "Red", eggGroups: ["Undiscovered"],
	},
	airman: {
		num: -12002, // DWN-010
		name: "Air Man", types: ["Normal"], gender: "M",
		baseStats: {hp: 85, atk: 50, def: 95, spa: 120, spd: 115, spe: 75},
		abilities: {0: "Air Lock", H: "Wind Power"},
		heightm: 1.7, weightkg: 125, color: "Blue", eggGroups: ["Undiscovered"],
	},
	bubbleman: {
		num: -12003, // DWN-011
		name: "Bubble Man", types: ["Water"], gender: "M",
		baseStats: {hp: 88, atk: 70, def: 98, spa: 70, spd: 152, spe: 62},
		abilities: {0: "Keen Eye", H: "Water Bubble"},
		heightm: 1.55, weightkg: 75, color: "Blue", eggGroups: ["Undiscovered"],
	},
	quickman: {
		num: -12004, // DWN-012
		name: "Quick Man", types: ["Normal"], gender: "M",
		baseStats: {hp: 80, atk: 100, def: 50, spa: 80, spd: 50, spe: 180},
		abilities: {0: "Quick Feet", H: "Moxie"},
		heightm: 1.70, weightkg: 85, color: "Red", eggGroups: ["Undiscovered"],
	},
	crashman: {
		num: -12005, // DWN-013
		name: "Crash Man", types: ["Steel"], gender: "M",
		baseStats: {hp: 80, atk: 115, def: 120, spa: 75, spd: 80, spe: 70},
		abilities: {0: "Klutz", H: "Steely Spirit"},
		heightm: 1.85, weightkg: 130, color: "Red", eggGroups: ["Undiscovered"],
	},
	flashman: {
		num: -12006, // DWN-014
		name: "Flash Man", types: ["Normal", "Psychic"], gender: "M",
		baseStats: {hp: 90, atk: 75, def: 85, spa: 115, spd: 110, spe: 65},
		abilities: {0: "Illuminate", H: "Tinted Lens"},
		heightm: 1.75, weightkg: 95, color: "Blue", eggGroups: ["Undiscovered"],
	},
	heatman: {
		num: -12007, // DWN-015
		name: "Heat Man", types: ["Fire"], gender: "M",
		baseStats: {hp: 80, atk: 90, def: 120, spa: 110, spd: 70, spe: 70},
		abilities: {0: "Shell Armor", H: "Sturdy"},
		heightm: 1.65, weightkg: 100, color: "Yellow", eggGroups: ["Undiscovered"],
	},
	woodman: {
		num: -12008, // DWN-016
		name: "Wood Man", types: ["Grass"], gender: "M",
		baseStats: {hp: 95, atk: 109, def: 105, spa: 75, spd: 85, spe: 71},
		abilities: {0: "Leaf Guard", H: "Regenerator"},
		heightm: 1.90, weightkg: 160, color: "Brown", eggGroups: ["Undiscovered"],
	},


	// Mega Man 3 Robot Masters.
	needleman: {
		num: -13001, // DWN-017
		name: "Needle Man", types: ["Steel"], gender: "M",
		baseStats: {hp: 70, atk: 83, def: 152, spa: 53, spd: 142, spe: 40},
		abilities: {0: "Poison Point", H: "Iron Barbs"},
		heightm: 1.70, weightkg: 90, color: "Blue", eggGroups: ["Undiscovered"],
	},
	magnetman: {
		num: -13002, // DWN-018
		name: "Magnet Man", types: ["Steel", "Electric"], gender: "M",
		baseStats: {hp: 70, atk: 60, def: 110, spa: 120, spd: 90, spe: 90},
		abilities: {0: "Magnet Pull", H: "Electric Surge"},
		heightm: 1.85, weightkg: 135, color: "Red", eggGroups: ["Undiscovered"],
	},
	geminiman: {
		num: -13003, // DWN-019
		name: "Gemini Man", types: ["Psychic"], gender: "M",
		baseStats: {hp: 80, atk: 50, def: 80, spa: 100, spd: 180, spe: 50},
		abilities: {0: "Trace", H: "Magic Bounce"},
		heightm: 1.80, weightkg: 100, color: "White", eggGroups: ["Undiscovered"],
	},
	hardman: {
		num: -13004, // DWN-020
		name: "Hard Man", types: ["Normal"], gender: "M",
		baseStats: {hp: 80, atk: 72, def: 168, spa: 47, spd: 138, spe: 35},
		abilities: {0: "Heavy Metal", H: "Bulletproof"},
		heightm: 2.05, weightkg: 190, color: "Blue", eggGroups: ["Undiscovered"],
	},
	topman: {
		num: -13005, // DWN-021
		name: "Top Man", types: ["Normal"], gender: "M",
		baseStats: {hp: 70, atk: 115, def: 115, spa: 35, spd: 115, spe: 90},
		abilities: {0: "Own Tempo", H: "Contrary"},
		heightm: 1.65, weightkg: 85, color: "Brown", eggGroups: ["Undiscovered"],
	},
	snakeman: {
		num: -13006, // DWN-022
		name: "Snake Man", types: ["Dragon", "Normal"], gender: "M",
		baseStats: {hp: 75, atk: 87, def: 95, spa: 75, spd: 95, spe: 113},
		abilities: {0: "Immunity", H: "Poison Heal"},
		heightm: 1.80, weightkg: 100, color: "Green", eggGroups: ["Undiscovered"],
	},

	sparkman: {
		num: -13007, // DWN-023
		name: "Spark Man", types: ["Electric"], gender: "M",
		baseStats: {hp: 60, atk: 115, def: 95, spa: 70, spd: 95, spe: 105},
		abilities: {0: "Power Spot", H: "Technician"},
		heightm: 1.90, weightkg: 145, color: "Brown", eggGroups: ["Undiscovered"],
	},

	shadowman: {
		num: -13008, // DWN-024
		name: "Shadow Man", types: ["Dark"], gender: "M",
		baseStats: {hp: 85, atk: 95, def: 80, spa: 70, spd: 80, spe: 130},
		abilities: {0: "Poison Touch", H: "Merciless"},
		heightm: 1.75, weightkg: 85, color: "Purple", eggGroups: ["Undiscovered"],
	},


	// Mega Man 4 Robot Masters.
	brightman: {
		num: -14001, // DWN-025
		name: "Bright Man", types: ["Normal", "Electric"], gender: "M",
		baseStats: {hp: 80, atk: 55, def: 90, spa: 145, spd: 90, spe: 80},
		abilities: {0: "Anticipation", H: "Galvanize"},
		heightm: 1.75, weightkg: 95, color: "Brown", eggGroups: ["Undiscovered"],
	},
	toadman: {
		num: -14002, // DWN-026
		name: "Toad Man", types: ["Water"], gender: "M",
		baseStats: {hp: 129, atk: 64, def: 91, spa: 113, spd: 98, spe: 45},
		abilities: {0: "Soundproof", H: "Hydration"},
		heightm: 1.65, weightkg: 90, color: "Green", eggGroups: ["Undiscovered"],
	},
	drillman: {
		num: -14003, // DWN-027
		name: "Drill Man", types: ["Steel"], gender: "M",
		baseStats: {hp: 110, atk: 135, def: 80, spa: 50, spd: 77, spe: 88},
		abilities: {0: "Infiltrator", H: "Mold Breaker"},
		heightm: 1.85, weightkg: 145, color: "Red", eggGroups: ["Undiscovered"],
	},
	pharaohman: {
		num: -14004, // DWN-028
		name: "Pharaoh Man", types: ["Normal", "Ghost"], gender: "M",
		baseStats: {hp: 78, atk: 50, def: 145, spa: 112, spd: 125, spe: 30},
		abilities: {0: "Mummy", H: "Protosynthesis"},
		heightm: 1.80, weightkg: 105, color: "Yellow", eggGroups: ["Undiscovered"],
	},
	ringman: {
		num: -14005, // DWN-029
		name: "Ring Man", types: ["Normal"], gender: "M",
		baseStats: {hp: 80, atk: 100, def: 115, spa: 70, spd: 85, spe: 90},
		abilities: {0: "Synchronize", H: "Serene Grace"},
		heightm: 1.75, weightkg: 90, color: "Red", eggGroups: ["Undiscovered"],
	},
	dustman: {
		num: -14006, // DWN-030
		name: "Dust Man", types: ["Steel", "Poison"], gender: "M",
		baseStats: {hp: 113, atk: 73, def: 103, spa: 93, spd: 103, spe: 55},
		abilities: {0: "Stench", H: "Cheek Pouch"},
		heightm: 1.90, weightkg: 170, color: "Gray", eggGroups: ["Undiscovered"],
	},
	diveman: {
		num: -14007, // DWN-031
		name: "Dive Man", types: ["Normal", "Water"], gender: "M",
		baseStats: {hp: 110, atk: 115, def: 90, spa: 53, spd: 88, spe: 84},
		abilities: {0: "Water Veil", H: "Swift Swim"},
		heightm: 1.85, weightkg: 160, color: "Blue", eggGroups: ["Undiscovered"],
	},
	skullman: {
		num: -14008, // DWN-032
		name: "Skull Man", types: ["Ghost", "Dark"], gender: "M",
		baseStats: {hp: 95, atk: 70, def: 65, spa: 80, spd: 120, spe: 110},
		abilities: {0: "Cursed Body", H: "Shadow Shield"},
		heightm: 1.80, weightkg: 115, color: "White", eggGroups: ["Undiscovered"],
	},


	// Mega Man 5 Robot Masters.
	stoneman: {
		num: -15001, // DWN-033
		name: "Stone Man", types: ["Rock"], gender: "M",
		baseStats: {hp: 110, atk: 110, def: 130, spa: 45, spd: 110, spe: 35},
		abilities: {0: "Weak Armor", H: "Solid Rock"},
		heightm: 2.05, weightkg: 200, color: "Brown",
		eggGroups: ["Undiscovered"],
	},
	gyroman: {
		num: -15002, // DWN-034
		name: "Gyro Man", types: ["Normal", "Flying"], gender: "M",
		baseStats: {hp: 85, atk: 110, def: 80, spa: 95, spd: 80, spe: 90},
		abilities: {0: "Propeller Tail", H: "Aerilate"},
		heightm: 1.80, weightkg: 105, color: "Green",
		eggGroups: ["Undiscovered"],
	},
	starman: {
		num: -15003, // DWN-035
		name: "Star Man", types: ["Fairy"], gender: "M",
		baseStats: {hp: 99, atk: 53, def: 47, spa: 107, spd: 131, spe: 103},
		abilities: {0: "Victory Star", H: "Good as Gold"},
		heightm: 1.70, weightkg: 90, color: "Brown",
		eggGroups: ["Undiscovered"],
	},
	chargeman: {
		num: -15004, // DWN-037
		name: "Charge Man", types: ["Normal", "Fire"], gender: "M",
		baseStats: {hp: 180, atk: 100, def: 50, spa: 80, spd: 50, spe: 80},
		abilities: {0: "Steam Engine", H: "Reckless"},
		heightm: 2.00, weightkg: 190, color: "Red",
		eggGroups: ["Undiscovered"],
	},
	waveman: {
		num: -15005, // DWN-036
		name: "Wave Man", types: ["Water"], gender: "M",
		baseStats: {hp: 95, atk: 125, def: 79, spa: 60, spd: 100, spe: 81},
		abilities: {0: "Torrent", H: "Toxic Boost"},
		heightm: 1.75, weightkg: 95, color: "Blue",
		eggGroups: ["Undiscovered"],
	},
	napalmman: {
		num: -15006, // DWN-038
		name: "Napalm Man", types: ["Steel"], gender: "M",
		baseStats: {hp: 71, atk: 100, def: 95, spa: 100, spd: 95, spe: 79},
		abilities: {0: "Download", H: "Neuroforce"},
		heightm: 2.00, weightkg: 180, color: "Purple",
		eggGroups: ["Undiscovered"],
	},
	gravityman: {
		num: -15007, // DWN-039
		name: "Gravity Man", types: ["Psychic"], gender: "M",
		baseStats: {hp: 87, atk: 89, def: 116, spa: 99, spd: 116, spe: 33},
		abilities: {0: "Pressure", H: "Sheer Force"},
		heightm: 1.75, weightkg: 110, color: "Red",
		eggGroups: ["Undiscovered"],
	},
	crystalman: {
		num: -15008, // DWN-040
		name: "Crystal Man", types: ["Psychic", "Rock"], gender: "M",
		baseStats: {hp: 89, atk: 55, def: 90, spa: 130, spd: 90, spe: 86},
		abilities: {0: "Forewarn", H: "Psychic Surge"},
		heightm: 1.80, weightkg: 110, color: "Blue",
		eggGroups: ["Undiscovered"],
	},
	// Mega Man 6 Robot Masters.
	blizzardman: {
		num: -16001, // MM6-001
		name: "Blizzard Man", types: ["Ice"], gender: "M",
		baseStats: {hp: 170, atk: 123, def: 65, spa: 45, spd: 55, spe: 82},
		abilities: {0: "Thick Fat", H: "Slush Rush"},
		heightm: 1.75, weightkg: 160, color: "White", eggGroups: ["Undiscovered"],
	},
	centaurman: {
		num: -16002, // MM6-002
		name: "Centaur Man", types: ["Fairy"], gender: "M",
		baseStats: {hp: 91, atk: 90, def: 72, spa: 70, spd: 109, spe: 108},
		abilities: {0: "Chilling Neigh", H: "Fairy Aura"},
		heightm: 2.1, weightkg: 145, color: "Green", eggGroups: ["Undiscovered"],
	},
	flameman: {
		num: -16003, // MM6-003
		name: "Flame Man", types: ["Fire"], gender: "M",
		baseStats: {hp: 104, atk: 75, def: 100, spa: 110, spd: 75, spe: 76},
		abilities: {0: "Thermal Exchange", H: "Dry Skin"},
		heightm: 1.9, weightkg: 115, color: "Purple", eggGroups: ["Undiscovered"],
	},
	knightman: {
		num: -16004, // MM6-004
		name: "Knight Man", types: ["Fighting", "Steel"], gender: "M",
		baseStats: {hp: 85, atk: 135, def: 120, spa: 60, spd: 120, spe: 20},
		abilities: {0: "Justified", H: "Sticky Hold"},
		heightm: 2.0, weightkg: 220, color: "Blue", eggGroups: ["Undiscovered"],
	},
	plantman: {
		num: -16005, // MM6-005
		name: "Plant Man", types: ["Grass"], gender: "M",
		baseStats: {hp: 90, atk: 60, def: 85, spa: 110, spd: 85, spe: 110},
		abilities: {0: "Flower Veil", H: "Seed Sower"},
		heightm: 1.8, weightkg: 90, color: "Green", eggGroups: ["Undiscovered"],
	},
	tomahawkman: {
		num: -16006, // MM6-006
		name: "Tomahawk Man", types: ["Fighting"], gender: "M",
		baseStats: {hp: 90, atk: 135, def: 115, spa: 45, spd: 70, spe: 85},
		abilities: {0: "Grass Pelt", H: "Intimidate"},
		heightm: 1.9, weightkg: 125, color: "Blue", eggGroups: ["Undiscovered"],
	},
	windman: {
		num: -16007, // MM6-007
		name: "Wind Man", types: ["Flying"], gender: "M",
		baseStats: {hp: 70, atk: 65, def: 107, spa: 105, spd: 107, spe: 86},
		abilities: {0: "Competitive", H: "Delta Stream"},
		heightm: 2.0, weightkg: 180, color: "Brown", eggGroups: ["Undiscovered"],
	},
	yamatoman: {
		num: -16008, // MM6-008
		name: "Yamato Man", types: ["Fighting"], gender: "M",
		baseStats: {hp: 95, atk: 130, def: 100, spa: 70, spd: 100, spe: 45},
		abilities: {0: "Battle Armor", H: "Skill Link"},
		heightm: 1.9, weightkg: 110, color: "Purple", eggGroups: ["Undiscovered"],
	},


	// Mega Man V Stardroids.
	stardroidterra: {
		num: -21001, // SRN-001
		name: "Stardroid Terra", types: ["Normal"], gender: "M",
		baseStats: {hp: 87, atk: 60, def: 85, spa: 133, spd: 91, spe: 84},
		abilities: {0: "Beast Boost", H: "Chlorophyll"},
		heightm: 1.8, weightkg: 100, color: "Green", eggGroups: ["Undiscovered"],
	},
	stardroidmercury: {
		num: -21002, // SRN-002
		name: "Stardroid Mercury", types: ["Normal"], gender: "M",
		baseStats: {hp: 80, atk: 90, def: 70, spa: 90, spd: 130, spe: 80},
		abilities: {0: "Beast Boost", H: "Gooey"},
		heightm: 1.8, weightkg: 100, color: "Purple", eggGroups: ["Undiscovered"],
	},
	stardroidvenus: {
		num: -21003, // SRN-003
		name: "Stardroid Venus", types: ["Water"], gender: "M",
		baseStats: {hp: 81, atk: 73, def: 108, spa: 120, spd: 89, spe: 69},
		abilities: {0: "Beast Boost", H: "Misty Surge"},
		heightm: 1.8, weightkg: 100, color: "Yellow", eggGroups: ["Undiscovered"],
	},
	stardroidmars: {
		num: -21004, // SRN-004
		name: "Stardroid Mars", types: ["Steel"], gender: "M",
		baseStats: {hp: 80, atk: 78, def: 135, spa: 106, spd: 105, spe: 36},
		abilities: {0: "Beast Boost", H: "Analytic"},
		heightm: 1.8, weightkg: 100, color: "Red", eggGroups: ["Undiscovered"],
	},
	stardroidjupiter: {
		num: -21005, // SRN-005
		name: "Stardroid Jupiter", types: ["Electric", "Flying"], gender: "M",
		baseStats: {hp: 97, atk: 101, def: 71, spa: 74, spd: 71, spe: 126},
		abilities: {0: "Beast Boost", H: "Motor Drive"},
		heightm: 1.8, weightkg: 100, color: "Green", eggGroups: ["Undiscovered"],
	},
	stardroidsaturn: {
		num: -21006, // SRN-006
		name: "Stardroid Saturn", types: ["Psychic", "Dark"], gender: "M",
		baseStats: {hp: 95, atk: 60, def: 115, spa: 90, spd: 95, spe: 85},
		abilities: {0: "Beast Boost", H: "Opportunist"},
		heightm: 1.8, weightkg: 100, color: "Brown", eggGroups: ["Undiscovered"],
	},
	stardroiduranus: {
		num: -21007, // SRN-007
		name: "Stardroid Uranus", types: ["Ground"], gender: "M",
		baseStats: {hp: 105, atk: 131, def: 111, spa: 53, spd: 53, spe: 87},
		abilities: {0: "Beast Boost", H: "Rock Head"},
		heightm: 1.8, weightkg: 100, color: "Purple", eggGroups: ["Undiscovered"],
	},
	stardroidpluto: {
		num: -21008, // SRN-008
		name: "Stardroid Pluto", types: ["Normal"], gender: "M",
		baseStats: {hp: 68, atk: 117, def: 75, spa: 82, spd: 75, spe: 123},
		abilities: {0: "Beast Boost", H: "Stakeout"},
		heightm: 1.8, weightkg: 100, color: "Yellow", eggGroups: ["Undiscovered"],
	},
	stardroidneptune: {
		num: -21009, // SRN-009
		name: "Stardroid Neptune", types: ["Water", "Dragon"], gender: "M",
		baseStats: {hp: 120, atk: 60, def: 90, spa: 85, spd: 105, spe: 80},
		abilities: {0: "Beast Boost", H: "Purifying Salt"},
		heightm: 1.8, weightkg: 100, color: "Blue", eggGroups: ["Undiscovered"],
	},


	// Mega Man & Bass Robot Masters.
	dynamoman: {
		num: -20001, // KGN-001
		name: "Dynamo Man", types: ["Electric"], gender: "M",
		baseStats: {hp: 80, atk: 65, def: 135, spa: 75, spd: 135, spe: 50},
		abilities: {0: "Volt Absorb", H: "Electromorphosis"},
		heightm: 2.0, weightkg: 150, color: "Green", eggGroups: ["Undiscovered"],
	},
	coldman: {
		num: -20002, // KGN-002
		name: "Cold Man", types: ["Ice"], gender: "M",
		baseStats: {hp: 70, atk: 65, def: 107, spa: 105, spd: 107, spe: 86},
		abilities: {0: "Refrigerate", H: "Snow Warning"},
		heightm: 1.65, weightkg: 130, color: "White", eggGroups: ["Undiscovered"],
	},
	groundman: {
		num: -20003, // KGN-003
		name: "Ground Man", types: ["Steel", "Ground"], gender: "M",
		baseStats: {hp: 90, atk: 112, def: 120, spa: 62, spd: 70, spe: 86},
		abilities: {0: "Inner Focus", H: "Earth Eater"},
		heightm: 2.1, weightkg: 180, color: "Brown", eggGroups: ["Undiscovered"],
	},
	pirateman: {
		num: -20004, // KGN-004
		name: "Pirate Man", types: ["Dark", "Water"], gender: "M",
		baseStats: {hp: 95, atk: 90, def: 95, spa: 120, spd: 110, spe: 30},
		abilities: {0: "Unnerve", H: "Prankster"},
		heightm: 1.9, weightkg: 120, color: "Purple", eggGroups: ["Undiscovered"],
	},
	burnerman: {
		num: -20005, // KGN-005
		name: "Burner Man", types: ["Fire", "Dark"], gender: "M",
		baseStats: {hp: 75, atk: 90, def: 70, spa: 120, spd: 70, spe: 115},
		abilities: {0: "Berserk", H: "Grassy Surge"},
		heightm: 1.9, weightkg: 110, color: "Red", eggGroups: ["Undiscovered"],
	},
	magicman: {
		num: -20006, // KGN-006
		name: "Magic Man", types: ["Psychic"], gender: "M",
		baseStats: {hp: 80, atk: 85, def: 95, spa: 110, spd: 100, spe: 70},
		abilities: {0: "Magician", H: "Tablets of Ruin"},
		heightm: 1.8, weightkg: 95, color: "Purple", eggGroups: ["Undiscovered"],
	},


	// MM9 Robot Masters.
	concreteman: {
		num: -19001, // DLN-065
		name: "Concrete Man", types: ["Rock", "Ground"], gender: "M",
		baseStats: {hp: 130, atk: 65, def: 105, spa: 55, spd: 105, spe: 80},
		abilities: {0: "Water Compaction", H: "Sandstream"},
		heightm: 2.1, weightkg: 200, color: "Gray", eggGroups: ["Undiscovered"],
	},
	tornadoman: {
		num: -19002, // DLN-066
		name: "Tornado Man", types: ["Flying"], gender: "M",
		baseStats: {hp: 79, atk: 115, def: 70, spa: 115, spd: 70, spe: 91},
		abilities: {0: "Tangled Feet", H: "Wind Rider"},
		heightm: 1.9, weightkg: 105, color: "Green", eggGroups: ["Undiscovered"],
	},
	splashwoman: {
		num: -19003, // DLN-067
		name: "Splash Woman", types: ["Fairy", "Water"], gender: "F",
		baseStats: {hp: 91, atk: 62, def: 90, spa: 109, spd: 80, spe: 108},
		abilities: {0: "Liquid Voice", H: "Lightning Rod"},
		heightm: 1.8, weightkg: 90, color: "Blue", eggGroups: ["Undiscovered"],
	},
	plugman: {
		num: -19004, // DLN-068
		name: "Plug Man", types: ["Electric"], gender: "M",
		baseStats: {hp: 80, atk: 95, def: 60, spa: 145, spd: 130, spe: 30},
		abilities: {0: "Static", H: "Triage"},
		heightm: 1.8, weightkg: 100, color: "Pink", eggGroups: ["Undiscovered"],
	},
	jewelman: {
		num: -19005, // DLN-069
		name: "Jewel Man", types: ["Fairy", "Rock"], gender: "M",
		baseStats: {hp: 80, atk: 75, def: 85, spa: 100, spd: 85, spe: 115},
		abilities: {0: "Clear Body", H: "Prism Armor"},
		heightm: 1.8, weightkg: 105, color: "Pink", eggGroups: ["Undiscovered"],
	},
	hornetman: {
		num: -19006, // DLN-070
		name: "Hornet Man", types: ["Bug"], gender: "M",
		baseStats: {hp: 83, atk: 93, def: 122, spa: 80, spd: 122, spe: 40},
		abilities: {0: "Parental Bond", H: "Natural Cure"},
		heightm: 1.8, weightkg: 95, color: "Yellow", eggGroups: ["Undiscovered"],
	},
	magmaman: {
		num: -19007, // DLN-071
		name: "Magma Man", types: ["Fire"], gender: "M",
		baseStats: {hp: 255, atk: 10, def: 10, spa: 75, spd: 135, spe: 55},
		abilities: {0: "Magma Armor", H: "Flame Body"},
		heightm: 2.0, weightkg: 220, color: "Red", eggGroups: ["Undiscovered"],
	},
	galaxyman: {
		num: -19008, // DLN-072
		name: "Galaxy Man", types: ["Psychic", "Steel"], gender: "M",
		baseStats: {hp: 80, atk: 45, def: 110, spa: 95, spd: 120, spe: 90},
		abilities: {0: "Color Change", H: "Levitate"},
		heightm: 1.7, weightkg: 85, color: "Purple", eggGroups: ["Undiscovered"],
	},



		// Mega Man 7 Robot Masters.
	freezeman: {
		num: -17001, // DWN-049
		name: "Freeze Man", types: ["Ice"], gender: "M",
		baseStats: {hp: 80, atk: 50, def: 70, spa: 95, spd: 135, spe: 110},
		abilities: {0: "Pastel Veil", H: "Ice Body"},
		heightm: 1.7, weightkg: 65, color: "Purple", eggGroups: ["Undiscovered"],
	},
	junkman: {
		num: -17002, // DWN-050
		name: "Junk Man", types: ["Steel"], gender: "M",
		baseStats: {hp: 100, atk: 115, def: 95, spa: 60, spd: 95, spe: 75},
		abilities: {0: "Pickup", H: "Shed Skin"},
		heightm: 1.9, weightkg: 125, color: "Gray", eggGroups: ["Undiscovered"],
	},
	burstman: {
		num: -17003, // DWN-051
		name: "Burst Man", types: ["Normal"], gender: "M",
		baseStats: {hp: 190, atk: 53, def: 93, spa: 73, spd: 78, spe: 53},
		abilities: {0: "Damp", H: "Innards Out"},
		heightm: 1.8, weightkg: 105, color: "Blue", eggGroups: ["Undiscovered"],
	},
	cloudman: {
		num: -17004, // DWN-052
		name: "Cloud Man", types: ["Electric", "Flying"], gender: "M",
		baseStats: {hp: 105, atk: 63, def: 91, spa: 117, spd: 89, spe: 75},
		abilities: {0: "Cloud Nine", H: "Drizzle"},
		heightm: 1.7, weightkg: 75, color: "Yellow", eggGroups: ["Undiscovered"],
	},
	springman: {
		num: -17005, // DWN-053
		name: "Spring Man", types: ["Steel", "Fairy"], gender: "M",
		baseStats: {hp: 70, atk: 120, def: 73, spa: 55, spd: 130, spe: 92},
		abilities: {0: "Limber", H: "Hustle"},
		heightm: 1.8, weightkg: 110, color: "Red", eggGroups: ["Undiscovered"],
	},
	slashman: {
		num: -17006, // DWN-054
		name: "Slash Man", types: ["Normal"], gender: "M",
		baseStats: {hp: 70, atk: 120, def: 85, spa: 55, spd: 85, spe: 125},
		abilities: {0: "Pickpocket", H: "Tough Claws"},
		heightm: 1.60, weightkg: 50, color: "Yellow", eggGroups: ["Undiscovered"],
	},
	shademan: {
		num: -17007, // DWN-055
		name: "Shade Man", types: ["Dark", "Flying"], gender: "M",
		baseStats: {hp: 90, atk: 70, def: 80, spa: 97, spd: 80, spe: 123},
		abilities: {0: "Rattled", H: "Punk Rock"},
		heightm: 1.75, weightkg: 95, color: "Purple", eggGroups: ["Undiscovered"],
	},
	turboman: {
		num: -17008, // DWN-056
		name: "Turbo Man", types: ["Fire", "Normal"], gender: "M",
		baseStats: {hp: 80, atk: 116, def: 75, spa: 65, spd: 75, spe: 129},
		abilities: {0: "Turboblaze", H: "Speed Boost"},
		heightm: 1.75, weightkg: 140, color: "Blue", eggGroups: ["Undiscovered"],
	},

	// Mega Man 8 Robot Masters.
	frostman: {
		num: -18006, // DWN-062
		name: "Frost Man", types: ["Ice", "Fighting"], gender: "M",
		baseStats: {hp: 101, atk: 127, def: 184, spa: 34, spd: 56, spe: 38},
		abilities: {0: "Gluttony", H: "Unaware"},
		heightm: 2.1, weightkg: 220, color: "Blue", eggGroups: ["Undiscovered"],
	},
	tenguman: {
		num: -18001, // DWN-057
		name: "Tengu Man", types: ["Flying", "Dark"], gender: "M",
		baseStats: {hp: 90, atk: 100, def: 80, spa: 90, spd: 80, spe: 100},
		abilities: {0: "Big Pecks", H: "Super Luck"},
		heightm: 1.8, weightkg: 95, color: "Purple", eggGroups: ["Undiscovered"],
	},
	astroman: {
		num: -18002, // DWN-058
		name: "Astro Man", types: ["Psychic", "Flying"], gender: "M",
		baseStats: {hp: 88, atk: 68, def: 140, spa: 88, spd: 68, spe: 88},
		abilities: {0: "Frisk", H: "Beads of Ruin"},
		heightm: 1.7, weightkg: 85, color: "Green", eggGroups: ["Undiscovered"],
	},
	swordman: {
		num: -18003, // DWN-059
		name: "Sword Man", types: ["Fighting"], gender: "M",
		baseStats: {hp: 82, atk: 135, def: 95, spa: 68, spd: 82, spe: 78},
		abilities: {0: "Quick Draw", H: "Sword of Ruin"},
		heightm: 1.85, weightkg: 145, color: "Brown", eggGroups: ["Undiscovered"],
	},
	clownman: {
		num: -18004, // DWN-060
		name: "Clown Man", types: ["Electric", "Fairy"], gender: "M",
		baseStats: {hp: 55, atk: 55, def: 55, spa: 130, spd: 115, spe: 130},
		abilities: {0: "Long Reach", H: "Soul-Heart"},
		heightm: 1.55, weightkg: 50, color: "Purple", eggGroups: ["Undiscovered"],
	},
	searchman: {
		num: -18005, // DWN-061
		name: "Search Man", types: ["Normal", "Grass"], gender: "M",
		baseStats: {hp: 85, atk: 95, def: 120, spa: 95, spd: 70, spe: 75},
		abilities: {0: "Mimicry", H: "Sniper"},
		heightm: 1.8, weightkg: 125, color: "Green", eggGroups: ["Undiscovered"],
	},
	grenademan: {
		num: -18007, // DWN-063
		name: "Grenade Man", types: ["Normal", "Dark"], gender: "M",
		baseStats: {hp: 150, atk: 80, def: 60, spa: 110, spd: 60, spe: 80},
		abilities: {0: "Perish Body", H: "No Guard"},
		heightm: 1.85, weightkg: 135, color: "Blue", eggGroups: ["Undiscovered"],
	},
	aquaman: {
		num: -18008, // DWN-064
		name: "Aqua Man", types: ["Water"], gender: "M",
		baseStats: {hp: 70, atk: 65, def: 107, spa: 105, spd: 107, spe: 86},
		abilities: {0: "Water Absorb", H: "Rain Dish"},
		heightm: 1.55, weightkg: 115, color: "Yellow", eggGroups: ["Undiscovered"],
	},};
