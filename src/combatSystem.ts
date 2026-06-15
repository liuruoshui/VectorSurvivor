import type { Bullet, Enemy, GameState } from './types';
import { circleHit } from './math';
import { getInactive } from './pool';
import { burst } from './particleSystem';
import { damagePlayer } from './playerSystem';

const BASE_COMBO_WINDOW = 2.25;
const REACTOR_COMBO_WINDOW = 3;
const BASE_REWARD_STEP = 3;
const REACTOR_REWARD_STEP = 2;
export const GRAZE_RADIUS = 42;

export function hitEnemies(state: GameState, bullet: Bullet): void {
  for (const enemy of state.enemies) {
    if (!enemy.active || !circleHit(bullet.x, bullet.y, bullet.radius, enemy.x, enemy.y, enemy.radius)) continue;
    enemy.hp -= playerDamage(state, bullet.damage);
    burst(state, bullet.x, bullet.y, '#ffffff', 3);
    if (bullet.evolved) explode(state, bullet.x, bullet.y, bullet.damage * (state.weapon.capacitor ? 0.7 : 0.5));
    bullet.active = false;
    if (enemy.hp <= 0) defeatEnemy(state, enemy);
    return;
  }
}

export function updateGrazeCombo(state: GameState, dt: number): void {
  state.run.grazeComboFlashTimer = Math.max(0, state.run.grazeComboFlashTimer - dt);
  if (state.run.grazeCombo <= 0) return;
  state.run.grazeComboTimer = Math.max(0, state.run.grazeComboTimer - dt);
  if (state.run.grazeComboTimer > 0) return;
  state.run.grazeCombo = 0;
  state.run.grazeRewardLevel = 0;
}

export function hitPlayerOrGraze(state: GameState, bullet: Bullet): void {
  if (circleHit(bullet.x, bullet.y, bullet.radius, state.player.x, state.player.y, state.player.hitRadius)) {
    bullet.active = false;
    bullet.grazed = true;
    bullet.grazeInside = false;
    damagePlayer(state, bullet.damage);
    return;
  }
  const insideGrazeZone = circleHit(bullet.x, bullet.y, bullet.radius, state.player.x, state.player.y, GRAZE_RADIUS);
  if (!bullet.grazed && !bullet.grazeInside && insideGrazeZone) bullet.grazeInside = true;
  if (!bullet.grazed && bullet.grazeInside && !insideGrazeZone) {
    bullet.grazed = true;
    bullet.grazeInside = false;
    applyGraze(state);
  }
}

function applyGraze(state: GameState): void {
  const rewardStep = state.passives.grazeReactor ? REACTOR_REWARD_STEP : BASE_REWARD_STEP;
  state.run.graze += 1;
  state.run.grazeCombo += 1;
  state.run.grazeComboTimer = state.passives.grazeReactor ? REACTOR_COMBO_WINDOW : BASE_COMBO_WINDOW;
  state.run.score += (state.passives.grazeReactor ? 28 : 14) + Math.min(30, state.run.grazeCombo * 2);
  if (state.passives.grazeReactor) state.weapon.cooldown = Math.max(0, state.weapon.cooldown - 0.08);
  const earnedLevel = Math.floor(state.run.grazeCombo / rewardStep);
  if (earnedLevel > state.run.grazeRewardLevel) grantGrazeComboReward(state, earnedLevel);
  state.run.grazeComboFlashTimer = Math.max(state.run.grazeComboFlashTimer, 0.18);
  burst(state, state.player.x, state.player.y, state.passives.grazeReactor ? '#44ffdd' : '#ffd700', state.passives.grazeReactor ? 8 : 5);
}

function grantGrazeComboReward(state: GameState, level: number): void {
  state.run.grazeRewardLevel = level;
  state.run.grazeComboFlashTimer = 1.2;
  state.run.score += (state.passives.grazeReactor ? 250 : 150) * level;
  state.run.xp += state.passives.grazeReactor ? 18 : 10;
  state.weapon.cooldown = Math.max(0, state.weapon.cooldown - (state.passives.grazeReactor ? 0.25 : 0.12));
  dropGem(state, state.player.x + (Math.random() - 0.5) * 36, state.player.y + (Math.random() - 0.5) * 36, state.passives.grazeReactor ? 24 : 14);
  burst(state, state.player.x, state.player.y, state.passives.grazeReactor ? '#44ffdd' : '#ffd700', state.passives.grazeReactor ? 14 : 9);
}

export function damageEnemy(state: GameState, enemy: Enemy, damage: number, score: number, x: number, y: number, color: string): void {
  enemy.hp -= playerDamage(state, damage);
  state.run.score += score;
  burst(state, x, y, color, 2);
  if (enemy.hp <= 0) defeatEnemy(state, enemy);
}

export function defeatEnemy(state: GameState, enemy: Enemy): void {
  enemy.active = false;
  state.run.kills += 1;
  state.run.score += enemy.score;
  if (enemy.boss) state.run.bossDefeated = true;
  dropGem(state, enemy.x, enemy.y, enemy.xp);
  burst(state, enemy.x, enemy.y, enemy.boss ? '#ffd700' : '#ff4444', enemy.boss ? 34 : 12);
}

function playerDamage(state: GameState, damage: number): number {
  const critical = state.talentEffects.critChance > 0 && Math.random() < state.talentEffects.critChance;
  return critical ? damage * state.talentEffects.critMultiplier : damage;
}

function dropGem(state: GameState, x: number, y: number, xp: number): void {
  const gem = getInactive(state.gems, () => ({ active: false, x: 0, y: 0, vx: 0, vy: 0, radius: 7, xp: 0 }));
  Object.assign(gem, { active: true, x, y, vx: 0, vy: 0, radius: 7, xp });
}

function explode(state: GameState, x: number, y: number, damage: number): void {
  burst(state, x, y, '#ffd700', 12);
  for (const enemy of state.enemies) {
    if (enemy.active && circleHit(x, y, 68, enemy.x, enemy.y, enemy.radius)) {
      enemy.hp -= playerDamage(state, damage);
      if (enemy.hp <= 0) defeatEnemy(state, enemy);
    }
  }
}
