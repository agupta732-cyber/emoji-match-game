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
  | 'garden'
  | 'travel'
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
export const MAX_LEVEL = 200;

const THEME_LABELS: Record<EmojiThemeId, string> = {
  animals: 'Animals & Nature',
  treats: 'Sweet & Fresh',
  space: 'Space & Sky',
  ocean: 'Wild & Ocean',
  fun: 'Play & Music',
  garden: 'Garden & Bloom',
  travel: 'Travel & Rides',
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
    {
      id: 'hedgehog',
      emoji: '🦔',
      label: 'Hedgehog',
      faceTint: 'bg-gradient-to-br from-amber-50 to-stone-100/90',
      ringTint: 'border-amber-300',
    },
    {
      id: 'raccoon',
      emoji: '🦝',
      label: 'Raccoon',
      faceTint: 'bg-gradient-to-br from-slate-50 to-stone-100/90',
      ringTint: 'border-slate-300',
    },
    {
      id: 'penguin',
      emoji: '🐧',
      label: 'Penguin',
      faceTint: 'bg-gradient-to-br from-sky-50 to-slate-100/90',
      ringTint: 'border-sky-300',
    },
    {
      id: 'bunny',
      emoji: '🐰',
      label: 'Bunny',
      faceTint: 'bg-gradient-to-br from-pink-50 to-slate-100/85',
      ringTint: 'border-pink-300',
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
    {
      id: 'peach',
      emoji: '🍑',
      label: 'Peach',
      faceTint: 'bg-gradient-to-br from-orange-50 to-rose-100/85',
      ringTint: 'border-orange-300',
    },
    {
      id: 'kiwi',
      emoji: '🥝',
      label: 'Kiwi',
      faceTint: 'bg-gradient-to-br from-lime-50 to-emerald-100/85',
      ringTint: 'border-lime-300',
    },
    {
      id: 'pretzel',
      emoji: '🥨',
      label: 'Pretzel',
      faceTint: 'bg-gradient-to-br from-amber-50 to-orange-100/85',
      ringTint: 'border-amber-300',
    },
    {
      id: 'popcorn',
      emoji: '🍿',
      label: 'Popcorn',
      faceTint: 'bg-gradient-to-br from-yellow-50 to-red-100/80',
      ringTint: 'border-yellow-300',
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
    {
      id: 'satellite',
      emoji: '🛰️',
      label: 'Satellite',
      faceTint: 'bg-gradient-to-br from-slate-50 to-indigo-100/85',
      ringTint: 'border-slate-300',
    },
    {
      id: 'telescope',
      emoji: '🔭',
      label: 'Telescope',
      faceTint: 'bg-gradient-to-br from-blue-50 to-indigo-100/85',
      ringTint: 'border-blue-300',
    },
    {
      id: 'sun',
      emoji: '☀️',
      label: 'Sun',
      faceTint: 'bg-gradient-to-br from-yellow-50 to-amber-100/90',
      ringTint: 'border-yellow-300',
    },
    {
      id: 'cloud',
      emoji: '⛅',
      label: 'Partly Cloudy',
      faceTint: 'bg-gradient-to-br from-sky-50 to-amber-50/90',
      ringTint: 'border-sky-300',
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
    {
      id: 'shell',
      emoji: '🐚',
      label: 'Shell',
      faceTint: 'bg-gradient-to-br from-pink-50 to-amber-100/80',
      ringTint: 'border-pink-300',
    },
    {
      id: 'coral',
      emoji: '🪸',
      label: 'Coral',
      faceTint: 'bg-gradient-to-br from-rose-50 to-orange-100/85',
      ringTint: 'border-rose-300',
    },
    {
      id: 'jellyfish',
      emoji: '🪼',
      label: 'Jellyfish',
      faceTint: 'bg-gradient-to-br from-cyan-50 to-indigo-100/85',
      ringTint: 'border-cyan-300',
    },
    {
      id: 'squid',
      emoji: '🦑',
      label: 'Squid',
      faceTint: 'bg-gradient-to-br from-orange-50 to-rose-100/85',
      ringTint: 'border-orange-300',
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
    {
      id: 'trumpet',
      emoji: '🎺',
      label: 'Trumpet',
      faceTint: 'bg-gradient-to-br from-yellow-50 to-amber-100/85',
      ringTint: 'border-amber-300',
    },
    {
      id: 'tennis',
      emoji: '🎾',
      label: 'Tennis Ball',
      faceTint: 'bg-gradient-to-br from-lime-50 to-yellow-100/85',
      ringTint: 'border-lime-300',
    },
    {
      id: 'balloon',
      emoji: '🎈',
      label: 'Balloon',
      faceTint: 'bg-gradient-to-br from-red-50 to-pink-100/85',
      ringTint: 'border-red-300',
    },
    {
      id: 'chess',
      emoji: '♟️',
      label: 'Chess Pawn',
      faceTint: 'bg-gradient-to-br from-slate-50 to-stone-100/90',
      ringTint: 'border-slate-300',
    },
  ],
  garden: [
    {
      id: 'tulip',
      emoji: '🌷',
      label: 'Tulip',
      faceTint: 'bg-gradient-to-br from-pink-50 to-rose-100/85',
      ringTint: 'border-pink-300',
    },
    {
      id: 'blossom',
      emoji: '🌸',
      label: 'Blossom',
      faceTint: 'bg-gradient-to-br from-pink-50 to-fuchsia-100/85',
      ringTint: 'border-pink-300',
    },
    {
      id: 'hibiscus',
      emoji: '🌺',
      label: 'Hibiscus',
      faceTint: 'bg-gradient-to-br from-rose-50 to-pink-100/85',
      ringTint: 'border-rose-300',
    },
    {
      id: 'daisy',
      emoji: '🌼',
      label: 'Daisy',
      faceTint: 'bg-gradient-to-br from-yellow-50 to-amber-100/85',
      ringTint: 'border-yellow-300',
    },
    {
      id: 'lotus',
      emoji: '🪷',
      label: 'Lotus',
      faceTint: 'bg-gradient-to-br from-fuchsia-50 to-rose-100/85',
      ringTint: 'border-fuchsia-300',
    },
    {
      id: 'clover',
      emoji: '🍀',
      label: 'Clover',
      faceTint: 'bg-gradient-to-br from-emerald-50 to-green-100/85',
      ringTint: 'border-emerald-300',
    },
    {
      id: 'mushroom',
      emoji: '🍄',
      label: 'Mushroom',
      faceTint: 'bg-gradient-to-br from-red-50 to-amber-100/85',
      ringTint: 'border-red-300',
    },
    {
      id: 'cactus',
      emoji: '🌵',
      label: 'Cactus',
      faceTint: 'bg-gradient-to-br from-lime-50 to-green-100/85',
      ringTint: 'border-lime-300',
    },
    {
      id: 'palm',
      emoji: '🌴',
      label: 'Palm Tree',
      faceTint: 'bg-gradient-to-br from-emerald-50 to-teal-100/85',
      ringTint: 'border-emerald-300',
    },
    {
      id: 'maple',
      emoji: '🍁',
      label: 'Maple Leaf',
      faceTint: 'bg-gradient-to-br from-orange-50 to-red-100/85',
      ringTint: 'border-orange-300',
    },
    {
      id: 'ladybug',
      emoji: '🐞',
      label: 'Ladybug',
      faceTint: 'bg-gradient-to-br from-red-50 to-rose-100/85',
      ringTint: 'border-red-300',
    },
    {
      id: 'snail',
      emoji: '🐌',
      label: 'Snail',
      faceTint: 'bg-gradient-to-br from-amber-50 to-lime-100/80',
      ringTint: 'border-amber-300',
    },
    {
      id: 'acorn',
      emoji: '🌰',
      label: 'Chestnut',
      faceTint: 'bg-gradient-to-br from-amber-50 to-stone-100/90',
      ringTint: 'border-amber-300',
    },
    {
      id: 'rose',
      emoji: '🌹',
      label: 'Rose',
      faceTint: 'bg-gradient-to-br from-red-50 to-pink-100/85',
      ringTint: 'border-red-300',
    },
  ],
  travel: [
    {
      id: 'airplane',
      emoji: '✈️',
      label: 'Airplane',
      faceTint: 'bg-gradient-to-br from-sky-50 to-blue-100/85',
      ringTint: 'border-sky-300',
    },
    {
      id: 'sailboat',
      emoji: '⛵',
      label: 'Sailboat',
      faceTint: 'bg-gradient-to-br from-cyan-50 to-blue-100/85',
      ringTint: 'border-cyan-300',
    },
    {
      id: 'train',
      emoji: '🚂',
      label: 'Train',
      faceTint: 'bg-gradient-to-br from-slate-50 to-red-100/80',
      ringTint: 'border-slate-300',
    },
    {
      id: 'bicycle',
      emoji: '🚲',
      label: 'Bicycle',
      faceTint: 'bg-gradient-to-br from-emerald-50 to-sky-100/85',
      ringTint: 'border-emerald-300',
    },
    {
      id: 'helicopter',
      emoji: '🚁',
      label: 'Helicopter',
      faceTint: 'bg-gradient-to-br from-blue-50 to-slate-100/85',
      ringTint: 'border-blue-300',
    },
    {
      id: 'anchor',
      emoji: '⚓',
      label: 'Anchor',
      faceTint: 'bg-gradient-to-br from-indigo-50 to-slate-100/85',
      ringTint: 'border-indigo-300',
    },
    {
      id: 'tent',
      emoji: '⛺',
      label: 'Tent',
      faceTint: 'bg-gradient-to-br from-amber-50 to-emerald-100/85',
      ringTint: 'border-amber-300',
    },
    {
      id: 'mountain',
      emoji: '🏔️',
      label: 'Mountain',
      faceTint: 'bg-gradient-to-br from-sky-50 to-slate-100/90',
      ringTint: 'border-sky-300',
    },
    {
      id: 'lighthouse',
      emoji: '🗼',
      label: 'Tower',
      faceTint: 'bg-gradient-to-br from-rose-50 to-amber-100/80',
      ringTint: 'border-rose-300',
    },
    {
      id: 'scooter',
      emoji: '🛵',
      label: 'Scooter',
      faceTint: 'bg-gradient-to-br from-orange-50 to-yellow-100/85',
      ringTint: 'border-orange-300',
    },
    {
      id: 'ferris',
      emoji: '🎡',
      label: 'Ferris Wheel',
      faceTint: 'bg-gradient-to-br from-purple-50 to-sky-100/85',
      ringTint: 'border-purple-300',
    },
    {
      id: 'camera',
      emoji: '📷',
      label: 'Camera',
      faceTint: 'bg-gradient-to-br from-slate-50 to-zinc-100/90',
      ringTint: 'border-slate-300',
    },
    {
      id: 'map',
      emoji: '🗺️',
      label: 'World Map',
      faceTint: 'bg-gradient-to-br from-teal-50 to-amber-100/80',
      ringTint: 'border-teal-300',
    },
    {
      id: 'luggage',
      emoji: '🧳',
      label: 'Luggage',
      faceTint: 'bg-gradient-to-br from-amber-50 to-rose-100/80',
      ringTint: 'border-amber-300',
    },
  ],
};

// High-challenge visual memory sets for Master Mix levels (similar colors/silhouettes)
const MASTER_CHALLENGE_SETS: EmojiSpec[][] = [
  // 1. Warm crimson/orange/gold challenge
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
    EMOJI_THEMES.garden[9], // 🍁
    EMOJI_THEMES.garden[10], // 🐞
  ],
  // 2. Cool ocean/sky/emerald challenge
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
    EMOJI_THEMES.ocean[14], // 🪼
    EMOJI_THEMES.garden[5], // 🍀
  ],
  // 3. Floral pink & purple visual challenge
  [
    EMOJI_THEMES.garden[0], // 🌷
    EMOJI_THEMES.garden[1], // 🌸
    EMOJI_THEMES.garden[2], // 🌺
    EMOJI_THEMES.garden[4], // 🪷
    EMOJI_THEMES.garden[13], // 🌹
    EMOJI_THEMES.animals[2], // 🐙
    EMOJI_THEMES.animals[5], // 🦄
    EMOJI_THEMES.animals[15], // 🐰
    EMOJI_THEMES.ocean[6], // 🦩
    EMOJI_THEMES.treats[2], // 🍩
    EMOJI_THEMES.treats[6], // 🧁
    EMOJI_THEMES.treats[11], // 🍇
    EMOJI_THEMES.fun[9], // 🎭
    EMOJI_THEMES.fun[14], // 🎈
  ],
  // 4. Critters & wings challenge
  [
    EMOJI_THEMES.animals[0], // 🦊
    EMOJI_THEMES.animals[3], // 🦋
    EMOJI_THEMES.animals[6], // 🐝
    EMOJI_THEMES.animals[7], // 🐼
    EMOJI_THEMES.animals[9], // 🦉
    EMOJI_THEMES.animals[11], // 🐨
    EMOJI_THEMES.animals[12], // 🦔
    EMOJI_THEMES.animals[13], // 🦝
    EMOJI_THEMES.animals[14], // 🐧
    EMOJI_THEMES.ocean[11], // 🦜
    EMOJI_THEMES.ocean[10], // 🦚
    EMOJI_THEMES.garden[10], // 🐞
    EMOJI_THEMES.garden[11], // 🐌
    EMOJI_THEMES.ocean[8], // 🦓
  ],
  // 5. Sky, travel & motion challenge
  [
    EMOJI_THEMES.space[0], // 🚀
    EMOJI_THEMES.space[1], // 🪐
    EMOJI_THEMES.space[4], // 🛸
    EMOJI_THEMES.space[9], // ☄️
    EMOJI_THEMES.space[12], // 🛰️
    EMOJI_THEMES.space[13], // 🔭
    EMOJI_THEMES.travel[0], // ✈️
    EMOJI_THEMES.travel[1], // ⛵
    EMOJI_THEMES.travel[2], // 🚂
    EMOJI_THEMES.travel[3], // 🚲
    EMOJI_THEMES.travel[4], // 🚁
    EMOJI_THEMES.travel[9], // 🛵
    EMOJI_THEMES.travel[10], // 🎡
    EMOJI_THEMES.fun[7], // 🪁
  ],
];

const ALL_EMOJIS: EmojiSpec[] = Object.values(EMOJI_THEMES).flat();

function computeGridForPairs(level: number, pairs: number): {cols: 3 | 4 | 5; rows: number} {
  const totalCards = pairs * 2;
  if (pairs === 3) return {cols: 3, rows: 2};
  if (pairs === 4) return {cols: 4, rows: 2};
  if (pairs === 5) {
    return level === 3 || level % 2 === 1 ? {cols: 4, rows: 3} : {cols: 5, rows: 2};
  }
  if (pairs === 6) {
    return level >= 12 && level % 3 === 0 ? {cols: 3, rows: 4} : {cols: 4, rows: 3};
  }
  if (pairs === 10 && level >= 14 && level % 2 === 0) {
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
    'garden',
    'travel',
  ];

  // Pair patterns keep card count practical (16–24 cards) across Levels 11–200
  const tier1Pattern = [8, 9, 10, 11, 12, 9, 10, 11, 12, 12]; // Lv 11–50
  const tier2Pattern = [9, 10, 11, 12, 10, 11, 12, 12]; // Lv 51–100
  const tier3Pattern = [10, 11, 12, 11, 12, 12]; // Lv 101–150
  const tier4Pattern = [11, 12, 12, 11, 12]; // Lv 151–200

  for (let level = 1; level <= MAX_LEVEL; level += 1) {
    let pairs: number;
    if (level <= 10) {
      // Exact required mapping: Lv1 = 3 pairs (6 cards) .. Lv10 = 12 pairs (24 cards)
      pairs = level + 2;
    } else if (level <= 50) {
      pairs = tier1Pattern[(level - 11) % tier1Pattern.length];
    } else if (level <= 100) {
      pairs = tier2Pattern[(level - 51) % tier2Pattern.length];
    } else if (level <= 150) {
      pairs = tier3Pattern[(level - 101) % tier3Pattern.length];
    } else {
      pairs = tier4Pattern[(level - 151) % tier4Pattern.length];
    }

    const {cols, rows} = computeGridForPairs(level, pairs);

    // Theme rotation increases variety and Master Mix share at higher tiers
    let theme: EmojiThemeId;
    if (level <= 2) {
      theme = 'animals';
    } else if (level <= 35) {
      theme = themeOrder[(level - 1) % themeOrder.length];
    } else if (level <= 90) {
      theme = level % 4 === 0 ? 'master' : themeOrder[(level - 1) % themeOrder.length];
    } else if (level <= 150) {
      theme = level % 2 === 0 ? 'master' : themeOrder[(level * 3) % themeOrder.length];
    } else {
      theme = level % 3 === 0 ? themeOrder[(level * 2) % themeOrder.length] : 'master';
    }

    // Target time scales with pairs and tightens gradually from Lv 1 to Lv 200
    let secondsPerPair: number;
    if (level <= 10) {
      secondsPerPair = 6.0;
    } else if (level <= 50) {
      secondsPerPair = 5.5 - ((level - 11) / 39) * 1.0; // 5.5 → 4.5
    } else if (level <= 100) {
      secondsPerPair = 4.4 - ((level - 51) / 49) * 0.6; // 4.4 → 3.8
    } else if (level <= 150) {
      secondsPerPair = 3.7 - ((level - 101) / 49) * 0.4; // 3.7 → 3.3
    } else {
      secondsPerPair = 3.2 - ((level - 151) / 49) * 0.4; // 3.2 → 2.8
    }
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

  // Deduplicate by id before shuffling & slicing to guarantee clean distinct pairs
  const uniqueMap = new Map<string, EmojiSpec>();
  for (const item of sourcePool) {
    if (!uniqueMap.has(item.id)) uniqueMap.set(item.id, item);
  }
  let pool = shuffleArray(Array.from(uniqueMap.values()));

  if (pool.length < pairs) {
    for (const item of shuffleArray(ALL_EMOJIS)) {
      if (!uniqueMap.has(item.id)) {
        uniqueMap.set(item.id, item);
        pool.push(item);
        if (pool.length >= pairs) break;
      }
    }
  }

  // On high levels (121+), mix in 2 wild emojis from another pool occasionally for extra variety
  if (level >= 121 && theme !== 'master' && level % 2 === 1 && pairs >= 4) {
    const wilds = shuffleArray(ALL_EMOJIS).filter((e) => !uniqueMap.has(e.id)).slice(0, 2);
    pool = shuffleArray([...pool.slice(0, pairs - wilds.length), ...wilds]);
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

export function loadAllBestRecords(): Record<string, BestRecord> {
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
