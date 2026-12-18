import {Check} from 'lucide-react';
import type {CardItem} from '../utils/game';

interface MemoryCardProps {
  card: CardItem;
  index: number;
  disabled: boolean;
  compact?: boolean;
  onSelect: (index: number) => void;
}

export function MemoryCard({
  card,
  index,
  disabled,
  compact = false,
  onSelect,
}: MemoryCardProps) {
  const isRevealed = card.isFlipped || card.isMatched;

  const ariaLabel = card.isMatched
    ? `Card ${index + 1}, ${card.label}, matched`
    : card.isFlipped
      ? `Card ${index + 1}, ${card.label}, revealed`
      : `Card ${index + 1}, face down`;

  return (
    <button
      type="button"
      onClick={() => onSelect(index)}
      disabled={disabled || isRevealed}
      aria-label={ariaLabel}
      aria-pressed={isRevealed}
      className="card-perspective group relative aspect-square w-full touch-manipulation select-none rounded-2xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F8FF] active:scale-[0.95] transition-transform duration-150 disabled:active:scale-100"
    >
      <div
        className={`card-inner rounded-2xl ${isRevealed ? 'is-flipped' : ''} ${
          card.isMatched ? 'is-matched' : ''
        }`}
      >
        {/* Card Back (Face-Down) */}
        <div
          aria-hidden="true"
          className={`card-face flex items-center justify-center rounded-2xl border border-sky-300/60 bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-700 shadow-[0_4px_0_0_#1e3a8a,0_6px_14px_rgba(30,58,138,0.16)] group-hover:from-sky-400 group-hover:via-blue-600 group-hover:to-indigo-600 ${
            compact ? 'p-1' : 'p-1.5'
          }`}
        >
          <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[11px] border border-white/35 bg-gradient-to-b from-white/15 to-white/[0.03]">
            {/* Subtle corner pips */}
            <span className="absolute top-1 left-1 h-1.5 w-1.5 rounded-full bg-white/45" />
            <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-white/45" />
            <span className="absolute bottom-1 left-1 h-1.5 w-1.5 rounded-full bg-white/45" />
            <span className="absolute bottom-1 right-1 h-1.5 w-1.5 rounded-full bg-white/45" />

            <svg
              viewBox="0 0 40 40"
              className={`${
                compact ? 'h-6 w-6 sm:h-7 sm:w-7' : 'h-8 w-8 sm:h-9 sm:w-9'
              } text-white/90 drop-shadow-xs`}
              fill="none"
              aria-hidden="true"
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

        {/* Card Front (Revealed Emoji Face) */}
        <div
          aria-hidden="true"
          className={`card-face card-face-front flex items-center justify-center rounded-2xl border-2 transition-colors duration-200 ${
            compact ? 'p-1' : 'p-1.5'
          } ${
            card.isMatched
              ? 'border-emerald-400 bg-white shadow-[0_3px_0_0_#10b981,0_5px_12px_rgba(16,185,129,0.2)]'
              : 'border-white/90 bg-white shadow-[0_4px_0_0_#cbd5e1,0_6px_14px_rgba(15,23,42,0.12)]'
          }`}
        >
          <div
            className={`flex h-full w-full items-center justify-center rounded-[11px] border ${
              card.isMatched
                ? 'border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-100/80'
                : `${card.ringTint} ${card.faceTint}`
            }`}
          >
            <span
              className={`${
                compact
                  ? 'text-[1.85rem] sm:text-[2.45rem]'
                  : 'text-[2.25rem] sm:text-5xl'
              } leading-none drop-shadow-[0_2px_2px_rgba(15,23,42,0.12)]`}
            >
              {card.emoji}
            </span>
          </div>

          {card.isMatched && (
            <span
              className={`absolute top-1 right-1 flex items-center justify-center rounded-full bg-emerald-500 text-white shadow-xs ring-2 ring-white ${
                compact ? 'h-4 w-4' : 'h-5 w-5'
              }`}
            >
              <Check className={`${compact ? 'h-2.5 w-2.5' : 'h-3 w-3'} stroke-[3]`} />
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
