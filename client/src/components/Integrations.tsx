import { motion } from 'framer-motion';
import { Network } from 'lucide-react';

const INTEGRATIONS = [
  { name: 'Stripe', glow: 'rgba(99, 91, 255, 0.35)', x: '-15%', y: '-35%', speed: 3.5 },
  { name: 'Shopify', glow: 'rgba(149, 191, 71, 0.3)', x: '25%', y: '-40%', speed: 4.2 },
  { name: 'Slack', glow: 'rgba(224, 30, 90, 0.3)', x: '-40%', y: '-10%', speed: 3.8 },
  { name: 'Salesforce', glow: 'rgba(0, 161, 224, 0.3)', x: '45%', y: '-15%', speed: 4.5 },
  { name: 'HubSpot', glow: 'rgba(255, 122, 89, 0.3)', x: '-30%', y: '25%', speed: 3.9 },
  { name: 'Notion', glow: 'rgba(255, 255, 255, 0.25)', x: '35%', y: '30%', speed: 4.1 },
  { name: 'Zapier', glow: 'rgba(255, 74, 0, 0.3)', x: '-10%', y: '45%', speed: 3.6 },
  { name: 'Snowflake', glow: 'rgba(41, 155, 219, 0.3)', x: '10%', y: '20%', speed: 4.4 },
  { name: 'Google Analytics', glow: 'rgba(244, 123, 32, 0.3)', x: '-5%', y: '-10%', speed: 4.0 },
  { name: 'Meta', glow: 'rgba(6, 104, 228, 0.3)', x: '-50%', y: '-45%', speed: 4.8 },
  { name: 'Power BI', glow: 'rgba(242, 197, 17, 0.3)', x: '50%', y: '-45%', speed: 4.3 },
  { name: 'BigQuery', glow: 'rgba(66, 133, 244, 0.3)', x: '50%', y: '40%', speed: 3.7 },
];

export default function Integrations() {
  return (
    <section id="integrations" className="relative w-full py-24 md:py-32 px-4 md:px-8 bg-[#05070B] overflow-hidden z-10">
      
      {/* Radial Background */}
      <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-glow-secondary pointer-events-none opacity-30" />

      <div className="max-w-7xl mx-auto flex flex-col gap-16 items-center text-center">
        
        {/* Heading */}
        <div className="flex flex-col gap-4 max-w-xl select-none">
          <span className="text-xs font-semibold tracking-[0.25em] text-[#6C7CFF]/90 uppercase">
            Data Sync
          </span>
          <h2 className="font-instrument text-4xl sm:text-5xl md:text-6xl font-normal text-white leading-tight">
            Connect everything.
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            PulseAnalytics works with your favorite databases, platforms, and API tools out-of-the-box.
          </p>
        </div>

        {/* Floating Logo Cloud Area */}
        <div className="w-full relative h-[450px] md:h-[550px] flex items-center justify-center border border-white/5 bg-slate-950/15 rounded-[40px] shadow-2xl backdrop-blur-md overflow-hidden">
          
          {/* Animated background network grids */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
            <div className="w-[300px] h-[300px] rounded-full border border-[#6C7CFF] animate-ping" style={{ animationDuration: '6s' }} />
            <div className="w-[500px] h-[500px] rounded-full border border-[#45C7FF] animate-ping" style={{ animationDuration: '9s' }} />
          </div>

          {/* Central Logo Node */}
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            className="w-20 h-20 rounded-full bg-slate-900 border-2 border-[#6C7CFF]/40 shadow-[0_0_40px_rgba(108,124,255,0.4)] flex items-center justify-center z-20 relative select-none"
          >
            <Network className="w-8 h-8 text-[#6C7CFF]" />
            <span className="absolute -bottom-7 text-[10px] font-bold text-[#6C7CFF] uppercase tracking-widest">
              Hub
            </span>
          </motion.div>

          {/* Scattered Floating Logo Pills */}
          {INTEGRATIONS.map((logo, index) => (
            <motion.div
              key={logo.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              style={{
                position: 'absolute',
                left: `calc(50% + ${logo.x})`,
                top: `calc(50% + ${logo.y})`,
              }}
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 0.6,
                delay: index * 0.05,
                y: {
                  repeat: Infinity,
                  duration: logo.speed,
                  ease: 'easeInOut',
                  delay: index * 0.1,
                }
              }}
              className="z-10"
            >
              <motion.div
                whileHover={{
                  scale: 1.08,
                  rotate: Math.random() > 0.5 ? 2.5 : -2.5,
                  boxShadow: `0 0 25px ${logo.glow}`,
                  borderColor: 'rgba(255,255,255,0.2)',
                  backgroundColor: 'rgba(255,255,255,0.06)',
                }}
                className="px-4 py-2.5 rounded-full border border-white/6 bg-white/3 backdrop-blur-md flex items-center gap-2 cursor-pointer shadow-md select-none transition-all duration-300"
              >
                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: logo.glow }} />
                <span className="text-[11px] md:text-xs font-semibold tracking-wide text-neutral-300">
                  {logo.name}
                </span>
              </motion.div>
            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}
