import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Moon, Menu, X, Flame, Sparkles, GraduationCap, MapPin, Compass } from 'lucide-react';

interface NavbarProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ theme, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [londonTime, setLondonTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Europe/London',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      setLondonTime(new Intl.DateTimeFormat('en-GB', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: '01. Manifesto', href: '#hero-section' },
    { label: '02. Joy Anatomy', href: '#joy-deconstruction' },
    { label: '03. Pastry Museum', href: '#exhibition' },
    { label: '04. Acoustic Hearth', href: '#acoustic-hearth' },
    { label: '05. Sommelier', href: '#matchmaker' },
    { label: '06. Baking Academy', href: '#baking-school' },
    { label: '07. London Sanctuaries', href: '#london-locations' },
  ];

  return (
    <>
      <header
        id="main-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'py-2.5 backdrop-blur-xl bg-[var(--theme-bg)]/85 border-b border-[var(--theme-border)] shadow-xs'
            : 'py-4 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Brand Identity Lockup */}
          <a
            id="brand-logo-link"
            href="#"
            className="group flex items-center gap-3 focus:outline-none cursor-pointer"
          >
            <div className="w-10 h-10 rounded-2xl bg-[var(--theme-text)] text-[var(--theme-bg)] flex items-center justify-center font-brutal font-black text-sm shadow-md group-hover:scale-105 group-hover:bg-[var(--theme-tomato)] group-hover:text-white transition-all duration-300">
              BA
            </div>
            <div className="flex flex-col text-left">
              <span className="font-brutal font-black tracking-tight text-sm sm:text-base leading-none text-[var(--theme-text)]">
                BREAD AHEAD
              </span>
              <span className="text-[10px] font-mono tracking-widest uppercase text-[var(--theme-tomato)] font-bold mt-0.5">
                × JOYFUL • LDN
              </span>
            </div>
          </a>

          {/* Desktop Kinetic Navigation */}
          <nav id="desktop-nav" className="hidden xl:flex items-center gap-1 bg-[var(--theme-surface)]/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[var(--theme-border)] shadow-xs">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-1 text-xs font-mono text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] rounded-full hover:bg-[var(--theme-bg-subtle)] transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Tools & Mode Switches */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Live London Clock & Oven Meter */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--theme-bg-subtle)] border border-[var(--theme-border)] text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
              <span className="font-bold text-[var(--theme-text)]">{londonTime}</span>
              <span className="text-[var(--theme-text-muted)] text-[10px] hidden md:inline">260°C HEARTH</span>
            </div>

            {/* Dark / Light Theme Toggle */}
            <button
              id="theme-toggle-btn"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to Flour Cream Light Mode' : 'Switch to Espresso Hearth Night Mode'}
              className="p-2.5 rounded-full bg-[var(--theme-bg-subtle)] border border-[var(--theme-border)] text-[var(--theme-text)] hover:text-amber-500 hover:scale-105 transition-all duration-200 cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[var(--theme-butter)] animate-spin-slow" />
              ) : (
                <Moon className="w-4 h-4 text-stone-800" />
              )}
            </button>

            {/* Primary Action Button */}
            <a
              id="cta-book-header"
              href="#baking-school"
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono font-bold rounded-full bg-[var(--theme-text)] text-[var(--theme-bg)] hover:bg-[var(--theme-tomato)] hover:text-white transition-all duration-200 shadow-xs cursor-pointer"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Book Bench</span>
            </a>

            {/* Mobile Hamburger Menu Button */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl bg-[var(--theme-bg-subtle)] border border-[var(--theme-border)] text-[var(--theme-text)]"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[62px] z-30 xl:hidden bg-[var(--theme-surface)] border-b border-[var(--theme-border-strong)] shadow-2xl px-6 py-6"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--theme-border)] text-xs font-mono text-[var(--theme-text-muted)]">
                <span className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-amber-500" /> Southwark Cathedral Ovens Active
                </span>
                <span>{londonTime} LDN</span>
              </div>
              
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 text-base font-mono font-bold text-[var(--theme-text)] hover:text-[var(--theme-tomato)] transition-colors"
                >
                  {link.label}
                </a>
              ))}

              <div className="pt-4 flex flex-col gap-2">
                <a
                  href="#baking-school"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3.5 text-center rounded-2xl bg-[var(--theme-text)] text-[var(--theme-bg)] font-mono font-bold text-xs uppercase transition-colors"
                >
                  Reserve Baking Academy Bench (£110+)
                </a>
                <a
                  href="#london-locations"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3.5 text-center rounded-2xl bg-[var(--theme-bg-subtle)] text-[var(--theme-text)] font-mono font-bold text-xs uppercase transition-colors border border-[var(--theme-border)]"
                >
                  Locate Borough Market Bakery
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
