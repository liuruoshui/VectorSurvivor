import { shuffle } from './math';
import type { GameState, Upgrade } from './types';

export function buildUpgradeOptions(state: GameState): Upgrade[] {
  const { player, weapon, orbitBlade, novaDrone, passives } = state;
  const recovery = player.hp < player.maxHp * 0.5 ? { kind: 'repair' as const, title: 'Emergency Repair', description: 'Restore 30% of maximum HP.' } : undefined;
  const buildChoices: Upgrade[] = [];
  const genericChoices: Upgrade[] = [
    { kind: 'damage', title: 'Attack +15%', description: 'Increase all player weapon damage.' },
    { kind: 'firerate', title: 'Fire Rate +12%', description: 'Shoot faster.' },
    { kind: 'speed', title: 'Speed +10%', description: 'Move faster and improve pickup radius.' },
  ];

  if (!weapon.evolved && weapon.level >= 3 && weapon.capacitor) buildChoices.push({ kind: 'evolution', title: 'Supernova Pulse', description: 'Pulse shots explode on hit.' });
  if (weapon.level < 3) buildChoices.push({ kind: 'pulse', title: `Pulse Cannon Lv.${weapon.level + 1}`, description: 'Increase pulse damage and firing performance.' });
  if (!weapon.capacitor) buildChoices.push({ kind: 'capacitor', title: 'Energy Capacitor', description: 'Unlock Pulse Cannon evolution and boost explosions.' });
  if (!orbitBlade.owned) buildChoices.push({ kind: 'orbit', title: 'Orbit Blade', description: 'Acquire rotating blades that damage enemies and block bullets.' });
  else if (orbitBlade.level < 3) buildChoices.push({ kind: 'orbit', title: `Orbit Blade Lv.${orbitBlade.level + 1}`, description: 'Improve blade coverage, damage, and bullet blocking.' });
  if (!novaDrone.owned) buildChoices.push({ kind: 'nova', title: 'Nova Drone', description: 'Acquire an autonomous drone that fires at nearby enemies.' });
  else if (novaDrone.level < 3) buildChoices.push({ kind: 'nova', title: `Nova Drone Lv.${novaDrone.level + 1}`, description: 'Improve drone damage, cadence, and targeting.' });
  if (!passives.magnetMatrix) buildChoices.push({ kind: 'magnet', title: 'Magnet Matrix', description: 'Greatly improve XP gem pickup range.' });
  if (!passives.grazeReactor) buildChoices.push({ kind: 'grazeReactor', title: 'Graze Reactor', description: 'Graze combos last longer, reward every 2 grazes, and accelerate Pulse cooldown.' });
  if (!passives.shieldPlating) buildChoices.push({ kind: 'shield', title: 'Shield Plating', description: 'Increase maximum HP and restore the added armor.' });

  const choices = draftChoices(buildChoices, genericChoices, recovery);
  return choices.slice(0, 3);
}

export function applyUpgradeEffect(state: GameState, upgrade: Upgrade): void {
  const { player, weapon, orbitBlade, novaDrone, passives } = state;
  if (upgrade.kind === 'pulse') weapon.level = Math.min(3, weapon.level + 1);
  if (upgrade.kind === 'capacitor') weapon.capacitor = true;
  if (upgrade.kind === 'orbit') {
    orbitBlade.owned = true;
    orbitBlade.level = Math.min(3, orbitBlade.level + 1);
  }
  if (upgrade.kind === 'nova') {
    novaDrone.owned = true;
    novaDrone.level = Math.min(3, novaDrone.level + 1);
  }
  if (upgrade.kind === 'magnet') {
    passives.magnetMatrix = true;
    player.pickupRadius += 72;
  }
  if (upgrade.kind === 'grazeReactor') passives.grazeReactor = true;
  if (upgrade.kind === 'shield') {
    passives.shieldPlating = true;
    player.maxHp += 30;
    player.hp = Math.min(player.maxHp, player.hp + 30);
  }
  if (upgrade.kind === 'damage') player.damageMultiplier *= 1.15;
  if (upgrade.kind === 'firerate') player.fireRateMultiplier *= 1.12;
  if (upgrade.kind === 'speed') {
    player.speed *= 1.1;
    player.pickupRadius += 12;
  }
  if (upgrade.kind === 'repair') player.hp = Math.min(player.maxHp, player.hp + player.maxHp * 0.3);
  if (upgrade.kind === 'evolution') weapon.evolved = true;
}

function draftChoices(buildChoices: Upgrade[], genericChoices: Upgrade[], recovery: Upgrade | undefined): Upgrade[] {
  const choices: Upgrade[] = [];
  if (recovery) choices.push(recovery);
  const shuffledBuild = shuffle(buildChoices);
  const shuffledGeneric = shuffle(genericChoices);
  const remainingSlots = 3 - choices.length;

  if (remainingSlots > 0 && shuffledBuild.length > 0) choices.push(shuffledBuild.shift()!);
  choices.push(...shuffle([...shuffledBuild, ...shuffledGeneric]).slice(0, 3 - choices.length));
  return choices;
}
