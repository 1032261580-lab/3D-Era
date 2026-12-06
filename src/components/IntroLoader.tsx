import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { STUDIO_DESIGNER } from '../data/projects';
import { BrandMark } from './MotionPrimitives';

const MIN_VISIBLE_MS = 1400;
const MAX_VISIBLE_MS = 2600;
const EXIT_MS = 850;

interface IntroLoaderProps {
  onReady: () => void;
}

export function IntroLoader({ onReady }: IntroLoaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [exiting, setExiting] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const minMs = prefersReducedMotion ? 180 : MIN_VISIBLE_MS;
    const maxMs = prefersReducedMotion ? 260 : MAX_VISIBLE_MS;
    const exitMs = prefersReducedMotion ? 120 : EXIT_MS;

    let finished = false;
    let minTimer: number | undefined;
    let maxTimer: number | undefined;
    let unmountTimer: number | undefined;

    const triggerExit = () => {
      if (finished) return;
      finished = true;
      setExiting(true);
      onReady();
      unmountTimer = window.setTimeout(() => {
        setMounted(false);
      }, exitMs);
    };

    const scheduleMinReveal = () => {
      minTimer = window.setTimeout(triggerExit, minMs);
    };

    if (document.readyState === 'complete') {
      scheduleMinReveal();
    } else {
      window.addEventListener('load', scheduleMinReveal, { once: true });
    }

    maxTimer = window.setTimeout(triggerExit, maxMs);

    return () => {
      window.removeEventListener('load', scheduleMinReveal);
      if (minTimer) window.clearTimeout(minTimer);
      if (maxTimer) window.clearTimeout(maxTimer);
      if (unmountTimer) window.clearTimeout(unmountTimer);
    };
  }, [onReady, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {mounted && (
        <motion.div
          aria-hidden={exiting}
          initial={{ y: '0%' }}
          animate={exiting ? { y: '-105%' } : { y: '0%' }}
          transition={{
            duration: prefersReducedMotion ? 0.12 : EXIT_MS / 1000,
            ease: [0.65, 0, 0.35, 1],
          }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-8 bg-[#0B0B0D] text-[#F4F0E8]"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: 'spring',
              stiffness: 200,
              damping: 22,
            }}
            className="flex items-center gap-3"
          >
            <BrandMark className="h-7 w-7 text-[#D2AF7F]" />
            <span className="font-display text-2xl font-medium tracking-[0.22em] uppercase text-[#F4F0E8]">
              {STUDIO_DESIGNER.company}
            </span>
          </motion.div>

          <div className="h-px w-40 overflow-hidden rounded-full bg-[#F4F0E8]/18">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                delay: prefersReducedMotion ? 0 : 0.12,
                duration: prefersReducedMotion ? 0.16 : (MIN_VISIBLE_MS - 120) / 1000,
                ease: [0.65, 0, 0.35, 1],
              }}
              className="h-full w-full origin-left bg-[#D2AF7F]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
