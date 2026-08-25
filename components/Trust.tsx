'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { business } from '@/lib/site';
import { Reveal } from './Reveal';

/**
 * Trust — minimal rating presentation.
 * Only the verified local-listing figures are shown. No fabricated
 * testimonials, quotes or customer names.
 */
export default function Trust() {
  const reduce = useReducedMotion();

  return (
    <section id="trust" className="relative overflow-hidden bg-beige/40 py-16 md:py-20" aria-label="Local listing rating">
      <div className="mx-auto flex max-w-[1600px] flex-col items-center gap-8 px-5 text-center md:px-10 md:gap-10">
        <Reveal>
          <p className="label-sm text-plum/45">Local Listing</p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="flex flex-col items-center">
            <motion.div
              className="display flex items-baseline gap-3 text-plum"
              initial={reduce ? false : { opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: reduce ? 0 : 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-[19vw] leading-none sm:text-[12vw] lg:text-[7.5rem]">
                {business.rating.toFixed(1)}
              </span>
              <motion.span
                className="text-[9vw] text-champagne sm:text-[6vw] lg:text-[4rem]"
                animate={reduce ? {} : { scale: [1, 1.12, 1] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden
              >
                ★
              </motion.span>
            </motion.div>
            <p className="mt-3 text-[10px] font-semibold uppercase tracking-editorial text-plum/70">
              {business.reviewCount} Reviews
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <p className="max-w-xs text-[12px] leading-relaxed text-chocolate/55">
            Current local listing. Verified customer reviews will be published here once supplied by the
            boutique — no testimonials are fabricated on this demo.
          </p>
        </Reveal>

        <Reveal delay={0.2} className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-plum/12 pt-6">
          {['5.0 average', '7 verified reviews', 'Ashoka Garden, Bhopal'].map((t) => (
            <span key={t} className="label-sm text-plum/50">
              {t}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
