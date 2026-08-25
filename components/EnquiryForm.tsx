'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useRef, useState } from 'react';
import { business, collections, copy, whatsappLink, whatsappMessages } from '@/lib/site';
import { Reveal } from './Reveal';
import { MagneticButton, WhatsAppIcon } from './Buttons';

type Form = {
  name: string;
  whatsapp: string;
  product: string;
  occasion: string;
  message: string;
  reference: string | null;
};

const empty: Form = { name: '', whatsapp: '', product: '', occasion: '', message: '', reference: null };

const occasions = ['Festive', 'Wedding', 'Party / Evening', 'Everyday', 'Other'];

/**
 * 05 / ENQUIRY — the conversion section.
 *
 * Demo build: there is no backend, so "Send Enquiry" composes the full
 * enquiry into a pre-filled WhatsApp message (with the reference image
 * name noted) and hands it to the boutique on +91 97534 65551.
 * Nothing is silently dropped and no delivery is falsely claimed.
 */
export default function EnquiryForm() {
  const reduce = useReducedMotion();
  const [form, setForm] = useState<Form>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const set = (k: keyof Form, v: string | null) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: '' }));
  };

  const composed = () =>
    [
      `Hello ${business.name}, I would like to enquire about a design.`,
      '',
      `Name: ${form.name || '—'}`,
      `WhatsApp: ${form.whatsapp || '—'}`,
      `Product / Collection: ${form.product || '—'}`,
      `Occasion: ${form.occasion || '—'}`,
      form.reference ? `Reference image: ${form.reference}` : '',
      '',
      form.message || '',
    ]
      .filter(Boolean)
      .join('\n');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = 'Please share your name.';
    if (!/^[0-9+\s-]{8,15}$/.test(form.whatsapp.trim())) next.whatsapp = 'Enter a valid WhatsApp number.';
    setErrors(next);
    if (Object.keys(next).length) return;

    window.open(whatsappLink(composed()), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  const field =
    'w-full border-b bg-transparent py-3 text-sm transition-colors duration-500 focus:outline-none';
  const labelCls = 'label-sm block text-ivory/55';

  return (
    <section id="enquiry" className="relative overflow-hidden bg-plum-900 py-20 text-ivory md:py-28" aria-labelledby="enquiry-heading">
      <div className="fabric absolute inset-0 opacity-55" aria-hidden />
      <div className="fabric-lines absolute inset-0" aria-hidden />

      <div className="relative z-10 mx-auto grid max-w-[1600px] gap-12 px-5 md:grid-cols-12 md:gap-16 md:px-10">
        <Reveal className="md:col-span-5">
          <p className="label-sm text-champagne/85">05 / ENQUIRY</p>
          <h2 id="enquiry-heading" className="display mt-4 text-[13vw] leading-[0.88] sm:text-[9vw] lg:text-[4.4vw]">
            {copy.enquiryHeading}
          </h2>
          <p className="mt-6 max-w-sm text-[13px] leading-[1.9] text-ivory/65 md:text-sm">{copy.enquiryBody}</p>

          <dl className="mt-10 space-y-5 border-t border-ivory/12 pt-6">
            <div>
              <dt className="label-sm text-ivory/45">Boutique</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-ivory/85">
                Shop No. 2, 752-A, Ashoka Garden Road
                <br />
                Ashoka Garden, Bhopal — 462023
              </dd>
            </div>
            <div>
              <dt className="label-sm text-ivory/45">Direct</dt>
              <dd className="mt-1.5">
                <a
                  href={`tel:+${business.whatsappNumber}`}
                  className="link-underline text-sm text-champagne"
                >
                  {business.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="label-sm text-ivory/45">Opening Hours</dt>
              <dd className="mt-1.5 text-sm text-ivory/50">Not yet published — please call or WhatsApp to confirm.</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={0.12} className="md:col-span-7">
          <form onSubmit={submit} noValidate className="border border-ivory/12 bg-plum-800/35 p-6 backdrop-blur-sm md:p-10">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={labelCls}>Name *</label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={(e) => set('name', e.target.value)}
                  placeholder="Your name"
                  autoComplete="name"
                  className={`${field} text-ivory placeholder:text-ivory/30 border-ivory/25 focus:border-champagne ${errors.name ? 'border-rose' : ''}`}
                  aria-invalid={!!errors.name}
                />
                {errors.name && <p className="mt-2 text-[11px] text-rose">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="whatsapp" className={labelCls}>WhatsApp Number *</label>
                <input
                  id="whatsapp"
                  name="whatsapp"
                  inputMode="tel"
                  value={form.whatsapp}
                  onChange={(e) => set('whatsapp', e.target.value)}
                  placeholder="+91"
                  autoComplete="tel"
                  className={`${field} text-ivory placeholder:text-ivory/30 border-ivory/25 focus:border-champagne ${errors.whatsapp ? 'border-rose' : ''}`}
                  aria-invalid={!!errors.whatsapp}
                />
                {errors.whatsapp && <p className="mt-2 text-[11px] text-rose">{errors.whatsapp}</p>}
              </div>

              <div>
                <label htmlFor="product" className={labelCls}>Product / Collection</label>
                <select
                  id="product"
                  name="product"
                  value={form.product}
                  onChange={(e) => set('product', e.target.value)}
                  className={`${field} text-ivory border-ivory/25 focus:border-champagne`}
                >
                  <option value="" className="bg-plum-900">Select a collection</option>
                  {collections.map((c) => (
                    <option key={c.slug} value={c.title} className="bg-plum-900">
                      {c.title}
                    </option>
                  ))}
                  <option value="Not sure yet" className="bg-plum-900">Not sure yet</option>
                </select>
              </div>

              <div>
                <label htmlFor="occasion" className={labelCls}>Occasion</label>
                <select
                  id="occasion"
                  name="occasion"
                  value={form.occasion}
                  onChange={(e) => set('occasion', e.target.value)}
                  className={`${field} text-ivory border-ivory/25 focus:border-champagne`}
                >
                  <option value="" className="bg-plum-900">Select an occasion</option>
                  {occasions.map((o) => (
                    <option key={o} value={o} className="bg-plum-900">
                      {o}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="message" className={labelCls}>Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => set('message', e.target.value)}
                  placeholder="Describe the design, colour, fabric or budget you have in mind."
                  className={`${field} resize-none text-ivory placeholder:text-ivory/30 border-ivory/25 focus:border-champagne`}
                />
              </div>

              <div className="sm:col-span-2">
                <span className={labelCls}>Reference Image</span>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="border border-ivory/25 px-5 py-3 text-[10px] font-semibold uppercase tracking-editorial text-ivory/80 transition-colors duration-500 hover:border-champagne hover:text-champagne"
                  >
                    Attach Reference
                  </button>
                  <input
                    ref={fileRef}
                    id="reference"
                    name="reference"
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => set('reference', e.target.files?.[0]?.name ?? null)}
                  />
                  <span className="text-[11px] text-ivory/45">
                    {form.reference ?? 'Optional — send the actual photo on WhatsApp for a faster reply.'}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <MagneticButton type="submit" variant="light" className="min-w-[12rem] justify-center">
                Send Enquiry
              </MagneticButton>
              <a
                href={whatsappLink(form.name || form.message ? composed() : whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 border border-ivory/25 px-6 py-4 text-[10px] font-semibold uppercase tracking-editorial text-ivory transition-colors duration-500 hover:border-champagne hover:text-champagne"
              >
                <WhatsAppIcon className="h-4 w-4" /> Continue On WhatsApp
              </a>
            </div>

            <AnimatePresence>
              {sent && !reduce && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-6 border-l border-champagne pl-4 text-[12px] leading-relaxed text-champagne"
                  role="status"
                >
                  WhatsApp has opened with your enquiry pre-filled. If it didn't open, tap “Continue On
                  WhatsApp” — a demo build cannot submit the form to a server.
                </motion.p>
              )}
            </AnimatePresence>

            <p className="mt-6 text-[11px] leading-relaxed text-ivory/40">
              Demo form: enquiries are delivered through WhatsApp on {`+91 97534 65551`}. Connect an email or
              CRM endpoint here before production.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
