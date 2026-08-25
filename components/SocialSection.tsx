'use client';

import Image from 'next/image';
import { business } from '@/lib/site';
import { Reveal } from './Reveal';
import { ArrowIcon } from './Buttons';

/**
 * 07 / FOLLOW THE COLLECTION
 * ⚠ The boutique's social profile has NOT been verified, so no handle or
 * URL is invented anywhere on the site. The CTA is an editable placeholder.
 */
export default function SocialSection() {
  const verified = business.social.verified;

  return (
    <section id="social" className="relative overflow-hidden bg-chocolate-900 py-20 text-ivory md:py-28" aria-labelledby="social-heading">
      {/* film-strip of boutique frames */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex gap-3 overflow-hidden opacity-25" aria-hidden>
        {['/img/cat-new.jpg', '/img/cat-festive.jpg', '/img/cat-party.jpg', '/img/cat-occasion.jpg', '/img/cat-ethnic.jpg'].map((src) => (
          <div key={src} className="relative aspect-[3/4] w-40 shrink-0 md:w-56">
            <Image src={src} alt="" fill sizes="224px" className="object-cover" />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-chocolate-900 via-chocolate-900/85 to-chocolate-900" aria-hidden />

      <div className="relative z-10 mx-auto flex max-w-[1600px] flex-col items-center gap-7 px-5 text-center md:px-10">
        <Reveal>
          <p className="label-sm text-champagne/80">07 / Social</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 id="social-heading" className="display text-[12vw] leading-[0.88] sm:text-[8vw] lg:text-[5.2vw]">
            FOLLOW THE
            <br />
            COLLECTION
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="max-w-sm text-[13px] leading-[1.9] text-ivory/60">
            Discover new looks, collection updates and fashion inspiration.
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <a
            href={verified ? business.social.url : '#'}
            target={verified ? '_blank' : undefined}
            rel="noopener noreferrer"
            tabIndex={verified ? undefined : -1}
            aria-disabled={!verified}
            className="group inline-flex items-center gap-4 border border-champagne/40 px-7 py-4 text-[10px] font-semibold uppercase tracking-editorial text-champagne transition-colors duration-500 hover:bg-champagne hover:text-chocolate-900"
          >
            {verified ? 'Explore Social' : 'Social Profile — Verify Link'}
            <span aria-hidden className="inline-block transition-transform duration-500 group-hover:translate-x-1.5">
              <ArrowIcon />
            </span>
          </a>
        </Reveal>

        {!verified && (
          <Reveal delay={0.24}>
            <p className="max-w-md text-[11px] leading-relaxed text-ivory/40">
              Owner note: the boutique's social profile has not been supplied, so no username or URL is
              published. Set <code className="text-champagne/70">business.social</code> in{' '}
              <code className="text-champagne/70">lib/site.ts</code> once the link is confirmed.
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
