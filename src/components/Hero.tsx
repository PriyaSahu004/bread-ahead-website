import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Flame, Sparkles, ArrowDown, MoveRight, Eye, Compass, ChevronDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Kinetic scroll transformations
  const breadX = useTransform(scrollYProgress, [0, 1], ['0%', '-25%']);
  const aheadX = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [0.95, 1.15]);
  const imageRotate = useTransform(scrollYProgress, [0, 1], [-1, 3]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.2]);
  const badgeRotate = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const subtitleY = useTransform(scrollYProgress, [0, 1], [0, -30]);

  return (
    <section
      id="hero-section"
      ref={containerRef}
      className="relative min-h-[100dvh] flex flex-col justify-between pt-20 sm:pt-24 lg:pt-28 pb-6 sm:pb-8 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[var(--theme-bg)] transition-colors duration-700 select-none"
    >
      {/* Dynamic Ambient Glow Layers */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] lg:w-[800px] h-[350px] sm:h-[600px] bg-amber-400/15 dark:bg-amber-500/10 rounded-full blur-[100px] sm:blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-2/3 right-4 sm:right-10 w-[300px] sm:w-[500px] h-[300px] bg-red-500/10 dark:bg-red-600/10 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* 1. TOP EDITORIAL METADATA BAR (Quiet, Restrained & Scannable) */}
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between pb-3 sm:pb-4 border-b border-[var(--theme-border)] text-xs font-mono">
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="text-[11px] font-mono tracking-widest uppercase font-bold text-[var(--theme-text)]">
            VOL. 02 • LDN
          </span>
          <span className="text-[var(--theme-text-muted)] text-[11px] hidden xs:inline">
            • 51.5055° N
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-4 text-[11px] text-[var(--theme-text-muted)]">
          <span className="flex items-center gap-1 text-amber-600 dark:text-amber-400 font-bold">
            <Flame className="w-3 h-3" /> 260°C HEARTH
          </span>
          <span className="hidden md:inline">•</span>
          <span className="hidden md:inline">36H WILD LEVAIN</span>
          <span className="hidden sm:inline">•</span>
          <span className="text-[var(--theme-text)] font-bold hidden sm:inline">EXP. 01</span>
        </div>
      </div>

      {/* 2. MAIN POSTER STAGE */}
      <div className="max-w-7xl mx-auto w-full my-auto py-4 sm:py-8 lg:py-10 relative">
        
        {/* Kinetic Word: BREAD */}
        <div className="overflow-visible relative z-10">
          <motion.div
            style={{ x: breadX }}
            className="flex items-baseline justify-between w-full"
          >
            <h1 className="font-brutal text-6xl sm:text-8xl md:text-9xl lg:text-[11rem] xl:text-[13rem] font-black tracking-tighter leading-[0.82] text-[var(--theme-text)] uppercase whitespace-nowrap">
              BREAD
            </h1>
            
            <div className="hidden lg:flex flex-col text-right pl-6 max-w-xs text-xs font-mono text-[var(--theme-text-muted)] leading-relaxed self-center">
              <span className="text-amber-600 dark:text-amber-400 font-bold text-sm">
                [THE CRUST & THE CRUMB]
              </span>
              <span>Obsessive wild fermentation. Real Madagascan vanilla pods. London’s living flour cathedral since 2013.</span>
            </div>
          </motion.div>
        </div>

        {/* 3. CENTRAL EDITORIAL NARRATIVE & SCULPTURE LAYER */}
        <div className="relative my-4 sm:my-6 lg:my-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          
          {/* Main Emotional Message & Primary Action */}
          <motion.div
            style={{ y: subtitleY, opacity: textOpacity }}
            className="lg:col-span-4 flex flex-col justify-center space-y-3 sm:space-y-4 text-left z-20"
          >
            {/* Subtle Label */}
            <div className="inline-flex items-center gap-1.5 self-start text-[11px] font-mono font-bold tracking-wider text-[var(--theme-tomato)] uppercase">
              <Sparkles className="w-3 h-3 text-amber-500" />
              <span>THE ABSTRACT MANIFESTO</span>
            </div>
            
            {/* Single Dominant Emotional Statement with Controlled Yellow Moment */}
            <h2 className="font-display italic text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[var(--theme-text)] leading-tight tracking-tight">
              Joy is not a feeling. <br />
              <span className="font-serif not-italic font-bold text-amber-600 dark:text-amber-400 underline decoration-[var(--theme-butter)] decoration-2 sm:decoration-4 underline-offset-4">
                Joy is an act of defiance.
              </span>
            </h2>

            {/* Restrained Supporting Copy */}
            <p className="text-xs sm:text-sm lg:text-base text-[var(--theme-text-muted)] leading-relaxed max-w-md font-sans">
              Breaking a steaming batard or biting into an overflowing velvet custard brioche stops grey London time.
            </p>

            {/* Clear Primary CTA with Low-Friction Secondary Action */}
            <div className="flex items-center gap-3 pt-1 sm:pt-2">
              <a
                href="#exhibition"
                className="px-6 py-3 rounded-full bg-[var(--theme-text)] text-[var(--theme-bg)] hover:bg-[var(--theme-tomato)] hover:text-white font-bold text-xs sm:text-sm transition-all duration-300 shadow-md flex items-center gap-2 cursor-pointer group"
              >
                <span>Enter Pastry Lab</span>
                <MoveRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#baking-school"
                className="text-xs font-mono font-bold text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] underline underline-offset-4 transition-colors px-2 py-1"
              >
                Book Bench →
              </a>
            </div>

            {/* Mobile-Only Gentle Scroll Nudge */}
            <div className="flex lg:hidden items-center gap-2 pt-2 text-[11px] font-mono text-[var(--theme-text-muted)]">
              <ChevronDown className="w-3.5 h-3.5 text-amber-500 animate-bounce" />
              <span>Scroll to inspect Specimen #01</span>
            </div>
          </motion.div>

          {/* Center Sculpture Image with Parallax & Masking (Scroll-Revealed on Mobile, Grand on Desktop) */}
          <div className="lg:col-span-5 relative flex items-center justify-center my-4 lg:my-0">
            
            {/* Stamp Badge */}
            <motion.div
              style={{ rotate: badgeRotate }}
              className="absolute -top-4 -right-4 sm:-top-8 sm:-right-8 z-30 w-24 h-24 sm:w-32 sm:h-32 lg:w-36 lg:h-36 pointer-events-none"
            >
              <svg viewBox="0 0 100 100" className="w-full h-full text-amber-600 dark:text-[var(--theme-butter)] fill-current">
                <path
                  id="heroCirclePath"
                  d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  fill="none"
                />
                <text className="text-[8.5px] font-mono uppercase tracking-[2.8px] font-black fill-current">
                  <textPath href="#heroCirclePath">
                    • BREAD AHEAD LONDON • JOY IN THE EVERYDAY •
                  </textPath>
                </text>
              </svg>
              <div className="absolute inset-0 m-auto w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[var(--theme-tomato)] text-white flex flex-col items-center justify-center font-brutal font-black text-[10px] sm:text-xs shadow-lg">
                <span>EST</span>
                <span className="text-[8px] sm:text-[9px] font-mono leading-none">2013</span>
              </div>
            </motion.div>

            {/* Sculptural Masked Image Container */}
            <motion.div
              style={{ scale: imageScale, rotate: imageRotate, y: imageY }}
              className="relative w-full aspect-[4/5] sm:aspect-[3/4] max-w-[280px] sm:max-w-sm rounded-3xl sm:rounded-[2.5rem] overflow-hidden shadow-2xl border-2 border-[var(--theme-border-strong)] bg-stone-900 group"
            >
              <img
                src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1200&q=85"
                alt="Bread Ahead iconic golden custard doughnut sprinkled with sugar"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

              {/* In-Image Brutalist Overlay Banner */}
              <div className="absolute bottom-3 inset-x-3 sm:bottom-4 sm:inset-x-4 p-3 sm:p-4 rounded-2xl bg-black/75 backdrop-blur-md border border-white/20 text-white text-left">
                <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-mono uppercase text-amber-400">
                  <span className="flex items-center gap-1">
                    <Eye className="w-3 h-3" /> SPECIMEN #01
                  </span>
                  <span>110g CRÈME PÂTISSIÈRE</span>
                </div>
                <h3 className="font-serif text-sm sm:text-base lg:text-lg font-bold text-white mt-1 leading-snug">
                  The Madagascan Velvet Pillow
                </h3>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Sensory Matrix Cards (Desktop 3-stack, Clean Horizontal Grid on Mobile/Tablet) */}
          <motion.div
            style={{ opacity: textOpacity }}
            className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-3 text-xs font-mono"
          >
            <div className="p-3.5 sm:p-4 rounded-2xl bg-[var(--theme-surface)] border border-[var(--theme-border)] shadow-xs">
              <span className="text-[9px] sm:text-[10px] text-[var(--theme-text-muted)] uppercase block mb-1">
                FERMENTATION CYCLE
              </span>
              <div className="flex items-baseline justify-between">
                <span className="font-brutal text-xl sm:text-2xl font-black text-[var(--theme-text)]">
                  36<span className="text-amber-500 text-xs sm:text-sm">HRS</span>
                </span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold text-[10px] sm:text-xs">WILD</span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-[var(--theme-text-muted)] mt-1 font-sans hidden sm:block">
                Cold retarded in railway arch cellars.
              </p>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-[var(--theme-surface)] border border-[var(--theme-border)] shadow-xs">
              <span className="text-[9px] sm:text-[10px] text-[var(--theme-text-muted)] uppercase block mb-1">
                WEEKEND VOLUME
              </span>
              <div className="flex items-baseline justify-between">
                <span className="font-brutal text-xl sm:text-2xl font-black text-[var(--theme-text)]">
                  3,200<span className="text-[var(--theme-tomato)] text-xs sm:text-sm">+</span>
                </span>
                <span className="text-amber-600 font-bold text-[10px] sm:text-xs">HAND FILLED</span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-[var(--theme-text-muted)] mt-1 font-sans hidden sm:block">
                Every brioche sphere hand-injected.
              </p>
            </div>

            <div className="col-span-2 lg:col-span-1 p-3 rounded-2xl bg-[var(--theme-butter)] text-stone-900 font-bold flex items-center justify-between text-xs">
              <span className="text-[11px] sm:text-xs">BOROUGH MARKET OVEN</span>
              <span className="px-2 py-0.5 rounded-full bg-black text-white text-[9px] sm:text-[10px]">ACTIVE</span>
            </div>
          </motion.div>
        </div>

        {/* Kinetic Word: AHEAD */}
        <div className="overflow-visible relative z-10">
          <motion.div
            style={{ x: aheadX }}
            className="flex items-baseline justify-between w-full"
          >
            <div className="hidden lg:flex items-center gap-2 text-xs font-mono font-bold text-stone-400">
              <span>/// LONDON ART DIRECTION</span>
              <span>BOROUGH • CHELSEA • WEMBLEY • SOHO</span>
            </div>
            <h1 className="font-brutal text-6xl sm:text-8xl md:text-9xl lg:text-[11rem] xl:text-[13rem] font-black tracking-tighter leading-[0.82] text-[var(--theme-text)] uppercase whitespace-nowrap text-right">
              AHEAD
            </h1>
          </motion.div>
        </div>
      </div>

      {/* 4. KINETIC VELOCITY MARQUEE */}
      <div className="w-full border-y border-[var(--theme-border)] py-2 sm:py-2.5 overflow-hidden bg-[var(--theme-bg-subtle)] my-2">
        <div className="animate-ticker text-[11px] sm:text-xs font-mono font-bold uppercase tracking-widest text-[var(--theme-text)] flex gap-6 sm:gap-8">
          <span>• 36H WILD SOURDOUGH LEVAIN</span>
          <span className="text-[var(--theme-tomato)]">• 100% MADAGASCAN BOURBON VANILLA</span>
          <span>• 27 LAYERS OF CULTURED BUTTER</span>
          <span className="text-amber-600 dark:text-amber-400">• SOUTHWARK CATHEDRAL ARCHES SE1</span>
          <span>• ZERO CHEMICAL IMPROVERS</span>
          <span className="text-[var(--theme-cobalt)]">• TEACHING 50,000+ BAKERS</span>
          <span>• 36H WILD SOURDOUGH LEVAIN</span>
          <span className="text-[var(--theme-tomato)]">• 100% MADAGASCAN BOURBON VANILLA</span>
          <span>• 27 LAYERS OF CULTURED BUTTER</span>
          <span className="text-amber-600 dark:text-amber-400">• SOUTHWARK CATHEDRAL ARCHES SE1</span>
        </div>
      </div>

      {/* 5. BOTTOM SCROLL INDICATOR */}
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between text-[11px] sm:text-xs font-mono text-[var(--theme-text-muted)] pt-1 sm:pt-2">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>RADAR ACTIVE</span>
        </span>

        <a
          href="#joy-deconstruction"
          className="flex items-center gap-1.5 hover:text-[var(--theme-tomato)] transition-colors group cursor-pointer"
        >
          <span className="uppercase font-bold tracking-wider">Chapter 02 • Joy Anatomy</span>
          <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
        </a>
      </div>
    </section>
  );
};

