import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GALLERY_IMAGES } from '../data/content';
import { useStoneTheme } from '../context/StoneThemeContext';
import { useQuoteModal } from '../context/quoteModalState';
import ImageWithSkeleton from '../components/ImageWithSkeleton';

export default function Portfolio() {
  const { activeStone } = useStoneTheme();
  const { openQuoteModal } = useQuoteModal();
  const [activeCategory, setActiveCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(18);
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = [
    'All',
    'Kitchens',
    'Waterfall Islands',
    'Bathrooms & Vanities',
    'Fireplaces & Staircases',
    'Outdoor Kitchens & Bars',
    'Commercial & Wine Lounges',
    'Stone Slabs & Quarry',
    'Showroom & Sculpture',
  ];

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((item) => item.category === activeCategory);

  const displayedItems = filteredItems.slice(0, visibleCount);

  // Helper to give varied heights and grid spans for a bespoke asymmetric editorial rhythm
  const getAsymmetricClass = (index) => {
    const cycle = index % 6;
    if (cycle === 0) return 'col-span-12 lg:col-span-8 h-[380px] sm:h-[500px]';
    if (cycle === 1) return 'col-span-12 lg:col-span-4 h-[380px] sm:h-[500px]';
    if (cycle === 2) return 'col-span-12 sm:col-span-6 lg:col-span-4 h-[340px] sm:h-[440px]';
    if (cycle === 3) return 'col-span-12 sm:col-span-6 lg:col-span-4 h-[340px] sm:h-[440px]';
    if (cycle === 4) return 'col-span-12 sm:col-span-6 lg:col-span-4 h-[340px] sm:h-[440px]';
    return 'col-span-12 lg:col-span-12 h-[420px] sm:h-[560px]';
  };

  return (
    <div className="bg-[var(--bg)] text-[var(--text)] transition-colors duration-700 min-h-screen">
      {/* Editorial Header Section */}
      <section className="relative pt-32 sm:pt-40 pb-20 sm:pb-24 bg-[#0B0B0C] text-[#F4F2EE] border-b border-[var(--line-dark)] overflow-hidden">
        <div className="absolute inset-0 opacity-15 pointer-events-none mix-blend-color" style={{ backgroundColor: activeStone.accent }} />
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
                Architectural Archive · Harvey, Louisiana
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-light text-white tracking-[-0.02em] leading-[1.05]">
              Signature <br />
              <span className="italic font-normal" style={{ color: activeStone.accent }}>
                stone installations.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-[#DDD8CF] max-w-2xl font-light leading-relaxed">
              Explore completed Marble, Granite, Quartz, and Quartzite installations crafted by King’s Marble &amp; Granite using stone sourced from all over the world.
            </p>

            <div className="pt-2 flex flex-wrap gap-6 text-xs text-[#DDD8CF]/80">
              <div className="flex items-center gap-2">
                <span className="text-[var(--accent)] font-semibold">✦</span>
                <span>{GALLERY_IMAGES.length} Gallery Images</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[var(--accent)] font-semibold">✦</span>
                <span>Marble · Granite · Quartz · Quartzite</span>
              </div>
              <a
                href="https://www.instagram.com/kingmarble06?vrfl=ZWl4M2NuZTEzOGEw"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[var(--accent)] transition-colors"
                title="Follow King's Marble & Granite on Instagram"
              >
                <span className="text-[var(--accent)] font-semibold">✦</span>
                <span className="underline underline-offset-4 font-medium text-[var(--accent)]">Daily Cuts on Instagram @kingmarble06 ↗</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quiet Architectural Filter Navigation (Static in-flow, non-sticky) */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="py-5 sm:py-6 border-b border-[var(--line)] bg-[var(--bg)] transition-colors duration-700"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Horizontal scrollable pills with Framer Motion gliding pill (scrollbar completely hidden) */}
            <div className="flex items-center gap-2 overflow-x-auto md:overflow-visible md:flex-wrap no-scrollbar py-1">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat);
                      setVisibleCount(18);
                    }}
                    className={`relative text-xs uppercase tracking-[0.16em] px-3.5 sm:px-4 py-2 sm:py-2.5 transition-colors duration-300 font-medium whitespace-nowrap shrink-0 border cursor-pointer ${
                      isActive
                        ? 'border-[var(--accent)] text-[#0F0F10] font-semibold shadow-sm'
                        : 'border-[var(--line)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--text-muted)]'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="portfolioActiveTab"
                        className="absolute inset-0 bg-[var(--accent)] pointer-events-none"
                        transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            <div className="text-xs text-[var(--text-muted)] tracking-wider whitespace-nowrap text-left md:text-right shrink-0">
              Showing <strong className="text-[var(--text)] font-semibold">{displayedItems.length}</strong> of {filteredItems.length} items
            </div>
          </div>
        </div>
      </motion.section>

      {/* Asymmetric Luxury Portfolio Gallery */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-12 gap-6 sm:gap-8">
            {displayedItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.6,
                  delay: (idx % 4) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => setSelectedImage(item)}
                className={`group cursor-pointer overflow-hidden border border-[var(--line)] relative bg-[#0B0B0C] transition-all duration-500 hover:border-[var(--text)] shadow-sm ${getAsymmetricClass(
                  idx
                )}`}
              >
                <ImageWithSkeleton
                  src={item.src}
                  alt={item.category}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover transition-transform duration-1000 ease-luxury group-hover:scale-105"
                  loadingText=""
                />
              </motion.div>
            ))}
          </div>

          {/* Load More Button */}
          {visibleCount < filteredItems.length && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mt-20 pt-10 border-t border-[var(--line)]"
            >
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 18)}
                className="btn-primary-luxury cursor-pointer"
              >
                Load Next {Math.min(18, filteredItems.length - visibleCount)} Installations ↓
              </button>
              <p className="text-xs text-[var(--text-muted)] mt-3">
                {filteredItems.length - visibleCount} additional verified photos in reserve
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* High-Resolution Veining Lightbox Modal with Framer Motion AnimatePresence */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-8 text-[#EDEDED]"
            style={{ backgroundColor: 'rgba(11, 11, 12, 0.98)' }}
            onClick={() => setSelectedImage(null)}
          >
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, delay: 0.08 }}
              className="flex items-center justify-between text-white z-20 max-w-7xl mx-auto w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-left">
                <span className="text-xs uppercase tracking-[0.24em] text-[var(--accent)] block font-medium">
                  {selectedImage.category}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="w-11 h-11 border border-white/20 text-white flex items-center justify-center hover:border-white transition-colors cursor-pointer"
                aria-label="Close high-resolution modal"
              >
                ✕
              </button>
            </motion.div>

            {/* Large Image Preview with Luxury Skeleton Loader */}
            <div
              className="flex-1 overflow-auto flex items-center justify-center my-4 max-w-7xl mx-auto w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div
                key={selectedImage.src}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="max-h-[76vh] max-w-[92vw] w-full flex items-center justify-center"
              >
                <ImageWithSkeleton
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  className="max-h-[76vh] max-w-[92vw] shadow-2xl border border-white/10 rounded-sm"
                  imgClassName="max-h-[76vh] max-w-[92vw] object-contain"
                  loadingText="Loading High-Res Image..."
                />
              </motion.div>
            </div>

            {/* Footer Bar with Direct Action */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.35, delay: 0.08 }}
              className="border-t border-white/10 pt-4 max-w-7xl mx-auto w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-white/70 z-20"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="font-light">
                Crafted at Kings Marble &amp; Granite · 1848 Industrial Blvd, Harvey LA
              </p>
              <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                <a
                  href="tel:+15043666680"
                  className="text-[var(--accent)] font-medium hover:text-white transition-colors uppercase tracking-wider"
                >
                  Office: (504) 366-6680
                </a>
                <a
                  href="tel:+15047237898"
                  className="text-white/80 font-medium hover:text-[var(--accent)] transition-colors uppercase tracking-wider"
                >
                  Cell: (504) 723-7898
                </a>
                <button
                  type="button"
                  onClick={() => {
                    const cat = selectedImage.category;
                    setSelectedImage(null);
                    openQuoteModal(cat);
                  }}
                  className="btn-primary-luxury !py-2 !px-4 text-xs cursor-pointer"
                >
                  Get a Quote →
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Editorial Bottom CTA */}
      <section className="py-24 border-t border-[var(--line)] bg-[var(--bg)] transition-colors duration-700">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto px-4 text-center space-y-6"
        >
          <span className="text-label text-[var(--accent)] tracking-[0.24em] block">
            Bespoke Architectural Surface Commissioning
          </span>
          <h2 className="font-display text-3xl sm:text-5xl text-[var(--text)] font-light leading-tight">
            Have a demanding stone design in mind?
          </h2>
          <p className="text-sm text-[var(--text-muted)] max-w-xl mx-auto leading-relaxed">
            From seamless waterfall kitchen islands to 18-foot floor-to-ceiling fireplaces, our master stone fabricators bring generational precision to your residential or commercial project.
          </p>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="btn-primary-luxury cursor-pointer"
            >
              Get a Quote
            </button>
            <a href="tel:+15043666680" className="btn-outline-luxury">
              Office: (504) 366-6680
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
