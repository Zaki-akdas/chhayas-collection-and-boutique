'use client';

import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { copy, whatsappLink, whatsappMessages } from '@/lib/site';
import { Reveal } from './Reveal';
import { MagneticButton } from './Buttons';

/**
 * Full-width editorial interlude — image on one side, type on the other,
 * with a scroll-driven parallax drift between the two layers.
 */
export default function FeaturedLook() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-8%', '8%']);
  const textY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['6%', '-6%']);

  return (
    <section ref={ref} className="relative overflow-hidden bg-ivory py-20 md:py-28" aria-label="Featured look">
      <div className="mx-auto grid max-w-[1600px] items-center gap-10 px-5 md:grid-cols-12 md:gap-16 md:px-10">
        <Reveal className="md:col-span-7" y={40}>
          <motion.div className="relative overflow-hidden" style={{ y: imgY }}>
            <div className="relative aspect-[4/5] w-full overflow-hidden md:aspect-[16/11]">
              <Image
                src="/img/featured-look.jpg"
                alt="A featured look from Chhayas Collection And Boutique, Ashoka Garden, Bhopal."
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover object-[50%_center] transition-transform duration-[2.2s] hover:scale-[1.04]"
              />
              <div className="grain absolute inset-0" />
            </div>
            {/* offset caption plate for layered depth */}
            <motion.span
              aria-hidden
              className="absolute -bottom-5 -right-3 bg-plum px-5 py-3 text-ivory md:-right-6"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="label-sm">Ashoka Garden • Bhopal</span>
            </motion.span>
          </motion.div>
        </Reveal>

        <motion.div className="md:col-span-5" style={{ y: textY }}>
          <Reveal>
            <p className="label-sm text-plum/45">The Style Edit</p>
            <h2 className="display mt-5 text-[11vw] leading-[0.92] text-plum sm:text-[8vw] lg:text-[3.9vw]">
              {copy.featuredHeading}
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-sm text-[13px] leading-[1.9] text-chocolate/70 md:text-sm">{copy.featuredBody}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <MagneticButton href="#products">View Collection</MagneticButton>
              <MagneticButton
                href={whatsappLink(whatsappMessages.collection)}
                external
                variant="ghost"
                arrow={false}
                className="text-chocolate/70"
              >
                Ask On WhatsApp
              </MagneticButton>
            </div>
          </Reveal>
        </motion.div>
      </div>
    </section>
  );
}
