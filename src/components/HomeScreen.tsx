import {Layers, Play, Trophy, Volume2, VolumeX} from 'lucide-react';
import {MAX_LEVEL} from '../utils/game';

interface HomeScreenProps {
  highestUnlockedLevel: number;
  overallBestScore: {score: number; level: number} | null;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onPlayHighestLevel: () => void;
  onOpenLevelSelect: () => void;
}

export function HomeScreen({
  highestUnlockedLevel,
  overallBestScore,
  soundEnabled,
  onToggleSound,
  onPlayHighestLevel,
  onOpenLevelSelect,
}: HomeScreenProps) {
  return (
    <div className="min-h-[100dvh] w-full bg-[#F4F8FF] bg-[radial-gradient(circle_at_10%_8%,#bfdbfe_0%,transparent_42%),radial-gradient(circle_at_92%_14%,#fbcfe8_0%,transparent_38%),radial-gradient(circle_at_50%_94%,#fde68a_0%,transparent_45%)] text-slate-900 flex flex-col items-center justify-between px-4 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:py-6">
      <div className="w-full max-w-[440px] sm:max-w-[460px] flex flex-1 flex-col justify-between">
        {/* Top Sound Toggle */}
        <div className="flex items-center justify-end">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            aria-pressed={soundEnabled}
            className="flex min-h-[44px] min-w-[44px] touch-manipulation items-center justify-center rounded-xl border border-white/80 bg-white/90 text-slate-700 shadow-sm backdrop-blur-xs transition-colors hover:bg-white active:scale-95 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-blue-500"
          >
            {soundEnabled ? (
              <Volume2 className="h-5 w-5 text-blue-600" />
            ) : (
              <VolumeX className="h-5 w-5 text-slate-400" />
            )}
          </button>
        </div>

        {/* Center Hero: Colorful Card Cluster, Title & Best Score */}
        <main className="flex flex-1 flex-col items-center justify-center py-4 text-center">
          {/* Simple Colorful Memory-Card Illustration */}
          <div
            aria-hidden="true"
            className="relative mb-7 flex h-28 w-56 items-center justify-center"
          >
            {/* Left Card: Fox */}
            <div className="absolute left-3 top-2 flex h-24 w-20 -rotate-10 items-center justify-center rounded-2xl border-2 border-white bg-white p-1.5 shadow-[0_5px_0_0_#cbd5e1,0_10px_18px_rgba(15,23,42,0.12)]">
              <div className="flex h-full w-full items-center justify-center rounded-[11px] border border-orange-300 bg-gradient-to-br from-orange-50 to-amber-100/90">
                <span className="text-4xl leading-none">🦊</span>
              </div>
            </div>

            {/* Right Card: Watermelon */}
            <div className="absolute right-3 top-2 flex h-24 w-20 rotate-10 items-center justify-center rounded-2xl border-2 border-white bg-white p-1.5 shadow-[0_5px_0_0_#cbd5e1,0_10px_18px_rgba(15,23,42,0.12)]">
              <div className="flex h-full w-full items-center justify-center rounded-[11px] border border-emerald-300 bg-gradient-to-br from-emerald-50 to-teal-100/90">
                <span className="text-4xl leading-none">🍉</span>
              </div>
            </div>

            {/* Center Card: Cobalt Card Back */}
            <div className="relative z-10 flex h-26 w-22 items-center justify-center rounded-2xl border border-sky-300/70 bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-700 p-1.5 shadow-[0_6px_0_0_#1e3a8a,0_12px_22px_rgba(30,58,138,0.22)]">
              <div className="relative flex h-full w-full items-center justify-center rounded-[11px] border border-white/35 bg-gradient-to-b from-white/15 to-white/[0.03]">
                <span className="absolute top-1.5 left-1.5 h-1.5 w-1.5 rounded-full bg-white/50" />
                <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-white/50" />
                <span className="absolute bottom-1.5 left-1.5 h-1.5 w-1.5 rounded-full bg-white/50" />
                <span className="absolute bottom-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-white/50" />
                <svg
                  viewBox="0 0 40 40"
                  className="h-9 w-9 text-white/95"
                  fill="none"
                >
                  <path
                    d="M20 4L24.4 15.6L36 20L24.4 24.4L20 36L15.6 24.4L4 20L15.6 15.6L20 4Z"
                    fill="currentColor"
                    fillOpacity="0.24"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <circle cx="20" cy="20" r="3" fill="currentColor" />
                </svg>
              </div>
            </div>
          </div>

          <h1 className="font-display text-[2.65rem] sm:text-5xl font-extrabold leading-tight tracking-tight bg-gradient-to-r from-blue-700 via-indigo-600 to-rose-500 bg-clip-text text-transparent">
            Memory Match
          </h1>

          <p className="mt-2 max-w-xs text-sm sm:text-base font-medium text-slate-600">
            Flip cards, find matching emoji pairs, and beat your best score.
          </p>

          {/* Best Score Card */}
          <div className="mt-6 grid w-full grid-cols-2 divide-x divide-slate-200/80 rounded-2xl border border-white/90 bg-white/90 py-3.5 shadow-sm backdrop-blur-xs">
            <div className="px-3">
              <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-500">
                <Trophy className="h-3.5 w-3.5 text-amber-500" />
                <span>Best Score</span>
              </div>
              <div className="mt-0.5 font-display text-2xl font-bold tabular-nums text-blue-600">
                {overallBestScore ? `${overallBestScore.score}` : '0'}
              </div>
              {overallBestScore && (
                <div className="text-[11px] font-medium text-slate-400">
                  Level {overallBestScore.level}
                </div>
              )}
            </div>

            <div className="px-3">
              <div className="text-xs font-semibold text-slate-500">Progress</div>
              <div className="mt-0.5 font-display text-2xl font-bold tabular-nums text-slate-900">
                Lv {highestUnlockedLevel}/{MAX_LEVEL}
              </div>
              <div className="text-[11px] font-medium text-slate-400">Unlocked</div>
            </div>
          </div>
        </main>

        {/* Bottom Thumb-Friendly Actions: Play & Level */}
        <footer className="w-full space-y-3 pt-2">
          <button
            type="button"
            onClick={onPlayHighestLevel}
            className="flex min-h-[54px] w-full touch-manipulation items-center justify-center gap-2.5 rounded-2xl bg-orange-500 px-6 py-3.5 font-display text-lg font-bold text-white shadow-[0_5px_0_0_#c2410c] transition-all duration-150 hover:bg-orange-600 active:translate-y-0.5 active:shadow-[0_2px_0_0_#c2410c] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F8FF] whitespace-nowrap"
          >
            <Play className="h-5 w-5 fill-current" />
            <span>Play</span>
          </button>

          <button
            type="button"
            onClick={onOpenLevelSelect}
            className="flex min-h-[50px] w-full touch-manipulation items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white/95 px-6 py-3 font-display text-base font-bold text-slate-800 shadow-[0_4px_0_0_#cbd5e1] transition-all duration-150 hover:bg-white active:translate-y-0.5 active:shadow-[0_2px_0_0_#cbd5e1] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F8FF] whitespace-nowrap"
          >
            <Layers className="h-5 w-5 text-blue-600" />
            <span>Level</span>
          </button>
        </footer>
      </div>
    </div>
  );
}
