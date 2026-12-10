import React from 'react';
import { motion } from 'framer-motion';
import { COMPANY_INFO } from '../data/content';
import { useStoneTheme } from '../context/StoneThemeContext';
import { getQuoteChannelLinks } from '../utils/quoteLinks';

export default function Contact() {
  const { activeStone } = useStoneTheme();
  const quoteLinks = getQuoteChannelLinks();

  return (
    <div className="bg-[var(--bg)] text-[var(--text)] transition-colors duration-700 min-h-screen">
      {/* Editorial Header Section */}
      <section className="relative pt-32 sm:pt-40 pb-20 sm:pb-24 bg-[#0B0B0C] text-[#F4F2EE] border-b border-[var(--line-dark)] overflow-hidden">
        <div
          className="absolute inset-0 opacity-15 pointer-events-none mix-blend-color"
          style={{ backgroundColor: activeStone.accent }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-5"
          >
            <div className="inline-flex items-center gap-2.5 bg-white/10 px-3 py-1.5 backdrop-blur-md border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: activeStone.accent }} />
              <span className="text-xs uppercase tracking-[0.22em] text-white/80 font-medium">
                Direct Desk · Harvey, Louisiana
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-light text-white tracking-[-0.02em] leading-[1.05]">
              Initiate your <br />
              <span className="italic font-normal" style={{ color: activeStone.accent }}>
                stone commission.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-[#DDD8CF] max-w-2xl font-light leading-relaxed">
              Schedule a private walkthrough of our Harvey slab reserve or request an in-home digital laser template consultation with our senior stone estimating team.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content & Form */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-12 gap-12 lg:gap-16">
            {/* Showroom & Logistics Information */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="col-span-12 lg:col-span-5 space-y-10 text-left"
            >
              <div className="space-y-3">
                <span className="text-label text-xs text-[var(--accent)] tracking-[0.22em] block font-medium">
                  Studio &amp; Indoor Yard
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-light text-[var(--text)]">
                  Visit the Harvey Facility
                </h2>
                <p className="text-sm text-[var(--text-muted)] font-light leading-relaxed">
                  Experience full slabs under natural and calibrated lighting. Meet directly with our fabrication engineers to examine veining continuity and edge options.
                </p>
              </div>

              <div className="space-y-8 pt-4 border-t border-[var(--line)]">
                <div>
                  <span className="text-label text-xs text-[var(--text)] tracking-wider block mb-1">
                    Facility Address
                  </span>
                  <p className="text-base font-light text-[var(--text)]">
                    <a
                      href="https://maps.app.goo.gl/dkJQrof9kvrVG4mLA"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[var(--accent)] transition-colors underline underline-offset-4"
                    >
                      1848 Industrial Blvd ↗
                    </a>
                  </p>
                  <p className="text-xs text-[var(--text-muted)] font-light">Harvey, LA 70058, United States</p>
                  <p className="text-xs text-[var(--text-muted)] font-light mt-1">Private client parking &amp; covered slab crane viewing yard</p>
                </div>

                <div>
                  <span className="text-label text-xs text-[var(--text)] tracking-wider block mb-2">
                    Hours of Operation
                  </span>
                  <div className="text-xs space-y-1.5 font-light text-[var(--text-muted)]">
                    <div className="flex justify-between py-1 border-b border-[var(--line)]">
                      <span>Monday – Friday</span>
                      <span className="text-[var(--text)] font-medium">8:00 AM – 5:00 PM</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[var(--line)]">
                      <span>Saturday</span>
                      <span className="text-[var(--text)] font-medium">8:00 AM – 5:00 PM</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span>Sunday</span>
                      <span className="text-[var(--accent)] font-medium">Closed</span>
                    </div>
                  </div>
                </div>

                <div>
                  <span className="text-label text-xs text-[var(--text)] tracking-wider block mb-1.5">
                    Direct Contact
                  </span>
                  <div className="space-y-1 text-sm font-light text-[var(--text)]">
                    <p>
                      <span className="text-xs text-[var(--text-muted)] mr-1.5">Office:</span>
                      <a href={`tel:${COMPANY_INFO.officePhoneRaw}`} className="hover:text-[var(--accent)] transition-colors font-medium">
                        {COMPANY_INFO.officePhone}
                      </a>
                    </p>
                    <p>
                      <span className="text-xs text-[var(--text-muted)] mr-1.5">Cell:</span>
                      <a href={`tel:${COMPANY_INFO.cellPhoneRaw}`} className="hover:text-[var(--accent)] transition-colors font-medium">
                        {COMPANY_INFO.cellPhone}
                      </a>
                    </p>
                    <p className="text-xs text-[var(--text-muted)] pt-0.5">
                      <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-[var(--accent)] transition-colors">
                        {COMPANY_INFO.email}
                      </a>
                    </p>
                  </div>
                  <div className="pt-2">
                    <a
                      href="https://www.instagram.com/kingmarble06?vrfl=ZWl4M2NuZTEzOGEw"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[var(--accent)] hover:underline font-medium"
                    >
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                      </svg>
                      <span>Instagram: @kingmarble06 ↗</span>
                    </a>
                  </div>
                </div>

                {/* Quick Map & Directions Card */}
                <div className="p-4 sm:p-5 border border-[var(--line)] bg-[var(--bg-dark)]/5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-widest text-[var(--accent)] font-semibold flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      Harvey Slab Yard
                    </span>
                    <a
                      href="https://maps.app.goo.gl/dkJQrof9kvrVG4mLA"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[var(--text)] hover:text-[var(--accent)] underline underline-offset-4 transition-colors font-medium"
                    >
                      Directions ↗
                    </a>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                    12 minutes from Downtown New Orleans across the Crescent City Connection. Covered crane viewing yard.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Get a Quote Directly (Form Hidden) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="col-span-12 lg:col-span-7 border border-[var(--line)] p-8 sm:p-12 bg-[var(--bg)] transition-colors duration-700"
            >
              <div className="space-y-8 text-left">
                <div className="space-y-3 border-b border-[var(--line)] pb-6">
                  <span className="text-label text-xs text-[var(--accent)] tracking-widest block">
                    Get a Quote · No Fixed Pricing
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl font-light text-[var(--text)]">
                    Request a Custom Quote
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] font-light leading-relaxed max-w-xl">
                    Every Marble, Granite, Quartz, and Quartzite project is custom quoted based on stone selection and exact measurements. Reach our team directly through Call, Email, SMS, or WhatsApp.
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
                        href={quoteLinks.callOfficeHref}
                        className="flex items-center justify-between text-[var(--text)] hover:text-[var(--accent)] transition-colors"
                      >
                        <span className="text-[var(--text-muted)]">Office:</span>
                        <span className="font-semibold">{COMPANY_INFO.officePhone} ↗</span>
                      </a>
                      <a
                        href={quoteLinks.callCellHref}
                        className="flex items-center justify-between text-[var(--text)] hover:text-[var(--accent)] transition-colors"
                      >
                        <span className="text-[var(--text-muted)]">Cell:</span>
                        <span className="font-semibold">{COMPANY_INFO.cellPhone} ↗</span>
                      </a>
                    </div>
                  </div>

                  {/* 2. Email */}
                  <a
                    href={quoteLinks.emailHref}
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
                    href={quoteLinks.smsHref}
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
                    href={quoteLinks.whatsappHref}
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
        </div>
      </section>

      {/* Embedded Google Map Section */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="border border-[var(--line)] p-6 sm:p-10 bg-[var(--bg)] transition-colors duration-700 space-y-8 text-left"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-5 pb-6 border-b border-[var(--line)]">
              <div className="space-y-2">
                <span className="text-label text-xs text-[var(--accent)] tracking-widest block font-medium">
                  Studio &amp; Slab Yard Navigation
                </span>
                <h3 className="font-display text-2xl sm:text-4xl text-[var(--text)] font-light">
                  Find Our Harvey Fabrication Facility
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] font-light max-w-xl">
                  Located in the Industrial corridor of Harvey, Louisiana. Conveniently accessible from New Orleans CBD, Metairie, and the Westbank expressway.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://maps.app.goo.gl/dkJQrof9kvrVG4mLA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-luxury text-xs !py-2.5 !px-5"
                >
                  Get Driving Directions →
                </a>
                <a
                  href="https://maps.app.goo.gl/dkJQrof9kvrVG4mLA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-luxury text-xs !py-2.5 !px-5"
                >
                  Open in Google Maps ↗
                </a>
              </div>
            </div>

            {/* Live Interactive Google Map Frame */}
            <div className="w-full h-[420px] sm:h-[500px] overflow-hidden border border-[var(--line)] shadow-inner relative bg-[#0B0B0C]">
              <iframe
                src="https://maps.google.com/maps?q=King%27s+Marble+%26+Granite,+1848+Industrial+Blvd,+Harvey,+LA+70058&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Kings Marble & Granite Studio Location"
                className="w-full h-full"
              />
            </div>

            {/* Travel Times & Facility Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
              <div className="p-4 border border-[var(--line)] bg-[var(--bg-dark)]/5 space-y-1">
                <span className="text-[11px] uppercase tracking-widest text-[var(--accent)] font-semibold block">
                  New Orleans CBD
                </span>
                <p className="text-xs text-[var(--text)] font-medium">12 Minutes</p>
                <p className="text-[11px] text-[var(--text-muted)] font-light">Direct via US-90 BUS West across Crescent City Connection</p>
              </div>
              <div className="p-4 border border-[var(--line)] bg-[var(--bg-dark)]/5 space-y-1">
                <span className="text-[11px] uppercase tracking-widest text-[var(--accent)] font-semibold block">
                  Metairie / Old Metairie
                </span>
                <p className="text-xs text-[var(--text)] font-medium">18 Minutes</p>
                <p className="text-[11px] text-[var(--text-muted)] font-light">Via Causeway Blvd to Earhart or US-90 BUS</p>
              </div>
              <div className="p-4 border border-[var(--line)] bg-[var(--bg-dark)]/5 space-y-1">
                <span className="text-[11px] uppercase tracking-widest text-[var(--accent)] font-semibold block">
                  Kenner &amp; MSY Airport
                </span>
                <p className="text-xs text-[var(--text)] font-medium">25 Minutes</p>
                <p className="text-[11px] text-[var(--text-muted)] font-light">Via I-10 East to US-90 BUS West</p>
              </div>
              <div className="p-4 border border-[var(--line)] bg-[var(--bg-dark)]/5 space-y-1">
                <span className="text-[11px] uppercase tracking-widest text-[var(--accent)] font-semibold block">
                  Private Client Parking
                </span>
                <p className="text-xs text-[var(--text)] font-medium">Free On-Site</p>
                <p className="text-[11px] text-[var(--text-muted)] font-light">Dedicated spaces outside showroom &amp; covered yard</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
