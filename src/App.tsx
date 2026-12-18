import {useCallback, useEffect, useRef, useState} from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Home,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {HomeScreen} from './components/HomeScreen';
import {LevelSelectModal} from './components/LevelSelectModal';
import {MemoryCard} from './components/MemoryCard';
import {WinModal} from './components/WinModal';
import {
  type BestRecord,
  calculateTimeBonus,
  type CardItem,
  createShuffledDeck,
  formatTime,
  type GameStatus,
  getLevelConfig,
  type LevelConfig,
  loadBestRecord,
  loadHighestUnlockedLevel,
  loadOverallBestScore,
  MATCH_POINTS,
  MAX_LEVEL,
  MISMATCH_PENALTY,
  saveBestRecordIfBetter,
  saveHighestUnlockedLevel,
} from './utils/game';
import {playFlipSound, playMatchSound, playWinSound} from './utils/sound';

const MISMATCH_DELAY_MS = 1000;

type AppScreen = 'HOME' | 'PLAYING';

function getBoardLayoutClasses(config: LevelConfig): {
  containerClass: string;
  cardWidthClass: string;
} {
  const {cols, rows} = config;
  if (cols === 3) {
    if (rows <= 2) {
      return {
        containerClass: 'gap-3 sm:gap-4 max-w-[min(340px,calc((100dvh-250px)*3/2))]',
        cardWidthClass: 'w-[calc((100%-24px)/3)] sm:w-[calc((100%-32px)/3)]',
      };
    }
    return {
      containerClass: 'gap-2.5 sm:gap-3 max-w-[min(340px,calc((100dvh-265px)*3/4))]',
      cardWidthClass: 'w-[calc((100%-20px)/3)] sm:w-[calc((100%-24px)/3)]',
    };
  }

  if (cols === 5) {
    if (rows <= 2) {
      return {
        containerClass: 'gap-1.5 sm:gap-2.5 max-w-[min(440px,calc((100dvh-250px)*5/2))]',
        cardWidthClass: 'w-[calc((100%-24px)/5)] sm:w-[calc((100%-40px)/5)]',
      };
    }
    return {
      containerClass: 'gap-1.5 sm:gap-2.5 max-w-[min(440px,calc((100dvh-265px)*5/4))]',
      cardWidthClass: 'w-[calc((100%-24px)/5)] sm:w-[calc((100%-40px)/5)]',
    };
  }

  // cols === 4
  if (rows <= 2) {
    return {
      containerClass: 'gap-2.5 sm:gap-3.5 max-w-[min(430px,calc((100dvh-250px)*2))]',
      cardWidthClass: 'w-[calc((100%-30px)/4)] sm:w-[calc((100%-42px)/4)]',
    };
  }
  if (rows === 3) {
    return {
      containerClass: 'gap-2.5 sm:gap-3.5 max-w-[min(430px,calc((100dvh-255px)*4/3))]',
      cardWidthClass: 'w-[calc((100%-30px)/4)] sm:w-[calc((100%-42px)/4)]',
    };
  }
  if (rows === 4) {
    return {
      containerClass: 'gap-2 sm:gap-3 max-w-[min(440px,calc(100dvh-268px))]',
      cardWidthClass: 'w-[calc((100%-24px)/4)] sm:w-[calc((100%-36px)/4)]',
    };
  }
  if (rows === 5) {
    return {
      containerClass: 'gap-2 sm:gap-3 max-w-[min(430px,calc((100dvh-268px)*4/5))]',
      cardWidthClass: 'w-[calc((100%-24px)/4)] sm:w-[calc((100%-36px)/4)]',
    };
  }
  return {
    containerClass: 'gap-1.5 sm:gap-2.5 max-w-[min(420px,calc((100dvh-265px)*2/3))]',
    cardWidthClass: 'w-[calc((100%-18px)/4)] sm:w-[calc((100%-30px)/4)]',
  };
}

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('HOME');
  const [showLevelSelect, setShowLevelSelect] = useState(false);

  const [currentLevel, setCurrentLevel] = useState(1);
  const [highestUnlockedLevel, setHighestUnlockedLevel] = useState<number>(() =>
    loadHighestUnlockedLevel(),
  );
  const [overallBestScore, setOverallBestScore] = useState<{
    score: number;
    level: number;
  } | null>(() => loadOverallBestScore());

  const [cards, setCards] = useState<CardItem[]>(() => createShuffledDeck(1));
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [isLocked, setIsLocked] = useState(false);
  const [score, setScore] = useState(0);
  const [timeBonus, setTimeBonus] = useState(0);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [status, setStatus] = useState<GameStatus>('IDLE');
  const [showWinModal, setShowWinModal] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [bestRecord, setBestRecord] = useState<BestRecord | null>(() => loadBestRecord(1));
  const [isNewBest, setIsNewBest] = useState(false);

  const startedAtRef = useRef<number | null>(null);
  const mismatchTimerRef = useRef<number | null>(null);
  const winTimerRef = useRef<number | null>(null);

  const levelConfig = getLevelConfig(currentLevel);

  const clearPendingTimers = useCallback(() => {
    if (mismatchTimerRef.current !== null) {
      window.clearTimeout(mismatchTimerRef.current);
      mismatchTimerRef.current = null;
    }
    if (winTimerRef.current !== null) {
      window.clearTimeout(winTimerRef.current);
      winTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (screen !== 'PLAYING' || status !== 'PLAYING') return;

    if (startedAtRef.current === null) {
      startedAtRef.current = Date.now() - seconds * 1000;
    }

    const intervalId = window.setInterval(() => {
      if (startedAtRef.current !== null) {
        const elapsed = Math.floor((Date.now() - startedAtRef.current) / 1000);
        setSeconds(elapsed);
      }
    }, 250);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [screen, status, seconds]);

  useEffect(() => {
    return () => {
      clearPendingTimers();
    };
  }, [clearPendingTimers]);

  const matchedPairs = cards.filter((card) => card.isMatched).length / 2;

  const startLevel = useCallback(
    (targetLevel: number) => {
      clearPendingTimers();
      startedAtRef.current = null;
      setCurrentLevel(targetLevel);
      setCards(createShuffledDeck(targetLevel));
      setFlippedIndices([]);
      setIsLocked(false);
      setScore(0);
      setTimeBonus(0);
      setMoves(0);
      setSeconds(0);
      setStatus('IDLE');
      setShowWinModal(false);
      setIsNewBest(false);
      setBestRecord(loadBestRecord(targetLevel));
      setShowLevelSelect(false);
      setScreen('PLAYING');
    },
    [clearPendingTimers],
  );

  const handleGoHome = useCallback(() => {
    clearPendingTimers();
    startedAtRef.current = null;
    setStatus('IDLE');
    setShowWinModal(false);
    setShowLevelSelect(false);
    setOverallBestScore(loadOverallBestScore());
    setScreen('HOME');
  }, [clearPendingTimers]);

  const handleSelectLevel = useCallback(
    (levelNumber: number) => {
      if (levelNumber < 1 || levelNumber > highestUnlockedLevel) return;
      startLevel(levelNumber);
    },
    [highestUnlockedLevel, startLevel],
  );

  const handleNextLevel = useCallback(() => {
    if (currentLevel >= MAX_LEVEL) return;
    startLevel(currentLevel + 1);
  }, [currentLevel, startLevel]);

  const handleCardSelect = useCallback(
    (index: number) => {
      if (isLocked || status === 'WON') return;

      const targetCard = cards[index];
      if (!targetCard || targetCard.isFlipped || targetCard.isMatched) return;

      if (status === 'IDLE') {
        startedAtRef.current = Date.now();
        setStatus('PLAYING');
      }

      playFlipSound(soundEnabled);

      // Reveal tapped card immediately
      const nextCards = cards.map((card, i) =>
        i === index ? {...card, isFlipped: true} : card,
      );
      setCards(nextCards);

      if (flippedIndices.length === 0) {
        setFlippedIndices([index]);
        return;
      }

      const firstIndex = flippedIndices[0];
      const firstCard = nextCards[firstIndex];
      const nextMoves = moves + 1;
      setMoves(nextMoves);

      if (firstCard.pairId === targetCard.pairId) {
        // Match found: award points and keep both open
        const nextMatchScore = score + MATCH_POINTS;
        const matchedDeck = nextCards.map((card, i) =>
          i === firstIndex || i === index
            ? {...card, isFlipped: true, isMatched: true}
            : card,
        );
        setCards(matchedDeck);
        setFlippedIndices([]);

        const totalMatched = matchedDeck.filter((c) => c.isMatched).length;
        if (totalMatched === matchedDeck.length) {
          const finalSeconds =
            startedAtRef.current !== null
              ? Math.floor((Date.now() - startedAtRef.current) / 1000)
              : seconds;
          const bonus = calculateTimeBonus(currentLevel, finalSeconds);
          const finalScore = nextMatchScore + bonus;

          setSeconds(finalSeconds);
          setTimeBonus(bonus);
          setScore(finalScore);
          setStatus('WON');

          if (currentLevel < MAX_LEVEL && currentLevel + 1 > highestUnlockedLevel) {
            const unlocked = saveHighestUnlockedLevel(currentLevel + 1);
            setHighestUnlockedLevel(unlocked);
          }

          const result = saveBestRecordIfBetter(
            currentLevel,
            finalScore,
            nextMoves,
            finalSeconds,
          );
          setBestRecord(result.best);
          setIsNewBest(result.isNewBest);
          setOverallBestScore(loadOverallBestScore());

          playWinSound(soundEnabled);
          winTimerRef.current = window.setTimeout(() => {
            setShowWinModal(true);
            winTimerRef.current = null;
          }, 340);
        } else {
          setScore(nextMatchScore);
          playMatchSound(soundEnabled);
        }
      } else {
        // No match: apply small penalty, keep open for 1 second, then flip both back
        setScore((prev) => Math.max(0, prev - MISMATCH_PENALTY));
        setFlippedIndices([firstIndex, index]);
        setIsLocked(true);

        mismatchTimerRef.current = window.setTimeout(() => {
          setCards((prev) =>
            prev.map((card, i) =>
              i === firstIndex || i === index ? {...card, isFlipped: false} : card,
            ),
          );
          setFlippedIndices([]);
          setIsLocked(false);
          mismatchTimerRef.current = null;
        }, MISMATCH_DELAY_MS);
      }
    },
    [
      cards,
      currentLevel,
      flippedIndices,
      highestUnlockedLevel,
      isLocked,
      moves,
      score,
      seconds,
      soundEnabled,
      status,
    ],
  );

  if (screen === 'HOME') {
    return (
      <>
        <HomeScreen
          highestUnlockedLevel={highestUnlockedLevel}
          overallBestScore={overallBestScore}
          soundEnabled={soundEnabled}
          onToggleSound={() => setSoundEnabled((prev) => !prev)}
          onPlayHighestLevel={() => startLevel(highestUnlockedLevel)}
          onOpenLevelSelect={() => setShowLevelSelect(true)}
        />
        {showLevelSelect && (
          <LevelSelectModal
            highestUnlockedLevel={highestUnlockedLevel}
            onSelectLevel={handleSelectLevel}
            onClose={() => setShowLevelSelect(false)}
          />
        )}
      </>
    );
  }

  const isCompactGrid = levelConfig.rows >= 5 || levelConfig.cols === 5;
  const {containerClass, cardWidthClass} = getBoardLayoutClasses(levelConfig);

  return (
    <div className="min-h-[100dvh] w-full bg-[#F4F8FF] bg-[radial-gradient(circle_at_10%_8%,#bfdbfe_0%,transparent_42%),radial-gradient(circle_at_92%_14%,#fbcfe8_0%,transparent_38%),radial-gradient(circle_at_50%_94%,#fde68a_0%,transparent_45%)] text-slate-900 flex flex-col items-center justify-between px-4 pt-2.5 pb-[max(0.85rem,env(safe-area-inset-bottom))] sm:py-5">
      <div className="w-full max-w-[440px] sm:max-w-[480px] flex flex-1 flex-col justify-between gap-2 sm:gap-4">
        {/* Top Bar, Level Selector & Scoreboard */}
        <header className="w-full space-y-2 sm:space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleGoHome}
              aria-label="Back to Home screen"
              className="flex min-h-[44px] min-w-[44px] touch-manipulation items-center justify-center rounded-xl border border-white/80 bg-white/90 text-slate-700 shadow-sm backdrop-blur-xs transition-colors hover:bg-white active:scale-95 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-blue-500"
            >
              <Home className="h-5 w-5 text-slate-700" />
            </button>

            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-blue-700 via-indigo-600 to-rose-500 bg-clip-text text-transparent">
              Memory Match
            </h1>

            <button
              type="button"
              onClick={() => setSoundEnabled((prev) => !prev)}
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

          {/* Compact 50-Level Navigation Bar */}
          <nav
            aria-label="Level navigation"
            className="flex items-center gap-1.5"
          >
            <button
              type="button"
              disabled={currentLevel <= 1}
              onClick={() => handleSelectLevel(currentLevel - 1)}
              aria-label="Previous level"
              className="flex min-h-[42px] min-w-[42px] touch-manipulation items-center justify-center rounded-xl border border-white/90 bg-white/90 text-slate-700 shadow-xs transition-colors hover:bg-white active:scale-95 disabled:opacity-40 disabled:active:scale-100 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-blue-500"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => setShowLevelSelect(true)}
              aria-label={`Level ${currentLevel} of ${MAX_LEVEL}, ${levelConfig.themeLabel}. Open level selector`}
              className="flex min-h-[42px] flex-1 touch-manipulation items-center justify-center gap-1.5 rounded-xl border border-white/90 bg-white/90 px-3 py-1.5 text-sm font-bold text-slate-800 shadow-xs transition-colors hover:bg-white active:scale-[0.99] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-blue-500 whitespace-nowrap"
            >
              <span className="font-display text-blue-600 tabular-nums">
                Level {currentLevel}/{MAX_LEVEL}
              </span>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="truncate text-xs sm:text-sm font-semibold text-slate-600">
                {levelConfig.themeLabel}
              </span>
              <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
            </button>

            <button
              type="button"
              disabled={currentLevel >= highestUnlockedLevel}
              onClick={() => handleSelectLevel(currentLevel + 1)}
              aria-label="Next unlocked level"
              className="flex min-h-[42px] min-w-[42px] touch-manipulation items-center justify-center rounded-xl border border-white/90 bg-white/90 text-slate-700 shadow-xs transition-colors hover:bg-white active:scale-95 disabled:opacity-40 disabled:active:scale-100 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-blue-500"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </nav>

          {/* Unified Metrics Bar */}
          <div
            aria-label="Game statistics"
            className="grid grid-cols-4 divide-x divide-slate-200/80 rounded-2xl border border-white/90 bg-white/90 py-2 sm:py-2.5 shadow-sm backdrop-blur-xs"
          >
            <div className="px-1.5 text-center">
              <div className="text-[11px] font-semibold text-slate-500">Score</div>
              <div className="font-display text-lg sm:text-xl font-bold tabular-nums text-blue-600">
                {score}
              </div>
            </div>

            <div className="px-1.5 text-center">
              <div className="text-[11px] font-semibold text-slate-500">Moves</div>
              <div className="font-display text-lg sm:text-xl font-bold tabular-nums text-slate-900">
                {moves}
              </div>
            </div>

            <div className="px-1.5 text-center">
              <div className="text-[11px] font-semibold text-slate-500">Time</div>
              <div className="font-display text-lg sm:text-xl font-bold tabular-nums text-slate-900">
                {formatTime(seconds)}
              </div>
            </div>

            <div className="px-1.5 text-center">
              <div className="text-[11px] font-semibold text-slate-500">Pairs</div>
              <div className="font-display text-lg sm:text-xl font-bold tabular-nums text-emerald-600">
                {matchedPairs}/{levelConfig.pairs}
              </div>
            </div>
          </div>

          {bestRecord && (
            <div className="flex items-center justify-center gap-2 text-xs font-medium text-slate-500 tabular-nums">
              <span>Lv {currentLevel} Best: {bestRecord.score} pts</span>
              <span aria-hidden="true">·</span>
              <span>{bestRecord.moves} moves</span>
              <span aria-hidden="true">·</span>
              <span>{formatTime(bestRecord.seconds)}</span>
            </div>
          )}
        </header>

        {/* Responsive Multi-Level Touch Card Grid */}
        <main className="flex flex-1 items-center justify-center py-0.5">
          <div
            role="region"
            aria-label={`Level ${currentLevel} memory card board`}
            className={`flex w-full mx-auto flex-wrap justify-center ${containerClass}`}
          >
            {cards.map((card, index) => (
              <div key={`${currentLevel}-${card.uid}`} className={cardWidthClass}>
                <MemoryCard
                  card={card}
                  index={index}
                  compact={isCompactGrid}
                  disabled={isLocked || status === 'WON'}
                  onSelect={handleCardSelect}
                />
              </div>
            ))}
          </div>
        </main>

        {/* Thumb-Friendly Bottom Action */}
        <footer className="w-full pt-0.5">
          <button
            type="button"
            onClick={() => startLevel(currentLevel)}
            className="flex min-h-[48px] w-full touch-manipulation items-center justify-center gap-2 rounded-2xl bg-orange-500 px-6 py-2.5 font-display text-base font-bold text-white shadow-[0_4px_0_0_#c2410c] transition-all duration-150 hover:bg-orange-600 active:translate-y-0.5 active:shadow-[0_2px_0_0_#c2410c] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F8FF] whitespace-nowrap"
          >
            <RotateCcw className="h-5 w-5 stroke-[2.25]" />
            <span>New Game</span>
          </button>
        </footer>
      </div>

      {showLevelSelect && (
        <LevelSelectModal
          highestUnlockedLevel={highestUnlockedLevel}
          currentLevel={currentLevel}
          onSelectLevel={handleSelectLevel}
          onClose={() => setShowLevelSelect(false)}
        />
      )}

      {showWinModal && (
        <WinModal
          level={currentLevel}
          pairs={levelConfig.pairs}
          score={score}
          timeBonus={timeBonus}
          bestScore={bestRecord?.score ?? null}
          moves={moves}
          seconds={seconds}
          isNewBest={isNewBest}
          hasNextLevel={currentLevel < MAX_LEVEL}
          onNextLevel={handleNextLevel}
          onPlayAgain={() => startLevel(currentLevel)}
        />
      )}
    </div>
  );
}
