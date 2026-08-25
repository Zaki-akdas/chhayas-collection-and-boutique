'use client';

import { motion, useReducedMotion, useMotionValueEvent, useScroll } from 'framer-motion';
import { useState } from 'react';
import { business, whatsappLink, whatsappMessages } from '@/lib/site';
import { WhatsAppIcon } from './Buttons';

/**
 * Floating WhatsApp conversion layer.
 *  • Desktop: expanding pill — "CHAT WITH CHHAYAS" (desktop) / "WHATSAPP US" (mobile)
 *  • Mobile: a sticky bottom bar that appears after the hero so it never
 *    covers the opening frame
 */
export default function WhatsAppCTA() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (v) => setShow(v > 520));

  const href = whatsappLink(whatsappMessages.general);

  return (
    <>
      {/* floating pill — desktop & tablet */}
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${business.name} on WhatsApp`}
        className="group fixed bottom-7 right-6 z-[150] hidden items-center gap-3 rounded-full bg-[#128C7E] py-4 pl-5 pr-6 text-[10px] font-semibold uppercase tracking-editorial text-white shadow-[0_18px_44px_-14px_rgba(18,140,126,0.75)] md:flex"
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.9 }}
        animate={show ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.9 }}
        whileHover={reduce ? {} : { scale: 1.04 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        style={{ pointerEvents: show ? 'auto' : 'none' }}
      >
        <WhatsAppIcon className="h-4 w-4" />
        <span className="hidden lg:inline">Chat With Chhayas</span>
        <span className="lg:hidden">WhatsApp Us</span>
      </motion.a>

      {/* sticky bottom CTA — mobile only */}
      <motion.div
        className="fixed inset-x-0 bottom-0 z-[150] md:hidden"
        initial={reduce ? { opacity: 0 } : { y: '100%' }}
        animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: '100%' }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{ pointerEvents: show ? 'auto' : 'none' }}
      >
        <div className="border-t border-plum/15 bg-ivory/95 px-4 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-[#128C7E] py-4 text-[11px] font-bold uppercase tracking-editorial text-white active:scale-[0.99]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp Chhayas
          </a>
        </div>
      </motion.div>
    </>
  );
}
