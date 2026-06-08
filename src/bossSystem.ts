import type { Enemy, GameState } from './types';
import { spawnBullet } from './bulletSystem';
import { spawnEnemy } from './enemySystem';

export function spawnBoss(state: GameState): void {
  state.bossSpawned = true;
  state.bossWarningTimer = 4;
  state.warningText = 'CORE MATRIX LITE INBOUND';
  spawnEnemy(state, 'boss');
}

export function updateBoss(state: GameState, enemy: Enemy, dt: number): void {
  enemy.patternTimer -= dt;
  enemy.x = state.width / 2 + Math.cos(state.run.time * 0.7) * 120;
  enemy.y = 120 + Math.sin(state.run.time * 1.1) * 30;
  if (enemy.patternTimer <= 0.6 && enemy.patternTimer > 0.45) {
    state.bossWarningTimer = Math.max(state.bossWarningTimer, 0.4);
    state.warningText = (enemy.pattern + 1) % 3 === 2 ? 'CORE MATRIX OVERCHARGE' : 'CORE MATRIX FIRING';
  }
  if (enemy.patternTimer > 0) return;
  enemy.pattern = (enemy.pattern + 1) % 3;
  enemy.patternTimer = enemy.pattern === 2 ? 2.4 : enemy.pattern === 0 ? 1.35 : 1.8;
  if (enemy.pattern === 0) {
    for (let i = 0; i < 14; i += 1) {
      const angle = (Math.PI * 2 * i) / 14 + state.run.time;
      spawnBullet(state, 'enemy', enemy.x, enemy.y, Math.cos(angle) * 170, Math.sin(angle) * 170, 12, 5, 5, false);
    }
  } else if (enemy.pattern === 1) {
    for (let i = -2; i <= 2; i += 1) {
      const angle = Math.atan2(state.player.y - enemy.y, state.player.x - enemy.x) + i * 0.16;
      spawnBullet(state, 'enemy', enemy.x, enemy.y, Math.cos(angle) * 250, Math.sin(angle) * 250, 14, 4, 6, false);
    }
  } else {
    state.bossWarningTimer = Math.max(state.bossWarningTimer, 0.8);
    state.warningText = 'CORE MATRIX OVERCHARGE';
    for (let ring = 0; ring < 2; ring += 1) {
      for (let i = 0; i < 16; i += 1) {
        const angle = (Math.PI * 2 * i) / 16 + state.run.time * 0.8 + ring * 0.12;
        const speed = 145 + ring * 45;
        spawnBullet(state, 'enemy', enemy.x, enemy.y, Math.cos(angle) * speed, Math.sin(angle) * speed, 11, 5.4, 5, false);
      }
    }
  }
}
