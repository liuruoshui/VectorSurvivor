import type { Bullet, Enemy, GameState } from './types';
import { circleHit } from './math';
import { getInactive } from './pool';
import { burst } from './particleSystem';
import { damagePlayer } from './playerSystem';

export function hitEnemies(state: GameState, bullet: Bullet): void {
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

export function hitPlayerOrGraze(state: GameState, bullet: Bullet): void {
  if (circleHit(bullet.x, bullet.y, bullet.radius, state.player.x, state.player.y, state.player.hitRadius)) {
    bullet.active = false;
    damagePlayer(state, bullet.damage);
    return;
  }
  if (!bullet.grazed && circleHit(bullet.x, bullet.y, bullet.radius + 12, state.player.x, state.player.y, state.player.hitRadius)) {
    bullet.grazed = true;
    state.run.graze += 1;
    state.run.score += state.passives.grazeReactor ? 30 : 15;
    if (state.passives.grazeReactor) state.weapon.cooldown = Math.max(0, state.weapon.cooldown - 0.08);
    burst(state, state.player.x, state.player.y, state.passives.grazeReactor ? '#44ffdd' : '#ffd700', state.passives.grazeReactor ? 2 : 1);
  }
}

export function damageEnemy(state: GameState, enemy: Enemy, damage: number, score: number, x: number, y: number, color: string): void {
  enemy.hp -= damage;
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

function dropGem(state: GameState, x: number, y: number, xp: number): void {
  const gem = getInactive(state.gems, () => ({ active: false, x: 0, y: 0, vx: 0, vy: 0, radius: 7, xp: 0 }));
  Object.assign(gem, { active: true, x, y, vx: 0, vy: 0, radius: 7, xp });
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
