import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#our-work' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onEnquireClick: () => void;
}

export function Navbar({ onEnquireClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        isScrolled || mobileOpen
          ? 'border-b border-[#d4af6a]/18 bg-[#0a0a0b]/95 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-[#0a0a0b]/85 via-[#0a0a0b]/45 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-10">
        {/* Zone 1: Single-element display wordmark */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="font-display shrink-0 whitespace-nowrap text-[1.75rem] font-semibold tracking-[0.18em] text-[#e7c98f] transition-colors hover:text-[#f5e3ba]"
        >
          {SITE_CONFIG.businessName}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative shrink-0 whitespace-nowrap py-1 text-[0.875rem] font-medium tracking-[0.02em] text-[#f5f1e8]/85 transition-colors hover:text-[#e7c98f]"
            >
              {link.label}
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#d4af6a] transition-transform duration-200 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary gold action + mobile menu trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onEnquireClick();
            }}
            className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-sm bg-[#d4af6a] px-5 py-2.5 text-[0.8125rem] font-semibold tracking-[0.04em] text-[#0a0a0b] transition-colors duration-200 hover:bg-[#e7c98f] sm:inline-flex"
          >
            Enquire Now
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-[#d4af6a]/30 text-[#f5f1e8] transition-colors hover:border-[#d4af6a] hover:text-[#e7c98f] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#d4af6a]/15 bg-[#0f0f12] px-5 pb-6 pt-4 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#f5f1e8]/8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[48px] items-center justify-between text-[0.95rem] font-medium text-[#f5f1e8]/90 transition-colors hover:text-[#e7c98f]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onEnquireClick();
            }}
            className="mt-5 flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-sm bg-[#d4af6a] px-6 py-3 text-[0.875rem] font-semibold tracking-[0.04em] text-[#0a0a0b] transition-colors hover:bg-[#e7c98f]"
          >
            Enquire Now
          </button>
        </div>
      )}
    </header>
  );
}
