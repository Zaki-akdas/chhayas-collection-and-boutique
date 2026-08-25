'use client';

import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { business, copy, whatsappLink, whatsappMessages } from '@/lib/site';
import { MaskLines } from './Reveal';
import { MagneticButton } from './Buttons';

/**
 * Asymmetric editorial hero.
 * Image expands + slowly zooms as the visitor scrolls, then hands off
 * to the collection section. Text reveals with a line-mask, and a
 * floating typography layer adds parallax depth (no WebGL).
 */
export default function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  const imgScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.26]);
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 12]); // % of layer height
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '46%']);
  const floatY = useTransform(scrollYProgress, [0, 1], ['0%', '-22%']);
  return (
    <section id="home" ref={ref} className="relative min-h-[100svh] overflow-hidden bg-plum-900">
      {/* ── image layer: right-weighted, expands on scroll ── */}
      <motion.div className="absolute inset-0" style={{ opacity: heroOpacity }}>
        <motion.div className="absolute inset-y-0 right-0 w-full md:w-[62%]">
          <motion.div className="relative h-full w-full overflow-hidden" style={{ scale: reduce ? 1 : imgScale }}>
            <motion.div className="absolute inset-0" style={{ y: reduce ? '0%' : imgY }}>
              <Image
                src="/img/hero-main.jpg"
                alt={`${business.name}, Ashoka Garden Bhopal — a contemporary ethnic look from the boutique collection.`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 62vw"
                className="object-cover object-[70%_center]"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-r from-plum-900 via-plum-900/35 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-plum-900 via-transparent to-plum-900/40" />
            <div className="grain absolute inset-0" aria-hidden />
          </motion.div>
        </motion.div>

        {/* secondary fabric detail plate — layered depth */}
        <motion.div
          aria-hidden
          className="absolute bottom-[16%] right-[4%] z-10 hidden w-[16vw] max-w-[240px] overflow-hidden border-4 border-ivory/90 shadow-[0_30px_80px_-24px_rgba(0,0,0,0.75)] lg:block"
          style={{ y: floatY }}
        >
          <Image
            src="/img/hero-detail.jpg"
            alt="Close-up of champagne embroidery on deep plum silk at Chhayas Collection And Boutique."
            width={480}
            height={262}
            className="h-auto w-full object-cover"
            sizes="240px"
          />
        </motion.div>
      </motion.div>

      {/* ── typography layer ── */}
      <motion.div
        className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1600px] flex-col justify-end px-5 pb-10 pt-[calc(var(--nav-h)+2rem)] md:px-10 md:pb-16"
        style={{ y: reduce ? 0 : textY }}
      >
        <motion.p
          className="label-sm max-w-sm text-champagne/85"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          {copy.heroLabel}
        </motion.p>

        <h1 className="display mt-5 text-ivory">
          <MaskLines
            lines={copy.heroHeading}
            delay={0.45}
            className="text-[15.5vw] leading-[0.86] sm:text-[13vw] lg:text-[9.6vw]"
          />
        </h1>

        <motion.p
          className="mt-7 max-w-md text-[13px] leading-[1.85] text-ivory/72 md:max-w-sm md:text-sm"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          {copy.heroBody}
        </motion.p>

        <motion.div
          className="mt-9 flex flex-wrap items-center gap-3"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
        >
          <MagneticButton href="#collections" variant="light" className="min-w-[13rem] justify-center">
            Explore Collection
          </MagneticButton>
          <MagneticButton
            href={whatsappLink(whatsappMessages.general)}
            external
            variant="outlineLight"
            className="min-w-[13rem] justify-center"
            arrow={false}
          >
            WhatsApp Us
          </MagneticButton>
        </motion.div>

        <motion.div
          className="mt-10 flex items-center gap-3 text-ivory/55"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
        >
          <span className="h-px w-8 bg-ivory/35" aria-hidden />
          <span className="label-sm">Ashoka Garden • Bhopal</span>
        </motion.div>
      </motion.div>

      {/* floating editorial type — decorative depth layer */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute right-4 top-1/2 hidden select-none font-serif text-[8vw] italic leading-none text-ivory/10 xl:block"
        style={{ y: floatY, rotate: 90 }}
      >
        Discover Your Style
      </motion.span>

      {/* scroll cue */}
      <motion.a
        href="#collections"
        aria-label="Scroll to the collection"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-ivory/50 transition-colors hover:text-champagne md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
      >
        <span className="label-sm">Scroll</span>
        <motion.span
          className="block h-10 w-px bg-ivory/40"
          animate={reduce ? {} : { scaleY: [0.2, 1, 0.2], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: 'top' }}
        />
      </motion.a>
    </section>
  );
}