import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Sparkles, Utensils, RotateCcw, Heart, Coffee, HelpCircle, ArrowRight, Star } from 'lucide-react';

interface Recommendation {
  item: string;
  category: string;
  reason: string;
  pairing: string;
  bakerSecret: string;
  imageUrl: string;
}

export const JoyPlayground: React.FC = () => {
  const [selectedMood, setSelectedMood] = useState<string>('Morning Wakeup');
  const [selectedTexture, setSelectedTexture] = useState<string>('Silk Cream');
  const [selectedDrink, setSelectedDrink] = useState<string>('Flat White');
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);

  // Canvas ref for Interactive Flour Slate
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const moods = [
    { label: 'Morning Wakeup', emoji: '☀️' },
    { label: 'Afternoon Slump', emoji: '⚡' },
    { label: 'Sweet Celebration', emoji: '🎉' },
    { label: 'Rainy Day Comfort', emoji: '🌧️' },
  ];

  const textures = [
    { label: 'Silk Cream', desc: 'Velvety custard burst' },
    { label: 'Shatter Crisp', desc: 'Crackling layered pastry' },
    { label: 'Chewy Crust', desc: '36h open crumb sourdough' },
    { label: 'Warm & Fluffy', desc: 'Hot brioche & cinnamon' },
  ];

  const drinks = ['Flat White', 'Espresso', 'Earl Grey Tea', 'Matcha Latte'];

  const getRecommendation = () => {
    let rec: Recommendation;

    if (selectedTexture === 'Silk Cream' || selectedMood === 'Sweet Celebration') {
      rec = {
        item: 'Madagascan Bourbon Vanilla Doughnut',
        category: 'Signature Brioche Pastry',
        reason: 'The velvety Madagascan custard cut with pure vanilla beans will instantly lift your spirits and satisfy every sweet craving.',
        pairing: 'Paired best with a velvety Oat Flat White to balance the rich custard notes.',
        bakerSecret: 'Take your first bite right where the custard crown peaks to avoid spilling a single drop.',
        imageUrl: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1200&q=85',
      };
    } else if (selectedTexture === 'Chewy Crust' || selectedMood === 'Rainy Day Comfort') {
      rec = {
        item: 'The Borough White Sourdough (Thick Slice)',
        category: '36-Hour Levain Bread',
        reason: 'Deep roasted crust notes and a custardy open crumb toasted golden with Guernsey salted butter.',
        pairing: 'Best enjoyed with hot Earl Grey or rich dark roast coffee.',
        bakerSecret: 'Toast in a dry cast iron skillet with a drop of cold-pressed olive oil for maximum auditory crunch.',
        imageUrl: 'https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=1200&q=85',
      };
    } else if (selectedTexture === 'Shatter Crisp') {
      rec = {
        item: '27-Layer Butter Cinnamon Cruffin',
        category: 'French Viennoiserie Swirl',
        reason: 'Flaky laminated croissant pastry swirled with Ceylon cinnamon sugar and baked in tall molds for maximum edge crunch.',
        pairing: 'Incredible with a double espresso or hot chocolate.',
        bakerSecret: 'Unfurl the layers from the outside in to enjoy every flaky golden leaf.',
        imageUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&q=85',
      };
    } else {
      rec = {
        item: 'Maldon Sea Salt & Honeycomb Caramel Doughnut',
        category: 'Decadent Filled Brioche',
        reason: 'Bittersweet burnt amber caramel balanced with crunchy Maldon sea salt crystals to spark instant joy.',
        pairing: 'Matches perfectly with a velvety pour-over black coffee.',
        bakerSecret: 'Let it rest at room temperature for 10 minutes before eating for an ultra-liquid caramel flow.',
        imageUrl: 'https://images.unsplash.com/photo-1527515862127-a4fc05baf7a5?auto=format&fit=crop&w=1200&q=85',
      };
    }

    setRecommendation(rec);
    confetti({
      particleCount: 30,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#E08920', '#F5D04C', '#D9532F'],
    });
  };

  // Canvas Flour Drawing Logic
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.parentElement?.clientWidth || 400;
    canvas.height = 260;

    // Fill with dark slate bakery marble
    ctx.fillStyle = '#221915';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Initial message
    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.font = '14px Plus Jakarta Sans, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✨ Drag to score your baker’s signature in flour ✨', canvas.width / 2, canvas.height / 2);
  }, []);

  const handleDrawStart = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    draw(e);
  };

  const handleDrawEnd = () => {
    setIsDrawing(false);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing && e.type !== 'mousedown' && e.type !== 'touchstart') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = 'touches' in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, 7, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 250, 240, 0.85)';
    ctx.shadowColor = 'rgba(255, 255, 255, 0.5)';
    ctx.shadowBlur = 4;
    ctx.fill();
    ctx.restore();
  };

  const handleClearFlour = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#221915';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.font = '14px Plus Jakarta Sans, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✨ Freshly dusted slate. Score again! ✨', canvas.width / 2, canvas.height / 2);
  };

  return (
    <section
      id="joy-playground"
      className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[var(--theme-border)]"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold block mb-2">
            CHAPTER 06 • SENSORY PLAYGROUND
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[var(--theme-text)]">
            Find your Daily <br />
            <span className="italic font-display text-amber-600 dark:text-amber-400">
              Moment of Joy.
            </span>
          </h2>
        </div>
        <p className="text-sm sm:text-base text-[var(--theme-text-muted)] max-w-md font-normal leading-relaxed">
          Tell us how you are feeling right now, and our master baker algorithm will match you to your ideal Bread Ahead treat.
        </p>
      </div>

      {/* Main Grid: Matchmaker on Left & Flour Slate on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        
        {/* Left Column: Joy Matchmaker */}
        <div className="lg:col-span-7 bg-[var(--theme-surface)] rounded-3xl p-6 sm:p-8 border border-[var(--theme-border)] shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[var(--theme-border)]">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--theme-text-muted)] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-500" /> Bakery Sommelier
            </span>
            <span className="text-xs font-mono text-amber-600 dark:text-amber-400 font-semibold">
              Step 1-2-3 Match
            </span>
          </div>

          {/* Mood Step */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[var(--theme-text)] block mb-2">
              1. What is your current mood?
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {moods.map((m) => (
                <button
                  key={m.label}
                  onClick={() => setSelectedMood(m.label)}
                  className={`p-3 rounded-2xl text-xs font-medium transition-all text-center border cursor-pointer ${
                    selectedMood === m.label
                      ? 'bg-amber-500 text-white border-amber-500 shadow-xs font-bold'
                      : 'bg-[var(--theme-bg-subtle)] text-[var(--theme-text)] border-[var(--theme-border)] hover:bg-[var(--theme-bg-elevated)]'
                  }`}
                >
                  <span className="text-lg block mb-1">{m.emoji}</span>
                  <span>{m.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Texture Step */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[var(--theme-text)] block mb-2">
              2. What texture do you crave?
            </label>
            <div className="grid grid-cols-2 gap-2">
              {textures.map((t) => (
                <button
                  key={t.label}
                  onClick={() => setSelectedTexture(t.label)}
                  className={`p-3 rounded-2xl text-left border transition-all cursor-pointer ${
                    selectedTexture === t.label
                      ? 'bg-amber-500/15 border-amber-500 text-[var(--theme-text)] font-semibold shadow-2xs'
                      : 'bg-[var(--theme-bg-subtle)] border-[var(--theme-border)] text-[var(--theme-text-muted)] hover:bg-[var(--theme-bg-elevated)]'
                  }`}
                >
                  <span className="block text-xs font-bold text-[var(--theme-text)]">{t.label}</span>
                  <span className="block text-[11px] text-[var(--theme-text-muted)] mt-0.5">{t.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Drink Step */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[var(--theme-text)] block mb-2">
              3. Accompanying beverage:
            </label>
            <div className="flex flex-wrap gap-2">
              {drinks.map((d) => (
                <button
                  key={d}
                  onClick={() => setSelectedDrink(d)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all border cursor-pointer ${
                    selectedDrink === d
                      ? 'bg-[var(--theme-text)] text-[var(--theme-bg)] border-[var(--theme-text)]'
                      : 'bg-[var(--theme-bg-subtle)] text-[var(--theme-text-muted)] border-[var(--theme-border)]'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Generate Match Button */}
          <button
            id="btn-match-joy"
            onClick={getRecommendation}
            className="w-full py-4 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm transition-transform hover:scale-[1.01] active:scale-[0.99] shadow-md flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate My Bakery Match</span>
          </button>

          {/* Recommendation Result Card */}
          <AnimatePresence>
            {recommendation && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                className="p-6 rounded-3xl bg-[var(--theme-bg-subtle)] border border-amber-500/30 space-y-4"
              >
                <div className="flex items-center gap-2 text-xs font-mono text-amber-600 dark:text-amber-400 font-bold uppercase">
                  <Star className="w-4 h-4 fill-current" /> Your Perfect Joy Pairing
                </div>
                <h3 className="font-serif text-2xl font-bold text-[var(--theme-text)]">
                  {recommendation.item}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--theme-text-muted)] leading-relaxed">
                  {recommendation.reason}
                </p>
                <div className="p-3.5 rounded-2xl bg-[var(--theme-surface)] text-xs text-[var(--theme-text)] font-medium border border-[var(--theme-border)]">
                  💡 <span className="font-bold">Baker’s Secret:</span> {recommendation.bakerSecret}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column: Interactive Flour Slate */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="bg-[var(--theme-surface)] rounded-3xl p-6 sm:p-8 border border-[var(--theme-border)] shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--theme-border)]">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--theme-text-muted)]">
                The Baker’s Flour Slate
              </span>
              <button
                onClick={handleClearFlour}
                className="flex items-center gap-1 text-xs text-amber-600 dark:text-amber-400 hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Dust Fresh Slate</span>
              </button>
            </div>

            <p className="text-xs text-[var(--theme-text-muted)]">
              Before baking, every master baker tests their lame score pattern in fine stoneground flour. Try drawing your signature leaf or sourdough score below:
            </p>

            <div className="relative rounded-2xl overflow-hidden border border-stone-800 shadow-inner bg-[#221915]">
              <canvas
                id="interactive-flour-slate"
                ref={canvasRef}
                onMouseDown={handleDrawStart}
                onMouseUp={handleDrawEnd}
                onMouseMove={draw}
                onTouchStart={handleDrawStart}
                onTouchEnd={handleDrawEnd}
                onTouchMove={draw}
                className="w-full h-[260px] cursor-crosshair touch-none"
              />
            </div>
            
            <span className="block text-[11px] text-center text-[var(--theme-text-muted)] font-mono">
              Touch or drag to score with flour dust
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
