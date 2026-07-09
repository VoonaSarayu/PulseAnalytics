import { useState } from 'react';
import { Send } from 'lucide-react';

const NAVIGATION_COLUMNS = [
  {
    title: 'Platform',
    links: ['Features', 'Pricing', 'Customers', 'Security'],
  },
  {
    title: 'Resources',
    links: ['Documentation', 'API', 'Blog', 'Guides'],
  },
  {
    title: 'Company',
    links: ['About', 'Careers', 'Contact'],
  },
  {
    title: 'Legal',
    links: ['Privacy', 'Terms', 'Cookies', 'Security'],
  },
];

const SOCIAL_LINKS = ['Twitter', 'LinkedIn', 'GitHub', 'YouTube', 'Dribbble'];

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      alert(`Subscription successful! ${email} has been subscribed to the Pulse ledger.`);
      setEmail('');
    }
  };

  const handleFooterClick = (e: React.MouseEvent, link: string) => {
    e.preventDefault();
    if (link === 'Features' || link === 'Security') {
      document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
    } else if (link === 'Pricing') {
      document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
    } else if (link === 'Customers' || link === 'Documentation' || link === 'API') {
      document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  return (
    <footer className="relative w-full border-t border-white/5 bg-[#05070B] pt-24 pb-12 px-4 md:px-8 overflow-hidden z-10">
      
      {/* Very subtle background animated gradient blobs for high-end polish */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#6C7CFF]/2 to-transparent opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-20 relative z-10 select-none">
        
        {/* Top Section: Branding, Tagline, & Large Newsletter Input */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Logo & Tagline */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#6C7CFF] to-[#45C7FF] flex items-center justify-center shadow-md">
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
              </div>
              <span className="font-instrument text-2xl font-light tracking-wide text-white">
                PulseAnalytics AI
              </span>
            </div>
            <p className="text-neutral-500 text-sm font-light max-w-sm">
              Transforming data into intelligent decisions. Stream metrics, generate automatic recommendations, and predict trends in real time.
            </p>
          </div>

          {/* Large Newsletter Subscription */}
          <div className="lg:col-span-7 flex flex-col gap-4 w-full">
            <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">
              Subscribe to the Pulse ledger
            </span>
            <p className="text-neutral-500 text-xs font-light">
              Receive updates on feature releases, roadmap indicators, and analytics reports weekly.
            </p>
            <form onSubmit={handleSubscribe} className="flex w-full max-w-lg gap-2 mt-2">
              <input
                type="email"
                placeholder="enter email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-grow px-5 py-3.5 bg-white/3 border border-white/5 rounded-xl text-xs placeholder:text-neutral-600 focus:outline-none focus:border-[#6C7CFF]/50 transition-colors focus:ring-1 focus:ring-[#6C7CFF]/20 text-white font-sans"
                required
              />
              <button type="submit" className="px-6 py-3.5 rounded-xl bg-white text-slate-950 font-bold text-xs tracking-wider uppercase flex items-center gap-1.5 transition-all hover:opacity-90 active:scale-95 cursor-pointer">
                Subscribe <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </div>

        {/* Middle Section: Navigation Columns Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 lg:gap-8 pt-8 border-t border-white/5">
          {NAVIGATION_COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col gap-4">
              <span className="text-[10px] font-bold text-white uppercase tracking-widest">
                {col.title}
              </span>
              <ul className="flex flex-col gap-3 text-xs text-neutral-500 font-light">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      onClick={(e) => handleFooterClick(e, link)}
                      className="hover:text-white transition-colors duration-300 relative group py-0.5 inline-block"
                    >
                      {link}
                      {/* Underline animated indicator */}
                      <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#6C7CFF] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section: Copyrights, Socials, & Pulsing Status */}
        <div className="flex flex-col lg:flex-row justify-between items-center pt-8 border-t border-white/5 text-[10px] text-neutral-500 font-semibold tracking-wider gap-6">
          
          {/* Left copyright */}
          <div className="flex items-center gap-2">
            <span>© 2026 PulseAnalytics AI.</span>
            <span className="text-neutral-700">|</span>
            <span className="text-neutral-600 font-normal italic">Built with AI.</span>
          </div>

          {/* Center Socials */}
          <div className="flex flex-wrap justify-center gap-6">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social}
                href={`#${social.toLowerCase()}`}
                className="hover:text-slate-300 transition-colors duration-300 py-0.5"
              >
                {social}
              </a>
            ))}
          </div>

          {/* Right Status */}
          <div className="flex items-center gap-2 bg-[#30D158]/5 border border-[#30D158]/20 px-3.5 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-[#30D158] animate-pulse" />
            <span className="text-[#30D158] font-bold tracking-widest text-[9px] uppercase">
              All systems operational
            </span>
          </div>

        </div>

      </div>
    </footer>
  );
}
