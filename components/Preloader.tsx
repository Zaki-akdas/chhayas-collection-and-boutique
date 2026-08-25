'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

/**
 * Brand opening sequence — a soft fabric reveal of the wordmark.
 * Total on-screen time ≈ 1.8s, always skippable, never blocks content:
 *   • honour prefers-reduced-motion (instant)
 *   • never replayed in the same session (sessionStorage)
 *   • hard-capped by a safety timeout so a failed animation can't trap the user
 */
export default function Preloader() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem('chhayas-preloader-seen') === '1';
    } catch {
      /* private mode — fall through to showing it once */
    }
    if (seen || reduce) return;
    setShow(true);
    const safety = window.setTimeout(() => setShow(false), 2200);
    return () => window.clearTimeout(safety);
  }, [reduce]);

  const finish = () => {
    setShow(false);
    try {
      sessionStorage.setItem('chhayas-preloader-seen', '1');
    } catch {
      /* ignore */
    }
  };

  useEffect(() => {
    if (!show) return;
    const t = window.setTimeout(finish, 1800);
    return () => window.clearTimeout(t);
  }, [show]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') finish();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <AnimatePresence onExitComplete={finish}>
      {show && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[300] flex flex-col items-center justify-center bg-plum-900"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } }}
          role="status"
          aria-live="polite"
          aria-label="Loading Chhayas Collection And Boutique"
        >
          {/* soft fabric light sweeping across */}
          <motion.div
            aria-hidden
            className="absolute inset-0 fabric"
            initial={{ opacity: 0, scale: 1.15 }}
            animate={{ opacity: 0.9, scale: 1 }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.div
            aria-hidden
            className="absolute inset-0 fabric-lines"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4 }}
          />

          <div className="relative z-10 px-6 text-center">
            <div className="overflow-hidden">
              <motion.h1
                className="display text-[13vw] leading-none text-ivory sm:text-[9vw] md:text-[7vw]"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              >
                CHHAYAS
              </motion.h1>
            </div>
            <div className="mt-3 overflow-hidden">
              <motion.p
                className="label-sm text-champagne"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
              >
                COLLECTION AND BOUTIQUE
              </motion.p>
            </div>
            <motion.span
              aria-hidden
              className="mx-auto mt-6 block h-px w-16 bg-champagne/50"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          <button
            type="button"
            onClick={finish}
            className="absolute bottom-8 right-6 z-20 label-sm text-ivory/60 transition-colors hover:text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
          >
            SKIP
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
