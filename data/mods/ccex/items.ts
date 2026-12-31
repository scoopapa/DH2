export const Items: {[itemid: string]: ModdedItemData} = {
	//mega stones
	shinyrod: {
		name: "Shiny Rod",
		spritenum: 576,
		megaStone: "Atsuko Kagari-Mega",
		megaEvolves: "Atsuko Kagari",
		itemUser: ["Atsuko Kagari", "Atsuko Kagari-Mega"],
		onTakeItem(item, source) {
			if (item.megaEvolves === source.baseSpecies.baseSpecies) return false;
			return true;
		},
		gen: 9,
		desc: "If held by Atsuko Kagari, this item allows her to Mega Evolve in battle.",
	},
	dragoncore: {
		name: "Dragon Core",
		megaStone: "Zane Julien-Mega",
		megaEvolves: "Zane Julien",
		itemUser: ["Zane Julien", "Zane Julien-Mega"],
		onTakeItem(item, source) {
			if (item.megaEvolves === source.baseSpecies.baseSpecies) return false;
			return true;
		},
		gen: 9,
		desc: "If held by Zane Julien, this item allows him to Mega Evolve in battle.",
	},
	luciferstrident: {
		name: "Lucifer's Trident",
		megaStone: "Charlie Morningstar-Mega",
		megaEvolves: "Charlie Morningstar",
		itemUser: ["Charlie Morningstar", "Charlie Morningstar-Mega"],
		onTakeItem(item, source) {
			if (item.megaEvolves === source.baseSpecies.baseSpecies) return false;
			return true;
		},
		gen: 9,
		desc: "If held by Charlie Morningstar, this item allows her to Mega Evolve in battle.",
	},
	vibraniumsuit: {
		name: "Vibranium Suit",
		megaStone: "Miles Morales-Mega",
		megaEvolves: "Miles Morales",
		itemUser: ["Miles Morales", "Miles Morales-Mega"],
		onTakeItem(item, source) {
			if (item.megaEvolves === source.baseSpecies.baseSpecies) return false;
			return true;
		},
		gen: 9,
		desc: "If held by Miles Morales, this item allows him to Mega Evolve in battle.",
	},
	assassindress: {
		name: "Assassin Dress",
		megaStone: "Yor Forger-Mega",
		megaEvolves: "Yor Forger",
		itemUser: ["Yor Forger", "Yor Forger-Mega"],
		onTakeItem(item, source) {
			if (item.megaEvolves === source.baseSpecies.baseSpecies) return false;
			return true;
		},
		gen: 9,
		desc: "If held by Yor Forger, this item allows her to Mega Evolve in battle.",
	},

	//z crystals
	meteoritebracelet: {
		name: "Meteorite Bracelet",
		desc: "If held by Toph Beifong with Meteor Mash, it can use Metalbending.",
		spritenum: 647,
		onTakeItem: false,
		zMove: "Metalbending",
		zMoveFrom: "Meteor Mash",
		itemUser: ["Toph Beifong"],
		gen: 9,
	},
	lasagna: {
		name: "Lasagna",
		desc: "If held by Garfield with Knock Off, it can use Snack Attack.",
		onTakeItem: false,
		zMove: "Snack Attack",
		zMoveFrom: "Knock Off",
		itemUser: ["Garfield"],
		gen: 9,
	},
	archpriestsscepter: {
		name: "Archpriest's Scepter",
		desc: "If held by Goddess Aqua with Psyshock, it can use God Blow.",
		onTakeItem: false,
		zMove: "God Blow",
		zMoveFrom: "Psyshock",
		itemUser: ["Goddess Aqua"],
		gen: 9,
	},
	vermtechgear: {
		name: "Verm-Tech Gear",
		desc: "If held by The Verminator with Verm-Tech Net, it can use Depelter Turbo.",
		spritenum: 647,
		onTakeItem: false,
		zMove: "Depelter Turbo",
		zMoveFrom: "Verm-Tech Net",
		itemUser: ["The Verminator"],
		gen: 9,
	},
	acmecatalog: {
		name: "ACME Catalog",
		desc: "When Wile E. Coyote equips this item, he can upgrade Dynamite Trap into ACME Incendiary Minefield.",
		onTakeItem: false,
		zMove: "ACME Incendiary Minefield",
		zMoveFrom: "Dynamite Trap",
		itemUser: ["Wile E. Coyote"],
		gen: 9,
		},
		
	},

	
	//sig item
	matrixofleadership: {
		name: "Matrix of Leadership",
		desc: "Optimus Prime: Clear Amulet + 1.2x STABs.",
		itemUser: ["Optimus Prime"],
		spritenum: 734,
		fling: {
			basePower: 30,
		},
		onTryBoost(boost, target, source, effect) {
			if (source && target === source) return;
			let showMsg = false;
			let i: BoostID;
			for (i in boost) {
				if (boost[i]! < 0) {
					delete boost[i];
					showMsg = true;
				}
			}
			if (showMsg && !(effect as ActiveMove).secondaries && effect.id !== 'octolock') {
				this.add('-fail', target, 'unboost', '[from] item: Matrix of Leadership', '[of] ' + target);
			}
		},
		onBasePowerPriority: 15,
		onBasePower(basePower, user, target, move) {
			if (user.baseSpecies.num === 6 && (move.type === 'Steel' || move.type === 'Fighting')) {
				return this.chainModify([4915, 4096]);
			}
		},
		onTakeItem(item, pokemon, source) {
			if (source?.baseSpecies.num === 6 || pokemon.baseSpecies.num === 6) {
				return false;
			}
			return true;
		},
		num: -3,
		gen: 9,
	},
	animusscroll: { // TODO: NOT CODED YET
		name: "Animus Scroll",
		fling: {
			basePower: 30,
		},
		shortDesc: "If equipped, allows Darkstalker to select Enchantment. The move cannot be selected if this item is removed.",
	},
};
