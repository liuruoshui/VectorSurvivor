import { STORAGE_KEY } from './constants';
import type { MetaStats } from './types';

export function loadMeta(): MetaStats {
  const fallback = { runs: 0, victories: 0, bestScore: 0, vectorCore: 0 };
  try {
    return { ...fallback, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') };
  } catch {
    return fallback;
  }
}

export function saveMeta(stats: MetaStats): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
}
