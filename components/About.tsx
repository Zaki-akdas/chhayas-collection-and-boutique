'use client';

import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { business, copy } from '@/lib/site';
import { Reveal } from './Reveal';

const words = ['DISCOVER', 'CHOOSE', 'STYLE'] as const;

/** 06 / ABOUT — short, visual boutique story with three floating words. */
export default function About() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-10%', '10%']);

  return (
    <section id="about" ref={ref} className="relative overflow-hidden bg-ivory py-20 md:py-28" aria-labelledby="about-heading">
      <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-5 md:grid-cols-12 md:gap-16 md:px-10">
        <div className="md:col-span-6">
          <Reveal>
            <p className="label-sm text-plum/45">06 / The Boutique</p>
            <h2 id="about-heading" className="display mt-4 text-[16vw] leading-[0.85] text-plum sm:text-[11vw] lg:text-[7vw]">
              CHHAYAS
            </h2>
            <p className="mt-4 text-[11px] uppercase tracking-editorial text-chocolate/55">
              {business.name.replace('Chhayas ', '')} • Bhopal
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-md text-[14px] leading-[1.95] text-chocolate/70">{copy.aboutText}</p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 text-[11px] italic text-chocolate/45">
              Brand story placeholder — editable once the owner's own words are supplied.
            </p>
          </Reveal>

          {/* three visual words */}
          <div className="mt-12 flex flex-wrap items-baseline gap-x-8 gap-y-4">
            {words.map((w, i) => (
              <motion.span
                key={w}
                className="display text-[9vw] leading-none text-plum/85 sm:text-[5.6vw] lg:text-[3.6vw]"
                initial={reduce ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : 0.2 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              >
                {w}
                {i < words.length - 1 && <span className="ml-8 text-champagne" aria-hidden>•</span>}
              </motion.span>
            ))}
          </div>
        </div>

        <Reveal className="md:col-span-6" y={40}>
          <div className="grid grid-cols-2 gap-4">
            <motion.div className="relative aspect-[3/4] overflow-hidden" style={{ y: drift }}>
              <Image
                src="/img/cat-designer.jpg"
                alt="A curated garment from the designer selection at Chhayas Collection And Boutique, Bhopal."
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-[2s] hover:scale-[1.05]"
              />
              <div className="grain absolute inset-0" />
            </motion.div>
            <motion.div className="relative aspect-[3/4] translate-y-8 overflow-hidden" style={{ y: drift }}>
              <Image
                src="/img/hero-detail.jpg"
                alt="Embroidery detail on silk at Chhayas Collection And Boutique."
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover object-center transition-transform duration-[2s] hover:scale-[1.05]"
              />
              <div className="grain absolute inset-0" />
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
