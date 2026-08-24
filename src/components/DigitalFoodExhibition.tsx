import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import confetti from 'canvas-confetti';
import { DOUGHNUT_FLAVORS } from '../data/bakeryData';
import { DoughnutFlavor } from '../types';
import { Sparkles, Layers, Coffee, Droplets, ArrowRight, Eye, ShieldCheck, Flame, Zap } from 'lucide-react';

interface ExhibitItem {
  id: string;
  category: string;
  name: string;
  curatorNote: string;
  sculptureImg: string;
  stats: {
    hydrationOrButter: string;
    fermentationTime: string;
    temperature: string;
    weight: string;
  };
  palette: string;
  layers: string[];
}

const EXHIBIT_ITEMS: ExhibitItem[] = [
  {
    id: 'doughnut-sculpture',
    category: 'PASTRY SCULPTURE 01',
    name: 'The 24h Brioche Velvet Pillow',
    curatorNote: 'Enriched with cultured British butter and slow cold-fermented overnight. Hand-injected with 110g of real Madagascan Bourbon crème pâtissière.',
    sculptureImg: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1200&q=85',
    stats: {
      hydrationOrButter: '42% Cultured Butter',
      fermentationTime: '24 Hours Cold',
      temperature: '185°C Flash Fry',
      weight: '145g Total Form',
    },
    palette: '#F7D665',
    layers: [
      '01. 24h Cold Enriched Brioche Sphere',
      '02. Micro-Blistered Warm Caster Sugar Shell',
      '03. 110g Madagascan Vanilla Crème Pâtissière',
      '04. The Mark of Bread Ahead (Custard Crown)',
    ],
  },
  {
    id: 'sourdough-sculpture',
    category: 'LEVAIN SCULPTURE 02',
    name: 'The 36h Borough Sourdough Batard',
    curatorNote: 'Four pure elements: Cotswold heritage grain, London water, sea salt, and a 10-year live mother levain. Sizzled in high-heat stone hearth decks.',
    sculptureImg: 'https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=1200&q=85',
    stats: {
      hydrationOrButter: '78% High Hydration',
      fermentationTime: '36 Hours Wild',
      temperature: '260°C Stone Deck',
      weight: '850g Artisan Batard',
    },
    palette: '#BF6627',
    layers: [
      '01. High-Extraction Stoneground Cotswold Wheat',
      '02. 36h Lactic Ferment with Wild Microflora',
      '03. Lame Hand-Scored Aerodynamic Steam Vent',
      '04. Deep Mahogany Blistered Auditory Crust',
    ],
  },
  {
    id: 'cruffin-sculpture',
    category: 'VIENNOISERIE SCULPTURE 03',
    name: 'The 27-Layer Butter Cruffin',
    curatorNote: 'The mathematical precision of French croissant lamination meets the playful height of an American muffin mold, dusted in Ceylon cinnamon crystals.',
    sculptureImg: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&q=85',
    stats: {
      hydrationOrButter: '27 Distinct Butter Leaves',
      fermentationTime: '18 Hours Retard',
      temperature: '200°C Steam Chamber',
      weight: '110g Flaky Swirl',
    },
    palette: '#E63715',
    layers: [
      '01. High-Gluten Laminated Beurrage Sheet',
      '02. Double Letter Fold Geometric Matrix',
      '03. Ceylon Cinnamon & Demerara Swirl Core',
      '04. Shatter-Crisp Honeycomb Spiral Top',
    ],
  },
  {
    id: 'focaccia-sculpture',
    category: 'MEDITERRANEAN SCULPTURE 04',
    name: 'Ligurian Rosemary & Sea Salt Slab',
    curatorNote: 'Cold-pressed extra virgin olive oil pooled deeply into hand-dimpled dough bubbles, finished with freshly plucked rosemary sprigs and Maldon salt.',
    sculptureImg: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?auto=format&fit=crop&w=1200&q=85',
    stats: {
      hydrationOrButter: '88% Extreme Hydration',
      fermentationTime: '24 Hours Biga',
      temperature: '240°C Deck Oven',
      weight: '1.2kg Pan Slab',
    },
    palette: '#D2FF00',
    layers: [
      '01. Italian Tipo 00 & Strong Wheat Biga',
      '02. Ligurian Cold-Pressed EVOO Pool',
      '03. Hand-Dimpled Steam Cavities',
      '04. Maldon Sea Salt Flake & Wild Rosemary Dust',
    ],
  },
];

export const DigitalFoodExhibition: React.FC = () => {
  const [activeExhibit, setActiveExhibit] = useState<ExhibitItem>(EXHIBIT_ITEMS[0]);
  const [selectedFlavor, setSelectedFlavor] = useState<DoughnutFlavor>(DOUGHNUT_FLAVORS[0]);
  const [activeLayerIndex, setActiveLayerIndex] = useState<number>(0);
  const [hasBurst, setHasBurst] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const exhibitRotate = useTransform(scrollYProgress, [0, 1], [-6, 6]);
  const exhibitScale = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0.94, 1.04, 0.96]);

  const handleCustardBurst = (e: React.MouseEvent<HTMLButtonElement>) => {
    setHasBurst(true);
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 55,
      spread: 80,
      origin: { x, y },
      colors: [activeExhibit.palette, '#FFE500', '#FFFFFF', '#E63715', '#D2FF00'],
      ticks: 240,
      gravity: 0.8,
      scalar: 1,
    });

    setTimeout(() => setHasBurst(false), 2400);
  };

  return (
    <section
      id="exhibition"
      ref={containerRef}
      className="py-24 sm:py-36 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[var(--theme-border)] relative overflow-hidden"
    >
      {/* Dynamic Background Ambient Light */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full blur-[160px] pointer-events-none -z-10 transition-colors duration-700 opacity-20 dark:opacity-25"
        style={{ backgroundColor: activeExhibit.palette }}
      />

      {/* Section Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[var(--theme-tomato)] font-bold block mb-2">
            CHAPTER 03 • DIGITAL FOOD EXHIBITION
          </span>
          <h2 className="font-brutal text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-[var(--theme-text)]">
            BAKERY AS <br />
            <span className="font-display italic text-amber-600 dark:text-[var(--theme-butter)] lowercase font-normal">
              sculptural art.
            </span>
          </h2>
        </div>

        <p className="text-sm sm:text-base text-[var(--theme-text-muted)] max-w-md font-sans leading-relaxed">
          We do not treat pastry as fast food. Every loaf, brioche, and lamination is an engineered edible sculpture.
        </p>
      </div>

      {/* Exhibition Specimen Navigation Selector */}
      <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-4 mb-12 no-scrollbar">
        {EXHIBIT_ITEMS.map((exhibit) => (
          <button
            key={exhibit.id}
            onClick={() => {
              setActiveExhibit(exhibit);
              setActiveLayerIndex(0);
            }}
            className={`px-5 py-3 rounded-full font-mono text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-300 flex items-center gap-2.5 cursor-pointer border ${
              activeExhibit.id === exhibit.id
                ? 'bg-[var(--theme-text)] text-[var(--theme-bg)] border-[var(--theme-text)] shadow-lg scale-105'
                : 'bg-[var(--theme-surface)] text-[var(--theme-text-muted)] border-[var(--theme-border)] hover:bg-[var(--theme-bg-subtle)] hover:text-[var(--theme-text)]'
            }`}
          >
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: exhibit.palette }}
            />
            <span>{exhibit.name}</span>
          </button>
        ))}
      </div>

      {/* Main Exhibition Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        {/* Left Column: Specimen Technical Sheet & Layer Exploder */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="bg-[var(--theme-surface)] rounded-[2.5rem] p-6 sm:p-8 border border-[var(--theme-border-strong)] shadow-lg space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[var(--theme-border)]">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--theme-tomato)] flex items-center gap-1.5">
                <Flame className="w-4 h-4" /> {activeExhibit.category}
              </span>
              <span className="text-xs font-mono text-[var(--theme-text-muted)]">
                SPECIMEN ID #{activeExhibit.id.slice(0, 8).toUpperCase()}
              </span>
            </div>

            <div>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--theme-text)]">
                {activeExhibit.name}
              </h3>
              <p className="text-sm sm:text-base text-[var(--theme-text-muted)] mt-2 leading-relaxed font-sans">
                {activeExhibit.curatorNote}
              </p>
            </div>

            {/* Specimen Technical Specs Grid */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-2xl bg-[var(--theme-bg-subtle)] border border-[var(--theme-border)]">
                <span className="text-[10px] font-mono text-[var(--theme-text-muted)] uppercase block">
                  FORMULA RATIO
                </span>
                <span className="font-mono text-sm font-bold text-[var(--theme-text)] mt-0.5 block">
                  {activeExhibit.stats.hydrationOrButter}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[var(--theme-bg-subtle)] border border-[var(--theme-border)]">
                <span className="text-[10px] font-mono text-[var(--theme-text-muted)] uppercase block">
                  FERMENTATION TIMELINE
                </span>
                <span className="font-mono text-sm font-bold text-[var(--theme-text)] mt-0.5 block">
                  {activeExhibit.stats.fermentationTime}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[var(--theme-bg-subtle)] border border-[var(--theme-border)]">
                <span className="text-[10px] font-mono text-[var(--theme-text-muted)] uppercase block">
                  HEARTH TEMPERATURE
                </span>
                <span className="font-mono text-sm font-bold text-[var(--theme-text)] mt-0.5 block">
                  {activeExhibit.stats.temperature}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[var(--theme-bg-subtle)] border border-[var(--theme-border)]">
                <span className="text-[10px] font-mono text-[var(--theme-text-muted)] uppercase block">
                  CRAFT SCALE
                </span>
                <span className="font-mono text-sm font-bold text-[var(--theme-text)] mt-0.5 block">
                  {activeExhibit.stats.weight}
                </span>
              </div>
            </div>

            {/* Interactive Layer Breakdown */}
            <div className="space-y-3 pt-2 border-t border-[var(--theme-border)]">
              <div className="flex items-center justify-between text-xs font-mono font-bold">
                <span className="text-[var(--theme-text)] flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-amber-500" /> ANATOMICAL LAYERS
                </span>
                <span className="text-[var(--theme-tomato)]">
                  {activeLayerIndex + 1} of {activeExhibit.layers.length}
                </span>
              </div>

              <div className="space-y-2">
                {activeExhibit.layers.map((layer, idx) => (
                  <button
                    key={layer}
                    onClick={() => setActiveLayerIndex(idx)}
                    className={`w-full p-3.5 rounded-2xl text-left text-xs sm:text-sm font-mono transition-all duration-200 cursor-pointer border ${
                      activeLayerIndex === idx
                        ? 'bg-[var(--theme-bg-subtle)] text-[var(--theme-text)] border-amber-500/80 font-bold shadow-xs'
                        : 'bg-transparent text-[var(--theme-text-muted)] border-[var(--theme-border)] hover:bg-[var(--theme-bg-subtle)]/50'
                    }`}
                  >
                    {layer}
                  </button>
                ))}
              </div>
            </div>

            {/* If Doughnut Sculpture, allow Flavor Sub-Selector */}
            {activeExhibit.id === 'doughnut-sculpture' && (
              <div className="pt-2 border-t border-[var(--theme-border)] space-y-2">
                <span className="text-xs font-mono font-bold uppercase text-[var(--theme-text)] block">
                  Select Custard Alchemy:
                </span>
                <div className="flex flex-wrap gap-2">
                  {DOUGHNUT_FLAVORS.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setSelectedFlavor(f)}
                      className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all border cursor-pointer ${
                        selectedFlavor.id === f.id
                          ? 'bg-amber-500 text-white border-amber-500 font-bold'
                          : 'bg-[var(--theme-bg-subtle)] text-[var(--theme-text-muted)] border-[var(--theme-border)]'
                      }`}
                    >
                      {f.name.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Visual Sculpture Centerpiece & Particle Squeeze Action */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center relative">
          
          {/* Main Sculpture Display with Scroll Parallax */}
          <motion.div
            style={{ rotate: exhibitRotate, scale: exhibitScale }}
            className="relative w-full aspect-square max-w-md rounded-[2.5rem] overflow-hidden shadow-2xl border-2 border-[var(--theme-border-strong)] bg-stone-900 group"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={activeExhibit.id + (activeExhibit.id === 'doughnut-sculpture' ? selectedFlavor.id : '')}
                src={activeExhibit.id === 'doughnut-sculpture' ? selectedFlavor.imageUrl : activeExhibit.sculptureImg}
                alt={activeExhibit.name}
                initial={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />

            {/* Specimen Live Tag */}
            <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-stone-900/90 backdrop-blur-md text-xs font-mono font-bold text-stone-900 dark:text-stone-100 shadow-md border border-white/20">
              <span>BOROUGH ARCH ARTIFACT</span>
            </div>

            {/* Bottom Specimen Details */}
            <div className="absolute bottom-4 inset-x-4 p-4 rounded-2xl bg-black/70 backdrop-blur-md border border-white/15 text-white">
              <div className="flex items-center justify-between text-xs font-mono text-amber-400">
                <span>{activeExhibit.stats.temperature}</span>
                <span>{activeExhibit.stats.hydrationOrButter}</span>
              </div>
              <p className="text-xs text-stone-300 mt-1 font-sans line-clamp-2">
                {activeExhibit.curatorNote}
              </p>
            </div>
          </motion.div>

          {/* Interactive Custard Squeeze / Joy Explosion Button */}
          <div className="mt-8 flex flex-col items-center text-center">
            <button
              id="btn-exhibit-burst"
              onClick={handleCustardBurst}
              className="px-8 py-4 rounded-full bg-[var(--theme-text)] hover:bg-[var(--theme-tomato)] text-[var(--theme-bg)] hover:text-white font-mono font-bold text-sm sm:text-base shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2.5 cursor-pointer"
            >
              <Droplets className="w-5 h-5 text-[var(--theme-butter)] animate-bounce" />
              <span>{hasBurst ? 'JOY EXPLODED INTO VIEW!' : 'Squeeze Velvet Custard Core'}</span>
              <Sparkles className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono text-[var(--theme-text-muted)] mt-2">
              [Click to trigger sweet caster sugar & particle release]
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
