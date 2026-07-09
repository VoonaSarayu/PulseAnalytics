import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

const WORDS = ["Analyze", "Visualize", "Predict", "Optimize", "Scale"];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);

  // Counter logic
  useEffect(() => {
    const duration = 2800; // 2.8s total loading
    const intervalTime = 25;
    const steps = duration / intervalTime;
    const increment = 100 / steps;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  // Rotating words logic
  useEffect(() => {
    const wordTimer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % WORDS.length);
    }, 550);

    return () => clearInterval(wordTimer);
  }, []);

  // Complete animation logic
  useEffect(() => {
    if (progress === 100) {
      const finishTimer = setTimeout(() => {
        setIsDone(true);
        // Wait for slide-up animation to complete before calling onComplete
        const exitTimer = setTimeout(() => {
          onComplete();
        }, 800);
        return () => clearTimeout(exitTimer);
      }, 400);
      return () => clearTimeout(finishTimer);
    }
  }, [progress, onComplete]);

  // Format progress to '00X' or '0XX' or '100'
  const formatNumber = (num: number) => {
    const floor = Math.floor(num);
    if (floor < 10) return `00${floor}`;
    if (floor < 100) return `0${floor}`;
    return '100';
  };

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100vh', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[9999] flex flex-col justify-between bg-black p-8 md:p-16 select-none"
        >
          {/* Top Row: Brand & Counter */}
          <div className="flex justify-between items-start w-full">
            <span className="font-instrument text-2xl font-light tracking-wide text-white">
              PulseAnalytics AI
            </span>
            <span className="font-mono text-3xl font-light tracking-widest text-[#45C7FF] drop-shadow-[0_0_12px_rgba(69,199,255,0.4)]">
              {formatNumber(progress)}
            </span>
          </div>

          {/* Center Rotating Words */}
          <div className="flex flex-col items-center justify-center flex-grow">
            <div className="relative h-20 flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={WORDS[wordIndex]}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -40, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="font-instrument text-5xl md:text-7xl font-light tracking-wider text-slate-100 italic"
                >
                  {WORDS[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Progress Bar */}
          <div className="w-full flex flex-col gap-4">
            <div className="h-[2px] w-full bg-neutral-900 overflow-hidden rounded-full relative">
              <motion.div
                className="h-full bg-gradient-to-r from-[#6C7CFF] via-[#45C7FF] to-[#30D158] shadow-[0_0_15px_rgba(69,199,255,0.6)]"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>
            <div className="flex justify-between text-xs tracking-widest text-neutral-500 font-sans uppercase">
              <span>SYSTEMS INIT</span>
              <span>ESTABLISHING SECURE CONNECTION</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
