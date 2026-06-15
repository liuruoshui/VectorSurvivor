import { isSecondaryUnlocked } from './metaProgression';
import { shuffle } from './math';
import type { GameState, Upgrade } from './types';

export function buildUpgradeOptions(state: GameState): Upgrade[] {
  const { player, weapon, orbitBlade, novaDrone, passives } = state;
  const recovery = player.hp < player.maxHp * 0.5 ? { kind: 'repair' as const } : undefined;
  const buildChoices: Upgrade[] = [];
  const genericChoices: Upgrade[] = [
    { kind: 'damage' },
    { kind: 'firerate' },
    { kind: 'speed' },
  ];

  if (!weapon.evolved && weapon.level >= 3 && weapon.capacitor) buildChoices.push({ kind: 'evolution' });
  if (weapon.level < 3) buildChoices.push({ kind: 'pulse', level: weapon.level + 1 });
  if (!weapon.capacitor) buildChoices.push({ kind: 'capacitor' });
  if (!orbitBlade.owned && isSecondaryUnlocked(state.meta, 'orbit')) buildChoices.push({ kind: 'orbit', owned: false });
  else if (orbitBlade.owned && orbitBlade.level < 3) buildChoices.push({ kind: 'orbit', level: orbitBlade.level + 1, owned: true });
  if (!novaDrone.owned && isSecondaryUnlocked(state.meta, 'nova')) buildChoices.push({ kind: 'nova', owned: false });
  else if (novaDrone.owned && novaDrone.level < 3) buildChoices.push({ kind: 'nova', level: novaDrone.level + 1, owned: true });
  if (!passives.magnetMatrix) buildChoices.push({ kind: 'magnet' });
  if (!passives.grazeReactor) buildChoices.push({ kind: 'grazeReactor' });
  if (!passives.shieldPlating) buildChoices.push({ kind: 'shield' });

  return draftChoices(buildChoices, genericChoices, recovery, state.talentEffects.upgradeChoiceCount);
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

function draftChoices(buildChoices: Upgrade[], genericChoices: Upgrade[], recovery: Upgrade | undefined, maxChoices: number): Upgrade[] {
  const choices: Upgrade[] = [];
  if (recovery) choices.push(recovery);
  const shuffledBuild = shuffle(buildChoices);
  const shuffledGeneric = shuffle(genericChoices);
  const remainingSlots = maxChoices - choices.length;

  if (remainingSlots > 0 && shuffledBuild.length > 0) choices.push(shuffledBuild.shift()!);
  choices.push(...shuffle([...shuffledBuild, ...shuffledGeneric]).slice(0, maxChoices - choices.length));
  return choices;
}
