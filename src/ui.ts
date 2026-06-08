import { RUN_DURATION } from './constants';
import { formatTime } from './math';
import type { GameMode, GameState, MetaStats, Upgrade } from './types';

export type UiCallbacks = {
  start: () => void;
  resume: () => void;
  again: () => void;
  menu: () => void;
};

export type UiController = ReturnType<typeof createUi>;

type UiElements = {
  menu: HTMLElement;
  menuStats: HTMLElement;
  hud: HTMLElement;
  levelUp: HTMLElement;
  upgradeOptions: HTMLElement;
  pause: HTMLElement;
  result: HTMLElement;
  resultTitle: HTMLElement;
  resultStats: HTMLElement;
  bossWarning: HTMLElement;
  startButton: HTMLElement;
  resumeButton: HTMLElement;
  againButton: HTMLElement;
  menuButton: HTMLElement;
  hudTime: HTMLElement;
  hudHp: HTMLElement;
  hudLevel: HTMLElement;
  hudXp: HTMLElement;
  hudScore: HTMLElement;
  hudGraze: HTMLElement;
  hudCombo: HTMLElement;
  hudWeapon: HTMLElement;
};

export function createUi(callbacks: UiCallbacks) {
  const elements: UiElements = {
    menu: getEl('menu'),
    menuStats: getEl('menu-stats'),
    hud: getEl('hud'),
    levelUp: getEl('level-up'),
    upgradeOptions: getEl('upgrade-options'),
    pause: getEl('pause'),
    result: getEl('result'),
    resultTitle: getEl('result-title'),
    resultStats: getEl('result-stats'),
    bossWarning: getEl('boss-warning'),
    startButton: getEl('start-button'),
    resumeButton: getEl('resume-button'),
    againButton: getEl('again-button'),
    menuButton: getEl('menu-button'),
    hudTime: getEl('hud-time'),
    hudHp: getEl('hud-hp'),
    hudLevel: getEl('hud-level'),
    hudXp: getEl('hud-xp'),
    hudScore: getEl('hud-score'),
    hudGraze: getEl('hud-graze'),
    hudCombo: getEl('hud-combo'),
    hudWeapon: getEl('hud-weapon'),
  };

  elements.startButton.addEventListener('click', callbacks.start);
  elements.resumeButton.addEventListener('click', callbacks.resume);
  elements.againButton.addEventListener('click', callbacks.again);
  elements.menuButton.addEventListener('click', callbacks.menu);

  return {
    setMode(mode: GameMode) {
      elements.menu.classList.toggle('hidden', mode !== 'menu');
      elements.hud.classList.toggle('hidden', mode === 'menu');
      elements.levelUp.classList.toggle('hidden', mode !== 'levelUp');
      elements.pause.classList.toggle('hidden', mode !== 'paused');
      elements.result.classList.toggle('hidden', mode !== 'victory' && mode !== 'defeat');
    },
    showMenuStats(meta: MetaStats) {
      elements.menuStats.innerHTML = statsHtml([
        ['Runs', meta.runs],
        ['Victories', meta.victories],
        ['Best Score', meta.bestScore],
        ['Vector Core', meta.vectorCore],
      ]);
    },
    showUpgradeOptions(upgrades: Upgrade[], onSelect: (upgrade: Upgrade) => void) {
      elements.upgradeOptions.innerHTML = '';
      for (const upgrade of upgrades) {
        const card = document.createElement('button');
        card.className = 'card';
        card.innerHTML = `<h2>${upgrade.title}</h2><p>${upgrade.description}</p>`;
        card.addEventListener('click', () => onSelect(upgrade));
        elements.upgradeOptions.append(card);
      }
    },
    showResult(state: GameState, outcome: 'victory' | 'defeat') {
      elements.resultTitle.textContent = outcome === 'victory' ? 'Victory' : 'Defeat';
      elements.resultStats.innerHTML = statsHtml([
        ['Time', formatTime(state.run.time)],
        ['Score', state.run.score],
        ['Level', state.run.level],
        ['Kills', state.run.kills],
        ['Graze', state.run.graze],
        ['Boss Defeated', state.run.bossDefeated ? 'Yes' : 'No'],
        ['Vector Core', `+${state.run.vectorCoreEarned}`],
        ['Best Score', state.meta.bestScore],
      ]);
    },
    updateHud(state: GameState) {
      elements.hudTime.textContent = formatTime(Math.max(0, RUN_DURATION - state.run.time));
      elements.hudHp.textContent = `${Math.ceil(state.player.hp)}/${state.player.maxHp}`;
      elements.hudLevel.textContent = String(state.run.level);
      elements.hudXp.textContent = `${Math.floor(state.run.xp)}/${state.run.nextXp}`;
      elements.hudScore.textContent = String(Math.floor(state.run.score));
      elements.hudGraze.textContent = String(state.run.graze);
      const combo = state.run.grazeCombo;
      if (combo > 1 && state.run.grazeComboTimer > 0) {
        elements.hudCombo.style.display = 'inline';
        const rewardStep = state.passives.grazeReactor ? 2 : 3;
        const nextReward = (Math.floor(combo / rewardStep) + 1) * rewardStep;
        const flash = state.run.grazeComboFlashTimer > 0 && state.run.grazeComboFlashTimer % 0.25 < 0.12;
        const comboColor = state.passives.grazeReactor ? (flash ? '#44ffdd' : '#22ccaa') : (flash ? '#ffd700' : '#ffaa00');
        elements.hudCombo.innerHTML = `Combo <strong style="color:${comboColor}">${combo}</strong> <span style="font-size:0.7em">→${nextReward}</span>`;
      } else {
        elements.hudCombo.style.display = 'none';
      }
      elements.hudWeapon.textContent = weaponText(state);
      elements.bossWarning.textContent = state.warningText;
      elements.bossWarning.classList.toggle('hidden', state.bossWarningTimer <= 0);
    },
  };
}

function weaponText(state: GameState): string {
  const primary = `${state.weapon.evolved ? 'Supernova Pulse' : 'Pulse Cannon'} Lv.${state.weapon.level}${state.weapon.capacitor ? ' + Capacitor' : ''}`;
  const secondary = [];
  if (state.orbitBlade.owned) secondary.push(`Orbit Blade Lv.${state.orbitBlade.level}`);
  if (state.novaDrone.owned) secondary.push(`Nova Drone Lv.${state.novaDrone.level}`);
  const passives = [];
  if (state.passives.magnetMatrix) passives.push('Magnet');
  if (state.passives.grazeReactor) passives.push('Graze Reactor: Combo+');
  if (state.passives.shieldPlating) passives.push('Shield');
  return [primary, ...secondary, passives.length > 0 ? `Passives: ${passives.join(', ')}` : ''].filter(Boolean).join(' | ');
}

function getEl(id: string): HTMLElement {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing element #${id}`);
  return el;
}

function statsHtml(rows: Array<[string, string | number]>): string {
  return rows.map(([label, value]) => `<div class="stat"><strong>${label}</strong><br>${value}</div>`).join('');
}
