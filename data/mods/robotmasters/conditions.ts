export const Conditions: import('../../../sim/dex-conditions').ModdedConditionDataTable = {
	tailwindplus: {
		name: "TailwindPlus",
		duration: 4,
		durationCallback(target, source) {
			return source?.hasAbility('persistent') ? 6 : 4;
		},
		onSideStart(side) {
			// TailwindPlus uses the same activation rules and duration as Tailwind.
			if (side.sideConditions['tailwind']) return false;
			side.addSideCondition("tailwind", this.effectState.source, this.effectState.sourceEffect);
			this.add("-sidestart", side, "move: TailwindPlus");
		},
		onAnyInvulnerabilityPriority: 1,
		onAnyAccuracy(accuracy, target, source, move) {
			if (source?.side === this.effectState.target && move?.flags["wind"]) return true;
			return accuracy;
		},
		onAnyInvulnerability(target, source, move) {
			if (source?.side === this.effectState.target && move?.flags["wind"]) return 0;
		},
		onSideEnd(side) {
			side.removeSideCondition("tailwind");
			this.add("-sideend", side, "move: TailwindPlus");
		},
	},
	gravityplusminimize: {
		name: "GravityPlus Minimize",
		noCopy: true,
		onStart(pokemon) {
			pokemon.addVolatile(
				'minimize',
				this.effectState.source,
				this.effectState.sourceEffect
			);
		},
		onEnd(pokemon) {
			pokemon.removeVolatile('minimize');
		},
	},
	gravityplus: {
		name: "GravityPlus",
		duration: 5,
		durationCallback(source) {
			return source?.hasAbility('persistent') ? 7 : 5;
		},
		onFieldStart(field, source) {
			// GravityPlus follows Gravity's native duplicate-use failure behavior.
			if (this.field.pseudoWeather['gravity']) return false;
			this.field.addPseudoWeather('gravity', source, this.dex.getActiveMove('gravity'));
			this.add('-fieldstart', 'move: GravityPlus');

			// Apply Minimize's move interaction without its Evasion boost.
			for (const pokemon of this.getAllActive()) {
				if (!pokemon.volatiles['minimize']) {
					pokemon.addVolatile('gravityplusminimize', source, this.effectState.sourceEffect);
				}
			}
		},
		onSwitchIn(pokemon) {
			// Pokemon entering during GravityPlus receive the same interaction.
			if (!pokemon.volatiles['minimize']) {
				pokemon.addVolatile(
					'gravityplusminimize',
					this.effectState.source,
					this.effectState.sourceEffect
				);
			}
		},
		onFieldEnd() {
			// Remove only Minimize effects created by GravityPlus.
			for (const pokemon of this.getAllActive()) {
				pokemon.removeVolatile('gravityplusminimize');
			}
			this.field.removePseudoWeather('gravity');
			this.add('-fieldend', 'move: GravityPlus');
		},
	},
	partiallytrapped: {
		inherit: true,
		durationCallback(target, source, effect) {
			// Residual duration is decremented before callbacks, so 4 gives BHB three residual ticks.
			if (effect?.id === 'blackholebomb') return 4;
			if (source?.hasItem('gripclaw')) return 8;
			return this.random(5, 7);
		},
		onStart(pokemon, source) {
			this.add('-activate', pokemon, 'move: ' + this.effectState.sourceEffect, '[of] ' + source);
			this.effectState.boundDivisor = source.hasItem('bindingband') ? 6 : 8;
		},
		onResidualOrder: 13,
		onResidual(pokemon) {
			const source = this.effectState.source;
			// G-Max Centiferno and G-Max Sandblast continue even after the user leaves the field.
			const gmaxEffect = ['gmaxcentiferno', 'gmaxsandblast'].includes(this.effectState.sourceEffect.id);
			if (source && (!source.isActive || source.hp <= 0 || !source.activeTurns) && !gmaxEffect) {
				delete pokemon.volatiles['partiallytrapped'];
				this.add('-end', pokemon, this.effectState.sourceEffect, '[partiallytrapped]', '[silent]');
				return;
			}
			if (this.effectState.sourceEffect.id === 'blackholebomb') {
				this.boost({evasion: -1}, pokemon, source, this.dex.getActiveMove('blackholebomb'));
				const volatile = pokemon.volatiles['partiallytrapped'];
				volatile.evasionDrops = (volatile.evasionDrops || 0) + 1;
				if (volatile.evasionDrops >= 3) pokemon.removeVolatile('partiallytrapped');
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
