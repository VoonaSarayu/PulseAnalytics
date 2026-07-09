import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, ArrowRight, Search, Send } from 'lucide-react';
import BackgroundVideo from './BackgroundVideo';

interface HeroSectionProps {
  onStartFree: () => void;
}

export default function HeroSection({ onStartFree }: HeroSectionProps) {
  const [askVal, setAskVal] = useState('');

  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (askVal.trim()) {
      onStartFree();
    }
  };
  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-between pt-36 pb-12 px-4 md:px-8 overflow-hidden z-10 select-none">
      
      {/* 1. Swirling space galaxy vortex background layer */}
      <BackgroundVideo />

      {/* 2. Top centered copy block */}
      <div className="max-w-4xl w-full flex flex-col items-center text-center gap-6 md:gap-8 z-10 select-none mt-12">
        
        {/* Minimal eyebrow */}
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.5 }}
          className="text-xs uppercase tracking-[0.3em] font-semibold text-neutral-400"
        >
          AI-Powered Business Intelligence
        </motion.span>

        {/* Large white serif Heading (Instrument Serif) */}
        <h1 className="font-instrument text-5xl sm:text-6xl md:text-8xl font-normal tracking-tight text-white leading-[1.05] max-w-4xl italic">
          <span className="block overflow-hidden py-1">
            <motion.span
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.7 }}
              className="inline-block font-normal not-italic text-white"
            >
              Transform Business Data
            </motion.span>
          </span>
          <span className="block overflow-hidden py-1">
            <motion.span
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.9 }}
              className="inline-block font-normal text-white"
            >
              Into Intelligent Decisions
            </motion.span>
          </span>
        </h1>

        {/* Small focused description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 1.1 }}
          className="text-neutral-400 font-sans text-xs sm:text-sm md:text-base leading-relaxed max-w-[600px]"
        >
          Transform raw business data into intelligent decisions with real-time analytics, AI forecasting, anomaly detection and natural-language insights.
        </motion.p>

        {/* Centered Pill Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 1.3 }}
          className="flex justify-center gap-4 w-full"
        >
          <button onClick={onStartFree} className="px-7 py-3 rounded-full bg-white text-slate-950 font-bold text-xs tracking-wide uppercase shadow-2xl hover:scale-105 transition-transform duration-300 cursor-pointer">
            <span className="flex items-center gap-1.5 font-bold">
              Start Free <ArrowRight className="w-3.5 h-3.5 text-slate-950" />
            </span>
          </button>

          <button
            onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-7 py-3 rounded-full bg-transparent border border-white/20 text-white hover:text-white font-bold text-xs tracking-wide uppercase transition-all duration-300 hover:bg-white/5 hover:border-white/40 hover:scale-105 cursor-pointer"
          >
            <span className="flex items-center gap-1.5 font-bold">
              <Play className="w-3.5 h-3.5 text-[#45C7FF]" /> Watch Demo
            </span>
          </button>
        </motion.div>

        {/* MINIMAL GLASS UI PANEL (UNDER BUTTONS) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 1.5 }}
          className="w-full max-w-[480px] mt-6 glass-panel border-white/6 p-5 rounded-[22px] shadow-2xl backdrop-blur-2xl text-left"
        >
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
              <span>Ask Pulse AI</span>
              <span className="text-[#6C7CFF]">Active</span>
            </div>

            <form onSubmit={handleAskSubmit} className="relative">
              <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Ask anything about your business..."
                value={askVal}
                onChange={(e) => setAskVal(e.target.value)}
                className="w-full pl-10 pr-12 py-3 bg-white/3 border border-white/5 rounded-xl text-[11px] placeholder:text-neutral-600 focus:outline-none text-white font-sans"
              />
              <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-[#6C7CFF]/15 border border-[#6C7CFF]/30 rounded-lg text-white cursor-pointer hover:bg-[#6C7CFF]/25 transition-colors">
                <Send className="w-3.5 h-3.5 text-[#6C7CFF]" />
              </button>
            </form>

            {/* Micro KPIs inside */}
            <div className="grid grid-cols-3 gap-2 border-t border-white/5 pt-3 mt-1 text-center">
              <div>
                <span className="text-[8px] font-bold text-neutral-500 uppercase tracking-wider block">Revenue</span>
                <span className="text-xs font-semibold text-white mt-0.5 block">$248k</span>
              </div>
              <div>
                <span className="text-[8px] font-bold text-neutral-500 uppercase tracking-wider block">Forecast</span>
                <span className="text-xs font-semibold text-[#30D158] mt-0.5 block">+24%</span>
              </div>
              <div>
                <span className="text-[8px] font-bold text-neutral-500 uppercase tracking-wider block">Confidence</span>
                <span className="text-xs font-semibold text-[#45C7FF] mt-0.5 block">96%</span>
              </div>
            </div>
          </div>
        </motion.div>

      </div>

      {/* 3. Centered Scroll indicator at the bottom */}
      <div className="flex flex-col items-center gap-1.5 z-10 pointer-events-none select-none text-[8px] font-bold tracking-[0.4em] text-neutral-500 uppercase">
        <span>Scroll</span>
        <div className="w-px h-6 bg-white/20 mt-1" />
      </div>

    </section>
  );
}
