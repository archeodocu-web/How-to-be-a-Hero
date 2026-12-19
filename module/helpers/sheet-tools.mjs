import { ITEM_ICON_CATALOG } from "./item-icons.mjs";

// A shortcut selects a standard Item type and an existing icon. It never
// merges items or changes the schema of an existing document.
const presets = [
  ["food", "Lebensmittel", "Food", "orange|orangen|apfel|äpfel|birne|brot|käse|proviant|ration|rationen|banane|nahrung|lebensmittel|fleisch|obst|gemüse|essen|keks|schokolade|apple|bread|food|cheese"],
  ["spectacles", "Brille", "Glasses", "brille|lesebrille|sonnenbrille|schutzbrille|monokel|glasses|spectacles"],
  ["toolbox", "Werkzeug", "Tools", "werkzeug|werkzeugkasten|schraubendreher|schraubenzieher|hammer|zange|brecheisen|dietrich|säge|schlüsselweite|schraubenschlüssel|meißel|screwdriver|wrench|pliers|tool|crowbar"],
  ["medical-kit", "Medizin", "Medicine", "medizin|verband|verbandskasten|pflaster|tabletten|aspirin|bandage|medicine|pills"],
  ["letter", "Dokument", "Document", "brief|dokument|ausweis|zettel|notiz|telegramm|pass|urkunde|letter|document|passport"],
  ["key", "Schlüssel", "Key", "schlüssel|haustürschlüssel|key"],
  ["sword", "Nahkampf", "Melee", "degen|langschwert|schwert|säbel|sword|rapier"],
  ["pistol", "Schusswaffe", "Firearm", "pistole|revolver|gewehr|flinte|pistol|rifle"],
  ["shield", "Rüstung", "Armor", "rüstung|schild|weste|armour|armor|shield"],
  ["container", "Koffer", "Case", "koffer|reisekoffer|aktenkoffer|suitcase"],
  ["potion", "Trank", "Potion", "trank|heiltrank|elixier|potion"],
  ["misc-item", "Sonstiges", "Other", ""]
];
const quickCache = new Map();
export function quickItems(lang) {
  if (quickCache.has(lang)) return quickCache.get(lang);
  const entries = presets.map(([slug, de, en, words]) => ({
    ...ITEM_ICON_CATALOG.find(i => i.slug === slug),
    label: lang?.startsWith("de") ? de : en, words: words.split("|").filter(Boolean)
  }));
  quickCache.set(lang, entries);
  return entries;
}
export function suggestItem(name, options) {
  const tokens = String(name).normalize("NFC").toLowerCase().split(/[^\p{L}]+/u);
  return options.find(option => option.words.some(word => tokens.includes(word))) ?? options.at(-1);
}

export function bindItemPicker(root, state, lang) {
  const choices = quickItems(lang);
  const input = root.querySelector('[name="name"]');
  const search = root.querySelector("[data-create-icon-search]");
  const advanced = root.querySelector("details");
  const quick = root.querySelectorAll("[data-preset]");
  const typeButtons = root.querySelectorAll("[data-item-type]");
  const icons = root.querySelectorAll("[data-icon-path]");
  const groups = root.querySelectorAll("[data-icon-group]");
  const selected = root.querySelector("[data-selected-label]");
  let manual = false;
  function mark(button, active, css) {
    button.classList.toggle(css, active);
    button.setAttribute("aria-pressed", String(active));
  }
  function refresh() {
    const query = search.value.trim().toLowerCase();
    const current = choices.find(c => c.path === state.selectedIcon && c.type === state.selectedType);
    const type = [...typeButtons].find(b => b.dataset.itemType === state.selectedType);
    const chosen = [...icons].find(b => b.dataset.iconPath === state.selectedIcon && b.dataset.iconType === state.selectedType);
    selected.textContent = [type?.textContent.trim(), current?.label ?? chosen?.dataset.iconName].filter(Boolean).join(" · ");
    quick.forEach(b => mark(b, b.dataset.preset === current?.slug, "selected"));
    typeButtons.forEach(b => mark(b, b === type, "active"));
    icons.forEach(b => {
      b.hidden = b.dataset.iconType !== state.selectedType ||
        ![b.dataset.iconName,b.dataset.iconGroupLabel].some(s => s?.toLowerCase().includes(query));
      mark(b, b === chosen, "selected");
    });
    groups.forEach(g => g.hidden = !g.querySelector("[data-icon-path]:not([hidden])"));
    root.querySelector("[data-no-icons]").hidden = [...icons].some(b => !b.hidden);
  }
  function choose(icon) {
    state.selectedType = icon.type;
    state.selectedIcon = icon.path;
    search.value = "";
    refresh();
  }
  function auto() {
    if (!manual) choose(suggestItem(input.value, choices));
  }
  input.addEventListener("input", auto);
  quick.forEach(b => b.addEventListener("click", () => {
    manual = true;
    choose(choices.find(c => c.slug === b.dataset.preset));
    advanced.open = false;
  }));
  typeButtons.forEach(b => b.addEventListener("click", () => {
    manual = true;
    const type = b.dataset.itemType;
    if (type !== state.selectedType) choose(choices.find(c => c.type === type));
  }));
  icons.forEach(b => b.addEventListener("click", () => {
    manual = true;
    choose({type: b.dataset.iconType, path: b.dataset.iconPath});
  }));
  root.querySelector("[data-auto-icon]").addEventListener("click", () => { manual = false; auto(); });
  search.addEventListener("input", refresh);
  auto();
}

export function bindSkillSearch(root, state) {
  const input = root.querySelector("[data-skill-search]");
  if (!input) return;
  const rows = [...root.querySelectorAll(".skillSet-list > li[data-item-id]")];
  const count = root.querySelector("[data-match-count]");
  input.value = state.skillQuery ?? "";
  function filter() {
    state.skillQuery = input.value;
    const text = input.value.trim().toLowerCase();
    for (const row of rows) row.hidden = !row.querySelector(".item-name").textContent.toLowerCase().includes(text);
    count.textContent = text ? rows.filter(r => !r.hidden).length + " / " + rows.length : "";
  }
  input.addEventListener("input", filter);
  input.addEventListener("keydown", event => {
    if (event.isComposing || !["Enter", "Escape"].includes(event.key)) return;
    event.preventDefault();
    event.stopPropagation();
    if (event.key === "Escape") { input.value = ""; filter(); return; }
    const matches = rows.filter(r => !r.hidden);
    if (matches.length === 1) matches[0].querySelector(".ability-roll-button")?.click();
  });
  filter();
}

export function bindBonus(root) {
  const input = root.querySelector('input[name="bonus"]');
  root.querySelectorAll("[data-step-bonus]").forEach(b => b.addEventListener("click", () => {
    const delta = Number(b.dataset.stepBonus);
    input.value = delta ? (parseInt(input.value, 10) || 0) + delta : 0;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.focus();
    input.select();
  }));
}
