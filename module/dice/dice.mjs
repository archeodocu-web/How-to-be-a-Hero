import { SYSTEM_ID } from "../helpers/config.mjs";
import { classifyAbilityOutcome, percentileTotal, renderAbilityOutcome } from "../helpers/roll-outcomes.mjs";

/* -------------------------------------------- */
/* Dice So Nice integration                    */
/* -------------------------------------------- */
// Dice So Nice automatically animates evaluated Foundry Roll objects when
// they are included in a ChatMessage `rolls` array (or sent with roll.toMessage).
// Keep the real system roll intact; do not suppress it or create a second,
// hand-built visual throw. This preserves the exact result and native D100 die.

/* -------------------------------------------- */
/* D100 Roll                                     */
/* -------------------------------------------- */

export async function d100Roll({
  formula,
  data = {},
  critical = 1,
  fumble = 100,
  targetValue,
  baseValue,
  bonusValue = 0,
  chatMessage = true,
  messageData = {},
  flavor,
  ...options
} = {}) {
  const roll = new CONFIG.Dice.D100Roll(formula, data, {
    flavor: options.title,
    critical,
    fumble,
    targetValue,
  });

  await roll.evaluate();

  // Apply bonus/malus to target value (bonus increases target, malus decreases)
  const totalTargetValue = Number(targetValue) + Number(bonusValue);
  const rollType = messageData.flags?.[SYSTEM_ID]?.roll?.type || "default";
  const total = percentileTotal(roll.total, formula);
  const outcome = classifyAbilityOutcome(total, totalTargetValue, { isSkillSet: rollType === "skillSet", formula });
  roll.isCriticalSuccess = outcome === "critical-success";
  roll.isCriticalFailure = outcome === "critical-failure";
  roll.isSuccess = roll.isCriticalSuccess || outcome === "success";

  if (chatMessage) {
    const abilityName = messageData.flags?.[SYSTEM_ID]?.roll?.abilityName;
    
    // Define header icons and titles based on roll type
    const headerConfig = {
      knowledge: {
        icon: '<i class="fas fa-book-open" style="color: #191970;"></i>',
        title: abilityName || game.i18n.localize("HTBAH.KnowledgeCheck")
      },
      action: {
        icon: '<i class="fas fa-fist-raised" style="color: #8B0000;"></i>',
        title: abilityName || game.i18n.localize("HTBAH.ActionCheck")
      },
      social: {
        icon: '<i class="fas fa-comments" style="color: #4B0082;"></i>',
        title: abilityName || game.i18n.localize("HTBAH.SocialCheck")
      },
      skillSet: {
        icon: '<i class="fas fa-star" style="color: #4169E1;"></i>',
        title: abilityName || game.i18n.localize("HTBAH.SkillSet")
      },
      default: {
        icon: '<i class="fas fa-dice-d20"></i>',
        title: flavor || game.i18n.localize("HTBAH.Check")
      }
    };

    // Get header configuration for this roll type
    const header = headerConfig[rollType] || headerConfig.default;

    const bonusDisplay = bonusValue === 0 ? '' : (bonusValue > 0 ? ` +${bonusValue}` : ` ${bonusValue}`);
    
    const resultMessage = renderAbilityOutcome(outcome);

    // Create a target value display with Foundry tooltip
    let targetDisplay = totalTargetValue.toString();
    if (bonusValue !== 0) {
      targetDisplay = `<span class="dice-total" data-tooltip="${targetValue}${bonusDisplay}">${totalTargetValue}</span>`;
    }
    
    const rollDetails = `
      <div class="htbah-skill-roll" style="text-align: center;">
        <div class="roll-header">${header.title} ${header.icon}</div>
        <h3 class="roll-result">
          <i class="fas fa-dice-d20 ${roll.isCriticalFailure ? "htbah-dice-critical-failure" : ""}"></i> ${total} vs. ${targetDisplay}
        </h3>
        <div>${resultMessage}</div>
      </div>
    `;

    messageData.content = (messageData.content || "") + rollDetails;

    // roll.toMessage includes the evaluated D100 in the ChatMessage `rolls`
    // array. Dice So Nice detects and animates this native Foundry roll itself.
    await roll.toMessage(messageData);
  }

  return roll;
}

/* -------------------------------------------- */
/* D10 Roll                                     */
/* -------------------------------------------- */


export async function d10Roll({
  formula = "1d10",
  data = {},
  critical = false,
  bonusValue = 0,
  target = null,
  chatMessage = true,
  messageData = {},
  flavor,
  ...options
} = {}) {
  // Create the roll instance
  const roll = new CONFIG.Dice.D10Roll(formula, data, {
    flavor: options.title || flavor,
    critical,
    bonusValue,
    target
  });

  // Evaluate the roll
  await roll.evaluate();

  // Preserve the final computed damage on damage messages so the ChatLog action
  // can apply exactly the same critical and bonus-adjusted total.
  const damageRollFlag = foundry.utils.getProperty(messageData, `flags.${SYSTEM_ID}.roll`);
  if (damageRollFlag?.type === "damage") {
    foundry.utils.setProperty(messageData, `flags.${SYSTEM_ID}.damage`, {
      amount: Math.max(0, Number(roll.total) || 0),
      formula,
      source: damageRollFlag.data?.label || flavor || "",
      targetActorUuids: damageRollFlag.data?.targetActorUuids || []
    });
  }

  // Send chat message if requested
  if (chatMessage) {
    await roll.toMessage(messageData);
  }

  return roll;
}