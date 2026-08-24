import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SENSORY_MOMENTS } from '../data/bakeryData';
import { Clock, Wind, Volume2, Heart, Sparkles, Compass } from 'lucide-react';

export const OriginStory: React.FC = () => {
  const [activeMomentIndex, setActiveMomentIndex] = useState(0);
  const activeMoment = SENSORY_MOMENTS[activeMomentIndex];

  return (
    <section
      id="origin-story"
      className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[var(--theme-border)]"
    >
      {/* Chapter 01 Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold block mb-2">
            CHAPTER 01 • THE MORNING RITUAL
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[var(--theme-text)]">
            4:30 AM under the <br />
            <span className="italic font-display text-amber-600 dark:text-amber-400">
              Borough Market
            </span>{' '}
            Arches.
          </h2>
        </div>
        <p className="text-sm sm:text-base text-[var(--theme-text-muted)] max-w-md font-normal leading-relaxed">
          Before London wakes, the bakers of Cathedral Street are already covered in flour. Bread is not made on an assembly line—it is coaxed into life by hand, wild yeast, and heat.
        </p>
      </div>

      {/* Main Dual Grid: Interactive Senses on Left & Atmospheric Visual on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        
        {/* Left Column: Interactive Sensory Timeline */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="bg-[var(--theme-surface)] rounded-3xl p-6 sm:p-8 border border-[var(--theme-border)] shadow-sm">
            <div className="flex items-center justify-between pb-6 border-b border-[var(--theme-border)]">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--theme-text-muted)] flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-amber-500" /> Hourly Sensory Journal
              </span>
              <span className="text-xs font-mono text-amber-600 dark:text-amber-400">Borough Market Bakery</span>
            </div>

            {/* Time Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 my-6">
              {SENSORY_MOMENTS.map((moment, idx) => (
                <button
                  key={moment.time}
                  onClick={() => setActiveMomentIndex(idx)}
                  className={`px-3 py-2.5 rounded-xl text-left transition-all duration-200 cursor-pointer ${
                    activeMomentIndex === idx
                      ? 'bg-amber-500 text-white shadow-sm font-semibold'
                      : 'bg-[var(--theme-bg-subtle)] text-[var(--theme-text-muted)] hover:bg-[var(--theme-bg-elevated)]'
                  }`}
                >
                  <span className="block text-[11px] font-mono opacity-80">{moment.time}</span>
                  <span className="block text-xs font-medium truncate mt-0.5">{moment.title}</span>
                </button>
              ))}
            </div>

            {/* Active Sensory Card Content with Motion */}
            <motion.div
              key={activeMoment.time}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-4 pt-2"
            >
              <div>
                <h3 className="font-serif text-2xl font-bold text-[var(--theme-text)]">
                  {activeMoment.title}
                </h3>
                <p className="text-sm text-[var(--theme-text-muted)] mt-1.5 leading-relaxed">
                  {activeMoment.action}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[var(--theme-border)]">
                <div className="p-3 rounded-2xl bg-[var(--theme-bg-subtle)]/70">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400 mb-1">
                    <Wind className="w-3.5 h-3.5" /> Scent
                  </div>
                  <p className="text-xs text-[var(--theme-text)] font-medium leading-snug">
                    {activeMoment.scent}
                  </p>
                </div>

                <div className="p-3 rounded-2xl bg-[var(--theme-bg-subtle)]/70">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400 mb-1">
                    <Volume2 className="w-3.5 h-3.5" /> Sound
                  </div>
                  <p className="text-xs text-[var(--theme-text)] font-medium leading-snug">
                    {activeMoment.sound}
                  </p>
                </div>

                <div className="p-3 rounded-2xl bg-[var(--theme-bg-subtle)]/70">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400 mb-1">
                    <Heart className="w-3.5 h-3.5" /> Feeling
                  </div>
                  <p className="text-xs text-[var(--theme-text)] font-medium leading-snug">
                    {activeMoment.feeling}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* 36-Hour Sourdough Fermentation Tracker */}
          <div className="bg-gradient-to-br from-amber-500/10 via-[var(--theme-surface)] to-[var(--theme-surface)] rounded-3xl p-6 border border-amber-500/20">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span className="font-serif font-bold text-sm text-[var(--theme-text)]">
                  The 36-Hour Wild Levain Lifecycle
                </span>
              </div>
              <span className="text-xs font-mono text-amber-600 dark:text-amber-400 font-semibold">Zero Commercial Yeast</span>
            </div>

            <div className="relative flex items-center justify-between gap-2 py-4">
              <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-[var(--theme-border-strong)] z-0" />
              
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center text-[10px] font-bold shadow-xs">
                  0h
                </div>
                <span className="text-[11px] font-medium text-[var(--theme-text)] mt-1">Flour & Water</span>
              </div>

              <div className="relative z-10 flex flex-col items-center">
                <div className="w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center text-[10px] font-bold shadow-xs">
                  12h
                </div>
                <span className="text-[11px] font-medium text-[var(--theme-text)] mt-1">Autolyse & Fold</span>
              </div>

              <div className="relative z-10 flex flex-col items-center">
                <div className="w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center text-[10px] font-bold shadow-xs">
                  24h
                </div>
                <span className="text-[11px] font-medium text-[var(--theme-text)] mt-1">Cold Retardation</span>
              </div>

              <div className="relative z-10 flex flex-col items-center">
                <div className="w-7 h-7 rounded-full bg-amber-600 text-white ring-4 ring-amber-300 dark:ring-amber-900 flex items-center justify-center text-[10px] font-bold shadow-md animate-pulse">
                  36h
                </div>
                <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400 mt-1">Hearth Bloom</span>
              </div>
            </div>
            
            <p className="text-xs text-[var(--theme-text-muted)] mt-2 text-center">
              Slow lactic acid bacteria breakdown creates deep complex aroma, digestibility, and that signature open honeycombed crumb.
            </p>
          </div>
        </div>

        {/* Right Column: Layered Editorial Imagery */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-xl border border-[var(--theme-border-strong)] bg-[var(--theme-surface)]">
            <img
              src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=85"
              alt="Artisan baker dusting stoneground flour over freshly proofed sourdough"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
            
            <div className="absolute bottom-6 inset-x-6 text-white">
              <span className="text-[11px] uppercase tracking-widest font-mono text-amber-400 block mb-1">
                Cathedral Street, SE1
              </span>
              <p className="font-serif text-lg font-normal italic leading-snug">
                “When you cut into a loaf that you stayed up all night watching rise, there is no greater feeling in the world.”
              </p>
              <span className="block text-xs text-stone-300 mt-2 font-medium">
                — Justin Gellatly, Master Baker & Co-Founder
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
