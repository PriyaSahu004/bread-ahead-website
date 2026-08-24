import React, { useState } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { Sparkles, Mail, CheckCircle2, ArrowRight, Heart } from 'lucide-react';

export const FinalCTA: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.8 },
      colors: ['#E08920', '#D44E28', '#F5D04C', '#FAF4ED'],
    });
  };

  return (
    <section
      id="final-cta-section"
      className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[var(--theme-border)] text-center relative overflow-hidden"
    >
      {/* Background Warmth Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-amber-400/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-3xl mx-auto space-y-8">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-mono font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
          <Sparkles className="w-3.5 h-3.5" /> BREAD AHEAD × LONDON
        </span>

        <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl font-normal tracking-tight text-[var(--theme-text)] leading-[1.05] text-balance">
          Make Room for <br />
          <span className="italic font-display text-amber-600 dark:text-amber-400">
            Everyday Joy.
          </span>
        </h2>

        <p className="text-base sm:text-lg text-[var(--theme-text-muted)] max-w-xl mx-auto font-normal leading-relaxed text-balance">
          Whether it’s breaking warm sourdough around the dinner table or learning to laminate 27 layers of butter in our academy—joy is always freshly baked.
        </p>

        {/* Newsletter Subscription Form */}
        <div className="max-w-md mx-auto pt-2">
          {!subscribed ? (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
              <input
                id="newsletter-email-input"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email for the Daily Crumb..."
                className="flex-1 px-5 py-3.5 rounded-full bg-[var(--theme-surface)] border border-[var(--theme-border)] text-sm text-[var(--theme-text)] placeholder-[var(--theme-text-muted)] focus:outline-none focus:border-amber-500 shadow-xs"
              />
              <button
                id="newsletter-submit-btn"
                type="submit"
                className="px-6 py-3.5 rounded-full bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm transition-transform hover:scale-105 active:scale-95 shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Join Dispatches</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-sm font-semibold flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>Welcome to The Daily Crumb! Fresh bakery stories arriving soon.</span>
            </motion.div>
          )}
          <span className="text-[11px] text-[var(--theme-text-muted)] mt-2 block">
            No spam. Only warm sourdough recipes, secret doughnut drops, and masterclass dates.
          </span>
        </div>

        {/* Quick Footer Badges */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-8 border-t border-[var(--theme-border)] text-xs text-[var(--theme-text-muted)]">
          <span className="flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5 text-amber-500" /> Hand-Crafted in London
          </span>
          <span>•</span>
          <span>Borough Market Flagship</span>
          <span>•</span>
          <span>Zero Artificial Preservatives</span>
        </div>
      </div>
    </section>
  );
};
