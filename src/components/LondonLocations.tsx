import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BAKERY_LOCATIONS } from '../data/bakeryData';
import { BakeryLocation } from '../types';
import { MapPin, Clock, Train, Flame, Sparkles, Navigation, ArrowUpRight, Check, Compass, Radio } from 'lucide-react';

export const LondonLocations: React.FC = () => {
  const [activeLocation, setActiveLocation] = useState<BakeryLocation>(BAKERY_LOCATIONS[0]);
  const [copiedAddress, setCopiedAddress] = useState<boolean>(false);

  const handleCopyAddress = (address: string) => {
    navigator.clipboard.writeText(address);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
  };

  return (
    <section
      id="london-locations"
      className="py-24 sm:py-36 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[var(--theme-border)] relative"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[var(--theme-tomato)] font-bold block mb-2">
            CHAPTER 07 • LONDON ARCH NETWORK
          </span>
          <h2 className="font-brutal text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-[var(--theme-text)]">
            FOUR SANCTUARIES, <br />
            <span className="font-display italic text-amber-600 dark:text-[var(--theme-butter)] lowercase font-normal">
              one shared hearth.
            </span>
          </h2>
        </div>

        <p className="text-sm sm:text-base text-[var(--theme-text-muted)] max-w-md font-sans leading-relaxed">
          From our birthplace in the Victorian railway arches of Borough Market to the glass pavilions of King’s Road and our soaring Wembley Academy.
        </p>
      </div>

      {/* Location Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {BAKERY_LOCATIONS.map((loc) => (
          <button
            key={loc.id}
            onClick={() => setActiveLocation(loc)}
            className={`p-6 rounded-3xl text-left border transition-all duration-300 cursor-pointer flex flex-col justify-between group ${
              activeLocation.id === loc.id
                ? 'bg-[var(--theme-text)] text-[var(--theme-bg)] border-[var(--theme-text)] shadow-xl scale-105'
                : 'bg-[var(--theme-surface)] text-[var(--theme-text)] border-[var(--theme-border)] hover:bg-[var(--theme-bg-subtle)]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-amber-500">
                  <Radio className="w-3.5 h-3.5 animate-pulse" /> {loc.liveStatus}
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
              </div>
              <h3 className="font-serif font-bold text-xl leading-snug">
                {loc.name}
              </h3>
              <p className="text-xs opacity-70 mt-1 font-mono">
                {loc.district}
              </p>
            </div>

            <div className="mt-6 pt-3 border-t border-current/10 text-xs font-mono font-bold text-[var(--theme-tomato)]">
              {loc.nextBatchTime}
            </div>
          </button>
        ))}
      </div>

      {/* Active Location Showcase Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-[var(--theme-surface)] rounded-[2.5rem] p-6 sm:p-10 border border-[var(--theme-border-strong)] shadow-xl items-center">
        
        {/* Left Column: Atmosphere Photography */}
        <div className="lg:col-span-6 relative aspect-[4/3] rounded-3xl overflow-hidden bg-stone-950 border border-[var(--theme-border)] group">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeLocation.id}
              src={activeLocation.imageUrl}
              alt={activeLocation.name}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

          <div className="absolute bottom-4 left-4 right-4 text-white">
            <div className="flex items-center gap-2 text-xs font-mono text-amber-300 mb-1">
              <Train className="w-3.5 h-3.5" /> Nearest Tube: {activeLocation.tubeStation}
            </div>
            <h4 className="font-serif font-bold text-xl">{activeLocation.name}</h4>
          </div>
        </div>

        {/* Right Column: Location Details & Live Hours */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[var(--theme-tomato)] font-bold block mb-1">
              {activeLocation.district}
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--theme-text)]">
              {activeLocation.name}
            </h3>
            <p className="text-sm text-[var(--theme-text-muted)] mt-2 leading-relaxed font-sans">
              {activeLocation.description}
            </p>
          </div>

          {/* Bakery Features Chips */}
          <div className="flex flex-wrap gap-2">
            {activeLocation.features.map((feature) => (
              <span
                key={feature}
                className="px-3.5 py-1.5 rounded-full bg-[var(--theme-bg-subtle)] border border-[var(--theme-border)] text-xs font-mono font-bold text-[var(--theme-text)]"
              >
                {feature}
              </span>
            ))}
          </div>

          {/* Hours & Batch Schedule */}
          <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-[var(--theme-bg-subtle)] border border-[var(--theme-border)] text-xs font-mono">
            <div>
              <span className="text-[var(--theme-text-muted)] block mb-1 text-[11px]">WEEKDAY HEARTH:</span>
              <span className="font-bold text-[var(--theme-text)] text-sm">{activeLocation.weekdayHours}</span>
            </div>
            <div>
              <span className="text-[var(--theme-text-muted)] block mb-1 text-[11px]">WEEKEND MARKET:</span>
              <span className="font-bold text-[var(--theme-text)] text-sm">{activeLocation.weekendHours}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              id="btn-copy-address"
              onClick={() => handleCopyAddress(activeLocation.address)}
              className="px-6 py-3.5 rounded-full bg-[var(--theme-text)] text-[var(--theme-bg)] hover:bg-[var(--theme-tomato)] hover:text-white font-mono font-bold text-xs transition-all shadow-md flex items-center gap-2 cursor-pointer"
            >
              {copiedAddress ? <Check className="w-4 h-4" /> : <Navigation className="w-4 h-4" />}
              <span>{copiedAddress ? 'Address Copied!' : 'Copy Postal Address'}</span>
            </button>

            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(activeLocation.address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-full bg-[var(--theme-bg-subtle)] hover:bg-[var(--theme-surface)] text-[var(--theme-text)] border border-[var(--theme-border)] font-mono font-bold text-xs transition-all flex items-center gap-1.5"
            >
              <span>Google Maps Link</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
