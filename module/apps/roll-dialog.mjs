import { bindBonus } from "../helpers/sheet-tools.mjs";
import { SYSTEM_ID } from "../helpers/config.mjs";
import { criticalRangeText, percentileTotal, classifyAbilityOutcome, renderAbilityOutcome } from "../helpers/roll-outcomes.mjs";
const { HandlebarsApplicationMixin } = foundry.applications.api;

const EUREKA_SKILL_SETS = new Set(["action", "knowledge", "social"]);

/**
 * AppV2-based roll dialog for How To Be A Hero system
 * @extends {foundry.applications.api.ApplicationV2}
 */
export class HowToBeAHeroRollDialog extends HandlebarsApplicationMixin(foundry.applications.api.ApplicationV2) {
  
  static DEFAULT_OPTIONS = {
    classes: ["how-to-be-a-hero", "roll-dialog"],
    tag: "dialog",
    position: {
      width: 400,
      height: "auto"
    },
    window: {
      title: "HTBAH.RollDialog.Title",
      resizable: false,
      minimizable: false,
      controls: []
    },
    actions: {
      roll: HowToBeAHeroRollDialog.prototype._onRoll,
      cancel: HowToBeAHeroRollDialog.prototype._onCancel,
      updateBonus: HowToBeAHeroRollDialog.prototype._onUpdateBonus,
      submit: HowToBeAHeroRollDialog.prototype._onSubmit
    }
  };

  static PARTS = {
    form: {
      template: "systems/how-to-be-a-hero/templates/dialogs/roll-dialog.hbs"
    }
  };

  constructor(options = {}) {
    const itemName = options.item?.name || game.i18n.localize("HTBAH.UNKNOWN");
    const localizedTitle = game.i18n.format("HTBAH.ROLLDIALOG.ROLLITEM", { item: itemName });
    const appOptions = foundry.utils.mergeObject(options, {
      window: { title: localizedTitle }
    }, { inplace: false });
    super(appOptions);
    this.item = options.item;
    this.actor = options.actor ?? options.item?.actor ?? null;
    this.skillSetId = options.skillSetId ?? options.item?.system?.skillSet ?? null;
    this.baseFormula = options.baseFormula || "1d10";
    this.rollType = options.rollType || "check";
    this.isParry = options.isParry || false;
    this.magicUseData = options.magicUseData ?? null;
    this.bonus = 0;
    this.#resolve = null;
    this.#reject = null;
  }

  #resolve;
  #reject;

  get title() {
    return game.i18n.format("HTBAH.RollDialog.RollItem", { 
      item: this.item?.name || game.i18n.localize("HTBAH.Unknown") 
    });
  }

  /** @override */
  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    
    context.itemName = this.item?.name || game.i18n.localize("HTBAH.Unknown");
    context.baseFormula = this.baseFormula;
    context.bonus = this.bonus;
    context.difficulty = this._getDifficultyLevel();
    context.finalFormula = this._calculateFinalFormula(this.bonus);
    
    return context;
  }

  /**
   * Get the difficulty level for the item
   * @returns {number} The difficulty level
   */
  _getDifficultyLevel() {
    if (!this.item) return 0;
    return this.item.system?.total ?? this.item.system?.value ?? 0;
  }

  /** @override */
  async _onRender(context, options) {
    super._onRender(context, options);
    
    bindBonus(this.element);
    // Focus the bonus input for better UX
    const bonusInput = this.element.querySelector('input[name="bonus"]');
    if (bonusInput) {
      bonusInput.focus();
      bonusInput.select();
      
      // Add immediate input event listener for real-time formula updates
      bonusInput.addEventListener('input', (event) => {
        this._handleBonusInput(event);
      });
      
      // Also listen for keyup for better responsiveness
      bonusInput.addEventListener('keyup', (event) => {
        this._handleBonusInput(event);
      });
    }
    
    // Set initial label based on current bonus value
    this._updateBonusLabel(this.bonus);
    this._showRanges();
  }

  _showRanges() {
    const row = this.element.querySelector("[data-critical-range]");
    if (!row || this.item?.type !== "ability" || !/^1?[dw]100$/i.test(this.baseFormula.trim())) return;
    row.hidden = false;
    row.textContent = criticalRangeText(Number(this._getDifficultyLevel()) + this.bonus, this.item.isSkillSet);
  }

  /**
   * Calculate the final formula based on bonus input
   * @param {number} bonus - The bonus to apply
   * @returns {string} The final roll formula display
   */
  _calculateFinalFormula(bonus) {
    // For weapon damage rolls, show the bonus in the roll formula itself
    if (this.item && ["weapon", "magic"].includes(this.item.type)) {
      const bonusStr = bonus === 0 ? '' : (bonus > 0 ? `+${bonus}` : `${bonus}`);
      return `${this.baseFormula}${bonusStr}`;
    }
    
    // For ability rolls, show vs target value
    const difficulty = this._getDifficultyLevel();
    const bonusStr = bonus === 0 ? '' : (bonus > 0 ? ` +${bonus}` : ` ${bonus}`);
    return `${this.baseFormula} vs ${Number(difficulty) + bonus}${bonus ? " (" + difficulty + bonusStr + ")" : ""}`;
  }

  /**
   * Get the actual dice formula for rolling
   * @returns {string} The dice formula
   */
  _getRollFormula() {
    // Weapon damage and magic ability rolls include their optional bonus directly.
    if (this.item && ["weapon", "magic"].includes(this.item.type)) {
      const bonusStr = this.bonus === 0 ? '' : (this.bonus > 0 ? `+${this.bonus}` : `${this.bonus}`);
      return `${this.baseFormula}${bonusStr}`;
    }
    return this.baseFormula;
  }

  /**
   * Handle bonus input changes immediately for real-time updates
   * @param {Event} event - The input event
   */
  _handleBonusInput(event) {
    const newBonus = parseInt(event.target.value) || 0;
    if (newBonus !== this.bonus) {
      this.bonus = newBonus;
      
      // Update the final formula display immediately
      const resultFormula = this.element.querySelector('.result-formula');
      if (resultFormula) {
        resultFormula.textContent = this._calculateFinalFormula(this.bonus);
      }
      
      // Update the label based on bonus/malus
      this._updateBonusLabel(newBonus);
      this._showRanges();
    }
  }

  /**
   * Update the bonus/malus label based on the value
   * @param {number} value - The bonus/malus value
   */
  _updateBonusLabel(value) {
    const label = this.element.querySelector('label[for="dice-bonus"]');
    const hint = this.element.querySelector('.hint');
    
    if (label && hint) {
      if (value < 0) {
        label.textContent = game.i18n.localize("HTBAH.RollDialog.Malus");
        hint.textContent = game.i18n.localize("HTBAH.RollDialog.MalusHint");
      } else {
        // Default to "Bonus" for zero and positive values
        label.textContent = game.i18n.localize("HTBAH.RollDialog.Bonus");
        hint.textContent = game.i18n.localize("HTBAH.RollDialog.BonusHint");
      }
    }
  }

  /**
   * Handle updating the bonus value (called by AppV2 action system)
   * @param {PointerEvent} event - The triggering event
   * @param {HTMLElement} target - The target element
   */
  async _onUpdateBonus(event, target) {
    // This is handled by the real-time input listener, but kept for compatibility
    this._handleBonusInput(event);
  }

  /**
   * Handle form submission (Enter key or submit button)
   * @param {SubmitEvent} event - The form submit event
   * @param {HTMLElement} target - The target element
   */
  async _onSubmit(event, target) {
    event.preventDefault();
    // Only trigger roll for actual form submissions (Enter key), not mouse events
    if (event.type === 'submit') {
      return this._onRoll(event, target);
    }
  }

  /**
   * Handle roll button click
   * @param {PointerEvent} event - The triggering event
   * @param {HTMLElement} target - The target element
   */
  async _onRoll(event, target) {
    event.preventDefault();
    
    if (this._rolling) return;
    this._rolling = true;
    // Ensure we have the latest bonus value from the input
    const bonusInput = this.element.querySelector('input[name="bonus"]');
    if (bonusInput) {
      this.bonus = parseInt(bonusInput.value) || 0;
    }
    
    const rollFormula = this._getRollFormula();
    const displayFormula = this._calculateFinalFormula(this.bonus);
    console.log(`HowToBeAHero | Rolling with formula: ${rollFormula}, Display: ${displayFormula}`);
    
    try {
      const roll = new Roll(rollFormula);
      await roll.evaluate();
      
      // Create customized chat message based on item type
      const messageContent = await HowToBeAHeroRollDialog._createChatMessage(this.item, roll, rollFormula, this.bonus, this.isParry, this.magicUseData);
      
      const targetActorUuids = Array.from(game.user.targets || [])
        .map(token => token?.actor?.uuid)
        .filter(uuid => typeof uuid === "string" && uuid.length > 0);

      const flags = {};
      if (this.item?.type === "weapon") {
        flags[SYSTEM_ID] = {
          damage: {
            amount: Math.max(0, Number(roll.total) || 0),
            formula: rollFormula,
            itemName: this.item.name,
            targetActorUuids
          }
        };
      } else if (this.item?.type === "magic" && this.magicUseData) {
        flags[SYSTEM_ID] = { magicUse: this.magicUseData };
      }

      // Eureka rerolls are offered only for a normal Failure on a character's
      // Handeln/Wissen/Soziales ability check. Critical results never qualify.
      if (this.item?.type === "ability" && !this.isParry) {
        const actor = this.actor ?? this.item?.actor ?? null;
        const skillSet = String(this.skillSetId ?? this.item?.system?.skillSet ?? "").trim().toLowerCase();
        const validActor = actor?.type === "character" && typeof actor.uuid === "string";
        if (validActor && EUREKA_SKILL_SETS.has(skillSet)) {
          const baseTargetValue = this.item.system?.total ?? this.item.system?.value ?? 100;
          const targetValue = Number(baseTargetValue) + Number(this.bonus || 0);
          const outcome = classifyAbilityOutcome(roll.total, targetValue, { isSkillSet: this.item.isSkillSet, formula: rollFormula });
          if (outcome === "failure") {
            flags[SYSTEM_ID] ??= {};
            flags[SYSTEM_ID].eurekaReroll = {
              actorUuid: actor.uuid,
              skillSet,
              itemName: this.item.name || game.i18n.localize("HTBAH.Check"),
              isSkillSet: this.item.isSkillSet === true,
              formula: this.baseFormula || "1d100",
              targetValue,
              bonus: Number(this.bonus || 0),
              outcome,
              attempt: 0
            };
          }
        }
      }

      const speakerActor = this.actor ?? this.item?.actor ?? null;
      const speaker = speakerActor ? ChatMessage.getSpeaker({ actor: speakerActor }) : ChatMessage.getSpeaker();
      const messageData = {
        user: game.user.id,
        speaker,
        content: messageContent,
        sound: CONFIG.sounds.dice,
        // Dice So Nice automatically animates the actual Foundry Roll from
        // this array. This works for native 1d100 checks and damage formulas
        // such as 1d10, without a second synthetic animation.
        rolls: [roll],
        ...(Object.keys(flags).length ? { flags } : {})
      };

      await ChatMessage.create(messageData);
      
      if (this.#resolve) this.#resolve(roll);
      this.close();
    } catch (error) {
      this._rolling = false;
      console.error("HowToBeAHero | Error rolling item:", error);
      ui.notifications.error(game.i18n.localize("HTBAH.RollDialog.ErrorRolling"));
      if (this.#reject) this.#reject(error);
    }
  }

  /**
   * Handle cancel button click
   * @param {PointerEvent} event - The triggering event
   * @param {HTMLElement} target - The target element
   */
  async _onCancel(event, target) {
    event.preventDefault();
    if (this.#resolve) this.#resolve(null);
    this.close();
  }

  /** @override */
  async close(options = {}) {
    if (this.#resolve) this.#resolve(null);
    return super.close(options);
  }

  /**
   * Show the roll dialog and return a promise
   * @param {Object} options - Configuration options
   * @returns {Promise<Roll|null>} The roll result or null if cancelled
   */
  static async show(options = {}) {
    return new Promise((resolve, reject) => {
      const dialog = new this(options);
      dialog.#resolve = resolve;
      dialog.#reject = reject;
      dialog.render(true);
    });
  }

  /**
   * Create customized chat message based on item type
   */
  static async _createChatMessage(item, roll, finalFormula, bonus, isParry = false, magicUseData = null) {
    const rollTotal = item?.type === "ability" ? percentileTotal(roll.total, finalFormula) : roll.total;

    if (item?.type === "magic") return this._createMagicChatMessage(item, roll, rollTotal, bonus, magicUseData);
    
    // Handle parry rolls specifically
    if (isParry && item.type === "ability") {
      return await this._createParryChatMessage(item, roll, rollTotal, bonus);
    }
    
    switch (item.type) {
      case "ability":
        return await this._createAbilityChatMessage(item, roll, rollTotal, bonus);
      
      case "weapon":
        return await this._createWeaponChatMessage(item, roll, rollTotal, bonus);
      
      default:
        return await this._createGenericChatMessage(item, roll, rollTotal, bonus);
    }
  }

  /**
   * Create ability-specific chat message (like old dice.mjs formatting)
   */
  static async _createAbilityChatMessage(item, roll, rollTotal, bonus) {
    // Get ability data - use system.total which includes category modifier
    const baseTargetValue = item.system.total ?? item.system.value ?? 100;
    const targetValue = Number(baseTargetValue) + Number(bonus);
    const baseValue = item.system.value || 0;
    const skillSet = item.system.skillSet || "action";
    
    
    // Determine the result with the system's existing critical thresholds.
    const outcome = classifyAbilityOutcome(rollTotal, targetValue, { isSkillSet: item.isSkillSet, formula: roll.formula ?? item.system.formula });
    
    // Define header icons and titles based on skill set
    const headerConfig = {
      knowledge: {
        icon: '<i class="fas fa-book-open" style="color: #191970;"></i>',
        title: game.i18n.localize("HTBAH.KnowledgeCheck")
      },
      action: {
        icon: '<i class="fas fa-fist-raised" style="color: #8B0000;"></i>',
        title: game.i18n.localize("HTBAH.ActionCheck")
      },
      social: {
        icon: '<i class="fas fa-comments" style="color: #4B0082;"></i>',
        title: game.i18n.localize("HTBAH.SocialCheck")
      },
      default: {
        icon: '<i class="fas fa-dice-d20"></i>',
        title: game.i18n.localize("HTBAH.Check")
      }
    };

    const header = headerConfig[skillSet] || headerConfig.default;

    // Result color and leading critical marker are controlled by scoped CSS.
    const resultMessage = renderAbilityOutcome(outcome);

    const bonusDisplay = bonus === 0 ? '' : (bonus > 0 ? ` +${bonus}` : ` ${bonus}`);
    
    // Create a target value display with Foundry tooltip
    let targetDisplay = targetValue.toString();
    if (bonus !== 0) {
      targetDisplay = `<span class="dice-total" data-tooltip="${baseTargetValue}${bonusDisplay}">${targetValue}</span>`;
    }
    
    return `
      <div class="htbah-ability-roll" style="text-align: center;">
        <div class="roll-header">${item.name} (${header.title}) ${header.icon}</div>
        <h3 class="roll-result">
          <i class="fas fa-dice-d20 ${outcome === "critical-failure" ? "htbah-dice-critical-failure" : ""}"></i> ${rollTotal} vs. ${targetDisplay}
        </h3>
        <div>${resultMessage}</div>
      </div>
    `;
  }

  /**
   * Create weapon-specific damage roll chat message
   */
  static async _createWeaponChatMessage(item, roll, rollTotal, bonus) {
    const renderedRoll = await roll.render();
    return `
      <div class="htbah-weapon-roll">
        <div class="damage-roll">
          <h3 class="roll-header">
            <i class="fas fa-sword" style="color: #8B0000;"></i>
            ${item.name} Damage
          </h3>
          <div class="damage-result">
            <h2 style="color: #8B0000; font-weight: bold;">${rollTotal} Damage</h2>
          </div>
          <div class="damage-breakdown">
            <p>Roll: ${renderedRoll}</p>
          </div>
        </div>
      </div>
    `;
  }

  /** Create the chat card for an optional magic ability roll. */
  static async _createMagicChatMessage(item, roll, rollTotal, bonus, magicUseData = null) {
    const renderedRoll = await roll.render();
    const manaCost = Math.max(0, Number(item.system?.manaCost) || 0);
    const effectType = item.system?.effectType || "none";
    const effectValue = Math.max(0, Number(item.system?.effectValue) || 0);
    const effectLabel = effectType === "armor" && effectValue > 0 ? `+${effectValue} ${game.i18n.localize("HTBAH.ArmorClass")}` : "";
    const safeName = Handlebars.escapeExpression(item.name);
    return `
      <div class="htbah-magic-roll">
        <h3><i class="fas fa-wand-magic-sparkles"></i> ${safeName}</h3>
        <div class="htbah-magic-roll__result"><strong>${rollTotal}</strong></div>
        <div>${renderedRoll}</div>
        <p>${game.i18n.localize("HTBAH.Magic.ManaCostShort")}: <strong>${manaCost}</strong></p>
        ${magicUseData?.targetActorNames?.length ? `<p>${game.i18n.localize("HTBAH.Magic.Target")}: <strong>${magicUseData.targetActorNames.map(name => Handlebars.escapeExpression(name)).join(", ")}</strong></p>` : ""}
        ${effectLabel ? `<p>${game.i18n.localize("HTBAH.Magic.Effect")}: ${effectLabel}</p>` : ""}
        ${bonus ? `<p>${game.i18n.localize("HTBAH.RollDialog.Bonus")}: ${bonus > 0 ? "+" : ""}${bonus}</p>` : ""}
      </div>
    `;
  }

  /**
   * Create generic chat message for other item types
   */
  static async _createGenericChatMessage(item, roll, rollTotal, bonus) {
    const renderedRoll = await roll.render();
    return `
      <div class="htbah-roll">
        <div class="roll-header">
          <h3>${item.name}</h3>
        </div>
        <div class="roll-result">
          ${renderedRoll}
        </div>
        ${bonus ? `<p>Applied Bonus: +${bonus}</p>` : ''}
      </div>
    `;
  }

  /**
   * Create parry-specific chat message
   */
  static async _createParryChatMessage(item, roll, rollTotal, bonus) {
    // Get ability data (same as ability chat message) - use system.total which includes category modifier
    const baseTargetValue = item.system.total ?? item.system.value ?? 50;
    const targetValue = Number(baseTargetValue) + Number(bonus);
    const baseValue = item.system.value ?? 50;
    
    
    // Determine the result with the system's existing critical thresholds.
    const outcome = classifyAbilityOutcome(rollTotal, targetValue, { isSkillSet: item.isSkillSet, formula: roll.formula ?? item.system.formula });
    
    // Parry-specific styling
    const parryIcon = '<i class="fas fa-shield-alt" style="color: #4169E1;"></i>';
    const parryTitle = game.i18n.localize("HTBAH.ParryAttempt");
    
    const bonusDisplay = bonus === 0 ? '' : (bonus > 0 ? ` +${bonus}` : ` ${bonus}`);
    const resultText = renderAbilityOutcome(outcome);
    
    // Create a target value display with Foundry tooltip
    let targetDisplay = targetValue.toString();
    if (bonus !== 0) {
      targetDisplay = `<span class="dice-total" data-tooltip="${baseTargetValue}${bonusDisplay}">${targetValue}</span>`;
    }
    
    return `
      <div class="htbah-parry-roll" style="text-align: center;">
        <div class="roll-title">
          ${parryIcon}
          ${parryTitle}: ${item.name}
        </div>
        <h3 class="roll-result">
          <i class="fas fa-dice-d20 ${outcome === "critical-failure" ? "htbah-dice-critical-failure" : ""}"></i> ${rollTotal} vs. ${targetDisplay}
        </h3>
        <div>${resultText}</div>
      </div>
    `;
  }
}