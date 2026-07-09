import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';

interface NavbarProps {
  onLogin: () => void;
}

export default function Navbar({ onLogin }: NavbarProps) {
  const [activeLink, setActiveLink] = useState('Home');
  const NAV_ITEMS = ['Home', 'Platform', 'Pricing'];

  const triggerSearch = () => {
    // Dispatch ctrl+k event simulation
    const event = new KeyboardEvent('keydown', {
      key: 'k',
      ctrlKey: true,
      bubbles: true,
      cancelable: true,
    });
    window.dispatchEvent(event);
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 1 }}
      className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4"
    >
      {/* Compact floating black glass pill */}
      <nav className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/8 bg-black/85 backdrop-blur-2xl shadow-[0_15px_50px_rgba(0,0,0,0.8)] max-w-sm select-none">
        
        {/* Left-aligned search/logo icon */}
        <button
          onClick={triggerSearch}
          className="w-7 h-7 rounded-full bg-white/5 border border-white/8 hover:bg-white/10 text-neutral-400 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
          title="Search Console (Ctrl+K)"
        >
          <Search className="w-3.5 h-3.5" />
        </button>

        <div className="w-px h-3 bg-white/10" />

        {/* Navigation links */}
        {NAV_ITEMS.map((item) => {
          const isActive = activeLink === item;
          return (
            <button
              key={item}
              onClick={() => {
                setActiveLink(item);
                if (item === 'Home') {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else if (item === 'Platform') {
                  document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
                } else if (item === 'Pricing') {
                  document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className={`px-3 py-1.5 text-xs font-semibold tracking-wide transition-colors cursor-pointer rounded-full relative z-10 ${
                isActive ? 'text-white' : 'text-neutral-400 hover:text-white'
              }`}
            >
              <span className="relative z-10">{item}</span>
              {isActive && (
                <motion.div
                  layoutId="activePillNav"
                  className="absolute inset-0 bg-white/5 border border-white/8 rounded-full z-0"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          );
        })}

        {/* Separator line */}
        <div className="w-px h-3.5 bg-white/10" />

        {/* Sign In pill CTA */}
        <button
          onClick={onLogin}
          className="px-3.5 py-1.5 text-xs font-bold tracking-wide text-neutral-300 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/5 rounded-full cursor-pointer transition-all"
        >
          Sign In
        </button>

      </nav>
    </motion.header>
  );
}
