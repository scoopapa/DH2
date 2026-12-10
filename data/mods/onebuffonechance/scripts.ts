export const Scripts: ModdedBattleScriptsData = {
	gen: 9,
  init() {

    // Slate 1
    this.modData('Learnsets', 'accelgor').learnset.stickyweb = ['9L1'];

    // Slate 2
    this.modData('Pokedex', 'flygon').baseStats.atk += 15;
    this.modData('Pokedex', 'flygon').baseStats.spe += 20;
    this.modData('Learnsets', 'braviary').learnset.extremespeed = ['9L1'];

    // Slate 3
    this.modData('Pokedex', 'crobat').baseStats.spa += 40;
    this.modData('Learnsets', 'bewear').learnset.slackoff = ['9L1'];
    this.modData('Pokedex', 'chesnaught').abilities['H'] = 'Stamina';

    // Slate 4
  },
};
