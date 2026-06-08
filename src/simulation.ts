import type { Enemy, GameState } from './types';
import type { InputState } from './input';
import { circleHit } from './math';
import { updatePlayer, damagePlayer } from './playerSystem';
import { updateWeapon, updateOrbitBlade, updateNovaDrone } from './weaponSystem';
import { updateSpawning, updateRegularEnemy } from './enemySystem';
import { updateBoss } from './bossSystem';
import { updateBullets } from './bulletSystem';
import { updateGems } from './xpSystem';
import { updateGrazeCombo } from './combatSystem';
import { burst, updateParticles } from './particleSystem';
import { updateBossTiming, resolveRunState, updateRunClock } from './runSystem';

export type SimulationCallbacks = {
  levelUp: () => void;
  endRun: (outcome: 'victory' | 'defeat') => void;
};

export { burst };

export function updateSimulation(state: GameState, input: InputState, dt: number, callbacks: SimulationCallbacks): void {
  updateRunClock(state, dt);
  updatePlayer(state, input, dt);
  updateWeapon(state, input, dt);
  updateOrbitBlade(state, dt);
  updateNovaDrone(state, dt);
  updateSpawning(state, dt);
  updateEnemies(state, dt);
  updateBullets(state, dt);
  updateGrazeCombo(state, dt);
  updateGems(state, dt, callbacks);
  updateParticles(state, dt);
  updateBossTiming(state);
  resolveRunState(state, callbacks);
}

function updateEnemies(state: GameState, dt: number): void {
  for (const enemy of state.enemies) {
    if (!enemy.active) continue;
    updateEnemyByKind(state, enemy, dt);
    if (circleHit(enemy.x, enemy.y, enemy.radius, state.player.x, state.player.y, state.player.radius) && state.player.invuln <= 0) damagePlayer(state, enemy.contactDamage);
  }
}

function updateEnemyByKind(state: GameState, enemy: Enemy, dt: number): void {
  if (enemy.kind === 'boss') updateBoss(state, enemy, dt);
  else updateRegularEnemy(state, enemy, dt);
}
