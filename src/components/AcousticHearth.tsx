import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Volume2, VolumeX, Flame, Sparkles, Scissors, Radio, Activity } from 'lucide-react';

export const AcousticHearth: React.FC = () => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [scoreProgress, setScoreProgress] = useState(35);
  const [activeFrequency, setActiveFrequency] = useState('2,480 Hz (Ear Crackle)');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const animFrameRef = useRef<number | null>(null);

  // Synthesizer trigger for bakery acoustics
  const playCrustCrackle = () => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Generate burst of crackle noise + resonant filter
      const bufferSize = ctx.sampleRate * 0.4;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.2));
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = buffer;

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(2400 + Math.random() * 800, ctx.currentTime);
      bandpass.Q.setValueAtTime(4.0, ctx.currentTime);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.38);

      whiteNoise.connect(bandpass);
      bandpass.connect(gain);
      gain.connect(ctx.destination);

      whiteNoise.start();
    } catch {
      // Audio not supported in some restricted environments
    }
  };

  const toggleSound = () => {
    if (!isPlayingAudio) {
      playCrustCrackle();
      setIsPlayingAudio(true);
    } else {
      setIsPlayingAudio(false);
    }
  };

  // Oscilloscope Animation Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let step = 0;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const height = canvas.height;
      const mid = height / 2;

      ctx.lineWidth = 2.5;
      ctx.strokeStyle = isPlayingAudio ? '#FFE500' : '#E63715';
      ctx.beginPath();

      const waveIntensity = isPlayingAudio ? 24 : 8;
      for (let x = 0; x < width; x++) {
        const freq1 = Math.sin((x * 0.04) + step * 0.1);
        const freq2 = Math.cos((x * 0.08) - step * 0.05);
        const noise = (Math.random() - 0.5) * (isPlayingAudio ? 8 : 2);
        const y = mid + (freq1 * waveIntensity * 0.6) + (freq2 * waveIntensity * 0.4) + noise;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      step += 1;
      animFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlayingAudio]);

  const handleScoreChange = (val: number) => {
    setScoreProgress(val);
    playCrustCrackle();
    if (val < 30) setActiveFrequency('840 Hz (Dough Tension)');
    else if (val < 70) setActiveFrequency('2,480 Hz (Ear Crackle & Steam)');
    else setActiveFrequency('4,120 Hz (Blistered Crust Snap)');
  };

  return (
    <section
      id="acoustic-hearth"
      className="py-24 sm:py-36 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[var(--theme-border)] relative overflow-hidden"
    >
      {/* Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[var(--theme-tomato)] font-bold block mb-2">
            CHAPTER 04 • THE ACOUSTIC HEARTH
          </span>
          <h2 className="font-brutal text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-[var(--theme-text)]">
            THE CRUST <br />
            <span className="font-display italic text-amber-600 dark:text-[var(--theme-butter)] lowercase font-normal">
              sings at 260°c.
            </span>
          </h2>
        </div>

        <p className="text-sm sm:text-base text-[var(--theme-text-muted)] max-w-md font-sans leading-relaxed">
          Master bakers don’t just watch bread—they listen. The blistering of caramelizing starch produces a distinct acoustic frequency.
        </p>
      </div>

      {/* Main Interactive Oscilloscope & Scoring Console */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[var(--theme-surface)] rounded-[2.5rem] p-6 sm:p-10 border border-[var(--theme-border-strong)] shadow-xl relative">
        
        {/* Left Column: Live Audio Oscilloscope Canvas */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="flex items-center gap-2 text-[var(--theme-text)] font-bold">
              <Radio className="w-4 h-4 text-emerald-500 animate-pulse" />
              <span>HEARTH FREQUENCY ANALYZER</span>
            </span>
            <button
              onClick={toggleSound}
              className="px-4 py-1.5 rounded-full bg-[var(--theme-bg-subtle)] hover:bg-[var(--theme-text)] hover:text-[var(--theme-bg)] transition-colors text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer border border-[var(--theme-border)]"
            >
              {isPlayingAudio ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-amber-500" />
                  <span>Mute Acoustics</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5" />
                  <span>Listen to Hearth</span>
                </>
              )}
            </button>
          </div>

          {/* Oscilloscope Screen */}
          <div className="relative aspect-[16/8] sm:aspect-[16/7] rounded-3xl bg-stone-950 border-2 border-stone-800 p-4 flex flex-col justify-between overflow-hidden">
            <div className="flex items-center justify-between text-[11px] font-mono text-stone-400">
              <span>BAND: 20 Hz — 20,000 Hz</span>
              <span className="text-[var(--theme-butter)] font-bold">{activeFrequency}</span>
            </div>

            <canvas
              ref={canvasRef}
              width={600}
              height={180}
              className="w-full h-28 object-contain"
            />

            <div className="flex items-center justify-between text-[10px] font-mono text-stone-500 border-t border-stone-800/80 pt-2">
              <span>DECK TEMP: 260°C CONSTANT</span>
              <span>STEAM INJECTION: 0.8 BAR</span>
              <span className="text-emerald-400">CRACKLE ACTIVE</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-xs font-mono text-center">
            <div className="p-3 rounded-2xl bg-[var(--theme-bg-subtle)] border border-[var(--theme-border)]">
              <span className="text-[10px] text-[var(--theme-text-muted)] block">OVEN EXPANSION</span>
              <span className="font-bold text-[var(--theme-text)] text-sm">+38% EAR RISE</span>
            </div>
            <div className="p-3 rounded-2xl bg-[var(--theme-bg-subtle)] border border-[var(--theme-border)]">
              <span className="text-[10px] text-[var(--theme-text-muted)] block">STEAM CYCLE</span>
              <span className="font-bold text-[var(--theme-text)] text-sm">120 SECONDS</span>
            </div>
            <div className="p-3 rounded-2xl bg-[var(--theme-bg-subtle)] border border-[var(--theme-border)]">
              <span className="text-[10px] text-[var(--theme-text-muted)] block">AUDITORY SNAP</span>
              <span className="font-bold text-amber-600 dark:text-amber-400 text-sm">84.2 dB</span>
            </div>
          </div>
        </div>

        {/* Right Column: Virtual Baker's Lame Scoring Simulator */}
        <div className="lg:col-span-5 flex flex-col gap-6 p-6 rounded-3xl bg-[var(--theme-bg-subtle)] border border-[var(--theme-border)]">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--theme-tomato)]">
              <Scissors className="w-4 h-4" /> VIRTUAL LAME SCORING BENCH
            </div>
            <h3 className="font-serif text-2xl font-bold text-[var(--theme-text)]">
              Slash the Batard
            </h3>
            <p className="text-xs text-[var(--theme-text-muted)] font-sans leading-relaxed">
              Drag the baker’s blade across the proofed sourdough batard to score an aerodynamic steam release vent.
            </p>
          </div>

          {/* Interactive Lame Slider */}
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-mono font-bold">
              <span className="text-[var(--theme-text)]">Scoring Vent Depth:</span>
              <span className="text-[var(--theme-tomato)]">{scoreProgress}% ({Math.round(scoreProgress * 0.12)}mm cut)</span>
            </div>

            <input
              type="range"
              min="0"
              max="100"
              value={scoreProgress}
              onChange={(e) => handleScoreChange(Number(e.target.value))}
              className="w-full h-3 bg-[var(--theme-border-strong)] rounded-lg appearance-none cursor-pointer accent-[var(--theme-tomato)]"
            />

            <div className="flex justify-between text-[11px] font-mono text-[var(--theme-text-muted)]">
              <span>0% (Raw Dough)</span>
              <span>50% (Ideal 45° Ear)</span>
              <span>100% (Deep Hearth Vent)</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[var(--theme-surface)] border border-[var(--theme-border)] space-y-2 text-xs">
            <div className="flex items-center justify-between font-mono font-bold text-[var(--theme-text)]">
              <span>SCORE ARCHITECTURE:</span>
              <span className="text-emerald-600 dark:text-emerald-400">
                {scoreProgress >= 40 && scoreProgress <= 65 ? 'PERFECT 45° AERATION' : 'ADJUSTING VENT'}
              </span>
            </div>
            <p className="text-[11px] text-[var(--theme-text-muted)] font-sans">
              A precise single slash creates the legendary crisp “ear” that captures heat and releases caramelized malts.
            </p>
          </div>

          <button
            onClick={() => {
              playCrustCrackle();
              setScoreProgress(50);
            }}
            className="w-full py-3.5 rounded-full bg-[var(--theme-text)] hover:bg-[var(--theme-tomato)] text-[var(--theme-bg)] hover:text-white font-mono font-bold text-xs transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Apply Master Baker Slash</span>
          </button>
        </div>
      </div>
    </section>
  );
};
