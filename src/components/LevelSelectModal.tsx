import {Lock, Trophy, X} from 'lucide-react';
import {LEVELS, loadBestRecord, MAX_LEVEL} from '../utils/game';

interface LevelSelectModalProps {
  highestUnlockedLevel: number;
  currentLevel?: number;
  onSelectLevel: (level: number) => void;
  onClose: () => void;
}

export function LevelSelectModal({
  highestUnlockedLevel,
  currentLevel,
  onSelectLevel,
  onClose,
}: LevelSelectModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="level-select-heading"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <h2
              id="level-select-heading"
              className="font-display text-2xl font-extrabold tracking-tight text-slate-900"
            >
              Choose Level
            </h2>
            <p className="mt-0.5 text-xs font-medium text-slate-500 tabular-nums">
              {highestUnlockedLevel} of {MAX_LEVEL} unlocked · Tap any unlocked level
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close level selector"
            className="flex min-h-[44px] min-w-[44px] touch-manipulation items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:bg-slate-100 active:scale-95 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-blue-500"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 grid max-h-[58dvh] grid-cols-5 gap-2 overflow-y-auto pr-0.5 py-0.5">
          {LEVELS.map((lvl) => {
            const isUnlocked = lvl.level <= highestUnlockedLevel;
            const isCurrent = lvl.level === currentLevel;
            const best = isUnlocked ? loadBestRecord(lvl.level) : null;

            return (
              <button
                key={lvl.level}
                type="button"
                disabled={!isUnlocked}
                onClick={() => onSelectLevel(lvl.level)}
                aria-label={
                  isUnlocked
                    ? `Level ${lvl.level}, ${lvl.pairs * 2} cards${
                        best ? `, best score ${best.score}` : ''
                      }`
                    : `Level ${lvl.level}, locked`
                }
                className={`flex min-h-[54px] touch-manipulation flex-col items-center justify-center rounded-2xl px-1 py-1.5 text-center transition-all duration-150 ${
                  isCurrent
                    ? 'bg-blue-600 text-white shadow-[0_3px_0_0_#1e40af] ring-2 ring-blue-300'
                    : isUnlocked
                      ? 'border border-slate-200 bg-slate-50/90 text-slate-900 shadow-[0_2px_0_0_#e2e8f0] hover:border-blue-300 hover:bg-blue-50/70 active:scale-95 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-blue-500'
                      : 'border border-slate-200/70 bg-slate-100/70 text-slate-400 cursor-not-allowed'
                }`}
              >
                {isUnlocked ? (
                  <>
                    <span className="font-display text-base font-extrabold leading-tight tabular-nums">
                      {lvl.level}
                    </span>
                    <span
                      className={`mt-0.5 text-[10px] font-semibold leading-none tabular-nums ${
                        isCurrent
                          ? 'text-blue-100'
                          : best
                            ? 'text-blue-600'
                            : 'text-slate-400'
                      }`}
                    >
                      {best ? best.score : `${lvl.pairs * 2}c`}
                    </span>
                  </>
                ) : (
                  <>
                    <Lock className="h-3.5 w-3.5 text-slate-400" />
                    <span className="mt-0.5 font-display text-xs font-bold leading-none tabular-nums text-slate-400">
                      {lvl.level}
                    </span>
                  </>
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-center gap-1.5 text-xs font-medium text-slate-500">
          <Trophy className="h-3.5 w-3.5 text-amber-500" />
          <span>Win a level to unlock the next one</span>
        </div>
      </div>
    </div>
  );
}
