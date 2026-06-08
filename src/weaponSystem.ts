import type { Bullet, GameState } from './types';
import type { InputState } from './input';
import { circleHit } from './math';
import { spawnBullet } from './bulletSystem';
import { damageEnemy } from './combatSystem';
import { burst } from './particleSystem';

export function updateWeapon(state: GameState, input: InputState, dt: number): void {
  const { player, weapon } = state;
  weapon.cooldown = Math.max(0, weapon.cooldown - dt);
  if (!input.mouse.down || weapon.cooldown > 0) return;
  const stats = pulseStats(weapon.level);
  const baseAngle = Math.atan2(input.mouse.y - player.y, input.mouse.x - player.x);
  const count = stats.count;
  const spread = count > 1 ? 0.18 : 0;
  for (let i = 0; i < count; i += 1) {
    const angle = baseAngle + (i - (count - 1) / 2) * spread;
    spawnBullet(state, 'player', player.x, player.y, Math.cos(angle) * stats.speed, Math.sin(angle) * stats.speed, stats.damage * player.damageMultiplier, 1.4, 4, weapon.evolved);
  }
  weapon.cooldown = 1 / (stats.fireRate * player.fireRateMultiplier);
  burst(state, player.x, player.y, '#80eeff', 2);
}

export function updateNovaDrone(state: GameState, dt: number): void {
  const { novaDrone, player } = state;
  if (!novaDrone.owned) return;
  const stats = novaDroneStats(novaDrone.level);
  novaDrone.angle += dt * 2.4;
  novaDrone.cooldown = Math.max(0, novaDrone.cooldown - dt);
  novaDrone.beamTimer = Math.max(0, novaDrone.beamTimer - dt);
  if (novaDrone.cooldown > 0) return;
  const targets = nearestEnemies(state, stats.range, stats.targets);
  if (targets.length === 0) return;

  for (const enemy of targets) {
    damageEnemy(state, enemy, stats.damage * player.damageMultiplier, 8, enemy.x, enemy.y, '#44ffdd');
    novaDrone.beamX = enemy.x;
    novaDrone.beamY = enemy.y;
    novaDrone.beamTimer = 0.12;
  }
  novaDrone.cooldown = stats.cooldown;
  burst(state, player.x, player.y, '#44ffdd', 2);
}

export function updateOrbitBlade(state: GameState, dt: number): void {
  const { orbitBlade } = state;
  if (!orbitBlade.owned) return;
  const stats = orbitBladeStats(orbitBlade.level);
  orbitBlade.angle += stats.spinSpeed * dt;
  orbitBlade.hitCooldown = Math.max(0, orbitBlade.hitCooldown - dt);
  const canDamageEnemies = orbitBlade.hitCooldown <= 0;

  for (let i = 0; i < stats.count; i += 1) {
    const angle = orbitBlade.angle + (Math.PI * 2 * i) / stats.count;
    const bladeX = state.player.x + Math.cos(angle) * stats.orbitRadius;
    const bladeY = state.player.y + Math.sin(angle) * stats.orbitRadius;
    if (canDamageEnemies) hitEnemiesWithOrbitBlade(state, bladeX, bladeY, stats.bladeRadius, stats.damage * state.player.damageMultiplier);
  }
  if (canDamageEnemies) orbitBlade.hitCooldown = stats.hitInterval;
}

export function enemyBulletBlockedByOrbitBlade(state: GameState, bullet: Bullet): boolean {
  const { orbitBlade, player } = state;
  if (!orbitBlade.owned) return false;
  const stats = orbitBladeStats(orbitBlade.level);
  for (let i = 0; i < stats.count; i += 1) {
    const angle = orbitBlade.angle + (Math.PI * 2 * i) / stats.count;
    const bladeX = player.x + Math.cos(angle) * stats.orbitRadius;
    const bladeY = player.y + Math.sin(angle) * stats.orbitRadius;
    if (!circleHit(bladeX, bladeY, stats.bladeRadius, bullet.x, bullet.y, bullet.radius)) continue;
    bullet.active = false;
    state.run.score += 3;
    burst(state, bullet.x, bullet.y, '#b366ff', 2);
    return true;
  }
  return false;
}

function pulseStats(level: number): { damage: number; fireRate: number; count: number; speed: number } {
  const levels = [
    { damage: 10, fireRate: 4, count: 1, speed: 620 },
    { damage: 16, fireRate: 4.8, count: 1, speed: 680 },
    { damage: 24, fireRate: 5.5, count: 2, speed: 740 },
  ];
  return levels[Math.min(level, 3) - 1];
}

function novaDroneStats(level: number): { damage: number; cooldown: number; range: number; targets: number } {
  const levels = [
    { damage: 14, cooldown: 0.85, range: 360, targets: 1 },
    { damage: 18, cooldown: 0.7, range: 420, targets: 1 },
    { damage: 22, cooldown: 0.62, range: 460, targets: 2 },
  ];
  return levels[Math.min(level, 3) - 1];
}

function orbitBladeStats(level: number): { count: number; orbitRadius: number; bladeRadius: number; damage: number; spinSpeed: number; hitInterval: number } {
  const levels = [
    { count: 1, orbitRadius: 58, bladeRadius: 12, damage: 12, spinSpeed: 4.8, hitInterval: 0.22 },
    { count: 2, orbitRadius: 64, bladeRadius: 13, damage: 15, spinSpeed: 5.4, hitInterval: 0.2 },
    { count: 3, orbitRadius: 70, bladeRadius: 14, damage: 18, spinSpeed: 6, hitInterval: 0.18 },
  ];
  return levels[Math.min(level, 3) - 1];
}

function hitEnemiesWithOrbitBlade(state: GameState, x: number, y: number, radius: number, damage: number): void {
  for (const enemy of state.enemies) {
    if (!enemy.active || !circleHit(x, y, radius, enemy.x, enemy.y, enemy.radius)) continue;
    damageEnemy(state, enemy, damage, 5, x, y, '#b366ff');
  }
}

function nearestEnemies(state: GameState, range: number, count: number) {
  return state.enemies
    .filter((enemy) => enemy.active && Math.hypot(enemy.x - state.player.x, enemy.y - state.player.y) <= range)
    .sort((a, b) => Math.hypot(a.x - state.player.x, a.y - state.player.y) - Math.hypot(b.x - state.player.x, b.y - state.player.y))
    .slice(0, count);
}
