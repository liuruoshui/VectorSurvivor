import type { MetaStats, PermanentTalentId, SecondaryWeaponId, ShipId, TalentEffects } from './types';

export type ShipDefinition = {
  id: ShipId;
  nameKey: string;
  descriptionKey: string;
  maxHp: number;
  speed: number;
  cost: number;
};

export type SecondaryUnlockDefinition = {
  id: SecondaryWeaponId;
  nameKey: string;
  descriptionKey: string;
  cost: number;
};

export type PermanentTalentDefinition = {
  id: PermanentTalentId;
  nameKey: string;
  descriptionKey: string;
  cost: number;
  prerequisites: PermanentTalentId[];
};

export type TalentPurchaseStatus = 'purchased' | 'available' | 'notEnoughCore' | 'missingPrerequisite';

export const META_VERSION = 1;
export const DEFAULT_SHIP: ShipId = 'sigma';

export const SHIPS: Record<ShipId, ShipDefinition> = {
  sigma: { id: 'sigma', nameKey: 'ship.sigma.name', descriptionKey: 'ship.sigma.description', maxHp: 100, speed: 300, cost: 0 },
  aegis: { id: 'aegis', nameKey: 'ship.aegis.name', descriptionKey: 'ship.aegis.description', maxHp: 140, speed: 250, cost: 40 },
  comet: { id: 'comet', nameKey: 'ship.comet.name', descriptionKey: 'ship.comet.description', maxHp: 80, speed: 360, cost: 40 },
};

export const SECONDARY_UNLOCKS: Record<SecondaryWeaponId, SecondaryUnlockDefinition> = {
  orbit: { id: 'orbit', nameKey: 'meta.secondary.orbit.name', descriptionKey: 'meta.secondary.orbit.description', cost: 30 },
  nova: { id: 'nova', nameKey: 'meta.secondary.nova.name', descriptionKey: 'meta.secondary.nova.description', cost: 30 },
};

export const PERMANENT_TALENTS: Record<PermanentTalentId, PermanentTalentDefinition> = {
  'combat-adaptation': { id: 'combat-adaptation', nameKey: 'talent.combatAdaptation.name', descriptionKey: 'talent.combatAdaptation.description', cost: 100, prerequisites: [] },
  'firepower-boost': { id: 'firepower-boost', nameKey: 'talent.firepowerBoost.name', descriptionKey: 'talent.firepowerBoost.description', cost: 300, prerequisites: ['combat-adaptation'] },
  'survival-instinct': { id: 'survival-instinct', nameKey: 'talent.survivalInstinct.name', descriptionKey: 'talent.survivalInstinct.description', cost: 300, prerequisites: ['combat-adaptation'] },
  'resource-optimization': { id: 'resource-optimization', nameKey: 'talent.resourceOptimization.name', descriptionKey: 'talent.resourceOptimization.description', cost: 300, prerequisites: ['combat-adaptation'] },
  'precision-strike': { id: 'precision-strike', nameKey: 'talent.precisionStrike.name', descriptionKey: 'talent.precisionStrike.description', cost: 600, prerequisites: ['firepower-boost'] },
  'rapid-fire': { id: 'rapid-fire', nameKey: 'talent.rapidFire.name', descriptionKey: 'talent.rapidFire.description', cost: 600, prerequisites: ['firepower-boost'] },
  'extra-choice': { id: 'extra-choice', nameKey: 'talent.extraChoice.name', descriptionKey: 'talent.extraChoice.description', cost: 1500, prerequisites: ['resource-optimization'] },
  'opening-advantage': { id: 'opening-advantage', nameKey: 'talent.openingAdvantage.name', descriptionKey: 'talent.openingAdvantage.description', cost: 2000, prerequisites: ['extra-choice'] },
};

export const SHIP_IDS = Object.keys(SHIPS) as ShipId[];
export const SECONDARY_WEAPON_IDS = Object.keys(SECONDARY_UNLOCKS) as SecondaryWeaponId[];
export const PERMANENT_TALENT_IDS = Object.keys(PERMANENT_TALENTS) as PermanentTalentId[];

export function createDefaultMeta(): MetaStats {
  return { version: META_VERSION, runs: 0, victories: 0, bestScore: 0, vectorCore: 0, selectedShip: DEFAULT_SHIP, unlockedShips: [DEFAULT_SHIP], unlockedSecondaries: [], purchasedTalents: [] };
}

export function isShipId(value: unknown): value is ShipId {
  return typeof value === 'string' && value in SHIPS;
}

export function isSecondaryWeaponId(value: unknown): value is SecondaryWeaponId {
  return typeof value === 'string' && value in SECONDARY_UNLOCKS;
}

export function isPermanentTalentId(value: unknown): value is PermanentTalentId {
  return typeof value === 'string' && value in PERMANENT_TALENTS;
}

export function isShipUnlocked(meta: MetaStats, shipId: ShipId): boolean {
  return meta.unlockedShips.includes(shipId);
}

export function isSecondaryUnlocked(meta: MetaStats, secondaryId: SecondaryWeaponId): boolean {
  return meta.unlockedSecondaries.includes(secondaryId);
}

export function canAfford(meta: MetaStats, cost: number): boolean {
  return meta.vectorCore >= cost;
}

export function selectShip(meta: MetaStats, shipId: ShipId): boolean {
  if (!isShipUnlocked(meta, shipId)) return false;
  meta.selectedShip = shipId;
  return true;
}

export function unlockShip(meta: MetaStats, shipId: ShipId): boolean {
  if (isShipUnlocked(meta, shipId)) return false;
  const cost = SHIPS[shipId].cost;
  if (!canAfford(meta, cost)) return false;
  meta.vectorCore -= cost;
  meta.unlockedShips.push(shipId);
  return true;
}

export function unlockSecondary(meta: MetaStats, secondaryId: SecondaryWeaponId): boolean {
  if (isSecondaryUnlocked(meta, secondaryId)) return false;
  const cost = SECONDARY_UNLOCKS[secondaryId].cost;
  if (!canAfford(meta, cost)) return false;
  meta.vectorCore -= cost;
  meta.unlockedSecondaries.push(secondaryId);
  return true;
}

export function selectedShipDefinition(meta: MetaStats): ShipDefinition {
  return SHIPS[isShipUnlocked(meta, meta.selectedShip) ? meta.selectedShip : DEFAULT_SHIP];
}

export function isTalentPurchased(meta: MetaStats, talentId: PermanentTalentId): boolean {
  return meta.purchasedTalents.includes(talentId);
}

export function talentPrerequisitesMet(meta: MetaStats, talentId: PermanentTalentId): boolean {
  return PERMANENT_TALENTS[talentId].prerequisites.every((prerequisite) => isTalentPurchased(meta, prerequisite));
}

export function talentPurchaseStatus(meta: MetaStats, talentId: PermanentTalentId): TalentPurchaseStatus {
  const talent = PERMANENT_TALENTS[talentId];
  if (isTalentPurchased(meta, talentId)) return 'purchased';
  if (!talentPrerequisitesMet(meta, talentId)) return 'missingPrerequisite';
  if (!canAfford(meta, talent.cost)) return 'notEnoughCore';
  return 'available';
}

export function purchaseTalent(meta: MetaStats, talentId: PermanentTalentId): boolean {
  if (talentPurchaseStatus(meta, talentId) !== 'available') return false;
  meta.vectorCore -= PERMANENT_TALENTS[talentId].cost;
  meta.purchasedTalents.push(talentId);
  return true;
}

export function createDefaultTalentEffects(): TalentEffects {
  return {
    xpMultiplier: 1,
    damageMultiplier: 1,
    maxHpBonus: 0,
    vectorCoreMultiplier: 1,
    critChance: 0,
    critMultiplier: 2,
    fireRateMultiplier: 1,
    upgradeChoiceCount: 3,
    openingUpgrade: false,
  };
}

export function deriveTalentEffects(meta: MetaStats): TalentEffects {
  const effects = createDefaultTalentEffects();
  if (isTalentPurchased(meta, 'combat-adaptation')) effects.xpMultiplier = 1.05;
  if (isTalentPurchased(meta, 'firepower-boost')) effects.damageMultiplier = 1.1;
  if (isTalentPurchased(meta, 'survival-instinct')) effects.maxHpBonus = 20;
  if (isTalentPurchased(meta, 'resource-optimization')) effects.vectorCoreMultiplier = 1.1;
  if (isTalentPurchased(meta, 'precision-strike')) effects.critChance = 0.05;
  if (isTalentPurchased(meta, 'rapid-fire')) effects.fireRateMultiplier = 1.1;
  if (isTalentPurchased(meta, 'extra-choice')) effects.upgradeChoiceCount = 4;
  if (isTalentPurchased(meta, 'opening-advantage')) effects.openingUpgrade = true;
  return effects;
}
