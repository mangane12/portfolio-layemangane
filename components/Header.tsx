'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
      {/* Desktop Header */}
      <div className="hidden md:flex max-w-6xl mx-auto px-8 py-4 items-center justify-between gap-6">
        <a
          href="#top"
          className="flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
        >
          <span className="font-headline text-[18px] leading-[24px] font-semibold text-light-on-surface whitespace-nowrap shrink-0">
            Abdoulaye Mangane
          </span>
          <span className="font-mono text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-variant px-2 py-0.5 rounded bg-light-surface-container-low border border-light-outline-variant whitespace-nowrap shrink-0">
            Dakar · Full-Stack
          </span>
        </a>

        <nav aria-label="Navigation principale" className="flex items-center gap-6">
          <a
            href="#projets"
            className="font-body text-[14px] leading-[20px] tracking-[0.1px] font-semibold text-light-on-surface-variant hover:text-light-primary transition-colors duration-120 ease-out whitespace-nowrap shrink-0"
          >
            Projets
          </a>
          <a
            href="#services"
            className="font-body text-[14px] leading-[20px] tracking-[0.1px] font-semibold text-light-on-surface-variant hover:text-light-primary transition-colors duration-120 ease-out whitespace-nowrap shrink-0"
          >
            Services
          </a>
          <a
            href="#parcours"
            className="font-body text-[14px] leading-[20px] tracking-[0.1px] font-semibold text-light-on-surface-variant hover:text-light-primary transition-colors duration-120 ease-out whitespace-nowrap shrink-0"
          >
            Parcours
          </a>
          <a
            href="#contact"
            className="font-body text-[14px] leading-[20px] tracking-[0.1px] font-semibold text-light-on-surface-variant hover:text-light-primary transition-colors duration-120 ease-out whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>

        <a
          href="#contact"
          className="shrink-0 whitespace-nowrap inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-primary text-light-on-primary font-body text-[14px] leading-[20px] tracking-[0.1px] font-semibold hover:bg-light-primary-container transition-colors duration-120 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <span>Démarrer un projet</span>
        </a>
      </div>

      {/* Mobile Header */}
      <div className="flex md:hidden px-5 py-3.5 items-center justify-between gap-3">
        <a
          href="#top"
          onClick={closeMenu}
          className="flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
        >
          <span className="font-headline text-[18px] leading-[24px] font-semibold text-light-on-surface">
            Abdoulaye Mangane
          </span>
          <span className="font-mono text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-variant">
            Full-Stack · Dakar
          </span>
        </a>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav"
          aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          className="inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-120 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Navigation mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="md:hidden px-5 pb-4 pt-2 border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-3"
          >
            <a
              href="#projets"
              onClick={closeMenu}
              className="font-body text-[14px] leading-[20px] font-semibold text-light-on-surface py-1.5 hover:text-light-primary transition-colors"
            >
              Projets
            </a>
            <a
              href="#services"
              onClick={closeMenu}
              className="font-body text-[14px] leading-[20px] font-semibold text-light-on-surface py-1.5 hover:text-light-primary transition-colors"
            >
              Services freelance
            </a>
            <a
              href="#parcours"
              onClick={closeMenu}
              className="font-body text-[14px] leading-[20px] font-semibold text-light-on-surface py-1.5 hover:text-light-primary transition-colors"
            >
              Parcours &amp; Formations
            </a>
            <a
              href="#contact"
              onClick={closeMenu}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-body text-[14px] leading-[20px] font-semibold hover:bg-light-primary-container transition-colors"
            >
              Démarrer un projet
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
