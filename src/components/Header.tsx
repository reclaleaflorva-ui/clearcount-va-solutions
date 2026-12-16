import { useState } from 'react';
import { Menu, Monitor, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS } from '../data/clearCountData';

export type ThemeMode = 'light' | 'dark' | 'system';

interface HeaderProps {
  themeMode: ThemeMode;
  onCycleTheme: () => void;
}

const THEME_LABELS: Record<ThemeMode, string> = {
  light: 'Theme: Light (Click to switch to Dark)',
  dark: 'Theme: Dark (Click to switch to System)',
  system: 'Theme: System (Click to switch to Light)',
};

export function Header({ themeMode, onCycleTheme }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest/95 dark:bg-dark-surface/95 backdrop-blur-sm transition-colors duration-state-change">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl h-16 flex items-center justify-between gap-gutter-md">
        {/* Brand Logo */}
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal rounded-sm shrink-0"
        >
          <span className="w-9 h-9 rounded-md bg-deep-navy dark:bg-dark-surface-container-high border border-primary-teal/30 flex items-center justify-center shrink-0">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="4" width="18" height="16" rx="3" stroke="#18D5D0" strokeWidth="2" />
              <path
                d="M7 14L10.5 10.5L13.5 13L17 8.5"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="17" cy="8.5" r="1.5" fill="#18D5D0" />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-headline text-title-md text-light-primary dark:text-dark-on-surface whitespace-nowrap">
              ClearCount
            </span>
            <span className="font-label text-label-sm text-light-secondary dark:text-dark-primary whitespace-nowrap">
              Organize. Analyze. Grow.
            </span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-lg">
          {NAV_LINKS.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change hover:text-light-secondary dark:hover:text-dark-primary ${
                index === 0
                  ? 'text-light-on-surface dark:text-dark-on-surface'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Controls: CTA + Single Round Theme Toggle + Mobile Menu Button */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-xs rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-gutter-md py-2 font-label text-label-lg whitespace-nowrap shrink-0 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal transition-opacity duration-state-change"
          >
            <span>Let&apos;s Talk</span>
          </a>

          {/* Single Circular 3-State Theme Toggle (Light -> Dark -> System) */}
          <button
            type="button"
            onClick={onCycleTheme}
            aria-label={THEME_LABELS[themeMode]}
            title={THEME_LABELS[themeMode]}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-primary dark:text-dark-primary hover:bg-light-secondary-container dark:hover:bg-dark-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal transition-colors duration-state-change cursor-pointer"
          >
            {themeMode === 'light' && <Sun className="w-4 h-4" aria-hidden="true" />}
            {themeMode === 'dark' && <Moon className="w-4 h-4" aria-hidden="true" />}
            {themeMode === 'system' && <Monitor className="w-4 h-4" aria-hidden="true" />}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-primary dark:text-dark-on-surface hover:bg-light-secondary-container dark:hover:bg-dark-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal transition-colors duration-state-change cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-panel"
          className="lg:hidden border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low px-gutter-md py-gutter-md"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-gutter-sm">
            {NAV_LINKS.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMobileMenu}
                className={`px-gutter-md py-2.5 rounded-md font-label text-label-lg hover:bg-light-secondary-container dark:hover:bg-dark-secondary-container ${
                  index === 0
                    ? 'text-light-primary dark:text-dark-on-surface'
                    : 'text-light-on-surface dark:text-dark-on-surface'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={closeMobileMenu}
              className="mt-gutter-xs inline-flex items-center justify-center rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-gutter-md py-3 font-label text-label-lg"
            >
              Let&apos;s Talk
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
