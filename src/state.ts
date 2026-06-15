import { createDefaultTalentEffects, deriveTalentEffects, selectedShipDefinition } from './metaProgression';
import { loadMeta } from './persistence';
import type { GameState, MetaStats, NovaDrone, OrbitBlade, Player, RunPassives, RunStats, Weapon } from './types';

export function createPlayer(width: number, height: number, meta?: MetaStats): Player {
  const ship = meta ? selectedShipDefinition(meta) : { maxHp: 100, speed: 300 };
  const talentEffects = meta ? deriveTalentEffects(meta) : createDefaultTalentEffects();
  const maxHp = ship.maxHp + talentEffects.maxHpBonus;
  return { x: width / 2, y: height / 2, vx: 0, vy: 0, radius: 16, hitRadius: 5, aimAngle: 0, hp: maxHp, maxHp, speed: ship.speed, invuln: 0, damageMultiplier: talentEffects.damageMultiplier, fireRateMultiplier: talentEffects.fireRateMultiplier, pickupRadius: 82 };
}

export function createWeapon(): Weapon {
  return { level: 1, cooldown: 0, evolved: false, capacitor: false };
}

export function createOrbitBlade(): OrbitBlade {
  return { owned: false, level: 0, angle: 0, hitCooldown: 0 };
}

export function createNovaDrone(): NovaDrone {
  return { owned: false, level: 0, cooldown: 0, angle: 0, beamTimer: 0, beamX: 0, beamY: 0 };
}

export function createRunPassives(): RunPassives {
  return { magnetMatrix: false, grazeReactor: false, shieldPlating: false };
}

export function createRunStats(): RunStats {
  return { time: 0, score: 0, kills: 0, graze: 0, grazeCombo: 0, grazeComboTimer: 0, grazeRewardLevel: 0, grazeComboFlashTimer: 0, level: 1, xp: 0, nextXp: 100, bossDefeated: false, vectorCoreEarned: 0 };
}

export function createGameState(width: number, height: number): GameState {
  const meta = loadMeta();
  const talentEffects = deriveTalentEffects(meta);
  return {
    mode: 'menu',
    width,
    height,
    lastTime: performance.now(),
    spawnTimer: 0,
    bossSpawned: false,
    bossWarningTimer: 0,
    warningKey: '',
    meta,
    player: createPlayer(width, height, meta),
    weapon: createWeapon(),
    orbitBlade: createOrbitBlade(),
    novaDrone: createNovaDrone(),
    passives: createRunPassives(),
    run: createRunStats(),
    talentEffects,
    openingUpgradeOffered: false,
    bullets: [],
    enemies: [],
    gems: [],
    particles: [],
  };
}

export function resetRunState(state: GameState): void {
  state.meta = loadMeta();
  state.talentEffects = deriveTalentEffects(state.meta);
  state.openingUpgradeOffered = false;
  Object.assign(state.player, createPlayer(state.width, state.height, state.meta));
  Object.assign(state.weapon, createWeapon());
  Object.assign(state.orbitBlade, createOrbitBlade());
  Object.assign(state.novaDrone, createNovaDrone());
  Object.assign(state.passives, createRunPassives());
  state.run = createRunStats();
  state.bullets.length = 0;
  state.enemies.length = 0;
  state.gems.length = 0;
  state.particles.length = 0;
  state.spawnTimer = 0;
  state.bossSpawned = false;
  state.bossWarningTimer = 0;
  state.warningKey = '';
}
