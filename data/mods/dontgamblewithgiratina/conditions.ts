export const Conditions: {[id: string]: ModdedConditionData} = {
	raindance: {
		inherit: true,
		name: 'RainDance',
		effectType: 'Weather',
		duration: 5,
		durationCallback(source, effect) {
			if (source?.hasItem('damprock')) {
				return 8;
			}
			return 5;
		},
		onWeatherModifyDamage(damage, attacker, defender, move) {
			if (move.id === 'ragingflame' && attacker.effectiveWeather() === 'raindance') {
				this.debug('Raging Flame Weather Suppression Ignore');
				return this.chainModify(1.0);
			}
			if (defender.effectiveWeather() !== 'raindance') return;
			if (move.type === 'Water') {
				this.debug('rain water boost');
				return this.chainModify(1.5);
			}
			if (move.type === 'Fire') {
				this.debug('rain fire suppress');
				return this.chainModify(0.5);
			}
		},
		onFieldStart(field, source, effect) {
			if (effect?.effectType === 'Ability') {
				if (this.gen <= 5) this.effectState.duration = 0;
				this.add('-weather', 'RainDance', '[from] ability: ' + effect.name, `[of] ${source}`);
			} else {
				this.add('-weather', 'RainDance');
			}
		},
		onFieldResidualOrder: 1,
		onFieldResidual() {
			this.add('-weather', 'RainDance', '[upkeep]');
			this.eachEvent('Weather');
		},
		onFieldEnd() {
			this.add('-weather', 'none');
		},
	},

	ownedsoul: {
		name: 'ownedsoul',
		onStart(target, source, sourceEffect) {
			if (sourceEffect?.id === 'ownedsoul') {
				this.add('-status', target, 'ownedsoul', '[from] item: Soul Contract');
			} else if (sourceEffect?.effectType === 'Ability') {
				this.add('-status', target, 'ownedsoul', '[from] ability: ' + sourceEffect.name, `[of] ${source}`);
			} else {
				this.add('-status', target, 'ownedsoul');
			}
		},
		// Damage reduction is handled directly in the sim/battle.js damage function
		onResidualOrder: 10,
		onResidual(pokemon) {
			this.damage(pokemon.baseMaxhp / 6);
		},
	},

	endgame: {
		name: "Endgame",
		duration: 8,
		onFieldStart() {
			this.add('-message', "The endgame has begun. Checkmate.");
			this.add('-fieldstart', 'Endgame');
		},
		onFieldResidualOrder: 27,
		onFieldResidualSubOrder: 7,
		onFieldEnd() {
			this.add('-message', "The battle has equalized.");
			this.add('-fieldend', 'Endgame');
		},
	},
};
