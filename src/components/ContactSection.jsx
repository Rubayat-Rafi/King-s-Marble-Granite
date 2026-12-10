import React from 'react';
import { motion } from 'framer-motion';
import { COMPANY_INFO } from '../data/content';
import { getQuoteChannelLinks } from '../utils/quoteLinks';

export default function ContactSection() {
  const links = getQuoteChannelLinks();

  return (
    <section id="contact" className="py-24 sm:py-36 bg-[var(--bg)] border-t border-[var(--line)] text-left transition-colors duration-1000 ease-luxury">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Headline & Contact Info with Framer Motion Fade-Up */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <span className="text-xs uppercase tracking-[0.24em] text-[var(--accent)] font-medium block">
              05 / Direct Consultation
            </span>

            <h2 className="font-display text-4xl sm:text-6xl text-[var(--text)] font-light leading-[1.02]">
              Begin your commission.
            </h2>

            <p className="text-base text-[var(--text-muted)] font-light leading-relaxed">
              Every project begins with a conversation about light, flow, and stone species.
              Reach our Harvey office at{' '}
              <a
                href={`tel:${COMPANY_INFO.officePhoneRaw}`}
                className="text-[var(--text)] underline decoration-[var(--accent)] underline-offset-4 font-medium"
              >
                {COMPANY_INFO.officePhone}
              </a>{' '}
              or cell at{' '}
              <a
                href={`tel:${COMPANY_INFO.cellPhoneRaw}`}
                className="text-[var(--text)] underline decoration-[var(--accent)] underline-offset-4 font-medium"
              >
                {COMPANY_INFO.cellPhone}
              </a>
              , or request a quote via Call, Email, SMS, or WhatsApp.
            </p>

            <div className="pt-6 border-t border-[var(--line)] space-y-3 text-xs text-[var(--text-muted)]">
              <p>
                <strong className="text-[var(--text)] font-medium">Studio &amp; Slab Yard:</strong>{' '}
                <a
                  href="https://maps.app.goo.gl/dkJQrof9kvrVG4mLA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--accent)] transition-colors underline underline-offset-4"
                >
                  1848 Industrial Blvd, Harvey, LA 70058 ↗
                </a>
              </p>
              <p>
                <strong className="text-[var(--text)] font-medium">Office:</strong>{' '}
                <a href={`tel:${COMPANY_INFO.officePhoneRaw}`} className="hover:text-[var(--accent)] transition-colors font-medium">
                  {COMPANY_INFO.officePhone}
                </a>
              </p>
              <p>
                <strong className="text-[var(--text)] font-medium">Cell:</strong>{' '}
                <a href={`tel:${COMPANY_INFO.cellPhoneRaw}`} className="hover:text-[var(--accent)] transition-colors font-medium">
                  {COMPANY_INFO.cellPhone}
                </a>
              </p>
              <p>
                <strong className="text-[var(--text)] font-medium">Email:</strong>{' '}
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-[var(--accent)] transition-colors font-medium">
                  {COMPANY_INFO.email}
                </a>
              </p>
              <p>
                <strong className="text-[var(--text)] font-medium">Instagram:</strong>{' '}
                <a
                  href="https://www.instagram.com/kingmarble06?vrfl=ZWl4M2NuZTEzOGEw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--accent)] hover:underline font-medium"
                >
                  @kingmarble06 ↗
                </a>
              </p>
              <p>
                <strong className="text-[var(--text)] font-medium">Hours:</strong> Monday – Saturday: 8:00 AM – 5:00 PM (Sunday Closed)
              </p>
            </div>
          </motion.div>

          {/* Direct 4-Channel Get a Quote Panel (Form Hidden) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 p-8 sm:p-12 border border-[var(--line)] bg-[var(--bg)] shadow-sm"
          >
            <div className="space-y-8">
              <div className="space-y-2 border-b border-[var(--line)] pb-6">
                <span className="text-xs uppercase tracking-[0.22em] text-[var(--accent)] font-medium block">
                  Get a Quote · No Fixed Pricing
                </span>
                <h3 className="font-display text-2xl sm:text-4xl text-[var(--text)] font-light">
                  Get a Quote Directly
                </h3>
                <p className="text-sm text-[var(--text-muted)] font-light leading-relaxed max-w-xl">
                  Every Marble, Granite, Quartz, and Quartzite project is custom quoted based on stone selection and exact measurements. Reach us directly through Call, Email, SMS, or WhatsApp.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* 1. Call (Office & Cell) */}
                <div className="p-5 border border-[var(--line)] space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text)]">
                    <svg className="w-4 h-4 text-[var(--accent)] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span>Call</span>
                  </div>
                  <div className="space-y-1.5 text-xs">
                    <a
                      href={links.callOfficeHref}
                      className="flex items-center justify-between text-[var(--text)] hover:text-[var(--accent)] transition-colors"
                    >
                      <span className="text-[var(--text-muted)]">Office:</span>
                      <span className="font-semibold">{COMPANY_INFO.officePhone} ↗</span>
                    </a>
                    <a
                      href={links.callCellHref}
                      className="flex items-center justify-between text-[var(--text)] hover:text-[var(--accent)] transition-colors"
                    >
                      <span className="text-[var(--text-muted)]">Cell:</span>
                      <span className="font-semibold">{COMPANY_INFO.cellPhone} ↗</span>
                    </a>
                  </div>
                </div>

                {/* 2. Email */}
                <a
                  href={links.emailHref}
                  className="p-5 border border-[var(--line)] hover:border-[var(--accent)] transition-colors flex flex-col justify-between gap-3 group"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                    <svg className="w-4 h-4 text-[var(--accent)] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span>Email</span>
                  </div>
                  <span className="text-xs text-[var(--text-muted)] group-hover:text-[var(--text)] transition-colors truncate">
                    {COMPANY_INFO.email} ↗
                  </span>
                </a>

                {/* 3. SMS */}
                <a
                  href={links.smsHref}
                  className="p-5 border border-[var(--line)] hover:border-[var(--accent)] transition-colors flex flex-col justify-between gap-3 group"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                    <svg className="w-4 h-4 text-[var(--accent)] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                    <span>SMS</span>
                  </div>
                  <span className="text-xs text-[var(--text-muted)] group-hover:text-[var(--text)] transition-colors">
                    Text Cell: {COMPANY_INFO.cellPhone} ↗
                  </span>
                </a>

                {/* 4. WhatsApp (Personal) */}
                <a
                  href={links.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 border border-[var(--accent)]/60 bg-[var(--accent)]/10 hover:bg-[var(--accent)]/20 transition-colors flex flex-col justify-between gap-3 group"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.453 3.484 1.328 5L2 22l5.156-1.359c1.469.797 3.141 1.219 4.875 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.641-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391.203 0 .406 0 .594.016.188.016.438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.156.344-.313.516-.156.172-.328.391-.469.516-.156.141-.313.297-.141.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.469.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.719.813 2.016.953.297.141.484.219.563.344.078.125.078.734-.172 1.438z" />
                    </svg>
                    <span>WhatsApp (Personal)</span>
                  </div>
                  <span className="text-xs text-[var(--text)]">
                    Message {COMPANY_INFO.cellPhone} ↗
                  </span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Embedded Interactive Google Map with Framer Motion Fade-Up */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 pt-12 border-t border-[var(--line)]"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[var(--accent)] font-medium block">
                Atelier &amp; Slab Yard Location
              </span>
              <h3 className="font-display text-2xl sm:text-3xl text-[var(--text)] font-light">
                1848 Industrial Blvd, Harvey, Louisiana 70058
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://maps.app.goo.gl/dkJQrof9kvrVG4mLA"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-luxury text-xs !py-2.5 !px-5"
              >
                Open in Google Maps ↗
              </a>
              <a
                href="https://maps.app.goo.gl/dkJQrof9kvrVG4mLA"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-luxury text-xs !py-2.5 !px-5"
              >
                Get Driving Directions →
              </a>
            </div>
          </div>
          <div className="w-full h-[320px] sm:h-[420px] overflow-hidden border border-[var(--line)] bg-[#0B0B0C]">
            <iframe
              src="https://maps.google.com/maps?q=King%27s+Marble+%26+Granite,+1848+Industrial+Blvd,+Harvey,+LA+70058&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="King's Marble & Granite Harvey Facility Location"
              className="w-full h-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
