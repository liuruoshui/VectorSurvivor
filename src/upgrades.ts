import { shuffle } from './math';
import type { GameState, Upgrade } from './types';

export function buildUpgradeOptions(state: GameState): Upgrade[] {
  const { weapon } = state;
  const options: Upgrade[] = [];
  if (!weapon.evolved && weapon.level >= 3 && weapon.capacitor) options.push({ kind: 'evolution', title: 'Supernova Pulse', description: 'Pulse shots explode on hit.' });
  if (weapon.level < 3) options.push({ kind: 'pulse', title: `Pulse Cannon Lv.${weapon.level + 1}`, description: 'Increase pulse damage and firing performance.' });
  if (!weapon.capacitor) options.push({ kind: 'capacitor', title: 'Energy Capacitor', description: 'Unlock Pulse Cannon evolution and boost explosions.' });
  options.push({ kind: 'damage', title: 'Attack +15%', description: 'Increase all player weapon damage.' });
  options.push({ kind: 'firerate', title: 'Fire Rate +12%', description: 'Shoot faster.' });
  options.push({ kind: 'speed', title: 'Speed +10%', description: 'Move faster and improve pickup radius.' });
  return shuffle(options).slice(0, 3);
}

export function applyUpgradeEffect(state: GameState, upgrade: Upgrade): void {
  const { player, weapon } = state;
  if (upgrade.kind === 'pulse') weapon.level = Math.min(3, weapon.level + 1);
  if (upgrade.kind === 'capacitor') weapon.capacitor = true;
  if (upgrade.kind === 'damage') player.damageMultiplier *= 1.15;
  if (upgrade.kind === 'firerate') player.fireRateMultiplier *= 1.12;
  if (upgrade.kind === 'speed') {
    player.speed *= 1.1;
    player.pickupRadius += 12;
  }
  if (upgrade.kind === 'evolution') weapon.evolved = true;
}
