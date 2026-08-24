import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, RefreshCw, Stamp, Compass, Heart, ArrowRight, Wand2 } from 'lucide-react';
import { DOUGHNUT_FLAVORS, SOURDOUGH_LOAVES } from '../data/bakeryData';

interface MatchResult {
  title: string;
  category: string;
  description: string;
  beveragePairing: string;
  sensoryQuote: string;
  imgUrl: string;
}

export const SensoryMatchmaker: React.FC = () => {
  // Matchmaker state
  const [mood, setMood] = useState<string>('morning');
  const [texture, setTexture] = useState<string>('cream');
  const [beverage, setBeverage] = useState<string>('espresso');
  const [result, setResult] = useState<MatchResult | null>(null);

  // Flour Slate Canvas
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);

  // Initialize Canvas
  const initFlourCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#1A1410';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Dust with fine flour particles
    for (let i = 0; i < 900; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const radius = Math.random() * 1.8 + 0.3;
      ctx.fillStyle = `rgba(255, 255, 255, ${Math.random() * 0.45 + 0.1})`;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  useEffect(() => {
    initFlourCanvas();
  }, []);

  const drawFlourTrail = (x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Golden crumb glow underneath
    ctx.save();
    ctx.globalCompositeOperation = 'destination-over';
    ctx.fillStyle = '#FFE500';
    ctx.beginPath();
    ctx.arc(x, y, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    isDrawingRef.current = true;
    const rect = e.currentTarget.getBoundingClientRect();
    drawFlourTrail(e.clientX - rect.left, e.clientY - rect.top);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    drawFlourTrail(e.clientX - rect.left, e.clientY - rect.top);
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
  };

  const stampBakerMark = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    ctx.save();
    ctx.strokeStyle = '#FFE500';
    ctx.lineWidth = 3;
    ctx.font = 'bold 20px Syne, sans-serif';
    ctx.fillStyle = '#FFE500';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.beginPath();
    ctx.arc(cx, cy, 54, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillText('BREAD AHEAD', cx, cy - 8);
    ctx.font = '12px Space Mono, monospace';
    ctx.fillText('• JOYFUL 2026 •', cx, cy + 14);
    ctx.restore();
  };

  // Compute recommendation
  const computePrescription = () => {
    if (texture === 'cream') {
      const d = mood === 'afternoon' ? DOUGHNUT_FLAVORS[1] : DOUGHNUT_FLAVORS[0];
      setResult({
        title: d.name,
        category: 'Velvet Brioche Doughnut',
        description: d.description,
        beveragePairing: beverage === 'espresso' ? 'Double Shot Flat White' : 'Single Estate Filter Brew',
        sensoryQuote: d.bakerQuote,
        imgUrl: d.imageUrl,
      });
    } else if (texture === 'crackle') {
      const loaf = SOURDOUGH_LOAVES[0];
      setResult({
        title: loaf.name,
        category: '36h Wild Sourdough Loaf',
        description: loaf.flavorProfile,
        beveragePairing: 'Black Americano or Warm Bone Broth',
        sensoryQuote: '“Slice warm, slather with cultured butter, and listen to the ear shatter.”',
        imgUrl: loaf.imageUrl,
      });
    } else {
      const loaf = SOURDOUGH_LOAVES[2];
      setResult({
        title: loaf.name,
        category: 'Long-Fermentation Pan Slab',
        description: loaf.flavorProfile,
        beveragePairing: 'Chilled Sparkling Cider or Cold Brew Tonic',
        sensoryQuote: '“Dip into aged Modena balsamic and cold-pressed olive oil until completely saturated.”',
        imgUrl: loaf.imageUrl,
      });
    }
  };

  useEffect(() => {
    computePrescription();
  }, [mood, texture, beverage]);

  return (
    <section
      id="matchmaker"
      className="py-24 sm:py-36 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[var(--theme-border)] relative overflow-hidden"
    >
      {/* Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[var(--theme-tomato)] font-bold block mb-2">
            CHAPTER 05 • THE SENSORY SOMMELIER
          </span>
          <h2 className="font-brutal text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-[var(--theme-text)]">
            YOUR BESPOKE <br />
            <span className="font-display italic text-amber-600 dark:text-[var(--theme-butter)] lowercase font-normal">
              pastry prescription.
            </span>
          </h2>
        </div>

        <p className="text-sm sm:text-base text-[var(--theme-text-muted)] max-w-md font-sans leading-relaxed">
          Select your current London state of mind, desired tactile texture, and coffee ritual to calculate your exact culinary match.
        </p>
      </div>

      {/* Main Interactive Stage Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Interactive 3-Step Dial */}
        <div className="lg:col-span-6 bg-[var(--theme-surface)] rounded-[2.5rem] p-6 sm:p-8 border border-[var(--theme-border-strong)] shadow-xl space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--theme-tomato)]">
            <Compass className="w-4 h-4" /> STEP 01 — 03 CONFIGURATOR
          </div>

          {/* Selector 1: Mood */}
          <div className="space-y-2.5">
            <label className="text-xs font-mono font-bold text-[var(--theme-text)] uppercase block">
              1. Current London State of Mind
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'morning', label: 'Sunrise Market Rush' },
                { id: 'afternoon', label: '3 PM Sugar Cravings' },
                { id: 'comfort', label: 'Rainy Day Hearth Comfort' },
                { id: 'feast', label: 'Weekend Brunch Host' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setMood(item.id)}
                  className={`p-3 rounded-2xl text-xs font-mono transition-all text-left border cursor-pointer ${
                    mood === item.id
                      ? 'bg-[var(--theme-text)] text-[var(--theme-bg)] font-bold border-[var(--theme-text)] shadow-xs'
                      : 'bg-[var(--theme-bg-subtle)] text-[var(--theme-text-muted)] border-[var(--theme-border)] hover:bg-[var(--theme-surface)]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Selector 2: Desired Texture */}
          <div className="space-y-2.5">
            <label className="text-xs font-mono font-bold text-[var(--theme-text)] uppercase block">
              2. Desired Tactile Texture Profile
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'cream', label: 'Silk Custard Burst' },
                { id: 'crackle', label: 'Deep Crust Shatter' },
                { id: 'olive', label: 'Chewy Olive Oil Cloud' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setTexture(item.id)}
                  className={`p-3 rounded-2xl text-xs font-mono transition-all text-left border cursor-pointer ${
                    texture === item.id
                      ? 'bg-amber-500 text-white font-bold border-amber-500 shadow-xs'
                      : 'bg-[var(--theme-bg-subtle)] text-[var(--theme-text-muted)] border-[var(--theme-border)] hover:bg-[var(--theme-surface)]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Selector 3: Companion Beverage */}
          <div className="space-y-2.5">
            <label className="text-xs font-mono font-bold text-[var(--theme-text)] uppercase block">
              3. Companion Cup / Glass
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'espresso', label: 'Double Flat White' },
                { id: 'tea', label: 'English Breakfast Tea' },
                { id: 'coldbrew', label: 'Cold Brew Tonic' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setBeverage(item.id)}
                  className={`p-3 rounded-2xl text-xs font-mono transition-all text-left border cursor-pointer ${
                    beverage === item.id
                      ? 'bg-[var(--theme-tomato)] text-white font-bold border-[var(--theme-tomato)] shadow-xs'
                      : 'bg-[var(--theme-bg-subtle)] text-[var(--theme-text-muted)] border-[var(--theme-border)] hover:bg-[var(--theme-surface)]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic Calculated Match Card */}
          {result && (
            <div className="p-5 rounded-3xl bg-[var(--theme-bg-subtle)] border-2 border-amber-400/50 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[var(--theme-tomato)] font-bold">MATCH CALCULATED</span>
                <span className="text-[var(--theme-text-muted)]">{result.category}</span>
              </div>

              <h4 className="font-serif text-2xl font-bold text-[var(--theme-text)]">
                {result.title}
              </h4>

              <p className="text-xs text-[var(--theme-text-muted)] font-sans leading-relaxed">
                {result.description}
              </p>

              <div className="p-3 rounded-2xl bg-[var(--theme-surface)] text-xs font-mono text-[var(--theme-text)] flex items-center justify-between">
                <span className="text-[var(--theme-text-muted)]">Recommended Pairing:</span>
                <span className="font-bold text-amber-600 dark:text-amber-400">{result.beveragePairing}</span>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Tactile Baker's Flour Slate Canvas */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="font-bold text-[var(--theme-text)] flex items-center gap-1.5">
              <Wand2 className="w-4 h-4 text-amber-500" /> TACTILE FLOUR DUST SLATE
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={stampBakerMark}
                className="px-3 py-1.5 rounded-full bg-[var(--theme-bg-subtle)] hover:bg-[var(--theme-text)] hover:text-[var(--theme-bg)] transition-colors text-xs font-mono font-bold flex items-center gap-1 cursor-pointer border border-[var(--theme-border)]"
              >
                <Stamp className="w-3.5 h-3.5 text-amber-500" />
                <span>Stamp Mark</span>
              </button>
              <button
                onClick={initFlourCanvas}
                className="px-3 py-1.5 rounded-full bg-[var(--theme-bg-subtle)] hover:bg-[var(--theme-text)] hover:text-[var(--theme-bg)] transition-colors text-xs font-mono font-bold flex items-center gap-1 cursor-pointer border border-[var(--theme-border)]"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Fresh Flour</span>
              </button>
            </div>
          </div>

          <div className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden border-2 border-[var(--theme-border-strong)] shadow-2xl bg-stone-950">
            <canvas
              ref={canvasRef}
              width={500}
              height={380}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className="w-full h-full object-cover cursor-crosshair touch-none"
            />

            <div className="absolute bottom-4 left-4 right-4 pointer-events-none flex items-center justify-between text-xs font-mono text-stone-400 bg-black/60 backdrop-blur-md p-3 rounded-2xl border border-white/10">
              <span>Drag cursor to sift stoneground flour</span>
              <span className="text-[var(--theme-butter)]">100% ORGANIC COTSWOLD</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
