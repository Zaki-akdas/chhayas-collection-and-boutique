'use client';

import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useRef, useState } from 'react';
import { collections, whatsappLink, whatsappMessages, type Collection } from '@/lib/site';
import { Reveal } from './Reveal';
import { ArrowIcon, MagneticButton } from './Buttons';

/**
 * 02 / EXPLORE — the main visual section.
 *
 * Desktop: a full-bleed digital campaign board. Oversized category words
 * stack in a column; hovering one expands its type and cross-fades the
 * background photograph behind it, with an arrow sliding in.
 * Mobile: the same content becomes a swipeable snap carousel.
 */
export default function CollectionShowcase() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const boardRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="collections"
      className="relative overflow-hidden bg-plum-900 pb-16 pt-24 text-ivory md:pb-28 md:pt-32"
      aria-labelledby="collections-heading"
    >
      <div className="fabric absolute inset-0 opacity-60" aria-hidden />
      <div className="fabric-lines absolute inset-0" aria-hidden />

      {/* section heading */}
      <div className="relative z-10 mx-auto max-w-[1600px] px-5 md:px-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label-sm text-champagne/80">02 / EXPLORE</p>
            <h2
              id="collections-heading"
              className="display mt-4 text-[16vw] leading-[0.85] sm:text-[12vw] lg:text-[8.2vw]"
            >
              THE
              <br />
              COLLECTION
            </h2>
          </div>
          <p className="max-w-xs border-l border-ivory/20 pl-5 text-[13px] leading-[1.8] text-ivory/60">
            Six edits, one boutique. Hover a category to preview the campaign — every look you see can be
            enquired on in a single tap.
          </p>
        </Reveal>
      </div>

      {/* ── desktop campaign board ── */}
      <div ref={boardRef} className="relative z-10 mt-14 hidden md:mx-auto md:mt-20 md:block md:max-w-[1600px] md:px-10">
        <div className="relative min-h-[62vh]">
          {/* image stack — cross-fades with the active category */}
          <div className="absolute inset-y-0 right-0 w-[46%] overflow-hidden lg:w-[40%]" aria-hidden>
            <AnimatePresence initial={false} mode="sync">
              <motion.div
                key={collections[active].slug}
                className="absolute inset-0"
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.1, clipPath: 'inset(0 0 12% 0)' }}
                animate={{ opacity: 1, scale: 1.04, clipPath: 'inset(0 0 0% 0)' }}
                exit={{ opacity: 0, transition: { duration: 0.4 } }}
                transition={{ duration: reduce ? 0 : 1.05, ease: [0.16, 1, 0.3, 1] }}
              >
                <Image
                  src={collections[active].image}
                  alt={collections[active].alt}
                  fill
                  sizes="40vw"
                  className="object-cover object-[55%_center]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-plum-900 via-plum-900/20 to-transparent" />
                <div className="grain absolute inset-0" />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* oversized category navigation */}
          <ul className="relative">
            {collections.map((c, i) => (
              <CategoryRow
                key={c.slug}
                collection={c}
                index={i}
                active={i === active}
                onEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              />
            ))}
          </ul>

          {/* active caption */}
          <div className="pointer-events-none absolute -bottom-2 left-0 max-w-sm">
            <AnimatePresence mode="wait">
              <motion.div
                key={collections[active].slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="label-sm text-champagne">{collections[active].title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ivory/65">{collections[active].blurb}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <Reveal delay={0.15} className="mt-24 flex flex-wrap items-center justify-between gap-5 border-t border-ivory/12 pt-6">
          <p className="label-sm text-ivory/45">
            Category names shown are demo placeholders — editable until the boutique confirms its collection.
          </p>
          <MagneticButton href={whatsappLink(whatsappMessages.collection)} external variant="outlineLight">
            Request The Latest Collection
          </MagneticButton>
        </Reveal>
      </div>

      {/* ── mobile: swipeable collection ── */}
      <div className="relative z-10 mt-10 md:hidden">
        <div className="snap-x-editorial flex gap-4 overflow-x-auto px-5 pb-4">
          {collections.map((c, i) => (
            <article
              key={c.slug}
              className="snap-item group relative w-[78vw] shrink-0 overflow-hidden"
              aria-label={c.title}
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={c.image}
                  alt={c.alt}
                  width={768}
                  height={1024}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  className="h-full w-full object-cover object-[55%_center] transition-transform duration-[1.4s] group-active:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-plum-900 via-plum-900/10 to-transparent" />
                <div className="grain absolute inset-0" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="label-sm text-champagne/85">
                    {String(i + 1).padStart(2, '0')} / {c.title}
                  </p>
                  <h3 className="display mt-2 text-[11vw] leading-none">{c.display}</h3>
                  <p className="mt-2 text-xs text-ivory/70">{c.blurb}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="px-5 text-[10px] uppercase tracking-editorial text-ivory/40">Swipe to explore →</p>
      </div>
    </section>
  );
}

function CategoryRow({
  collection,
  index,
  active,
  onEnter,
  onFocus,
}: {
  collection: Collection;
  index: number;
  active: boolean;
  onEnter: () => void;
  onFocus: () => void;
}) {
  const reduce = useReducedMotion();
  return (
    <li className="border-t border-ivory/12 last:border-b">
      <a
        href={`#products`}
        onMouseEnter={onEnter}
        onFocus={onFocus}
        className="group flex items-center gap-5 py-4 transition-colors duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
        aria-current={active}
      >
        <span className="label-sm w-7 shrink-0 text-champagne/70">{String(index + 1).padStart(2, '0')}</span>
        <motion.span
          className="display block origin-left text-[8.4vw] leading-[1.02] transition-colors duration-500 lg:text-[5.6vw]"
          animate={{
            scale: active ? 1.055 : 1,
            x: active ? 26 : 0,
            color: active ? '#EBDFC8' : 'rgba(247,241,232,0.62)',
            letterSpacing: active ? '0.015em' : '-0.01em',
          }}
          transition={{ duration: reduce ? 0 : 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          {collection.display}
        </motion.span>
        <motion.span
          className="ml-auto hidden text-champagne md:block"
          animate={{ opacity: active ? 1 : 0, x: active ? 0 : -14 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden
        >
          <ArrowIcon className="h-2.5 w-8" />
        </motion.span>
      </a>
    </li>
  );
}
