export interface EmojiSpec {
  id: string;
  emoji: string;
  label: string;
  faceTint: string;
  ringTint: string;
}

export interface CardItem {
  uid: string;
  pairId: string;
  emoji: string;
  label: string;
  faceTint: string;
  ringTint: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export type GameStatus = 'IDLE' | 'PLAYING' | 'WON';

export interface BestRecord {
  score: number;
  moves: number;
  seconds: number;
}

export type EmojiThemeId =
  | 'animals'
  | 'treats'
  | 'space'
  | 'ocean'
  | 'fun'
  | 'master';

export interface LevelConfig {
  level: number;
  pairs: number;
  cols: 3 | 4 | 5;
  rows: number;
  targetSeconds: number;
  theme: EmojiThemeId;
  themeLabel: string;
}

export const MATCH_POINTS = 100;
export const MISMATCH_PENALTY = 15;
export const TIME_BONUS_PER_SECOND = 10;
export const MAX_LEVEL = 50;

const THEME_LABELS: Record<EmojiThemeId, string> = {
  animals: 'Animals & Nature',
  treats: 'Sweet & Fresh',
  space: 'Space & Sky',
  ocean: 'Wild & Ocean',
  fun: 'Play & Music',
  master: 'Master Mix',
};

const EMOJI_THEMES: Record<Exclude<EmojiThemeId, 'master'>, EmojiSpec[]> = {
  animals: [
    {
      id: 'fox',
      emoji: '🦊',
      label: 'Fox',
      faceTint: 'bg-gradient-to-br from-orange-50 to-amber-100/85',
      ringTint: 'border-orange-300',
    },
    {
      id: 'frog',
      emoji: '🐸',
      label: 'Frog',
      faceTint: 'bg-gradient-to-br from-lime-50 to-emerald-100/85',
      ringTint: 'border-lime-300',
    },
    {
      id: 'octopus',
      emoji: '🐙',
      label: 'Octopus',
      faceTint: 'bg-gradient-to-br from-fuchsia-50 to-pink-100/85',
      ringTint: 'border-fuchsia-300',
    },
    {
      id: 'butterfly',
      emoji: '🦋',
      label: 'Butterfly',
      faceTint: 'bg-gradient-to-br from-sky-50 to-blue-100/85',
      ringTint: 'border-sky-300',
    },
    {
      id: 'sunflower',
      emoji: '🌻',
      label: 'Sunflower',
      faceTint: 'bg-gradient-to-br from-yellow-50 to-amber-100/90',
      ringTint: 'border-amber-300',
    },
    {
      id: 'unicorn',
      emoji: '🦄',
      label: 'Unicorn',
      faceTint: 'bg-gradient-to-br from-purple-50 to-pink-100/85',
      ringTint: 'border-purple-300',
    },
    {
      id: 'bee',
      emoji: '🐝',
      label: 'Bee',
      faceTint: 'bg-gradient-to-br from-amber-50 to-yellow-100/90',
      ringTint: 'border-yellow-300',
    },
    {
      id: 'panda',
      emoji: '🐼',
      label: 'Panda',
      faceTint: 'bg-gradient-to-br from-slate-50 to-zinc-100/90',
      ringTint: 'border-slate-300',
    },
    {
      id: 'turtle',
      emoji: '🐢',
      label: 'Turtle',
      faceTint: 'bg-gradient-to-br from-emerald-50 to-green-100/85',
      ringTint: 'border-emerald-300',
    },
    {
      id: 'owl',
      emoji: '🦉',
      label: 'Owl',
      faceTint: 'bg-gradient-to-br from-amber-50 to-orange-100/85',
      ringTint: 'border-amber-300',
    },
    {
      id: 'lion',
      emoji: '🦁',
      label: 'Lion',
      faceTint: 'bg-gradient-to-br from-yellow-50 to-orange-100/85',
      ringTint: 'border-orange-300',
    },
    {
      id: 'koala',
      emoji: '🐨',
      label: 'Koala',
      faceTint: 'bg-gradient-to-br from-sky-50 to-slate-100/90',
      ringTint: 'border-sky-300',
    },
  ],
  treats: [
    {
      id: 'strawberry',
      emoji: '🍓',
      label: 'Strawberry',
      faceTint: 'bg-gradient-to-br from-rose-50 to-red-100/85',
      ringTint: 'border-rose-300',
    },
    {
      id: 'watermelon',
      emoji: '🍉',
      label: 'Watermelon',
      faceTint: 'bg-gradient-to-br from-emerald-50 to-teal-100/85',
      ringTint: 'border-emerald-300',
    },
    {
      id: 'donut',
      emoji: '🍩',
      label: 'Donut',
      faceTint: 'bg-gradient-to-br from-pink-50 to-rose-100/85',
      ringTint: 'border-pink-300',
    },
    {
      id: 'pineapple',
      emoji: '🍍',
      label: 'Pineapple',
      faceTint: 'bg-gradient-to-br from-yellow-50 to-amber-100/85',
      ringTint: 'border-amber-300',
    },
    {
      id: 'cherries',
      emoji: '🍒',
      label: 'Cherries',
      faceTint: 'bg-gradient-to-br from-red-50 to-rose-100/85',
      ringTint: 'border-red-300',
    },
    {
      id: 'avocado',
      emoji: '🥑',
      label: 'Avocado',
      faceTint: 'bg-gradient-to-br from-lime-50 to-green-100/85',
      ringTint: 'border-lime-300',
    },
    {
      id: 'cupcake',
      emoji: '🧁',
      label: 'Cupcake',
      faceTint: 'bg-gradient-to-br from-fuchsia-50 to-pink-100/85',
      ringTint: 'border-fuchsia-300',
    },
    {
      id: 'pizza',
      emoji: '🍕',
      label: 'Pizza',
      faceTint: 'bg-gradient-to-br from-orange-50 to-amber-100/85',
      ringTint: 'border-orange-300',
    },
    {
      id: 'icecream',
      emoji: '🍦',
      label: 'Ice Cream',
      faceTint: 'bg-gradient-to-br from-sky-50 to-indigo-100/85',
      ringTint: 'border-sky-300',
    },
    {
      id: 'lemon',
      emoji: '🍋',
      label: 'Lemon',
      faceTint: 'bg-gradient-to-br from-yellow-50 to-lime-100/85',
      ringTint: 'border-yellow-300',
    },
    {
      id: 'cookie',
      emoji: '🍪',
      label: 'Cookie',
      faceTint: 'bg-gradient-to-br from-amber-50 to-orange-100/85',
      ringTint: 'border-amber-300',
    },
    {
      id: 'grapes',
      emoji: '🍇',
      label: 'Grapes',
      faceTint: 'bg-gradient-to-br from-purple-50 to-violet-100/85',
      ringTint: 'border-purple-300',
    },
  ],
  space: [
    {
      id: 'rocket',
      emoji: '🚀',
      label: 'Rocket',
      faceTint: 'bg-gradient-to-br from-indigo-50 to-violet-100/85',
      ringTint: 'border-indigo-300',
    },
    {
      id: 'planet',
      emoji: '🪐',
      label: 'Saturn',
      faceTint: 'bg-gradient-to-br from-amber-50 to-orange-100/85',
      ringTint: 'border-amber-300',
    },
    {
      id: 'star',
      emoji: '🌟',
      label: 'Star',
      faceTint: 'bg-gradient-to-br from-yellow-50 to-amber-100/90',
      ringTint: 'border-yellow-300',
    },
    {
      id: 'moon',
      emoji: '🌙',
      label: 'Moon',
      faceTint: 'bg-gradient-to-br from-sky-50 to-indigo-100/85',
      ringTint: 'border-sky-300',
    },
    {
      id: 'ufo',
      emoji: '🛸',
      label: 'Spaceship',
      faceTint: 'bg-gradient-to-br from-emerald-50 to-cyan-100/85',
      ringTint: 'border-teal-300',
    },
    {
      id: 'rainbow',
      emoji: '🌈',
      label: 'Rainbow',
      faceTint: 'bg-gradient-to-br from-pink-50 to-sky-100/85',
      ringTint: 'border-pink-300',
    },
    {
      id: 'lightning',
      emoji: '⚡',
      label: 'Lightning',
      faceTint: 'bg-gradient-to-br from-yellow-50 to-orange-100/85',
      ringTint: 'border-amber-300',
    },
    {
      id: 'fire',
      emoji: '🔥',
      label: 'Flame',
      faceTint: 'bg-gradient-to-br from-orange-50 to-red-100/85',
      ringTint: 'border-orange-300',
    },
    {
      id: 'snowflake',
      emoji: '❄️',
      label: 'Snowflake',
      faceTint: 'bg-gradient-to-br from-cyan-50 to-blue-100/85',
      ringTint: 'border-cyan-300',
    },
    {
      id: 'comet',
      emoji: '☄️',
      label: 'Comet',
      faceTint: 'bg-gradient-to-br from-rose-50 to-indigo-100/85',
      ringTint: 'border-rose-300',
    },
    {
      id: 'compass',
      emoji: '🧭',
      label: 'Compass',
      faceTint: 'bg-gradient-to-br from-teal-50 to-sky-100/85',
      ringTint: 'border-teal-300',
    },
    {
      id: 'trophy',
      emoji: '🏆',
      label: 'Trophy',
      faceTint: 'bg-gradient-to-br from-amber-50 to-yellow-100/90',
      ringTint: 'border-amber-300',
    },
  ],
  ocean: [
    {
      id: 'dolphin',
      emoji: '🐬',
      label: 'Dolphin',
      faceTint: 'bg-gradient-to-br from-cyan-50 to-sky-100/85',
      ringTint: 'border-cyan-300',
    },
    {
      id: 'whale',
      emoji: '🐳',
      label: 'Whale',
      faceTint: 'bg-gradient-to-br from-blue-50 to-sky-100/85',
      ringTint: 'border-blue-300',
    },
    {
      id: 'crab',
      emoji: '🦀',
      label: 'Crab',
      faceTint: 'bg-gradient-to-br from-red-50 to-orange-100/85',
      ringTint: 'border-red-300',
    },
    {
      id: 'fish',
      emoji: '🐠',
      label: 'Tropical Fish',
      faceTint: 'bg-gradient-to-br from-amber-50 to-cyan-100/85',
      ringTint: 'border-amber-300',
    },
    {
      id: 'blowfish',
      emoji: '🐡',
      label: 'Pufferfish',
      faceTint: 'bg-gradient-to-br from-yellow-50 to-amber-100/85',
      ringTint: 'border-yellow-300',
    },
    {
      id: 'shark',
      emoji: '🦈',
      label: 'Shark',
      faceTint: 'bg-gradient-to-br from-slate-50 to-sky-100/85',
      ringTint: 'border-slate-300',
    },
    {
      id: 'flamingo',
      emoji: '🦩',
      label: 'Flamingo',
      faceTint: 'bg-gradient-to-br from-pink-50 to-rose-100/85',
      ringTint: 'border-pink-300',
    },
    {
      id: 'giraffe',
      emoji: '🦒',
      label: 'Giraffe',
      faceTint: 'bg-gradient-to-br from-amber-50 to-yellow-100/85',
      ringTint: 'border-amber-300',
    },
    {
      id: 'zebra',
      emoji: '🦓',
      label: 'Zebra',
      faceTint: 'bg-gradient-to-br from-slate-50 to-zinc-100/90',
      ringTint: 'border-slate-300',
    },
    {
      id: 'elephant',
      emoji: '🐘',
      label: 'Elephant',
      faceTint: 'bg-gradient-to-br from-indigo-50 to-slate-100/85',
      ringTint: 'border-indigo-300',
    },
    {
      id: 'peacock',
      emoji: '🦚',
      label: 'Peacock',
      faceTint: 'bg-gradient-to-br from-emerald-50 to-cyan-100/85',
      ringTint: 'border-emerald-300',
    },
    {
      id: 'parrot',
      emoji: '🦜',
      label: 'Parrot',
      faceTint: 'bg-gradient-to-br from-rose-50 to-lime-100/85',
      ringTint: 'border-rose-300',
    },
  ],
  fun: [
    {
      id: 'guitar',
      emoji: '🎸',
      label: 'Guitar',
      faceTint: 'bg-gradient-to-br from-rose-50 to-amber-100/85',
      ringTint: 'border-rose-300',
    },
    {
      id: 'palette',
      emoji: '🎨',
      label: 'Art Palette',
      faceTint: 'bg-gradient-to-br from-fuchsia-50 to-amber-100/85',
      ringTint: 'border-fuchsia-300',
    },
    {
      id: 'soccer',
      emoji: '⚽',
      label: 'Soccer Ball',
      faceTint: 'bg-gradient-to-br from-emerald-50 to-slate-100/85',
      ringTint: 'border-emerald-300',
    },
    {
      id: 'basketball',
      emoji: '🏀',
      label: 'Basketball',
      faceTint: 'bg-gradient-to-br from-orange-50 to-amber-100/85',
      ringTint: 'border-orange-300',
    },
    {
      id: 'target',
      emoji: '🎯',
      label: 'Target',
      faceTint: 'bg-gradient-to-br from-red-50 to-rose-100/85',
      ringTint: 'border-red-300',
    },
    {
      id: 'dice',
      emoji: '🎲',
      label: 'Dice',
      faceTint: 'bg-gradient-to-br from-slate-50 to-indigo-100/85',
      ringTint: 'border-indigo-300',
    },
    {
      id: 'puzzle',
      emoji: '🧩',
      label: 'Puzzle Piece',
      faceTint: 'bg-gradient-to-br from-lime-50 to-emerald-100/85',
      ringTint: 'border-lime-300',
    },
    {
      id: 'kite',
      emoji: '🪁',
      label: 'Kite',
      faceTint: 'bg-gradient-to-br from-sky-50 to-purple-100/85',
      ringTint: 'border-sky-300',
    },
    {
      id: 'circus',
      emoji: '🎪',
      label: 'Circus Tent',
      faceTint: 'bg-gradient-to-br from-red-50 to-yellow-100/85',
      ringTint: 'border-rose-300',
    },
    {
      id: 'masks',
      emoji: '🎭',
      label: 'Theater Masks',
      faceTint: 'bg-gradient-to-br from-violet-50 to-pink-100/85',
      ringTint: 'border-violet-300',
    },
    {
      id: 'piano',
      emoji: '🎹',
      label: 'Piano Keys',
      faceTint: 'bg-gradient-to-br from-slate-50 to-zinc-100/90',
      ringTint: 'border-slate-300',
    },
    {
      id: 'drum',
      emoji: '🥁',
      label: 'Drum',
      faceTint: 'bg-gradient-to-br from-amber-50 to-red-100/85',
      ringTint: 'border-amber-300',
    },
  ],
};

// Warm/Cool high-challenge pairs for Master Mix levels
const MASTER_CHALLENGE_SETS: EmojiSpec[][] = [
  // Warm crimson/orange/gold visual memory challenge
  [
    EMOJI_THEMES.treats[0], // 🍓
    EMOJI_THEMES.treats[4], // 🍒
    EMOJI_THEMES.animals[0], // 🦊
    EMOJI_THEMES.animals[4], // 🌻
    EMOJI_THEMES.animals[6], // 🐝
    EMOJI_THEMES.animals[10], // 🦁
    EMOJI_THEMES.treats[3], // 🍍
    EMOJI_THEMES.treats[7], // 🍕
    EMOJI_THEMES.treats[9], // 🍋
    EMOJI_THEMES.space[2], // 🌟
    EMOJI_THEMES.space[6], // ⚡
    EMOJI_THEMES.space[7], // 🔥
  ],
  // Cool ocean/sky/emerald visual memory challenge
  [
    EMOJI_THEMES.animals[1], // 🐸
    EMOJI_THEMES.animals[3], // 🦋
    EMOJI_THEMES.animals[8], // 🐢
    EMOJI_THEMES.treats[1], // 🍉
    EMOJI_THEMES.treats[5], // 🥑
    EMOJI_THEMES.space[0], // 🚀
    EMOJI_THEMES.space[4], // 🛸
    EMOJI_THEMES.space[8], // ❄️
    EMOJI_THEMES.ocean[0], // 🐬
    EMOJI_THEMES.ocean[1], // 🐳
    EMOJI_THEMES.ocean[3], // 🐠
    EMOJI_THEMES.ocean[10], // 🦚
  ],
];

const ALL_EMOJIS: EmojiSpec[] = Object.values(EMOJI_THEMES).flat();

function computeGridForPairs(level: number, pairs: number): {cols: 3 | 4 | 5; rows: number} {
  const totalCards = pairs * 2;
  if (pairs === 3) return {cols: 3, rows: 2};
  if (pairs === 4) return {cols: 4, rows: 2};
  if (pairs === 5) {
    // Alternate 5x2 and 4+4+2 across levels for layout variety
    return level === 3 || level % 2 === 1 ? {cols: 4, rows: 3} : {cols: 5, rows: 2};
  }
  if (pairs === 6) {
    // Alternate 4x3 and 3x4 on higher levels
    return level >= 12 && level % 3 === 0 ? {cols: 3, rows: 4} : {cols: 4, rows: 3};
  }
  if (pairs === 10 && level >= 14 && level % 2 === 0) {
    // Alternate 5x4 layout with 4x5 on even levels >= 14
    return {cols: 5, rows: 4};
  }
  const cols = 4;
  return {cols, rows: Math.ceil(totalCards / cols)};
}

function buildLevelConfigs(): LevelConfig[] {
  const configs: LevelConfig[] = [];
  const themeOrder: Exclude<EmojiThemeId, 'master'>[] = [
    'animals',
    'treats',
    'space',
    'ocean',
    'fun',
  ];

  // Levels 1–10: exact progression from 6 cards (3 pairs) to 24 cards (12 pairs)
  // Levels 11–50: stay within 16–24 cards (8–12 pairs) for comfortable mobile play,
  // rotating themes, varied layouts, and gradually tightening target time.
  const higherPairPattern = [8, 9, 10, 11, 12, 9, 10, 11, 12, 12];

  for (let level = 1; level <= MAX_LEVEL; level += 1) {
    let pairs: number;
    if (level <= 10) {
      pairs = level + 2; // Lv1=3 .. Lv10=12
    } else if (level <= 35) {
      pairs = higherPairPattern[(level - 11) % higherPairPattern.length];
    } else {
      // Master tier (Levels 36–50): mostly 10–12 pairs (20–24 cards)
      const masterPairs = [10, 11, 12, 11, 12];
      pairs = masterPairs[(level - 36) % masterPairs.length];
    }

    const {cols, rows} = computeGridForPairs(level, pairs);

    // Pick themed emoji pool; Master tier uses Master Mix
    let theme: EmojiThemeId;
    if (level <= 2) {
      theme = 'animals';
    } else if (level <= 35) {
      theme = themeOrder[(level - 1) % themeOrder.length];
    } else {
      theme = level % 3 === 0 ? themeOrder[level % themeOrder.length] : 'master';
    }

    // Target time scales with pairs and tightens gradually across higher levels
    const secondsPerPair =
      level <= 10 ? 6 : level <= 25 ? 5.25 : level <= 40 ? 4.75 : 4.25;
    const targetSeconds = Math.max(15, Math.round(pairs * secondsPerPair));

    configs.push({
      level,
      pairs,
      cols,
      rows,
      targetSeconds,
      theme,
      themeLabel: THEME_LABELS[theme],
    });
  }

  return configs;
}

export const LEVELS: LevelConfig[] = buildLevelConfigs();

export function getLevelConfig(level: number): LevelConfig {
  return LEVELS.find((l) => l.level === level) ?? LEVELS[0];
}

export function calculateTimeBonus(level: number, elapsedSeconds: number): number {
  const {targetSeconds} = getLevelConfig(level);
  const secondsSaved = Math.max(0, targetSeconds - elapsedSeconds);
  return secondsSaved * TIME_BONUS_PER_SECOND;
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function createShuffledDeck(level: number): CardItem[] {
  const {pairs, theme} = getLevelConfig(level);

  let sourcePool: EmojiSpec[];
  if (theme === 'master') {
    const setIdx = level % MASTER_CHALLENGE_SETS.length;
    sourcePool = MASTER_CHALLENGE_SETS[setIdx];
  } else {
    sourcePool = EMOJI_THEMES[theme];
  }

  // Fallback blend if ever needed
  const pool =
    sourcePool.length >= pairs
      ? shuffleArray(sourcePool)
      : shuffleArray([...sourcePool, ...ALL_EMOJIS]);

  const selected = pool.slice(0, pairs);

  const paired: CardItem[] = [];
  for (const spec of selected) {
    paired.push(
      {
        uid: `${spec.id}-a`,
        pairId: spec.id,
        emoji: spec.emoji,
        label: spec.label,
        faceTint: spec.faceTint,
        ringTint: spec.ringTint,
        isFlipped: false,
        isMatched: false,
      },
      {
        uid: `${spec.id}-b`,
        pairId: spec.id,
        emoji: spec.emoji,
        label: spec.label,
        faceTint: spec.faceTint,
        ringTint: spec.ringTint,
        isFlipped: false,
        isMatched: false,
      },
    );
  }

  return shuffleArray(paired);
}

export function formatTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

const UNLOCKED_LEVEL_KEY = 'memory_match_unlocked_level_v1';
const BEST_RECORDS_KEY = 'memory_match_best_records_v2';

export function loadHighestUnlockedLevel(): number {
  try {
    const raw = window.localStorage.getItem(UNLOCKED_LEVEL_KEY);
    if (!raw) return 1;
    const parsed = Number.parseInt(raw, 10);
    if (Number.isNaN(parsed)) return 1;
    return Math.min(Math.max(parsed, 1), MAX_LEVEL);
  } catch {
    return 1;
  }
}

export function saveHighestUnlockedLevel(level: number): number {
  const clamped = Math.min(Math.max(level, 1), MAX_LEVEL);
  try {
    window.localStorage.setItem(UNLOCKED_LEVEL_KEY, String(clamped));
  } catch {
    // Ignore storage errors in restricted webviews
  }
  return clamped;
}

function loadAllBestRecords(): Record<string, BestRecord> {
  try {
    const raw = window.localStorage.getItem(BEST_RECORDS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, BestRecord>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function loadBestRecord(level: number): BestRecord | null {
  const all = loadAllBestRecords();
  const entry = all[String(level)];
  if (
    entry &&
    typeof entry.score === 'number' &&
    typeof entry.moves === 'number' &&
    typeof entry.seconds === 'number'
  ) {
    return entry;
  }
  return null;
}

export function loadOverallBestScore(): {score: number; level: number} | null {
  const all = loadAllBestRecords();
  let best: {score: number; level: number} | null = null;
  for (const lvl of LEVELS) {
    const entry = all[String(lvl.level)];
    if (entry && typeof entry.score === 'number') {
      if (!best || entry.score > best.score) {
        best = {score: entry.score, level: lvl.level};
      }
    }
  }
  return best;
}

export function saveBestRecordIfBetter(
  level: number,
  score: number,
  moves: number,
  seconds: number,
): {
  best: BestRecord;
  isNewBest: boolean;
} {
  const all = loadAllBestRecords();
  const rawCurrent = all[String(level)];
  const current =
    rawCurrent && typeof rawCurrent.score === 'number' ? rawCurrent : null;

  const isBetter =
    !current ||
    score > current.score ||
    (score === current.score &&
      (moves < current.moves ||
        (moves === current.moves && seconds < current.seconds)));

  if (isBetter) {
    const next: BestRecord = {score, moves, seconds};
    all[String(level)] = next;
    try {
      window.localStorage.setItem(BEST_RECORDS_KEY, JSON.stringify(all));
    } catch {
      // Ignore storage errors in restricted webviews
    }
    return {best: next, isNewBest: true};
  }

  return {best: current, isNewBest: false};
}
