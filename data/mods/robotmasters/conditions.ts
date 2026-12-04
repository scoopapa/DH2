export const Conditions: import('../../../sim/dex-conditions').ModdedConditionDataTable = {
	dustcrusherboost: {
		name: 'Dust Crusher boost',
		noCopy: true,
	},
	partiallytrapped: {
		name: 'partiallytrapped',
		duration: 5,
		durationCallback(target, source, sourceEffect) {
			// Black Hole Bomb gets three full residual ticks; the application turn also counts toward duration.
			if (sourceEffect?.id === 'blackholebomb') return 4;
			if (source?.hasItem('gripclaw')) return 7;
			return this.random(4, 6);
		},
		onStart(pokemon, source) {
			this.add('-activate', pokemon, 'move: ' + this.effectState.sourceEffect, '[of] ' + source);
			if (this.effectState.sourceEffect.id !== 'blackholebomb') {
				this.effectState.boundDivisor = source.hasItem('bindingband') ? 6 : 8;
			}
		},
		onResidualOrder: 13,
		onResidual(pokemon) {
			const source = this.effectState.source;
			const sourceEffect = this.effectState.sourceEffect;
			const isBlackHoleBomb = sourceEffect.id === 'blackholebomb';
			// G-Max Centiferno and G-Max Sandblast continue even after the user leaves the field.
			const gmaxEffect = ['gmaxcentiferno', 'gmaxsandblast'].includes(sourceEffect.id);
			if (source && (!source.isActive || source.hp <= 0 || !source.activeTurns) && !gmaxEffect) {
				delete pokemon.volatiles['partiallytrapped'];
				this.add('-end', pokemon, sourceEffect, '[partiallytrapped]', '[silent]');
				return;
			}
			if (isBlackHoleBomb) {
				this.boost({evasion: -1}, pokemon, source, this.dex.getActiveMove('blackholebomb'));
				return;
			}
			this.damage(pokemon.baseMaxhp / this.effectState.boundDivisor);
		},
		onEnd(pokemon) {
			this.add('-end', pokemon, this.effectState.sourceEffect, '[partiallytrapped]');
		},
		onTrapPokemon(pokemon) {
			const gmaxEffect = ['gmaxcentiferno', 'gmaxsandblast'].includes(this.effectState.sourceEffect.id);
			if (this.effectState.source?.isActive || gmaxEffect) pokemon.tryTrap();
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
