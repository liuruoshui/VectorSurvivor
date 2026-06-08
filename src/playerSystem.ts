import type { GameState } from './types';
import type { InputState } from './input';
import { clamp } from './math';
import { burst } from './particleSystem';

export function updatePlayer(state: GameState, input: InputState, dt: number): void {
  const { player } = state;
  player.aimAngle = Math.atan2(input.mouse.y - player.y, input.mouse.x - player.x);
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

export function damagePlayer(state: GameState, amount: number): void {
  if (state.player.invuln > 0) return;
  state.player.hp = Math.max(0, state.player.hp - amount);
  state.player.invuln = 0.35;
  burst(state, state.player.x, state.player.y, '#ff4444', 12);
}
