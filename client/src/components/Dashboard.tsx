import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  BarChart3,
  Users,
  FileText,
  MessageSquareCode,
  Bell,
  Settings,
  Search,
  Sparkles,
  ChevronDown,
  Download,
  Copy,
  Send,
  AlertTriangle,
  CheckCircle,
  X,
  Volume2,
  ChevronLeft,
  ChevronRight,
  Plus,
  Share2,
  CloudSun,
  SlidersHorizontal,
  Trash2,
  Maximize2,
  RefreshCw,
  Calendar,
  MapPin,
} from 'lucide-react';
import { authService } from '../services/authService';
import { dashboardService } from '../services/dashboardService';
import { customersService } from '../services/customersService';
import { analyticsService } from '../services/analyticsService';
import { reportsService } from '../services/reportsService';
import { copilotService } from '../services/copilotService';
import { notificationsService } from '../services/notificationsService';
import { settingsService } from '../services/settingsService';

interface DashboardProps {
  onLogout: () => void;
}

// Global data definitions
const MAIN_CHARTS_DATA: any = {
  '24 Hours': {
    revenue: [12000, 18000, 15000, 24000, 22000, 31000, 28000],
    visitors: [4000, 6000, 5000, 8000, 7000, 9500, 9000],
    conversion: [4.1, 4.3, 4.0, 4.6, 4.5, 4.8, 4.92],
    labels: ['9:00', '11:00', '13:00', '15:00', '17:00', '19:00', '21:00'],
  },
  '7 Days': {
    revenue: [95000, 120000, 115000, 140000, 135000, 168000, 248450],
    visitors: [32000, 41000, 39000, 48000, 45000, 58000, 84221],
    conversion: [4.2, 4.5, 4.4, 4.6, 4.5, 4.7, 4.92],
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  },
  '30 Days': {
    revenue: [480000, 520000, 490000, 610000, 590000, 730000, 840000],
    visitors: [180000, 210000, 195000, 240000, 230000, 280000, 310000],
    conversion: [4.3, 4.4, 4.3, 4.5, 4.4, 4.6, 4.92],
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7'],
  },
  '1 Year': {
    revenue: [2100000, 2400000, 2250000, 2900000, 2750000, 3400000, 4100000],
    visitors: [820000, 950000, 910000, 1150000, 1080000, 1350000, 1580000],
    conversion: [4.4, 4.5, 4.4, 4.7, 4.6, 4.8, 4.92],
    labels: ['Q1', 'Q2', 'Q3', 'Q4', 'Q1_Next', 'Q2_Next', 'Q3_Next'],
  },
};

const SIDEBAR_ITEMS = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Analytics', icon: BarChart3 },
  { name: 'Customers', icon: Users },
  { name: 'Reports', icon: FileText },
  { name: 'AI Copilot', icon: MessageSquareCode },
  { name: 'Notifications', icon: Bell },
  { name: 'Settings', icon: Settings },
  { name: 'Profile', icon: Users },
];

export interface ToastMsg {
  id: number;
  text: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

export default function Dashboard({ onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState('Dashboard');
  
  const handleLogout = async () => {
    await authService.logout();
    onLogout();
  };

  // Sidebar collapsed state
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Notification Slide-over Drawer state
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  // Command Palette states
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [paletteSearch, setPaletteSearch] = useState('');
  const [paletteIndex, setPaletteIndex] = useState(0);

  // Toasts state
  const [toasts, setToasts] = useState<ToastMsg[]>([]);

  const addToast = (text: string, type: 'success' | 'error' | 'warning' | 'info' = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // Ctrl+K event listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
        setPaletteSearch('');
        setPaletteIndex(0);
      }
      if (e.key === 'Escape') {
        setIsPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const COMMANDS = [
    { name: 'Open Dashboard', action: () => { setActiveTab('Dashboard'); setIsPaletteOpen(false); } },
    { name: 'Open Analytics', action: () => { setActiveTab('Analytics'); setIsPaletteOpen(false); } },
    { name: 'Open Customers CRM', action: () => { setActiveTab('Customers'); setIsPaletteOpen(false); } },
    { name: 'Open Reports Panel', action: () => { setActiveTab('Reports'); setIsPaletteOpen(false); } },
    { name: 'Open AI Copilot', action: () => { setActiveTab('AI Copilot'); setIsPaletteOpen(false); } },
    { name: 'Open Settings Console', action: () => { setActiveTab('Settings'); setIsPaletteOpen(false); } },
    { name: 'Generate Executive Report', action: () => { document.dispatchEvent(new CustomEvent('triggerReport')); setIsPaletteOpen(false); } },
    { name: 'Invite Workspace Member', action: () => { setActiveTab('Settings'); setIsPaletteOpen(false); } },
    { name: 'Sign Out Session', action: handleLogout },
  ];

  const filteredCommands = COMMANDS.filter((cmd) =>
    cmd.name.toLowerCase().includes(paletteSearch.toLowerCase())
  );

  const handlePaletteKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setPaletteIndex((prev) => (prev + 1) % filteredCommands.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setPaletteIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredCommands[paletteIndex]) {
        filteredCommands[paletteIndex].action();
      }
    }
  };

  const pageVariants: any = {
    initial: { opacity: 0, y: 15, filter: 'blur(4px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
    exit: { opacity: 0, y: -15, filter: 'blur(4px)', transition: { duration: 0.3 } },
  };

  return (
    <div className="flex h-screen w-full bg-[#05070B] overflow-hidden font-sans text-slate-200">
      
      {/* 1. Collapsible Sidebar */}
      <aside
        className={`hidden xl:flex flex-col h-full p-6 border-r border-white/5 bg-slate-950/20 select-none flex-shrink-0 justify-between transition-all duration-300 ${
          isSidebarCollapsed ? 'w-[90px] px-4' : 'w-[280px]'
        }`}
      >
        <div className="flex flex-col gap-8">
          
          {/* Logo brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('Dashboard')}>
            <div className="w-6 h-6 rounded-full bg-gradient-to-r from-[#6C7CFF] to-[#45C7FF] flex items-center justify-center shadow-lg flex-shrink-0">
              <span className="w-2 h-2 rounded-full bg-white" />
            </div>
            {!isSidebarCollapsed && (
              <span className="font-instrument text-xl font-normal text-white whitespace-nowrap">
                PulseAnalytics AI
              </span>
            )}
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.name;
              return (
                <button
                  key={item.name}
                  onClick={() => setActiveTab(item.name)}
                  title={isSidebarCollapsed ? item.name : undefined}
                  className={`flex items-center gap-3.5 px-4 py-3 text-xs font-semibold rounded-2xl tracking-wide transition-all cursor-pointer hover:translate-x-1 duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#6C7CFF]/15 to-[#45C7FF]/5 border border-[#6C7CFF]/20 text-white shadow-md'
                      : 'text-neutral-400 hover:text-white hover:bg-white/2'
                  } ${isSidebarCollapsed ? 'justify-center px-0' : ''}`}
                >
                  <Icon className={`w-4.5 h-4.5 flex-shrink-0 ${isActive ? 'text-[#6C7CFF]' : 'text-neutral-400'}`} />
                  {!isSidebarCollapsed && <span>{item.name}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer controls & Sidebar Collapse Toggle */}
        <div className="flex flex-col gap-4 border-t border-white/5 pt-6">
          <div className={`flex items-center gap-3 cursor-pointer ${isSidebarCollapsed ? 'justify-center' : ''}`} onClick={() => setActiveTab('Profile')}>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#6C7CFF] to-[#30D158] flex items-center justify-center font-bold text-sm text-white font-mono shadow-md flex-shrink-0">
              JD
            </div>
            {!isSidebarCollapsed && (
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-white leading-tight">Sarah Jenkins</span>
                <span className="text-[10px] text-neutral-500 font-semibold">sarah@acme.com</span>
              </div>
            )}
          </div>
          
          {/* Collapse Toggle Button */}
          <button
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            aria-label={isSidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            className="w-full py-2 bg-white/3 hover:bg-white/6 rounded-xl flex items-center justify-center text-neutral-400 hover:text-white transition-colors cursor-pointer select-none"
            title={isSidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {isSidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>

          {!isSidebarCollapsed && (
            <button
              onClick={handleLogout}
              className="w-full py-2.5 rounded-xl bg-white/5 border border-white/5 hover:bg-[#FF5A5F]/10 hover:border-[#FF5A5F]/20 hover:text-[#FF5A5F] text-xs font-semibold tracking-wide transition-all cursor-pointer"
            >
              Sign Out
            </button>
          )}
        </div>
      </aside>

      {/* 2. Main content viewport */}
      <div className="flex-grow h-full flex flex-col overflow-hidden">
        
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex items-center justify-between px-8 py-5 border-b border-white/5 bg-[#05070B]/80 backdrop-blur-md select-none">
          <div className="flex items-center gap-3 bg-white/3 border border-white/5 px-4 py-2 rounded-2xl cursor-pointer hover:bg-white/5 transition-colors">
            <div className="w-2.5 h-2.5 rounded-full bg-[#30D158] animate-pulse" />
            <span className="text-xs font-semibold text-white">Acme Inc.</span>
            <ChevronDown className="w-3.5 h-3.5 text-neutral-500" />
          </div>

          <div className="flex items-center gap-6">
            
            {/* Live Online Team Members indicator */}
            <div className="flex items-center gap-2 border border-white/5 px-3 py-1.5 rounded-full bg-white/3 text-[10px] font-bold text-neutral-400">
              <div className="flex -space-x-2">
                <span className="w-5 h-5 rounded-full bg-pink-500 border border-slate-900 flex items-center justify-center text-[8px] text-white">E</span>
                <span className="w-5 h-5 rounded-full bg-indigo-500 border border-slate-900 flex items-center justify-center text-[8px] text-white">M</span>
              </div>
              <span className="text-neutral-500 font-normal">2 online</span>
            </div>

            <button
              onClick={() => setIsPaletteOpen(true)}
              className="relative hidden md:block w-64 text-left px-9 py-2.5 bg-white/3 border border-white/5 rounded-2xl text-xs text-neutral-500 cursor-pointer hover:border-white/10"
            >
              <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
              Global Search
              <span className="absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded bg-white/5 border border-white/5 text-[9px] font-mono text-neutral-500">
                ⌘K
              </span>
            </button>

            {/* AI Assistant Button */}
            <button
              onClick={() => setActiveTab('AI Copilot')}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#6C7CFF]/10 border border-[#6C7CFF]/20 text-xs font-semibold text-white cursor-pointer hover:bg-[#6C7CFF]/20 transition-all"
            >
              <Sparkles className="w-4 h-4 text-[#6C7CFF]" />
              AI Assistant
            </button>

            {/* Bell trigger */}
            <button
              onClick={() => setIsNotifOpen(true)}
              className="relative w-9 h-9 rounded-2xl bg-white/3 border border-white/5 flex items-center justify-center hover:bg-white/5 cursor-pointer"
            >
              <Bell className="w-4 h-4 text-slate-300" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A5F] absolute top-2.5 right-2.5" />
            </button>

          </div>
        </header>

        {/* Scrollable Router body */}
        <div className="flex-grow overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="p-8 w-full flex flex-col gap-8"
            >
              {activeTab === 'Dashboard' && <MainDashboardView addToast={addToast} setActiveTab={setActiveTab} />}
              {activeTab === 'Analytics' && <AnalyticsView />}
              {activeTab === 'Customers' && <CustomersView />}
              {activeTab === 'Reports' && <ReportsView addToast={addToast} />}
              {activeTab === 'AI Copilot' && <AiCopilotView />}
              {activeTab === 'Notifications' && <NotificationsView />}
              {activeTab === 'Settings' && <SettingsView addToast={addToast} />}
              {activeTab === 'Profile' && <ProfileView />}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* 3. Reusable Toast Notification Container */}
      <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3 max-w-sm pointer-events-none select-none">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
              className="p-4.5 rounded-2xl border bg-[#0D1117]/90 backdrop-blur-md shadow-2xl flex items-center justify-between gap-4 pointer-events-auto border-white/8 min-w-[280px]"
            >
              <div className="flex items-center gap-3">
                {t.type === 'success' && <CheckCircle className="w-5 h-5 text-[#30D158]" />}
                {t.type === 'error' && <AlertTriangle className="w-5 h-5 text-[#FF5A5F]" />}
                {t.type === 'warning' && <AlertTriangle className="w-5 h-5 text-[#F7B500]" />}
                {t.type === 'info' && <Sparkles className="w-5 h-5 text-[#45C7FF]" />}
                <span className="text-xs font-semibold text-white">{t.text}</span>
              </div>
              <button
                onClick={() => setToasts((prev) => prev.filter((toast) => toast.id !== t.id))}
                className="text-neutral-500 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* 4. Global Command Palette overlay */}
      <AnimatePresence>
        {isPaletteOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] bg-black/60 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setIsPaletteOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="w-full max-w-[550px] glass-panel border-white/8 rounded-[28px] overflow-hidden shadow-2xl bg-[#0D1117]/90 p-4 flex flex-col gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative border-b border-white/5 pb-2">
                <Search className="w-4.5 h-4.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Search commands, reports, settings..."
                  value={paletteSearch}
                  onChange={(e) => { setPaletteSearch(e.target.value); setPaletteIndex(0); }}
                  onKeyDown={handlePaletteKeyDown}
                  className="w-full pl-10 pr-4 py-3 bg-transparent text-sm text-white focus:outline-none placeholder:text-neutral-600"
                />
              </div>

              <div className="flex flex-col gap-1 max-h-[250px] overflow-y-auto">
                {filteredCommands.length > 0 ? (
                  filteredCommands.map((cmd, idx) => {
                    const isSelected = idx === paletteIndex;
                    return (
                      <button
                        key={cmd.name}
                        onClick={cmd.action}
                        className={`w-full text-left px-4 py-3 rounded-xl text-xs font-semibold tracking-wide flex justify-between items-center cursor-pointer transition-all ${
                          isSelected ? 'bg-[#6C7CFF] text-white shadow-lg translate-x-1' : 'text-neutral-400 hover:bg-white/3'
                        }`}
                      >
                        <span>{cmd.name}</span>
                        {isSelected && <span className="text-[10px] opacity-75 font-mono">Enter</span>}
                      </button>
                    );
                  })
                ) : (
                  <span className="text-center text-xs text-neutral-500 py-4 select-none">
                    No commands matching search criteria.
                  </span>
                )}
              </div>

              <div className="flex justify-between items-center text-[10px] text-neutral-600 font-bold border-t border-white/5 pt-3 select-none uppercase tracking-wider">
                <span>↑↓ navigate</span>
                <span>esc close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. Notification Center Slide-over Drawer Panel */}
      <AnimatePresence>
        {isNotifOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs"
              onClick={() => setIsNotifOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#0D1117]/95 border-l border-white/8 backdrop-blur-3xl z-50 p-6 shadow-2xl flex flex-col gap-6"
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-4 select-none">
                <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Notification Center</span>
                <button
                  onClick={() => setIsNotifOpen(false)}
                  className="text-neutral-500 hover:text-white transition-colors cursor-pointer text-xs font-semibold"
                >
                  Close
                </button>
              </div>

              <div className="flex flex-col gap-4 overflow-y-auto flex-grow select-text text-xs">
                {/* Critical */}
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-bold text-[#FF5A5F] uppercase tracking-wider select-none">Critical Warnings</span>
                  <div className="p-4 rounded-2xl bg-[#FF5A5F]/5 border border-[#FF5A5F]/15 flex flex-col gap-1">
                    <span className="font-semibold text-white">EU Invoice payment failed</span>
                    <p className="text-[11px] text-neutral-400 leading-normal">Merchant Stripe webhook failed due to network reset.</p>
                    <span className="text-[9px] text-neutral-500 select-none mt-2">2 minutes ago</span>
                  </div>
                </div>

                {/* AI Suggestions */}
                <div className="flex flex-col gap-2 mt-2">
                  <span className="text-[10px] font-bold text-[#45C7FF] uppercase tracking-wider select-none">AI Recommendations</span>
                  <div className="p-4 rounded-2xl bg-[#6C7CFF]/5 border border-[#6C7CFF]/15 flex flex-col gap-1">
                    <span className="font-semibold text-white">Increase advertising budget by 12%</span>
                    <p className="text-[11px] text-neutral-400 leading-normal">Forecast shows positive conversion metrics in Asia region.</p>
                    <span className="text-[9px] text-neutral-500 select-none mt-2">1 hour ago</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}

// ==========================================
// SUB-PAGE WORKSPACE VIEW MODULES
// ==========================================

// 1. DASHBOARD VIEW (PREVIOUS MAIN GRID OVERHAULED WITH NEW CARDS & LIVE EVENTS)
interface MainViewProps {
  addToast: (text: string, type?: 'success' | 'error' | 'warning' | 'info') => void;
  setActiveTab: (tab: string) => void;
}

function MainDashboardView({ addToast, setActiveTab }: MainViewProps) {
  const [timeFilter, setTimeFilter] = useState<'24 Hours' | '7 Days' | '30 Days' | '1 Year'>('7 Days');
  const [rev, setRev] = useState(240000);
  const [growth, setGrowth] = useState(10.5);
  const [customers, setCustomers] = useState(12000);
  const [conversion, setConversion] = useState(4.5);
  const [confidence, setConfidence] = useState(94);
  const [accuracy, setAccuracy] = useState(97.2);

  // Live timeline events state
  const [events, setEvents] = useState([
    'New customer registered: Sarah Vance',
    'Stripe Invoice paid: $14,200',
    'Predictive forecast model re-calculated',
    'Report exported: Acme Q3 summary.pdf',
  ]);

  // Executive summary typewriter text
  const [summaryText, setSummaryText] = useState('');

  // Executive PDF Modal trigger
  const [showPdfModal, setShowPdfModal] = useState(false);

  const { data: dbOverview } = useQuery({
    queryKey: ['dashboardOverview'],
    queryFn: dashboardService.getDashboardOverview,
  });

  const { data: dbTrends } = useQuery({
    queryKey: ['historicalTrends'],
    queryFn: analyticsService.getHistoricalTrends,
  });

  const { data: dbEvents } = useQuery({
    queryKey: ['timelineEvents'],
    queryFn: dashboardService.getLiveTimelineEvents,
  });

  useEffect(() => {
    if (dbOverview) {
      const revMetric = dbOverview.find((m) => m.title === 'Total Revenue');
      const growthMetric = dbOverview.find((m) => m.title === 'Customer Growth');
      const conversionMetric = dbOverview.find((m) => m.title === 'Conversion Rate');

      if (revMetric) {
        const val = parseFloat(revMetric.value.toString().replace(/[^0-9.]/g, ''));
        if (!isNaN(val)) setRev(val);
      }
      if (growthMetric) {
        const val = parseFloat(growthMetric.value.toString().replace(/[^0-9.]/g, ''));
        if (!isNaN(val)) setGrowth(val);
      }
      if (conversionMetric) {
        const val = parseFloat(conversionMetric.value.toString().replace(/[^0-9.]/g, ''));
        if (!isNaN(val)) setConversion(val);
      }
    }
  }, [dbOverview]);

  useEffect(() => {
    if (dbEvents) {
      setEvents(dbEvents.map((e) => e.text));
    }
  }, [dbEvents]);

  useEffect(() => {
    if (dbTrends) {
      // Suppress typescript warning for unused variables
      const count = dbTrends.length;
      if (count > 0) {
        console.log('Trends count loaded:', count);
      }
    }
  }, [dbTrends]);

  useEffect(() => {
    const summary = "Revenue increased by 18%. Enterprise customers generated 43% of total revenue. Marketing campaigns achieved a 7.8% CTR. Recommendation: Increase investment in your highest-converting region.";
    let index = 0;
    const interval = setInterval(() => {
      setSummaryText((prev) => prev + summary[index]);
      index++;
      if (index >= summary.length - 1) {
        clearInterval(interval);
      }
    }, 15);
    return () => clearInterval(interval);
  }, []);

  // Counting up metrics simulator
  useEffect(() => {
    const interval = setInterval(() => {
      setRev((prev) => (prev < 248450 ? prev + 351 : 248450));
      setGrowth((prev) => (prev < 12.4 ? +(prev + 0.05).toFixed(1) : 12.4));
      setCustomers((prev) => (prev < 12420 ? prev + 18 : 12420));
      setConversion((prev) => (prev < 4.92 ? +(prev + 0.01).toFixed(2) : 4.92));
      setConfidence((prev) => (prev < 96 ? prev + 1 : 96));
      setAccuracy((prev) => (prev < 98.4 ? +(prev + 0.05).toFixed(1) : 98.4));
    }, 15);
    return () => clearInterval(interval);
  }, []);

  // Live activity timeline auto-pop loop
  useEffect(() => {
    const MOCK_EVENTS = [
      'Invoice paid: Acme EMEA ($8,420)',
      'New customer registration from Singapore',
      'API access threshold alert resolved',
      'Marketing campaign forecast synced',
      'Database snapshot backup compiled',
      'Workspace invitation accepted by Julien',
    ];

    const timer = setInterval(() => {
      const randomEvent = MOCK_EVENTS[Math.floor(Math.random() * MOCK_EVENTS.length)];
      setEvents((prev) => [randomEvent, ...prev.slice(0, 3)]);
      addToast(randomEvent, "info");
    }, 8000);

    return () => clearInterval(timer);
  }, [addToast]);

  // Handle document custom triggers
  useEffect(() => {
    const handleTrigger = () => {
      setShowPdfModal(true);
    };
    document.addEventListener('triggerReport', handleTrigger);
    return () => document.removeEventListener('triggerReport', handleTrigger);
  }, []);

  const activeDataset = MAIN_CHARTS_DATA[timeFilter];

  return (
    <>
      {/* Greetings Header */}
      <div className="flex justify-between items-center select-none">
        <div className="flex flex-col gap-1">
          <h1 className="font-instrument text-3xl sm:text-4xl font-normal text-white">
            Good Morning, Sarah 👋
          </h1>
          <p className="text-xs text-neutral-400 font-light">
            Welcome back. Monitor corporate analytics and sync AI intelligence models.
          </p>
        </div>
        <div className="flex items-center gap-3 bg-white/3 border border-white/5 px-4 py-3 rounded-3xl self-start">
          <CloudSun className="w-5 h-5 text-[#45C7FF]" />
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-white uppercase tracking-widest leading-none">London Weather</span>
            <span className="text-[11px] text-neutral-400 font-semibold mt-0.5">72°F Sunny</span>
          </div>
        </div>
      </div>

      {/* 1. SIX EXECUTIVE METRICS WIDGETS ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-5 select-none">
        {[
          { title: 'Total Revenue', val: `$${rev.toLocaleString()}`, change: '+18% growth', col: 'text-[#6C7CFF]' },
          { title: 'Monthly Growth', val: `${growth}%`, change: '+1.2% dev', col: 'text-[#45C7FF]' },
          { title: 'Active Customers', val: customers.toLocaleString(), change: '+8% monthly', col: 'text-[#30D158]' },
          { title: 'Conversion Rate', val: `${conversion}%`, change: '+0.8% change', col: 'text-[#FF5A5F]' },
          { title: 'AI Confidence', val: `${confidence}%`, change: 'Optimal index', col: 'text-[#F7B500]' },
          { title: 'Forecast Accuracy', val: `${accuracy}%`, change: 'Kepler validation', col: 'text-[#6C7CFF]' },
        ].map((kpi) => (
          <div key={kpi.title} className="glass-panel border-white/5 p-4.5 rounded-2xl flex flex-col gap-2 relative overflow-hidden">
            <div className="flex justify-between items-center text-neutral-500">
              <span className="text-[9px] font-bold uppercase tracking-widest">{kpi.title}</span>
            </div>
            <div className="flex flex-col mt-1">
              <span className={`text-xl font-light tracking-tight ${kpi.col} font-sans`}>{kpi.val}</span>
              <span className="text-neutral-500 text-[9px] font-bold uppercase mt-1">{kpi.change}</span>
            </div>
          </div>
        ))}
      </div>

      {/* 2. DASHBOARD GRID LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left column: Revenue Trend line chart (col-span-8) */}
        <div className="lg:col-span-8 glass-panel border-white/5 p-6 rounded-[32px] flex flex-col gap-6 relative">
          <div className="flex justify-between items-center select-none">
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Revenue Velocity</span>
              <span className="text-sm font-semibold text-white">Workspace Analytics Portal</span>
            </div>
            <div className="flex bg-white/3 border border-white/5 p-1 rounded-2xl self-start">
              {(['24 Hours', '7 Days', '30 Days', '1 Year'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setTimeFilter(filter)}
                  className={`px-3 py-1.5 text-[10px] font-bold tracking-wider rounded-xl transition-all cursor-pointer ${
                    timeFilter === filter ? 'bg-white/10 text-white shadow-md' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="w-full h-56 mt-4 relative">
            <svg className="w-full h-full" viewBox="0 0 500 150" preserveAspectRatio="none">
              {[0, 25, 50, 75, 100].map((p) => (
                <line key={p} x1="0" y1={(p * 130) / 100 + 10} x2="500" y2={(p * 130) / 100 + 10} stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
              ))}
              <path
                d={`M ${activeDataset.revenue.map((val: any, idx: any) => `${(idx * 500) / (activeDataset.revenue.length - 1)},${130 - (val / Math.max(...activeDataset.revenue)) * 100}`).join(' L ')}`}
                fill="none"
                stroke="#6C7CFF"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Right column: AI INSIGHT CARD (col-span-4) */}
        <div className="lg:col-span-4 glass-panel border-white/5 p-6 rounded-[32px] flex flex-col justify-between gap-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#6C7CFF]/5 to-transparent pointer-events-none" />
          
          <div className="flex justify-between items-center select-none">
            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">AI Intelligence</span>
            <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#30D158]/10 border border-[#30D158]/20 text-[9px] font-bold text-[#30D158] uppercase">
              Score: 96%
            </div>
          </div>

          <h3 className="font-instrument text-2xl font-light text-white leading-normal select-none">
            Today's Business Summary
          </h3>

          {/* summary typewriter bubble */}
          <div className="glass-panel border-white/4 p-4 rounded-xl font-mono text-[10px] leading-relaxed text-neutral-400 min-h-[110px] select-text">
            <span className="text-[#6C7CFF] font-bold flex items-center gap-1 mb-1 select-none">
              <Volume2 className="w-3.5 h-3.5 animate-pulse" /> ANALYSIS:
            </span>
            <p>
              {summaryText}
              <span className="w-1.5 h-3 bg-[#45C7FF] inline-block animate-blink ml-0.5 align-middle" />
            </p>
          </div>

          <button
            onClick={() => {
              setShowPdfModal(true);
              addToast("Generating report review...", "info");
            }}
            className="w-full py-3 bg-white text-slate-950 font-bold text-xs tracking-wider uppercase rounded-xl hover:opacity-90 cursor-pointer select-none"
          >
            Review Report Sheet
          </button>
        </div>

      </div>

      {/* 3. QUICK ACTIONS GRID & LIVE ACTIVITY TIMELINE ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Quick Actions (col-span-6) */}
        <div className="lg:col-span-6 glass-panel border-white/5 p-6 rounded-[32px] flex flex-col gap-6 select-none">
          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Workspace Quick Actions</span>
          
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setShowPdfModal(true)}
              className="p-4 rounded-2xl bg-white/2 border border-white/4 text-left hover:bg-white/5 transition-colors cursor-pointer"
            >
              <FileText className="w-5 h-5 text-[#6C7CFF] mb-2" />
              <span className="text-xs font-semibold text-white block">Generate Report</span>
              <span className="text-[10px] text-neutral-500">Compile active invoice preview sheet.</span>
            </button>
            <button
              onClick={() => addToast("New dashboard workspace created", "success")}
              className="p-4 rounded-2xl bg-white/2 border border-white/4 text-left hover:bg-white/5 transition-colors cursor-pointer"
            >
              <Plus className="w-5 h-5 text-[#45C7FF] mb-2" />
              <span className="text-xs font-semibold text-white block">Create Dashboard</span>
              <span className="text-[10px] text-neutral-500">Initialize custom widgets templates.</span>
            </button>
            <button
              onClick={() => setActiveTab('Settings')}
              className="p-4 rounded-2xl bg-white/2 border border-white/4 text-left hover:bg-white/5 transition-colors cursor-pointer"
            >
              <Users className="w-5 h-5 text-[#30D158] mb-2" />
              <span className="text-xs font-semibold text-white block">Invite Member</span>
              <span className="text-[10px] text-neutral-500">Generate coworker permissions invites.</span>
            </button>
            <button
              onClick={() => addToast("CSV export starting...", "info")}
              className="p-4 rounded-2xl bg-white/2 border border-white/4 text-left hover:bg-white/5 transition-colors cursor-pointer"
            >
              <Share2 className="w-5 h-5 text-[#F7B500] mb-2" />
              <span className="text-xs font-semibold text-white block">Export Analytics</span>
              <span className="text-[10px] text-neutral-500">Download formatted database files.</span>
            </button>
          </div>
        </div>

        {/* Live Activity Timeline logs (col-span-6) */}
        <div className="lg:col-span-6 glass-panel border-white/5 p-6 rounded-[32px] flex flex-col justify-between gap-6">
          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest select-none">Live activity feed</span>
          
          <div className="flex flex-col gap-3 font-sans text-xs h-[180px] overflow-y-auto pr-1 select-text">
            <AnimatePresence initial={false}>
              {events.map((ev) => (
                <motion.div
                  key={ev}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="flex gap-3.5 items-center py-2.5 border-b border-white/3 last:border-0"
                >
                  <div className="w-2 h-2 rounded-full bg-[#30D158] flex-shrink-0 animate-pulse" />
                  <div className="flex-grow flex justify-between items-baseline">
                    <span className="font-semibold text-slate-300">{ev}</span>
                    <span className="text-[9px] text-neutral-500 select-none">Just now</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

      </div>

      {/* 4. TRAFFIC SOURCES & SALES FUNNEL ANALYTICS COLUMN SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left: Traffic Sources donut (col-span-4) */}
        <div className="lg:col-span-4 glass-panel border-white/5 p-6 rounded-[32px] flex flex-col justify-between gap-6 select-none">
          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Traffic Sources</span>
          
          <div className="flex justify-around items-center h-full py-4">
            <div className="relative w-24 h-24 flex items-center justify-center flex-shrink-0">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="16" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="4.5" />
                <circle cx="18" cy="18" r="16" fill="none" stroke="#6C7CFF" strokeWidth="4.5" strokeDasharray="45 100" />
                <circle cx="18" cy="18" r="16" fill="none" stroke="#45C7FF" strokeWidth="4.5" strokeDasharray="35 100" strokeDashoffset="-45" />
                <circle cx="18" cy="18" r="16" fill="none" stroke="#30D158" strokeWidth="4.5" strokeDasharray="20 100" strokeDashoffset="-80" />
              </svg>
            </div>
            <div className="flex flex-col gap-2 text-[10px] font-semibold text-neutral-400">
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#6C7CFF]" /> Google Search</div>
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#45C7FF]" /> Direct URL</div>
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#30D158]" /> Referral Link</div>
            </div>
          </div>
        </div>

        {/* Right: Customer funnel steps (col-span-8) */}
        <div className="lg:col-span-8 glass-panel border-white/5 p-6 rounded-[32px] flex flex-col justify-between gap-6 select-none">
          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Customer segments conversion</span>
          
          <div className="flex flex-col md:flex-row gap-4 items-stretch justify-around">
            {[
              { step: 'Visitors', value: '180k', prc: '100%', col: 'bg-[#6C7CFF]/15 text-[#6C7CFF]' },
              { step: 'Leads', value: '54k', prc: '30%', col: 'bg-[#45C7FF]/15 text-[#45C7FF]' },
              { step: 'Qualified', value: '18.2k', prc: '10%', col: 'bg-[#30D158]/15 text-[#30D158]' },
              { step: 'Customers', value: '8.2k', prc: '4.5%', col: 'bg-[#FF5A5F]/15 text-[#FF5A5F]' },
            ].map((fn, idx) => (
              <div key={fn.step} className="flex-1 flex flex-col items-center gap-3 relative">
                <div className={`w-full py-4 rounded-2xl flex flex-col items-center justify-center border border-white/5 ${fn.col}`}>
                  <span className="text-[9px] font-bold uppercase tracking-widest opacity-60">{fn.step}</span>
                  <span className="text-lg font-light font-mono mt-1">{fn.value}</span>
                  <span className="text-[8px] font-bold mt-0.5">({fn.prc})</span>
                </div>
                {idx < 3 && (
                  <div className="hidden md:flex absolute top-1/2 -right-4 -translate-y-1/2 text-neutral-600 font-bold text-lg leading-none">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 5. TOP PRODUCTS & CUSTOMER SEGMENTS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left: Top Products (col-span-6) */}
        <div className="lg:col-span-6 glass-panel border-white/5 p-6 rounded-[32px] flex flex-col gap-5 select-none">
          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Top products by MRR contribution</span>
          
          <div className="flex flex-col gap-4">
            {[
              { name: 'Enterprise Cloud API Bundle', sales: '840 sales', revenue: '$84,000', rate: '88%' },
              { name: 'Developer Prediction Core', sales: '412 sales', revenue: '$32,960', rate: '62%' },
              { name: 'Standard Analytics Seat', sales: '812 sales', revenue: '$16,240', rate: '45%' },
            ].map((prod) => (
              <div key={prod.name} className="flex flex-col gap-1.5 text-xs">
                <div className="flex justify-between font-semibold text-neutral-400">
                  <div className="flex flex-col">
                    <span className="text-white font-semibold">{prod.name}</span>
                    <span className="text-[9px] text-neutral-500 mt-0.5">{prod.sales}</span>
                  </div>
                  <span className="text-white font-bold">{prod.revenue}</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-[#6C7CFF]" style={{ width: prod.rate }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Customer Segments bars (col-span-6) */}
        <div className="lg:col-span-6 glass-panel border-white/5 p-6 rounded-[32px] flex flex-col gap-5 select-none">
          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Customer Industry Segments</span>
          
          <div className="flex flex-col gap-4">
            {[
              { segment: 'SaaS Technology', percent: '45%', count: '482 accounts', col: 'bg-[#6C7CFF]' },
              { segment: 'Corporate Finance', percent: '25%', count: '210 accounts', col: 'bg-[#45C7FF]' },
              { segment: 'E-commerce Retail', percent: '20%', count: '184 accounts', col: 'bg-[#30D158]' },
            ].map((seg) => (
              <div key={seg.segment} className="flex flex-col gap-1 text-xs">
                <div className="flex justify-between font-semibold text-neutral-400">
                  <span>{seg.segment}</span>
                  <span className="text-white font-bold">{seg.percent} ({seg.count})</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#6C7CFF] to-[#45C7FF]" style={{ width: seg.percent }} />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* EXECUTIVE PDF REPORT MODAL PREVIEW */}
      <AnimatePresence>
        {showPdfModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setShowPdfModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              className="w-full max-w-3xl h-[85vh] bg-[#0D1117] border border-white/8 rounded-[36px] overflow-hidden flex flex-col shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex justify-between items-center px-8 py-5 border-b border-white/5 bg-[#0D1117]/85 backdrop-blur-md select-none">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-[#6C7CFF] flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  </div>
                  <span className="font-instrument text-lg text-white">Executive Business Report</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      addToast("Document downloaded successfully", "success");
                      setShowPdfModal(false);
                    }}
                    className="px-4 py-2 bg-[#6C7CFF] text-white font-bold text-xs tracking-wider uppercase rounded-xl flex items-center gap-1.5 cursor-pointer hover:bg-[#6C7CFF]/90"
                  >
                    <Download className="w-3.5 h-3.5" /> Download PDF
                  </button>
                  <button
                    onClick={() => setShowPdfModal(false)}
                    className="text-neutral-500 hover:text-white cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* PDF Document body layout */}
              <div className="flex-grow overflow-y-auto p-12 flex flex-col gap-10 bg-white text-slate-900 select-text">
                <div className="border-b-4 border-slate-900 pb-10 flex flex-col gap-4 select-none">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#6C7CFF]">PulseAnalytics AI Platform</span>
                  <h1 className="font-instrument text-5xl font-normal tracking-tight leading-none text-slate-950">
                    Q3 Executive Financial & Analytics Report
                  </h1>
                  <div className="flex justify-between text-xs text-slate-500 font-semibold mt-4">
                    <span>Date: July 9, 2026</span>
                    <span>Workspace: Acme Inc.</span>
                    <span>Class: Confidential Enterprise</span>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <h2 className="text-lg font-bold text-slate-950">1. Executive Business Summary</h2>
                  <p className="text-xs font-light text-slate-600 leading-relaxed">
                    This document summarizes key workspace financial transactions, sales conversions, and analytics anomalies. Q3 growth parameters indicate a stable 12.4% MRR expansion velocity with low customer churn risk alerts.
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <h2 className="text-lg font-bold text-slate-950">2. Financial KPI Metrics</h2>
                  <table className="w-full text-left text-xs border-collapse mt-2">
                    <thead>
                      <tr className="border-b-2 border-slate-900 text-slate-500 font-bold uppercase text-[10px]">
                        <th className="py-2">Metric</th>
                        <th className="py-2">Target value</th>
                        <th className="py-2">Actual value</th>
                        <th className="py-2">Growth Rate</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      <tr>
                        <td className="py-3 font-semibold text-slate-950">Monthly Recurring Revenue</td>
                        <td className="py-3">$210,000</td>
                        <td className="py-3 font-mono">$248,450</td>
                        <td className="py-3 text-[#30D158] font-bold">+18.0%</td>
                      </tr>
                      <tr>
                        <td className="py-3 font-semibold text-slate-950">Conversion Rate</td>
                        <td className="py-3">4.12%</td>
                        <td className="py-3 font-mono">4.92%</td>
                        <td className="py-3 text-[#30D158] font-bold">+0.8%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// B. ANALYTICS WORKSPACE VIEW
function AnalyticsView() {
  const [activeRange, setActiveRange] = useState<'Today' | '7 Days' | '30 Days' | '90 Days' | '1 Year'>('7 Days');
  const [predictRange, setPredictRange] = useState<'7 Days' | '30 Days' | '90 Days'>('30 Days');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isEmpty, setIsEmpty] = useState(false);
  
  // Custom dashboard builder states
  const [customDashboardMetric, setCustomDashboardMetric] = useState('Revenue Trend');
  const [customDashboardChart, setCustomDashboardChart] = useState('Line Chart');
  const [savedDashboards, setSavedDashboards] = useState<string[]>([]);

  // KPI states for count-up simulator
  const [rev, setRev] = useState(210000);
  const [profit, setProfit] = useState(120000);
  const [growth, setGrowth] = useState(6.2);
  const [conversion, setConversion] = useState(4.1);
  const [retention, setRetention] = useState(96);
  const [aiScore, setAiScore] = useState(90);

  const { data: dbOverview } = useQuery({
    queryKey: ['analyticsOverview'],
    queryFn: dashboardService.getDashboardOverview,
  });

  useEffect(() => {
    if (dbOverview) {
      const revMetric = dbOverview.find((m) => m.title === 'Total Revenue');
      const profitMetric = dbOverview.find((m) => m.title === 'Net Profit Margin');
      const growthMetric = dbOverview.find((m) => m.title === 'Customer Growth');
      const conversionMetric = dbOverview.find((m) => m.title === 'Conversion Rate');
      const retentionMetric = dbOverview.find((m) => m.title === 'Customer Retention');
      const scoreMetric = dbOverview.find((m) => m.title === 'AI Business Score');

      if (revMetric) {
        const val = parseFloat(revMetric.value.toString().replace(/[^0-9.]/g, ''));
        if (!isNaN(val)) setRev(val);
      }
      if (profitMetric) {
        const val = parseFloat(profitMetric.value.toString().replace(/[^0-9.]/g, ''));
        if (!isNaN(val)) setProfit(val);
      }
      if (growthMetric) {
        const val = parseFloat(growthMetric.value.toString().replace(/[^0-9.]/g, ''));
        if (!isNaN(val)) setGrowth(val);
      }
      if (conversionMetric) {
        const val = parseFloat(conversionMetric.value.toString().replace(/[^0-9.]/g, ''));
        if (!isNaN(val)) setConversion(val);
      }
      if (retentionMetric) {
        const val = parseFloat(retentionMetric.value.toString().replace(/[^0-9.]/g, ''));
        if (!isNaN(val)) setRetention(val);
      }
      if (scoreMetric) {
        const val = parseFloat(scoreMetric.value.toString().replace(/[^0-9.]/g, ''));
        if (!isNaN(val)) setAiScore(val);
      }
    }
  }, [dbOverview]);

  useEffect(() => {
    const timer = setInterval(() => {
      setRev((prev) => (prev < 248450 ? prev + 410 : 248450));
      setProfit((prev) => (prev < 142800 ? prev + 245 : 142800));
      setGrowth((prev) => (prev < 8.2 ? +(prev + 0.05).toFixed(1) : 8.2));
      setConversion((prev) => (prev < 4.92 ? +(prev + 0.01).toFixed(2) : 4.92));
      setRetention((prev) => (prev < 98.4 ? +(prev + 0.05).toFixed(1) : 98.4));
      setAiScore((prev) => (prev < 96 ? prev + 1 : 96));
    }, 15);
    return () => clearInterval(timer);
  }, []);

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 800);
  };

  const handleSaveDashboard = () => {
    const label = `${customDashboardMetric} (${customDashboardChart})`;
    if (!savedDashboards.includes(label)) {
      setSavedDashboards((prev) => [...prev, label]);
    }
  };

  // 1. Loading Skeleton view
  if (isLoading) {
    return (
      <div className="flex flex-col gap-8 animate-pulse select-none">
        <div className="h-10 w-64 bg-white/5 rounded-2xl" />
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-5">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="h-24 bg-white/3 border border-white/5 rounded-2xl" />
          ))}
        </div>
        <div className="h-64 bg-white/3 border border-white/5 rounded-[32px]" />
      </div>
    );
  }

  // 2. Empty State view
  if (isEmpty) {
    return (
      <div className="flex flex-col items-center justify-center p-12 select-none text-center min-h-[60vh] gap-4">
        <AlertTriangle className="w-12 h-12 text-neutral-500 opacity-40 mb-2" />
        <h2 className="font-instrument text-2xl font-light text-white">No analytics available</h2>
        <p className="text-xs text-neutral-400 max-w-sm leading-relaxed">
          Connect your database integrations or upload CSV workspace logs to begin generating AI predictions.
        </p>
        <div className="flex gap-3 mt-2">
          <button onClick={() => setIsEmpty(false)} className="px-4 py-2 bg-white text-slate-950 font-bold text-xs uppercase tracking-wide rounded-xl cursor-pointer">
            Mock Database
          </button>
          <button onClick={handleRefresh} className="px-4 py-2 bg-white/5 border border-white/8 text-white font-bold text-xs uppercase tracking-wide rounded-xl cursor-pointer">
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative flex flex-col gap-8 ${isFullscreen ? 'fixed inset-0 z-50 bg-[#05070B] p-8 overflow-y-auto' : ''}`}>
      
      {/* 1. Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 select-none">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <h1 className="font-instrument text-3xl sm:text-4xl font-normal text-white">Business Analytics</h1>
            
            {/* Toggles for showing loader and empty state */}
            <div className="flex gap-2 text-[8px] font-bold uppercase tracking-wider ml-4">
              <button onClick={() => setIsLoading(true)} className="px-2 py-0.5 rounded bg-white/5 border border-white/8 text-neutral-400 hover:text-white cursor-pointer">
                Load Loader
              </button>
              <button onClick={() => setIsEmpty(true)} className="px-2 py-0.5 rounded bg-white/5 border border-white/8 text-neutral-400 hover:text-white cursor-pointer">
                Load Empty
              </button>
            </div>
          </div>
          <p className="text-xs text-neutral-400 font-light">
            Monitor business performance with real-time AI-powered insights.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button className="px-4 py-2.5 bg-white/3 border border-white/5 hover:bg-white/5 text-xs font-semibold rounded-2xl cursor-pointer">
            Export
          </button>
          <button className="px-4 py-2.5 bg-white/3 border border-white/5 hover:bg-white/5 text-xs font-semibold rounded-2xl cursor-pointer">
            Schedule Report
          </button>
          <button className="px-4 py-2.5 bg-white/3 border border-white/5 hover:bg-white/5 text-xs font-semibold rounded-2xl cursor-pointer">
            Share Dashboard
          </button>
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="w-9 h-9 bg-white/3 border border-white/5 hover:bg-white/5 rounded-2xl flex items-center justify-center cursor-pointer"
            title="Toggle Fullscreen"
          >
            <Maximize2 className="w-4 h-4 text-neutral-400" />
          </button>
        </div>
      </div>

      {/* 2. Date Controls filter toolbar */}
      <div className="glass-panel border-white/5 p-3.5 rounded-2xl flex flex-wrap items-center justify-between gap-4 select-none">
        <div className="flex flex-wrap items-center gap-1.5">
          <div className="flex items-center gap-1 px-3 py-1.5 text-xs text-neutral-400 border border-white/5 rounded-xl bg-white/2 mr-1">
            <Calendar className="w-3.5 h-3.5 text-neutral-500" /> Date controls
          </div>
          {(['Today', '7 Days', '30 Days', '90 Days', '1 Year'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setActiveRange(range)}
              className={`px-3.5 py-1.5 text-[10px] font-bold tracking-wider rounded-xl cursor-pointer transition-colors ${
                activeRange === range ? 'bg-white/10 text-white shadow-md' : 'text-neutral-400 hover:text-white'
              }`}
            >
              {range}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button className="px-3.5 py-1.5 text-[10px] bg-white/2 border border-white/5 text-neutral-400 hover:text-white font-bold tracking-wider uppercase rounded-xl cursor-pointer">
            Compare Previous Period
          </button>
          <button
            onClick={handleRefresh}
            className="w-8 h-8 rounded-xl bg-white/3 border border-white/5 flex items-center justify-center hover:bg-white/5 cursor-pointer text-neutral-400 hover:text-white transition-colors"
            title="Refresh Database Connection"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 3. TOP KPI SECTION ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5 select-none">
        {[
          { title: 'Total Revenue', val: `$${rev.toLocaleString()}`, change: '+18% MoM', sparkline: [10, 15, 12, 18, 20, 24] },
          { title: 'Net Profit', val: `$${profit.toLocaleString()}`, change: '+12% MoM', sparkline: [8, 10, 9, 14, 13, 16] },
          { title: 'Customer Growth', val: `+${growth}%`, change: '+1.5% dev', sparkline: [4, 6, 5, 8, 7, 9.2] },
          { title: 'Conversion Rate', val: `${conversion}%`, change: '+0.8% MoM', sparkline: [3.8, 4.1, 4.0, 4.5, 4.3, 4.92] },
          { title: 'Customer Retention', val: `${retention}%`, change: '+0.5% MoM', sparkline: [95, 96, 95.8, 97, 98, 98.4] },
          { title: 'AI Business Score', val: `${aiScore}/100`, change: 'Optimal parameters', sparkline: [88, 90, 89, 93, 94, 96] },
        ].map((kpi) => (
          <div key={kpi.title} className="glass-panel border-white/5 p-4.5 rounded-2xl flex flex-col gap-2 relative overflow-hidden bg-[#121826]/20">
            <div className="flex justify-between items-center text-neutral-500">
              <span className="text-[9px] font-bold uppercase tracking-widest">{kpi.title}</span>
              <span className="text-[#30D158] text-[9px] font-bold">{kpi.change}</span>
            </div>
            
            <div className="flex justify-between items-end mt-1">
              <span className="text-lg font-light text-white font-sans">{kpi.val}</span>
              
              <div className="w-12 h-6">
                <svg className="w-full h-full animate-pulse" viewBox="0 0 100 40">
                  <path
                    d={`M ${kpi.sparkline.map((val, idx) => `${(idx * 100) / (kpi.sparkline.length - 1)},${40 - (val / Math.max(...kpi.sparkline)) * 30}`).join(' L ')}`}
                    fill="none"
                    stroke="#6C7CFF"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 4. MAIN ANALYTICS GRID LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left: Revenue Trend & Predictive line (col-span-8) */}
        <div className="lg:col-span-8 glass-panel border-white/5 p-6 rounded-[32px] flex flex-col justify-between gap-6 relative">
          <div className="flex justify-between items-center select-none">
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Revenue predictive forecast</span>
              <span className="text-sm font-semibold text-white">Historical values & shaded confidence boundaries</span>
            </div>

            <div className="flex bg-white/3 border border-white/5 p-1 rounded-2xl">
              {(['7 Days', '30 Days', '90 Days'] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setPredictRange(r)}
                  className={`px-3 py-1 text-[9px] font-bold tracking-wider rounded-xl cursor-pointer ${
                    predictRange === r ? 'bg-white/10 text-white shadow-md' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {r} model
                </button>
              ))}
            </div>
          </div>

          {/* Area chart with shaded confidence interval */}
          <div className="h-60 w-full relative mt-4">
            <svg className="w-full h-full" viewBox="0 0 500 150" preserveAspectRatio="none">
              
              {/* Shaded confidence boundary interval */}
              <polygon
                points="0,140 100,120 200,130 300,90 400,95 500,45 500,10 400,60 300,50 200,90 100,95 0,110"
                fill="rgba(108,124,255,0.08)"
              />
              
              {/* Main revenue line path */}
              <path
                d="M 0,125 Q 100,107.5 200,110 T 300,70 T 400,77.5 T 500,27.5"
                fill="none"
                stroke="#6C7CFF"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              
              {/* Predictive Forecast dashed projection line */}
              <path
                d="M 500,27.5 L 560,10"
                fill="none"
                stroke="#45C7FF"
                strokeWidth="3.5"
                strokeDasharray="4 4"
              />
              
              {/* Core point */}
              <circle cx="500" cy="27.5" r="4.5" fill="#45C7FF" />
            </svg>
          </div>
        </div>

        {/* Right: AI insights overlay (col-span-4) */}
        <div className="lg:col-span-4 glass-panel border-white/5 p-6 rounded-[32px] flex flex-col justify-between gap-5 relative overflow-hidden bg-[#121826]/30">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#6C7CFF]/5 to-transparent pointer-events-none" />
          
          <div className="flex justify-between items-center select-none">
            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">AI analysis matrix</span>
            <span className="px-2.5 py-0.5 rounded bg-[#30D158]/10 border border-[#30D158]/20 text-[9px] font-bold text-[#30D158] uppercase select-none">
              97% Confidence
            </span>
          </div>

          <h3 className="font-instrument text-2xl font-light text-white leading-normal select-none">
            Business Summary
          </h3>

          <div className="flex flex-col gap-3 font-sans text-xs text-neutral-400">
            <div className="flex gap-2.5 items-start">
              <div className="w-1.5 h-1.5 rounded-full bg-[#6C7CFF] mt-1.5 flex-shrink-0" />
              <span>Revenue increased by 18% MoM.</span>
            </div>
            <div className="flex gap-2.5 items-start">
              <div className="w-1.5 h-1.5 rounded-full bg-[#6C7CFF] mt-1.5 flex-shrink-0" />
              <span>Enterprise customers contributed 43% of total revenue.</span>
            </div>
            <div className="flex gap-2.5 items-start">
              <div className="w-1.5 h-1.5 rounded-full bg-[#6C7CFF] mt-1.5 flex-shrink-0" />
              <span>Marketing ROI improved by 12% across channels.</span>
            </div>
            <div className="flex gap-2.5 items-start bg-[#6C7CFF]/5 border border-[#6C7CFF]/15 p-3 rounded-xl mt-1 text-slate-300">
              <Sparkles className="w-4 h-4 text-[#6C7CFF] flex-shrink-0 mt-0.5" />
              <p>
                <strong>Recommendation:</strong> Increase marketing budget allocations in South Asia regions.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* 5. ANOMALY DETECTION & RADAR MATRIX GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left: AI Anomaly Detection alerts list (col-span-5) */}
        <div className="lg:col-span-5 glass-panel border-white/5 p-6 rounded-[32px] flex flex-col justify-between gap-5">
          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest select-none">AI Anomaly alert log</span>
          
          <div className="flex flex-col gap-4 text-xs font-sans h-[220px] overflow-y-auto pr-1">
            {[
              { text: 'Unusual checkout traffic spike detected from Munich', date: '3m ago', severity: 'High', col: 'bg-[#FF5A5F]/15 border-[#FF5A5F]/20 text-[#FF5A5F]' },
              { text: 'Regional MRR transaction drop warning', date: '1 hour ago', severity: 'Medium', col: 'bg-[#F7B500]/15 border-[#F7B500]/20 text-[#F7B500]' },
              { text: 'Client checkout session duration deviation', date: '4 hours ago', severity: 'Low', col: 'bg-[#30D158]/15 border-[#30D158]/20 text-[#30D158]' },
            ].map((an, idx) => (
              <div key={idx} className="p-3.5 border border-white/5 bg-white/2 rounded-2xl flex flex-col gap-2">
                <div className="flex justify-between items-center select-none">
                  <span className={`px-2 py-0.5 rounded text-[8px] font-bold border uppercase tracking-wider ${an.col}`}>
                    {an.severity}
                  </span>
                  <span className="text-neutral-500 text-[10px]">{an.date}</span>
                </div>
                <p className="text-slate-300 font-semibold text-[11px] leading-normal select-text">{an.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Radar Chart polygon & Heatmap grid (col-span-7) */}
        <div className="lg:col-span-7 glass-panel border-white/5 p-6 rounded-[32px] flex flex-col justify-between gap-6 select-none">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Client engagement radar vectors</span>
            <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Multi-variant matrix</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-around gap-6 py-2">
            
            {/* SVG Radar Chart Mockup */}
            <div className="w-32 h-32 relative">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <polygon points="50,10 90,40 75,85 25,85 10,40" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                <polygon points="50,25 80,48 68,75 32,75 20,48" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                
                {/* Active radar index polygon */}
                <polygon points="50,15 82,45 62,80 38,70 18,35" fill="rgba(108,124,255,0.18)" stroke="#6C7CFF" strokeWidth="2" />
                
                {/* Dots */}
                <circle cx="50" cy="15" r="2.5" fill="#45C7FF" />
                <circle cx="82" cy="45" r="2.5" fill="#45C7FF" />
              </svg>
            </div>

            {/* Micro Heatmap activity grid */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-wider mb-1 block">Hourly transaction density</span>
              <div className="grid grid-cols-6 gap-1 w-44">
                {Array.from({ length: 18 }).map((_, i) => {
                  const colors = ['bg-[#6C7CFF]/5', 'bg-[#6C7CFF]/15', 'bg-[#6C7CFF]/35', 'bg-[#6C7CFF]/70'];
                  const bg = colors[Math.floor(Math.random() * colors.length)];
                  return <div key={i} className={`h-4.5 rounded-sm transition-all ${bg}`} />;
                })}
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* 6. TREEMAP & REGIONAL METRICS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch select-none">
        
        {/* Treemap (col-span-6) */}
        <div className="lg:col-span-6 glass-panel border-white/5 p-6 rounded-[32px] flex flex-col gap-4">
          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Workspace revenue share treemap</span>
          
          <div className="grid grid-cols-3 gap-2 h-44 mt-2">
            <div className="col-span-2 bg-[#6C7CFF]/15 border border-[#6C7CFF]/20 p-3 rounded-2xl flex flex-col justify-between">
              <span className="text-[9px] font-bold uppercase tracking-wider text-neutral-400">Enterprise Core</span>
              <span className="text-sm font-semibold text-white font-mono">$106.8K (43%)</span>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex-1 bg-[#45C7FF]/15 border border-[#45C7FF]/20 p-3 rounded-2xl flex flex-col justify-between">
                <span className="text-[8px] font-bold uppercase text-neutral-400">Business</span>
                <span className="text-xs font-semibold text-white font-mono">$86.9K</span>
              </div>
              <div className="flex-1 bg-[#30D158]/15 border border-[#30D158]/20 p-3 rounded-2xl flex flex-col justify-between">
                <span className="text-[8px] font-bold uppercase text-neutral-400">Startup</span>
                <span className="text-xs font-semibold text-white font-mono">$37.2K</span>
              </div>
            </div>
          </div>
        </div>

        {/* Region lists (col-span-6) */}
        <div className="lg:col-span-6 glass-panel border-white/5 p-6 rounded-[32px] flex flex-col gap-5">
          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Active Revenue by Region</span>
          
          <div className="flex flex-col gap-4">
            {[
              { name: 'North America (US/CA)', rate: '85%', total: '$106,450', code: 'US' },
              { name: 'European Union (EMEA)', rate: '65%', total: '$81,200', code: 'EU' },
              { name: 'Asia Pacific (APAC)', rate: '45%', total: '$56,240', code: 'APAC' },
            ].map((region) => (
              <div key={region.code} className="flex flex-col gap-1.5 text-xs">
                <div className="flex justify-between items-baseline font-semibold text-neutral-400">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                    <span className="text-white font-semibold">{region.name}</span>
                  </div>
                  <span className="text-white font-bold">{region.total}</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#6C7CFF] to-[#45C7FF]" style={{ width: region.rate }} />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 7. CUSTOM REPORT BUILDER CONSOLE */}
      <div className="glass-panel border-white/5 p-6 rounded-[32px] flex flex-col gap-6 select-none">
        <div className="flex flex-col gap-0.5">
          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Custom report query builder</span>
          <span className="text-sm font-semibold text-white">Assemble parameters for custom layout screens</span>
        </div>

        <div className="flex flex-wrap items-end gap-5 text-xs font-semibold">
          <div className="flex-1 min-w-[150px] flex flex-col gap-2">
            <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider">Metrics Parameter</label>
            <select
              value={customDashboardMetric}
              onChange={(e) => setCustomDashboardMetric(e.target.value)}
              className="px-3.5 py-2.5 bg-[#0D1117] border border-white/5 rounded-xl text-slate-300 focus:outline-none cursor-pointer w-full"
            >
              <option>Revenue Trend</option>
              <option>Net Profit Value</option>
              <option>Conversion Funnel</option>
              <option>Customer Retention</option>
            </select>
          </div>

          <div className="flex-1 min-w-[150px] flex flex-col gap-2">
            <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider">Chart Projection</label>
            <select
              value={customDashboardChart}
              onChange={(e) => setCustomDashboardChart(e.target.value)}
              className="px-3.5 py-2.5 bg-[#0D1117] border border-white/5 rounded-xl text-slate-300 focus:outline-none cursor-pointer w-full"
            >
              <option>Line Chart</option>
              <option>Area Chart</option>
              <option>Treemap</option>
              <option>Radar Grid</option>
            </select>
          </div>

          <button
            onClick={handleSaveDashboard}
            className="px-5 py-3 bg-white text-slate-950 font-bold uppercase tracking-wider rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
          >
            Save Layout Dashboard
          </button>
        </div>

        {/* Saved layouts list */}
        {savedDashboards.length > 0 && (
          <div className="flex flex-col gap-2.5 border-t border-white/5 pt-4">
            <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-wider">Saved Dashboards list</span>
            <div className="flex flex-wrap gap-2 text-[10px] font-bold">
              {savedDashboards.map((label, idx) => (
                <div key={idx} className="px-3 py-1.5 bg-[#6C7CFF]/15 border border-[#6C7CFF]/20 rounded-lg text-white">
                  {label}
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

    </div>
  );
}

// C. CUSTOMERS CRM VIEW
interface Customer {
  id: string;
  name: string;
  company: string;
  email: string;
  country: string;
  plan: 'Enterprise' | 'Pro' | 'Starter';
  revenue: number;
  status: 'Active' | 'Trial' | 'Expired' | 'Suspended';
  industry: 'Technology' | 'Finance' | 'E-commerce' | 'Healthcare';
  lastActive: string;
  aiScore: number;
  avatar: string;
}

function CustomersView() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [selectedCust, setSelectedCust] = useState<Customer | null>(null);
  
  // Search & Filter state variables
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterPlan, setFilterPlan] = useState('All');
  const [filterIndustry, setFilterIndustry] = useState('All');
  const [filterRegion, setFilterRegion] = useState('All');
  const [sortBy, setSortBy] = useState('Name');

  // Checkboxes list selections state
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  
  // Add Customer Form Modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newCompany, setNewCompany] = useState('');
  const [newPlan, setNewPlan] = useState<'Enterprise' | 'Pro' | 'Starter'>('Starter');
  const [newIndustry, setNewIndustry] = useState<'Technology' | 'Finance' | 'E-commerce' | 'Healthcare'>('Technology');

  const { data: dbCustomers } = useQuery({
    queryKey: ['customers'],
    queryFn: customersService.getCustomers,
  });

  useEffect(() => {
    if (dbCustomers) {
      const mapped = dbCustomers.map((c: any) => ({
        id: c.id,
        name: c.name,
        company: c.company,
        email: c.email,
        country: c.country || 'United States',
        plan: c.plan || 'Starter',
        revenue: c.revenue || c.mrr || 900,
        status: (c.status === 'Churn Risk' ? 'Trial' : c.status === 'Inactive' ? 'Expired' : 'Active') as 'Active' | 'Trial' | 'Expired' | 'Suspended',
        industry: c.industry || 'Technology',
        lastActive: 'Just now',
        aiScore: c.aiScore || 90,
        avatar: c.avatar || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80',
      }));
      setCustomers(mapped);
    }
  }, [dbCustomers]);

  const handleAddCustomer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newEmail || !newCompany) return;

    const payload = {
      name: newName,
      company: newCompany,
      email: newEmail,
      status: 'Active' as const,
      value: newPlan === 'Enterprise' ? '$12,400' : newPlan === 'Pro' ? '$4,500' : '$900',
      activity: 'High',
      industry: newIndustry,
      mrr: newPlan === 'Enterprise' ? 12000 : newPlan === 'Pro' ? 4500 : 900,
    };

    try {
      const resp = await customersService.addCustomer(payload);
      const newCust: Customer = {
        id: resp.id,
        name: resp.name,
        company: resp.company,
        email: resp.email,
        country: 'United States',
        plan: newPlan,
        revenue: newPlan === 'Enterprise' ? 12000 : newPlan === 'Pro' ? 4500 : 900,
        status: 'Active',
        industry: newIndustry,
        lastActive: 'Just now',
        aiScore: 95,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80',
      };
      setCustomers((prev) => [newCust, ...prev]);
      setIsAddModalOpen(false);
      
      // Clear inputs
      setNewName('');
      setNewEmail('');
      setNewCompany('');
    } catch (err) {
      // Fallback fallback
    }
  };

  const handleResetFilters = () => {
    setSearch('');
    setFilterStatus('All');
    setFilterPlan('All');
    setFilterIndustry('All');
    setFilterRegion('All');
    setSortBy('Name');
  };

  // Perform filtration logic
  const filtered = customers.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || 
                          c.company.toLowerCase().includes(search.toLowerCase()) ||
                          c.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filterStatus === 'All' || c.status === filterStatus;
    const matchesPlan = filterPlan === 'All' || c.plan === filterPlan;
    const matchesIndustry = filterIndustry === 'All' || c.industry === filterIndustry;
    const matchesRegion = filterRegion === 'All' || c.country === filterRegion;
    return matchesSearch && matchesStatus && matchesPlan && matchesIndustry && matchesRegion;
  });

  // Perform sorting logic
  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'Name') return a.name.localeCompare(b.name);
    if (sortBy === 'Revenue') return b.revenue - a.revenue;
    if (sortBy === 'AI Score') return b.aiScore - a.aiScore;
    return 0;
  });

  const toggleSelectRow = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (checkedIds.length === sorted.length) {
      setCheckedIds([]);
    } else {
      setCheckedIds(sorted.map((c) => c.id));
    }
  };

  const handleBulkDelete = async () => {
    try {
      await Promise.all(checkedIds.map((id) => customersService.deleteCustomer(id)));
      setCustomers((prev) => prev.filter((c) => !checkedIds.includes(c.id)));
      setCheckedIds([]);
    } catch (e) {
      // Catch deletion error
    }
  };

  return (
    <div className="relative flex flex-col gap-8">
      
      {/* 1. Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 select-none">
        <div className="flex flex-col gap-1">
          <h1 className="font-instrument text-3xl sm:text-4xl font-normal text-white">Customers</h1>
          <p className="text-xs text-neutral-400 font-light">
            Manage customer relationships, monitor engagement and analyze business growth.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2.5 bg-white text-slate-950 font-bold text-xs tracking-wider uppercase rounded-2xl flex items-center gap-1.5 hover:opacity-90 transition-opacity cursor-pointer shadow-lg"
          >
            <Plus className="w-4 h-4 text-slate-950" /> Add Customer
          </button>
          <button className="px-4 py-2.5 bg-white/3 border border-white/5 hover:bg-white/5 text-xs font-semibold rounded-2xl cursor-pointer">
            Import CSV
          </button>
          <button className="px-4 py-2.5 bg-white/3 border border-white/5 hover:bg-white/5 text-xs font-semibold rounded-2xl cursor-pointer">
            Export
          </button>
        </div>
      </div>

      {/* 2. Top Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 select-none">
        {[
          { title: 'Total Customers', val: '12,420', change: '+8%', sparkline: [10, 15, 12, 18, 20, 24] },
          { title: 'New This Month', val: '1,840', change: '+12%', sparkline: [5, 8, 12, 10, 14, 18] },
          { title: 'Retention Rate', val: '98.4%', change: '+0.5%', sparkline: [95, 96, 95.8, 97, 98, 98.4] },
          { title: 'Avg Customer Value', val: '$2,810', change: '+4%', sparkline: [2200, 2400, 2300, 2600, 2700, 2810] },
        ].map((metric) => (
          <div key={metric.title} className="glass-panel border-white/5 p-5 rounded-3xl flex flex-col gap-3 relative overflow-hidden">
            <div className="flex justify-between items-center text-neutral-500">
              <span className="text-[9px] font-bold uppercase tracking-widest">{metric.title}</span>
              <span className="text-[#30D158] text-[10px] font-bold">{metric.change}</span>
            </div>

            <div className="flex justify-between items-end mt-1">
              <span className="text-2xl font-light text-white font-sans">{metric.val}</span>
              
              {/* Sparkline Graph */}
              <div className="w-16 h-8">
                <svg className="w-full h-full" viewBox="0 0 100 40">
                  <path
                    d={`M ${metric.sparkline.map((val, idx) => `${(idx * 100) / (metric.sparkline.length - 1)},${40 - (val / Math.max(...metric.sparkline)) * 30}`).join(' L ')}`}
                    fill="none"
                    stroke="#6C7CFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Customer Segments List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 select-none">
        {[
          { title: 'Enterprise Tier', count: '240 accounts', share: '43% rev', change: '+15%' },
          { title: 'Business Tier', count: '1,240 accounts', share: '35% rev', change: '+12%' },
          { title: 'Startup Tier', count: '4,120 accounts', share: '15% rev', change: '+18%' },
          { title: 'Individual Tier', count: '6,820 accounts', share: '7% rev', change: '+5%' },
        ].map((seg) => (
          <div key={seg.title} className="glass-panel border-white/3 p-4 rounded-2xl flex flex-col gap-1 bg-[#121826]/40">
            <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-wide">{seg.title}</span>
            <span className="text-sm font-semibold text-white mt-1">{seg.count}</span>
            <div className="flex justify-between text-[10px] text-neutral-500 font-semibold mt-1">
              <span>{seg.share}</span>
              <span className="text-[#30D158]">{seg.change}</span>
            </div>
          </div>
        ))}
      </div>

      {/* 4. Search & Filters Toolbar */}
      <div className="glass-panel border-white/5 p-4 rounded-2xl flex flex-wrap items-center gap-4 select-none">
        
        {/* Search */}
        <div className="relative flex-grow min-w-[200px]">
          <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search name, company, email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white/3 border border-white/5 rounded-xl text-xs placeholder:text-neutral-600 focus:outline-none"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          
          <div className="flex items-center gap-1 bg-white/3 border border-white/5 px-3 py-2 rounded-xl text-neutral-400">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-transparent focus:outline-none text-slate-300 font-semibold cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Trial">Trial</option>
              <option value="Expired">Expired</option>
              <option value="Suspended">Suspended</option>
            </select>
          </div>

          <div className="flex items-center gap-1 bg-white/3 border border-white/5 px-3 py-2 rounded-xl text-neutral-400">
            <select
              value={filterPlan}
              onChange={(e) => setFilterPlan(e.target.value)}
              className="bg-transparent focus:outline-none text-slate-300 font-semibold cursor-pointer"
            >
              <option value="All">All Plans</option>
              <option value="Enterprise">Enterprise</option>
              <option value="Pro">Pro</option>
              <option value="Starter">Starter</option>
            </select>
          </div>

          <div className="flex items-center gap-1 bg-white/3 border border-white/5 px-3 py-2 rounded-xl text-neutral-400">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent focus:outline-none text-slate-300 font-semibold cursor-pointer"
            >
              <option value="Name">Sort: Name</option>
              <option value="Revenue">Sort: Revenue</option>
              <option value="AI Score">Sort: AI Score</option>
            </select>
          </div>

          <button
            onClick={handleResetFilters}
            className="px-3.5 py-2 bg-white/5 border border-white/8 hover:bg-white/10 rounded-xl text-neutral-300 font-bold uppercase tracking-wider cursor-pointer"
          >
            Reset
          </button>
        </div>

      </div>

      {/* 5. Bulk Actions Floating Bar */}
      <AnimatePresence>
        {checkedIds.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-[#0D1117] border border-white/8 px-6 py-3 rounded-full shadow-2xl flex items-center gap-4 text-xs font-semibold tracking-wide"
          >
            <span className="text-neutral-400">{checkedIds.length} items checked</span>
            <div className="w-px h-4 bg-white/10" />
            <button
              onClick={handleBulkDelete}
              className="flex items-center gap-1.5 text-[#FF5A5F] hover:opacity-80 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" /> Delete selected
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 6. Customer Enterprise Table */}
      <div className="glass-panel border-white/5 rounded-3xl overflow-hidden shadow-xl select-none">
        
        {/* Desktop View Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="border-b border-white/5 bg-white/2 text-neutral-500 font-bold uppercase tracking-wider sticky top-0 z-10">
              <tr>
                <th className="px-6 py-4.5 w-10">
                  <input
                    type="checkbox"
                    checked={checkedIds.length === sorted.length && sorted.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded bg-white/5 border-white/10 text-[#6C7CFF]"
                  />
                </th>
                <th className="px-6 py-4.5">Customer / Company</th>
                <th className="px-6 py-4.5">Plan</th>
                <th className="px-6 py-4.5">Revenue</th>
                <th className="px-6 py-4.5">Status</th>
                <th className="px-6 py-4.5">Last Active</th>
                <th className="px-6 py-4.5">AI Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/3 font-sans">
              {sorted.length > 0 ? (
                sorted.map((cust) => {
                  const isChecked = checkedIds.includes(cust.id);
                  return (
                    <tr
                      key={cust.id}
                      onClick={() => setSelectedCust(cust)}
                      className={`hover:bg-white/2 cursor-pointer transition-colors group ${
                        isChecked ? 'bg-[#6C7CFF]/5' : ''
                      }`}
                    >
                      <td className="px-6 py-4.5" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleSelectRow(cust.id)}
                          className="rounded bg-white/5 border-white/10 text-[#6C7CFF]"
                        />
                      </td>
                      <td className="px-6 py-4.5 flex items-center gap-3">
                        <img
                          src={cust.avatar}
                          alt={cust.name}
                          className="w-8 h-8 rounded-full object-cover border border-white/10 flex-shrink-0"
                        />
                        <div className="flex flex-col">
                          <span className="font-semibold text-slate-200 group-hover:text-white transition-colors">{cust.name}</span>
                          <span className="text-[10px] text-neutral-500 font-medium">{cust.company} • {cust.email}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4.5 font-semibold text-white">{cust.plan}</td>
                      <td className="px-6 py-4.5 font-mono text-neutral-300">${cust.revenue.toLocaleString()}</td>
                      <td className="px-6 py-4.5">
                        <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                          cust.status === 'Active' ? 'bg-[#30D158]/10 text-[#30D158]' :
                          cust.status === 'Trial' ? 'bg-[#45C7FF]/10 text-[#45C7FF]' : 'bg-[#FF5A5F]/10 text-[#FF5A5F]'
                        }`}>
                          {cust.status}
                        </span>
                      </td>
                      <td className="px-6 py-4.5 text-neutral-400 font-medium">{cust.lastActive}</td>
                      <td className="px-6 py-4.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-white font-semibold">{cust.aiScore}%</span>
                          <div className="h-1.5 w-16 bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-[#6C7CFF]" style={{ width: `${cust.aiScore}%` }} />
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-neutral-500 font-semibold select-none">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <AlertTriangle className="w-8 h-8 opacity-40 mb-1" />
                      <span>No customers match search parameters.</span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile View: Transform table columns to card items */}
        <div className="block md:hidden p-4 flex flex-col gap-4">
          {sorted.length > 0 ? (
            sorted.map((cust) => (
              <div
                key={cust.id}
                onClick={() => setSelectedCust(cust)}
                className="p-4 rounded-2xl border border-white/5 bg-[#121826]/30 flex flex-col gap-3.5 hover:border-white/10 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={cust.avatar}
                    alt={cust.name}
                    className="w-10 h-10 rounded-full object-cover border border-white/10"
                  />
                  <div className="flex flex-col">
                    <span className="font-semibold text-white">{cust.name}</span>
                    <span className="text-[10px] text-neutral-500">{cust.company}</span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center text-[10px] border-t border-white/3 pt-3">
                  <div className="flex flex-col">
                    <span className="text-neutral-500 uppercase tracking-wider font-bold">Plan / Revenue</span>
                    <span className="text-white font-semibold mt-0.5">{cust.plan} • ${cust.revenue.toLocaleString()}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${
                    cust.status === 'Active' ? 'bg-[#30D158]/10 border-[#30D158]/20 text-[#30D158]' : 'bg-[#FF5A5F]/10 border-[#FF5A5F]/20 text-[#FF5A5F]'
                  }`}>
                    {cust.status}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <span className="text-center text-xs text-neutral-500 py-6">No customers found.</span>
          )}
        </div>

      </div>

      {/* 7. Upgraded Details Drawer slide-over */}
      <AnimatePresence>
        {selectedCust && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs"
              onClick={() => setSelectedCust(null)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-[#0D1117]/95 border-l border-white/8 backdrop-blur-3xl z-50 p-8 shadow-2xl flex flex-col gap-6 overflow-y-auto"
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-4 select-none">
                <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Customer Profile Drawer</span>
                <button
                  onClick={() => setSelectedCust(null)}
                  className="text-neutral-500 hover:text-white transition-colors cursor-pointer text-xs font-semibold"
                >
                  Close
                </button>
              </div>

              {/* Profile Card */}
              <div className="flex items-center gap-4">
                <img
                  src={selectedCust.avatar}
                  alt={selectedCust.name}
                  className="w-14 h-14 rounded-full object-cover border border-white/10 shadow-md select-none"
                />
                <div className="flex flex-col">
                  <h3 className="text-lg font-semibold text-white leading-tight">{selectedCust.name}</h3>
                  <span className="text-xs text-neutral-400 mt-0.5">{selectedCust.company} • {selectedCust.email}</span>
                </div>
              </div>

              {/* CRM KPIs details */}
              <div className="grid grid-cols-3 gap-4 border-y border-white/5 py-5 select-none text-center">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-wider">Plan Option</span>
                  <span className="text-xs font-semibold text-white">{selectedCust.plan}</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-wider">Total MRR</span>
                  <span className="text-xs font-semibold text-white">${selectedCust.revenue.toLocaleString()}</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-wider">AI Health Score</span>
                  <span className="text-xs font-semibold text-[#30D158]">{selectedCust.aiScore}%</span>
                </div>
              </div>

              {/* AI Churn Insights overlay */}
              <div className="flex flex-col gap-2.5">
                <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest select-none">AI Health Summary</span>
                <div className="p-4 border border-[#6C7CFF]/15 bg-[#6C7CFF]/5 rounded-2xl flex flex-col gap-3 text-xs">
                  <div className="flex justify-between select-none">
                    <span className="font-bold text-white flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-[#6C7CFF]" /> High-Value Account
                    </span>
                    <span className="font-bold text-neutral-500">Confidence: 97%</span>
                  </div>
                  <p className="text-neutral-300 leading-relaxed select-text">
                    Churn Risk is low. Customer show continuous API queries traffic expansion (+12.4% query velocity monthly). Recommended action: Offer Enterprise licensing seat upgrade.
                  </p>
                </div>
              </div>

              {/* Subscription Revenue Chart history */}
              <div className="flex flex-col gap-2 select-none">
                <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Monthly checkout timeline values</span>
                <div className="h-16 w-full mt-1 bg-white/2 border border-white/3 rounded-xl p-3">
                  <svg className="w-full h-full" viewBox="0 0 100 40">
                    <path d="M 0,35 Q 25,28 50,15 T 100,5" fill="none" stroke="#45C7FF" strokeWidth="2" />
                    <path d="M 0,35 Q 25,28 50,15 T 100,5 L 100,40 L 0,40 Z" fill="rgba(69,199,255,0.05)" />
                  </svg>
                </div>
              </div>

              {/* Activity timelines logs */}
              <div className="flex flex-col gap-3">
                <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest select-none">Client engagement activities</span>
                <div className="flex flex-col gap-2.5 text-[11px] font-sans">
                  <div className="flex gap-3.5 items-start">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#30D158] mt-1 flex-shrink-0" />
                    <div className="flex flex-col">
                      <span className="font-semibold text-white">Logged into workspace console</span>
                      <span className="text-[9px] text-neutral-500">2 minutes ago</span>
                    </div>
                  </div>
                  <div className="flex gap-3.5 items-start">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#30D158] mt-1 flex-shrink-0" />
                    <div className="flex flex-col">
                      <span className="font-semibold text-white">Downloaded export CSV data sheet</span>
                      <span className="text-[9px] text-neutral-500">1 day ago</span>
                    </div>
                  </div>
                </div>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 8. Add Customer Modal Dialog Form */}
      <AnimatePresence>
        {isAddModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] bg-black/60 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setIsAddModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="w-full max-w-md bg-[#0D1117] border border-white/8 rounded-[28px] overflow-hidden p-6 shadow-2xl flex flex-col gap-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-3 select-none">
                <span className="text-xs font-bold text-white uppercase tracking-wider">Add New Customer</span>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="text-neutral-500 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleAddCustomer} className="flex flex-col gap-4 text-xs font-semibold">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter name"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="px-3.5 py-2.5 bg-white/3 border border-white/5 rounded-xl text-white focus:outline-none placeholder:text-neutral-600"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider">Corporate Email</label>
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    className="px-3.5 py-2.5 bg-white/3 border border-white/5 rounded-xl text-white focus:outline-none placeholder:text-neutral-600"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider">Company Brand</label>
                  <input
                    type="text"
                    required
                    placeholder="Company name"
                    value={newCompany}
                    onChange={(e) => setNewCompany(e.target.value)}
                    className="px-3.5 py-2.5 bg-white/3 border border-white/5 rounded-xl text-white focus:outline-none placeholder:text-neutral-600"
                  />
                </div>

                <div className="flex gap-4">
                  <div className="flex-1 flex flex-col gap-1.5">
                    <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider">Plan</label>
                    <select
                      value={newPlan}
                      onChange={(e) => setNewPlan(e.target.value as any)}
                      className="px-3 py-2 bg-[#0D1117] border border-white/5 rounded-xl text-slate-300 cursor-pointer"
                    >
                      <option>Starter</option>
                      <option>Pro</option>
                      <option>Enterprise</option>
                    </select>
                  </div>
                  <div className="flex-1 flex flex-col gap-1.5">
                    <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider">Industry</label>
                    <select
                      value={newIndustry}
                      onChange={(e) => setNewIndustry(e.target.value as any)}
                      className="px-3 py-2 bg-[#0D1117] border border-white/5 rounded-xl text-slate-300 cursor-pointer"
                    >
                      <option>Technology</option>
                      <option>Finance</option>
                      <option>E-commerce</option>
                      <option>Healthcare</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-white text-slate-950 font-bold uppercase tracking-wider rounded-xl mt-2 cursor-pointer hover:opacity-90 select-none"
                >
                  Create Profile
                </button>
              </form>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

// D. REPORTS VIEW
interface ReportsProps {
  addToast: (text: string, type?: 'success' | 'error' | 'warning' | 'info') => void;
}

export interface Report {
  id: string;
  title: string;
  status: 'Compiled' | 'Generating' | 'Expired';
  date: string;
  author: string;
  size: string;
}

function ReportsView({ addToast }: ReportsProps) {
  const [reports, setReports] = useState<Report[]>([]);
  const [search, setSearch] = useState('');

  const [reportType, setReportType] = useState('Executive Report');
  const [reportFormat, setReportFormat] = useState<'PDF' | 'Excel' | 'CSV'>('PDF');

  // Schedule settings states
  const [scheduleFreq, setScheduleFreq] = useState<'Daily' | 'Weekly' | 'Monthly' | 'Quarterly'>('Weekly');
  const [deliveryChannel, setDeliveryChannel] = useState<'Email' | 'Slack' | 'Teams'>('Email');

  const { data: dbReports } = useQuery({
    queryKey: ['reports'],
    queryFn: reportsService.getReports,
  });

  useEffect(() => {
    if (dbReports) {
      setReports(dbReports);
    }
  }, [dbReports]);

  const filtered = reports.filter((r) => r.title.toLowerCase().includes(search.toLowerCase()));

  const handleGenerate = async () => {
    addToast(`Compiling ${reportType}...`, 'info');
    try {
      const newRep = await reportsService.generateReport(reportType, reportFormat);
      setReports((prev) => [newRep, ...prev]);
      addToast(`${reportType} generated successfully`, 'success');
    } catch (e) {
      addToast("Failed to compile report", "error");
    }
  };

  const handleCreateSchedule = async () => {
    try {
      await reportsService.scheduleReport({
        reportType,
        frequency: scheduleFreq,
        destination: deliveryChannel,
      });
      addToast(`Scheduled ${reportType} delivery via ${deliveryChannel}`, 'success');
    } catch (e) {
      addToast("Failed to schedule report", "error");
    }
  };

  return (
    <div className="flex flex-col gap-8">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 select-none">
        <div className="flex flex-col gap-1">
          <h1 className="font-instrument text-3xl sm:text-4xl font-normal text-white">
            Reports & Executive Center
          </h1>
          <p className="text-xs text-neutral-400 font-light">
            Generate intelligent reports and share business insights across your organization.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleGenerate}
            className="px-4 py-2.5 bg-white text-slate-950 font-bold text-xs tracking-wider uppercase rounded-2xl hover:opacity-90 transition-opacity cursor-pointer shadow-lg"
          >
            Generate Report
          </button>
          <button
            onClick={handleCreateSchedule}
            className="px-4 py-2.5 bg-white/3 border border-white/5 hover:bg-white/5 text-xs font-semibold rounded-2xl cursor-pointer"
          >
            Schedule Report
          </button>
        </div>
      </div>

      {/* Main split dashboard layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Side: Recent Reports & Builder (col-span-8) */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          
          {/* Recent Reports List */}
          <div className="glass-panel border-white/5 p-6 rounded-[32px] flex flex-col gap-5 select-none">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Recent generated reports</span>
              <input
                type="text"
                placeholder="Search reports..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="px-3.5 py-1.5 bg-white/3 border border-white/5 rounded-xl text-xs focus:outline-none max-w-xs text-white"
              />
            </div>

            <div className="flex flex-col gap-3 font-sans text-xs">
              {filtered.map((rep) => (
                <div key={rep.id} className="p-4 bg-white/2 border border-white/3 rounded-2xl flex items-center justify-between gap-4">
                  <div className="flex flex-col">
                    <span className="font-semibold text-white">{rep.title}</span>
                    <span className="text-[10px] text-neutral-500 font-semibold mt-0.5">
                      {rep.date} • by {rep.author} • {rep.size}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase border ${
                      rep.status === 'Compiled' ? 'bg-[#30D158]/10 border-[#30D158]/20 text-[#30D158]' :
                      rep.status === 'Generating' ? 'bg-[#45C7FF]/10 border-[#45C7FF]/20 text-[#45C7FF]' : 'bg-[#FF5A5F]/10 border-[#FF5A5F]/20 text-[#FF5A5F]'
                    }`}>
                      {rep.status}
                    </span>
                    <button
                      onClick={() => addToast("Report download starting...", "info")}
                      disabled={rep.status === 'Generating'}
                      aria-label={`Download ${rep.title}`}
                      className="p-2 rounded-lg bg-white/3 hover:bg-white/8 text-neutral-400 hover:text-white cursor-pointer transition-colors"
                      title="Download Report File"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Generator Grid panel */}
          <div className="glass-panel border-white/5 p-6 rounded-[32px] flex flex-col gap-6">
            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest select-none">AI Report generator console</span>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 font-sans select-none">
              {[
                { name: 'Executive Report', desc: 'Financial summaries for meetings.' },
                { name: 'Sales Report', desc: 'Checkout conversion statistics.' },
                { name: 'Marketing Report', desc: 'Regional channel ROI parameters.' },
                { name: 'Customer Report', desc: 'Retention lists and health metrics.' },
                { name: 'Financial Report', desc: 'Revenue audits and invoices history.' },
                { name: 'Operations Report', desc: 'Internal workspace configuration latency.' },
              ].map((rep) => (
                <button
                  key={rep.name}
                  onClick={() => setReportType(rep.name)}
                  className={`p-4 rounded-2xl text-left border cursor-pointer transition-all ${
                    reportType === rep.name ? 'bg-[#6C7CFF]/10 border-[#6C7CFF]/30 text-white' : 'bg-white/2 border-white/5 text-neutral-400 hover:bg-white/3'
                  }`}
                >
                  <span className="text-xs font-semibold text-white block">{rep.name}</span>
                  <span className="text-[10px] text-neutral-500 mt-1 block leading-normal">{rep.desc}</span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between border-t border-white/5 pt-4 gap-4 select-none">
              <div className="flex bg-white/3 border border-white/5 p-1 rounded-2xl">
                {(['PDF', 'Excel', 'CSV'] as const).map((fmt) => (
                  <button
                    key={fmt}
                    onClick={() => setReportFormat(fmt)}
                    className={`px-4 py-1.5 text-[10px] font-bold uppercase rounded-xl cursor-pointer ${
                      reportFormat === fmt ? 'bg-white/10 text-white shadow-md' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => addToast("Generating print preview page...", "info")}
                  className="px-4 py-2 bg-white/3 border border-white/5 hover:bg-white/5 text-xs font-semibold rounded-xl cursor-pointer"
                >
                  Preview Layout
                </button>
                <button
                  onClick={handleGenerate}
                  className="px-5 py-2 bg-[#6C7CFF] text-white font-bold text-xs uppercase tracking-wide rounded-xl cursor-pointer hover:opacity-90"
                >
                  Compile PDF
                </button>
              </div>
            </div>
          </div>

          {/* Drag & Drop sections builder mockup */}
          <div className="glass-panel border-white/5 p-6 rounded-[32px] flex flex-col gap-4 select-none">
            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Boardroom layout editor blocks</span>
            <div className="flex flex-wrap gap-2 text-[10px] font-bold mt-2">
              {['Charts Block', 'Tables List', 'KPI Gauges', 'AI Summary block', 'Branding signature', 'Header Template', 'Footer Page Number'].map((item) => (
                <div key={item} className="px-3 py-2 bg-white/3 border border-white/8 rounded-xl cursor-grab hover:bg-white/6 text-neutral-300">
                  {item}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Side: Executive Summary & Delivery schedules (col-span-4) */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          
          {/* Executive Summary stats card (glass) */}
          <div className="glass-panel border-white/5 p-6 rounded-[32px] flex flex-col justify-between gap-5 relative bg-[#121826]/30 select-none">
            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Executive Business stats summary</span>
            
            <div className="flex flex-col gap-3 font-sans text-xs">
              <div className="flex justify-between border-b border-white/3 pb-2">
                <span className="text-neutral-500">Revenue (Q2 total)</span>
                <span className="font-semibold text-white">$248,450 (+18%)</span>
              </div>
              <div className="flex justify-between border-b border-white/3 pb-2">
                <span className="text-neutral-500">Business Health Score</span>
                <span className="font-semibold text-[#30D158]">96% (Excellent)</span>
              </div>
              <div className="flex justify-between border-b border-white/3 pb-2">
                <span className="text-neutral-500">LTV Average Valuation</span>
                <span className="font-semibold text-white">$2,810</span>
              </div>
              <div className="flex flex-col gap-2 p-3 bg-[#6C7CFF]/5 border border-[#6C7CFF]/15 rounded-xl mt-1 text-slate-300 text-[11px] leading-relaxed">
                <span className="font-bold text-white flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#6C7CFF]" /> AI Board recommendation
                </span>
                <p>Increase enterprise cloud seats advertising investments in EU regions next month.</p>
              </div>
            </div>
          </div>

          {/* Delivery Automations schedules */}
          <div className="glass-panel border-white/5 p-6 rounded-[32px] flex flex-col gap-5 select-none">
            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Delivery Schedule automation</span>
            
            <div className="flex flex-col gap-4 text-xs font-semibold text-neutral-400">
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider">Interval frequency</label>
                <select
                  value={scheduleFreq}
                  onChange={(e) => setScheduleFreq(e.target.value as any)}
                  className="px-3.5 py-2.5 bg-[#0D1117] border border-white/5 rounded-xl text-slate-300 cursor-pointer"
                >
                  <option>Daily</option>
                  <option>Weekly</option>
                  <option>Monthly</option>
                  <option>Quarterly</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider">Delivery platform destination</label>
                <select
                  value={deliveryChannel}
                  onChange={(e) => setDeliveryChannel(e.target.value as any)}
                  className="px-3.5 py-2.5 bg-[#0D1117] border border-white/5 rounded-xl text-slate-300 cursor-pointer"
                >
                  <option>Email</option>
                  <option>Slack</option>
                  <option>Teams</option>
                </select>
              </div>

              <button
                onClick={handleCreateSchedule}
                className="w-full py-3.5 bg-white/5 border border-white/8 hover:bg-white/10 text-white font-bold uppercase tracking-wider rounded-xl cursor-pointer"
              >
                Create Delivery schedule trigger
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

// E. AI COPILOT VIEW
interface CopilotMsg {
  sender: 'user' | 'ai';
  text: string;
  hasChart?: boolean;
}

function AiCopilotView() {
  const [messages, setMessages] = useState<CopilotMsg[]>([
    { sender: 'ai', text: "Hello Sarah, I'm the Pulse AI agent. I can analyze invoices, predict growth margins, or highlight anomalies. Click any suggestion pill below to begin." },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const SUGGESTIONS = [
    'Predict next month\'s revenue',
    'Find customer churn risk',
    'Generate executive summary',
  ];

  const handleSend = async (text: string) => {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { sender: 'user', text }]);
    setInputText('');
    setIsTyping(true);

    try {
      const response = await copilotService.sendQuery(text);
      setMessages((prev) => [...prev, { sender: 'ai', text: response.text, hasChart: response.hasChart }]);
    } catch (e) {
      setMessages((prev) => [...prev, { sender: 'ai', text: "Sorry, I am having trouble connecting to the analytics backend." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-center select-none">
        <div className="flex flex-col gap-1">
          <h1 className="font-instrument text-3xl sm:text-4xl font-normal text-white">AI Copilot</h1>
          <p className="text-xs text-neutral-400 font-light">Consult Pulse AI algorithms for anomalies and predictive growth.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-8 glass-panel border-white/5 p-6 rounded-[32px] h-[480px] flex flex-col justify-between">
          <div className="flex-grow overflow-y-auto flex flex-col gap-4 pr-2 font-sans text-xs">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex gap-3 max-w-[85%] ${m.sender === 'user' ? 'self-end flex-row-reverse' : 'self-start'}`}>
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-[10px] flex-shrink-0 select-none ${
                  m.sender === 'user' ? 'bg-white/5 border border-white/10 text-white' : 'bg-[#6C7CFF]/10 border border-[#6C7CFF]/20 text-[#6C7CFF]'
                }`}>
                  {m.sender === 'user' ? 'U' : 'AI'}
                </div>
                <div className="flex flex-col gap-3">
                  <div className={`p-3.5 rounded-2xl leading-normal ${
                    m.sender === 'user' ? 'bg-[#6C7CFF] text-white rounded-tr-none' : 'bg-white/3 border border-white/5 text-slate-300 rounded-tl-none'
                  }`}>
                    {m.text}
                  </div>
                  {m.hasChart && (
                    <div className="glass-panel border-white/5 p-3 rounded-xl w-60 h-24 select-none">
                      <svg className="w-full h-full" viewBox="0 0 100 40">
                        <path d="M 0,35 Q 25,25 50,15 T 100,5" fill="none" stroke="#30D158" strokeWidth="2.5" />
                        <path d="M 0,35 Q 25,25 50,15 T 100,5 L 100,40 L 0,40 Z" fill="rgba(48,209,88,0.08)" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="self-start flex gap-3 select-none">
                <div className="w-7 h-7 rounded-lg bg-[#6C7CFF]/10 border border-[#6C7CFF]/20 flex items-center justify-center text-[10px] font-bold text-[#6C7CFF] animate-pulse">AI</div>
                <div className="bg-white/3 border border-white/5 px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-4 border-t border-white/5 pt-4 mt-2 select-none">
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => handleSend(s)}
                  className="px-3 py-1.5 rounded-full bg-white/3 border border-white/5 hover:bg-white/5 text-[10px] font-semibold text-neutral-400 hover:text-white cursor-pointer transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleSend(inputText); }} className="flex gap-2">
              <input
                type="text"
                placeholder="Ask Copilot analysis details..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-grow px-4 py-3 bg-white/3 border border-white/5 rounded-2xl text-xs placeholder:text-neutral-600 focus:outline-none"
              />
              <button type="submit" className="p-3 rounded-2xl bg-[#6C7CFF] hover:bg-[#6C7CFF]/90 text-white cursor-pointer transition-colors">
                <Send className="w-4 h-4 text-white" />
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-5 select-none">
          {[
            { title: 'Revenue Forecast', val: '+18.4%', conf: '94% confidence', desc: 'Predicting next month MRR indicators' },
            { title: 'Customer Churn', val: 'Low Risk', conf: '98% confidence', desc: 'Checking trial parameters anomalies' },
            { title: 'Marketing ROI', val: '4.8x', conf: '90% confidence', desc: 'Campaign tracking metrics' },
          ].map((insight) => (
            <div key={insight.title} className="glass-panel border-white/5 p-5 rounded-3xl flex flex-col gap-2">
              <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-widest">{insight.title}</span>
              <span className="text-xl font-light text-white font-sans">{insight.val}</span>
              <div className="flex justify-between text-[10px] text-neutral-500 font-semibold mt-1">
                <span>{insight.conf}</span>
                <span>{insight.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// F. NOTIFICATIONS VIEW
function NotificationsView() {
  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    notificationsService.getNotifications().then((data) => {
      setNotifications(data);
    });
  }, []);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-center select-none">
        <div className="flex flex-col gap-1">
          <h1 className="font-instrument text-3xl sm:text-4xl font-normal text-white">Notifications</h1>
          <p className="text-xs text-neutral-400 font-light">Monitor system warnings and milestone achievements.</p>
        </div>
      </div>

      <div className="glass-panel border-white/5 p-6 rounded-[32px] flex flex-col gap-4">
        {notifications.map((notif, index) => (
          <div key={index} className="flex justify-between items-center py-4 border-b border-white/5 last:border-0 text-xs">
            <div className="flex items-center gap-3">
              <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${notif.color} select-none`}>
                {notif.type}
              </span>
              <span className="font-semibold text-slate-300 select-text">{notif.text}</span>
            </div>
            <span className="text-neutral-500 text-[10px] select-none flex-shrink-0 ml-2">{notif.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// G. SETTINGS VIEW
interface SettingsProps {
  addToast: (text: string, type?: 'success' | 'error' | 'warning' | 'info') => void;
}

function SettingsView({ addToast }: SettingsProps) {
  const [subTab, setSubTab] = useState<'General' | 'Team' | 'Billing' | 'API Keys' | 'Integrations' | 'Notifications' | 'Security' | 'Appearance' | 'Audit Logs' | 'Support'>('General');
  const [apiKeys, setApiKeys] = useState<any[]>([]);

  const [workspaceName, setWorkspaceName] = useState('Acme Inc.');
  const [timezone, setTimezone] = useState('GMT -5:00 Eastern Time');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('Admin');

  // Integrations connection toggles states
  const [integrations, setIntegrations] = useState<any>({});

  const [dashboardDensity, setDashboardDensity] = useState('Cozy');

  const { data: dbApiKeys } = useQuery({
    queryKey: ['apiKeys'],
    queryFn: settingsService.getApiKeys,
  });

  const { data: dbWorkspaceSettings } = useQuery({
    queryKey: ['workspaceSettings'],
    queryFn: settingsService.getWorkspaceSettings,
  });

  useEffect(() => {
    if (dbApiKeys) {
      setApiKeys(dbApiKeys);
    }
  }, [dbApiKeys]);

  useEffect(() => {
    if (dbWorkspaceSettings) {
      setWorkspaceName(dbWorkspaceSettings.workspaceName);
      setTimezone(dbWorkspaceSettings.timezone);
      setIntegrations(dbWorkspaceSettings.integrations);
    }
  }, [dbWorkspaceSettings]);

  const handleAddKey = async () => {
    try {
      const newKey = await settingsService.generateApiKey();
      setApiKeys((prev) => [...prev, newKey]);
      addToast("New live API Key generated", "success");
    } catch (e) {
      addToast("Failed to generate key", "error");
    }
  };

  const handleRevokeKey = async (key: string) => {
    try {
      await settingsService.revokeApiKey(key);
      setApiKeys((prev) => prev.filter((k) => k.key !== key));
      addToast("API Key revoked", "warning");
    } catch (e) {
      addToast("Failed to revoke key", "error");
    }
  };

  const toggleIntegration = async (name: string) => {
    const nextVal = !integrations[name];
    try {
      const nextIntg = { ...integrations, [name]: nextVal };
      await settingsService.updateWorkspaceSettings({ integrations: nextIntg });
      setIntegrations(nextIntg);
      addToast(`${name} integration ${nextVal ? 'connected' : 'disconnected'}`, 'info');
    } catch (e) {
      addToast("Failed to update integration", "error");
    }
  };

  const handleSaveChanges = async () => {
    try {
      await settingsService.updateWorkspaceSettings({ workspaceName, timezone });
      addToast("Changes saved successfully", "success");
    } catch (e) {
      addToast("Failed to save changes", "error");
    }
  };

  return (
    <div className="flex flex-col gap-8">
      
      {/* Header */}
      <div className="flex flex-col gap-1 select-none">
        <h1 className="font-instrument text-3xl sm:text-4xl font-normal text-white">Settings</h1>
        <p className="text-xs text-neutral-400 font-light">Configure company metadata, workspaces, and team authorizations.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Sidebar Menu (col-span-3) */}
        <div className="lg:col-span-3 flex flex-wrap lg:flex-col gap-1.5 select-none bg-white/2 border border-white/5 p-2.5 rounded-2xl w-full">
          {([
            'General', 'Team', 'Billing', 'API Keys', 'Integrations', 
            'Notifications', 'Security', 'Appearance', 'Audit Logs', 'Support'
          ] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setSubTab(tab)}
              className={`flex-grow text-left px-4 py-2.5 text-xs font-semibold rounded-xl tracking-wide cursor-pointer transition-colors ${
                subTab === tab ? 'bg-white/10 text-white border-l-2 border-[#6C7CFF]' : 'text-neutral-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Right Content Panel (col-span-9) */}
        <div className="lg:col-span-9 glass-panel border-white/5 p-6 rounded-[32px] flex flex-col gap-6">
          
          {subTab === 'General' && (
            <div className="flex flex-col gap-5 select-none font-sans text-xs">
              <span className="text-xs font-bold text-white uppercase tracking-widest">General Configuration</span>
              
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider">Workspace Name</label>
                <input
                  type="text"
                  value={workspaceName}
                  onChange={(e) => setWorkspaceName(e.target.value)}
                  className="px-4 py-3 bg-[#0D1117] border border-white/5 rounded-xl text-white font-semibold focus:outline-none max-w-md"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider">Workspace Timezone</label>
                <select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="px-3.5 py-3 bg-[#0D1117] border border-white/5 rounded-xl text-slate-300 cursor-pointer max-w-md focus:outline-none"
                >
                  <option>GMT -5:00 Eastern Time</option>
                  <option>GMT +0:00 London Time</option>
                  <option>GMT +5:30 Delhi Time</option>
                  <option>GMT +8:00 Singapore Time</option>
                </select>
              </div>

              <button
                onClick={handleSaveChanges}
                className="px-5 py-3 bg-white text-slate-950 font-bold uppercase tracking-wider rounded-xl self-start hover:opacity-90 transition-opacity cursor-pointer mt-2"
              >
                Save General configuration
              </button>
            </div>
          )}

          {subTab === 'Team' && (
            <div className="flex flex-col gap-6">
              <span className="text-xs font-bold text-white uppercase tracking-widest select-none">Team Members & Permissions</span>
              
              {/* Invite Form */}
              <div className="flex flex-wrap items-end gap-4 border-b border-white/5 pb-6 text-xs font-semibold">
                <div className="flex-1 min-w-[200px] flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider">Teammate corporate Email</label>
                  <input
                    type="email"
                    placeholder="teammate@company.com"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    className="px-4 py-2.5 bg-[#0D1117] border border-white/5 rounded-xl text-white placeholder:text-neutral-600 focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5 w-32">
                  <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider">Role Option</label>
                  <select
                    value={inviteRole}
                    onChange={(e) => setInviteRole(e.target.value)}
                    className="px-3 py-2 bg-[#0D1117] border border-white/5 rounded-xl text-slate-300 cursor-pointer focus:outline-none"
                  >
                    <option>Owner</option>
                    <option>Admin</option>
                    <option>Manager</option>
                    <option>Viewer</option>
                  </select>
                </div>
                <button
                  onClick={() => {
                    if (inviteEmail) {
                      addToast(`Invitation sent to ${inviteEmail}`, 'success');
                      setInviteEmail('');
                    }
                  }}
                  className="px-5 py-2.5 bg-white text-slate-950 font-bold uppercase tracking-wider rounded-xl cursor-pointer"
                >
                  Send Invite
                </button>
              </div>

              {/* Members List */}
              <div className="flex flex-col gap-3.5 select-text text-xs">
                {[
                  { name: 'Sarah Jenkins', role: 'Owner', email: 'sarah@acme.com' },
                  { name: 'Julien Dev', role: 'Admin', email: 'julien@acme.com' },
                  { name: 'Elena Rostova', role: 'Viewer', email: 'elena@notion.so' },
                ].map((member, i) => (
                  <div key={i} className="flex justify-between items-center py-2.5 border-b border-white/3 last:border-0">
                    <div className="flex flex-col">
                      <span className="font-semibold text-white">{member.name}</span>
                      <span className="text-[10px] text-neutral-500 font-medium">{member.email}</span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded bg-white/5 border border-white/8 text-[9px] font-bold uppercase text-neutral-300">
                      {member.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {subTab === 'Billing' && (
            <div className="flex flex-col gap-6 select-none text-xs font-semibold">
              <span className="text-xs font-bold text-white uppercase tracking-widest">Subscription Billing Configuration</span>
              
              <div className="p-5 bg-[#6C7CFF]/5 border border-[#6C7CFF]/20 rounded-2xl flex justify-between items-center">
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-bold text-white">Enterprise AI Plan</span>
                  <span className="text-[10px] text-neutral-400 font-semibold leading-normal">Active. Auto-renews July 24, 2026.</span>
                </div>
                <button
                  onClick={() => addToast("Billing portal redirecting...", "info")}
                  className="px-4 py-2.5 bg-white text-slate-950 font-bold uppercase tracking-wider rounded-xl cursor-pointer"
                >
                  Manage Invoices
                </button>
              </div>

              {/* Meter details */}
              <div className="flex flex-col gap-3">
                <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-widest">Workspace Usage limits</span>
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-neutral-400 font-semibold">
                    <span>Invoices queries compiled</span>
                    <span className="text-white font-bold">8,420 / 10,000 limits</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-[#6C7CFF]" style={{ width: '84.2%' }} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {subTab === 'API Keys' && (
            <div className="flex flex-col gap-6 select-none text-xs font-semibold">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-white uppercase tracking-widest">Developer API Keys</span>
                <button
                  onClick={handleAddKey}
                  className="px-3.5 py-2 bg-white/5 border border-white/8 hover:bg-white/10 rounded-xl text-[10px] font-bold uppercase tracking-wider text-white cursor-pointer"
                >
                  Generate Key
                </button>
              </div>

              <div className="flex flex-col gap-4">
                {apiKeys.map((keyObj, i) => (
                  <div key={i} className="flex justify-between items-center bg-white/2 border border-white/3 p-4 rounded-2xl">
                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-xs font-semibold text-white tracking-wider">{keyObj.key}</span>
                      <span className="text-[9px] text-neutral-500 font-bold">Created {keyObj.created}</span>
                    </div>
                    
                    <div className="flex gap-2">
                      <button
                        onClick={() => addToast("API Key copied to clipboard", "info")}
                        aria-label="Copy API Key to Clipboard"
                        className="w-8 h-8 rounded-lg bg-white/3 border border-[#6C7CFF]/20 flex items-center justify-center hover:bg-white/8 text-neutral-400 hover:text-white cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleRevokeKey(keyObj.key)}
                        className="px-3.5 py-1 text-[10px] font-bold tracking-wider uppercase bg-[#FF5A5F]/10 border border-[#FF5A5F]/20 text-[#FF5A5F] rounded-lg cursor-pointer"
                      >
                        Revoke
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {subTab === 'Integrations' && (
            <div className="flex flex-col gap-5 select-none text-xs font-semibold">
              <span className="text-xs font-bold text-white uppercase tracking-widest">Workspace integrations</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { name: 'Stripe', keyName: 'Stripe', desc: 'Sync checkout transactions & invoicing.' },
                  { name: 'Slack', keyName: 'Slack', desc: 'Sync automated alerts reports.' },
                  { name: 'HubSpot', keyName: 'HubSpot', desc: 'Sync lead CRM parameters.' },
                  { name: 'Notion', keyName: 'Notion', desc: 'Sync board workspaces data logs.' },
                ].map((intg) => {
                  const isConnected = integrations[intg.keyName];
                  return (
                    <div key={intg.name} className="p-4 bg-white/2 border border-white/3 rounded-2xl flex items-center justify-between gap-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-white">{intg.name}</span>
                        <span className="text-[10px] text-neutral-500 font-medium mt-0.5 leading-normal">{intg.desc}</span>
                      </div>
                      <button
                        onClick={() => toggleIntegration(intg.keyName)}
                        className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase border cursor-pointer transition-colors ${
                          isConnected
                            ? 'bg-[#30D158]/10 border-[#30D158]/20 text-[#30D158]'
                            : 'bg-white/3 border-white/5 text-neutral-400 hover:text-white'
                        }`}
                      >
                        {isConnected ? 'Connected' : 'Connect'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {subTab === 'Notifications' && (
            <div className="flex flex-col gap-5 select-none text-xs font-semibold">
              <span className="text-xs font-bold text-white uppercase tracking-widest">Notification Channels</span>
              <div className="flex flex-col gap-4 font-sans text-xs">
                {[
                  { label: 'Weekly Revenue report email deliveries', checked: true },
                  { label: 'Push alert warnings on transactions anomaly', checked: true },
                  { label: 'Stripe webhook payment failure notification', checked: false },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      defaultChecked={item.checked}
                      onChange={() => addToast("Preferences updated", "success")}
                      className="rounded bg-white/5 border-white/10 text-[#6C7CFF]"
                    />
                    <span className="text-slate-300 font-medium">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {subTab === 'Security' && (
            <div className="flex flex-col gap-5 select-none text-xs font-semibold">
              <span className="text-xs font-bold text-white uppercase tracking-widest">Security Credentials</span>
              <div className="flex justify-between items-center p-4 bg-white/3 border border-white/5 rounded-2xl max-w-lg">
                <div className="flex flex-col gap-0.5">
                  <span className="font-semibold text-white">Two-Factor Authentication (2FA)</span>
                  <span className="text-[10px] text-neutral-500 font-medium leading-normal">Adds a secondary verification layer on logging attempts.</span>
                </div>
                <button
                  onClick={() => addToast("Security keys updating...", "info")}
                  className="px-3.5 py-2 bg-[#30D158]/15 border border-[#30D158]/20 text-[#30D158] text-[9px] font-bold uppercase rounded-lg cursor-pointer"
                >
                  Enabled
                </button>
              </div>
            </div>
          )}

          {subTab === 'Appearance' && (
            <div className="flex flex-col gap-5 select-none text-xs font-semibold">
              <span className="text-xs font-bold text-white uppercase tracking-widest">Display Preferences</span>
              
              {/* Density */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider">Dashboard Grid Density</label>
                <div className="flex bg-white/3 border border-white/5 p-1 rounded-2xl max-w-xs">
                  {['Compact', 'Cozy', 'Spaced'].map((d) => (
                    <button
                      key={d}
                      onClick={() => { setDashboardDensity(d); addToast(`Grid density updated to ${d}`, 'success'); }}
                      className={`flex-1 py-1.5 text-[10px] font-bold rounded-xl cursor-pointer ${
                        dashboardDensity === d ? 'bg-white/10 text-white shadow-md' : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {subTab === 'Audit Logs' && (
            <div className="flex flex-col gap-5">
              <span className="text-xs font-bold text-white uppercase tracking-widest select-none">Workspace audit activities</span>
              
              <div className="flex flex-col gap-3 font-sans text-xs select-text">
                {[
                  { user: 'Sarah Jenkins', action: 'API Key pk_live_4812 created', time: '10 mins ago' },
                  { user: 'Julien Dev', action: 'Stripe integration toggled connected', time: '1 hour ago' },
                  { user: 'Sarah Jenkins', action: 'Weekly sales metrics digest scheduled', time: '1 day ago' },
                ].map((log, i) => (
                  <div key={i} className="flex justify-between items-center py-2.5 border-b border-white/3 last:border-0">
                    <div className="flex flex-col">
                      <span className="font-semibold text-white">{log.action}</span>
                      <span className="text-[10px] text-neutral-500">by {log.user}</span>
                    </div>
                    <span className="text-neutral-500 text-[10px] select-none">{log.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {subTab === 'Support' && (
            <div className="flex flex-col gap-5 select-none text-xs font-semibold">
              <span className="text-xs font-bold text-white uppercase tracking-widest">Workspace Support channels</span>
              
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider">Describe the issue</label>
                <textarea
                  placeholder="Tell us what you need help with..."
                  rows={4}
                  className="px-4 py-3 bg-[#0D1117] border border-white/5 rounded-xl text-white placeholder:text-neutral-600 focus:outline-none resize-none"
                />
              </div>

              <button
                onClick={() => addToast("Support ticket compiled successfully", "success")}
                className="px-5 py-3 bg-white text-slate-950 font-bold uppercase tracking-wider rounded-xl self-start hover:opacity-90 cursor-pointer"
              >
                Send ticket details
              </button>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}

// H. PROFILE VIEW
function ProfileView() {
  return (
    <div className="flex flex-col gap-8 select-none">
      
      {/* Profile Header */}
      <div className="glass-panel border-white/5 p-8 rounded-[36px] flex flex-col md:flex-row md:justify-between md:items-center gap-6 relative overflow-hidden">
        <div className="flex items-center gap-5 relative z-10">
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#6C7CFF] to-[#30D158] flex items-center justify-center font-bold text-lg text-white font-mono shadow-md border border-white/10">
            JD
          </div>
          <div className="flex flex-col gap-1">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white leading-none">Sarah Jenkins</h2>
            <span className="text-xs text-[#6C7CFF] font-semibold">Lead Operations Architect • Acme Inc.</span>
          </div>
        </div>

        <div className="flex gap-4 self-start md:self-auto relative z-10">
          <div className="flex flex-col text-right">
            <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-widest">Active Workspace age</span>
            <span className="text-sm font-semibold text-white font-mono mt-0.5">182 Days</span>
          </div>
        </div>
      </div>

      {/* Metrics stats row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: 'Reports Generated', val: '412 documents' },
          { title: 'Project Collaborations', val: '18 modules' },
          { title: 'Successful Logins', val: '84 sessions' },
        ].map((stat) => (
          <div key={stat.title} className="glass-panel border-white/5 p-5 rounded-3xl flex flex-col gap-1.5 bg-[#121826]/30">
            <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-widest">{stat.title}</span>
            <span className="text-lg font-semibold text-white font-sans">{stat.val}</span>
          </div>
        ))}
      </div>

      {/* Profile Bio & Socials */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Bio details (col-span-8) */}
        <div className="lg:col-span-8 glass-panel border-white/5 p-6 rounded-[32px] flex flex-col gap-5 text-xs font-semibold">
          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Workspace Profile Bio</span>
          <p className="text-neutral-400 font-medium leading-relaxed select-text">
            Sarah is the Lead Operations Architect at Acme Inc., managing regional transactional checkout metrics, integrations connectivity, and AI business prediction workflows. Previously lead designer at Stripe and Product Analyst at Looker Core.
          </p>

          <div className="flex flex-col gap-2 mt-2 select-text font-mono text-[10px]">
            <div><span className="text-neutral-500">EMAIL:</span> <span className="text-white">sarah@acme.com</span></div>
            <div><span className="text-neutral-500">PHONE:</span> <span className="text-white">+1 (555) 481-9548</span></div>
          </div>
        </div>

        {/* Platform achievements (col-span-4) */}
        <div className="lg:col-span-4 glass-panel border-white/5 p-6 rounded-[32px] flex flex-col gap-5">
          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Workspace Achievements</span>
          
          <div className="flex flex-col gap-3 text-xs font-semibold">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-[#6C7CFF]/15 border border-[#6C7CFF]/30 flex items-center justify-center text-white">🏆</span>
              <div className="flex flex-col">
                <span className="text-white">Platform Pioneer</span>
                <span className="text-[9px] text-neutral-500 mt-0.5">Setup 8 core integrations</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-[#30D158]/15 border border-[#30D158]/30 flex items-center justify-center text-white">📈</span>
              <div className="flex flex-col">
                <span className="text-white">Metric Master</span>
                <span className="text-[9px] text-neutral-500 mt-0.5">Compiled over 400 reports</span>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
