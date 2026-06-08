import type { Bullet, GameState } from './types';
import { getInactive } from './pool';
import { hitEnemies, hitPlayerOrGraze } from './combatSystem';
import { enemyBulletBlockedByOrbitBlade } from './weaponSystem';

export function updateBullets(state: GameState, dt: number): void {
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

export function spawnBullet(state: GameState, owner: 'player' | 'enemy', x: number, y: number, vx: number, vy: number, damage: number, life: number, radius: number, evolved: boolean): void {
  const bullet = getInactive<Bullet>(state.bullets, () => ({ active: false, x: 0, y: 0, vx: 0, vy: 0, radius: 0, owner: 'player', damage: 0, life: 0, grazed: false, grazeInside: false, evolved: false }));
  Object.assign(bullet, { active: true, x, y, vx, vy, radius, owner, damage, life, grazed: false, grazeInside: false, evolved });
}

export function fireEnemyBullet(state: GameState, x: number, y: number, speed: number): void {
  const angle = Math.atan2(state.player.y - y, state.player.x - x);
  spawnBullet(state, 'enemy', x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, 10, 4, 5, false);
}

export function fireSpreadBullets(state: GameState, x: number, y: number, speed: number): void {
  const baseAngle = Math.atan2(state.player.y - y, state.player.x - x);
  for (let i = -2; i <= 2; i += 1) {
    const angle = baseAngle + i * 0.18;
    spawnBullet(state, 'enemy', x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, 9, 4.2, 5, false);
  }
}
