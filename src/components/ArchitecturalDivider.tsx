import { motion } from 'motion/react';

interface ArchitecturalDividerProps {
  backgroundColor?: string;
}

export function ArchitecturalDivider({ backgroundColor = '#0B0B0D' }: ArchitecturalDividerProps) {
  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden py-1"
      style={{ backgroundColor }}
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="h-px w-full origin-left bg-gradient-to-r from-[#F4F0E8]/20 via-[#C8A474]/35 to-transparent"
        />
      </div>
    </div>
  );
}
