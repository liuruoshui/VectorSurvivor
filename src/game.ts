import { createInput, type InputState } from './input';
import { loadMeta, saveMeta } from './persistence';
import { render, resizeCanvas } from './renderer';
import { createGameState, resetRunState } from './state';
import { burst, updateSimulation } from './simulation';
import type { GameMode, GameState, Upgrade } from './types';
import { createUi, type UiController } from './ui';
import { applyUpgradeEffect, buildUpgradeOptions } from './upgrades';

export function createGame(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  const state = createGameState(window.innerWidth, window.innerHeight);
  let ui: UiController;
  let input: InputState;

  function setMode(mode: GameMode): void {
    state.mode = mode;
    ui.setMode(mode);
  }

  function startRun(): void {
    state.meta = loadMeta();
    resetRunState(state);
    if (state.talentEffects.openingUpgrade && !state.openingUpgradeOffered) {
      state.openingUpgradeOffered = true;
      presentLevelUp();
      return;
    }
    setMode('playing');
  }

  function showMenu(): void {
    state.meta = loadMeta();
    setMode('menu');
    ui.showMenuStats(state.meta);
  }

  function presentLevelUp(): void {
    const upgrades = buildUpgradeOptions(state);
    ui.showUpgradeOptions(upgrades, applyUpgrade);
    setMode('levelUp');
  }

  function applyUpgrade(upgrade: Upgrade): void {
    applyUpgradeEffect(state, upgrade);
    if (upgrade.kind === 'evolution') burst(state, state.player.x, state.player.y, '#ffd700', 40);
    setMode('playing');
  }

  function endRun(outcome: 'victory' | 'defeat'): void {
    const baseVectorCore = state.run.score / 120 + state.run.kills * 2 + (outcome === 'victory' ? 120 : 0) + (state.run.bossDefeated ? 80 : 0);
    state.run.vectorCoreEarned = Math.floor(baseVectorCore * state.talentEffects.vectorCoreMultiplier);
    state.meta.runs += 1;
    if (outcome === 'victory') state.meta.victories += 1;
    state.meta.bestScore = Math.max(state.meta.bestScore, state.run.score);
    state.meta.vectorCore += state.run.vectorCoreEarned;
    saveMeta(state.meta);
    ui.showResult(state, outcome);
    setMode(outcome);
  }

  function frame(now: number): void {
    const dt = Math.min((now - state.lastTime) / 1000, 0.033);
    state.lastTime = now;
    if (state.mode === 'playing') updateSimulation(state, input, dt, { levelUp: presentLevelUp, endRun });
    render(ctx, state, input);
    ui.updateHud(state);
    requestAnimationFrame(frame);
  }

  ui = createUi({
    start: startRun,
    resume: () => setMode('playing'),
    again: startRun,
    menu: showMenu,
  });
  input = createInput(canvas, () => state.mode, setMode);

  function start(): void {
    resizeCanvas(canvas, ctx, state);
    showMenu();
    requestAnimationFrame(frame);
  }

  window.addEventListener('resize', () => resizeCanvas(canvas, ctx, state));

  return { start, state } satisfies { start: () => void; state: GameState };
}
