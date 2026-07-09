import { motion } from 'framer-motion';
import { Zap, ShieldCheck, BrainCircuit } from 'lucide-react';

const WHY_CARDS = [
  {
    title: 'Lightning Fast',
    description: 'Processes millions of business events instantly. Query billions of cells without locking tables.',
    icon: Zap,
    gradient: 'from-[#6C7CFF]/15 to-transparent',
    iconColor: 'text-[#6C7CFF]',
    glowColor: 'group-hover:shadow-[0_0_40px_rgba(108,124,255,0.2)]',
  },
  {
    title: 'Enterprise Ready',
    description: 'Designed from day one for modern scale. SSO parameters, SOC2 protocols, and isolated virtual connections.',
    icon: ShieldCheck,
    gradient: 'from-[#30D158]/15 to-transparent',
    iconColor: 'text-[#30D158]',
    glowColor: 'group-hover:shadow-[0_0_40px_rgba(48,209,88,0.2)]',
  },
  {
    title: 'AI First',
    description: 'Intelligent alerts are embedded directly into your metrics, warning you of anomalies before they occur.',
    icon: BrainCircuit,
    gradient: 'from-[#45C7FF]/15 to-transparent',
    iconColor: 'text-[#45C7FF]',
    glowColor: 'group-hover:shadow-[0_0_40px_rgba(69,199,255,0.2)]',
  },
];

export default function WhyPulse() {
  return (
    <section id="why-pulse" className="relative w-full py-24 md:py-32 px-4 md:px-8 bg-[#05070B] overflow-hidden z-10">
      
      {/* Background Glow */}
      <div className="absolute bottom-[10%] left-[10%] w-[600px] h-[500px] bg-glow-primary pointer-events-none opacity-20" />

      <div className="max-w-7xl mx-auto flex flex-col gap-16 items-center">
        
        {/* Title */}
        <div className="text-center flex flex-col gap-4 max-w-xl select-none">
          <span className="text-xs font-semibold tracking-[0.25em] text-[#30D158] uppercase">
            Built Different
          </span>
          <h2 className="font-instrument text-4xl sm:text-5xl md:text-6xl font-normal text-white leading-tight">
            Why companies love <br />PulseAnalytics.
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            We deliver state-of-the-art analytical tools with absolute stability and intelligence.
          </p>
        </div>

        {/* 3 Columns Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-8">
          {WHY_CARDS.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, scale: 1.02 }}
                className={`glass-card border-white/8 p-8 md:p-10 flex flex-col gap-6 relative overflow-hidden group cursor-pointer ${card.glowColor}`}
              >
                {/* Background Card Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-b ${card.gradient} opacity-20 group-hover:opacity-40 transition-opacity duration-500`} />
                
                {/* Icon Container */}
                <div className="relative w-14 h-14 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:border-white/20 transition-all select-none">
                  {/* Floating effect */}
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut', delay: index * 0.2 }}
                  >
                    <Icon className={`w-7 h-7 ${card.iconColor}`} />
                  </motion.div>
                </div>

                {/* Text Description */}
                <div className="flex flex-col gap-3">
                  <h3 className="text-lg font-semibold text-white tracking-wide">
                    {card.title}
                  </h3>
                  <p className="text-neutral-400 text-xs sm:text-sm font-light leading-relaxed">
                    {card.description}
                  </p>
                </div>

                {/* Subtle highlight ring line */}
                <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#6C7CFF]/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </motion.div>
            );
          })}
        </div>

      </div>

    </section>
  );
}
