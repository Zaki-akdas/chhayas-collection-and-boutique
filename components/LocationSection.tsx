'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { business, mapsDirectionsUrl, mapsEmbedUrl, whatsappLink, whatsappMessages } from '@/lib/site';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './Buttons';

const lines = [
  business.address.line1,
  business.address.line2,
  business.address.line3,
  `${business.address.city.toUpperCase()} — ${business.address.postalCode}`,
];

/**
 * 08 / COME FIND US
 * Address lines animate in sequence, then the pin reveals, then the
 * closing line. Interactive map embedded from the verified address.
 */
export default function LocationSection() {
  const reduce = useReducedMotion();
  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <section id="visit" className="relative overflow-hidden bg-plum-900 py-20 text-ivory md:py-28" aria-labelledby="visit-heading">
      <div className="fabric absolute inset-0 opacity-50" aria-hidden />
      <div className="fabric-lines absolute inset-0" aria-hidden />

      <div className="relative z-10 mx-auto grid max-w-[1600px] gap-12 px-5 md:grid-cols-12 md:gap-16 md:px-10">
        <div className="md:col-span-6">
          <Reveal>
            <p className="label-sm text-champagne/85">08 / LOCATION</p>
            <h2 id="visit-heading" className="display mt-4 text-[15vw] leading-[0.85] sm:text-[10vw] lg:text-[6vw]">
              COME
              <br />
              FIND US
            </h2>
          </Reveal>

          {/* sequential address reveal */}
          <address className="mt-10 not-italic">
            <ul className="space-y-1.5">
              {lines.map((line, i) => (
                <motion.li
                  key={line}
                  className="overflow-hidden"
                  initial={reduce ? false : { opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.9 }}
                  transition={{ duration: reduce ? 0 : 0.85, delay: reduce ? 0 : 0.25 + i * 0.14, ease }}
                >
                  <span className="display block text-[9vw] leading-[1.1] text-ivory/90 sm:text-[5.4vw] lg:text-[3.1vw]">
                    {line.toUpperCase()}
                  </span>
                </motion.li>
              ))}
            </ul>
          </address>

          <motion.div
            className="mt-9 flex items-center gap-3"
            initial={reduce ? false : { opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.9 }}
            transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : 0.95, ease }}
          >
            <span aria-hidden>📍</span>
            <span className="label-sm text-champagne">{business.name.toUpperCase()}</span>
          </motion.div>

          <motion.a
            href={`tel:+${business.whatsappNumber}`}
            className="mt-6 inline-block font-serif text-2xl tracking-[0.06em] text-ivory transition-colors duration-500 hover:text-champagne md:text-3xl"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.9 }}
            transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : 1.1 }}
          >
            {business.phoneDisplay}
          </motion.a>

          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.9 }}
            transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : 1.2 }}
          >
            <a
              href={mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-champagne px-6 py-4 text-[10px] font-semibold uppercase tracking-editorial text-plum-900 transition-colors duration-500 hover:bg-ivory"
            >
              Get Directions
            </a>
            <a
              href={`tel:+${business.whatsappNumber}`}
              className="border border-ivory/30 px-6 py-4 text-[10px] font-semibold uppercase tracking-editorial text-ivory transition-colors duration-500 hover:border-champagne hover:text-champagne"
            >
              Call
            </a>
            <a
              href={whatsappLink(whatsappMessages.visit)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2.5 border border-ivory/30 px-6 py-4 text-[10px] font-semibold uppercase tracking-editorial text-ivory transition-colors duration-500 hover:border-champagne hover:text-champagne"
            >
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp
            </a>
          </motion.div>

          <motion.p
            className="mt-10 inline-flex items-center gap-3 border-t border-ivory/15 pt-6 text-[11px] uppercase tracking-editorial text-champagne"
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.9 }}
            transition={{ duration: reduce ? 0 : 1, delay: reduce ? 0 : 1.5 }}
          >
            See You At Chhayas
            <span aria-hidden>→</span>
          </motion.p>
        </div>

        <Reveal delay={0.2} className="md:col-span-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-ivory/12 md:aspect-[4/5]">
            <iframe
              title={`Map showing ${business.name}, ${business.address.line3}, ${business.address.city}`}
              src={mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full grayscale-[0.35] contrast-[1.05]"
              allowFullScreen
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ivory/10" aria-hidden />
          </div>
          <p className="mt-4 text-[11px] leading-relaxed text-ivory/45">
            Map preview from the registered address. Drop in the exact Google Business Profile pin (and its
            latitude/longitude for schema) once confirmed.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
