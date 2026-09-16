export const MODULE_ID = "ccc-vagabond";
export const FOLDER_NAME = "vampiricFolder";

export const FLAG_VAMPIRIC = "vampiric";

export const TRAITS_TABLE_NAME = "Vampiric Traits";
export const WEAKNESSES_TABLE_NAME = "Vampiric Weaknesses";
export const RESISTANCE_ITEM_NAME = "Vampiric Resistance";
export const TRINKET_ITEM_NAME = "Personal Trinket";

// World-document IDs (mirrors the compendium source _id, preserved by Foundry's
// "Import from Compendium"). Looked up by ID first so Babele-translated .name
// getters (e.g. pt-BR) don't break the lookup; name is only a fallback for
// worlds where the document was created without matching the source ID.
export const RESISTANCE_ITEM_ID = "Vd128sVZFSxzQUGY";
export const TRAITS_TABLE_ID = "xUt7NXIHHlGB525z";
export const WEAKNESSES_TABLE_ID = "pWJuz5dFNRRimHrW";

async function findInCompendiums(documentName, id, name) {
  for (const pack of game.packs) {
    if (pack.documentName !== documentName) continue;
    const index = await pack.getIndex();
    const entry = index.find(e => e._id === id) ?? index.find(e => e.name === name);
    if (entry) return pack.getDocument(entry._id);
  }
  return null;
}

// Checks world documents first (by id, then name), then falls back to searching
// every loaded compendium pack — needed when content is used straight from
// compendiums/item piles instead of being imported into the world.
export async function findWorldItem(id, name) {
  return game.items.get(id) ?? game.items.find(i => i.name === name) ?? findInCompendiums("Item", id, name);
}

export async function findWorldTable(id, name) {
  return game.tables.get(id) ?? game.tables.find(t => t.name === name) ?? findInCompendiums("RollTable", id, name);
}

export const SETTING_RESISTANCE_DIE = "vampiric-resistance-die";
export const SETTING_TRINKET_DIE = "vampiric-trinket-die";

export function getResistanceDie() {
  return game.settings.get(MODULE_ID, SETTING_RESISTANCE_DIE) || "1d8";
}

export function getTrinketDie() {
  return game.settings.get(MODULE_ID, SETTING_TRINKET_DIE) || "1d6";
}

export function dieIconClass(formula) {
  const m = String(formula).match(/d(\d+)/i);
  const faces = m ? Number(m[1]) : 6;
  const valid = [4, 6, 8, 10, 12, 20];
  const f = valid.includes(faces) ? faces : 6;
  return `fas fa-dice-d${f}`;
}

export const STAT_PATHS = {
  reasonTotal: "system.stats.reason.total",
  reasonValue: "system.stats.reason.value",
  awarenessTotal: "system.stats.awareness.total",
  awarenessValue: "system.stats.awareness.value",
  healthMax: "system.health.max",
  healthValue: "system.health.value",
  healthBonus: "system.health.bonus"
};

export function getActorReason(actor) {
  const total = foundry.utils.getProperty(actor, STAT_PATHS.reasonTotal);
  if (typeof total === "number") return total;
  return Number(foundry.utils.getProperty(actor, STAT_PATHS.reasonValue)) || 0;
}

export function getActorAwareness(actor) {
  const total = foundry.utils.getProperty(actor, STAT_PATHS.awarenessTotal);
  if (typeof total === "number") return total;
  return Number(foundry.utils.getProperty(actor, STAT_PATHS.awarenessValue)) || 0;
}

export function getTrinketCount(actor) {
  return actor.items.filter(i => i.getFlag(MODULE_ID, "isTrinketGrant") || i.name === TRINKET_ITEM_NAME).length;
}

export function getVampiricFlags(actor) {
  return foundry.utils.mergeObject(
    { cursedCount: 0, hitDicePoints: 0, history: [], endgameRolls: [], trinkets: [], verdictRevealed: false },
    actor.getFlag(MODULE_ID, FLAG_VAMPIRIC) ?? {},
    { inplace: false }
  );
}

export async function setVampiricFlags(actor, patch) {
  const current = getVampiricFlags(actor);
  const next = foundry.utils.mergeObject(current, patch, { inplace: false });
  return actor.setFlag(MODULE_ID, FLAG_VAMPIRIC, next);
}
