import React from 'react';
import { Heart, MapPin, Phone, Mail, Instagram, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--theme-surface)] border-t border-[var(--theme-border)] text-[var(--theme-text)] pt-16 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-[var(--theme-border)]">
        
        {/* Brand & London Lockup */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-500 text-white flex items-center justify-center font-serif font-bold text-lg shadow-sm">
              BA
            </div>
            <div>
              <span className="font-serif font-bold text-lg tracking-tight block">
                BREAD AHEAD
              </span>
              <span className="text-xs uppercase tracking-widest text-[var(--theme-text-muted)] font-medium">
                London Bakery & School
              </span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[var(--theme-text-muted)] leading-relaxed">
            Founded in 2013 by Justin Gellatly and Matt Jones under the railway arches of Borough Market. Dedicated to the craft of wild sourdough, unhurried fermentation, and teaching London to bake.
          </p>

          <div className="text-xs text-[var(--theme-text-muted)] space-y-1">
            <p>Cathedral Street, Borough Market, London SE1 9DE</p>
            <p>bakers@breadahead.com • +44 (0)20 7407 7888</p>
          </div>
        </div>

        {/* Column 2: Navigation Links */}
        <div className="lg:col-span-3 space-y-3">
          <span className="font-mono text-xs uppercase tracking-wider text-amber-600 dark:text-amber-400 font-bold block">
            THE CRAFT
          </span>
          <ul className="space-y-2 text-xs sm:text-sm text-[var(--theme-text-muted)]">
            <li>
              <a href="#doughnut-anatomy" className="hover:text-amber-500 transition-colors">
                Iconic Filled Doughnuts
              </a>
            </li>
            <li>
              <a href="#sourdough-craft" className="hover:text-amber-500 transition-colors">
                The 36h Borough Sourdough
              </a>
            </li>
            <li>
              <a href="#origin-story" className="hover:text-amber-500 transition-colors">
                4:30 AM Morning Ritual
              </a>
            </li>
            <li>
              <a href="#joy-playground" className="hover:text-amber-500 transition-colors">
                Bakery Sommelier Matchmaker
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Baking Academy */}
        <div className="lg:col-span-3 space-y-3">
          <span className="font-mono text-xs uppercase tracking-wider text-amber-600 dark:text-amber-400 font-bold block">
            BAKING SCHOOL
          </span>
          <ul className="space-y-2 text-xs sm:text-sm text-[var(--theme-text-muted)]">
            <li>
              <a href="#baking-school" className="hover:text-amber-500 transition-colors">
                Sourdough Revolution
              </a>
            </li>
            <li>
              <a href="#baking-school" className="hover:text-amber-500 transition-colors">
                The Doughnut Workshop
              </a>
            </li>
            <li>
              <a href="#baking-school" className="hover:text-amber-500 transition-colors">
                French Viennoiserie & Croissant
              </a>
            </li>
            <li>
              <a href="#baking-school" className="hover:text-amber-500 transition-colors">
                Private Bench Bookings & Gifts
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Locations & Back to Top */}
        <div className="lg:col-span-2 space-y-3">
          <span className="font-mono text-xs uppercase tracking-wider text-amber-600 dark:text-amber-400 font-bold block">
            BAKERIES
          </span>
          <ul className="space-y-2 text-xs sm:text-sm text-[var(--theme-text-muted)]">
            <li>Borough Market SE1</li>
            <li>Wembley Park HA9</li>
            <li>Chelsea King’s Rd SW3</li>
            <li>Soho Beak St W1F</li>
          </ul>

          <div className="pt-2">
            <button
              onClick={scrollToTop}
              className="p-3 rounded-full bg-[var(--theme-bg-subtle)] hover:bg-amber-500 hover:text-white border border-[var(--theme-border)] text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer"
              title="Return to Top"
            >
              <ArrowUp className="w-4 h-4" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Joy Tagline */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--theme-text-muted)]">
        <p>© {new Date().getFullYear()} Bread Ahead London Ltd. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Crafted with wild yeast, heat, and <Heart className="w-3.5 h-3.5 text-amber-500 fill-current" /> in London.
        </p>
      </div>
    </footer>
  );
};
