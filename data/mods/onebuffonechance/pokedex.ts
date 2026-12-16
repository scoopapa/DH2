export const Pokedex: { [k: string]: ModdedSpeciesData; } = {
	// Slate 2
	flygon: {
		inherit: true,
		baseStats: { hp: 80, atk: 115, def: 80, spa: 80, spd: 80, spe: 120 },
	},
  crobat: {
    	inherit: true,
		baseStats: { hp: 85, atk: 90, def: 80, spa: 110, spd: 80, spe: 130 },
	},
	// Slate 3
  chesnaught: {
    	inherit: true,
		abilities: { 0: "Overgrow", H: "Stamina" },
	},
  mamoswine: {
		inherit: true,
		abilities: { 0: "Oblivious", 1: "Slush Rush", H: "Thick Fat" },
	},
	// Slate 4
  mienshao: {
	  	inherite: true,
		baseStats: { hp: 90, atk: 125, def: 60, spa: 95, spd: 60, spe: 120 },
  },
};
