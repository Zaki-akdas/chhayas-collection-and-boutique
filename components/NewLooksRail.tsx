'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { products, whatsappLink, whatsappMessages, type Product } from '@/lib/site';
import { Reveal } from './Reveal';
import { MagneticButton } from './Buttons';

/**
 * Horizontal "New Looks" rail — a swipeable carousel on every screen size,
 * which on mobile doubles as the primary way to browse fresh styles.
 */
export default function NewLooksRail() {
  const reduce = useReducedMotion();
  const newLooks: Product[] = [
    ...products.filter((p) => p.category === 'new'),
    ...products.filter((p) => p.category !== 'new'),
  ].slice(0, 6);

  return (
    <section className="relative overflow-hidden bg-ivory pb-20 pt-4 md:pb-28" aria-labelledby="new-looks-heading">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="label-sm text-plum/45">Fresh From The Boutique</p>
            <h2 id="new-looks-heading" className="display mt-3 text-[11vw] leading-[0.9] text-plum sm:text-[7vw] lg:text-[3.4vw]">
              NEW LOOKS, THIS WEEK
            </h2>
          </div>
          <p className="label-sm text-plum/40">Swipe / drag →</p>
        </Reveal>
      </div>

      <div className="snap-x-editorial mt-8 flex snap-x gap-4 overflow-x-auto px-5 pb-4 md:mt-12 md:px-10">
        {newLooks.map((p, i) => (
          <motion.article
            key={p.id}
            className="snap-item group relative w-[64vw] shrink-0 sm:w-[44vw] md:w-[30vw] lg:w-[22vw]"
            initial={reduce ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : (i % 4) * 0.07, ease: [0.16, 1, 0.3, 1] }}
            whileHover={reduce ? {} : { y: -6 }}
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-beige/50">
              <Image
                src={p.image}
                alt={p.alt}
                fill
                sizes="(max-width: 768px) 64vw, 22vw"
                className="object-cover object-[55%_center] transition-transform duration-[1.5s] group-hover:scale-[1.06]"
              />
              <div className="grain absolute inset-0" />
              <span className="absolute left-3 top-3 bg-plum px-2.5 py-1 text-[8px] font-semibold uppercase tracking-editorial text-ivory">
                {p.category}
              </span>
            </div>
            <div className="mt-3">
              <h3 className="text-[12px] font-medium leading-snug text-plum">{p.name}</h3>
              <p className="mt-1 text-[11px] text-chocolate/50">{p.price ?? 'Price on request'}</p>
            </div>
            <a
              href={whatsappLink(`${whatsappMessages.product}\n\nDesign: ${p.name}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block border-b border-plum/30 pb-1 text-[9px] font-semibold uppercase tracking-editorial text-plum transition-colors hover:border-plum hover:text-plum-600"
            >
              Enquire
            </a>
          </motion.article>
        ))}
      </div>

      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <Reveal delay={0.1}>
          <MagneticButton href="#products" variant="outline">See All Looks</MagneticButton>
        </Reveal>
      </div>
    </section>
  );
}
