'use client';

import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion, type MotionStyle } from 'framer-motion';
import { useEffect, useState } from 'react';
import { productFilters, products, whatsappLink, whatsappMessages, type Product } from '@/lib/site';
import { Reveal } from './Reveal';
import { MagneticButton, WhatsAppIcon } from './Buttons';

/** Perspective origin for the subtle card tilt. */
const tiltStyle: MotionStyle = { transformPerspective: 900 };

/**
 * 04 / FIND YOUR LOOK — product discovery.
 * Filter chips + perspective-tilt tiles. Clicking a tile opens a modern
 * side panel (full-screen sheet on mobile) with contextual WhatsApp copy.
 *
 * ⚠ No stock status is ever asserted — `availability` reads
 *   "Availability on enquiry" until real inventory is connected.
 */
export default function ProductGrid() {
  const [filter, setFilter] = useState<'all' | Product['category']>('all');
  const [selected, setSelected] = useState<Product | null>(null);

  const visible = filter === 'all' ? products : products.filter((p) => p.category === filter);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSelected(null);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selected]);

  return (
    <section id="products" className="relative overflow-hidden bg-ivory py-20 md:py-28" aria-labelledby="products-heading">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label-sm text-plum/45">04 / Find Your Look</p>
            <h2 id="products-heading" className="display mt-4 text-[14vw] leading-[0.88] text-plum sm:text-[10vw] lg:text-[6vw]">
              FIND YOUR LOOK
            </h2>
          </div>
          <p className="max-w-[17rem] text-[13px] leading-[1.85] text-chocolate/60">
            Demo catalogue entries. Names, prices and availability become live the moment the boutique shares
            its real stock list.
          </p>
        </Reveal>

        {/* filters */}
        <Reveal delay={0.08} className="mt-10 flex flex-wrap gap-2 md:mt-14">
          {productFilters.map((f) => {
            const on = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={on}
                className={`relative px-5 py-2.5 text-[10px] font-semibold uppercase tracking-editorial transition-colors duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-plum ${
                  on ? 'text-ivory' : 'text-plum/55 hover:text-plum'
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 bg-plum"
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
                <span className="relative">{f.label}</span>
              </button>
            );
          })}
        </Reveal>

        {/* product tiles */}
        <motion.ul layout className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:mt-14 md:grid-cols-4 md:gap-x-6">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <ProductTile key={p.id} product={p} index={i} onOpen={() => setSelected(p)} />
            ))}
          </AnimatePresence>
        </motion.ul>

        <Reveal className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-plum/12 pt-6">
          <p className="label-sm text-plum/45">Prices shown only once confirmed by the boutique — nothing is invented.</p>
          <MagneticButton href={whatsappLink(whatsappMessages.general)} external variant="outline" arrow={false}>
            <span className="flex items-center gap-2">
              <WhatsAppIcon className="h-3.5 w-3.5" /> Send The Full List
            </span>
          </MagneticButton>
        </Reveal>
      </div>

      <ProductQuickView product={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

function ProductTile({ product, index, onOpen }: { product: Product; index: number; onOpen: () => void }) {
  const reduce = useReducedMotion();
  return (
    <motion.li
      layout
      initial={reduce ? false : { opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12, transition: { duration: 0.25 } }}
      transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : (index % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="list-none"
      style={tiltStyle}
    >
      <motion.button
        type="button"
        onClick={onOpen}
        className="group block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-plum"
        whileHover={reduce ? {} : { rotateX: 2.2, rotateY: -2.2, z: 18 }}
        aria-label={`${product.name} — open quick view`}
      >
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-beige/60">
          <Image
            src={product.image}
            alt={product.alt}
            fill
            sizes="(max-width: 768px) 50vw, 24vw"
            className="object-cover object-[55%_center] transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-chocolate/45 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
          <div className="grain absolute inset-0" />
          <span className="absolute left-3 top-3 bg-ivory/90 px-2.5 py-1 text-[8px] font-semibold uppercase tracking-editorial text-plum">
            {product.category}
          </span>
          <span className="absolute bottom-3 right-3 flex translate-y-2 items-center gap-2 bg-plum px-3 py-2 text-[9px] font-semibold uppercase tracking-editorial text-ivory opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            Quick View
          </span>
        </div>
        <div className="mt-3.5">
          <h3 className="text-[12px] font-medium leading-snug tracking-[0.02em] text-plum transition-colors duration-500 group-hover:text-plum-600">
            {product.name}
          </h3>
          <div className="mt-1.5 flex items-center justify-between gap-2">
            <span className="text-[11px] text-chocolate/55">{product.price ?? 'Price on request'}</span>
            <span className="text-[10px] uppercase tracking-wide2 text-chocolate/40">{product.availability}</span>
          </div>
        </div>
      </motion.button>
    </motion.li>
  );
}

function ProductQuickView({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const reduce = useReducedMotion();
  const message = product
    ? `${whatsappMessages.product}\n\nDesign: ${product.name} (${product.category.toUpperCase()})`
    : whatsappMessages.product;

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.button
            type="button"
            aria-label="Close quick view"
            onClick={onClose}
            className="fixed inset-0 z-[210] cursor-zoom-out bg-chocolate/55 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={`${product.name} — quick view`}
            className="fixed inset-y-0 right-0 z-[215] flex w-full max-w-[32rem] flex-col overflow-y-auto bg-ivory shadow-[-30px_0_80px_-30px_rgba(0,0,0,0.5)]"
            initial={reduce ? { opacity: 0 } : { x: '100%' }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: reduce ? 0 : 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-between border-b border-plum/10 px-5 py-4">
              <span className="label-sm text-plum/45">Quick View</span>
              <button
                type="button"
                onClick={onClose}
                autoFocus
                className="group flex items-center gap-2 label-sm text-plum/55 transition-colors hover:text-plum focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-plum"
              >
                Close
                <span className="relative flex h-3 w-3 items-center justify-center" aria-hidden>
                  <span className="absolute h-px w-3.5 rotate-45 bg-current" />
                  <span className="absolute h-px w-3.5 -rotate-45 bg-current" />
                </span>
              </button>
            </div>

            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image src={product.image} alt={product.alt} fill sizes="100vw" className="object-cover object-[55%_center]" priority />
              <div className="grain absolute inset-0" />
            </div>

            <div className="flex-1 px-5 py-6 md:px-8 md:py-8">
              <p className="label-sm text-plum/45">{product.category} Collection</p>
              <h3 className="display mt-3 text-3xl leading-tight text-plum md:text-4xl">{product.name}</h3>
              <p className="mt-4 text-[13px] leading-[1.9] text-chocolate/70">{product.description}</p>

              <dl className="mt-6 divide-y divide-plum/10 border-y border-plum/10">
                <div className="flex items-center justify-between py-3">
                  <dt className="label-sm text-plum/45">Price</dt>
                  <dd className="text-[13px] text-plum">{product.price ?? 'Price on request'}</dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="label-sm text-plum/45">Availability</dt>
                  <dd className="text-[13px] text-plum">{product.availability}</dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="label-sm text-plum/45">Boutique</dt>
                  <dd className="text-[13px] text-plum">Ashoka Garden, Bhopal</dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-col gap-3">
                <a
                  href={whatsappLink(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 bg-plum px-6 py-4 text-[10px] font-semibold uppercase tracking-editorial text-ivory transition-colors duration-500 hover:bg-plum-600"
                >
                  <WhatsAppIcon className="h-4 w-4" /> Enquire On WhatsApp
                </a>
                <a
                  href="#enquiry"
                  onClick={onClose}
                  className="flex items-center justify-center gap-3 border border-plum/30 px-6 py-4 text-[10px] font-semibold uppercase tracking-editorial text-plum transition-colors duration-500 hover:bg-plum hover:text-ivory"
                >
                  Send Enquiry
                </a>
              </div>

              <p className="mt-5 text-[11px] leading-relaxed text-chocolate/45">
                Availability and pricing are confirmed by the boutique — this demo does not assert stock.
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
