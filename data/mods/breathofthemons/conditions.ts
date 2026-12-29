export const Conditions: {[id: string]: ModdedConditionData} = {
	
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
            return this.chainModify(2703, 4096);
			// this is equivalent to 0.66, but for decimals it only accepts 0.5, 1.5, etc (same as stuff like lorb)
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
	graced: {
		name: "Graced",
		duration: 2,

		onSourceModifyDamage(damage, source, target, move) {
			if (!damage || !move || move.category === 'Status') return;

			this.effectState.graceUsed = true;
			return this.chainModify(0.5);
		},

		onAfterMove(source, target, move) {
			if (this.effectState.graceUsed) {
				this.effectState.graceUsed = false;
				target.removeVolatile('graced');
			}
		},
	},
};
