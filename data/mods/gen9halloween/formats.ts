export const Formats: import('../../../sim/dex-formats').FormatData[] = [
	{
		name: "[Gen 9] Pet Mods's Halloween!",
		desc: `Pet Mods's Halloween Advent Calendar! Play with entirely new Pokemon, moves, abilities, and more.`,
		mod: 'gen9halloween',
		threads: [
			`&bullet; <a href="https://docs.google.com/spreadsheets/d/1qiu_cQPA2Bvwjm690NxF61k6Ss7_TcR1P2IYtgtEcQo/">Info Sheet</a>`,
		],
		ruleset: ['Standard', 'Evasion Abilities Clause', 'Sleep Moves Clause', '!Sleep Clause Mod', 'Terastal Clause', 'Data Preview', 'Rubba Dub Sub Rule'],
		banlist: ['All Pokemon'],
		unbanlist: ['Petmod'],
		onChangeSet(set) {
			const original = this.dex.species.get(set.species);
			const item = this.dex.toID(set.item);
			const forme = item === 'princeshat' && original.baseSpecies === 'Swirlix' ? 'Swirlix-Hatted' :
				item === 'goldenflower' && original.baseSpecies === 'Spritzee' ? 'Spritzee-Blossom' :
				item === 'royalrazor' && original.baseSpecies === 'Pirouetch' ? 'Pirouetch-Revealed' :
				item === 'shapemask' && original.baseSpecies === 'Ogerpon' ? 'Ogerpon-Shape' : null;
			if (!forme) return;
			if (forme === 'Spritzee-Blossom') {
				if (set.gender === 'F') return ['Only a male Spritzee can use Golden Flower.'];
				set.gender = 'M';
				set.moves = set.moves.filter(move => this.dex.toID(move) !== 'nastyplot')
					.map(move => this.dex.toID(move) === 'energyball' ? 'Jaroma' : move);
			}
			const target = this.dex.species.get(forme);
			const previous = original.id === target.id ? this.dex.species.get(original.baseSpecies) : original;
			const slot = (Object.keys(previous.abilities) as (keyof typeof previous.abilities)[])
				.find(key => this.dex.toID(previous.abilities[key]) === this.dex.toID(set.ability));
			const legalAbility = Object.values(target.abilities)
				.some(ability => this.dex.toID(ability) === this.dex.toID(set.ability));
			if (!legalAbility && slot !== undefined) set.ability = target.abilities[slot] || target.abilities[0];
			set.species = target.name;
			if (target.forceTeraType) set.teraType = target.forceTeraType;
		},
	},
	{
		name: "[Gen 9] Oops! All Petmodder! Random Battle",
		desc: `Pet Mods's Halloween Advent Calendar! Play with only Petmodder formes!`,
		mod: 'gen9halloween',
		threads: [
			`&bullet; <a href="https://docs.google.com/spreadsheets/d/1qiu_cQPA2Bvwjm690NxF61k6Ss7_TcR1P2IYtgtEcQo/">Info Sheet</a>`,
		],
		team: 'randomHallo',
		ruleset: ['[Gen 9] Pet Mods\'s Halloween! Random Battle', 'Dynamax Clause'],
	},
	{
		name: "[Gen 9] Pet Mods's Halloween! Random Battle",
		desc: `Pet Mods's Halloween Advent Calendar! Play with entirely new Pokemon, moves, abilities, and more.`,
		mod: 'gen9halloween',
		threads: [
			`&bullet; <a href="https://docs.google.com/spreadsheets/d/1qiu_cQPA2Bvwjm690NxF61k6Ss7_TcR1P2IYtgtEcQo/">Info Sheet</a>`,
		],
		team: 'randomHallo',
		ruleset: ['[Gen 9] Random Battle', 'Terastal Clause', 'Data Preview', 'Rubba Dub Sub Rule'],
	},
];
