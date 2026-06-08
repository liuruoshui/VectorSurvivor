import { BOSS_TIME, PRESSURE_WINDOWS, RUN_DURATION } from './constants';
import type { Enemy, EnemyKind, GameState } from './types';
import { clamp } from './math';
import { getInactive } from './pool';
import { fireEnemyBullet, fireSpreadBullets } from './bulletSystem';

export function updateSpawning(state: GameState, dt: number): void {
  state.spawnTimer -= dt;
  if (isPressureWarning(state.run.time)) {
    state.bossWarningTimer = Math.max(state.bossWarningTimer, 0.15);
    state.warningText = 'VECTOR SURGE INCOMING';
  }
  if (state.spawnTimer > 0) return;
  const pressure = isPressurePeak(state.run.time);
  const ramp = 1 + state.run.time / RUN_DURATION;
  spawnEnemy(state, pressure ? pickPressureEnemyKind(state.run.time) : pickEnemyKind(state.run.time));
  state.spawnTimer = Math.max(pressure ? 0.26 : 0.35, (pressure ? 0.85 : 1.25) / ramp);
}

export function updateRegularEnemy(state: GameState, enemy: Enemy, dt: number): void {
  if (enemy.kind === 'shard') updateShardEnemy(state, enemy, dt);
  if (enemy.kind === 'sniper') updateSniperEnemy(state, enemy, dt);
  if (enemy.kind === 'spreader') updateSpreaderEnemy(state, enemy, dt);
}

export function spawnEnemy(state: GameState, kind: EnemyKind): void {
  const side = Math.floor(Math.random() * 4);
  const x = side === 0 ? -30 : side === 1 ? state.width + 30 : Math.random() * state.width;
  const y = side === 2 ? -30 : side === 3 ? state.height + 30 : Math.random() * state.height;
  const enemy = getInactive(state.enemies, () => ({ active: false, kind: 'shard' as EnemyKind, x: 0, y: 0, vx: 0, vy: 0, radius: 15, hp: 35, maxHp: 35, shootTimer: 1.4, contactDamage: 12, score: 100, xp: 24, boss: false, patternTimer: 0, pattern: 0 }));
  Object.assign(enemy, enemySpawnState(state, kind, x, y));
}

function pickEnemyKind(time: number): EnemyKind {
  const roll = Math.random();
  if (time < 30) return 'shard';
  if (time < 60) return roll < 0.65 ? 'shard' : 'sniper';
  if (time < BOSS_TIME) return roll < 0.45 ? 'shard' : roll < 0.78 ? 'sniper' : 'spreader';
  return roll < 0.35 ? 'shard' : roll < 0.65 ? 'sniper' : 'spreader';
}

function pickPressureEnemyKind(time: number): EnemyKind {
  const roll = Math.random();
  if (time < 60) return roll < 0.35 ? 'shard' : 'sniper';
  return roll < 0.25 ? 'shard' : roll < 0.55 ? 'sniper' : 'spreader';
}

function isPressurePeak(time: number): boolean {
  return PRESSURE_WINDOWS.some((window) => time >= window.peakStart && time < window.peakEnd);
}

function isPressureWarning(time: number): boolean {
  return PRESSURE_WINDOWS.some((window) => time >= window.warnStart && time < window.peakStart);
}

function updateShardEnemy(state: GameState, enemy: Enemy, dt: number): void {
  moveTowardPlayer(state, enemy, (150 + state.run.time * 0.35) * dt);
}

function updateSniperEnemy(state: GameState, enemy: Enemy, dt: number): void {
  const dx = state.player.x - enemy.x;
  const dy = state.player.y - enemy.y;
  const dist = Math.hypot(dx, dy) || 1;
  const desired = 260;
  const speed = 85 + state.run.time * 0.25;
  if (dist < desired - 35) {
    enemy.x -= (dx / dist) * speed * dt;
    enemy.y -= (dy / dist) * speed * dt;
  } else if (dist > desired + 55) {
    enemy.x += (dx / dist) * speed * dt;
    enemy.y += (dy / dist) * speed * dt;
  }
  enemy.x = clamp(enemy.x, enemy.radius, state.width - enemy.radius);
  enemy.y = clamp(enemy.y, enemy.radius, state.height - enemy.radius);
  enemy.shootTimer -= dt;
  if (enemy.shootTimer <= 0) {
    const pressure = isPressurePeak(state.run.time);
    fireEnemyBullet(state, enemy.x, enemy.y, 245 + state.run.time * 0.55 + (pressure ? 35 : 0));
    enemy.shootTimer = Math.max(pressure ? 0.85 : 1.15, (pressure ? 1.65 : 2.25) - state.run.time / 100);
  }
}

function updateSpreaderEnemy(state: GameState, enemy: Enemy, dt: number): void {
  const angle = Math.atan2(state.player.y - enemy.y, state.player.x - enemy.x);
  const orbitAngle = angle + Math.PI / 2;
  enemy.x += Math.cos(orbitAngle) * (70 + state.run.time * 0.15) * dt;
  enemy.y += Math.sin(orbitAngle) * (70 + state.run.time * 0.15) * dt;
  moveTowardPlayer(state, enemy, 35 * dt);
  enemy.x = clamp(enemy.x, enemy.radius, state.width - enemy.radius);
  enemy.y = clamp(enemy.y, enemy.radius, state.height - enemy.radius);
  enemy.shootTimer -= dt;
  if (enemy.shootTimer <= 0) {
    const pressure = isPressurePeak(state.run.time);
    fireSpreadBullets(state, enemy.x, enemy.y, 205 + state.run.time * 0.45 + (pressure ? 30 : 0));
    enemy.shootTimer = Math.max(pressure ? 1.05 : 1.45, (pressure ? 2.05 : 2.8) - state.run.time / 120);
  }
}

function moveTowardPlayer(state: GameState, enemy: Enemy, distance: number): void {
  const angle = Math.atan2(state.player.y - enemy.y, state.player.x - enemy.x);
  enemy.x += Math.cos(angle) * distance;
  enemy.y += Math.sin(angle) * distance;
}

function enemySpawnState(state: GameState, kind: EnemyKind, x: number, y: number): Partial<Enemy> {
  const hpRamp = state.run.time * 0.6;
  if (kind === 'boss') return { active: true, kind, x: state.width / 2, y: 130, vx: 0, vy: 0, radius: 46, hp: 1800, maxHp: 1800, shootTimer: 0, contactDamage: 25, score: 2500, xp: 220, boss: true, patternTimer: 0.5, pattern: 0 };
  if (kind === 'sniper') return { active: true, kind, x, y, vx: 0, vy: 0, radius: 16, hp: 32 + hpRamp, maxHp: 32 + hpRamp, shootTimer: 0.8 + Math.random() * 0.7, contactDamage: 14, score: 120, xp: 28, boss: false, patternTimer: 0, pattern: 0 };
  if (kind === 'spreader') return { active: true, kind, x, y, vx: 0, vy: 0, radius: 18, hp: 52 + hpRamp, maxHp: 52 + hpRamp, shootTimer: 1 + Math.random() * 0.8, contactDamage: 18, score: 160, xp: 34, boss: false, patternTimer: 0, pattern: 0 };
  return { active: true, kind, x, y, vx: 0, vy: 0, radius: 13, hp: 24 + hpRamp, maxHp: 24 + hpRamp, shootTimer: 0, contactDamage: 10, score: 80, xp: 20, boss: false, patternTimer: 0, pattern: 0 };
}
