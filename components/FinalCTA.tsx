'use client';

import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { business, whatsappLink, whatsappMessages } from '@/lib/site';
import { MaskLines } from './Reveal';
import { MagneticButton } from './Buttons';

/** 09 / Full-screen closing CTA over a strong fashion photograph. */
export default function FinalCTA() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.16, 1.02]);
  const y = useTransform(scrollYProgress, [0, 1], [-6, 6]); // % of layer height

  return (
    <section
      id="final"
      ref={ref}
      className="relative flex min-h-[92svh] items-center justify-center overflow-hidden bg-chocolate-900 py-24"
      aria-labelledby="final-heading"
    >
      <motion.div className="absolute inset-0" style={{ scale }}>
        <motion.div className="absolute inset-0" style={{ y: reduce ? '0%' : y }}>
          <Image
            src="/img/cta-bg.jpg"
            alt="A backlit fashion moment inside Chhayas Collection And Boutique, Bhopal."
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-chocolate-900/85 via-chocolate-900/70 to-chocolate-900/90" />
      <div className="grain absolute inset-0" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-5 text-center text-ivory">
        <motion.p
          className="label-sm text-champagne/85"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.7 }}
          transition={{ duration: reduce ? 0 : 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          The Style Edit • Ashoka Garden, Bhopal
        </motion.p>

        <h2 id="final-heading" className="display mt-6">
          <MaskLines
            lines={['READY TO DISCOVER', 'YOUR NEXT LOOK?']}
            delay={0.1}
            className="text-[12vw] leading-[0.9] sm:text-[8vw] lg:text-[4.6vw]"
          />
        </h2>

        <motion.div
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.7 }}
          transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <MagneticButton href="#collections" variant="light" className="min-w-[12rem] justify-center">
            Explore Collection
          </MagneticButton>
          <MagneticButton
            href={whatsappLink(whatsappMessages.general)}
            external
            variant="outlineLight"
            arrow={false}
            className="min-w-[12rem] justify-center"
          >
            WhatsApp Us
          </MagneticButton>
          <MagneticButton href="#visit" variant="ghostLight" className="text-ivory/80">
            Visit Store
          </MagneticButton>
        </motion.div>

        <motion.a
          href={`tel:+${business.whatsappNumber}`}
          className="mt-10 font-serif text-xl tracking-[0.12em] text-champagne transition-colors duration-500 hover:text-ivory md:text-2xl"
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.7 }}
          transition={{ duration: reduce ? 0 : 1, delay: reduce ? 0 : 0.6 }}
        >
          {business.phoneDisplay}
        </motion.a>
      </div>
    </section>
  );
}