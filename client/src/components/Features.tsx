import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, TrendingUp, UserCheck, Shield, FileSpreadsheet, Sparkles, Download, Calendar, ArrowRight } from 'lucide-react';

export default function Features() {
  const [realtimeData, setRealtimeData] = useState<number[]>([20, 35, 25, 45, 30, 55, 48, 62]);
  const [activeTab, setActiveTab] = useState<'PDF' | 'CSV' | 'XLS'>('PDF');

  // Simulate real-time updates for Card 1
  useEffect(() => {
    const timer = setInterval(() => {
      setRealtimeData((prev) => {
        const next = [...prev.slice(1)];
        const lastValue = prev[prev.length - 1];
        const change = (Math.random() - 0.5) * 15;
        const newValue = Math.max(15, Math.min(80, lastValue + change));
        next.push(newValue);
        return next;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Card Animation Config
  const cardVariants: any = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="features" className="relative w-full py-24 md:py-32 px-4 md:px-8 bg-[#05070B] overflow-hidden z-10">
      
      {/* Background Glows */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-glow-primary pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto flex flex-col gap-16 items-center">
        
        {/* Headers */}
        <div className="text-center flex flex-col items-center gap-4 max-w-2xl">
          <span className="text-xs font-semibold tracking-[0.25em] text-[#6C7CFF]/90 uppercase">
            Platform Features
          </span>
          <h2 className="font-instrument text-4xl sm:text-5xl md:text-6xl font-normal text-white leading-tight">
            Everything you need <br />to understand your business.
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed max-w-xl">
            PulseAnalytics combines AI, real-time monitoring and beautiful dashboards into one unified platform that helps every team make smarter decisions.
          </p>
        </div>

        {/* Bento Grid (12 Columns) */}
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Card 1: Real-Time Analytics (Large - md:col-span-8) */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            whileHover={{ scale: 1.02, y: -4 }}
            className="md:col-span-8 glass-card border-white/8 p-6 flex flex-col justify-between overflow-hidden relative group cursor-pointer"
          >
            <div className="absolute -inset-[500px] bg-gradient-to-tr from-transparent via-white/3 to-transparent rotate-45 pointer-events-none transition-transform duration-1000 group-hover:translate-x-[200px]" />
            
            <div className="flex justify-between items-start mb-6">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-[#6C7CFF]/10 flex items-center justify-center border border-[#6C7CFF]/20">
                    <Activity className="w-3.5 h-3.5 text-[#6C7CFF]" />
                  </div>
                  <span className="text-white text-base font-semibold">Real-Time Analytics</span>
                  <div className="flex items-center gap-1 bg-[#30D158]/10 border border-[#30D158]/20 rounded-full px-2 py-0.5 ml-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#30D158] animate-ping" />
                    <span className="text-[9px] font-bold text-[#30D158] uppercase tracking-wider">Live</span>
                  </div>
                </div>
                <p className="text-xs text-neutral-400">Dashboards updating every single second with stream processing.</p>
              </div>
              <span className="text-xs font-semibold text-[#6C7CFF] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                Learn More <ArrowRight className="w-3 h-3" />
              </span>
            </div>

            {/* Sparklines Area */}
            <div className="w-full h-40 mt-4 relative">
              <svg className="w-full h-full" viewBox="0 0 400 120" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="realtimeGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6C7CFF" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#6C7CFF" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                {/* Simulated line path based on state */}
                <path
                  d={`M ${realtimeData
                    .map((val, idx) => `${(idx * 400) / (realtimeData.length - 1)},${100 - val}`)
                    .join(' L ')}`}
                  fill="none"
                  stroke="url(#realtimeGradLine)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className="stroke-[#6C7CFF]"
                />
                <path
                  d={`M 0,120 L ${realtimeData
                    .map((val, idx) => `${(idx * 400) / (realtimeData.length - 1)},${100 - val}`)
                    .join(' L ')} L 400,120 Z`}
                  fill="url(#realtimeGrad)"
                />
                {/* Glowing Dot on last element */}
                <circle
                  cx={400}
                  cy={100 - realtimeData[realtimeData.length - 1]}
                  r="5"
                  fill="#45C7FF"
                  className="animate-pulse"
                />
              </svg>
              
              {/* Floating KPI Pills overlay */}
              <div className="absolute top-2 left-4 flex gap-4">
                <div className="glass-panel px-3 py-1.5 rounded-xl border-white/5 flex flex-col">
                  <span className="text-[9px] font-bold text-neutral-500 uppercase">Requests</span>
                  <span className="text-sm font-semibold text-white">4,812/s</span>
                </div>
                <div className="glass-panel px-3 py-1.5 rounded-xl border-white/5 flex flex-col">
                  <span className="text-[9px] font-bold text-neutral-500 uppercase">Latency</span>
                  <span className="text-sm font-semibold text-[#30D158]">18ms</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Revenue Intelligence (md:col-span-4) */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            whileHover={{ scale: 1.02, y: -4 }}
            className="md:col-span-4 glass-card border-white/8 p-6 flex flex-col justify-between overflow-hidden relative group cursor-pointer"
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-lg bg-[#45C7FF]/10 flex items-center justify-center border border-[#45C7FF]/20">
                  <TrendingUp className="w-3.5 h-3.5 text-[#45C7FF]" />
                </div>
                <span className="text-white text-base font-semibold">Revenue Intelligence</span>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed mb-4">
                Analyze monthly recurring revenue (MRR) and track AI-based growth forecasting.
              </p>
            </div>

            {/* Area Chart Forecast mockup */}
            <div className="w-full h-24 my-3">
              <svg className="w-full h-full" viewBox="0 0 150 60">
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#45C7FF" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#45C7FF" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                {/* Historical data */}
                <path d="M 0,50 L 30,42 L 60,45 L 90,30" fill="none" stroke="#45C7FF" strokeWidth="2" />
                {/* Forecast data dashed */}
                <path d="M 90,30 L 120,20 L 150,12" fill="none" stroke="#6C7CFF" strokeWidth="2" strokeDasharray="3,3" />
                <path d="M 0,60 L 0,50 L 30,42 L 60,45 L 90,30 L 120,20 L 150,12 L 150,60 Z" fill="url(#revGrad)" />
                {/* Forecast Point marker */}
                <circle cx="150" cy="12" r="3" fill="#30D158" />
              </svg>
            </div>

            <div className="flex justify-between items-center border-t border-white/5 pt-3 mt-2">
              <span className="text-[10px] text-neutral-500 uppercase tracking-wider font-bold">MRR Forecast</span>
              <span className="text-[#30D158] text-xs font-semibold flex items-center gap-0.5">
                +24.8% growth
              </span>
            </div>
          </motion.div>

          {/* Card 3: Customer Insights (md:col-span-4) */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            whileHover={{ scale: 1.02, y: -4 }}
            className="md:col-span-4 glass-card border-white/8 p-6 flex flex-col justify-between overflow-hidden relative group cursor-pointer"
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-lg bg-[#30D158]/10 flex items-center justify-center border border-[#30D158]/20">
                  <UserCheck className="w-3.5 h-3.5 text-[#30D158]" />
                </div>
                <span className="text-white text-base font-semibold">Customer Insights</span>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed mb-4">
                Automatic segmentation models showcasing churn risks and retention rates.
              </p>
            </div>

            {/* Circular Donut Representation */}
            <div className="flex justify-around items-center my-2 gap-4">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="16" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3.5" />
                  {/* Segment 1: Retention 78% */}
                  <circle
                    cx="18"
                    cy="18"
                    r="16"
                    fill="none"
                    stroke="#30D158"
                    strokeWidth="3.5"
                    strokeDasharray="78 100"
                    strokeLinecap="round"
                  />
                  {/* Segment 2: Risk */}
                  <circle
                    cx="18"
                    cy="18"
                    r="16"
                    fill="none"
                    stroke="#FF5A5F"
                    strokeWidth="3.5"
                    strokeDasharray="12 100"
                    strokeDashoffset="-78"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute text-xs text-white font-semibold">78%</span>
              </div>

              <div className="flex flex-col gap-1.5 text-xs">
                <div className="flex items-center gap-1.5 text-neutral-300">
                  <span className="w-2 h-2 rounded-full bg-[#30D158]" />
                  Active Segment
                </div>
                <div className="flex items-center gap-1.5 text-neutral-300">
                  <span className="w-2 h-2 rounded-full bg-[#FF5A5F]" />
                  Churn Risk (12%)
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center border-t border-white/5 pt-3 mt-2">
              <span className="text-[10px] text-neutral-500 uppercase tracking-wider font-bold">Retention Rate</span>
              <span className="text-[#30D158] text-xs font-semibold">+1.8% QoQ</span>
            </div>
          </motion.div>

          {/* Card 4: AI Predictions (md:col-span-4) */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            whileHover={{ scale: 1.02, y: -4 }}
            className="md:col-span-4 glass-card border-white/8 p-6 flex flex-col justify-between overflow-hidden relative group cursor-pointer"
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-lg bg-[#6C7CFF]/10 flex items-center justify-center border border-[#6C7CFF]/20">
                  <Sparkles className="w-3.5 h-3.5 text-[#6C7CFF]" />
                </div>
                <span className="text-white text-base font-semibold">AI Predictions</span>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed mb-4">
                Proactive intelligence warnings that trigger optimization actions automatically.
              </p>
            </div>

            {/* AI Assistant Chat mockup */}
            <div className="glass-panel border-white/5 p-3 rounded-2xl flex flex-col gap-2 font-mono text-[10px] text-slate-300 h-24 overflow-hidden select-none">
              <div className="flex items-center gap-1 text-[#6C7CFF]">
                <Sparkles className="w-3 h-3 animate-pulse" />
                <span>PULSE_AI:</span>
              </div>
              <div className="leading-normal">
                Revenue expected to increase <span className="text-[#30D158] font-bold">18%</span>.
                <br />
                Recommendation: Increase marketing spend in Asia.
                <span className="w-1.5 h-3 bg-white inline-block animate-blink ml-0.5" />
              </div>
            </div>

            <div className="flex justify-between items-center border-t border-white/5 pt-3 mt-2">
              <span className="text-[10px] text-neutral-500 uppercase tracking-wider font-bold">Confidence Score</span>
              <span className="text-slate-200 text-xs font-semibold">94.8%</span>
            </div>
          </motion.div>

          {/* Card 5: Custom Reports (md:col-span-4) */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            whileHover={{ scale: 1.02, y: -4 }}
            className="md:col-span-4 glass-card border-white/8 p-6 flex flex-col justify-between overflow-hidden relative group cursor-pointer"
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-lg bg-[#45C7FF]/10 flex items-center justify-center border border-[#45C7FF]/20">
                  <FileSpreadsheet className="w-3.5 h-3.5 text-[#45C7FF]" />
                </div>
                <span className="text-white text-base font-semibold">Custom Reports</span>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed mb-4">
                Schedule automated document rendering and trigger bulk export actions.
              </p>
            </div>

            {/* Custom Interactive export tabs */}
            <div className="flex flex-col gap-2.5">
              <div className="flex justify-between items-center bg-white/5 border border-white/5 p-1 rounded-xl">
                {(['PDF', 'CSV', 'XLS'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveTab(tab);
                    }}
                    className={`flex-1 py-1 text-[10px] font-semibold tracking-wider rounded-lg transition-colors cursor-pointer ${
                      activeTab === tab ? 'bg-white/10 text-white border border-white/10' : 'text-neutral-400'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <button className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-white/5 border border-white/8 hover:bg-white/10 transition-colors text-[10px] font-semibold text-white cursor-pointer">
                <Download className="w-3 h-3 text-[#45C7FF]" /> Download Report
              </button>
            </div>

            <div className="flex justify-between items-center border-t border-white/5 pt-3 mt-2">
              <span className="text-[10px] text-neutral-500 uppercase tracking-wider font-bold">Automation Status</span>
              <span className="text-neutral-400 text-xs font-semibold flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> Daily 8:00 AM
              </span>
            </div>
          </motion.div>

          {/* Card 6: Enterprise Security (Large - md:col-span-12) */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            whileHover={{ scale: 1.01, y: -2 }}
            className="md:col-span-12 glass-card border-white/8 p-8 overflow-hidden relative group cursor-pointer"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-7 flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-[#30D158]/10 flex items-center justify-center border border-[#30D158]/20">
                    <Shield className="w-3.5 h-3.5 text-[#30D158]" />
                  </div>
                  <span className="text-white text-base font-semibold">Enterprise Security</span>
                </div>
                
                <h3 className="font-instrument text-2xl md:text-3xl font-light text-white leading-normal">
                  Secured at every level. Built on privacy.
                </h3>
                
                <p className="text-xs text-neutral-400 leading-relaxed max-w-xl">
                  We guarantee industry-leading safety protocols. Your databases are protected via isolated virtual private connections, full transit encryption, and single sign-on parameters.
                </p>

                <div className="flex flex-wrap gap-2 mt-2">
                  {['SOC2 Type II', 'AES-256 Encryption', 'SAML SSO', 'Role Permissions', 'Audit Logs'].map((sec) => (
                    <span
                      key={sec}
                      className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[10px] font-semibold text-slate-300"
                    >
                      {sec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Shield & Animation representation right-side column */}
              <div className="lg:col-span-5 flex justify-center items-center">
                <div className="relative w-40 h-40 flex items-center justify-center">
                  {/* Rotating dashed borders */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 15, ease: 'linear' }}
                    className="absolute inset-0 rounded-full border border-dashed border-[#30D158]/25"
                  />
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
                    className="absolute inset-4 rounded-full border border-dashed border-[#6C7CFF]/15"
                  />
                  
                  {/* Glowing Shield Icon */}
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                    className="w-16 h-16 rounded-full bg-slate-900 border border-[#30D158]/40 shadow-[0_0_30px_rgba(48,209,88,0.25)] flex items-center justify-center"
                  >
                    <Shield className="w-8 h-8 text-[#30D158]" />
                  </motion.div>
                </div>
              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
