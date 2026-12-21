import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import type { PageId } from '../types';
import { BrandMark } from './BrandMark';
import { EASE_LUXURY } from './Reveal';

interface NavbarProps {
  logoUrl: string;
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Shop' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'about', label: 'About' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ logoUrl, currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeNavId: PageId = currentPage === 'product' ? 'shop' : currentPage;

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPage]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [mobileOpen]);

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-divider/90 bg-cream/95 md:bg-cream/85 md:backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
          {/* Brand Zone */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="group flex shrink-0 items-center text-left cursor-pointer whitespace-nowrap"
            aria-label="Go to Digital Solutions Home"
          >
            <BrandMark logoUrl={logoUrl} size="md" eager />
          </button>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-8"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeNavId === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className={`group relative inline-flex min-h-[44px] items-center py-2 text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive ? 'text-espresso' : 'text-taupe hover:text-espresso'
                  }`}
                >
                  <span className="inline-block transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[1px]">
                    {link.label}
                  </span>
                  {isActive ? (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={{ duration: 0.28, ease: EASE_LUXURY }}
                      className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-espresso"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 rounded-full bg-espresso/45 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex md:hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-divider bg-cream-soft text-espresso transition-all active:scale-95 hover:bg-peach cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.8} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.8} />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-espresso/45 md:hidden"
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.34, ease: EASE_LUXURY }}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className="fixed right-0 top-0 bottom-0 z-50 flex w-[min(85vw,320px)] flex-col justify-between border-l border-divider bg-cream p-6 shadow-2xl md:hidden"
            >
              <div>
                <div className="flex items-center justify-between border-b border-divider pb-5">
                  <button
                    type="button"
                    onClick={() => handleNavClick('home')}
                    className="flex items-center cursor-pointer"
                    aria-label="Go to Digital Solutions Home"
                  >
                    <BrandMark logoUrl={logoUrl} size="sm" eager />
                  </button>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-divider bg-cream-soft text-espresso transition-all active:scale-95 hover:bg-peach cursor-pointer"
                  >
                    <X className="h-5 w-5" strokeWidth={1.8} />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1.5" aria-label="Mobile links">
                  {NAV_LINKS.map((link) => {
                    const isActive = activeNavId === link.id;
                    return (
                      <button
                        key={link.id}
                        type="button"
                        onClick={() => handleNavClick(link.id)}
                        className={`flex min-h-[48px] w-full items-center justify-between rounded-xl px-4 text-left font-display text-lg font-semibold transition-all active:scale-[0.98] cursor-pointer ${
                          isActive
                            ? 'bg-peach text-espresso'
                            : 'text-espresso hover:bg-cream-soft'
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span className="text-xs font-body font-medium text-espresso/80">
                            Active
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="border-t border-divider pt-5">
                <p className="text-xs font-medium text-taupe">Ideas Made Useful.</p>
                <button
                  type="button"
                  onClick={() => handleNavClick('shop')}
                  className="mt-3 flex min-h-[46px] w-full items-center justify-center rounded-xl bg-espresso px-5 text-sm font-semibold text-cream transition-all active:scale-[0.98] hover:bg-espresso-soft cursor-pointer"
                >
                  Explore Shop
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
