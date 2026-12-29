export const Scripts: {[k: string]: ModdedBattleScriptsData} = {
	gen: 9,
	teambuilderConfig: {
		excludeStandardTiers: true,
		customTiers: ['santa'],
	},
	init() {
		this.modData("Learnsets", "flygon").learnset.dragonhammer = ["9L1"];
		this.modData("Learnsets", "tropius").learnset.dragonhammer = ["9L1"];
		this.modData("Learnsets", "tropius").learnset.gunkshot = ["9L1"];
		this.modData("Learnsets", "tropius").learnset.flareblitz = ["9L1"];
		this.modData("Learnsets", "arctovish").learnset.thulianmaw = ["9L1"];
		this.modData("Learnsets", "arctovish").learnset.polarflare = ["9L1"];
		this.modData("Learnsets", "arctovish").learnset.relicsong = ["9L1"];
		this.modData("Learnsets", "golduck").learnset.shadowball = ["9L1"];
		this.modData("Learnsets", "golduck").learnset.painsplit = ["9L1"];
		this.modData("Learnsets", "golduck").learnset.hex = ["9L1"];
		this.modData("Learnsets", "golduck").learnset.thunderwave = ["9L1"];
		this.modData("Learnsets", "golduck").learnset.expandingforce = ["9L1"];
		this.modData("Learnsets", "golduck").learnset.shadowsneak = ["9L1"];
		this.modData("Learnsets", "golduck").learnset.recover = ["9L1"];
		this.modData("Learnsets", "golduck").learnset.thunderbolt = ["9L1"];
		this.modData("Learnsets", "quagsire").learnset.wavecrash = ["9L1"];
		this.modData("Learnsets", "drapion").learnset.ceaselessedge = ["9L1"];
		this.modData("Learnsets", "drapion").learnset.suckerpunch = ["9L1"];
		this.modData("Learnsets", "drapion").learnset.sacredsword = ["9L1"];
		this.modData("Learnsets", "drapion").learnset.aquacutter = ["9L1"];
		
		this.modData("Learnsets", "hydreigon").learnset.paraboliccharge = ["9L1"];
		this.modData("Learnsets", "hydreigon").learnset.muddywater = ["9L1"];
		this.modData("Learnsets", "hydreigon").learnset.soak = ["9L1"];
		this.modData("Learnsets", "sylveon").learnset.fakeout = ["9L1"];
		this.modData("Learnsets", "sylveon").learnset.volttackle = ["9L1"];
		this.modData("Learnsets", "electivire").learnset.astonish = ["9L1"];
		this.modData("Learnsets", "electivire").learnset.belch = ["9L1"];
		this.modData("Learnsets", "electivire").learnset.headsmash = ["9L1"];
		this.modData("Learnsets", "donphan").learnset.astonish = ["9L1"];
		this.modData("Learnsets", "donphan").learnset.leer = ["9L1"];
		this.modData("Learnsets", "donphan").learnset.slash = ["9L1"];
		this.modData("Learnsets", "donphan").learnset.smog = ["9L1"];
		this.modData("Learnsets", "lanturn").learnset.rocksmash = ["9L1"];
		this.modData("Learnsets", "lanturn").learnset.roost = ["9L1"];
		this.modData("Learnsets", "munkidori").learnset.covet = ["9L1"];
		this.modData("Learnsets", "munkidori").learnset.doublekick = ["9L1"];
		this.modData("Learnsets", "munkidori").learnset.headsmash = ["9L1"];
		this.modData("Learnsets", "munkidori").learnset.morningsun = ["9L1"];
		this.modData("Learnsets", "munkidori").learnset.thrash = ["9L1"];
		this.modData("Learnsets", "munkidori").learnset.mist = ["9L1"];
		this.modData("Learnsets", "munkidori").learnset.psybeam = ["9L1"];
		this.modData("Learnsets", "munkidori").learnset.soak = ["9L1"];
		this.modData("Learnsets", "munkidori").learnset.suckerpunch = ["9L1"];
		this.modData("Learnsets", "klawf").learnset.counter = ["9L1"];
		this.modData("Learnsets", "sandyshocks").learnset.drillpeck = ["9L1"];
		this.modData("Learnsets", "sandyshocks").learnset.flatter = ["9L1"];
		this.modData("Learnsets", "sandyshocks").learnset.perishsong = ["9L1"];
		this.modData("Learnsets", "sandyshocks").learnset.skyattack = ["9L1"];
		this.modData("Learnsets", "sandyshocks").learnset.whirlwind = ["9L1"];
		this.modData("Learnsets", "duraludon").learnset.ancientpower = ["9L1"];
		this.modData("Learnsets", "duraludon").learnset.bite = ["9L1"];
		this.modData("Learnsets", "duraludon").learnset.counter = ["9L1"];
		this.modData("Learnsets", "duraludon").learnset.dragonrush = ["9L1"];
		this.modData("Learnsets", "duraludon").learnset.irontail = ["9L1"];
		this.modData("Learnsets", "falinks").learnset.spitup = ["9L1"];
		this.modData("Learnsets", "falinks").learnset.stockpile = ["9L1"];
		this.modData("Learnsets", "falinks").learnset.swallow = ["9L1"];
		this.modData("Learnsets", "falinks").learnset.whirlwind = ["9L1"];
		this.modData("Learnsets", "chandelure").learnset.aquajet = ["9L1"];
		this.modData("Learnsets", "chandelure").learnset.bellydrum = ["9L1"];
		this.modData("Learnsets", "chandelure").learnset.copycat = ["9L1"];
		this.modData("Learnsets", "chandelure").learnset.perishsong = ["9L1"];
		this.modData("Learnsets", "chandelure").learnset.present = ["9L1"];
		this.modData("Learnsets", "chandelure").learnset.sing = ["9L1"];
		this.modData("Learnsets", "chandelure").learnset.soak = ["9L1"];
		this.modData("Learnsets", "chandelure").learnset.supersonic = ["9L1"];
		this.modData("Learnsets", "chandelure").learnset.tickle = ["9L1"];
		this.modData("Learnsets", "ditto").learnset.defensecurl = ["9L1"];
		this.modData("Learnsets", "ditto").learnset.rollout = ["9L1"];
		this.modData("Learnsets", "ditto").learnset.suckerpunch = ["9L1"];
		this.modData("Learnsets", "delibird").learnset.belch = ["9L1"];
		this.modData("Learnsets", "delibird").learnset.bellydrum = ["9L1"];
		this.modData("Learnsets", "delibird").learnset.block = ["9L1"];
		this.modData("Learnsets", "delibird").learnset.stomp = ["9L1"];
		this.modData("Learnsets", "sneaselhisui").learnset.feint = ["9L1"];
		this.modData("Learnsets", "sneaselhisui").learnset.icehammer = ["9L1"];
		this.modData("Learnsets", "sneaselhisui").learnset.quash = ["9L1"];
		this.modData("Learnsets", "sneaselhisui").learnset.acidarmor = ["9L1"];
		this.modData("Learnsets", "sneaselhisui").learnset.clearsmog = ["9L1"];
		this.modData("Learnsets", "sneaselhisui").learnset.powersplit = ["9L1"];
	},
	pokemon: {
		setStatus(
			status: string | Condition,
			source: Pokemon | null = null,
			sourceEffect: Effect | null = null,
			ignoreImmunities = false
		) {
			if (!this.hp) return false;
			status = this.battle.dex.conditions.get(status);
			if (this.battle.event) {
				if (!source) source = this.battle.event.source;
				if (!sourceEffect) sourceEffect = this.battle.effect;
			}
			if (!source) source = this;

			if (this.status === status.id) {
				if ((sourceEffect as Move)?.status === this.status) {
					this.battle.add('-fail', this, this.status);
				} else if ((sourceEffect as Move)?.status) {
					this.battle.add('-fail', source);
					this.battle.attrLastMove('[still]');
				}
				return false;
			}

			if (!ignoreImmunities && status.id &&
					!(source?.hasAbility('corrosion') && ['tox', 'psn'].includes(status.id))) {
				// the game currently never ignores immunities
				if (!this.runStatusImmunity(status.id === 'tox' ? 'psn' : status.id)) {
					this.battle.debug('immune to status');
					if ((sourceEffect as Move)?.status) {
						this.battle.add('-immune', this);
					}
					return false;
				}
			}
			const prevStatus = this.status;
			const prevStatusState = this.statusState;
			if (status.id) {
				const result: boolean = this.battle.runEvent('SetStatus', this, source, sourceEffect, status);
				if (!result) {
					this.battle.debug('set status [' + status.id + '] interrupted');
					return result;
				}
			}

			this.status = status.id;
			this.statusState = {id: status.id, target: this};
			if (source) this.statusState.source = source;
			if (status.duration) this.statusState.duration = status.duration;
			if (status.durationCallback) {
				this.statusState.duration = status.durationCallback.call(this.battle, this, source, sourceEffect);
			}

			if (status.id && !this.battle.singleEvent('Start', status, this.statusState, this, source, sourceEffect)) {
				this.battle.debug('status start [' + status.id + '] interrupted');
				// cancel the setstatus
				this.status = prevStatus;
				this.statusState = prevStatusState;
				return false;
			}
			if (status.id && !this.battle.runEvent('AfterSetStatus', this, source, sourceEffect, status)) {
				return false;
			}
			return true;
		}
	},
};
