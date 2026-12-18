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

export interface LevelConfig {
  level: number;
  pairs: number;
  cols: number;
  rows: number;
  targetSeconds: number;
}

export const MATCH_POINTS = 100;
export const MISMATCH_PENALTY = 15;
export const TIME_BONUS_PER_SECOND = 10;

export const LEVELS: LevelConfig[] = [
  {level: 1, pairs: 3, cols: 3, rows: 2, targetSeconds: 18},
  {level: 2, pairs: 6, cols: 4, rows: 3, targetSeconds: 36},
  {level: 3, pairs: 8, cols: 4, rows: 4, targetSeconds: 48},
  {level: 4, pairs: 10, cols: 4, rows: 5, targetSeconds: 60},
  {level: 5, pairs: 12, cols: 4, rows: 6, targetSeconds: 72},
];

export const MAX_LEVEL = LEVELS.length;

export function getLevelConfig(level: number): LevelConfig {
  return LEVELS.find((l) => l.level === level) ?? LEVELS[0];
}

export function calculateTimeBonus(level: number, elapsedSeconds: number): number {
  const {targetSeconds} = getLevelConfig(level);
  const secondsSaved = Math.max(0, targetSeconds - elapsedSeconds);
  return secondsSaved * TIME_BONUS_PER_SECOND;
}

export const EMOJI_DECK: EmojiSpec[] = [
  {
    id: 'fox',
    emoji: '🦊',
    label: 'Fox',
    faceTint: 'bg-gradient-to-br from-orange-50 to-amber-100/80',
    ringTint: 'border-orange-300',
  },
  {
    id: 'frog',
    emoji: '🐸',
    label: 'Frog',
    faceTint: 'bg-gradient-to-br from-lime-50 to-emerald-100/80',
    ringTint: 'border-lime-300',
  },
  {
    id: 'octopus',
    emoji: '🐙',
    label: 'Octopus',
    faceTint: 'bg-gradient-to-br from-fuchsia-50 to-pink-100/80',
    ringTint: 'border-fuchsia-300',
  },
  {
    id: 'butterfly',
    emoji: '🦋',
    label: 'Butterfly',
    faceTint: 'bg-gradient-to-br from-sky-50 to-blue-100/80',
    ringTint: 'border-sky-300',
  },
  {
    id: 'strawberry',
    emoji: '🍓',
    label: 'Strawberry',
    faceTint: 'bg-gradient-to-br from-rose-50 to-red-100/80',
    ringTint: 'border-rose-300',
  },
  {
    id: 'sunflower',
    emoji: '🌻',
    label: 'Sunflower',
    faceTint: 'bg-gradient-to-br from-yellow-50 to-amber-100/90',
    ringTint: 'border-amber-300',
  },
  {
    id: 'rocket',
    emoji: '🚀',
    label: 'Rocket',
    faceTint: 'bg-gradient-to-br from-indigo-50 to-violet-100/80',
    ringTint: 'border-indigo-300',
  },
  {
    id: 'watermelon',
    emoji: '🍉',
    label: 'Watermelon',
    faceTint: 'bg-gradient-to-br from-emerald-50 to-teal-100/80',
    ringTint: 'border-emerald-300',
  },
  {
    id: 'unicorn',
    emoji: '🦄',
    label: 'Unicorn',
    faceTint: 'bg-gradient-to-br from-purple-50 to-pink-100/80',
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
    id: 'dolphin',
    emoji: '🐬',
    label: 'Dolphin',
    faceTint: 'bg-gradient-to-br from-cyan-50 to-sky-100/80',
    ringTint: 'border-cyan-300',
  },
  {
    id: 'donut',
    emoji: '🍩',
    label: 'Donut',
    faceTint: 'bg-gradient-to-br from-pink-50 to-rose-100/80',
    ringTint: 'border-pink-300',
  },
];

export function createShuffledDeck(level: number): CardItem[] {
  const {pairs} = getLevelConfig(level);
  // Shuffle the emoji pool first so smaller levels get varied emojis each game
  const pool = [...EMOJI_DECK];
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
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

  // Fisher-Yates shuffle
  for (let i = paired.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [paired[i], paired[j]] = [paired[j], paired[i]];
  }

  return paired;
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
