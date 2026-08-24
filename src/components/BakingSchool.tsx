import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { MASTERCLASSES } from '../data/bakeryData';
import { Masterclass } from '../types';
import { GraduationCap, Clock, MapPin, CheckCircle, Sparkles, X, Calendar, Users, Ticket, ArrowRight } from 'lucide-react';

export const BakingSchool: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeBookingClass, setActiveBookingClass] = useState<Masterclass | null>(null);
  const [guestCount, setGuestCount] = useState<number>(1);
  const [bookingConfirmed, setBookingConfirmed] = useState<boolean>(false);

  const categories = ['All', 'Sourdough', 'Doughnuts', 'Viennoiserie', 'Italian'];

  const filteredClasses = selectedCategory === 'All'
    ? MASTERCLASSES
    : MASTERCLASSES.filter((c) => c.category === selectedCategory);

  const handleConfirmBooking = () => {
    setBookingConfirmed(true);
    confetti({
      particleCount: 50,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#E08920', '#D9532F', '#F5D04C', '#FAF4ED'],
    });
  };

  const handleCloseBooking = () => {
    setActiveBookingClass(null);
    setBookingConfirmed(false);
    setGuestCount(1);
  };

  return (
    <section
      id="baking-school"
      className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[var(--theme-border)] relative"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold block mb-2">
            CHAPTER 04 • BAKING SCHOOL & COMMUNITY
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[var(--theme-text)]">
            The Joy of Getting your <br />
            <span className="italic font-display text-amber-600 dark:text-amber-400">
              Hands in the Flour.
            </span>
          </h2>
        </div>
        <p className="text-sm sm:text-base text-[var(--theme-text-muted)] max-w-md font-normal leading-relaxed">
          Over 50,000 students have learned at our Borough Market and Wembley benches. No secrets, no jargon—just pure baking joy passed from our master bakers to you.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
              selectedCategory === cat
                ? 'bg-amber-500 text-white shadow-xs'
                : 'bg-[var(--theme-surface)] text-[var(--theme-text-muted)] border border-[var(--theme-border)] hover:bg-[var(--theme-bg-subtle)]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masterclass Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredClasses.map((item) => (
          <div
            key={item.id}
            className="bg-[var(--theme-surface)] rounded-3xl overflow-hidden border border-[var(--theme-border)] hover:border-amber-500/50 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group"
          >
            {/* Class Image Header */}
            <div className="relative aspect-[16/9] overflow-hidden bg-stone-100 dark:bg-stone-900">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />

              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-semibold">
                  {item.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-amber-500 text-white text-xs font-semibold">
                  {item.level}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-xs font-mono text-amber-300 block mb-1">
                  Next: {item.nextAvailableDate}
                </span>
                <h3 className="font-serif font-bold text-xl sm:text-2xl leading-tight">
                  {item.title}
                </h3>
              </div>
            </div>

            {/* Class Content Body */}
            <div className="p-6 sm:p-8 flex flex-col justify-between flex-1 gap-6">
              <div className="space-y-4">
                <p className="text-sm font-medium text-[var(--theme-text-muted)] italic">
                  “{item.subtitle}”
                </p>

                <div className="grid grid-cols-2 gap-2 text-xs text-[var(--theme-text-muted)] py-2 border-y border-[var(--theme-border)]">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-500" /> {item.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-500" /> {item.location}
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--theme-text)] block">
                    Key Techniques Learned:
                  </span>
                  <ul className="space-y-1.5">
                    {item.skillsLearned.map((skill, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-[var(--theme-text-muted)]">
                        <CheckCircle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-3.5 rounded-2xl bg-[var(--theme-bg-subtle)] text-xs">
                  <span className="font-bold text-[var(--theme-text)]">Take Home Basket: </span>
                  <span className="text-[var(--theme-text-muted)]">{item.takeHome}</span>
                </div>
              </div>

              {/* Price & Booking Button */}
              <div className="flex items-center justify-between pt-4 border-t border-[var(--theme-border)]">
                <div>
                  <span className="text-[11px] uppercase text-[var(--theme-text-muted)] block">
                    Per Baker
                  </span>
                  <span className="font-serif text-2xl font-bold text-[var(--theme-text)]">
                    {item.price}
                  </span>
                </div>

                <button
                  id={`btn-book-${item.id}`}
                  onClick={() => setActiveBookingClass(item)}
                  className="px-5 py-2.5 rounded-full bg-[var(--theme-text)] text-[var(--theme-bg)] hover:bg-amber-600 hover:text-white font-semibold text-xs transition-all shadow-xs hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-1.5"
                >
                  <span>Book a Bench</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Booking Modal / Pass Generator */}
      <AnimatePresence>
        {activeBookingClass && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[var(--theme-surface)] w-full max-w-lg rounded-3xl p-6 sm:p-8 border border-[var(--theme-border-strong)] shadow-2xl relative max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={handleCloseBooking}
                className="absolute top-5 right-5 p-2 rounded-full bg-[var(--theme-bg-subtle)] text-[var(--theme-text)] hover:bg-amber-500 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {!bookingConfirmed ? (
                <div className="space-y-6">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-amber-600 dark:text-amber-400 font-bold block mb-1">
                      BREAD AHEAD BAKING ACADEMY
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--theme-text)]">
                      {activeBookingClass.title}
                    </h3>
                    <p className="text-xs text-[var(--theme-text-muted)] mt-1">
                      {activeBookingClass.duration} • {activeBookingClass.location}
                    </p>
                  </div>

                  {/* Guest selector */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-[var(--theme-text)]">
                      Number of Benches:
                    </label>
                    <div className="flex items-center gap-3">
                      {[1, 2, 3, 4].map((num) => (
                        <button
                          key={num}
                          onClick={() => setGuestCount(num)}
                          className={`w-11 h-11 rounded-xl text-sm font-bold border transition-all ${
                            guestCount === num
                              ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                              : 'bg-[var(--theme-bg-subtle)] text-[var(--theme-text)] border-[var(--theme-border)]'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Date Preview */}
                  <div className="p-4 rounded-2xl bg-[var(--theme-bg-subtle)] border border-[var(--theme-border)] flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-amber-500" />
                      <span className="font-medium text-[var(--theme-text)]">
                        {activeBookingClass.nextAvailableDate}
                      </span>
                    </div>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                      4 Benches Remaining
                    </span>
                  </div>

                  {/* Total Calculation */}
                  <div className="pt-4 border-t border-[var(--theme-border)] flex items-center justify-between">
                    <div>
                      <span className="text-xs text-[var(--theme-text-muted)] block">Total Investment</span>
                      <span className="font-serif text-3xl font-bold text-[var(--theme-text)]">
                        £{parseInt(activeBookingClass.price.replace('£', '')) * guestCount}
                      </span>
                    </div>

                    <button
                      id="btn-confirm-bench"
                      onClick={handleConfirmBooking}
                      className="px-6 py-3.5 rounded-full bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-md transition-transform hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Reserve Bench</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* Joyful Confirmed Student Pass */
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6 space-y-6"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                    <Ticket className="w-8 h-8" />
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl font-bold text-[var(--theme-text)]">
                      Your Bench is Ready!
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--theme-text-muted)] mt-1.5 max-w-sm mx-auto">
                      We have reserved {guestCount} baker’s station for you at {activeBookingClass.location}. Prepare to get covered in flour!
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-left text-xs space-y-1">
                    <div className="font-mono text-amber-700 dark:text-amber-300 font-bold uppercase">
                      Pass Ref: #BA-{Math.floor(100000 + Math.random() * 900000)}
                    </div>
                    <div className="text-[var(--theme-text)] font-semibold">{activeBookingClass.title}</div>
                    <div className="text-[var(--theme-text-muted)]">{activeBookingClass.nextAvailableDate}</div>
                  </div>

                  <button
                    onClick={handleCloseBooking}
                    className="w-full py-3 rounded-full bg-[var(--theme-text)] text-[var(--theme-bg)] font-bold text-xs hover:bg-amber-600 hover:text-white transition-colors"
                  >
                    Done & Return to Story
                  </button>
                </motion.div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
