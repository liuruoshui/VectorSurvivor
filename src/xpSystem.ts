import type { GameState } from './types';
import type { SimulationCallbacks } from './simulation';
import { burst } from './particleSystem';

export function updateGems(state: GameState, dt: number, callbacks: SimulationCallbacks): void {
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
      burst(state, gem.x, gem.y, '#66ff66', 4);
    }
  }
}

function addXp(state: GameState, amount: number, callbacks: SimulationCallbacks): void {
  const gained = Math.max(1, Math.round(amount * state.talentEffects.xpMultiplier));
  state.run.xp += gained;
  state.run.score += gained;
  while (state.run.xp >= state.run.nextXp) {
    state.run.xp -= state.run.nextXp;
    state.run.level += 1;
    state.run.nextXp = 100 + (state.run.level - 1) * 70;
    callbacks.levelUp();
    break;
  }
}
