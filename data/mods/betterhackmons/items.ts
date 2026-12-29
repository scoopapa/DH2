export const Items: {[itemid: string]: ModdedItemData} = {
	//unchanged
	burndrive: {
		inherit: true,
		isNonstandard: null,
	},
	chilldrive: {
		inherit: true,
		isNonstandard: null,
	},
	dousedrive: {
		inherit: true,
		isNonstandard: null,
	},
	shockdrive: {
		inherit: true,
		isNonstandard: null,
	},
	
	//slate 1
	mail: {
		inherit: true,
		shortDesc: "Cannot be removed by any means.",
		rating: 3,
		onTakeItem: false,
		isNonstandard: null,
	},
	
	//slate 2
	skarmorite: {
		inherit: true,
		isNonstandard: null,
	},

	//slate 3
	ironball: {
		inherit: true,
		shortDesc: "Iron Ball + Physical attacks have 1.5x power in Gravity.",
		rating: 3,
		onBasePowerPriority: 15,
		onBasePower(basePower, user, target, move) {
			if (this.field.getPseudoWeather('gravity') && move.category === "Physical") {
				return this.chainModify(1.5);
			}
		},
	},
	
	//slate 4
	dragonfang: {
		inherit: true,
		rating: 3,
		shortDesc: "On switchin, holder gains the Dragon typing.",
		onBasePower: undefined,
		onSwitchIn(pokemon) {
			if (!pokemon.addType('Dragon')) return;
			this.add('-start', pokemon, 'typeadd', 'Dragon', '[from] item: Dragon Fang');
		},
	},
	ringtarget: {
		inherit: true,
		rating: 3,
		shortDesc: "Ring Target + An attacker making contact can receive it.",
		onHit(target, source, move) {
			if (source && source !== target && !source.item && move && this.checkMoveMakesContact(move, source, target)) {
				const barb = target.takeItem();
				if (!barb) return; // Gen 4 Multitype
				source.setItem(barb);
			}
		},
	},
	
	//reordering
	//down
	aguavberry: {
		inherit: true,
		rating: 2,
	},
	expertbelt: {
		inherit: true,
		rating: 2,
	},
	figyberry: {
		inherit: true,
		rating: 2,
	},
	iapapaberry: {
		inherit: true,
		rating: 2,
	},
	magoberry: {
		inherit: true,
		rating: 2,
	},
	mentalherb: {
		inherit: true,
		rating: 2,
	},
	powerherb: {
		inherit: true,
		rating: 2,
	},
	salacberry: {
		inherit: true,
		rating: 2,
	},
	wikiberry: {
		inherit: true,
		rating: 2,
	},
	
	//up
	abilityshield: {
		inherit: true,
		rating: 3,
	},
	covertcloak: {
		inherit: true,
		rating: 3,
	},
	ejectbutton: {
		inherit: true,
		rating: 3,
	},
	flameorb: {
		inherit: true,
		rating: 3,
	},
	redcard: {
		inherit: true,
		rating: 3,
	},
	shedshell: {
		inherit: true,
		rating: 3,
	},
	toxicorb: {
		inherit: true,
		rating: 3,
	},
}
