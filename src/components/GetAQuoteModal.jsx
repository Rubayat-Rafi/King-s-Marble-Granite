import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COMPANY_INFO } from '../data/content';
import { useQuoteModal } from '../context/quoteModalState';
import { getQuoteChannelLinks } from '../utils/quoteLinks';

const PROJECT_OPTIONS = [
  'Kitchen Countertops & Island',
  'Mitered Waterfall Island',
  'Full-Height Slab Backsplash',
  'Bathroom Vanity & Shower',
  'Fireplace Surround',
  'Outdoor Kitchen & Bar',
  'Commercial / Hospitality Installation',
];

const STONE_OPTIONS = ['Marble', 'Granite', 'Quartz', 'Quartzite', 'Undecided / Need Guidance'];

function QuoteModalBody({ defaultProject, onClose }) {
  const [details, setDetails] = useState(() => ({
    name: '',
    projectType: PROJECT_OPTIONS[0],
    stonePreference: 'Marble',
    notes: defaultProject ? `Interested in: ${defaultProject}` : '',
  }));

  const links = getQuoteChannelLinks(details);

  return (
    <div className="p-6 sm:p-8 space-y-6 text-left">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
        <div className="space-y-1.5">
          <span className="text-[11px] uppercase tracking-[0.24em] text-[var(--accent)] font-medium block">
            No Fixed Pricing · Custom Project Quote
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-white font-light leading-tight">
            Get a Quote
          </h2>
          <p className="text-xs text-[#A3A09A] font-light leading-relaxed max-w-md">
            Every stone project is custom quoted based on material selection and measurements. Reach us directly through Call, Email, SMS, or WhatsApp.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-10 h-10 shrink-0 border border-white/15 text-white/80 hover:text-white hover:border-white flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close quote dialog"
        >
          ✕
        </button>
      </div>

      {/* Optional Project Details (Pre-fills Email, SMS & WhatsApp messages) */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[11px] uppercase tracking-wider text-white/75 block font-medium">
              Your Name (Optional)
            </label>
            <input
              type="text"
              placeholder="Your name"
              value={details.name}
              onChange={(e) => setDetails({ ...details, name: e.target.value })}
              className="w-full bg-[#151518] border border-white/15 px-3.5 py-2.5 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] uppercase tracking-wider text-white/75 block font-medium">
              Material Preference
            </label>
            <select
              value={details.stonePreference}
              onChange={(e) => setDetails({ ...details, stonePreference: e.target.value })}
              className="w-full bg-[#151518] border border-white/15 px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[var(--accent)] cursor-pointer"
            >
              {STONE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[11px] uppercase tracking-wider text-white/75 block font-medium">
            Project Scope
          </label>
          <select
            value={details.projectType}
            onChange={(e) => setDetails({ ...details, projectType: e.target.value })}
            className="w-full bg-[#151518] border border-white/15 px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[var(--accent)] cursor-pointer"
          >
            {PROJECT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-[11px] uppercase tracking-wider text-white/75 block font-medium">
            Project Notes (Optional)
          </label>
          <textarea
            rows={2}
            placeholder="Kitchen island, vanity, dimensions, or timeline..."
            value={details.notes}
            onChange={(e) => setDetails({ ...details, notes: e.target.value })}
            className="w-full bg-[#151518] border border-white/15 px-3.5 py-2.5 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-[var(--accent)]"
          />
        </div>
      </div>

      {/* 4 Quote Request Channels */}
      <div className="space-y-3 pt-2 border-t border-white/10">
        <span className="text-[11px] uppercase tracking-[0.2em] text-[var(--accent)] font-medium block">
          Choose How to Request Your Quote
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* 1. Call (Office & Cell) */}
          <div className="p-3.5 border border-white/15 bg-white/[0.03] space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white">
              <svg className="w-4 h-4 text-[var(--accent)] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>Call</span>
            </div>
            <div className="flex flex-col gap-1 text-xs">
              <a
                href={links.callOfficeHref}
                className="text-white/85 hover:text-[var(--accent)] transition-colors flex justify-between items-center"
              >
                <span className="text-white/55">Office:</span>
                <span className="font-medium">{COMPANY_INFO.officePhone} ↗</span>
              </a>
              <a
                href={links.callCellHref}
                className="text-white/85 hover:text-[var(--accent)] transition-colors flex justify-between items-center"
              >
                <span className="text-white/55">Cell:</span>
                <span className="font-medium">{COMPANY_INFO.cellPhone} ↗</span>
              </a>
            </div>
          </div>

          {/* 2. Email */}
          <a
            href={links.emailHref}
            className="p-3.5 border border-white/15 bg-white/[0.03] hover:border-[var(--accent)] transition-colors flex flex-col justify-between gap-2 group"
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white group-hover:text-[var(--accent)] transition-colors">
              <svg className="w-4 h-4 text-[var(--accent)] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>Email</span>
            </div>
            <span className="text-xs text-white/80 truncate">{COMPANY_INFO.email} ↗</span>
          </a>

          {/* 3. SMS */}
          <a
            href={links.smsHref}
            className="p-3.5 border border-white/15 bg-white/[0.03] hover:border-[var(--accent)] transition-colors flex flex-col justify-between gap-2 group"
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white group-hover:text-[var(--accent)] transition-colors">
              <svg className="w-4 h-4 text-[var(--accent)] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
              <span>SMS</span>
            </div>
            <span className="text-xs text-white/80">Text Cell: {COMPANY_INFO.cellPhone} ↗</span>
          </a>

          {/* 4. WhatsApp (Personal) */}
          <a
            href={links.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3.5 border border-[var(--accent)]/60 bg-[var(--accent)]/10 hover:bg-[var(--accent)]/20 transition-colors flex flex-col justify-between gap-2 group"
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.453 3.484 1.328 5L2 22l5.156-1.359c1.469.797 3.141 1.219 4.875 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.641-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391.203 0 .406 0 .594.016.188.016.438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.156.344-.313.516-.156.172-.328.391-.469.516-.156.141-.313.297-.141.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.469.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.719.813 2.016.953.297.141.484.219.563.344.078.125.078.734-.172 1.438z" />
              </svg>
              <span>WhatsApp (Personal)</span>
            </div>
            <span className="text-xs text-white/90">Message {COMPANY_INFO.cellPhone} ↗</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default function GetAQuoteModal() {
  const { isOpen, openCount, defaultProject, closeQuoteModal } = useQuoteModal();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeQuoteModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeQuoteModal]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Get a Quote"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={closeQuoteModal}
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#0E0E10] border border-white/15 shadow-2xl my-auto"
          >
            <QuoteModalBody key={openCount} defaultProject={defaultProject} onClose={closeQuoteModal} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
