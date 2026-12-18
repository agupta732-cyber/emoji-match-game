import {useMemo, useState} from 'react';
import {Lock, Trophy, X} from 'lucide-react';
import {LEVELS, loadAllBestRecords, MAX_LEVEL} from '../utils/game';

interface LevelSelectModalProps {
  highestUnlockedLevel: number;
  currentLevel?: number;
  onSelectLevel: (level: number) => void;
  onClose: () => void;
}

const RANGE_SIZE = 50;
const LEVEL_RANGES = Array.from(
  {length: Math.ceil(MAX_LEVEL / RANGE_SIZE)},
  (_, idx) => ({
    index: idx,
    start: idx * RANGE_SIZE + 1,
    end: Math.min((idx + 1) * RANGE_SIZE, MAX_LEVEL),
  }),
);

export function LevelSelectModal({
  highestUnlockedLevel,
  currentLevel,
  onSelectLevel,
  onClose,
}: LevelSelectModalProps) {
  const initialRangeIndex = useMemo(() => {
    const focusLevel = currentLevel ?? highestUnlockedLevel;
    return Math.min(
      Math.max(Math.floor((focusLevel - 1) / RANGE_SIZE), 0),
      LEVEL_RANGES.length - 1,
    );
  }, [currentLevel, highestUnlockedLevel]);

  const [activeRangeIndex, setActiveRangeIndex] = useState(initialRangeIndex);

  const bestRecordsMap = useMemo(() => loadAllBestRecords(), []);

  const activeRange = LEVEL_RANGES[activeRangeIndex] ?? LEVEL_RANGES[0];
  const visibleLevels = useMemo(
    () =>
      LEVELS.filter(
        (lvl) => lvl.level >= activeRange.start && lvl.level <= activeRange.end,
      ),
    [activeRange.start, activeRange.end],
  );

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

        {/* Range Tabs for fast navigation across 200 levels */}
        <div
          role="tablist"
          aria-label="Level ranges"
          className="mt-3 grid grid-cols-4 gap-1 rounded-xl bg-slate-100 p-1"
        >
          {LEVEL_RANGES.map((range) => {
            const isSelected = range.index === activeRangeIndex;
            const hasUnlocked = highestUnlockedLevel >= range.start;
            return (
              <button
                key={range.start}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveRangeIndex(range.index)}
                className={`flex min-h-[34px] touch-manipulation items-center justify-center rounded-lg px-1 text-[11px] font-bold tabular-nums transition-colors whitespace-nowrap ${
                  isSelected
                    ? 'bg-white text-blue-600 shadow-xs'
                    : hasUnlocked
                      ? 'text-slate-700 hover:text-slate-900'
                      : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {range.start}–{range.end}
              </button>
            );
          })}
        </div>

        <div className="mt-3 grid max-h-[52dvh] grid-cols-5 gap-2 overflow-y-auto pr-0.5 py-0.5">
          {visibleLevels.map((lvl) => {
            const isUnlocked = lvl.level <= highestUnlockedLevel;
            const isCurrent = lvl.level === currentLevel;
            const entry = isUnlocked ? bestRecordsMap[String(lvl.level)] : undefined;
            const best =
              entry && typeof entry.score === 'number' ? entry : null;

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
