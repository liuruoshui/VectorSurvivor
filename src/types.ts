export type GameMode = 'menu' | 'playing' | 'levelUp' | 'paused' | 'victory' | 'defeat';
export type UpgradeKind = 'pulse' | 'capacitor' | 'damage' | 'speed' | 'firerate' | 'evolution' | 'orbit' | 'nova' | 'magnet' | 'grazeReactor' | 'shield' | 'repair';
export type WarningKey = 'bossInbound' | 'bossFiring' | 'bossOvercharge' | 'vectorSurge';
export type ShipId = 'sigma' | 'aegis' | 'comet';
export type SecondaryWeaponId = 'orbit' | 'nova';
export type PermanentTalentId = 'combat-adaptation' | 'firepower-boost' | 'survival-instinct' | 'resource-optimization' | 'precision-strike' | 'rapid-fire' | 'extra-choice' | 'opening-advantage';

export type Entity = { active: boolean; x: number; y: number; vx: number; vy: number; radius: number };
export type Bullet = Entity & { owner: 'player' | 'enemy'; damage: number; life: number; grazed: boolean; grazeInside: boolean; evolved: boolean };
export type EnemyKind = 'shard' | 'sniper' | 'spreader' | 'boss';
export type Enemy = Entity & { kind: EnemyKind; hp: number; maxHp: number; shootTimer: number; contactDamage: number; score: number; xp: number; boss: boolean; patternTimer: number; pattern: number };
export type Gem = Entity & { xp: number };
export type Particle = Entity & { life: number; maxLife: number; color: string };
export type Upgrade = { kind: UpgradeKind; level?: number; owned?: boolean };
export type MetaStats = { version: number; runs: number; victories: number; bestScore: number; vectorCore: number; selectedShip: ShipId; unlockedShips: ShipId[]; unlockedSecondaries: SecondaryWeaponId[]; purchasedTalents: PermanentTalentId[] };

export type TalentEffects = {
  xpMultiplier: number;
  damageMultiplier: number;
  maxHpBonus: number;
  vectorCoreMultiplier: number;
  critChance: number;
  critMultiplier: number;
  fireRateMultiplier: number;
  upgradeChoiceCount: number;
  openingUpgrade: boolean;
};

export type Player = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hitRadius: number;
  aimAngle: number;
  hp: number;
  maxHp: number;
  speed: number;
  invuln: number;
  damageMultiplier: number;
  fireRateMultiplier: number;
  pickupRadius: number;
};

export type Weapon = {
  level: number;
  cooldown: number;
  evolved: boolean;
  capacitor: boolean;
};

export type OrbitBlade = {
  owned: boolean;
  level: number;
  angle: number;
  hitCooldown: number;
};

export type NovaDrone = {
  owned: boolean;
  level: number;
  cooldown: number;
  angle: number;
  beamTimer: number;
  beamX: number;
  beamY: number;
};

export type RunPassives = {
  magnetMatrix: boolean;
  grazeReactor: boolean;
  shieldPlating: boolean;
};

export type RunStats = {
  time: number;
  score: number;
  kills: number;
  graze: number;
  grazeCombo: number;
  grazeComboTimer: number;
  grazeRewardLevel: number;
  grazeComboFlashTimer: number;
  level: number;
  xp: number;
  nextXp: number;
  bossDefeated: boolean;
  vectorCoreEarned: number;
};

export type GameState = {
  mode: GameMode;
  width: number;
  height: number;
  lastTime: number;
  spawnTimer: number;
  bossSpawned: boolean;
  bossWarningTimer: number;
  warningKey: WarningKey | '';
  meta: MetaStats;
  player: Player;
  weapon: Weapon;
  orbitBlade: OrbitBlade;
  novaDrone: NovaDrone;
  passives: RunPassives;
  run: RunStats;
  talentEffects: TalentEffects;
  openingUpgradeOffered: boolean;
  bullets: Bullet[];
  enemies: Enemy[];
  gems: Gem[];
  particles: Particle[];
};
