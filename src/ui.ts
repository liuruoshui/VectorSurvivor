import { RUN_DURATION } from './constants';
import { LANGUAGES, getLanguage, languageMeta, setLanguage, t, type TranslationKey } from './i18n';
import { formatTime } from './math';
import { PERMANENT_TALENTS, PERMANENT_TALENT_IDS, SECONDARY_UNLOCKS, SHIPS, SECONDARY_WEAPON_IDS, SHIP_IDS, canAfford, isSecondaryUnlocked, isShipUnlocked, purchaseTalent, selectShip, talentPurchaseStatus, unlockSecondary, unlockShip } from './metaProgression';
import { saveMeta } from './persistence';
import type { GameMode, GameState, MetaStats, PermanentTalentId, SecondaryWeaponId, ShipId, Upgrade } from './types';

export type UiCallbacks = {
  start: () => void;
  resume: () => void;
  again: () => void;
  menu: () => void;
};

export type UiController = ReturnType<typeof createUi>;

type UiElements = {
  canvas: HTMLElement;
  gameTitle: HTMLElement;
  menuSubtitle: HTMLElement;
  menuHint: HTMLElement;
  menuLanguageLabel: HTMLElement;
  pauseLanguageLabel: HTMLElement;
  resultLanguageLabel: HTMLElement;
  menuLanguage: HTMLElement;
  pauseLanguage: HTMLElement;
  resultLanguage: HTMLElement;
  menu: HTMLElement;
  menuStats: HTMLElement;
  metaTitle: HTMLElement;
  metaCore: HTMLElement;
  metaShipsTitle: HTMLElement;
  metaShips: HTMLElement;
  metaSecondariesTitle: HTMLElement;
  metaSecondaries: HTMLElement;
  metaTalentsTitle: HTMLElement;
  metaTalents: HTMLElement;
  hud: HTMLElement;
  levelUp: HTMLElement;
  levelUpTitle: HTMLElement;
  upgradeOptions: HTMLElement;
  pause: HTMLElement;
  pauseTitle: HTMLElement;
  result: HTMLElement;
  resultTitle: HTMLElement;
  resultStats: HTMLElement;
  bossWarning: HTMLElement;
  startButton: HTMLElement;
  resumeButton: HTMLElement;
  againButton: HTMLElement;
  menuButton: HTMLElement;
  hudTimeLabel: HTMLElement;
  hudHpLabel: HTMLElement;
  hudLevelLabel: HTMLElement;
  hudScoreLabel: HTMLElement;
  hudGrazeLabel: HTMLElement;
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
    canvas: getEl('game-canvas'),
    gameTitle: getEl('game-title'),
    menuSubtitle: getEl('menu-subtitle'),
    menuHint: getEl('menu-hint'),
    menuLanguageLabel: getEl('menu-language-label'),
    pauseLanguageLabel: getEl('pause-language-label'),
    resultLanguageLabel: getEl('result-language-label'),
    menuLanguage: getEl('menu-language'),
    pauseLanguage: getEl('pause-language'),
    resultLanguage: getEl('result-language'),
    menu: getEl('menu'),
    menuStats: getEl('menu-stats'),
    metaTitle: getEl('meta-title'),
    metaCore: getEl('meta-core'),
    metaShipsTitle: getEl('meta-ships-title'),
    metaShips: getEl('meta-ships'),
    metaSecondariesTitle: getEl('meta-secondaries-title'),
    metaSecondaries: getEl('meta-secondaries'),
    metaTalentsTitle: getEl('meta-talents-title'),
    metaTalents: getEl('meta-talents'),
    hud: getEl('hud'),
    levelUp: getEl('level-up'),
    levelUpTitle: getEl('level-up-title'),
    upgradeOptions: getEl('upgrade-options'),
    pause: getEl('pause'),
    pauseTitle: getEl('pause-title'),
    result: getEl('result'),
    resultTitle: getEl('result-title'),
    resultStats: getEl('result-stats'),
    bossWarning: getEl('boss-warning'),
    startButton: getEl('start-button'),
    resumeButton: getEl('resume-button'),
    againButton: getEl('again-button'),
    menuButton: getEl('menu-button'),
    hudTimeLabel: getEl('hud-time-label'),
    hudHpLabel: getEl('hud-hp-label'),
    hudLevelLabel: getEl('hud-level-label'),
    hudScoreLabel: getEl('hud-score-label'),
    hudGrazeLabel: getEl('hud-graze-label'),
    hudTime: getEl('hud-time'),
    hudHp: getEl('hud-hp'),
    hudLevel: getEl('hud-level'),
    hudXp: getEl('hud-xp'),
    hudScore: getEl('hud-score'),
    hudGraze: getEl('hud-graze'),
    hudCombo: getEl('hud-combo'),
    hudWeapon: getEl('hud-weapon'),
  };

  let currentMode: GameMode = 'menu';
  let latestMeta: MetaStats | undefined;
  let latestUpgrades: Upgrade[] = [];
  let latestUpgradeSelect: ((upgrade: Upgrade) => void) | undefined;
  let latestResult: { state: GameState; outcome: 'victory' | 'defeat' } | undefined;
  let latestHudState: GameState | undefined;

  elements.startButton.addEventListener('click', callbacks.start);
  elements.resumeButton.addEventListener('click', callbacks.resume);
  elements.againButton.addEventListener('click', callbacks.again);
  elements.menuButton.addEventListener('click', callbacks.menu);

  setupLanguageSelectors(elements, refreshLocalizedText);
  refreshLocalizedText();

  return {
    setMode(mode: GameMode) {
      currentMode = mode;
      elements.menu.classList.toggle('hidden', mode !== 'menu');
      elements.hud.classList.toggle('hidden', mode === 'menu');
      elements.levelUp.classList.toggle('hidden', mode !== 'levelUp');
      elements.pause.classList.toggle('hidden', mode !== 'paused');
      elements.result.classList.toggle('hidden', mode !== 'victory' && mode !== 'defeat');
      refreshLocalizedText();
    },
    showMenuStats(meta: MetaStats) {
      latestMeta = meta;
      renderMenuStats();
      renderMetaPanel();
    },
    showUpgradeOptions(upgrades: Upgrade[], onSelect: (upgrade: Upgrade) => void) {
      latestUpgrades = upgrades;
      latestUpgradeSelect = onSelect;
      renderUpgradeOptions();
    },
    showResult(state: GameState, outcome: 'victory' | 'defeat') {
      latestResult = { state, outcome };
      renderResult();
    },
    updateHud(state: GameState) {
      latestHudState = state;
      renderHud(state);
    },
  };

  function refreshLocalizedText(): void {
    const meta = languageMeta(getLanguage());
    document.documentElement.lang = meta.htmlLang;
    document.title = t('document.title');
    elements.canvas.setAttribute('aria-label', t('document.canvasLabel'));

    elements.gameTitle.textContent = t('game.title');
    elements.menuSubtitle.textContent = t('menu.subtitle');
    elements.menuHint.textContent = t('menu.hint');
    elements.menuLanguageLabel.textContent = t('language.label');
    elements.pauseLanguageLabel.textContent = t('language.label');
    elements.resultLanguageLabel.textContent = t('language.label');
    elements.startButton.textContent = t('menu.start');
    elements.levelUpTitle.textContent = t('levelUp.title');
    elements.pauseTitle.textContent = t('pause.title');
    elements.resumeButton.textContent = t('pause.resume');
    elements.againButton.textContent = t('result.again');
    elements.menuButton.textContent = t('result.menu');
    elements.hudTimeLabel.textContent = t('hud.time');
    elements.hudHpLabel.textContent = t('hud.hp');
    elements.hudLevelLabel.textContent = t('hud.level');
    elements.hudScoreLabel.textContent = t('hud.score');
    elements.hudGrazeLabel.textContent = t('hud.graze');
    elements.metaTitle.textContent = t('meta.title');
    elements.metaShipsTitle.textContent = t('meta.ships');
    elements.metaSecondariesTitle.textContent = t('meta.secondaries');
    elements.metaTalentsTitle.textContent = t('talent.title');

    syncLanguageSelectors(elements);
    if (latestMeta) {
      renderMenuStats();
      renderMetaPanel();
    }
    if (latestUpgrades.length > 0 && latestUpgradeSelect) renderUpgradeOptions();
    if (latestResult) renderResult();
    if (latestHudState && currentMode !== 'menu') renderHud(latestHudState);
  }

  function renderMenuStats(): void {
    if (!latestMeta) return;
    elements.menuStats.innerHTML = statsHtml([
      [t('stat.runs'), latestMeta.runs],
      [t('stat.victories'), latestMeta.victories],
      [t('stat.bestScore'), latestMeta.bestScore],
      [t('stat.vectorCore'), latestMeta.vectorCore],
    ]);
  }

  function renderMetaPanel(): void {
    if (!latestMeta) return;
    elements.metaCore.textContent = `${t('stat.vectorCore')}: ${latestMeta.vectorCore}`;
    renderShipCards();
    renderSecondaryCards();
    renderTalentCards();
  }

  function renderShipCards(): void {
    if (!latestMeta) return;
    elements.metaShips.innerHTML = '';
    for (const shipId of SHIP_IDS) {
      const ship = SHIPS[shipId];
      const unlocked = isShipUnlocked(latestMeta, shipId);
      const selected = latestMeta.selectedShip === shipId;
      const affordable = canAfford(latestMeta, ship.cost);
      const card = document.createElement('div');
      card.className = `meta-card${selected ? ' selected' : ''}`;
      const button = document.createElement('button');
      button.type = 'button';
      button.disabled = selected || (!unlocked && !affordable);
      button.textContent = selected ? t('meta.selected') : unlocked ? t('meta.select') : affordable ? `${t('meta.unlock')} ${ship.cost}` : t('meta.notEnough');
      button.addEventListener('click', () => handleShipAction(shipId));
      card.innerHTML = `<h4>${t(ship.nameKey as TranslationKey)}</h4><p>${t(ship.descriptionKey as TranslationKey)}</p><div class="meta-stats">${t('meta.hp')}: ${ship.maxHp} · ${t('meta.speed')}: ${ship.speed}</div><div class="meta-status">${unlocked ? t('meta.unlocked') : `${t('meta.locked')} · ${t('meta.cost')}: ${ship.cost}`}</div>`;
      card.append(button);
      elements.metaShips.append(card);
    }
  }

  function renderSecondaryCards(): void {
    if (!latestMeta) return;
    elements.metaSecondaries.innerHTML = '';
    for (const secondaryId of SECONDARY_WEAPON_IDS) {
      const secondary = SECONDARY_UNLOCKS[secondaryId];
      const unlocked = isSecondaryUnlocked(latestMeta, secondaryId);
      const affordable = canAfford(latestMeta, secondary.cost);
      const card = document.createElement('div');
      card.className = 'meta-card';
      const button = document.createElement('button');
      button.type = 'button';
      button.disabled = unlocked || !affordable;
      button.textContent = unlocked ? t('meta.unlocked') : affordable ? `${t('meta.unlock')} ${secondary.cost}` : t('meta.notEnough');
      button.addEventListener('click', () => handleSecondaryUnlock(secondaryId));
      card.innerHTML = `<h4>${t(secondary.nameKey as TranslationKey)}</h4><p>${t(secondary.descriptionKey as TranslationKey)}</p><div class="meta-status">${unlocked ? t('meta.unlocked') : `${t('meta.locked')} · ${t('meta.cost')}: ${secondary.cost}`}</div>`;
      card.append(button);
      elements.metaSecondaries.append(card);
    }
  }

  function renderTalentCards(): void {
    if (!latestMeta) return;
    elements.metaTalents.innerHTML = '';
    for (const talentId of PERMANENT_TALENT_IDS) {
      const talent = PERMANENT_TALENTS[talentId];
      const status = talentPurchaseStatus(latestMeta, talentId);
      const card = document.createElement('div');
      card.className = `meta-card talent-card ${status}`;
      const button = document.createElement('button');
      button.type = 'button';
      button.disabled = status !== 'available';
      button.textContent = talentButtonText(status, talent.cost);
      button.addEventListener('click', () => handleTalentPurchase(talentId));
      const prerequisiteText = talent.prerequisites.length > 0 ? `<div class="meta-status">${t('talent.requires')}: ${talent.prerequisites.map((id) => t(PERMANENT_TALENTS[id].nameKey as TranslationKey)).join(', ')}</div>` : '';
      card.innerHTML = `<h4>${t(talent.nameKey as TranslationKey)}</h4><p>${t(talent.descriptionKey as TranslationKey)}</p><div class="meta-status">${t('meta.cost')}: ${talent.cost}</div>${prerequisiteText}<div class="meta-status">${talentStatusText(status)}</div>`;
      card.append(button);
      elements.metaTalents.append(card);
    }
  }

  function handleShipAction(shipId: ShipId): void {
    if (!latestMeta) return;
    if (!isShipUnlocked(latestMeta, shipId)) unlockShip(latestMeta, shipId);
    else selectShip(latestMeta, shipId);
    saveMeta(latestMeta);
    renderMenuStats();
    renderMetaPanel();
  }

  function handleSecondaryUnlock(secondaryId: SecondaryWeaponId): void {
    if (!latestMeta) return;
    unlockSecondary(latestMeta, secondaryId);
    saveMeta(latestMeta);
    renderMenuStats();
    renderMetaPanel();
  }

  function handleTalentPurchase(talentId: PermanentTalentId): void {
    if (!latestMeta) return;
    if (!purchaseTalent(latestMeta, talentId)) {
      renderMetaPanel();
      return;
    }
    saveMeta(latestMeta);
    renderMenuStats();
    renderMetaPanel();
  }

  function renderUpgradeOptions(): void {
    if (!latestUpgradeSelect) return;
    elements.upgradeOptions.innerHTML = '';
    for (const upgrade of latestUpgrades) {
      const card = document.createElement('button');
      const text = upgradeText(upgrade);
      card.className = 'card';
      card.innerHTML = `<h2>${text.title}</h2><p>${text.description}</p>`;
      card.addEventListener('click', () => latestUpgradeSelect?.(upgrade));
      elements.upgradeOptions.append(card);
    }
  }

  function renderResult(): void {
    if (!latestResult) return;
    const { state, outcome } = latestResult;
    elements.resultTitle.textContent = outcome === 'victory' ? t('result.victory') : t('result.defeat');
    elements.resultStats.innerHTML = statsHtml([
      [t('stat.time'), formatTime(state.run.time)],
      [t('stat.score'), state.run.score],
      [t('stat.level'), state.run.level],
      [t('stat.kills'), state.run.kills],
      [t('stat.graze'), state.run.graze],
      [t('stat.bossDefeated'), state.run.bossDefeated ? t('common.yes') : t('common.no')],
      [t('stat.vectorCore'), `+${state.run.vectorCoreEarned}`],
      [t('stat.bestScore'), state.meta.bestScore],
    ]);
  }

  function renderHud(state: GameState): void {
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
      elements.hudCombo.innerHTML = `<strong style="color:${comboColor}">${t('hud.combo', { combo, nextReward })}</strong>`;
    } else {
      elements.hudCombo.style.display = 'none';
    }
    elements.hudWeapon.textContent = weaponText(state);
    elements.bossWarning.textContent = state.warningKey ? t(`warning.${state.warningKey}` as TranslationKey) : '';
    elements.bossWarning.classList.toggle('hidden', state.bossWarningTimer <= 0 || !state.warningKey);
  }
}

function setupLanguageSelectors(elements: UiElements, onChange: () => void): void {
  for (const dropdown of [elements.menuLanguage, elements.pauseLanguage, elements.resultLanguage]) {
    const trigger = dropdown.querySelector<HTMLButtonElement>('.lang-dropdown-trigger');
    const menu = dropdown.querySelector<HTMLElement>('.lang-dropdown-menu');
    if (!trigger || !menu) throw new Error(`Invalid language dropdown #${dropdown.id}`);

    menu.innerHTML = '';
    trigger.addEventListener('click', (event) => {
      event.stopPropagation();
      const wasOpen = dropdown.classList.contains('open');
      closeLanguageDropdowns(elements);
      dropdown.classList.toggle('open', !wasOpen);
      trigger.setAttribute('aria-expanded', String(!wasOpen));
    });

    for (const language of LANGUAGES) {
      const option = document.createElement('button');
      option.className = 'lang-dropdown-option';
      option.type = 'button';
      option.dataset.language = language.code;
      option.textContent = language.label;
      option.addEventListener('click', () => {
        setLanguage(language.code);
        closeLanguageDropdowns(elements);
        onChange();
      });
      menu.append(option);
    }
  }
  window.addEventListener('click', () => closeLanguageDropdowns(elements));
  syncLanguageSelectors(elements);
}

function syncLanguageSelectors(elements: UiElements): void {
  const current = getLanguage();
  const currentLabel = languageMeta(current).label;
  for (const dropdown of [elements.menuLanguage, elements.pauseLanguage, elements.resultLanguage]) {
    const trigger = dropdown.querySelector<HTMLButtonElement>('.lang-dropdown-trigger');
    if (trigger) {
      trigger.textContent = currentLabel;
      trigger.setAttribute('aria-haspopup', 'listbox');
      trigger.setAttribute('aria-expanded', String(dropdown.classList.contains('open')));
    }
    for (const option of dropdown.querySelectorAll<HTMLButtonElement>('.lang-dropdown-option')) {
      option.classList.toggle('active', option.dataset.language === current);
      option.setAttribute('aria-selected', String(option.dataset.language === current));
    }
  }
}

function closeLanguageDropdowns(elements: UiElements): void {
  for (const dropdown of [elements.menuLanguage, elements.pauseLanguage, elements.resultLanguage]) {
    dropdown.classList.remove('open');
    dropdown.querySelector<HTMLButtonElement>('.lang-dropdown-trigger')?.setAttribute('aria-expanded', 'false');
  }
}

function talentButtonText(status: ReturnType<typeof talentPurchaseStatus>, cost: number): string {
  if (status === 'purchased') return t('talent.purchased');
  if (status === 'available') return `${t('talent.purchase')} ${cost}`;
  if (status === 'notEnoughCore') return t('meta.notEnough');
  return t('talent.prerequisiteMissing');
}

function talentStatusText(status: ReturnType<typeof talentPurchaseStatus>): string {
  if (status === 'purchased') return t('talent.purchased');
  if (status === 'available') return t('talent.available');
  if (status === 'notEnoughCore') return t('meta.notEnough');
  return t('talent.prerequisiteMissing');
}

function upgradeText(upgrade: Upgrade): { title: string; description: string } {
  if (upgrade.kind === 'pulse') return { title: t('weapon.pulseCannon', { level: upgrade.level ?? 1 }), description: t('upgrade.pulse.description') };
  if (upgrade.kind === 'orbit') return { title: upgrade.owned ? t('weapon.orbitBlade', { level: upgrade.level ?? 1 }) : t('upgrade.orbit.title'), description: t(upgrade.owned ? 'upgrade.orbit.description.upgrade' : 'upgrade.orbit.description.acquire') };
  if (upgrade.kind === 'nova') return { title: upgrade.owned ? t('weapon.novaDrone', { level: upgrade.level ?? 1 }) : t('upgrade.nova.title'), description: t(upgrade.owned ? 'upgrade.nova.description.upgrade' : 'upgrade.nova.description.acquire') };
  const titleKey = `upgrade.${upgrade.kind}.title` as TranslationKey;
  const descriptionKey = `upgrade.${upgrade.kind}.description` as TranslationKey;
  return { title: t(titleKey), description: t(descriptionKey) };
}

function weaponText(state: GameState): string {
  const primary = `${t(state.weapon.evolved ? 'weapon.supernovaPulse' : 'weapon.pulseCannon', { level: state.weapon.level })}${state.weapon.capacitor ? t('weapon.capacitorSuffix') : ''}`;
  const secondary = [];
  if (state.orbitBlade.owned) secondary.push(t('weapon.orbitBlade', { level: state.orbitBlade.level }));
  if (state.novaDrone.owned) secondary.push(t('weapon.novaDrone', { level: state.novaDrone.level }));
  const passives = [];
  if (state.passives.magnetMatrix) passives.push(t('passive.magnet'));
  if (state.passives.grazeReactor) passives.push(t('passive.grazeReactor'));
  if (state.passives.shieldPlating) passives.push(t('passive.shield'));
  return [primary, ...secondary, passives.length > 0 ? t('hud.passives', { passives: passives.join(', ') }) : ''].filter(Boolean).join(' | ');
}

function getEl(id: string): HTMLElement {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing element #${id}`);
  return el;
}

function statsHtml(rows: Array<[string, string | number]>): string {
  return rows.map(([label, value]) => `<div class="stat"><strong>${label}</strong><br>${value}</div>`).join('');
}
