type Direction = 'up-right' | 'right' | 'left';

const PATHS: Record<Direction, string> = {
  'up-right': 'M3.5 8.5l5-5M4 3.5h4.5V8',
  right: 'M2.5 6h7M6.5 3l3 3-3 3',
  left: 'M9.5 6h-7M5.5 3l-3 3 3 3',
};

export function ArrowIcon({ direction = 'up-right' }: { direction?: Direction }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={PATHS[direction]} />
    </svg>
  );
}
