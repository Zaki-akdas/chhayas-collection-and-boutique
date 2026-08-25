'use client';

import Image from 'next/image';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { looks, type Look } from '@/lib/site';
import { Reveal } from './Reveal';
import { MagneticButton } from './Buttons';

/**
 * 03 / THE CHHAYAS LOOKBOOK
 * Magazine-style asymmetric layout (portrait / landscape / cropped /
 * overlapping frames) with a fullscreen viewer: prev · next · close · zoom.
 */
export default function Lookbook() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const open = openIndex !== null;

  const next = useCallback(() => setOpenIndex((i) => (i === null ? i : (i + 1) % looks.length)), []);
  const prev = useCallback(() => setOpenIndex((i) => (i === null ? i : (i - 1 + looks.length) % looks.length)), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenIndex(null);
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, next, prev]);

  return (
    <section id="lookbook" className="relative overflow-hidden bg-beige/35 py-20 md:py-28" aria-labelledby="lookbook-heading">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label-sm text-plum/45">03 / THE CHHAYAS LOOKBOOK</p>
            <h2 id="lookbook-heading" className="display mt-4 text-[13vw] leading-[0.88] text-plum sm:text-[9vw] lg:text-[5.6vw]">
              THE CHHAYAS
              <br />
              LOOKBOOK
            </h2>
          </div>
          <p className="max-w-[16rem] text-[13px] leading-[1.85] text-chocolate/60">
            A working edit of the boutique floor. Tap any frame to open the fullscreen viewer — arrows, escape
            and zoom all supported.
          </p>
        </Reveal>

        {/* editorial magazine grid — horizontal snap carousel on mobile */}
        <div className="snap-x-editorial mt-12 flex gap-3 overflow-x-auto pb-2 md:mt-20 md:grid md:grid-cols-12 md:gap-5 md:overflow-visible md:pb-0">
          {looks.map((look, i) => (
            <LookFrame key={look.id} look={look} index={i} onOpen={() => setOpenIndex(i)} priority={i < 2} />
          ))}
        </div>
        <p className="mt-3 text-[10px] uppercase tracking-editorial text-plum/40 md:hidden">Swipe the lookbook →</p>

        <Reveal delay={0.1} className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-plum/12 pt-6">
          <p className="label-sm text-plum/45">Photography to be replaced with the boutique's own campaign imagery.</p>
          <MagneticButton href="#enquiry" variant="outline">Enquire About A Look</MagneticButton>
        </Reveal>
      </div>

      <LookbookViewer look={openIndex === null ? null : looks[openIndex]} index={openIndex ?? 0} onClose={() => setOpenIndex(null)} onNext={next} onPrev={prev} />
    </section>
  );
}

function LookFrame({
  look,
  index,
  onOpen,
  priority,
}: {
  look: Look;
  index: number;
  onOpen: () => void;
  priority: boolean;
}) {
  const reduce = useReducedMotion();
  const aspect =
    look.orientation === 'portrait'
      ? 'aspect-[3/4]'
      : look.orientation === 'wide'
        ? 'aspect-[16/9]'
        : 'aspect-[4/3]';

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      className={`snap-item group relative block w-[74vw] shrink-0 overflow-hidden text-left sm:w-[52vw] md:w-auto ${look.span} ${look.offset ?? ''} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-plum`}
      initial={reduce ? false : { opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduce ? 0 : 1, delay: reduce ? 0 : (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      aria-label={`${look.label} — ${look.caption}. Open fullscreen viewer.`}
      whileHover={reduce ? {} : { rotateX: 1.4, rotateY: -1.4 }}
      style={{ transformPerspective: 1200 }}
    >
      <div className={`relative w-full overflow-hidden ${aspect}`}>
        <Image
          src={look.src}
          alt={look.alt}
          fill={false}
          width={768}
          height={1024}
          priority={priority}
          sizes="(max-width: 768px) 50vw, 40vw"
          className="h-full w-full object-cover object-[55%_center] transition-transform duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-chocolate/70 via-chocolate/5 to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-95" />
        <div className="grain absolute inset-0" />

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 md:p-5">
          <div>
            <span className="label-sm text-champagne">{look.label}</span>
            <p className="mt-1.5 font-serif text-base italic leading-tight text-ivory md:text-lg">{look.caption}</p>
          </div>
          <span
            aria-hidden
            className="flex h-8 w-8 shrink-0 translate-y-2 items-center justify-center border border-ivory/40 text-ivory opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
          >
            <svg viewBox="0 0 14 14" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M1 7h12M7 1v12" strokeLinecap="square" />
            </svg>
          </span>
        </div>
      </div>
    </motion.button>
  );
}

function LookbookViewer({
  look,
  index,
  onClose,
  onNext,
  onPrev,
}: {
  look: Look | null;
  index: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}) {
  const [zoom, setZoom] = useState(false);
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spx = useSpring(px, { stiffness: 140, damping: 20 });
  const spy = useSpring(py, { stiffness: 140, damping: 20 });

  useEffect(() => setZoom(false), [index]);

  const handleMove = (e: React.MouseEvent) => {
    if (!zoom || reduce) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    px.set((0.5 - e.clientX / w) * w * 0.45);
    py.set((0.5 - e.clientY / h) * h * 0.45);
  };

  return (
    <AnimatePresence>
      {look && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${look.label} fullscreen viewer`}
          className="fixed inset-0 z-[220] flex flex-col bg-plum-900"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.4 }}
          onMouseMove={handleMove}
        >
          <div className="flex items-center justify-between border-b border-ivory/10 px-5 py-4 text-ivory md:px-8">
            <span className="label-sm text-champagne">
              {look.label} — {index + 1} / {looks.length}
            </span>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setZoom((z) => !z)}
                aria-pressed={zoom}
                className="label-sm text-ivory/65 transition-colors hover:text-champagne focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
              >
                {zoom ? 'Zoom out' : 'Zoom'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="group flex items-center gap-2 label-sm text-ivory/65 transition-colors hover:text-champagne focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
                autoFocus
              >
                Close
                <span className="relative flex h-3 w-3 items-center justify-center" aria-hidden>
                  <span className="absolute h-px w-3.5 rotate-45 bg-current" />
                  <span className="absolute h-px w-3.5 -rotate-45 bg-current" />
                </span>
              </button>
            </div>
          </div>

          <div className="relative flex-1 overflow-hidden">
            <motion.div
              className="absolute inset-0 flex items-center justify-center p-4 md:p-10"
              style={{ x: zoom ? spx : 0, y: zoom ? spy : 0 }}
            >
              <motion.div
                key={look.id}
                className="relative h-full w-full max-w-5xl"
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, clipPath: 'inset(6% 6% 6% 6%)' }}
                animate={{ opacity: 1, scale: zoom ? 1.9 : 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                transition={{ duration: reduce ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <Image
                  src={look.src}
                  alt={look.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  priority
                />
              </motion.div>
            </motion.div>

            {/* prev / next */}
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous look"
              className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-champagne hover:text-champagne md:left-6"
            >
              <svg viewBox="0 0 12 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.2">
                <path d="M10 1 1 10l9 9" strokeLinecap="square" />
              </svg>
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next look"
              className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-champagne hover:text-champagne md:right-6"
            >
              <svg viewBox="0 0 12 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.2">
                <path d="M2 1l9 9-9 9" strokeLinecap="square" />
              </svg>
            </button>
          </div>

          <div className="flex items-center justify-between border-t border-ivory/10 px-5 py-4 md:px-8">
            <p className="font-serif text-lg italic text-ivory/85">{look.caption}</p>
            <div className="flex gap-1.5" aria-hidden>
              {looks.map((l, i) => (
                <span key={l.id} className={`h-px w-6 ${i === index ? 'bg-champagne' : 'bg-ivory/25'}`} />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
