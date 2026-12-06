import { ArrowUpRight, Instagram, MessageCircle, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect } from 'react';
import { STUDIO_DESIGNER } from '../data/projects';
import { BrandMark } from './MotionPrimitives';

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
  onOpenCommission: () => void;
  onNavigateSection: (href: string) => void;
}

const OVERLAY_LINKS = [
  { label: 'Exterior', href: '#projects' },
  { label: 'Interiors', href: '#interiors' },
  { label: 'Team', href: '#practice' },
  { label: 'Contact', href: '#contact' },
];

export function MenuOverlay({
  open,
  onClose,
  onOpenCommission,
  onNavigateSection,
}: MenuOverlayProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full navigation menu"
          className="fixed inset-0 z-[70] flex flex-col"
        >
          {/* Obsidian Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0B0B0D]/96 backdrop-blur-xl"
          />

          {/* Overlay Panel */}
          <motion.div
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ type: 'spring', stiffness: 220, damping: 28 }}
            className="relative z-10 mx-auto flex h-full w-full max-w-[1280px] flex-col justify-between px-6 py-5 lg:px-10 lg:py-7"
          >
            {/* Top Bar Mirror */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-[#F4F0E8]">
                <BrandMark className="h-5 w-5 text-[#D2AF7F]" />
                <span className="font-display text-base font-medium tracking-[0.2em] uppercase">
                  {STUDIO_DESIGNER.company}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F4F0E8]/15 bg-[#15151A] text-[#F4F0E8] transition-colors duration-200 hover:border-[#C8A474] hover:bg-[#1E1E25] focus-visible:outline-2 focus-visible:outline-[#D2AF7F]"
              >
                <X
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover:rotate-90"
                />
              </button>
            </div>

            {/* Oversized Spring Staggered Navigation Links */}
            <nav aria-label="Full Screen Navigation" className="my-auto flex flex-col gap-2 py-8">
              {OVERLAY_LINKS.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    type: 'spring',
                    stiffness: 200,
                    damping: 26,
                    delay: (120 + index * 70) / 1000,
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    onClose();
                    onNavigateSection(link.href);
                  }}
                  className="block w-fit font-display text-4xl font-semibold tracking-tight text-[#F4F0E8] transition-colors duration-200 hover:text-[#D2AF7F] sm:text-6xl lg:text-7xl focus-visible:outline-2 focus-visible:outline-[#D2AF7F]"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            {/* Bottom Actions & Direct Contact Row */}
            <div className="flex flex-col justify-between gap-5 border-t border-[#F4F0E8]/12 pt-6 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCommission();
                }}
                className="group inline-flex w-fit items-center gap-2 rounded-full bg-[#EAE3D5] px-6 py-3 text-xs font-semibold tracking-wider uppercase text-[#0B0B0D] transition-colors duration-200 hover:bg-[#FFFFFF]"
              >
                Schedule Consultation
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-200 md:group-hover:translate-x-1"
                />
              </button>

              <div className="flex flex-wrap items-center gap-6 text-xs text-[#B4ADA2]">
                <a
                  href={STUDIO_DESIGNER.phoneUrl}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#F4F0E8]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#D2AF7F]" aria-hidden="true" />
                  +91 {STUDIO_DESIGNER.phoneNumber}
                </a>
                <a
                  href={STUDIO_DESIGNER.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#F4F0E8]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#D2AF7F]" aria-hidden="true" />
                  +91 {STUDIO_DESIGNER.whatsappNumber}
                </a>
                <a
                  href={STUDIO_DESIGNER.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#D2AF7F]"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#D2AF7F]" aria-hidden="true" />
                  @{STUDIO_DESIGNER.instagramHandle}
                </a>
                <span>{STUDIO_DESIGNER.location}</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
