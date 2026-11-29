export interface KoseraMarkProps {
  size?: number;
  className?: string;
  decorative?: boolean;
}

export interface KoseraLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
  wordmarkClassName?: string;
}

const SIZE_CONFIG = {
  sm: { mark: 24, gap: 'gap-2', text: 'text-base' },
  md: { mark: 28, gap: 'gap-2.5', text: 'text-lg' },
  lg: { mark: 30, gap: 'gap-2.5', text: 'text-xl' },
} as const;

/**
 * Architectural modular "K" monogram mark for Kosera.
 */
export function KoseraMark({
  size = 28,
  className,
  decorative = false,
}: KoseraMarkProps) {
  const accessibilityProps = decorative
    ? { 'aria-hidden': true as const }
    : { role: 'img' as const, 'aria-label': 'Kosera' };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      {...accessibilityProps}
    >
      <rect width="64" height="64" rx="16" fill="#1E6B52" />
      <rect x="15" y="14" width="9" height="36" rx="2" fill="#FFFFFF" />
      <path d="M27 30.4L39.2 14H49L35.8 30.4H27Z" fill="#D96B38" />
      <path d="M27 33.6H35.8L49 50H39.2L27 33.6Z" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Brand lockup combining the Kosera monogram mark with the uppercase wordmark.
 */
export function KoseraLogo({
  size = 'md',
  showWordmark = true,
  className,
  wordmarkClassName,
}: KoseraLogoProps) {
  const { mark, gap, text } = SIZE_CONFIG[size];
  const containerClasses = [
    'inline-flex items-center shrink-0',
    showWordmark ? gap : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  const textClasses = [
    'font-bold tracking-[-0.03em] leading-none text-[var(--ink-primary)]',
    text,
    wordmarkClassName ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={containerClasses}>
      <KoseraMark size={mark} decorative={showWordmark} className="shrink-0" />
      {showWordmark && <span className={textClasses}>KOSERA</span>}
    </span>
  );
}

export default KoseraLogo;
