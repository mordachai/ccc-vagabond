import {
  MODULE_ID,
  TRAITS_TABLE_NAME,
  WEAKNESSES_TABLE_NAME,
  RESISTANCE_ITEM_NAME,
  RESISTANCE_ITEM_ID,
  TRAITS_TABLE_ID,
  WEAKNESSES_TABLE_ID,
  findWorldItem,
  findWorldTable,
  getResistanceDie,
  dieIconClass,
  getVampiricFlags,
  setVampiricFlags
} from "./data.js";

async function getItemFromResult(result) {
  if (result.documentUuid) return fromUuid(result.documentUuid);
  const desc = result.description ?? result.text ?? "";
  const m = desc.match(/@UUID\[([^\]]+)\]/);
  if (m) return fromUuid(m[1]);
  return null;
}

async function drawUniqueItem(actor, table) {
  if (!table) return null;
  const max = table.results.size;
  for (let i = 0; i < max + 5; i++) {
    const drawResult = await table.roll();
    const result = drawResult.results?.[0];
    if (!result) continue;
    const item = await getItemFromResult(result);
    if (!item) continue;
    if (!actor.items.find(it => it.name === item.name)) return item;
  }
  return null;
}

async function applyResistance(actor, hpRoll) {
  const owned = actor.items.find(i => i.getFlag(MODULE_ID, "isResistanceGrant") || i.name === RESISTANCE_ITEM_NAME);
  if (!owned) {
    const worldItem = await findWorldItem(RESISTANCE_ITEM_ID, RESISTANCE_ITEM_NAME);
    if (!worldItem) {
      ui.notifications?.error(`${RESISTANCE_ITEM_NAME} not found in world`);
      return;
    }
    const data = worldItem.toObject();
    delete data._id;
    // v14: ActiveEffect changes moved to system.changes; fall back to root for v13 worlds
    const effectChanges = data.effects?.[0]?.system?.changes ?? data.effects?.[0]?.changes;
    if (effectChanges?.[0]) {
      effectChanges[0].value = String(hpRoll);
    }
    // Flag the grant so future lookups work regardless of locale-translated item name
    foundry.utils.setProperty(data, `flags.${MODULE_ID}.isResistanceGrant`, true);
    await actor.createEmbeddedDocuments("Item", [data]);
  } else {
    const eff = owned.effects.contents[0];
    if (!eff) return;
    // v14: changes moved to effect.system.changes; fall back to root for v13
    const changesArray = eff.system?.changes ?? eff.changes;
    const current = Number(changesArray?.[0]?.value) || 0;
    const newChanges = foundry.utils.deepClone(changesArray);
    newChanges[0].value = String(current + hpRoll);
    const updateKey = changesArray === eff.system?.changes ? "system.changes" : "changes";
    await eff.update({ [updateKey]: newChanges });
  }
  const max = foundry.utils.getProperty(actor, "system.health.max");
  if (typeof max === "number") {
    await actor.update({ "system.health.value": max });
  }
}

async function _postCurseCard(actor, trait, weakness, hpValue, rollObj = null) {
  const dieFormula = getResistanceDie();
  const traitImg = trait?.img ?? "icons/svg/mystery-man.svg";
  const weakImg = weakness?.img ?? "icons/svg/mystery-man.svg";
  const portrait = actor.img ?? "icons/svg/mystery-man.svg";
  const title = game.i18n?.localize?.("CCC.Vampiric.CardTitle") ?? "Vampiric Curse";
  const lblTrait = game.i18n?.localize?.("CCC.Vampiric.LblTrait") ?? "Trait";
  const lblWeak = game.i18n?.localize?.("CCC.Vampiric.LblWeakness") ?? "Weakness";
  const lblVHD = game.i18n?.localize?.("CCC.Vampiric.LblVHD") ?? "Vampiric Hit Die";
  const content = `
    <div class="vagabond-chat-card-v2 ccc-vampiric-result" data-card-type="vampiric-curse-result" data-actor-id="${actor.id}">
      <h3 class="actor-name-header">${actor.name}</h3>
      <div class="card-body">
        <div class="card-header">
          <div class="header-icon"><img src="${portrait}" alt="${actor.name}" /></div>
          <div class="header-info">
            <h2 class="header-title">${title}</h2>
            <div class="metadata-tags-row">
              <span class="meta-tag"><i class="fas fa-skull"></i> +${hpValue} VHD</span>
            </div>
          </div>
        </div>
        <div class="card-description">
          <div class="item-stats-grid">
            <div class="stat-row">
              <span class="stat-label"><img src="${traitImg}" class="ccc-vampiric-inline-icon" /> ${lblTrait}</span>
              <span class="stat-value">${trait?.name ?? "—"}</span>
            </div>
            <div class="stat-row">
              <span class="stat-label"><img src="${weakImg}" class="ccc-vampiric-inline-icon" /> ${lblWeak}</span>
              <span class="stat-value">${weakness?.name ?? "—"}</span>
            </div>
            <div class="stat-row">
              <span class="stat-label"><i class="${dieIconClass(dieFormula)}"></i> ${lblVHD} (${dieFormula})</span>
              <span class="stat-value">+${hpValue} HP</span>
            </div>
          </div>
        </div>
      </div>
    </div>`;
  const msgData = { speaker: { alias: actor.name }, content, sound: CONFIG.sounds.dice };
  if (rollObj) msgData.rolls = [rollObj];
  await ChatMessage.create(msgData);
}

export async function getAllTableItems(tableId, tableName) {
  const table = await findWorldTable(tableId, tableName);
  if (!table) return [];
  const items = [];
  for (const result of table.results) {
    const item = await getItemFromResult(result);
    if (item) items.push(item);
  }
  return items;
}

export async function applyVampiricCurse(actor) {
  const traitsTable = await findWorldTable(TRAITS_TABLE_ID, TRAITS_TABLE_NAME);
  const weaknessesTable = await findWorldTable(WEAKNESSES_TABLE_ID, WEAKNESSES_TABLE_NAME);
  if (!traitsTable || !weaknessesTable) {
    ui.notifications?.error("Vampiric tables not found");
    return null;
  }

  const trait = await drawUniqueItem(actor, traitsTable);
  const weakness = await drawUniqueItem(actor, weaknessesTable);

  const dieFormula = getResistanceDie();
  const hpRoll = new Roll(dieFormula);
  await hpRoll.evaluate();

  const toCreate = [];
  if (trait) { const td = trait.toObject(); delete td._id; toCreate.push(td); }
  if (weakness) { const wd = weakness.toObject(); delete wd._id; toCreate.push(wd); }
  if (toCreate.length) await actor.createEmbeddedDocuments("Item", toCreate);

  await applyResistance(actor, hpRoll.total);

  const flags = getVampiricFlags(actor);
  await setVampiricFlags(actor, {
    cursedCount: flags.cursedCount + 1,
    hitDicePoints: flags.hitDicePoints + hpRoll.total,
    history: [...flags.history, {
      ts: Date.now(),
      trait: trait?.name ?? null,
      weakness: weakness?.name ?? null,
      hpRoll: hpRoll.total
    }]
  });

  await _postCurseCard(actor, trait, weakness, hpRoll.total, hpRoll);
  return { trait, weakness, hpRoll: hpRoll.total };
}

export async function applyVampiricCurseManual(actor, traitItem, weaknessItem, vhdValue) {
  const toCreate = [];
  if (traitItem && !actor.items.find(it => it.name === traitItem.name)) {
    const td = traitItem.toObject(); delete td._id; toCreate.push(td);
  }
  if (weaknessItem && !actor.items.find(it => it.name === weaknessItem.name)) {
    const wd = weaknessItem.toObject(); delete wd._id; toCreate.push(wd);
  }
  if (toCreate.length) await actor.createEmbeddedDocuments("Item", toCreate);

  await applyResistance(actor, vhdValue);

  const flags = getVampiricFlags(actor);
  await setVampiricFlags(actor, {
    cursedCount: flags.cursedCount + 1,
    hitDicePoints: flags.hitDicePoints + vhdValue,
    history: [...flags.history, {
      ts: Date.now(),
      trait: traitItem?.name ?? null,
      weakness: weaknessItem?.name ?? null,
      hpRoll: vhdValue
    }]
  });

  await _postCurseCard(actor, traitItem, weaknessItem, vhdValue);
  return { trait: traitItem, weakness: weaknessItem, hpRoll: vhdValue };
}

export async function cureActor(actor) {
  const resistanceIds = actor.items
    .filter(i => i.getFlag(MODULE_ID, "isResistanceGrant") || i.name === RESISTANCE_ITEM_NAME)
    .map(i => i.id);
  if (resistanceIds.length) {
    await actor.deleteEmbeddedDocuments("Item", resistanceIds);
  }
  await setVampiricFlags(actor, {
    cursedCount: 0,
    hitDicePoints: 0,
    endgame: null
  });
}
