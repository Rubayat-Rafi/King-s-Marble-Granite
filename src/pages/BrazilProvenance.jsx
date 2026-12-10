import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import { useStoneTheme } from '../context/StoneThemeContext';
import { useQuoteModal } from '../context/quoteModalState';
import { COMPANY_INFO } from '../data/content';

// Verified photographic documentation from worldwide quarry sourcing and New Orleans exhibitions
const WORLDWIDE_QUARRY_MEDIA = [
  {
    id: 1,
    src: '/brazil/owner-quarry-summit.webp',
    title: 'Musa at the Mountain Quarry Summit',
    location: 'International Quarry Expedition',
    category: 'Quarry Expedition',
    caption: 'King’s Marble & Granite co-founder Musa standing at the sheer mountain rim overlooking an open-pit stone extraction crater, auditing crystalline marble and quartzite strata before block selection.',
    tag: 'Co-Founder On-Site Selection',
    details: 'Raw Mountain Bedrock · High-Elevation Quarry Crest',
    lotCode: 'WORLDWIDE-EXPEDITION-01'
  },
  {
    id: 2,
    src: '/brazil/owner-monolith-blocks.webp',
    title: 'Hand-Tagging Giant Monolith Blocks',
    location: 'Worldwide Quarry Reserve & Gang-Saw Yard',
    category: 'Block Selection',
    caption: 'Directly inspecting multi-ton monolithic stone blocks fresh off diamond-wire excavation benches. Each block is audited for solid crystal density, tagged with lot codes ("5957"), and reserved exclusively for King’s Marble & Granite.',
    tag: 'First-Choice Monolith Reserve',
    details: 'Calibrated Mega-Blocks · Stamped Lot #5957',
    lotCode: 'RESERVE-LOT-5957'
  },
  {
    id: 3,
    src: '/brazil/brazil-quarry-landscape.webp',
    title: 'Active Quarry Amphitheater & Derrick Crane',
    location: 'International Quarry Basin',
    category: 'Extraction Site',
    caption: 'Expansive panoramic landscape of a stepped open-pit quarry basin. A heavy-duty derrick crane hoists squared monolithic blocks along the stepped bedrock tiers.',
    tag: 'Active Geological Extraction',
    details: 'Stepped Bench Quarrying · 30+ Meter Vertical Faces',
    lotCode: 'QUARRY-PIT-SECTOR-A'
  },
  {
    id: 4,
    src: '/brazil/quarry-basin-blocks.webp',
    title: 'Numbered Sequential Blocks in the Basin',
    location: 'Worldwide Quarry Basin',
    category: 'Sequential Slices',
    caption: 'High-angle perspective of precision-cut rectangular quartzite and marble blocks staged in the quarry basin. Each block is numbered sequentially so consecutive sister slabs retain flawless continuous vein flow when sliced.',
    tag: 'Sequential Lot Coding',
    details: 'Sequential Bookmatch Parcels · Diamond Wire Sawn',
    lotCode: 'LOT-BUNDLE-SERIES-B'
  },
  {
    id: 5,
    src: '/brazil/tiered-bedrock-cliffs.webp',
    title: 'Sunlit Diamond-Wire Stepped Cut Face',
    location: 'International Stone Quarry',
    category: 'Geological Strata',
    caption: 'Golden afternoon sunlight illuminating vertical bedrock tiers and clean perpendicular diamond-wire cuts. Zero explosives are used, preserving the natural crystal lattice without hidden shock fractures.',
    tag: 'Wire-Saw Precision Cleavage',
    details: 'Pure Natural Strata · Zero Explosive Fractures',
    lotCode: 'GEOLOGICAL-STRATA-05'
  },
  {
    id: 6,
    src: '/brazil/quarry-cleavage-rigging.webp',
    title: 'Heavy Bedrock Cleavage & Crane Hoisting Rig',
    location: 'Mountain Quarry Extraction Pit',
    category: 'Heavy Rigging',
    caption: 'Close detail of the sheer vertical cleavage line and heavy steel derrick cables used to safely hoist massive 25-ton monolithic blocks away from the mountain face for international transport to Harvey, Louisiana.',
    tag: 'Heavy Hoisting & Transport',
    details: '25-Ton Monolith Rigging · Worldwide Prep',
    lotCode: 'RIGGING-LINE-ALPHA'
  }
];

const SUPERDOME_EXHIBITION_MEDIA = [
  {
    id: 7,
    src: '/brazil/superdome-founder-solo.webp',
    title: 'Musa · Hand-Carved Marble Column & Kings Crown',
    location: 'Mercedes-Benz Superdome · New Orleans, Louisiana',
    category: 'Classical Stone Masonry',
    caption: 'Co-founder Musa standing beside our monumental fluted classical column and custom marble "KINGS" crown sculpture — demonstrating our complete craft from sourcing stone worldwide to hand-carving architectural masterpieces in Louisiana.',
    tag: 'Musa · Superdome Showcase',
    details: 'Solid Natural Marble · Fluted Classical Column',
    event: 'Mercedes-Benz Superdome Exhibition Booth'
  },
  {
    id: 8,
    src: '/brazil/superdome-founders-column.webp',
    title: 'Co-Founders Hussain & Musa at the Superdome',
    location: 'Mercedes-Benz Superdome · New Orleans, Louisiana',
    category: 'Master Exhibition',
    caption: 'Co-founders Hussain & Musa standing proudly beside their signature hand-carved solid marble fluted column and "KINGS" crown sculpture alongside full-height bookmatched slabs sourced from all over the world at the New Orleans Home & Architecture Expo.',
    tag: 'Hussain & Musa · Superdome Showcase',
    details: 'Custom Hand-Carved Marble Column & Crown Sculpture',
    event: 'New Orleans Home & Architecture Expo · Mercedes-Benz Superdome'
  }
];

// Silent video showcase & international stone quarry archive
const WORLDWIDE_VIDEO_REELS = [
  {
    id: 'reel-featured',
    reelNumber: '01',
    title: "King's Marble & Granite · Worldwide Sourcing",
    duration: '1:42',
    location: 'Worldwide Quarries & Harvey, LA',
    category: 'Featured Showcase',
    tag: 'Featured Reel',
    portrait: true,
    allowSound: true,
    description: "Featured showcase of King's Marble & Granite — direct worldwide quarry sourcing, backlit onyx, marble, granite, and custom architectural stonework.",
    mp4: '/videos/worldwide-showcase.mp4',
    poster: '/King’s Social Media/atelier-kings-harvey-yard-sign-02.webp'
  },
  {
    id: 'reel-1',
    reelNumber: '02',
    title: 'Quarry Basin & Stone Block Reserve',
    duration: '1:11',
    location: 'International Open-Pit Quarry Basin',
    category: 'Quarry Overview',
    tag: 'Quarry Basin',
    description: 'Walk-through overlooking the stepped quarry basin and freshly cut stone blocks staged on the quarry floor.',
    mp4: '/brazil/quarry-reel-2.mp4',
    webm: '/brazil/quarry-reel-2.webm',
    poster: '/brazil/quarry-reel-2-thumb.webp'
  },
  {
    id: 'reel-2',
    reelNumber: '03',
    title: 'Mountain Quarry Amphitheater',
    duration: '0:33',
    location: 'International Mountain Quarry',
    category: 'Extraction Site',
    tag: 'Mountain Rim',
    description: 'Panoramic view across the open-pit mountain quarry wall and extraction benches.',
    mp4: '/brazil/quarry-reel-3.mp4',
    webm: '/brazil/quarry-reel-3.webm',
    poster: '/brazil/quarry-reel-3-thumb.webp'
  },
  {
    id: 'reel-3',
    reelNumber: '04',
    title: 'At the Mountain Quarry Summit',
    duration: '0:05',
    location: 'International Quarry Summit',
    category: 'On-Site Visit',
    tag: 'Founder Visit',
    description: 'Standing at the mountain quarry crest overlooking the stone extraction pit.',
    mp4: '/brazil/quarry-reel-4.mp4',
    webm: '/brazil/quarry-reel-4.webm',
    poster: '/brazil/quarry-reel-4-thumb.webp'
  },
  {
    id: 'reel-4',
    reelNumber: '05',
    title: 'Walking the Quarry Floor',
    duration: '2:35',
    location: 'Active Quarry Floor',
    category: 'Quarry Inspection',
    tag: 'Full Walkthrough',
    description: 'Walking across the active quarry floor during our international sourcing visit to inspect raw stone blocks.',
    mp4: '/brazil/quarry-reel-5.mp4',
    webm: '/brazil/quarry-reel-5.webm',
    poster: '/brazil/quarry-reel-5-thumb.webp'
  }
];

export default function BrazilProvenance() {
  const { activeStone } = useStoneTheme();
  const { openQuoteModal } = useQuoteModal();
  const [selectedImage, setSelectedImage] = useState(null);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef(null);

  // Quarry Cinema Archive state
  const [activeReelIndex, setActiveReelIndex] = useState(0);
  const [videoViewMode, setVideoViewMode] = useState('grid');
  const [lightboxVideoIndex, setLightboxVideoIndex] = useState(null);
  const cinemaVideoRef = useRef(null);
  const activeReel = WORLDWIDE_VIDEO_REELS[activeReelIndex];
  const lightboxReel = lightboxVideoIndex !== null ? WORLDWIDE_VIDEO_REELS[lightboxVideoIndex] : null;

  useEffect(() => {
    if (lightboxVideoIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxVideoIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxVideoIndex((prev) => (prev + 1) % WORLDWIDE_VIDEO_REELS.length);
      } else if (e.key === 'ArrowLeft') {
        setLightboxVideoIndex((prev) => (prev - 1 + WORLDWIDE_VIDEO_REELS.length) % WORLDWIDE_VIDEO_REELS.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxVideoIndex]);

  const pauseInlineVideos = () => {
    if (videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
      setVideoPlaying(false);
    }
    if (cinemaVideoRef.current && !cinemaVideoRef.current.paused) {
      cinemaVideoRef.current.pause();
    }
  };

  const openVideoLightbox = (index) => {
    pauseInlineVideos();
    setActiveReelIndex(index);
    setLightboxVideoIndex(index);
  };

  const handleSelectReel = (index) => {
    pauseInlineVideos();
    setActiveReelIndex(index);
    const nextReel = WORLDWIDE_VIDEO_REELS[index];
    if (cinemaVideoRef.current) {
      cinemaVideoRef.current.muted = !nextReel.allowSound;
      cinemaVideoRef.current.volume = nextReel.allowSound ? 1 : 0;
      cinemaVideoRef.current.load();
      cinemaVideoRef.current
        .play()
        .catch(() => {
          // Autoplay policy fallback: user will click play
        });
    }
  };

  const toggleVideo = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = isMuted;
    videoRef.current.volume = isMuted ? 0 : 1;
    if (videoRef.current.paused) {
      videoRef.current
        .play()
        .then(() => setVideoPlaying(true))
        .catch((err) => console.error('Video playback error:', err));
    } else {
      videoRef.current.pause();
      setVideoPlaying(false);
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    const nextMuted = !videoRef.current.muted;
    videoRef.current.muted = nextMuted;
    videoRef.current.volume = nextMuted ? 0 : 1;
    setIsMuted(nextMuted);
  };

  return (
    <div className="bg-[var(--bg)] text-[var(--text)] transition-colors duration-700 min-h-screen">
      {/* ── 1. CINEMATIC HERO: WORLDWIDE STONE SOURCING ── */}
      <section className="relative pt-32 sm:pt-44 pb-24 sm:pb-32 bg-[#08080A] text-[#F4F2EE] border-b border-white/10 overflow-hidden">
        {/* Glow backdrop */}
        <div
          className="absolute -top-40 right-0 w-[600px] h-[600px] rounded-full blur-[160px] opacity-20 pointer-events-none mix-blend-screen"
          style={{ backgroundColor: activeStone.accent }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(250,181,2,0.06),transparent_70%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              {/* Super-badge */}
              <div className="inline-flex items-center gap-2.5 bg-white/5 border border-white/10 px-3.5 py-1.5 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: activeStone.accent }} />
                <span className="text-xs uppercase tracking-[0.24em] text-white/80 font-medium">
                  Worldwide Sourcing · Products Sourced From All Over the World
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-light text-white tracking-[-0.02em] leading-[1.04]">
                Hand-selected from <br />
                <span className="italic font-normal" style={{ color: activeStone.accent }}>
                  quarries all over the world.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#DDD8CF] max-w-2xl font-light leading-relaxed">
                Founded by Hussein &amp; Musa, King’s Marble &amp; Granite brings over 31 years of experience with Marble, Granite, Quartz &amp; Quartzite sourced from all over the world — hand-selecting exceptional natural stone directly for our Harvey, Louisiana showroom.
              </p>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <a
                  href="#owner-journal"
                  className="inline-flex items-center gap-2 bg-[var(--accent)] text-black text-xs uppercase tracking-[0.16em] font-medium px-6 py-3.5 hover:bg-white transition-colors duration-300 shadow-lg shadow-[var(--accent)]/10"
                >
                  Read Our Sourcing Story ↓
                </a>
                <a
                  href="#video-archive"
                  className="inline-flex items-center gap-2 border border-[var(--accent)]/60 bg-[var(--accent)]/10 text-[var(--accent)] text-xs uppercase tracking-[0.16em] font-medium px-6 py-3.5 hover:bg-[var(--accent)] hover:text-black transition-colors duration-300 backdrop-blur-sm"
                >
                  Watch All {WORLDWIDE_VIDEO_REELS.length} Videos ↓
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 border border-white/20 text-white text-xs uppercase tracking-[0.16em] font-medium px-6 py-3.5 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-300 backdrop-blur-sm"
                >
                  Reserve Slabs in Harvey Yard →
                </Link>
              </div>
            </motion.div>

            {/* Co-Founders Photo at the Top */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative aspect-[4/5] overflow-hidden border border-white/15 bg-[#111114] shadow-2xl">
                <img
                  src="/brazil/superdome-founders-column.webp"
                  alt="Co-Founders Hussain & Musa of King's Marble & Granite"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-5">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[var(--accent)] font-semibold block">
                    Co-Founders · Worldwide Stone Sourcing
                  </span>
                  <p className="font-display text-2xl text-white font-light">Hussain &amp; Musa</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 2. THE OWNER'S DIRECT JOURNAL & MANIFESTO ── */}
      <section id="owner-journal" className="py-24 sm:py-32 border-b border-[var(--line)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Large Editorial Quote & Philosophy */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-7 text-left"
            >
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[var(--accent)] font-medium">
                <span>The Founders&apos; Manifesto · Hussein &amp; Musa</span>
                <span className="w-8 h-px bg-[var(--accent)]" />
              </div>

              <h2 className="font-display text-3xl sm:text-5xl font-light text-[var(--text)] leading-tight">
                &ldquo;Why we source stone directly from premier quarries all over the world.&rdquo;
              </h2>

              <div className="space-y-4 text-base sm:text-lg text-[var(--text-muted)] font-light leading-relaxed">
                <p>
                  Most countertop shops buy whatever surplus inventory a regional wholesaler happens to ship. That often leaves homeowners with picked-over lots concealing micro-fissures, brittle pockets, or heavy resin patches.
                </p>
                <p className="text-[var(--text)] font-normal italic border-l-2 border-[var(--accent)] pl-5 py-2 my-4">
                  &ldquo;We refuse to compromise for our clients in New Orleans and across the Gulf Coast. With over 31 years of experience, we source premier Marble, Granite, Quartz, and Quartzite from all over the world so every slab meets our exact standard.&rdquo;
                </p>
                <p>
                  From inspecting raw blocks at international quarry summits to auditing sequential cuts like Lot #5957 before they ship to Louisiana, every slab in our Harvey showroom is chosen for authentic mineral quality, natural beauty, and lasting structural integrity.
                </p>
              </div>

              {/* Owner Signature Block (Musa's Photo) */}
              <div className="pt-6 border-t border-[var(--line)] flex items-center gap-5">
                <div className="w-14 h-14 rounded-full border-2 border-[var(--accent)] overflow-hidden shrink-0 shadow-md">
                  <img
                    src="/brazil/superdome-founder-solo.webp"
                    alt="Musa · Co-Founder of King's Marble & Granite"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <h4 className="font-display text-lg text-[var(--text)] font-normal">
                    Hussein &amp; Musa
                  </h4>
                  <p className="text-xs text-[var(--accent)] tracking-wider uppercase font-medium">
                    Co-Founders &amp; Master Curators · King&apos;s Marble &amp; Granite
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)] font-light mt-0.5">
                    Harvey, Louisiana · Products Sourced From All Over the World
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right: Featured Silent Quarry Video (Mute/Sound Completely Removed) */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 space-y-6"
            >
              {/* Featured Showcase Video (With Sound) */}
              <div
                onClick={toggleVideo}
                className="relative max-w-[380px] mx-auto bg-[#0E0E10] border border-[var(--line)] overflow-hidden shadow-2xl group cursor-pointer"
              >
                <div className="aspect-[9/16] relative overflow-hidden bg-black">
                  <video
                    ref={videoRef}
                    poster="/King’s Social Media/atelier-kings-harvey-yard-sign-02.webp"
                    loop
                    muted={isMuted}
                    playsInline
                    preload="metadata"
                    onPlay={() => setVideoPlaying(true)}
                    onPause={() => setVideoPlaying(false)}
                    className="w-full h-full object-cover brightness-95 contrast-105"
                  >
                    <source src="/videos/worldwide-showcase.mp4" type="video/mp4" />
                    Your browser does not support HTML5 video.
                  </video>

                  {/* Dark gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/15 pointer-events-none" />

                  {/* Play / Pause Interactive Button */}
                  <div
                    className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all duration-300 z-20 group-hover:scale-110 group-hover:bg-[var(--accent)] group-hover:text-black pointer-events-none"
                    aria-hidden="true"
                  >
                    {videoPlaying ? (
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                      </svg>
                    ) : (
                      <svg className="w-6 h-6 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    )}
                  </div>

                  {/* Audio Mute / Unmute Toggle Button */}
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute video audio' : 'Mute video audio'}
                    className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-[var(--accent)] hover:text-black transition-colors cursor-pointer"
                  >
                    {isMuted ? (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                      </svg>
                    ) : (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Informational Callout */}
              <div className="p-5 bg-[var(--surface)] border border-[var(--line)] text-left">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--accent)] font-semibold block mb-1">
                  Worldwide Stone Sourcing
                </span>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed">
                  Products sourced from all over the world — hand-selected and delivered to our Harvey, Louisiana showroom.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 3. VISUALLY ANALYZED PHOTO GALLERY: WORLDWIDE QUARRIES ── */}
      <section className="py-24 sm:py-32 bg-[var(--surface)] border-b border-[var(--line)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          {/* Header */}
          <div className="max-w-3xl mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[var(--accent)] font-medium">
              <span>Section 01 · Worldwide Quarry Selection</span>
              <span className="w-8 h-px bg-[var(--accent)]" />
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-light text-[var(--text)] leading-tight">
              Selected Directly at the Source. <br />
              <span className="italic font-normal" style={{ color: activeStone.accent }}>
                Sourced from all over the world.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] font-light leading-relaxed">
              Examine verified photographic documentation from our worldwide quarry sourcing and block selection process. Click any photograph to inspect full details.
            </p>
          </div>

          {/* Photo Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {WORLDWIDE_QUARRY_MEDIA.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedImage(item)}
                className="group relative cursor-pointer bg-[var(--bg)] border border-[var(--line)] hover:border-[var(--accent)] transition-all duration-500 overflow-hidden"
              >
                <div className="aspect-[4/3] sm:aspect-[16/11] relative overflow-hidden bg-black/40">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. CHAPTER TWO: FROM WORLDWIDE QUARRIES TO THE MERCEDES-BENZ SUPERDOME SHOWCASE ── */}
      <section className="py-24 sm:py-32 border-b border-[var(--line)] bg-[#0B0B0C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          {/* Header */}
          <div className="max-w-3xl mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[var(--accent)] font-medium">
              <span>Section 02 · Gulf Coast Architectural Mastery</span>
              <span className="w-8 h-px bg-[var(--accent)]" />
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-light text-white leading-tight">
              From Worldwide Quarries to the Superdome. <br />
              <span className="italic font-normal" style={{ color: activeStone.accent }}>
                Master marble craftsmanship exhibited in New Orleans.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#DDD8CF] font-light leading-relaxed">
              Once these blocks arrive in Louisiana from quarries all over the world, our master fabricators transform them into architectural centerpieces. Below: King’s Marble &amp; Granite founders exhibiting their bespoke hand-carved solid marble fluted column and &ldquo;KINGS&rdquo; crown sculpture inside the Mercedes-Benz Superdome at the New Orleans Home &amp; Architecture Expo.
            </p>
          </div>

          {/* Superdome Exhibition Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SUPERDOME_EXHIBITION_MEDIA.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedImage(item)}
                className="group relative cursor-pointer bg-[#111114] border border-white/10 hover:border-[var(--accent)] transition-all duration-500 overflow-hidden"
              >
                <div className="aspect-[4/3] sm:aspect-[16/11] relative overflow-hidden bg-black">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. LIGHTBOX MODAL: FULL-SCREEN VISUAL INSPECTION ── */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-[#0E0E10] border border-white/10 overflow-hidden shadow-2xl text-left"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/80 border border-white/20 text-white flex items-center justify-center hover:bg-[var(--accent)] hover:text-black transition-colors"
                aria-label="Close modal"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Image side */}
                <div className="lg:col-span-8 bg-black flex items-center justify-center p-2 sm:p-4">
                  <img
                    src={selectedImage.src}
                    alt={selectedImage.title}
                    className="max-h-[75vh] w-auto object-contain"
                  />
                </div>

                {/* Details side with verified analysis */}
                <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10 space-y-6">
                  <div className="space-y-4">
                    <span className="inline-block bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/30 text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 font-semibold">
                      {selectedImage.tag}
                    </span>
                    <h3 className="font-display text-2xl text-white font-light">
                      {selectedImage.title}
                    </h3>
                    <p className="text-xs text-[var(--accent)] font-medium uppercase tracking-wider">
                      📍 {selectedImage.location}
                    </p>
                    <p className="text-xs sm:text-sm text-[#DDD8CF] font-light leading-relaxed">
                      {selectedImage.caption}
                    </p>

                    <div className="pt-4 border-t border-white/10 space-y-3">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-white/50 block">Subject Analysis</span>
                        <span className="text-xs text-white font-medium">{selectedImage.details || selectedImage.category}</span>
                      </div>
                      {selectedImage.lotCode && (
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-white/50 block">Inventory Lot Verification</span>
                          <span className="text-xs text-[var(--accent)] font-medium">{selectedImage.lotCode}</span>
                        </div>
                      )}
                      {selectedImage.event && (
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-white/50 block">Exhibition Venue</span>
                          <span className="text-xs text-[var(--accent)] font-medium">{selectedImage.event}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => {
                        const lotTitle = selectedImage.title;
                        setSelectedImage(null);
                        openQuoteModal(lotTitle);
                      }}
                      className="w-full text-center block bg-[var(--accent)] text-black text-xs uppercase tracking-widest font-semibold py-3 px-4 hover:bg-white transition-colors cursor-pointer"
                    >
                      Get a Quote →
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── 6. WORLDWIDE STONE VIDEO ARCHIVE ── */}
      <section id="video-archive" className="py-20 sm:py-28 border-b border-[var(--line)] bg-[#0A0A0C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header & View Mode Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 text-left">
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[var(--accent)] font-medium">
                <span>Worldwide Stone Video Archive · {WORLDWIDE_VIDEO_REELS.length} Videos</span>
                <span className="w-8 h-px bg-[var(--accent)]" />
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-light text-white leading-tight">
                Inside our worldwide stone showcase.
              </h2>
              <p className="text-sm sm:text-base text-[#DDD8CF] font-light leading-relaxed">
                Browse all {WORLDWIDE_VIDEO_REELS.length} videos below in gallery view or switch to Theater View to play alongside the playlist.
              </p>
            </div>

            {/* Proper View Switcher: All Videos Grid vs Theater View */}
            <div className="inline-flex items-center border border-white/15 bg-[#111115] p-1 self-start lg:self-auto shrink-0">
              <button
                type="button"
                onClick={() => {
                  pauseInlineVideos();
                  setVideoViewMode('grid');
                }}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer ${
                  videoViewMode === 'grid'
                    ? 'bg-[var(--accent)] text-black font-semibold'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <rect x="3" y="3" width="7" height="7" />
                  <rect x="14" y="3" width="7" height="7" />
                  <rect x="3" y="14" width="7" height="7" />
                  <rect x="14" y="14" width="7" height="7" />
                </svg>
                <span>All Videos ({WORLDWIDE_VIDEO_REELS.length})</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  pauseInlineVideos();
                  setVideoViewMode('theater');
                }}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer ${
                  videoViewMode === 'theater'
                    ? 'bg-[var(--accent)] text-black font-semibold'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <rect x="2" y="4" width="14" height="16" />
                  <line x1="19" y1="6" x2="22" y2="6" />
                  <line x1="19" y1="12" x2="22" y2="12" />
                  <line x1="19" y1="18" x2="22" y2="18" />
                </svg>
                <span>Theater View</span>
              </button>
            </div>
          </div>

          {videoViewMode === 'grid' ? (
            /* ── ALL VIDEOS GRID VIEW ── */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {WORLDWIDE_VIDEO_REELS.map((reel, idx) => (
                <motion.button
                  key={reel.id}
                  type="button"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: (idx % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => openVideoLightbox(idx)}
                  className="group text-left bg-[#111115] border border-white/10 hover:border-[var(--accent)] transition-all duration-300 overflow-hidden flex flex-col cursor-pointer shadow-xl"
                >
                  {/* Thumbnail Stage */}
                  <div className="relative aspect-video w-full bg-black overflow-hidden">
                    <img
                      src={reel.poster}
                      alt={reel.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="bg-black/80 backdrop-blur-md px-2.5 py-1 border border-white/15 text-[10px] font-mono uppercase tracking-wider text-white">
                        Video {reel.reelNumber}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span
                        className={`px-2.5 py-1 border text-[10px] font-mono uppercase tracking-wider backdrop-blur-md ${
                          reel.allowSound
                            ? 'bg-[var(--accent)]/20 border-[var(--accent)]/50 text-[var(--accent)]'
                            : 'bg-black/80 border-white/15 text-white/75'
                        }`}
                      >
                        {reel.allowSound ? 'Audio' : 'Silent'}
                      </span>
                    </div>

                    {/* Centered Play Trigger */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="w-14 h-14 rounded-full bg-black/65 backdrop-blur-md border border-white/25 text-white flex items-center justify-center group-hover:bg-[var(--accent)] group-hover:text-black group-hover:border-[var(--accent)] group-hover:scale-110 transition-all duration-300 shadow-2xl">
                        <svg className="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </span>
                    </div>

                    {/* Duration Pill */}
                    <span className="absolute bottom-3 right-3 bg-black/85 px-2 py-0.5 border border-white/15 text-[11px] font-mono text-white">
                      {reel.duration}
                    </span>
                  </div>

                  {/* Card Details */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--accent)] font-medium block">
                        📍 {reel.location}
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl text-white font-light leading-snug group-hover:text-[var(--accent)] transition-colors">
                        {reel.title}
                      </h3>
                      <p className="text-xs text-[#DDD8CF]/80 font-light leading-relaxed line-clamp-2">
                        {reel.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] uppercase tracking-wider">
                      <span className="text-white/55 font-mono">{reel.category}</span>
                      <span className="text-[var(--accent)] font-semibold group-hover:translate-x-1 transition-transform">
                        Watch Video →
                      </span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          ) : (
            /* ── MASTER THEATER & PLAYLIST VIEW ── */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Master Cinema Player (8 cols) */}
              <div className="lg:col-span-8 bg-[#0E0E11] border border-white/10 overflow-hidden shadow-2xl flex flex-col">
                <div className="relative bg-black overflow-hidden group flex items-center justify-center">
                  <video
                    ref={cinemaVideoRef}
                    key={activeReel.id}
                    poster={activeReel.poster}
                    controls
                    muted={!activeReel.allowSound}
                    playsInline
                    preload="metadata"
                    onLoadedMetadata={(e) => {
                      if (!activeReel.allowSound) {
                        e.currentTarget.muted = true;
                        e.currentTarget.volume = 0;
                      }
                    }}
                    onPlay={(e) => {
                      if (!activeReel.allowSound) {
                        e.currentTarget.muted = true;
                        e.currentTarget.volume = 0;
                      }
                    }}
                    onVolumeChange={(e) => {
                      if (!activeReel.allowSound) {
                        e.currentTarget.muted = true;
                        e.currentTarget.volume = 0;
                      }
                    }}
                    className={
                      activeReel.portrait
                        ? 'aspect-[9/16] max-h-[68vh] w-auto mx-auto object-contain'
                        : 'aspect-video w-full object-cover'
                    }
                  >
                    {activeReel.webm && (
                      <source src={activeReel.webm} type="video/webm" />
                    )}
                    <source src={activeReel.mp4} type="video/mp4" />
                    Your browser does not support HTML5 video playback.
                  </video>

                  {/* Badges on video screen */}
                  <div className="absolute top-4 left-4 z-10 pointer-events-none flex items-center gap-2 bg-black/80 backdrop-blur-md px-3 py-1.5 border border-white/15 text-[11px] uppercase tracking-wider text-white">
                    <span>Video {activeReel.reelNumber} of {String(WORLDWIDE_VIDEO_REELS.length).padStart(2, '0')} · {activeReel.duration}</span>
                  </div>

                  <div className="absolute top-4 right-4 z-10 pointer-events-none bg-black/80 backdrop-blur-md px-3 py-1.5 border border-white/15 text-[11px] uppercase tracking-wider text-[var(--accent)] font-mono">
                    {activeReel.tag}
                  </div>
                </div>

                {/* Video metadata bar + controls */}
                <div className="p-6 text-left space-y-4 bg-[#111115]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs uppercase tracking-widest text-[var(--accent)] font-medium">
                      📍 {activeReel.location}
                    </span>
                    <span className="text-[11px] font-mono text-white/50 bg-white/5 px-2.5 py-1 border border-white/10">
                      {activeReel.allowSound ? 'Audio Included' : 'Silent Quarry Visual'}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl text-white font-light">
                    {activeReel.title}
                  </h3>
                  <p className="text-sm text-[#DDD8CF] font-light leading-relaxed">
                    {activeReel.description}
                  </p>

                  <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleSelectReel(
                            (activeReelIndex - 1 + WORLDWIDE_VIDEO_REELS.length) % WORLDWIDE_VIDEO_REELS.length
                          )
                        }
                        className="px-3.5 py-2 border border-white/15 text-xs uppercase tracking-wider text-white/80 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                      >
                        ← Prev
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleSelectReel((activeReelIndex + 1) % WORLDWIDE_VIDEO_REELS.length)
                        }
                        className="px-3.5 py-2 border border-white/15 text-xs uppercase tracking-wider text-white/80 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                      >
                        Next →
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => openVideoLightbox(activeReelIndex)}
                      className="px-4 py-2 bg-[var(--accent)] text-black text-xs uppercase tracking-wider font-semibold hover:bg-white transition-colors cursor-pointer"
                    >
                      Full View ⤢
                    </button>
                  </div>
                </div>
              </div>

              {/* Playlist / Reel Selector (4 cols) */}
              <div className="lg:col-span-4 space-y-3 text-left">
                <div className="flex items-center justify-between pb-2 border-b border-white/10">
                  <span className="text-xs uppercase tracking-[0.2em] text-white/70 font-medium">
                    Stone Video Archive
                  </span>
                  <span className="text-[11px] font-mono text-[var(--accent)]">
                    {WORLDWIDE_VIDEO_REELS.length} Videos
                  </span>
                </div>

                <div className="space-y-2.5">
                  {WORLDWIDE_VIDEO_REELS.map((reel, idx) => {
                    const isActive = idx === activeReelIndex;
                    return (
                      <button
                        key={reel.id}
                        type="button"
                        onClick={() => handleSelectReel(idx)}
                        className={`w-full text-left p-3.5 transition-all duration-300 flex items-center gap-3.5 border cursor-pointer ${
                          isActive
                            ? 'bg-white/10 border-[var(--accent)] shadow-lg'
                            : 'bg-[#111114] border-white/10 hover:border-white/30 hover:bg-white/5'
                        }`}
                      >
                        {/* Thumbnail with duration badge */}
                        <div className="relative w-24 h-16 shrink-0 bg-black overflow-hidden border border-white/10">
                          <img
                            src={reel.poster}
                            alt={reel.title}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                          <span className="absolute bottom-1 right-1 bg-black/85 text-[10px] font-mono text-white px-1 py-0.5 leading-none">
                            {reel.duration}
                          </span>
                          {isActive && (
                            <div className="absolute inset-0 bg-[var(--accent)]/20 flex items-center justify-center">
                              <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)] animate-ping" />
                            </div>
                          )}
                        </div>

                        {/* Info */}
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-[10px] uppercase font-mono tracking-wider text-[var(--accent)]">
                              Reel {reel.reelNumber}
                            </span>
                            {isActive && (
                              <span className="text-[9px] uppercase tracking-wider text-black bg-[var(--accent)] px-1.5 py-0.5 font-bold">
                                Active
                              </span>
                            )}
                          </div>
                          <h4 className="font-display text-sm text-white font-normal truncate">
                            {reel.title}
                          </h4>
                          <p className="text-[11px] text-white/50 truncate">
                            {reel.category}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Instagram direct link banner */}
                <div className="pt-3">
                  <a
                    href="https://www.instagram.com/kingmarble06?vrfl=ZWl4M2NuZTEzOGEw"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 bg-gradient-to-r from-white/5 to-[var(--accent)]/10 border border-white/10 hover:border-[var(--accent)] transition-colors text-white group"
                  >
                    <div className="flex items-center gap-2.5">
                      <svg className="w-4 h-4 text-[var(--accent)] fill-current" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                      <div className="text-left">
                        <span className="text-xs font-medium text-white block">@kingmarble06</span>
                        <span className="text-[10px] text-white/60 block">Follow live yard stories on Instagram</span>
                      </div>
                    </div>
                    <span className="text-xs text-[var(--accent)] group-hover:translate-x-1 transition-transform">↗</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── 7. FULL-SCREEN VIDEO LIGHTBOX MODAL ── */}
      <AnimatePresence>
        {lightboxReel && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxReel.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxVideoIndex(null)}
            className="fixed inset-0 z-[65] bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-8 text-white"
          >
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-6xl w-full mx-auto flex items-start sm:items-center justify-between gap-4"
            >
              <div className="text-left space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.2em]">
                  <span className="text-[var(--accent)] font-semibold">
                    Video {lightboxReel.reelNumber} of {String(WORLDWIDE_VIDEO_REELS.length).padStart(2, '0')} · {lightboxReel.duration}
                  </span>
                  <span className="text-white/30">·</span>
                  <span className="text-white/70 font-mono">
                    {lightboxReel.allowSound ? 'Audio Included' : 'Silent Quarry Visual'}
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-3xl text-white font-light">
                  {lightboxReel.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setLightboxVideoIndex(null)}
                className="w-11 h-11 shrink-0 border border-white/20 text-white flex items-center justify-center hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                aria-label="Close video player"
              >
                ✕
              </button>
            </div>

            {/* Center Video Stage */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex-1 flex items-center justify-center my-4 max-w-6xl w-full mx-auto min-h-0"
            >
              <div className="w-full h-full flex items-center justify-center bg-black border border-white/10 shadow-2xl overflow-hidden">
                <video
                  key={lightboxReel.id}
                  poster={lightboxReel.poster}
                  controls
                  autoPlay
                  muted={!lightboxReel.allowSound}
                  playsInline
                  preload="auto"
                  onLoadedMetadata={(e) => {
                    if (!lightboxReel.allowSound) {
                      e.currentTarget.muted = true;
                      e.currentTarget.volume = 0;
                    }
                  }}
                  onPlay={(e) => {
                    if (!lightboxReel.allowSound) {
                      e.currentTarget.muted = true;
                      e.currentTarget.volume = 0;
                    }
                  }}
                  onVolumeChange={(e) => {
                    if (!lightboxReel.allowSound) {
                      e.currentTarget.muted = true;
                      e.currentTarget.volume = 0;
                    }
                  }}
                  className="max-h-[70vh] max-w-full w-auto h-auto object-contain"
                >
                  {lightboxReel.webm && (
                    <source src={lightboxReel.webm} type="video/webm" />
                  )}
                  <source src={lightboxReel.mp4} type="video/mp4" />
                  Your browser does not support HTML5 video playback.
                </video>
              </div>
            </div>

            {/* Bottom Controls & Info Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-6xl w-full mx-auto border-t border-white/10 pt-4 flex flex-col md:flex-row md:items-center justify-between gap-4 text-left"
            >
              <div className="space-y-1 max-w-2xl">
                <span className="text-[11px] uppercase tracking-widest text-[var(--accent)] block">
                  📍 {lightboxReel.location}
                </span>
                <p className="text-xs text-white/75 font-light leading-relaxed">
                  {lightboxReel.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxVideoIndex(
                      (prev) => (prev - 1 + WORLDWIDE_VIDEO_REELS.length) % WORLDWIDE_VIDEO_REELS.length
                    )
                  }
                  className="px-4 py-2.5 border border-white/20 text-xs uppercase tracking-wider text-white hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxVideoIndex((prev) => (prev + 1) % WORLDWIDE_VIDEO_REELS.length)
                  }
                  className="px-4 py-2.5 border border-white/20 text-xs uppercase tracking-wider text-white hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                >
                  Next →
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = lightboxReel.title;
                    setLightboxVideoIndex(null);
                    openQuoteModal(title);
                  }}
                  className="px-5 py-2.5 bg-[var(--accent)] text-black text-xs uppercase tracking-wider font-semibold hover:bg-white transition-colors cursor-pointer"
                >
                  Get a Quote →
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── 9. DIRECT BLOCK RESERVATION CALL TO ACTION ── */}
      <section className="py-24 sm:py-36 bg-[#08080A] text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-15 pointer-events-none mix-blend-color"
          style={{ backgroundColor: activeStone.accent }}
        />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
          <span className="inline-block bg-white/10 text-[var(--accent)] border border-white/15 px-3 py-1.5 text-xs uppercase tracking-[0.22em] font-medium backdrop-blur-md">
            Direct Yard Viewing · Harvey, Louisiana
          </span>

          <h2 className="font-display text-4xl sm:text-6xl font-light text-white tracking-[-0.02em] leading-tight">
            Walk our worldwide slab reserve <br />
            <span className="italic font-normal" style={{ color: activeStone.accent }}>
              in person at our Harvey atelier.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[#DDD8CF] max-w-2xl mx-auto font-light leading-relaxed">
            Explore genuine natural stone slabs sourced from all over the world. Tour our indoor showroom at 1848 Industrial Blvd in Harvey, Louisiana or request a custom quote today.
          </p>

          <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openQuoteModal('Worldwide Stone Selection')}
              className="bg-[var(--accent)] text-black font-semibold text-xs uppercase tracking-[0.18em] px-8 py-4 hover:bg-white transition-colors duration-300 shadow-xl shadow-[var(--accent)]/15 cursor-pointer"
            >
              Get a Quote
            </button>
            <a
              href={`tel:${COMPANY_INFO.officePhoneRaw}`}
              className="border border-white/20 text-white font-semibold text-xs uppercase tracking-[0.18em] px-8 py-4 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-300"
            >
              Office: {COMPANY_INFO.officePhone}
            </a>
            <a
              href={`tel:${COMPANY_INFO.cellPhoneRaw}`}
              className="border border-white/20 text-white font-semibold text-xs uppercase tracking-[0.18em] px-8 py-4 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-300"
            >
              Cell: {COMPANY_INFO.cellPhone}
            </a>
          </div>

          <div className="pt-8 text-xs text-white/50 flex flex-wrap justify-center items-center gap-4 sm:gap-6">
            <a
              href="https://maps.app.goo.gl/dkJQrof9kvrVG4mLA"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--accent)] transition-colors underline underline-offset-4"
            >
              📍 1848 Industrial Blvd, Harvey, LA 70058 (Google Maps ↗)
            </a>
            <span>•</span>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="hover:text-[var(--accent)] transition-colors underline underline-offset-4"
            >
              {COMPANY_INFO.email}
            </a>
            <span>•</span>
            <span>Mon – Sat: 8:00 AM – 5:00 PM</span>
            <span>•</span>
            <a
              href="https://www.instagram.com/kingmarble06?vrfl=ZWl4M2NuZTEzOGEw"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--accent)] transition-colors underline underline-offset-4"
            >
              Instagram @kingmarble06 ↗
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
