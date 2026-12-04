export const Conditions: import('../../../sim/dex-conditions').ModdedConditionDataTable = {
	dustcrusherboost: {
		name: 'Dust Crusher boost',
		noCopy: true,
	},
	blackholebombtrap: {
		name: 'Black Hole Bomb trap',
		noCopy: true,
		duration: 4,
		onStart(pokemon, source) {
			this.add('-activate', pokemon, 'move: Black Hole Bomb', '[of] ' + source);
		},
		onResidualOrder: 13,
		onResidual(pokemon) {
			const source = this.effectState.source;
			if (source && (!source.isActive || source.hp <= 0 || !source.activeTurns)) {
				pokemon.removeVolatile('blackholebombtrap');
				return;
			}
			this.boost({evasion: -1}, pokemon, source, this.dex.getActiveMove('blackholebomb'));
		},
		onTrapPokemon(pokemon) {
			if (this.effectState.source?.isActive) pokemon.tryTrap();
		},
	},

	flashstopper: {
		name: "Flash Stopper",
		noCopy: true,
		duration: 4,
		onStart(target) {
			target.boosts.spe = -3;
			target.boosts.evasion = -3;
			target.updateSpeed();
			this.add('-setboost', target, 'spe', -3);
			this.add('-setboost', target, 'evasion', -3);
		},
		onRestart(target) {
			this.effectState.duration = 4;
			target.boosts.spe = -3;
			target.boosts.evasion = -3;
			target.updateSpeed();
			this.add('-setboost', target, 'spe', -3);
			this.add('-setboost', target, 'evasion', -3);
		},
		onResidual(target) {
			target.boosts.spe = this.clampIntRange(target.boosts.spe + 1, -6, 6);
			target.boosts.evasion = this.clampIntRange(target.boosts.evasion + 1, -6, 6);
			target.updateSpeed();
			this.add('-setboost', target, 'spe', target.boosts.spe);
			this.add('-setboost', target, 'evasion', target.boosts.evasion);
		},
	},
	sharpsteel: {
		name: "Sharp Steel",
		onSideStart(side) {
			this.add('-sidestart', side, 'move: Sharp Steel');
		},
		onSwitchIn(pokemon) {
			if (pokemon.hasItem('heavydutyboots')) return;
			const steelHazard = this.dex.getActiveMove('stealthrock');
			steelHazard.type = 'Steel';
			const typeMod = this.clampIntRange(pokemon.runEffectiveness(steelHazard), -6, 6);
			this.damage(pokemon.maxhp * (2 ** typeMod) / 8);
		},
	},
};
