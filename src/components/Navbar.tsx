import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  onOpenCommission: () => void;
}

const NAV_LINKS = [
  { label: 'Works', href: '#projects' },
  { label: 'Interiors', href: '#interiors' },
  { label: 'Spotlight', href: '#spotlight' },
  { label: 'Team', href: '#practice' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenCommission }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#F4F0E8]/10 bg-[#0B0B0D]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-6 py-3.5 lg:px-10">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#"
          className="font-display text-lg font-semibold tracking-[0.18em] text-[#F4F0E8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D2AF7F]"
        >
          3dera
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#B4ADA2] transition-colors duration-200 hover:text-[#F4F0E8] hover:underline hover:decoration-[#C8A474] hover:underline-offset-8 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D2AF7F]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCommission}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#EAE3D5] px-4 py-2 text-xs font-semibold text-[#0B0B0D] transition-colors duration-200 hover:bg-[#FFFFFF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D2AF7F]"
          >
            Contact Designer
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#F4F0E8]/15 text-[#F4F0E8] md:hidden focus-visible:outline-2 focus-visible:outline-[#D2AF7F]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Compact mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#F4F0E8]/10 bg-[#131317] px-6 py-4 md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm font-medium text-[#B4ADA2] hover:text-[#F4F0E8]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCommission();
              }}
              className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-[#EAE3D5] px-4 py-2.5 text-sm font-semibold text-[#0B0B0D] hover:bg-[#FFFFFF]"
            >
              Contact Designer
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
