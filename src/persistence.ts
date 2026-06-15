import { STORAGE_KEY } from './constants';
import { META_VERSION, createDefaultMeta, DEFAULT_SHIP, isPermanentTalentId, isSecondaryWeaponId, isShipId } from './metaProgression';
import type { MetaStats } from './types';

export function loadMeta(): MetaStats {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    return normalizeMeta(saved);
  } catch {
    return createDefaultMeta();
  }
}

export function saveMeta(stats: MetaStats): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
}

function normalizeMeta(value: unknown): MetaStats {
  if (!isRecord(value)) return createDefaultMeta();
  if (!isShipId(value.selectedShip)) return createDefaultMeta();
  if (!Array.isArray(value.unlockedShips) || !value.unlockedShips.every(isShipId)) return createDefaultMeta();
  if (!value.unlockedShips.includes(value.selectedShip)) return createDefaultMeta();
  if (!value.unlockedShips.includes(DEFAULT_SHIP)) return createDefaultMeta();
  if (!Array.isArray(value.unlockedSecondaries) || !value.unlockedSecondaries.every(isSecondaryWeaponId)) return createDefaultMeta();
  if (typeof value.runs !== 'number' || !Number.isFinite(value.runs)) return createDefaultMeta();
  if (typeof value.victories !== 'number' || !Number.isFinite(value.victories)) return createDefaultMeta();
  if (typeof value.bestScore !== 'number' || !Number.isFinite(value.bestScore)) return createDefaultMeta();
  if (typeof value.vectorCore !== 'number' || !Number.isFinite(value.vectorCore)) return createDefaultMeta();

  const purchasedTalents = Array.isArray(value.purchasedTalents) ? [...new Set(value.purchasedTalents.filter(isPermanentTalentId))] : [];
  return {
    version: META_VERSION,
    runs: value.runs,
    victories: value.victories,
    bestScore: value.bestScore,
    vectorCore: value.vectorCore,
    selectedShip: value.selectedShip,
    unlockedShips: [...new Set(value.unlockedShips)],
    unlockedSecondaries: [...new Set(value.unlockedSecondaries)],
    purchasedTalents,
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}
