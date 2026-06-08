import type { Enemy, GameState } from './types';
import { spawnBullet } from './bulletSystem';
import { spawnEnemy } from './enemySystem';

export function spawnBoss(state: GameState): void {
  state.bossSpawned = true;
  state.bossWarningTimer = 4;
  spawnEnemy(state, 'boss');
}

export function updateBoss(state: GameState, enemy: Enemy, dt: number): void {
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
