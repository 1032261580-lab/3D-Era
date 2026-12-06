import { ArrowRight } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

export function BrandMark({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <polygon points="12 2.5 20.5 7.25 20.5 16.75 12 21.5 3.5 16.75 3.5 7.25" />
      <path d="M3.5 7.25 12 12l8.5-4.75" />
      <path d="M12 12v9.5" />
    </svg>
  );
}

interface ClipWordsProps {
  text: string;
  trigger?: boolean;
  wordStaggerMs?: number;
  baseDelayMs?: number;
  durationMs?: number;
  className?: string;
}

export function ClipWords({
  text,
  trigger = true,
  wordStaggerMs = 140,
  baseDelayMs = 0,
  durationMs = 1050,
  className = '',
}: ClipWordsProps) {
  const words = text.split(' ');
  return (
    <span className={className}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden pb-[0.12em] align-bottom"
        >
          <motion.span
            initial={{ y: '115%', opacity: 0 }}
            animate={trigger ? { y: '0%', opacity: 1 } : { y: '115%', opacity: 0 }}
            transition={{
              duration: durationMs / 1000,
              delay: (baseDelayMs + index * wordStaggerMs) / 1000,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="inline-block will-change-transform"
          >
            {word}
          </motion.span>
          {index < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </span>
  );
}

interface StackedLinesProps {
  lines: string[];
  trigger?: boolean;
  inView?: boolean;
  staggerMs?: number;
  baseDelayMs?: number;
  durationMs?: number;
  className?: string;
  lineClassName?: string;
}

export function StackedLines({
  lines,
  trigger = true,
  inView = false,
  staggerMs = 120,
  baseDelayMs = 0,
  durationMs = 950,
  className = '',
  lineClassName = '',
}: StackedLinesProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const isVisible = useInView(containerRef, { once: true, amount: 0.05 });
  const shouldReveal = inView ? isVisible : trigger;

  return (
    <span ref={containerRef} className={`block ${className}`}>
      {lines.map((line, index) => (
        <span
          key={`${line}-${index}`}
          className="block overflow-hidden pb-[0.14em]"
        >
          <motion.span
            initial={{ y: '115%', opacity: 0 }}
            animate={shouldReveal ? { y: '0%', opacity: 1 } : { y: '115%', opacity: 0 }}
            transition={{
              duration: durationMs / 1000,
              delay: (baseDelayMs + index * staggerMs) / 1000,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`block will-change-transform ${lineClassName}`}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

interface SpringArrowButtonProps {
  direction: 'prev' | 'next';
  variant?: 'outline' | 'solid';
  label: string;
  onClick: () => void;
}

export function SpringArrowButton({
  direction,
  variant = 'outline',
  label,
  onClick,
}: SpringArrowButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`group inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#D2AF7F] sm:h-12 sm:w-12 ${
        variant === 'solid'
          ? 'border-[#EAE3D5] bg-[#EAE3D5] text-[#0B0B0D] hover:border-[#FFFFFF] hover:bg-[#FFFFFF]'
          : 'border-[#F4F0E8]/20 bg-[#15151A] text-[#F4F0E8] hover:border-[#C8A474]'
      }`}
    >
      <ArrowRight
        aria-hidden="true"
        className={`h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover:scale-115 ${
          direction === 'prev' ? 'rotate-180' : ''
        }`}
      />
    </button>
  );
}

interface CarouselDotsProps {
  count: number;
  activeIndex: number;
  onSelect: (index: number) => void;
  getLabel: (index: number) => string;
}

export function CarouselDots({
  count,
  activeIndex,
  onSelect,
  getLabel,
}: CarouselDotsProps) {
  return (
    <div className="flex items-center gap-2" role="tablist" aria-label="Plate selection">
      {Array.from({ length: count }).map((_, idx) => {
        const active = idx === activeIndex;
        return (
          <button
            key={idx}
            type="button"
            role="tab"
            aria-selected={active}
            aria-current={active ? 'true' : undefined}
            aria-label={getLabel(idx)}
            onClick={() => onSelect(idx)}
            className="p-1.5 focus-visible:outline-2 focus-visible:outline-[#D2AF7F]"
          >
            <span
              className={`block h-1.5 rounded-full transition-all duration-300 ${
                active
                  ? 'w-6 bg-[#D2AF7F]'
                  : 'w-2 bg-[#F4F0E8]/25 hover:bg-[#F4F0E8]/50'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}
