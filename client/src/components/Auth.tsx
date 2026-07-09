import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Mail, User, Building2, ChevronRight, Sparkles, AlertCircle } from 'lucide-react';
import { authService } from '../services/authService';

interface AuthProps {
  initialMode: 'login' | 'register';
  onAuthSuccess: () => void;
  onBackToLanding: () => void;
}

export default function Auth({ initialMode, onAuthSuccess, onBackToLanding }: AuthProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  
  // Login Form States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Register Form States
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [companySize, setCompanySize] = useState('1-10');
  const [industry, setIndustry] = useState('Technology');
  const [acceptTerms, setAcceptTerms] = useState(false);

  // Error/Success / Loading states
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showDashboardLoading, setShowDashboardLoading] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Floating particles canvas background for Auth page
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particles: Array<{ x: number; y: number; size: number; speedY: number; opacity: number }> = Array.from(
      { length: 30 },
      () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.2 + 0.4,
        speedY: -(Math.random() * 0.12 + 0.03),
        opacity: Math.random() * 0.4 + 0.1,
      })
    );

    let animId: number;
    const draw = () => {
      ctx.fillStyle = '#05070B';
      ctx.fillRect(0, 0, width, height);

      // Drifting particles
      particles.forEach((p) => {
        p.y += p.speedY;
        if (p.y < 0) p.y = height;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'register') {
      if (!name || !company || !email || !password) {
        setError('Please fill in all required fields.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      if (!acceptTerms) {
        setError('You must accept the terms of service.');
        return;
      }
    } else {
      if (!email || !password) {
        setError('Please enter both email and password.');
        return;
      }
    }

    // Trigger backend authentication call
    setError('');
    setIsSubmitting(true);

    try {
      if (mode === 'login') {
        await authService.login(email, password);
      } else {
        await authService.register(name, email, password);
      }
      
      setIsSubmitting(false);
      setShowDashboardLoading(true);
      
      // Expand glass loading screen then trigger callback
      setTimeout(() => {
        onAuthSuccess();
      }, 1500);
    } catch (err: any) {
      setIsSubmitting(false);
      setError(err.response?.data?.message || err.message || 'Authentication failed.');
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center p-4 md:p-6 overflow-hidden select-none">
      
      {/* Background drifting canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover z-0" />

      {/* Aurora Ambient light bands floating in background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            x: [0, 80, -40, 0],
            y: [0, -50, 40, 0],
            scale: [1, 1.15, 0.9, 1],
          }}
          transition={{ repeat: Infinity, duration: 20, ease: 'easeInOut' }}
          className="absolute -top-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#6C7CFF]/8 to-[#45C7FF]/5 blur-[120px]"
        />
        <motion.div
          animate={{
            x: [0, -100, 60, 0],
            y: [0, 60, -70, 0],
            scale: [1, 0.9, 1.1, 1],
          }}
          transition={{ repeat: Infinity, duration: 25, ease: 'easeInOut', delay: 2 }}
          className="absolute -bottom-1/4 -right-1/4 w-[700px] h-[700px] rounded-full bg-gradient-to-tr from-[#30D158]/5 to-[#6C7CFF]/5 blur-[140px]"
        />
      </div>

      {/* Back button watermark */}
      <button
        onClick={onBackToLanding}
        className="absolute top-6 left-6 text-xs text-neutral-500 hover:text-white font-semibold uppercase tracking-widest flex items-center gap-1.5 transition-colors z-20 cursor-pointer"
      >
        ← Back to landing
      </button>

      {/* Main glass layout card container */}
      <AnimatePresence mode="wait">
        {!showDashboardLoading && (
          <motion.div
            key={mode}
            initial={{ opacity: 0, scale: 0.94, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: -15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[480px] glass-card p-8 md:p-10 border-white/8 backdrop-blur-[24px] shadow-[0_40px_100px_rgba(0,0,0,0.8)] relative z-10 glow-card"
          >
            
            {/* Header: Brand & mode details */}
            <div className="flex flex-col items-center text-center gap-2 mb-8">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#6C7CFF] flex items-center justify-center shadow-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                </div>
                <span className="font-instrument text-lg font-light tracking-wide text-white">
                  PulseAnalytics
                </span>
              </div>
              
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mt-3">
                {mode === 'login' ? 'Welcome back.' : 'Create your workspace.'}
              </h2>
              <p className="text-xs text-neutral-400 font-light leading-relaxed max-w-[280px]">
                {mode === 'login'
                  ? 'Sign in to continue monitoring your business.'
                  : 'Start forecasting your performance in under five minutes.'}
              </p>
            </div>

            {/* Error notifications */}
            {error && (
              <div className="flex items-start gap-2.5 bg-[#FF5A5F]/10 border border-[#FF5A5F]/20 p-3.5 rounded-xl text-xs text-[#FF5A5F] mb-6">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Form controls */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-5 select-none">
              
              {/* Register Onboarding specific fields */}
              {mode === 'register' && (
                <>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-neutral-600 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Sarah Jenkins"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full pl-9 pr-4 py-3 bg-white/3 border border-white/5 rounded-xl text-xs placeholder:text-neutral-600 focus:outline-none focus:border-[#6C7CFF]/50 transition-colors focus:ring-1 focus:ring-[#6C7CFF]/20"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                      Company Name
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-neutral-600 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Acme Inc."
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="w-full pl-9 pr-4 py-3 bg-white/3 border border-white/5 rounded-xl text-xs placeholder:text-neutral-600 focus:outline-none focus:border-[#6C7CFF]/50 transition-colors focus:ring-1 focus:ring-[#6C7CFF]/20"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Standard Email field */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-neutral-600 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    placeholder="sarah@acme.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-4 py-3 bg-white/3 border border-white/5 rounded-xl text-xs placeholder:text-neutral-600 focus:outline-none focus:border-[#6C7CFF]/50 transition-colors focus:ring-1 focus:ring-[#6C7CFF]/20"
                  />
                </div>
              </div>

              {/* Standard Password field */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                    Password
                  </label>
                  {mode === 'login' && (
                    <a href="#" className="text-[9px] font-semibold text-[#6C7CFF] hover:underline">
                      Forgot password?
                    </a>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-neutral-600 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 pr-4 py-3 bg-white/3 border border-white/5 rounded-xl text-xs placeholder:text-neutral-600 focus:outline-none focus:border-[#6C7CFF]/50 transition-colors focus:ring-1 focus:ring-[#6C7CFF]/20"
                  />
                </div>
              </div>

              {/* Register confirmation passwords */}
              {mode === 'register' && (
                <>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-neutral-600 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="password"
                        placeholder="••••••••"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full pl-9 pr-4 py-3 bg-white/3 border border-white/5 rounded-xl text-xs placeholder:text-neutral-600 focus:outline-none focus:border-[#6C7CFF]/50 transition-colors focus:ring-1 focus:ring-[#6C7CFF]/20"
                      />
                    </div>
                  </div>

                  {/* Company parameters row */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                        Company Size
                      </label>
                      <select
                        value={companySize}
                        onChange={(e) => setCompanySize(e.target.value)}
                        className="w-full px-3 py-3 bg-white/3 border border-white/5 rounded-xl text-xs text-slate-300 focus:outline-none focus:border-[#6C7CFF]/50"
                      >
                        <option value="1-10">1-10 Employees</option>
                        <option value="11-50">11-50 Employees</option>
                        <option value="51-200">51-200 Employees</option>
                        <option value="201+">201+ Employees</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                        Industry
                      </label>
                      <select
                        value={industry}
                        onChange={(e) => setIndustry(e.target.value)}
                        className="w-full px-3 py-3 bg-white/3 border border-white/5 rounded-xl text-xs text-slate-300 focus:outline-none focus:border-[#6C7CFF]/50"
                      >
                        <option value="Technology">Technology</option>
                        <option value="Finance">Finance</option>
                        <option value="E-commerce">E-commerce</option>
                        <option value="Healthcare">Healthcare</option>
                      </select>
                    </div>
                  </div>
                </>
              )}

              {/* Checkboxes row */}
              <div className="flex justify-between items-center text-[10px] font-semibold text-neutral-400 py-1">
                {mode === 'login' ? (
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      className="rounded bg-white/5 border-white/10 text-[#6C7CFF] focus:ring-0 focus:ring-offset-0"
                    />
                    Remember me for 30 days
                  </label>
                ) : (
                  <label className="flex items-start gap-2 cursor-pointer select-none text-left leading-normal">
                    <input
                      type="checkbox"
                      checked={acceptTerms}
                      onChange={(e) => setAcceptTerms(e.target.checked)}
                      className="rounded bg-white/5 border-white/10 text-[#6C7CFF] focus:ring-0 focus:ring-offset-0 mt-0.5"
                    />
                    I accept the terms of service and workspace operations rules
                  </label>
                )}
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#6C7CFF] to-[#45C7FF] text-white font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-1.5 transition-all duration-300 hover:shadow-[0_0_20px_rgba(108,124,255,0.45)] hover:scale-[1.02] active:scale-95 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <RefreshCwIcon />
                ) : (
                  <>
                    {mode === 'login' ? 'Sign In' : 'Create Workspace'}
                    <ChevronRight className="w-4 h-4" />
                  </>
                )}
              </button>

            </form>

            {/* OR Divider */}
            <div className="flex items-center gap-3 my-6 select-none">
              <div className="h-[1px] bg-white/5 flex-grow" />
              <span className="text-[9px] font-bold text-neutral-600 uppercase tracking-widest">
                Or Continue With
              </span>
              <div className="h-[1px] bg-white/5 flex-grow" />
            </div>

            {/* Social credentials */}
            <div className="grid grid-cols-3 gap-3 text-xs select-none">
              {['Google', 'GitHub', 'Microsoft'].map((oauth) => (
                <button
                  key={oauth}
                  type="button"
                  onClick={() => {
                    setShowDashboardLoading(true);
                    setTimeout(() => {
                      onAuthSuccess();
                    }, 1500);
                  }}
                  className="py-2.5 rounded-xl bg-[#0D1117]/60 border border-white/6 hover:bg-white/5 transition-all text-[11px] font-semibold text-slate-300 cursor-pointer flex items-center justify-center"
                >
                  {oauth}
                </button>
              ))}
            </div>

            {/* Toggle mode footer */}
            <div className="text-center text-xs text-neutral-500 font-medium select-none mt-8">
              {mode === 'login' ? (
                <span>
                  Don't have an account?{' '}
                  <button
                    onClick={() => setMode('register')}
                    className="text-[#6C7CFF] hover:underline font-semibold cursor-pointer"
                  >
                    Create Account
                  </button>
                </span>
              ) : (
                <span>
                  Already have an account?{' '}
                  <button
                    onClick={() => setMode('login')}
                    className="text-[#6C7CFF] hover:underline font-semibold cursor-pointer"
                  >
                    Sign In
                  </button>
                </span>
              )}
            </div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* Screen Loading Glass Transition Overlay */}
      <AnimatePresence>
        {showDashboardLoading && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 z-50 flex flex-col justify-center items-center bg-black/60 backdrop-blur-[40px] gap-4"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
              className="w-12 h-12 rounded-full border-2 border-white/5 border-t-[#6C7CFF]"
            />
            <div className="flex flex-col items-center gap-1 font-instrument text-lg tracking-wide text-white">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#45C7FF] animate-pulse" />
                <span>Establishing Secure Workspace</span>
              </div>
              <span className="text-[10px] text-neutral-500 font-sans font-bold tracking-widest uppercase">
                Acme Inc. setup
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

// Subcomponent: Rotating refresh loader svg
function RefreshCwIcon() {
  return (
    <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
    </svg>
  );
}
