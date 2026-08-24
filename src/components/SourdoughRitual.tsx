import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SOURDOUGH_LOAVES } from '../data/bakeryData';
import { SourdoughLoaf } from '../types';
import { Volume2, Sparkles, Flame, Wheat, Compass, Utensils, CheckCircle2 } from 'lucide-react';

export const SourdoughRitual: React.FC = () => {
  const [selectedLoaf, setSelectedLoaf] = useState<SourdoughLoaf>(SOURDOUGH_LOAVES[0]);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);

  // Synthesize realistic warm sourdough crust crunch sound using Web Audio API
  const playCrustCrunchSound = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioContextRef.current) {
        audioContextRef.current = new AudioCtx();
      }

      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      setIsPlayingAudio(true);

      const now = ctx.currentTime;
      const bufferSize = ctx.sampleRate * 0.35;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);

      // Generate crackling noise impulse
      for (let i = 0; i < bufferSize; i++) {
        const decay = Math.exp(-i / (ctx.sampleRate * 0.08));
        const noise = (Math.random() * 2 - 1) * (Math.random() > 0.3 ? 1 : 0);
        data[i] = noise * decay;
      }

      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = buffer;

      // Bandpass filter for woody/crisp crust frequencies
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(2400, now);
      filter.Q.setValueAtTime(3.0, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.7, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);

      noiseSource.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      noiseSource.start(now);

      setTimeout(() => {
        setIsPlayingAudio(false);
      }, 400);
    } catch {
      setIsPlayingAudio(false);
    }
  };

  return (
    <section
      id="sourdough-craft"
      className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[var(--theme-border)]"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold block mb-2">
            CHAPTER 03 • THE SOURDOUGH RITUAL
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[var(--theme-text)]">
            The Crackle you can hear across <br />
            <span className="italic font-display text-amber-600 dark:text-amber-400">
              Southwark Cathedral.
            </span>
          </h2>
        </div>
        <p className="text-sm sm:text-base text-[var(--theme-text-muted)] max-w-md font-normal leading-relaxed">
          Four ingredients: Flour, water, sea salt, and wild ambient London yeast. Baked on stone decks at 260°C until the blistered crust sings.
        </p>
      </div>

      {/* Loaf Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {SOURDOUGH_LOAVES.map((loaf) => (
          <button
            key={loaf.id}
            onClick={() => setSelectedLoaf(loaf)}
            className={`p-5 rounded-3xl text-left border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
              selectedLoaf.id === loaf.id
                ? 'bg-[var(--theme-surface)] border-amber-500 shadow-md ring-2 ring-amber-500/20'
                : 'bg-[var(--theme-bg-subtle)] border-[var(--theme-border)] hover:bg-[var(--theme-surface)]'
            }`}
          >
            <div>
              <span className="text-[11px] font-mono uppercase text-amber-600 dark:text-amber-400 font-bold block">
                {loaf.type}
              </span>
              <h3 className="font-serif font-bold text-lg text-[var(--theme-text)] mt-1">
                {loaf.name}
              </h3>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-[var(--theme-text-muted)] pt-3 border-t border-[var(--theme-border)]">
              <span>{loaf.fermentationHours}h Ferment</span>
              <span className="font-mono">{loaf.hydration} Hydration</span>
            </div>
          </button>
        ))}
      </div>

      {/* Active Loaf Detailed Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[var(--theme-surface)] rounded-3xl p-6 sm:p-10 border border-[var(--theme-border)] shadow-sm">
        
        {/* Left Column: Loaf Imagery & Crust Snap Button */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-stone-100 dark:bg-stone-900 border border-[var(--theme-border)]">
            <AnimatePresence mode="wait">
              <motion.img
                key={selectedLoaf.id}
                src={selectedLoaf.imageUrl}
                alt={selectedLoaf.name}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>

            <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-mono">
              {selectedLoaf.flourBlend}
            </div>
          </div>

          {/* Interactive Crust Crunch Button */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-[var(--theme-bg-subtle)] border border-[var(--theme-border)]">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 ${isPlayingAudio ? 'animate-bounce' : ''}`}>
                <Volume2 className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-xs font-semibold text-[var(--theme-text)]">
                  The Sourdough “Ear” Acoustics
                </span>
                <span className="block text-[11px] text-[var(--theme-text-muted)]">
                  Listen to the crust crackle fresh from the oven
                </span>
              </div>
            </div>

            <button
              id="btn-snap-crust"
              onClick={playCrustCrunchSound}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold text-xs transition-all shadow-xs hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isPlayingAudio ? 'Snap! 🎵' : 'Snap Crust'}</span>
            </button>
          </div>
        </div>

        {/* Right Column: Baker's Specs & Tasting Notes */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase text-amber-600 dark:text-amber-400 font-bold">
              <Wheat className="w-4 h-4" /> Stoneground Levain Profile
            </div>
            <h3 className="font-serif text-3xl font-bold text-[var(--theme-text)] mt-1">
              {selectedLoaf.name}
            </h3>
            <p className="text-sm text-[var(--theme-text-muted)] mt-2 leading-relaxed">
              {selectedLoaf.flavorProfile}
            </p>
          </div>

          {/* Technical Baking Matrix */}
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-[var(--theme-bg-subtle)] border border-[var(--theme-border)]">
              <span className="text-[11px] font-medium text-[var(--theme-text-muted)] uppercase tracking-wider block">
                Crust Character
              </span>
              <span className="font-serif font-bold text-sm text-[var(--theme-text)] mt-1 block">
                {selectedLoaf.crustCharacter}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--theme-bg-subtle)] border border-[var(--theme-border)]">
              <span className="text-[11px] font-medium text-[var(--theme-text-muted)] uppercase tracking-wider block">
                Crumb Structure
              </span>
              <span className="font-serif font-bold text-sm text-[var(--theme-text)] mt-1 block">
                {selectedLoaf.crumbStructure}
              </span>
            </div>
          </div>

          {/* Serving Suggestion Box */}
          <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/20">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-700 dark:text-amber-300">
              <Utensils className="w-4 h-4" /> How to Serve at Home
            </div>
            <p className="text-xs sm:text-sm text-[var(--theme-text)] mt-1.5 leading-relaxed font-medium">
              {selectedLoaf.servingSuggestion}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
