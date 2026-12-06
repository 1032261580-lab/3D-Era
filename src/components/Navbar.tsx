interface NavbarProps {
  onOpenCommission: () => void;
  onOpenMenu: () => void;
  onNavigateSection: (href: string) => void;
}

const NAV_LINKS = [
  { label: 'Exterior', href: '#projects' },
  { label: 'Interiors', href: '#interiors' },
  { label: 'Team', href: '#practice' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({
  onOpenCommission,
  onOpenMenu,
  onNavigateSection,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#F4F0E8]/10 bg-[#0B0B0D]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-6 py-3.5 lg:px-10">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onNavigateSection('#top');
          }}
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
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection(link.href);
              }}
              className="text-sm font-medium text-[#B4ADA2] transition-colors duration-200 hover:text-[#F4F0E8] hover:underline hover:decoration-[#C8A474] hover:underline-offset-8 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D2AF7F]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + Fullscreen Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCommission}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#EAE3D5] px-4 py-2 text-xs font-semibold text-[#0B0B0D] transition-colors duration-200 hover:bg-[#FFFFFF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D2AF7F]"
          >
            Contact Designer
          </button>

          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
            className="inline-flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full border border-[#F4F0E8]/15 bg-[#F4F0E8]/10 text-[#F4F0E8] backdrop-blur transition-colors duration-200 hover:border-[#C8A474] hover:bg-[#F4F0E8]/20 focus-visible:outline-2 focus-visible:outline-[#D2AF7F]"
          >
            <span className="block h-px w-4 bg-current" aria-hidden="true" />
            <span className="block h-px w-4 bg-current" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
