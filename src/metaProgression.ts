import type { MetaStats, SecondaryWeaponId, ShipId } from './types';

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

export const SHIP_IDS = Object.keys(SHIPS) as ShipId[];
export const SECONDARY_WEAPON_IDS = Object.keys(SECONDARY_UNLOCKS) as SecondaryWeaponId[];

export function createDefaultMeta(): MetaStats {
  return { version: META_VERSION, runs: 0, victories: 0, bestScore: 0, vectorCore: 0, selectedShip: DEFAULT_SHIP, unlockedShips: [DEFAULT_SHIP], unlockedSecondaries: [] };
}

export function isShipId(value: unknown): value is ShipId {
  return typeof value === 'string' && value in SHIPS;
}

export function isSecondaryWeaponId(value: unknown): value is SecondaryWeaponId {
  return typeof value === 'string' && value in SECONDARY_UNLOCKS;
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
