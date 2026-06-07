import { BOSS_TIME, RUN_DURATION } from './constants';
import type { Bullet, Enemy, GameState } from './types';
import type { InputState } from './input';
import { circleHit, clamp } from './math';
import { getInactive } from './pool';

export type SimulationCallbacks = {
  levelUp: () => void;
  endRun: (outcome: 'victory' | 'defeat') => void;
};

export function updateSimulation(state: GameState, input: InputState, dt: number, callbacks: SimulationCallbacks): void {
  state.run.time += dt;
  state.bossWarningTimer = Math.max(0, state.bossWarningTimer - dt);
  updatePlayer(state, input, dt);
  updateWeapon(state, input, dt);
  updateOrbitBlade(state, dt);
  updateSpawning(state, dt);
  updateEnemies(state, dt);
  updateBullets(state, dt);
  updateGems(state, dt, callbacks);
  updateParticles(state, dt);
  if (state.run.time >= BOSS_TIME && !state.bossSpawned) spawnBoss(state);
  if (state.player.hp <= 0) callbacks.endRun('defeat');
  else if (state.run.time >= RUN_DURATION) callbacks.endRun('victory');
}

export function burst(state: GameState, x: number, y: number, color: string, count: number): void {
  for (let i = 0; i < count; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 40 + Math.random() * 160;
    const particle = getInactive(state.particles, () => ({ active: false, x: 0, y: 0, vx: 0, vy: 0, radius: 2, life: 0, maxLife: 0, color: '#fff' }));
    Object.assign(particle, { active: true, x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, radius: 1 + Math.random() * 3, life: 0.25 + Math.random() * 0.45, maxLife: 0.7, color });
  }
}

function updatePlayer(state: GameState, input: InputState, dt: number): void {
  const { player } = state;
  const left = input.keys.has('a') || input.keys.has('arrowleft');
  const right = input.keys.has('d') || input.keys.has('arrowright');
  const up = input.keys.has('w') || input.keys.has('arrowup');
  const down = input.keys.has('s') || input.keys.has('arrowdown');
  let dx = Number(right) - Number(left);
  let dy = Number(down) - Number(up);
  const len = Math.hypot(dx, dy) || 1;
  dx /= len;
  dy /= len;
  player.vx = dx * player.speed;
  player.vy = dy * player.speed;
  player.x = clamp(player.x + player.vx * dt, player.radius, state.width - player.radius);
  player.y = clamp(player.y + player.vy * dt, player.radius, state.height - player.radius);
  player.invuln = Math.max(0, player.invuln - dt);
}

function updateWeapon(state: GameState, input: InputState, dt: number): void {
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

function pulseStats(level: number): { damage: number; fireRate: number; count: number; speed: number } {
  const levels = [
    { damage: 10, fireRate: 4, count: 1, speed: 620 },
    { damage: 16, fireRate: 4.8, count: 1, speed: 680 },
    { damage: 24, fireRate: 5.5, count: 2, speed: 740 },
  ];
  return levels[Math.min(level, 3) - 1];
}

function updateOrbitBlade(state: GameState, dt: number): void {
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
    enemy.hp -= damage;
    state.run.score += 5;
    burst(state, x, y, '#b366ff', 2);
    if (enemy.hp <= 0) defeatEnemy(state, enemy);
  }
}

function enemyBulletBlockedByOrbitBlade(state: GameState, bullet: Bullet): boolean {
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

function updateSpawning(state: GameState, dt: number): void {
  state.spawnTimer -= dt;
  if (state.spawnTimer > 0) return;
  const ramp = 1 + state.run.time / RUN_DURATION;
  spawnEnemy(state, false);
  state.spawnTimer = Math.max(0.35, 1.25 / ramp);
}

function updateEnemies(state: GameState, dt: number): void {
  for (const enemy of state.enemies) {
    if (!enemy.active) continue;
    if (enemy.boss) updateBoss(state, enemy, dt);
    else updateRegularEnemy(state, enemy, dt);
    if (circleHit(enemy.x, enemy.y, enemy.radius, state.player.x, state.player.y, state.player.radius) && state.player.invuln <= 0) damagePlayer(state, enemy.contactDamage);
  }
}

function updateRegularEnemy(state: GameState, enemy: Enemy, dt: number): void {
  const angle = Math.atan2(state.player.y - enemy.y, state.player.x - enemy.x);
  const speed = 70 + state.run.time * 0.5;
  enemy.x += Math.cos(angle) * speed * dt;
  enemy.y += Math.sin(angle) * speed * dt;
  enemy.shootTimer -= dt;
  if (enemy.shootTimer <= 0) {
    fireEnemyBullet(state, enemy.x, enemy.y, 230 + state.run.time * 0.8);
    enemy.shootTimer = Math.max(1.05, 2.2 - state.run.time / 90);
  }
}

function updateBoss(state: GameState, enemy: Enemy, dt: number): void {
  enemy.patternTimer -= dt;
  enemy.x = state.width / 2 + Math.cos(state.run.time * 0.7) * 120;
  enemy.y = 120 + Math.sin(state.run.time * 1.1) * 30;
  if (enemy.patternTimer > 0) return;
  enemy.pattern = (enemy.pattern + 1) % 2;
  enemy.patternTimer = enemy.pattern === 0 ? 1.2 : 1.8;
  if (enemy.pattern === 0) {
    for (let i = 0; i < 14; i += 1) {
      const angle = (Math.PI * 2 * i) / 14 + state.run.time;
      spawnBullet(state, 'enemy', enemy.x, enemy.y, Math.cos(angle) * 170, Math.sin(angle) * 170, 12, 5, 5, false);
    }
  } else {
    for (let i = -2; i <= 2; i += 1) {
      const angle = Math.atan2(state.player.y - enemy.y, state.player.x - enemy.x) + i * 0.16;
      spawnBullet(state, 'enemy', enemy.x, enemy.y, Math.cos(angle) * 250, Math.sin(angle) * 250, 14, 4, 6, false);
    }
  }
}

function updateBullets(state: GameState, dt: number): void {
  for (const bullet of state.bullets) {
    if (!bullet.active) continue;
    bullet.x += bullet.vx * dt;
    bullet.y += bullet.vy * dt;
    bullet.life -= dt;
    if (bullet.life <= 0 || bullet.x < -80 || bullet.x > state.width + 80 || bullet.y < -80 || bullet.y > state.height + 80) {
      bullet.active = false;
      continue;
    }
    if (bullet.owner === 'player') hitEnemies(state, bullet);
    else {
      if (enemyBulletBlockedByOrbitBlade(state, bullet)) continue;
      hitPlayerOrGraze(state, bullet);
    }
  }
}

function hitEnemies(state: GameState, bullet: Bullet): void {
  for (const enemy of state.enemies) {
    if (!enemy.active || !circleHit(bullet.x, bullet.y, bullet.radius, enemy.x, enemy.y, enemy.radius)) continue;
    enemy.hp -= bullet.damage;
    burst(state, bullet.x, bullet.y, '#ffffff', 3);
    if (bullet.evolved) explode(state, bullet.x, bullet.y, bullet.damage * (state.weapon.capacitor ? 0.7 : 0.5));
    bullet.active = false;
    if (enemy.hp <= 0) defeatEnemy(state, enemy);
    return;
  }
}

function hitPlayerOrGraze(state: GameState, bullet: Bullet): void {
  if (circleHit(bullet.x, bullet.y, bullet.radius, state.player.x, state.player.y, state.player.hitRadius)) {
    bullet.active = false;
    damagePlayer(state, bullet.damage);
    return;
  }
  if (!bullet.grazed && circleHit(bullet.x, bullet.y, bullet.radius + 12, state.player.x, state.player.y, state.player.hitRadius)) {
    bullet.grazed = true;
    state.run.graze += 1;
    state.run.score += 15;
    burst(state, state.player.x, state.player.y, '#ffd700', 1);
  }
}

function updateGems(state: GameState, dt: number, callbacks: SimulationCallbacks): void {
  for (const gem of state.gems) {
    if (!gem.active) continue;
    const dist = Math.hypot(state.player.x - gem.x, state.player.y - gem.y);
    if (dist < state.player.pickupRadius) {
      const pull = Math.min(1, (state.player.pickupRadius - dist) / state.player.pickupRadius + 0.08);
      gem.x += (state.player.x - gem.x) * pull * dt * 12;
      gem.y += (state.player.y - gem.y) * pull * dt * 12;
    }
    if (dist < state.player.radius + gem.radius) {
      gem.active = false;
      addXp(state, gem.xp, callbacks);
      burst(state, gem.x, gem.y, '#44ff44', 4);
    }
  }
}

function updateParticles(state: GameState, dt: number): void {
  for (const particle of state.particles) {
    if (!particle.active) continue;
    particle.x += particle.vx * dt;
    particle.y += particle.vy * dt;
    particle.life -= dt;
    if (particle.life <= 0) particle.active = false;
  }
}

function spawnEnemy(state: GameState, boss: boolean): void {
  const side = Math.floor(Math.random() * 4);
  const x = side === 0 ? -30 : side === 1 ? state.width + 30 : Math.random() * state.width;
  const y = side === 2 ? -30 : side === 3 ? state.height + 30 : Math.random() * state.height;
  const enemy = getInactive(state.enemies, () => ({ active: false, x: 0, y: 0, vx: 0, vy: 0, radius: 15, hp: 35, maxHp: 35, shootTimer: 1.4, contactDamage: 12, score: 100, xp: 24, boss: false, patternTimer: 0, pattern: 0 }));
  Object.assign(enemy, boss ? { active: true, x: state.width / 2, y: 130, vx: 0, vy: 0, radius: 46, hp: 1800, maxHp: 1800, shootTimer: 0, contactDamage: 25, score: 2500, xp: 220, boss: true, patternTimer: 0.5, pattern: 0 } : { active: true, x, y, vx: 0, vy: 0, radius: 15, hp: 35 + state.run.time * 0.8, maxHp: 35 + state.run.time * 0.8, shootTimer: 1 + Math.random(), contactDamage: 12, score: 100, xp: 24, boss: false, patternTimer: 0, pattern: 0 });
}

function spawnBoss(state: GameState): void {
  state.bossSpawned = true;
  state.bossWarningTimer = 4;
  spawnEnemy(state, true);
}

function spawnBullet(state: GameState, owner: 'player' | 'enemy', x: number, y: number, vx: number, vy: number, damage: number, life: number, radius: number, evolved: boolean): void {
  const bullet = getInactive<Bullet>(state.bullets, () => ({ active: false, x: 0, y: 0, vx: 0, vy: 0, radius: 0, owner: 'player', damage: 0, life: 0, grazed: false, evolved: false }));
  Object.assign(bullet, { active: true, x, y, vx, vy, radius, owner, damage, life, grazed: false, evolved });
}

function fireEnemyBullet(state: GameState, x: number, y: number, speed: number): void {
  const angle = Math.atan2(state.player.y - y, state.player.x - x);
  spawnBullet(state, 'enemy', x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, 10, 4, 5, false);
}

function defeatEnemy(state: GameState, enemy: Enemy): void {
  enemy.active = false;
  state.run.kills += 1;
  state.run.score += enemy.score;
  if (enemy.boss) state.run.bossDefeated = true;
  dropGem(state, enemy.x, enemy.y, enemy.xp);
  burst(state, enemy.x, enemy.y, enemy.boss ? '#ffd700' : '#ff4444', enemy.boss ? 34 : 12);
}

function dropGem(state: GameState, x: number, y: number, xp: number): void {
  const gem = getInactive(state.gems, () => ({ active: false, x: 0, y: 0, vx: 0, vy: 0, radius: 7, xp: 0 }));
  Object.assign(gem, { active: true, x, y, vx: 0, vy: 0, radius: 7, xp });
}

function damagePlayer(state: GameState, amount: number): void {
  if (state.player.invuln > 0) return;
  state.player.hp = Math.max(0, state.player.hp - amount);
  state.player.invuln = 0.35;
  burst(state, state.player.x, state.player.y, '#ff4444', 12);
}

function addXp(state: GameState, amount: number, callbacks: SimulationCallbacks): void {
  state.run.xp += amount;
  state.run.score += amount;
  while (state.run.xp >= state.run.nextXp) {
    state.run.xp -= state.run.nextXp;
    state.run.level += 1;
    state.run.nextXp = 100 + (state.run.level - 1) * 70;
    callbacks.levelUp();
    break;
  }
}

function explode(state: GameState, x: number, y: number, damage: number): void {
  burst(state, x, y, '#ffd700', 12);
  for (const enemy of state.enemies) {
    if (enemy.active && circleHit(x, y, 68, enemy.x, enemy.y, enemy.radius)) {
      enemy.hp -= damage;
      if (enemy.hp <= 0) defeatEnemy(state, enemy);
    }
  }
}
