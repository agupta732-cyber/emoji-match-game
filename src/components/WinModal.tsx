import {ArrowRight, RotateCcw, Trophy} from 'lucide-react';
import {formatTime, MAX_LEVEL} from '../utils/game';

interface WinModalProps {
  level: number;
  pairs: number;
  score: number;
  timeBonus: number;
  bestScore: number | null;
  moves: number;
  seconds: number;
  isNewBest: boolean;
  hasNextLevel: boolean;
  onNextLevel: () => void;
  onPlayAgain: () => void;
}

export function WinModal({
  level,
  pairs,
  score,
  timeBonus,
  bestScore,
  moves,
  seconds,
  isNewBest,
  hasNextLevel,
  onNextLevel,
  onPlayAgain,
}: WinModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="win-heading"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 text-center shadow-2xl">
        <div className="mx-auto mb-3.5 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 shadow-inner">
          <Trophy className="h-8 w-8 stroke-[2.25]" />
        </div>

        <h2
          id="win-heading"
          className="font-display text-3xl font-extrabold tracking-tight text-slate-900"
        >
          You Won!
        </h2>

        <p className="mt-1.5 text-sm font-medium text-slate-600">
          {hasNextLevel
            ? `Level ${level} Complete · All ${pairs} pairs matched`
            : `All ${MAX_LEVEL} Levels Complete · ${pairs} pairs matched`}
        </p>

        {isNewBest ? (
          <p className="mt-1 text-xs font-semibold text-emerald-600">
            New best score on Level {level}!
          </p>
        ) : bestScore !== null ? (
          <p className="mt-1 text-xs font-medium text-slate-500 tabular-nums">
            Level {level} Best: {bestScore} pts
          </p>
        ) : null}

        <div className="mt-5 grid grid-cols-3 divide-x divide-slate-200 rounded-2xl border border-slate-200 bg-slate-50/80 py-3.5">
          <div className="px-2">
            <div className="text-xs font-medium text-slate-500">Score</div>
            <div className="mt-0.5 font-display text-2xl font-bold tabular-nums text-blue-600">
              {score}
            </div>
          </div>
          <div className="px-2">
            <div className="text-xs font-medium text-slate-500">Moves</div>
            <div className="mt-0.5 font-display text-2xl font-bold tabular-nums text-slate-900">
              {moves}
            </div>
          </div>
          <div className="px-2">
            <div className="text-xs font-medium text-slate-500">Time</div>
            <div className="mt-0.5 font-display text-2xl font-bold tabular-nums text-slate-900">
              {formatTime(seconds)}
            </div>
          </div>
        </div>

        {timeBonus > 0 && (
          <p className="mt-2.5 text-xs font-medium text-emerald-700 tabular-nums">
            Includes +{timeBonus} fast time bonus
          </p>
        )}

        <div className="mt-5 flex flex-col gap-3">
          {hasNextLevel && (
            <button
              type="button"
              onClick={onNextLevel}
              className="flex min-h-[50px] w-full touch-manipulation items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-6 py-3 font-display text-base font-bold text-white shadow-[0_4px_0_0_#047857] transition-all duration-150 hover:bg-emerald-600 active:translate-y-0.5 active:shadow-[0_2px_0_0_#047857] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 whitespace-nowrap"
            >
              <span>Next Level</span>
              <ArrowRight className="h-5 w-5 stroke-[2.25]" />
            </button>
          )}

          <button
            type="button"
            onClick={onPlayAgain}
            className={`flex min-h-[48px] w-full touch-manipulation items-center justify-center gap-2 rounded-2xl px-6 py-3 font-display text-base font-bold transition-all duration-150 whitespace-nowrap ${
              hasNextLevel
                ? 'border border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-slate-400'
                : 'bg-orange-500 text-white shadow-[0_4px_0_0_#c2410c] hover:bg-orange-600 active:translate-y-0.5 active:shadow-[0_2px_0_0_#c2410c] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-orange-400 focus-visible:ring-offset-2'
            }`}
          >
            <RotateCcw className="h-5 w-5 stroke-[2.25]" />
            <span>Play Again</span>
          </button>
        </div>
      </div>
    </div>
  );
}
