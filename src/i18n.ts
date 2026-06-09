export const LANGUAGES = [
  { code: 'en', label: 'English', htmlLang: 'en' },
  { code: 'zh-CN', label: '中文', htmlLang: 'zh-CN' },
  { code: 'fr', label: 'Français', htmlLang: 'fr' },
] as const;

export type LanguageCode = (typeof LANGUAGES)[number]['code'];
export type TranslationKey = keyof typeof translations.en;

type Params = Record<string, string | number>;
type TranslationValue = string | ((params: Params) => string);
type TranslationTable = Record<string, TranslationValue>;

const LANGUAGE_STORAGE_KEY = 'vector-survivor-language';
const DEFAULT_LANGUAGE: LanguageCode = 'en';

const translations = {
  en: {
    'document.title': 'Vector Survivor MVP',
    'document.canvasLabel': 'Vector Survivor game canvas',
    'game.title': 'VECTOR SURVIVOR',
    'menu.subtitle': '2-minute Canvas2D MVP',
    'menu.hint': 'WASD / Arrow keys move · Mouse aims · Hold left mouse to fire · Esc pauses',
    'menu.start': 'Start Run',
    'language.label': 'Language',
    'hud.time': 'Time',
    'hud.hp': 'HP',
    'hud.level': 'Lv',
    'hud.score': 'Score',
    'hud.graze': 'Graze',
    'hud.combo': ({ combo, nextReward }) => `Combo ${combo} →${nextReward}`,
    'hud.passives': ({ passives }) => `Passives: ${passives}`,
    'stat.runs': 'Runs',
    'stat.victories': 'Victories',
    'stat.bestScore': 'Best Score',
    'stat.vectorCore': 'Vector Core',
    'stat.time': 'Time',
    'stat.score': 'Score',
    'stat.level': 'Level',
    'stat.kills': 'Kills',
    'stat.graze': 'Graze',
    'stat.bossDefeated': 'Boss Defeated',
    'levelUp.title': 'LEVEL UP',
    'pause.title': 'Paused',
    'pause.resume': 'Resume',
    'result.title': 'Result',
    'result.victory': 'Victory',
    'result.defeat': 'Defeat',
    'result.again': 'Run Again',
    'result.menu': 'Main Menu',
    'common.yes': 'Yes',
    'common.no': 'No',
    'weapon.pulseCannon': ({ level }) => `Pulse Cannon Lv.${level}`,
    'weapon.supernovaPulse': ({ level }) => `Supernova Pulse Lv.${level}`,
    'weapon.capacitorSuffix': ' + Capacitor',
    'weapon.orbitBlade': ({ level }) => `Orbit Blade Lv.${level}`,
    'weapon.novaDrone': ({ level }) => `Nova Drone Lv.${level}`,
    'passive.magnet': 'Magnet',
    'passive.grazeReactor': 'Graze Reactor: Combo+',
    'passive.shield': 'Shield',
    'upgrade.damage.title': 'Attack +15%',
    'upgrade.damage.description': 'Increase all player weapon damage.',
    'upgrade.firerate.title': 'Fire Rate +12%',
    'upgrade.firerate.description': 'Shoot faster.',
    'upgrade.speed.title': 'Speed +10%',
    'upgrade.speed.description': 'Move faster and improve pickup radius.',
    'upgrade.repair.title': 'Emergency Repair',
    'upgrade.repair.description': 'Restore 30% of maximum HP.',
    'upgrade.evolution.title': 'Supernova Pulse',
    'upgrade.evolution.description': 'Pulse shots explode on hit.',
    'upgrade.pulse.description': 'Increase pulse damage and firing performance.',
    'upgrade.capacitor.title': 'Energy Capacitor',
    'upgrade.capacitor.description': 'Unlock Pulse Cannon evolution and boost explosions.',
    'upgrade.orbit.title': 'Orbit Blade',
    'upgrade.orbit.description.acquire': 'Acquire rotating blades that damage enemies and block bullets.',
    'upgrade.orbit.description.upgrade': 'Improve blade coverage, damage, and bullet blocking.',
    'upgrade.nova.title': 'Nova Drone',
    'upgrade.nova.description.acquire': 'Acquire an autonomous drone that fires at nearby enemies.',
    'upgrade.nova.description.upgrade': 'Improve drone damage, cadence, and targeting.',
    'upgrade.magnet.title': 'Magnet Matrix',
    'upgrade.magnet.description': 'Greatly improve XP gem pickup range.',
    'upgrade.grazeReactor.title': 'Graze Reactor',
    'upgrade.grazeReactor.description': 'Graze combos last longer, reward every 2 grazes, and accelerate Pulse cooldown.',
    'upgrade.shield.title': 'Shield Plating',
    'upgrade.shield.description': 'Increase maximum HP and restore the added armor.',
    'warning.bossInbound': 'CORE MATRIX LITE INBOUND',
    'warning.bossFiring': 'CORE MATRIX FIRING',
    'warning.bossOvercharge': 'CORE MATRIX OVERCHARGE',
    'warning.vectorSurge': 'VECTOR SURGE INCOMING',
  },
  'zh-CN': {
    'document.title': '矢量幸存者 MVP',
    'document.canvasLabel': '矢量幸存者游戏画布',
    'game.title': '矢量幸存者',
    'menu.subtitle': '2 分钟 Canvas2D MVP',
    'menu.hint': 'WASD / 方向键移动 · 鼠标瞄准 · 按住鼠标左键射击 · Esc 暂停',
    'menu.start': '开始一局',
    'language.label': '语言',
    'hud.time': '时间',
    'hud.hp': '生命',
    'hud.level': '等级',
    'hud.score': '分数',
    'hud.graze': '擦弹',
    'hud.combo': ({ combo, nextReward }) => `连击 ${combo} →${nextReward}`,
    'hud.passives': ({ passives }) => `被动：${passives}`,
    'stat.runs': '局数',
    'stat.victories': '胜利',
    'stat.bestScore': '最高分',
    'stat.vectorCore': '矢量核心',
    'stat.time': '时间',
    'stat.score': '分数',
    'stat.level': '等级',
    'stat.kills': '击杀',
    'stat.graze': '擦弹',
    'stat.bossDefeated': '击败 Boss',
    'levelUp.title': '升级',
    'pause.title': '已暂停',
    'pause.resume': '继续',
    'result.title': '结果',
    'result.victory': '胜利',
    'result.defeat': '失败',
    'result.again': '再来一局',
    'result.menu': '主菜单',
    'common.yes': '是',
    'common.no': '否',
    'weapon.pulseCannon': ({ level }) => `脉冲炮 Lv.${level}`,
    'weapon.supernovaPulse': ({ level }) => `超新星脉冲 Lv.${level}`,
    'weapon.capacitorSuffix': ' + 电容器',
    'weapon.orbitBlade': ({ level }) => `轨道刃 Lv.${level}`,
    'weapon.novaDrone': ({ level }) => `新星无人机 Lv.${level}`,
    'passive.magnet': '磁力',
    'passive.grazeReactor': '擦弹反应堆：连击+',
    'passive.shield': '护盾',
    'upgrade.damage.title': '攻击 +15%',
    'upgrade.damage.description': '提升所有玩家武器伤害。',
    'upgrade.firerate.title': '射速 +12%',
    'upgrade.firerate.description': '更快射击。',
    'upgrade.speed.title': '速度 +10%',
    'upgrade.speed.description': '移动更快，并提升拾取范围。',
    'upgrade.repair.title': '紧急修复',
    'upgrade.repair.description': '恢复最大生命值的 30%。',
    'upgrade.evolution.title': '超新星脉冲',
    'upgrade.evolution.description': '脉冲弹命中时产生爆炸。',
    'upgrade.pulse.description': '提升脉冲伤害和射击性能。',
    'upgrade.capacitor.title': '能量电容器',
    'upgrade.capacitor.description': '解锁脉冲炮进化，并增强爆炸效果。',
    'upgrade.orbit.title': '轨道刃',
    'upgrade.orbit.description.acquire': '获得旋转刀刃，伤害敌人并阻挡子弹。',
    'upgrade.orbit.description.upgrade': '提升刀刃覆盖、伤害和挡弹能力。',
    'upgrade.nova.title': '新星无人机',
    'upgrade.nova.description.acquire': '获得自动攻击附近敌人的自主无人机。',
    'upgrade.nova.description.upgrade': '提升无人机伤害、节奏和索敌能力。',
    'upgrade.magnet.title': '磁力矩阵',
    'upgrade.magnet.description': '大幅提升经验宝石拾取范围。',
    'upgrade.grazeReactor.title': '擦弹反应堆',
    'upgrade.grazeReactor.description': '擦弹连击持续更久，每 2 次擦弹奖励一次，并加速脉冲冷却。',
    'upgrade.shield.title': '护盾装甲',
    'upgrade.shield.description': '提高最大生命值并恢复新增护甲。',
    'warning.bossInbound': '核心矩阵 Lite 来袭',
    'warning.bossFiring': '核心矩阵开火',
    'warning.bossOvercharge': '核心矩阵过载',
    'warning.vectorSurge': '矢量潮汐来袭',
  },
  fr: {
    'document.title': 'Vector Survivor MVP',
    'document.canvasLabel': 'Zone de jeu Vector Survivor',
    'game.title': 'VECTOR SURVIVOR',
    'menu.subtitle': 'MVP Canvas2D de 2 minutes',
    'menu.hint': 'ZQSD / flèches pour bouger · Souris pour viser · Clic gauche maintenu pour tirer · Échap pour pause',
    'menu.start': 'Lancer une partie',
    'language.label': 'Langue',
    'hud.time': 'Temps',
    'hud.hp': 'PV',
    'hud.level': 'Niv.',
    'hud.score': 'Score',
    'hud.graze': 'Frôlé',
    'hud.combo': ({ combo, nextReward }) => `Combo ${combo} →${nextReward}`,
    'hud.passives': ({ passives }) => `Passifs : ${passives}`,
    'stat.runs': 'Parties',
    'stat.victories': 'Victoires',
    'stat.bestScore': 'Meilleur score',
    'stat.vectorCore': 'Cœurs vectoriels',
    'stat.time': 'Temps',
    'stat.score': 'Score',
    'stat.level': 'Niveau',
    'stat.kills': 'Éliminations',
    'stat.graze': 'Frôlés',
    'stat.bossDefeated': 'Boss vaincu',
    'levelUp.title': 'NIVEAU SUPÉRIEUR',
    'pause.title': 'Pause',
    'pause.resume': 'Reprendre',
    'result.title': 'Résultat',
    'result.victory': 'Victoire',
    'result.defeat': 'Défaite',
    'result.again': 'Rejouer',
    'result.menu': 'Menu principal',
    'common.yes': 'Oui',
    'common.no': 'Non',
    'weapon.pulseCannon': ({ level }) => `Canon à impulsions Niv.${level}`,
    'weapon.supernovaPulse': ({ level }) => `Impulsion supernova Niv.${level}`,
    'weapon.capacitorSuffix': ' + Condensateur',
    'weapon.orbitBlade': ({ level }) => `Lame orbitale Niv.${level}`,
    'weapon.novaDrone': ({ level }) => `Drone nova Niv.${level}`,
    'passive.magnet': 'Aimant',
    'passive.grazeReactor': 'Réacteur de frôlement : Combo+',
    'passive.shield': 'Bouclier',
    'upgrade.damage.title': 'Attaque +15 %',
    'upgrade.damage.description': 'Augmente les dégâts de toutes les armes du joueur.',
    'upgrade.firerate.title': 'Cadence +12 %',
    'upgrade.firerate.description': 'Tire plus vite.',
    'upgrade.speed.title': 'Vitesse +10 %',
    'upgrade.speed.description': 'Se déplacer plus vite et améliorer le rayon de ramassage.',
    'upgrade.repair.title': 'Réparation d’urgence',
    'upgrade.repair.description': 'Restaure 30 % des PV maximum.',
    'upgrade.evolution.title': 'Impulsion supernova',
    'upgrade.evolution.description': 'Les tirs à impulsions explosent à l’impact.',
    'upgrade.pulse.description': 'Augmente les dégâts et les performances du canon à impulsions.',
    'upgrade.capacitor.title': 'Condensateur d’énergie',
    'upgrade.capacitor.description': 'Déverrouille l’évolution du canon à impulsions et renforce les explosions.',
    'upgrade.orbit.title': 'Lame orbitale',
    'upgrade.orbit.description.acquire': 'Obtient des lames rotatives qui blessent les ennemis et bloquent les balles.',
    'upgrade.orbit.description.upgrade': 'Améliore la couverture, les dégâts et le blocage des balles.',
    'upgrade.nova.title': 'Drone nova',
    'upgrade.nova.description.acquire': 'Obtient un drone autonome qui tire sur les ennemis proches.',
    'upgrade.nova.description.upgrade': 'Améliore les dégâts, la cadence et le ciblage du drone.',
    'upgrade.magnet.title': 'Matrice magnétique',
    'upgrade.magnet.description': 'Améliore fortement le rayon de ramassage des gemmes XP.',
    'upgrade.grazeReactor.title': 'Réacteur de frôlement',
    'upgrade.grazeReactor.description': 'Les combos de frôlement durent plus longtemps, récompensent tous les 2 frôlements et accélèrent le rechargement.',
    'upgrade.shield.title': 'Blindage bouclier',
    'upgrade.shield.description': 'Augmente les PV maximum et restaure l’armure ajoutée.',
    'warning.bossInbound': 'CORE MATRIX LITE ARRIVE',
    'warning.bossFiring': 'CORE MATRIX TIRE',
    'warning.bossOvercharge': 'CORE MATRIX EN SURCHARGE',
    'warning.vectorSurge': 'AFFLUX VECTORIEL IMMINENT',
  },
} satisfies Record<LanguageCode, TranslationTable>;

let activeLanguage: LanguageCode = loadLanguage();

export function getLanguage(): LanguageCode {
  return activeLanguage;
}

export function setLanguage(language: LanguageCode): void {
  activeLanguage = language;
  saveLanguage(language);
}

export function loadLanguage(): LanguageCode {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return isLanguageCode(saved) ? saved : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

export function saveLanguage(language: LanguageCode): void {
  localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
}

export function t(key: TranslationKey, params: Params = {}): string {
  const value = translations[activeLanguage][key] ?? translations[DEFAULT_LANGUAGE][key];
  return typeof value === 'function' ? value(params) : value;
}

export function languageMeta(language: LanguageCode) {
  return LANGUAGES.find((item) => item.code === language) ?? LANGUAGES[0];
}

function isLanguageCode(value: string | null): value is LanguageCode {
  return LANGUAGES.some((language) => language.code === value);
}
