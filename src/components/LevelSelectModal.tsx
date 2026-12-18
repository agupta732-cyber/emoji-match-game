import {ChevronRight, Lock, Trophy, X} from 'lucide-react';
import {LEVELS, loadBestRecord} from '../utils/game';

interface LevelSelectModalProps {
  highestUnlockedLevel: number;
  onSelectLevel: (level: number) => void;
  onClose: () => void;
}

export function LevelSelectModal({
  highestUnlockedLevel,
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
          <h2
            id="level-select-heading"
            className="font-display text-2xl font-extrabold tracking-tight text-slate-900"
          >
            Choose Level
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close level selector"
            className="flex min-h-[44px] min-w-[44px] touch-manipulation items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:bg-slate-100 active:scale-95 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-blue-500"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-1 text-xs font-medium text-slate-500">
          Win a level to unlock the next challenge.
        </p>

        <div className="mt-4 space-y-2.5">
          {LEVELS.map((lvl) => {
            const isUnlocked = lvl.level <= highestUnlockedLevel;
            const best = isUnlocked ? loadBestRecord(lvl.level) : null;

            return (
              <button
                key={lvl.level}
                type="button"
                disabled={!isUnlocked}
                onClick={() => onSelectLevel(lvl.level)}
                className={`flex min-h-[56px] w-full touch-manipulation items-center justify-between rounded-2xl px-4 py-2.5 text-left transition-all duration-150 ${
                  isUnlocked
                    ? 'border border-slate-200 bg-slate-50/70 hover:border-blue-300 hover:bg-blue-50/60 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-blue-500'
                    : 'border border-slate-200/70 bg-slate-100/70 text-slate-400 cursor-not-allowed'
                }`}
              >
                <div>
                  <div className="font-display text-base font-bold text-slate-900">
                    <span className={isUnlocked ? 'text-slate-900' : 'text-slate-400'}>
                      Level {lvl.level}
                    </span>
                  </div>
                  <div className="text-xs font-medium text-slate-500 tabular-nums">
                    {lvl.pairs * 2} cards · {lvl.pairs} pairs
                    {best ? ` · Best ${best.score} pts` : ''}
                  </div>
                </div>

                {isUnlocked ? (
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs">
                    <ChevronRight className="h-5 w-5 stroke-[2.25]" />
                  </span>
                ) : (
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-200/80 text-slate-400">
                    <Lock className="h-4 w-4" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {highestUnlockedLevel === 1 && (
          <div className="mt-4 flex items-center justify-center gap-1.5 text-xs font-medium text-slate-500">
            <Trophy className="h-3.5 w-3.5 text-amber-500" />
            <span>Complete Level 1 to unlock Level 2</span>
          </div>
        )}
      </div>
    </div>
  );
}
