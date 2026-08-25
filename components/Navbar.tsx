'use client';

import { AnimatePresence, motion, useScroll, useSpring, useMotionValueEvent } from 'framer-motion';
import { useEffect, useState } from 'react';
import { business, navItems, whatsappLink, whatsappMessages } from '@/lib/site';
import { WhatsAppIcon } from './Buttons';

/**
 * Minimal floating navigation.
 * Left: CHHAYAS · Centre: live section indicator (01 / HOME) · Right: MENU
 */
/** Every section the indicator can report on (menu items + in-between edits). */
const indicatorItems = [
  ...navItems,
  { id: 'products', index: '04', label: 'Find Your Look' },
  { id: 'social', index: '07', label: 'Social' },
  { id: 'final', index: '09', label: 'Next Look' },
].sort((a, b) => a.index.localeCompare(b.index));

const darkSections = new Set(['home', 'collections', 'enquiry', 'social', 'visit', 'final']);

export default function Navbar({ onOpenMenu }: { onOpenMenu: () => void }) {
  const { scrollYProgress, scrollY } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 });
  const [active, setActive] = useState(indicatorItems[0]);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(true); // true = light text over the dark hero

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 24));

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible?.target?.id) return;
        const found = indicatorItems.find((n) => n.id === visible.target.id);
        if (found) setActive(found);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.2, 0.5, 1] }
    );
    indicatorItems.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Dark sections need light nav text; light sections need plum text.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setDark(darkSections.has(visible.target.id));
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: [0, 0.3, 0.6] }
    );
    [...darkSections, 'lookbook', 'products', 'about', 'trust'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const tone = dark ? 'text-ivory' : 'text-plum';
  const hairline = dark ? 'bg-ivory/25' : 'bg-plum/20';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[120] transition-all duration-700 ${
        scrolled ? 'backdrop-blur-md' : ''
      }`}
      style={{ backgroundColor: scrolled ? (dark ? 'rgba(36,16,32,0.72)' : 'rgba(247,241,232,0.78)') : 'transparent' }}
    >
      <div className="mx-auto flex h-[var(--nav-h)] max-w-[1600px] items-center justify-between px-5 md:px-10">
        <a
          href="#home"
          className={`group flex items-baseline gap-2 transition-colors duration-500 ${tone}`}
          aria-label={`${business.name} — home`}
        >
          <span className="font-serif text-lg font-medium tracking-[0.28em] md:text-xl">CHHAYAS</span>
          <span className="hidden text-[8px] uppercase tracking-editorial opacity-60 lg:inline">Bhopal</span>
        </a>

        {/* centre: live section indicator */}
        <div
          className={`pointer-events-none absolute left-1/2 hidden -translate-x-1/2 items-center gap-2 md:flex ${tone}`}
          aria-hidden
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={active.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="label-sm"
            >
              {active.index} / {active.label.toUpperCase()}
            </motion.span>
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={whatsappLink(whatsappMessages.general)}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden items-center gap-2 text-[10px] uppercase tracking-editorial transition-opacity duration-500 hover:opacity-70 md:flex ${tone}`}
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            {business.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open menu"
            aria-haspopup="dialog"
            className={`group flex items-center gap-3 py-2 pl-3 text-[10px] font-semibold uppercase tracking-editorial transition-colors duration-500 ${tone} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne`}
          >
            <span className="hidden sm:inline">MENU</span>
            <span className="flex h-3 w-7 flex-col justify-between" aria-hidden>
              <span className={`block h-px w-full transition-transform duration-500 ${dark ? 'bg-ivory' : 'bg-plum'}`} />
              <span
                className={`block h-px transition-all duration-500 ${dark ? 'bg-ivory' : 'bg-plum'} w-4/5 group-hover:w-full ml-auto`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* scroll progress hairline */}
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className={`h-px origin-left ${dark ? 'bg-champagne' : 'bg-plum'}`}
      />
      <div className={`h-px ${scrolled ? hairline : 'bg-transparent'} transition-colors duration-500`} aria-hidden />
    </header>
  );
}
