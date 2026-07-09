import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Landing Page Components
import BackgroundVideo from './components/BackgroundVideo';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Features from './components/Features';
import DashboardPreview from './components/DashboardPreview';
import AiAssistant from './components/AiAssistant';
import Integrations from './components/Integrations';
import TrustedLeaders from './components/TrustedLeaders';
import Pricing from './components/Pricing';
import Faq from './components/Faq';
import Cta from './components/Cta';
import Footer from './components/Footer';

// Auth and Dashboard Components
const LoadingScreen = lazy(() => import('./components/LoadingScreen'));
const Auth = lazy(() => import('./components/Auth'));
const Dashboard = lazy(() => import('./components/Dashboard'));

// GSAP Imports
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const queryClient = new QueryClient();

type AppState = 'landing' | 'login' | 'register' | 'dashboard';

function AppFallback() {
  return (
    <div className="min-h-screen bg-[#05070B] flex items-center justify-center text-white/80 text-sm tracking-[0.2em] uppercase">
      Preparing experience...
    </div>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [appState, setAppState] = useState<AppState>('landing');

  // Reset scroll position on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [appState]);

  // GSAP Scroll Animations on Landing View
  useEffect(() => {
    if (isLoading || appState !== 'landing') {
      // Kill all ScrollTriggers when leaving landing page
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      return;
    }

    const timer = setTimeout(() => {
      const revealElements = document.querySelectorAll('.gsap-reveal');
      revealElements.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 30, filter: 'blur(10px)' },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 1.0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // Subtle scroll parallax on overlay
      gsap.to('.grain-overlay', {
        y: '20%',
        ease: 'none',
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });
    }, 100);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [isLoading, appState]);

  return (
    <QueryClientProvider client={queryClient}>
      <Suspense fallback={<AppFallback />}>
        {/* 1. Fullscreen Introductory Loading Sequence */}
        <LoadingScreen onComplete={() => setIsLoading(false)} />

        {/* 2. AnimatePresence Transitions for Routing States */}
        {!isLoading && (
          <AnimatePresence mode="wait">
          
          {/* STATE A: Landing Experience */}
          {appState === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, filter: 'blur(15px)', transition: { duration: 0.6 } }}
              className="relative w-full min-h-screen bg-[#05070B] overflow-x-hidden flex flex-col font-sans select-none"
            >
              <BackgroundVideo />
              <Navbar
                onLogin={() => setAppState('login')}
              />
              
              <main className="relative z-10 flex flex-col w-full">
                <HeroSection onStartFree={() => setAppState('register')} />

                <div className="gsap-reveal">
                  <Features />
                </div>

                <div className="gsap-reveal">
                  <DashboardPreview />
                </div>

                <div className="gsap-reveal">
                  <AiAssistant />
                </div>

                <div className="gsap-reveal">
                  <Integrations />
                </div>

                <div className="gsap-reveal">
                  <TrustedLeaders />
                </div>

                <div className="gsap-reveal">
                  <Pricing onSelectPlan={() => setAppState('register')} />
                </div>

                <div className="gsap-reveal">
                  <Faq />
                </div>

                <div className="gsap-reveal">
                  <Cta onStartFree={() => setAppState('register')} />
                </div>
              </main>

              <Footer />
            </motion.div>
          )}

          {/* STATE B: Auth Screens (Login / Register) */}
          {(appState === 'login' || appState === 'register') && (
            <motion.div
              key="auth"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.4 } }}
            >
              <Auth
                initialMode={appState}
                onAuthSuccess={() => setAppState('dashboard')}
                onBackToLanding={() => setAppState('landing')}
              />
            </motion.div>
          )}

          {/* STATE C: Premium Authenticated Dashboard Workspace */}
          {appState === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, filter: 'blur(20px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative w-full h-screen bg-[#05070B]"
            >
              <Dashboard onLogout={() => setAppState('landing')} />
            </motion.div>
          )}

          </AnimatePresence>
        )}
      </Suspense>
    </QueryClientProvider>
  );
}
