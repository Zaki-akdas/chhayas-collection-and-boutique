import { business, copy, navItems, whatsappLink, whatsappMessages } from '@/lib/site';

/** Dark editorial footer. */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-ivory/10 bg-plum-900 pt-16 text-ivory" aria-label="Footer">
      <div className="fabric-lines absolute inset-0 opacity-60" aria-hidden />
      <div className="relative z-10 mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="display text-[16vw] leading-[0.82] sm:text-[10vw] lg:text-[6.4vw]">CHHAYAS</h2>
            <p className="mt-4 text-[10px] uppercase tracking-editorial text-ivory/55">Collection And Boutique</p>
            <p className="mt-6 max-w-xs text-[12px] leading-[1.85] text-ivory/45">
              {copy.aboutText}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="md:col-span-3">
            <p className="label-sm text-champagne/80">Navigation</p>
            <ul className="mt-5 space-y-3">
              {navItems
                .filter((n) => ['home', 'collections', 'lookbook', 'enquiry', 'visit'].includes(n.id))
                .map((n) => (
                  <li key={n.id}>
                    <a href={`#${n.id}`} className="link-underline text-[13px] text-ivory/70 transition-colors hover:text-champagne">
                      {n.label}
                    </a>
                  </li>
                ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="label-sm text-champagne/80">Contact</p>
            <address className="mt-5 space-y-1 not-italic text-[13px] leading-[1.75] text-ivory/70">
              {business.address.line1}, {business.address.line2}
              <br />
              {business.address.line3}, {business.address.city} {business.address.postalCode}
            </address>
            <a
              href={`tel:+${business.whatsappNumber}`}
              className="link-underline mt-4 inline-block text-[13px] text-champagne"
            >
              {business.phoneDisplay}
            </a>

            <p className="label-sm mt-8 text-champagne/80">Social</p>
            <a
              href={business.social.verified ? business.social.url : '#'}
              {...(business.social.verified ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="link-underline mt-4 inline-block text-[13px] text-ivory/70 transition-colors hover:text-champagne"
              aria-disabled={!business.social.verified}
            >
              {business.social.verified ? business.social.label : 'Social Profile — Verify Link'}
            </a>

            <a
              href={whatsappLink(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 border border-ivory/20 px-5 py-3 text-[10px] font-semibold uppercase tracking-editorial text-ivory/80 transition-colors duration-500 hover:border-champagne hover:text-champagne"
            >
              WhatsApp The Boutique
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-ivory/10 py-6 md:flex-row md:items-center md:justify-between">
          <p className="text-[11px] text-ivory/40">
            © {year} {business.name}. All Rights Reserved.
          </p>
          <p className="text-[11px] text-ivory/35">
            Demo website — collections, products and prices shown are editable placeholders.
          </p>
        </div>
      </div>
    </footer>
  );
}