import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Sparkles, Eye, Zap, Volume2, ArrowRight } from 'lucide-react';

interface LetterSense {
  letter: string;
  word: string;
  concept: string;
  macroImg: string;
  detail: string;
  accent: string;
}

const SENSORY_LETTERS: LetterSense[] = [
  {
    letter: 'J',
    word: 'JOURNAL OF DOUGH',
    concept: 'The 4:30 AM Awakening',
    macroImg: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=85',
    detail: 'Stoneground heritage flour drifting through cold railway arch beams before London opens its eyes.',
    accent: '#FFE500',
  },
  {
    letter: 'O',
    word: 'OVERFLOWING CUSTARD',
    concept: '110g Pure Madagascan Heart',
    macroImg: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1200&q=85',
    detail: 'Double cream cooked in copper pans with split Bourbon vanilla beans, hand-piped to maximum tension.',
    accent: '#E63715',
  },
  {
    letter: 'Y',
    word: 'YEAST & WILD ALCHEMY',
    concept: 'The 10-Year Mother Levain',
    macroImg: 'https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=1200&q=85',
    detail: 'Microscopic lactic acid bacteria creating hundreds of distinct volatile aromatic compounds.',
    accent: '#D2FF00',
  },
  {
    letter: 'F',
    word: 'FLAKY 27 LAYERS',
    concept: 'Laminated Viennoiserie Physics',
    macroImg: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&q=85',
    detail: 'Alternating sheets of cultured French butter and chilled dough creating pure auditory shatter.',
    accent: '#FF9B26',
  },
  {
    letter: 'U',
    word: 'UNHURRIED CRACKLE',
    concept: '260°C Stone Hearth Deck',
    macroImg: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=1200&q=85',
    detail: 'The signature ear sings as cold steam contracts against blistered mahogany crust.',
    accent: '#1E40FF',
  },
  {
    letter: 'L',
    word: 'LONDON COMMUNION',
    concept: 'Sharing a Bench & Breaking Bread',
    macroImg: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85',
    detail: 'Strangers sitting shoulder-to-shoulder around wooden tables, dusted in white flour.',
    accent: '#E63B72',
  },
];

export const JoyDeconstruction: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeLetter, setActiveLetter] = useState<LetterSense>(SENSORY_LETTERS[1]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const letterRow1X = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const letterRow2X = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);
  const bgHue = useTransform(scrollYProgress, [0.2, 0.8], ['0deg', '45deg']);

  return (
    <section
      id="joy-deconstruction"
      ref={containerRef}
      className="py-24 sm:py-36 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[var(--theme-border)] relative overflow-hidden"
    >
      {/* Background Kinetic Lighting */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full blur-[140px] pointer-events-none -z-10 transition-colors duration-700 opacity-20 dark:opacity-30"
        style={{ backgroundColor: activeLetter.accent }}
      />

      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[var(--theme-tomato)] font-bold block mb-2">
            CHAPTER 02 • THE ANATOMY OF OBSESSION
          </span>
          <h2 className="font-brutal text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-[var(--theme-text)]">
            JOYFUL <br />
            <span className="font-display italic text-amber-600 dark:text-[var(--theme-butter)] lowercase font-normal">
              deconstructed.
            </span>
          </h2>
        </div>

        <p className="text-sm sm:text-base text-[var(--theme-text-muted)] max-w-md font-sans leading-relaxed">
          Hover or tap any letter below to activate its macro culinary lens. Real bakery joy is built on microscopic obsession.
        </p>
      </div>

      {/* Interactive Kinetic Letterboard */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-12">
        {SENSORY_LETTERS.map((item) => (
          <button
            key={item.letter}
            onClick={() => setActiveLetter(item)}
            onMouseEnter={() => setActiveLetter(item)}
            className={`p-6 rounded-3xl text-left border transition-all duration-300 cursor-pointer flex flex-col justify-between group relative overflow-hidden ${
              activeLetter.letter === item.letter
                ? 'bg-[var(--theme-text)] text-[var(--theme-bg)] border-[var(--theme-text)] scale-105 shadow-xl ring-4 ring-amber-400/20'
                : 'bg-[var(--theme-surface)] text-[var(--theme-text)] border-[var(--theme-border)] hover:bg-[var(--theme-bg-subtle)]'
            }`}
          >
            <div className="flex items-center justify-between w-full">
              <span className="font-mono text-xs font-bold tracking-widest opacity-60">
                0{SENSORY_LETTERS.indexOf(item) + 1}
              </span>
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.accent }}
              />
            </div>

            <div className="my-6 text-center">
              <span className="font-brutal text-6xl sm:text-7xl font-black block group-hover:scale-110 transition-transform duration-300">
                {item.letter}
              </span>
            </div>

            <div className="border-t border-current/10 pt-3 text-[11px] font-mono font-bold truncate">
              {item.word}
            </div>
          </button>
        ))}
      </div>

      {/* Active Macro Lens Showcase Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[var(--theme-surface)] rounded-[2.5rem] p-6 sm:p-10 border border-[var(--theme-border-strong)] shadow-xl relative overflow-hidden">
        
        {/* Left Column: Macro Photographic Viewport */}
        <div className="lg:col-span-6 relative aspect-[4/3] rounded-3xl overflow-hidden bg-stone-900 border border-[var(--theme-border)] group">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeLetter.letter}
              src={activeLetter.macroImg}
              alt={activeLetter.concept}
              initial={{ opacity: 0, scale: 1.15, filter: 'blur(8px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

          {/* Micro Lens Indicator */}
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-white font-mono text-xs flex items-center gap-1.5 border border-white/10">
              <Eye className="w-3.5 h-3.5 text-amber-400" />
              <span>MACRO SPECIMEN {activeLetter.letter}</span>
            </span>
          </div>

          <div className="absolute bottom-4 left-4 right-4 text-white">
            <span
              className="text-[11px] font-mono uppercase tracking-widest block mb-1 font-bold"
              style={{ color: activeLetter.accent }}
            >
              {activeLetter.word}
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold leading-tight">
              {activeLetter.concept}
            </h3>
          </div>
        </div>

        {/* Right Column: Editorial Sensory Breakdown */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--theme-tomato)]">
              <Zap className="w-4 h-4" /> BREAD AHEAD CRAFT MATRIX
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--theme-text)]">
              {activeLetter.concept}
            </h3>
            <p className="text-base text-[var(--theme-text-muted)] leading-relaxed pt-2">
              {activeLetter.detail}
            </p>
          </div>

          {/* Tactical Craft Metrics */}
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-[var(--theme-bg-subtle)] border border-[var(--theme-border)]">
              <span className="text-[10px] font-mono text-[var(--theme-text-muted)] uppercase block">
                SENSORY INTENSITY
              </span>
              <span className="font-brutal text-2xl font-black text-[var(--theme-text)] block mt-1">
                98.4<span className="text-xs font-mono text-amber-500">%</span>
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--theme-bg-subtle)] border border-[var(--theme-border)]">
              <span className="text-[10px] font-mono text-[var(--theme-text-muted)] uppercase block">
                HUMAN INTERACTION
              </span>
              <span className="font-brutal text-2xl font-black text-[var(--theme-text)] block mt-1">
                100<span className="text-xs font-mono text-[var(--theme-tomato)]">%</span>
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[var(--theme-border)]">
            <span className="text-xs font-mono text-[var(--theme-text-muted)]">
              Specimen verified by Borough Head Baker
            </span>
            <a
              href="#exhibition"
              className="px-5 py-2.5 rounded-full bg-[var(--theme-text)] text-[var(--theme-bg)] hover:bg-[var(--theme-tomato)] hover:text-white font-mono font-bold text-xs transition-colors flex items-center gap-1.5"
            >
              <span>Explore Exhibition</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
