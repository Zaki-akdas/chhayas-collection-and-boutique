'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect } from 'react';
import { business, navItems, whatsappLink, whatsappMessages } from '@/lib/site';
import { WhatsAppIcon } from './Buttons';

export default function FullscreenMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[200] bg-plum-900 text-ivory"
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(100% 0 0 0)' }}
          transition={{ duration: reduce ? 0 : 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="fabric absolute inset-0 opacity-70" aria-hidden />
          <div className="fabric-lines absolute inset-0" aria-hidden />

          <div className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col px-5 py-6 md:px-10 md:py-8">
            <div className="flex items-center justify-between">
              <span className="font-serif text-lg tracking-[0.28em] md:text-xl">CHHAYAS</span>
              <button
                type="button"
                onClick={onClose}
                className="group flex items-center gap-3 label-sm text-ivory/70 transition-colors hover:text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
                aria-label="Close menu"
                autoFocus
              >
                CLOSE
                <span className="relative flex h-3 w-3 items-center justify-center" aria-hidden>
                  <span className="absolute h-px w-3.5 rotate-45 bg-current" />
                  <span className="absolute h-px w-3.5 -rotate-45 bg-current" />
                </span>
              </button>
            </div>

            <nav className="flex flex-1 flex-col justify-center gap-1 overflow-y-auto py-8 md:py-0">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={onClose}
                  className="group flex items-baseline gap-4 border-b border-ivory/10 py-2.5 transition-colors duration-500 hover:text-champagne md:gap-8 md:py-3"
                  initial={reduce ? false : { opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: reduce ? 0 : 0.7,
                    delay: reduce ? 0 : 0.18 + i * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <span className="label-sm w-6 shrink-0 text-champagne/70 md:w-10">{item.index}</span>
                  <span className="display text-[11.5vw] leading-[1.02] transition-transform duration-700 group-hover:translate-x-3 md:text-[min(5.8vw,9.5vh)]">
                    {item.label.toUpperCase()}
                  </span>
                  <span
                    aria-hidden
                    className="ml-auto hidden self-center opacity-0 transition-all duration-500 group-hover:translate-x-2 group-hover:opacity-100 md:block"
                  >
                    <svg viewBox="0 0 24 10" className="h-2.5 w-7" fill="none" stroke="currentColor" strokeWidth="1.1">
                      <path d="M0 5h22M17 1l5 4-5 4" strokeLinecap="square" />
                    </svg>
                  </span>
                </motion.a>
              ))}
            </nav>

            <motion.div
              className="flex flex-col gap-4 border-t border-ivory/10 pt-5 md:flex-row md:items-end md:justify-between"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : 0.6 }}
            >
              <div>
                <p className="label-sm text-ivory/45">Boutique</p>
                <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-ivory/80">
                  {business.address.line1}, {business.address.line2}
                  <br />
                  {business.address.line3}, {business.address.city} {business.address.postalCode}
                </p>
              </div>

              <a
                href={whatsappLink(whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 border border-champagne/40 px-6 py-4 text-[10px] font-semibold uppercase tracking-editorial text-champagne transition-colors duration-500 hover:bg-champagne hover:text-plum-900"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp {business.phoneDisplay}
              </a>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
