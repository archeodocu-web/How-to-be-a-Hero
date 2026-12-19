/** Only a raw percentile die uses 00 + 0 = 100. Never convert targets,
 * damage, or the result of a modified formula such as 1d100 - 5. */
export function percentileTotal(value, formula = "1d100") {
  const zero = value === 0 || (typeof value === "string" && /^0{1,3}$/.test(value.trim()));
  return zero && /^1?[dw]100$/i.test(String(formula).trim()) ? 100 : Number(value);
}

function limits(target, isSkillSet) {
  return { low: isSkillSet ? 0 : Math.floor(target / 10), high: Math.ceil(90 + target / 10) };
}

export function criticalRangeText(target, isSkillSet = false) {
  const { low, high } = limits(target, isSkillSet);
  const label = key => globalThis.game.i18n.localize("HTBAH.QoL." + key);
  const range = (a,b) => a > b ? "–" : a === b ? String(a) : a+"–"+b;
  return label("critical-success")+" "+range(1,Math.min(low,100))+" · "+
    label("critical-failure")+" "+range(Math.max(high,1),100);
}

/** Classify a d100 check using How to be a Hero's existing critical thresholds. */
export function classifyAbilityOutcome(rollTotal, targetValue, { isSkillSet = false, formula = "1d100" } = {}) {
  const target = Number(targetValue);
  const total = percentileTotal(rollTotal, formula);
  const { low: criticalThreshold, high: fumbleThreshold } = limits(target, isSkillSet);
  if (!isSkillSet && total <= criticalThreshold) return "critical-success";
  if (total >= fumbleThreshold) return "critical-failure";
  if (total <= target) return "success";
  return "failure";
}

/** Accessible result markup shared by roll dialogs, legacy rolls and rerolls. */
export function renderAbilityOutcome(outcome) {
  const labels = {
    "critical-failure": "! Critical Failure",
    failure: "Failure",
    success: "Success",
    "critical-success": "! Critical Success"
  };
  const safeOutcome = Object.prototype.hasOwnProperty.call(labels, outcome) ? outcome : "failure";
  const key = "HTBAH.QoL." + safeOutcome;
  const text = globalThis.game?.i18n?.localize(key);
  const label = text && text !== key ? text : labels[safeOutcome];
  return `<span class="htbah-roll-outcome htbah-roll-outcome--${safeOutcome}" data-outcome="${safeOutcome}"><strong>${label}</strong></span>`;
}
