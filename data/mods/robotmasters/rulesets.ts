import {Dex} from '../../../sim/dex';

// Robot Masters-specific changes layered on top of the standard [Gen 9] OU format.
const ROBOT_MASTERS_ROSTER = new Set([
	// Mega Man 1.
	'megaman', 'cutman', 'gutsman', 'iceman',
	'bombman', 'fireman', 'elecman',
	// Mega Man 2.
	'metalman', 'airman', 'bubbleman', 'quickman',
	'crashman', 'flashman', 'heatman', 'woodman',
	// Mega Man 3.
	'needleman', 'magnetman', 'geminiman', 'hardman',
	'topman', 'snakeman', 'sparkman', 'shadowman',
	// Mega Man 4.
	'brightman', 'toadman', 'drillman', 'pharaohman',
	'ringman', 'dustman', 'diveman', 'skullman',
	// Mega Man 5.
	'gravityman', 'waveman', 'stoneman', 'gyroman',
	'starman', 'chargeman', 'napalmman', 'crystalman',
	// Mega Man 6.
	'blizzardman', 'centaurman', 'flameman', 'knightman',
	'plantman', 'tomahawkman', 'windman', 'yamatoman',
	// Mega Man 7.
	'freezeman', 'junkman', 'burstman', 'cloudman',
	'springman', 'slashman', 'shademan', 'turboman',
	// Mega Man 8.
	'frostman', 'tenguman', 'astroman', 'swordman', 'clownman', 'searchman', 'grenademan', 'aquaman',
	// Mega Man V Stardroids.
	'stardroidterra', 'stardroidmercury', 'stardroidvenus', 'stardroidmars',
	'stardroidjupiter', 'stardroidsaturn', 'stardroiduranus', 'stardroidpluto',
	'stardroidneptune',
	// Mega Man & Bass.
	'dynamoman', 'coldman', 'groundman', 'pirateman',
	'burnerman', 'magicman',
	// Mega Man 9.
	'concreteman', 'tornadoman', 'splashwoman', 'plugman',
	'jewelman', 'hornetman', 'magmaman', 'galaxyman',
]);

type DataModPokemon = Pokemon & {
	isModded?: boolean,
	dataModDisplayed?: boolean,
	dataModIllusion?: boolean,
};

function isDataModdedSpecies(species: Species) {
	const baseSpecies = Dex.species.get(species.name);
	if (!baseSpecies.exists) return true;
	return species.types.join('/') !== baseSpecies.types.join('/') ||
		(['hp', 'atk', 'def', 'spa', 'spd', 'spe'] as const).some(stat =>
			species.baseStats[stat] !== baseSpecies.baseStats[stat]) ||
		([0, 1, 'H', 'S'] as const).some(slot =>
			species.abilities[slot] !== baseSpecies.abilities[slot]);
}

function displayDataModInfo(battle: Battle, pokemon: Pokemon, species: Species, displayedTypes: string[]) {
	const types = displayedTypes.map(type =>
		`<img src="https://${Config.routes.client}/sprites/types/${type}.png" alt="${type}" height="14" width="32">`).join('');
	const abilities = [species.abilities[0], species.abilities[1], species.abilities['H'], species.abilities['S']]
		.filter((ability): ability is string => !!ability)
		.join(' / ');
	const stats = [
		['HP', species.baseStats.hp], ['Atk', species.baseStats.atk], ['Def', species.baseStats.def],
		['SpA', species.baseStats.spa], ['SpD', species.baseStats.spd], ['Spe', species.baseStats.spe],
	] as const;
	const statMarkup = stats.map(([label, value]) =>
		`<span class="col statcol"><em>${label}</em><br>${value}</span>`).join(' ');
	battle.add('-start', pokemon, 'typechange', displayedTypes.join('/'), '[silent]');
	battle.add(`raw|<ul class="utilichart"><li class="result"><span class="col pokemonnamecol" style="white-space: nowrap">${species.name}</span> <span class="col typecol">${types}</span> <span class="col abilitycol">${abilities}</span></li><li style="clear: both"></li></ul>`);
	battle.add(`raw|<ul class="utilichart"><li class="result"><span style="float: left; min-height: 26px">${statMarkup}</span></li><li style="clear: both"></li></ul>`);
}

export const Rulesets: import('../../../sim/dex-formats').ModdedFormatDataTable = {
	ateberryresetonswitch: {
		name: 'Ate-Berry Reset on Switch',
		onSwitchOut(pokemon) {
			pokemon.ateBerry = false;
		},
	},
	robotmastersclause: {
		inherit: true,
		ruleset: ['Terastal Clause'],
		onValidateTeam(team) {
			const rejected: string[] = [];
			for (const set of team) {
				const species = this.dex.species.get(set.species);
				if (!ROBOT_MASTERS_ROSTER.has(species.id)) rejected.push(species.name);
			}
			if (rejected.length) {
				return [
					'Only Mega Man, Robot Masters, and Stardroids are allowed in this format.',
					'Not allowed: ' + rejected.join(', '),
				];
			}
		},
	},
	datamod: {
		effectType: 'Rule',
		name: 'Data Mod',
		desc: 'Displays modified species types, base stats, and Abilities to both players on first switch-in.',
		onBegin() {
			for (const pokemon of this.getAllPokemon()) {
				(pokemon as DataModPokemon).isModded = isDataModdedSpecies(this.dex.species.get(pokemon.species.name));
				(pokemon as DataModPokemon).dataModDisplayed = false;
			}
		},
		onSwitchIn(pokemon) {
			const dataModPokemon = pokemon as DataModPokemon;
			const disguisedPokemon = pokemon.illusion;
			const displayPokemon = (disguisedPokemon || pokemon) as DataModPokemon;
			if (disguisedPokemon) dataModPokemon.dataModIllusion = true;
			const species = this.dex.species.get(displayPokemon.species.name);
			if (!displayPokemon.isModded || displayPokemon.dataModDisplayed) return;
			displayDataModInfo(this, pokemon, species, displayPokemon.getTypes(true));
			displayPokemon.dataModDisplayed = true;
		},
		onDamagingHit(damage, target) {
			const pokemon = target as DataModPokemon;
			if (!pokemon.dataModIllusion || pokemon.illusion) return;
			pokemon.dataModIllusion = false;
			const species = this.dex.species.get(pokemon.species.name);
			if (!isDataModdedSpecies(species) || pokemon.dataModDisplayed) return;
			displayDataModInfo(this, pokemon, species, pokemon.getTypes(true));
			pokemon.dataModDisplayed = true;
		},
	},
};
