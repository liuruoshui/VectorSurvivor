import { STORAGE_KEY } from './constants';
import { createDefaultMeta, DEFAULT_SHIP, isSecondaryWeaponId, isShipId } from './metaProgression';
import type { MetaStats } from './types';

export function loadMeta(): MetaStats {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    return isMetaStats(saved) ? saved : createDefaultMeta();
  } catch {
    return createDefaultMeta();
  }
}

export function saveMeta(stats: MetaStats): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
}

function isMetaStats(value: unknown): value is MetaStats {
  if (!isRecord(value)) return false;
  if (value.version !== 1) return false;
  if (!isShipId(value.selectedShip)) return false;
  if (!Array.isArray(value.unlockedShips) || !value.unlockedShips.every(isShipId)) return false;
  if (!value.unlockedShips.includes(value.selectedShip)) return false;
  if (!value.unlockedShips.includes(DEFAULT_SHIP)) return false;
  if (!Array.isArray(value.unlockedSecondaries) || !value.unlockedSecondaries.every(isSecondaryWeaponId)) return false;
  return ['runs', 'victories', 'bestScore', 'vectorCore'].every((key) => typeof value[key] === 'number' && Number.isFinite(value[key]));
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}
