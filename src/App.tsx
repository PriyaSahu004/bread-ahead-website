/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { JoyDeconstruction } from './components/JoyDeconstruction';
import { DigitalFoodExhibition } from './components/DigitalFoodExhibition';
import { AcousticHearth } from './components/AcousticHearth';
import { SensoryMatchmaker } from './components/SensoryMatchmaker';
import { BakingSchool } from './components/BakingSchool';
import { LondonLocations } from './components/LondonLocations';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { FlourParticleCanvas } from './components/FlourParticleCanvas';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('breadahead_theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('breadahead_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="relative min-h-screen bg-[var(--theme-bg)] text-[var(--theme-text)] transition-colors duration-500 overflow-x-hidden bakery-grain selection:bg-amber-400 selection:text-stone-900">
      {/* Background Interactive Flour Dust Canvas */}
      <FlourParticleCanvas />

      {/* Main Top Header */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* Main Experimental Narrative Scroll Content */}
      <main className="relative z-10">
        {/* 01 WOW: Kinetic Typographic Poster Hero */}
        <Hero />

        {/* 02 WOW: The Typographic Anatomy of Joy (J-O-Y-F-U-L Macro Lenses) */}
        <JoyDeconstruction />

        {/* 03 WOW: Digital Food Exhibition (Pastry as Sculptural Art) */}
        <DigitalFoodExhibition />

        {/* 04 WOW: The Acoustic Hearth & Real-Time Frequency Oscilloscope */}
        <AcousticHearth />

        {/* 05 WOW: Sensory Sommelier Matchmaker & Tactile Flour Slate */}
        <SensoryMatchmaker />

        {/* 06 Chapter: Baking Academy Bench Reservations */}
        <BakingSchool />

        {/* 07 Chapter: Four London Sanctuaries & Live Radar */}
        <LondonLocations />

        {/* 08 Chapter: Final Dispatches & The Daily Crumb */}
        <FinalCTA />
      </main>

      {/* Editorial Footer */}
      <Footer />
    </div>
  );
}
