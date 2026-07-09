import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

interface CtaProps {
  onStartFree: () => void;
}

export default function Cta({ onStartFree }: CtaProps) {
  return (
    <section className="relative min-h-[90vh] md:min-h-screen w-full flex items-center justify-center bg-[#05070B] overflow-hidden z-10">
      
      {/* Background ambient glowing spheres */}
      <div className="absolute top-[20%] left-[20%] w-[600px] h-[600px] bg-glow-primary pointer-events-none opacity-20" />
      <div className="absolute bottom-[20%] right-[20%] w-[600px] h-[600px] bg-glow-secondary pointer-events-none opacity-20" />

      {/* Floating particles noise layout */}
      <div className="absolute inset-0 grain-overlay opacity-[0.03] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 md:px-8 text-center flex flex-col items-center gap-8 relative z-10 select-none">
        
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2 bg-[#6C7CFF]/10 border border-[#6C7CFF]/20 px-3.5 py-1.5 rounded-full"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#6C7CFF] animate-pulse" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#6C7CFF]">
            Ready to grow?
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-instrument text-5xl sm:text-6xl md:text-8xl font-normal text-white leading-[1.05] tracking-tight max-w-4xl"
        >
          Make every decision <br />with confidence.
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-neutral-400 font-sans text-sm sm:text-base md:text-lg leading-relaxed max-w-xl"
        >
          Join thousands of businesses already using PulseAnalytics AI to transform their data operations into confident actionable insights.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4 w-full sm:w-auto mt-4"
        >
          {/* Start Free */}
          <button
            onClick={onStartFree}
            className="relative group px-8 py-4.5 rounded-2xl bg-gradient-to-r from-[#6C7CFF] to-[#45C7FF] text-white font-semibold text-sm tracking-wider uppercase transition-all duration-300 shadow-[0_0_25px_rgba(108,124,255,0.4)] hover:shadow-[0_0_40px_rgba(108,124,255,0.7)] hover:scale-[1.04] active:scale-95 cursor-pointer"
          >
            <span className="flex items-center gap-2">
              Start Free
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>

          {/* Book Demo */}
          <button
            onClick={onStartFree}
            className="relative group px-8 py-4.5 rounded-2xl bg-white/5 border border-white/8 text-slate-200 hover:text-white font-semibold text-sm tracking-wider uppercase transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:scale-[1.04] active:scale-95 cursor-pointer"
          >
            Book Demo
          </button>
        </motion.div>

      </div>

    </section>
  );
}
