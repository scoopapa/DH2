export const Conditions: import('../../../sim/dex-conditions').ModdedConditionDataTable = {
	rolloutstorage: {
		name: 'rolloutstorage',
		duration: 2,
		onBasePower(relayVar, source, target, move) {
			let bp = Math.max(1, move.basePower);
			bp *= 2 ** source.volatiles['rolloutstorage'].contactHitCount;
			if (source.volatiles['defensecurl']) {
				bp *= 2;
			}
			source.removeVolatile('rolloutstorage');
			return bp;
		},
	},
	revalisgaletailwind: {
    name: "Revali's Gale",
    duration: 1,
    durationCallback(target, source) {
        if (source?.hasAbility('persistent')) {
            this.add('-activate', source, 'ability: Persistent', '[move] Revali\'s Gale');
            return 2;
        }
        return 1;
    },
    onSideStart(side, source) {
        this.add('-sidestart', side, 'move: Revali\'s Gale');
    },
    onModifySpe(spe) {
        return this.chainModify(2);
    },
    onSideResidualOrder: 26,
    onSideResidualSubOrder: 5,
    onSideEnd(side) {
        this.add('-sideend', side, 'move: Revali\'s Gale');
    },
},
permafrost: {
    name: 'Permafrost',
    effectType: 'Weather',
    duration: 0,

    onModifyDefPriority: 10,
    onModifyDef(def, pokemon) {
        if (pokemon.hasType('Ice')) {
            return this.chainModify(1.5);
        }
    },

    onModifySpePriority: 10,
    onModifySpe(spe, pokemon) {
        if (!pokemon.hasType('Ice', 'Water', 'Steel')) {
            return this.chainModify(0.66);
        }
    },

    onFieldStart(field, source, effect) {
        this.add('-weather', 'Permafrost', '[from] ability: ' + effect.name, `[of] ${source}`);
    },

    onFieldResidualOrder: 1,
    onFieldResidual() {
        this.add('-weather', 'Permafrost', '[upkeep]');
        this.eachEvent('Weather');
    },

    onFieldEnd() {
        this.add('-weather', 'none');
    },
},
daruksmagiccoat: {
    name: "Daruk's Protection",
    duration: 1,

    onStart(target) {
        this.add('-singleturn', target, "move: Magic Coat");
    },

    onTryHitPriority: 4,

    onTryHit(target, source, move) {
        if (
            target === source ||
            move.hasBounced ||
            !move.flags['reflectable'] ||
            target.isSemiInvulnerable()
        ) {
            return;
        }

        const newMove = this.dex.getActiveMove(move.id);
        newMove.hasBounced = true;

        this.actions.useMove(newMove, target, { target: source });
        return null;
    },

    onAllyTryHitSide(target, source, move) {
        if (
            target.isAlly(source) ||
            move.hasBounced ||
            !move.flags['reflectable'] ||
            target.isSemiInvulnerable()
        ) {
            return;
        }

        const newMove = this.dex.getActiveMove(move.id);
        newMove.hasBounced = true;

        this.actions.useMove(newMove, this.effectState.target, { target: source });
        move.hasBounced = true;

        return null;
    },
},
miphasgrace: {
	name: "miphasgrace",

	onFaint(pokemon) {
		const data = this.effectState as any;
		if (!data.targets) return;

		const entry = data.targets.find((entry: any) => entry.pokemon === pokemon);
		if (!entry || entry.faintTurn !== null) return;

		entry.faintTurn = this.turn;
		this.add('-activate', pokemon, "move: Mipha's Grace");
	},

	onSideResidual(side) {
		const data = this.effectState as any;
		if (!data.targets) return;

		for (const entry of [...data.targets]) {
			if (entry.faintTurn === null) continue;
			if (entry.lastCountedTurn === this.turn) continue;
			if (this.turn <= entry.faintTurn) continue;

			entry.lastCountedTurn = this.turn;
			entry.turnsPassed++;

			if (entry.turnsPassed < 2) continue;

			const pokemon = entry.pokemon;

			// the pokemon has to still be fainted to get revived
			if (!pokemon.fainted) {
				data.targets = data.targets.filter((e: any) => e !== entry);
				continue;
			}

			pokemon.fainted = false;
			pokemon.faintQueued = false;
			pokemon.subFainted = false;
			pokemon.status = '';

			pokemon.hp = 1; 
			// needed so hp functions work
			pokemon.sethp(Math.max(1, Math.min(entry.reviveHP, pokemon.maxhp)));

			side.pokemonLeft++;

			this.add('-heal', pokemon, pokemon.getHealth, '[from] move: Mipha\'s Grace');

			data.targets = data.targets.filter((e: any) => e !== entry);
		}

		if (!data.targets.length) {
			side.removeSideCondition('miphasgrace');
		}
	},
},
};
