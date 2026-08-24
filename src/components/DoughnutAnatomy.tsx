import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { DOUGHNUT_FLAVORS } from '../data/bakeryData';
import { DoughnutFlavor } from '../types';
import { Sparkles, Layers, Coffee, Award, Flame, CheckCircle2, ChevronRight, Droplets } from 'lucide-react';

export const DoughnutAnatomy: React.FC = () => {
  const [selectedFlavor, setSelectedFlavor] = useState<DoughnutFlavor>(DOUGHNUT_FLAVORS[0]);
  const [activeLayer, setActiveLayer] = useState<number>(0);
  const [hasBurst, setHasBurst] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const rotateDoughnut = useTransform(scrollYProgress, [0, 1], [-10, 15]);
  const scaleDoughnut = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0.92, 1.05, 0.98]);

  const layers = [
    {
      title: '01. The 24-Hour Brioche Pillow',
      subtitle: 'Enriched & Air-Light',
      desc: 'Slow fermented overnight with British cultured butter and free-range egg yolks for a melt-in-mouth tender crumb.',
      badge: '24h Cold Ferment',
    },
    {
      title: '02. The Crystal Castor Shell',
      subtitle: 'Crackling Sugar Coat',
      desc: 'Tossed while still warm from the fryer in ultra-fine British caster sugar that adheres to every blistered pore.',
      badge: 'Zero Grease Texture',
    },
    {
      title: '03. The Velvet Custard Heart',
      subtitle: 'Piped to Overflowing',
      desc: 'Made with genuine whole Madagascan vanilla pods cooked in copper pans with double cream. Piped until the brioche is heavy with joy.',
      badge: '110g Hand-Piped Filling',
    },
    {
      title: '04. The Signature Custard Crown',
      subtitle: 'The Mark of Bread Ahead',
      desc: 'That iconic dollop on top telling you exactly what glorious treat is waiting inside.',
      badge: 'Borough Market Legend',
    },
  ];

  const handleCustardBurst = (e: React.MouseEvent<HTMLButtonElement>) => {
    setHasBurst(true);

    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    // Burst sweet sugar and flavor-colored confetti
    confetti({
      particleCount: 45,
      spread: 70,
      origin: { x, y },
      colors: [selectedFlavor.fillingColor, '#F7D665', '#FFFDF0', selectedFlavor.accentColor, '#F5A623'],
      ticks: 200,
      gravity: 0.8,
      scalar: 0.9,
    });

    setTimeout(() => setHasBurst(false), 2500);
  };

  return (
    <section
      id="doughnut-anatomy"
      ref={containerRef}
      className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[var(--theme-border)] relative overflow-hidden"
    >
      {/* Dynamic Ambient Background Glow matched to current flavor */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-3xl pointer-events-none -z-10 transition-colors duration-700 opacity-20 dark:opacity-15"
        style={{ backgroundColor: selectedFlavor.fillingColor }}
      />

      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold block mb-2">
            CHAPTER 02 • THE SIGNATURE MOMENT
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[var(--theme-text)]">
            The Anatomy of a <br />
            <span className="italic font-display text-amber-600 dark:text-amber-400">
              Borough Market
            </span>{' '}
            Doughnut.
          </h2>
        </div>
        <p className="text-sm sm:text-base text-[var(--theme-text-muted)] max-w-md font-normal leading-relaxed">
          Over 3,000 are filled by hand every weekend. Not standard bakery doughnuts—these are pillowy brioche spheres heavy with pure, silky custard.
        </p>
      </div>

      {/* Flavor Navigation Tabs */}
      <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-4 mb-10 no-scrollbar">
        {DOUGHNUT_FLAVORS.map((flavor) => (
          <button
            key={flavor.id}
            onClick={() => setSelectedFlavor(flavor)}
            className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-300 flex items-center gap-2 cursor-pointer border ${
              selectedFlavor.id === flavor.id
                ? 'bg-[var(--theme-text)] text-[var(--theme-bg)] border-[var(--theme-text)] shadow-sm scale-105'
                : 'bg-[var(--theme-surface)] text-[var(--theme-text-muted)] border-[var(--theme-border)] hover:border-amber-500/40 hover:text-[var(--theme-text)]'
            }`}
          >
            <span
              className="w-3 h-3 rounded-full border border-black/10 shadow-2xs"
              style={{ backgroundColor: flavor.fillingColor }}
            />
            <span>{flavor.name}</span>
          </button>
        ))}
      </div>

      {/* Main Interactive Stage: Exploded Layer Explorer on Left & Visual Doughnut on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        {/* Left Column: Interactive Anatomy Layer Stack */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="bg-[var(--theme-surface)] rounded-3xl p-6 sm:p-8 border border-[var(--theme-border)] shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-[var(--theme-border)]">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--theme-text-muted)] flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-amber-500" /> 4-Stage Artisan Architecture
              </span>
              <span className="text-xs font-mono text-amber-600 dark:text-amber-400 font-semibold">
                Layer 0{activeLayer + 1} / 04
              </span>
            </div>

            {/* Layer Clickable Cards */}
            <div className="space-y-2.5">
              {layers.map((layer, idx) => (
                <div
                  key={layer.title}
                  onClick={() => setActiveLayer(idx)}
                  className={`p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
                    activeLayer === idx
                      ? 'bg-[var(--theme-bg-subtle)] border-amber-500/60 shadow-xs'
                      : 'bg-transparent border-[var(--theme-border)] hover:bg-[var(--theme-bg-subtle)]/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif font-bold text-base text-[var(--theme-text)]">
                      {layer.title}
                    </h3>
                    <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-full bg-[var(--theme-surface)] border border-[var(--theme-border)] text-amber-600 dark:text-amber-400">
                      {layer.badge}
                    </span>
                  </div>
                  {activeLayer === idx && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-2 text-xs sm:text-sm text-[var(--theme-text-muted)] leading-relaxed"
                    >
                      <p>{layer.desc}</p>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>

            {/* Flavor Sensory Gauges */}
            <div className="pt-4 border-t border-[var(--theme-border)] space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[var(--theme-text-muted)]">Sweetness Balance</span>
                <span className="font-mono font-bold text-[var(--theme-text)]">
                  {selectedFlavor.sweetnessLevel}%
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[var(--theme-bg-subtle)] overflow-hidden">
                <motion.div
                  key={selectedFlavor.id + 'sweetness'}
                  initial={{ width: 0 }}
                  animate={{ width: `${selectedFlavor.sweetnessLevel}%` }}
                  transition={{ duration: 0.6 }}
                  className="h-full rounded-full bg-amber-500"
                />
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <span className="text-[var(--theme-text-muted)]">Silk Cream Richness</span>
                <span className="font-mono font-bold text-[var(--theme-text)]">
                  {selectedFlavor.richnessLevel}%
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[var(--theme-bg-subtle)] overflow-hidden">
                <motion.div
                  key={selectedFlavor.id + 'richness'}
                  initial={{ width: 0 }}
                  animate={{ width: `${selectedFlavor.richnessLevel}%` }}
                  transition={{ duration: 0.6 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: selectedFlavor.fillingColor }}
                />
              </div>
            </div>

            {/* Pairing & Baker Quote */}
            <div className="p-4 rounded-2xl bg-[var(--theme-bg-subtle)]/80 text-xs space-y-2">
              <div className="flex items-center gap-2 text-[var(--theme-text)] font-semibold">
                <Coffee className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>Baker’s Sommelier Pairing:</span>
              </div>
              <p className="text-[var(--theme-text-muted)] italic">
                {selectedFlavor.pairing}
              </p>
              <p className="text-amber-700 dark:text-amber-300 text-[11px] font-medium pt-1 border-t border-[var(--theme-border)]">
                {selectedFlavor.bakerQuote}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Doughnut Centerpiece & Interactive Burst Button */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center relative">
          
          {/* Main Doughnut Display with Scroll Parallax */}
          <motion.div
            style={{ rotate: rotateDoughnut, scale: scaleDoughnut }}
            className="relative w-full aspect-square max-w-md rounded-3xl overflow-hidden shadow-2xl border border-[var(--theme-border-strong)] bg-[var(--theme-surface)] group"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={selectedFlavor.id}
                src={selectedFlavor.imageUrl}
                alt={selectedFlavor.name}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10 pointer-events-none" />

            {/* Floating Live Flavor Tag */}
            <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-stone-900/90 backdrop-blur-md text-xs font-semibold text-stone-900 dark:text-stone-100 shadow-md border border-white/20">
              <span>{selectedFlavor.subtitle}</span>
            </div>

            {/* Sensory Notes Pills */}
            <div className="absolute bottom-4 inset-x-4 flex flex-wrap gap-1.5">
              {selectedFlavor.sensoryNotes.map((note) => (
                <span
                  key={note}
                  className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-[11px] font-medium text-white/95 border border-white/10"
                >
                  {note}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Interactive Custard Squeeze / Joy Burst Button */}
          <div className="mt-6 flex flex-col items-center text-center">
            <button
              id="btn-custard-burst"
              onClick={handleCustardBurst}
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-sm sm:text-base shadow-lg hover:shadow-amber-500/30 hover:scale-105 active:scale-95 transition-all duration-200 flex items-center gap-2 cursor-pointer"
            >
              <Droplets className="w-5 h-5 animate-bounce" />
              <span>{hasBurst ? 'Custard Piped to Joy!' : 'Squeeze the Velvet Custard'}</span>
              <Sparkles className="w-4 h-4" />
            </button>
            <span className="text-[11px] text-[var(--theme-text-muted)] mt-2 font-mono">
              Click to release warm caster sugar & custard delight
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
