import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  LayoutDashboard,
  BarChart3,
  Users,
  FileText,
  MessageSquareCode,
  Settings,
  Search,
  Bell,
  TrendingUp,
  Globe,
  DollarSign,
} from 'lucide-react';

const SIDEBAR_ITEMS = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Analytics', icon: BarChart3 },
  { name: 'Customers', icon: Users },
  { name: 'Reports', icon: FileText },
  { name: 'AI Assistant', icon: MessageSquareCode },
  { name: 'Settings', icon: Settings },
];

const REVENUE_TIMELINE = [
  { label: 'Jan', value: 165000 },
  { label: 'Feb', value: 185000 },
  { label: 'Mar', value: 172000 },
  { label: 'Apr', value: 210000 },
  { label: 'May', value: 198000 },
  { label: 'Jun', value: 235000 },
  { label: 'Jul', value: 248420 },
];

export default function DashboardPreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartContainerRef = useRef<HTMLDivElement>(null);
  
  // States
  const [activeNav, setActiveNav] = useState('Dashboard');
  const [tooltip, setTooltip] = useState<{ x: number; y: number; label: string; value: number } | null>(null);
  
  // KPI Countups
  const [rev, setRev] = useState(240000);
  const [visitors, setVisitors] = useState(90000);
  const [orders, setOrders] = useState(8000);
  const [conversion, setConversion] = useState(4.5);

  useEffect(() => {
    // Smooth initial counting simulation
    const interval = setInterval(() => {
      setRev((prev) => (prev < 248420 ? prev + 421 : 248420));
      setVisitors((prev) => (prev < 94320 ? prev + 216 : 94320));
      setOrders((prev) => (prev < 8241 ? prev + 12 : 8241));
      setConversion((prev) => (prev < 4.92 ? +(prev + 0.02).toFixed(2) : 4.92));
    }, 20);

    return () => clearInterval(interval);
  }, []);

  // Mouse Parallax inside preview container
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { damping: 40, stiffness: 150 });
  const springY = useSpring(mouseY, { damping: 40, stiffness: 150 });

  const rotateX = useTransform(springY, [-400, 400], [4, -4]);
  const rotateY = useTransform(springX, [-400, 400], [-4, 4]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Hover chart handler to track values
  const handleChartMouseMove = (e: React.MouseEvent) => {
    const container = chartContainerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const relativeX = e.clientX - rect.left;
    
    // Find closest data point based on width divisions
    const stepWidth = rect.width / (REVENUE_TIMELINE.length - 1);
    const index = Math.round(relativeX / stepWidth);
    
    if (index >= 0 && index < REVENUE_TIMELINE.length) {
      const dataPoint = REVENUE_TIMELINE[index];
      // SVG bounds height is 150 (viewBox)
      const svgHeight = 150;
      const valPercentage = (dataPoint.value - 150000) / 110000;
      const targetSvgY = svgHeight - (20 + valPercentage * 100);
      const renderY = (targetSvgY / svgHeight) * rect.height;

      setTooltip({
        x: index * stepWidth,
        y: renderY,
        label: dataPoint.label,
        value: dataPoint.value,
      });
    }
  };

  const handleChartMouseLeave = () => {
    setTooltip(null);
  };

  return (
    <section id="demo" className="relative w-full py-24 md:py-32 px-4 md:px-8 bg-[#05070B] overflow-hidden z-10">
      
      {/* Glow Backdrops */}
      <div className="absolute top-[30%] right-[-10%] w-[500px] h-[500px] bg-glow-secondary pointer-events-none opacity-30" />
      <div className="absolute bottom-[20%] left-[-15%] w-[600px] h-[600px] bg-glow-primary pointer-events-none opacity-20" />

      <div className="max-w-7xl mx-auto flex flex-col gap-12 items-center">
        
        {/* Section Heading */}
        <div className="text-center flex flex-col gap-4 max-w-2xl">
          <span className="text-xs font-semibold tracking-[0.25em] text-[#45C7FF] uppercase">
            Live Dashboard Preview
          </span>
          <h2 className="font-instrument text-4xl sm:text-5xl md:text-6xl font-normal text-white leading-tight">
            Experience PulseAnalytics <br />in action.
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed max-w-lg">
            See how modern teams monitor revenue, customers and performance in real time.
          </p>
        </div>

        {/* Floating Browser Mockup */}
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="w-full flex justify-center perspective-1000"
        >
          <motion.div
            style={{ rotateX, rotateY }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-5xl rounded-[36px] bg-[#0D1117]/60 border border-white/8 shadow-[0_50px_120px_rgba(0,0,0,0.85)] backdrop-blur-3xl overflow-hidden"
          >
            {/* Browser Controls Topbar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/8 bg-[#0D1117]/80">
              {/* Window dots */}
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#FF5A5F]/80" />
                <span className="w-3 h-3 rounded-full bg-[#F7B500]/80" />
                <span className="w-3 h-3 rounded-full bg-[#30D158]/80" />
              </div>
              
              {/* URL Address Bar */}
              <div className="flex-grow max-w-md mx-4 glass-panel border-white/5 py-1.5 px-4 rounded-full flex items-center justify-center gap-2 text-xs font-medium text-neutral-400 select-none">
                <span className="w-1.5 h-1.5 rounded-full bg-[#30D158] animate-pulse" />
                pulseanalytics.ai/dashboard
              </div>

              {/* End spacer */}
              <div className="w-12 h-3" />
            </div>

            {/* Application Inner Body */}
            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px] bg-slate-950/20">
              
              {/* Dashboard Sidebar */}
              <aside className="lg:col-span-3 border-r border-white/5 p-6 flex flex-col justify-between bg-slate-950/15">
                <div className="flex flex-col gap-6">
                  {/* Brand signature */}
                  <div className="flex items-center gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-gradient-to-r from-[#6C7CFF] to-[#45C7FF] flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    </span>
                    <span className="font-instrument text-lg font-semibold tracking-wide text-white">Pulse BI</span>
                  </div>

                  {/* Sidebar links */}
                  <nav className="flex flex-col gap-1">
                    {SIDEBAR_ITEMS.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeNav === item.name;
                      return (
                        <button
                          key={item.name}
                          onClick={() => setActiveNav(item.name)}
                          className={`flex items-center gap-3 px-3 py-2 text-xs font-semibold rounded-xl tracking-wide transition-all cursor-pointer ${
                            isActive
                              ? 'bg-white/5 border border-white/10 text-white shadow-sm'
                              : 'text-neutral-400 hover:text-white hover:bg-white/2'
                          }`}
                        >
                          <Icon className={`w-4 h-4 ${isActive ? 'text-[#6C7CFF]' : 'text-neutral-400'}`} />
                          {item.name}
                        </button>
                      );
                    })}
                  </nav>
                </div>

                <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#6C7CFF] to-[#30D158] flex items-center justify-center text-xs font-semibold text-white font-mono shadow-md">
                    JD
                  </div>
                  <div className="flex flex-col select-none">
                    <span className="text-[10px] font-bold text-white leading-tight">Julien Dev</span>
                    <span className="text-[9px] text-neutral-500 font-semibold">Pro Analyst</span>
                  </div>
                </div>
              </aside>

              {/* Dashboard Content Container */}
              <main className="lg:col-span-9 p-6 md:p-8 flex flex-col gap-6">
                
                {/* Internal Navbar */}
                <div className="flex justify-between items-center">
                  <div className="relative w-full max-w-xs">
                    <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search reports, features..."
                      className="w-full pl-9 pr-4 py-2 bg-white/3 border border-white/5 rounded-xl text-xs placeholder:text-neutral-500 focus:outline-none focus:border-[#6C7CFF]/50 transition-colors"
                      disabled
                    />
                  </div>

                  <div className="flex items-center gap-4">
                    <button className="relative w-8 h-8 rounded-xl bg-white/3 border border-white/5 flex items-center justify-center hover:bg-white/6 cursor-pointer">
                      <Bell className="w-4 h-4 text-slate-300" />
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A5F] absolute top-2 right-2 shadow-[0_0_8px_#FF5A5F]" />
                    </button>
                    <div className="h-6 w-[1px] bg-white/10" />
                    <span className="text-xs font-semibold text-neutral-400">Environment: <span className="text-[#30D158]">Production</span></span>
                  </div>
                </div>

                {/* KPI Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: 'Revenue', val: `$${rev.toLocaleString()}`, change: '+18%', icon: DollarSign, color: 'text-[#6C7CFF]' },
                    { label: 'Visitors', val: visitors.toLocaleString(), change: '+24%', icon: Users, color: 'text-[#45C7FF]' },
                    { label: 'Orders', val: orders.toLocaleString(), change: '+14%', icon: LayoutDashboard, color: 'text-[#30D158]' },
                    { label: 'Conversion', val: `${conversion}%`, change: '+4.2%', icon: TrendingUp, color: 'text-[#FF5A5F]' },
                  ].map((card, i) => (
                    <div key={i} className="glass-panel border-white/5 p-4 rounded-2xl flex flex-col gap-2 relative overflow-hidden group select-none">
                      <div className="flex justify-between items-center text-neutral-500">
                        <span className="text-[10px] font-bold uppercase tracking-widest">{card.label}</span>
                        <card.icon className={`w-3.5 h-3.5 ${card.color}`} />
                      </div>
                      <div className="flex items-baseline justify-between">
                        <span className="text-xl font-light tracking-tight text-white font-sans">{card.val}</span>
                        <span className="text-[#30D158] text-[10px] font-bold">{card.change}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Large Revenue Chart */}
                <div className="glass-panel border-white/5 p-6 rounded-3xl flex flex-col gap-4 relative">
                  <div className="flex justify-between items-center select-none">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Revenue Analytics</span>
                      <span className="text-sm font-semibold text-white">Interactive Trend Timeline</span>
                    </div>
                    <div className="flex items-center gap-4 text-xs font-semibold text-neutral-400">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#6C7CFF]" /> Target
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#45C7FF]" /> Actual
                      </div>
                    </div>
                  </div>

                  {/* Chart SVG wrapper */}
                  <div
                    ref={chartContainerRef}
                    onMouseMove={handleChartMouseMove}
                    onMouseLeave={handleChartMouseLeave}
                    className="w-full h-44 mt-4 relative cursor-crosshair"
                  >
                    <svg className="w-full h-full" viewBox="0 0 500 150" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#6C7CFF" stopOpacity="0.25" />
                          <stop offset="100%" stopColor="#6C7CFF" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>

                      {/* Grid Lines */}
                      {[0, 25, 50, 75, 100].map((percent) => (
                        <line
                          key={percent}
                          x1="0"
                          y1={(percent * 130) / 100 + 10}
                          x2="500"
                          y2={(percent * 130) / 100 + 10}
                          stroke="rgba(255,255,255,0.03)"
                          strokeWidth="1"
                        />
                      ))}

                      {/* Main Trend Line path */}
                      <path
                        d="M 0,130 L 83,110 L 166,120 L 250,80 L 333,95 L 416,60 L 500,40"
                        fill="none"
                        stroke="#6C7CFF"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 0,130 L 83,110 L 166,120 L 250,80 L 333,95 L 416,60 L 500,40 L 500,150 L 0,150 Z"
                        fill="url(#chartGrad)"
                      />

                      {/* Dot details */}
                      <circle cx="500" cy="40" r="4.5" fill="#45C7FF" className="animate-pulse" />
                    </svg>

                    {/* Chart tooltip portal */}
                    {tooltip && (
                      <>
                        {/* Guideline bar vertical */}
                        <div
                          className="absolute top-0 bottom-0 w-[1px] bg-[#6C7CFF]/30 pointer-events-none"
                          style={{ left: `${tooltip.x}px` }}
                        />
                        {/* Tooltip detail box */}
                        <div
                          className="absolute pointer-events-none bg-slate-900/90 border border-white/10 p-2.5 rounded-xl shadow-2xl flex flex-col gap-0.5 text-[9px] backdrop-blur-md z-20 select-none min-w-[90px]"
                          style={{
                            left: `${Math.min(tooltip.x + 10, chartContainerRef.current?.getBoundingClientRect().width ? chartContainerRef.current.getBoundingClientRect().width - 105 : 0)}px`,
                            top: `${Math.min(tooltip.y - 45, 95)}px`,
                          }}
                        >
                          <span className="font-semibold text-neutral-400 uppercase tracking-widest">{tooltip.label}</span>
                          <span className="font-bold text-white text-xs">${tooltip.value.toLocaleString()}</span>
                        </div>
                      </>
                    )}
                  </div>
                  
                  {/* Chart Label axis */}
                  <div className="flex justify-between text-[10px] text-neutral-500 font-semibold tracking-wider px-2 select-none">
                    {REVENUE_TIMELINE.map((d) => (
                      <span key={d.label}>{d.label}</span>
                    ))}
                  </div>
                </div>

                {/* Sub row 2-column breakdown */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  
                  {/* Traffic Sources Pie representation (md:col-span-5) */}
                  <div className="md:col-span-5 glass-panel border-white/5 p-5 rounded-2xl flex flex-col justify-between gap-4">
                    <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Traffic Sources</span>
                    
                    <div className="flex justify-around items-center gap-4">
                      {/* Simulated Circle Chart */}
                      <div className="relative w-20 h-20 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                          <circle cx="18" cy="18" r="16" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="4" />
                          <circle cx="18" cy="18" r="16" fill="none" stroke="#6C7CFF" strokeWidth="4" strokeDasharray="50 100" strokeLinecap="round" />
                          <circle cx="18" cy="18" r="16" fill="none" stroke="#45C7FF" strokeWidth="4" strokeDasharray="30 100" strokeDashoffset="-50" strokeLinecap="round" />
                          <circle cx="18" cy="18" r="16" fill="none" stroke="#30D158" strokeWidth="4" strokeDasharray="20 100" strokeDashoffset="-80" strokeLinecap="round" />
                        </svg>
                      </div>

                      <div className="flex flex-col gap-1.5 text-[10px] font-semibold text-neutral-400 select-none">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-[#6C7CFF]" /> Direct (50%)
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-[#45C7FF]" /> Organic (30%)
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-[#30D158]" /> Referral (20%)
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Region Table / Live feed Map (md:col-span-7) */}
                  <div className="md:col-span-7 glass-panel border-white/5 p-5 rounded-2xl flex flex-col justify-between gap-4">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Regional Activity</span>
                      <span className="text-neutral-400 text-[10px] font-semibold flex items-center gap-1">
                        <Globe className="w-3.5 h-3.5 text-[#45C7FF]" /> Active locations
                      </span>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      {[
                        { country: 'United States', visitors: '42,120', rate: '6.42%', status: 'high' },
                        { country: 'United Kingdom', visitors: '14,812', rate: '4.81%', status: 'mid' },
                        { country: 'Singapore', visitors: '8,421', rate: '5.12%', status: 'high' },
                      ].map((item, index) => (
                        <div key={index} className="flex justify-between items-center text-xs py-1.5 border-b border-white/5 last:border-0 select-none">
                          <span className="font-semibold text-neutral-300">{item.country}</span>
                          <div className="flex items-center gap-6">
                            <span className="text-neutral-500 font-medium">{item.visitors} users</span>
                            <span className="text-white font-bold">{item.rate} conv.</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </main>

            </div>

          </motion.div>
        </div>

      </div>

    </section>
  );
}
