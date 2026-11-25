import React from 'react';

export type PaperClipTone = 'silver' | 'cobalt' | 'teal' | 'brass';

interface PaperClipProps {
  /** Metallic wire finish */
  tone?: PaperClipTone;
  /** Slight rotation angle in degrees for a hand-placed studio feel */
  rotate?: number;
  /** Positioning classes (e.g. "-top-4 right-5") */
  className?: string;
  /** Compact variant for smaller cards */
  size?: 'sm' | 'md';
}

const TONE_PALETTE: Record<
  PaperClipTone,
  { start: string; mid: string; end: string; highlight: string }
> = {
  silver: {
    start: '#64748B',
    mid: '#CBD5E1',
    end: '#475569',
    highlight: '#FFFFFF',
  },
  cobalt: {
    start: '#1550C8',
    mid: '#60A5FA',
    end: '#1F6BFF',
    highlight: '#DBEAFE',
  },
  teal: {
    start: '#008C80',
    mid: '#5EEAD4',
    end: '#00B8A9',
    highlight: '#CCFBF1',
  },
  brass: {
    start: '#B45309',
    mid: '#FCD34D',
    end: '#D97706',
    highlight: '#FEF3C7',
  },
};

/**
 * Realistic metallic bent-wire SVG paperclip accent.
 * Designed to straddle the top edge of floating studio cards with metallic
 * sheen, specular highlight wire, and realistic soft cast shadow.
 */
export const PaperClip: React.FC<PaperClipProps> = ({
  tone = 'silver',
  rotate = -6,
  className = '-top-4 right-5',
  size = 'md',
}) => {
  const colors = TONE_PALETTE[tone];
  const uid = React.useId().replace(/:/g, '');
  const gradId = `clip-grad-${uid}`;
  const dims = size === 'sm' ? 'h-9 w-5' : 'h-11 w-6';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute z-30 select-none ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <svg
        viewBox="0 0 28 54"
        className={`${dims} drop-shadow-[0_3px_3px_rgba(15,23,42,0.22)]`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="28" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={colors.start} />
            <stop offset="42%" stopColor={colors.mid} />
            <stop offset="100%" stopColor={colors.end} />
          </linearGradient>
        </defs>

        {/* Subtle wire shadow right behind the front loop */}
        <path
          d="M19.5 14 V38 C19.5 43.2 15.8 47 11.2 47 C6.6 47 3.5 43.2 3.5 38 V13 C3.5 7 7.8 3 13.5 3 C19.2 3 23.5 7 23.5 13 V33 C23.5 36.8 20.8 39.5 17.3 39.5 C13.8 39.5 11.2 36.8 11.2 33 V15.5"
          stroke="rgba(15, 23, 42, 0.14)"
          strokeWidth="4.2"
          strokeLinecap="round"
          transform="translate(1, 1.5)"
        />

        {/* Primary metallic wire path */}
        <path
          d="M19.5 14 V38 C19.5 43.2 15.8 47 11.2 47 C6.6 47 3.5 43.2 3.5 38 V13 C3.5 7 7.8 3 13.5 3 C19.2 3 23.5 7 23.5 13 V33 C23.5 36.8 20.8 39.5 17.3 39.5 C13.8 39.5 11.2 36.8 11.2 33 V15.5"
          stroke={`url(#${gradId})`}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Specular highlight ridge along the metallic wire */}
        <path
          d="M19.2 14.5 V37.8 C19.2 42.6 15.8 46.2 11.4 46.2 C7.2 46.2 4.1 42.6 4.1 37.8 V13.2 C4.1 7.6 8.2 3.8 13.5 3.8 C18.8 3.8 22.8 7.6 22.8 13.2 V32.8"
          stroke={colors.highlight}
          strokeOpacity="0.65"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};
