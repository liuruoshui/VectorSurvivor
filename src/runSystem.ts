import { BOSS_TIME, RUN_DURATION } from './constants';
import type { GameState } from './types';
import type { SimulationCallbacks } from './simulation';
import { spawnBoss } from './bossSystem';

export function updateRunClock(state: GameState, dt: number): void {
  state.run.time += dt;
  state.bossWarningTimer = Math.max(0, state.bossWarningTimer - dt);
}

export function updateBossTiming(state: GameState): void {
  if (state.run.time >= BOSS_TIME && !state.bossSpawned) spawnBoss(state);
}

export function resolveRunState(state: GameState, callbacks: SimulationCallbacks): void {
  if (state.player.hp <= 0) callbacks.endRun('defeat');
  else if (state.run.time >= RUN_DURATION) callbacks.endRun('victory');
}
