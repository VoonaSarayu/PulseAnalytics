import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Sparkles, Send, AlertTriangle, TrendingUp, RefreshCw } from 'lucide-react';

interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
  isStreaming?: boolean;
}

const AI_RESPONSE_BULLETS = [
  "• Revenue declined 4.7% week over week in EMEA.",
  "• Primary driver: mobile checkout abandonment increased by 1.8 points in Germany and Austria.",
  "• Suggested action: reallocate budget toward retargeting and incentive offers for high-intent carts.",
  "• Expected impact: recover 9% of at-risk MRR within the next 21 days."
];

export default function AiAssistant() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  
  // Chat state
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [simTrigger, setSimTrigger] = useState(0);

  const [inputText, setInputText] = useState('');

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputText.trim()) {
      const question = inputText;
      setMessages((prev) => [...prev, { sender: 'user', text: question }]);
      setInputText('');
      setIsTyping(true);

      setTimeout(() => {
        setIsTyping(false);
        setMessages((prev) => [
          ...prev,
          {
            sender: 'ai',
            text: `Analyzing: "${question}". I’m cross-referencing CRM, finance, and campaign systems to surface the most relevant insight for your team.`,
          },
        ]);
      }, 1200);
    }
  };

  // Confidence Circle Progress
  const [confidence, setConfidence] = useState(0);

  // Streaming dialogue sequence
  useEffect(() => {
    if (!isInView) return;

    // Reset conversation
    setMessages([]);
    setIsTyping(false);
    setConfidence(0);

    const runSequence = async () => {
      // 1. User message appears
      await delay(800);
      setMessages([{ sender: 'user', text: "Why did revenue drop last week?" }]);

      // 2. AI typing state
      await delay(1000);
      setIsTyping(true);

      // 3. AI finishes typing, starts streaming
      await delay(2000);
      setIsTyping(false);
      
      let currentText = "";
      setMessages(prev => [...prev, { sender: 'ai', text: "", isStreaming: true }]);
      
      // Stream each bullet one by one
      for (const bullet of AI_RESPONSE_BULLETS) {
        for (let i = 0; i < bullet.length; i++) {
          currentText += bullet[i];
          setMessages(prev => {
            const next = [...prev];
            next[next.length - 1] = { sender: 'ai', text: currentText, isStreaming: true };
            return next;
          });
          await delay(25); // typing speed
        }
        currentText += "\n\n"; // add spacing for next bullet
        await delay(500); // pause between points
      }

      // Finish streaming, remove cursor
      setMessages(prev => {
        const next = [...prev];
        next[next.length - 1] = { sender: 'ai', text: currentText.trim(), isStreaming: false };
        return next;
      });

      // Animate confidence meter
      let confVal = 0;
      const confInterval = setInterval(() => {
        confVal += 2;
        if (confVal >= 97) {
          setConfidence(97);
          clearInterval(confInterval);
        } else {
          setConfidence(confVal);
        }
      }, 15);
    };

    runSequence();
  }, [isInView, simTrigger]);

  const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

  return (
    <section id="ai-assistant" className="relative w-full py-24 md:py-32 px-4 md:px-8 bg-[#05070B] overflow-hidden z-10">
      
      {/* Heavy radial glow */}
      <div className="absolute top-[30%] left-[20%] w-[700px] h-[500px] bg-glow-primary pointer-events-none opacity-30" />

      <div ref={containerRef} className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Side: Chat log (lg:col-span-7) */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          
          {/* Headline */}
          <div className="flex flex-col gap-4 text-left">
            <span className="text-xs font-semibold tracking-[0.25em] text-[#6C7CFF]/90 uppercase">
              AI Business Analyst
            </span>
            <h2 className="font-instrument text-4xl sm:text-5xl md:text-6xl font-normal text-white leading-tight">
              Meet Pulse AI
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base leading-relaxed max-w-xl">
              Your intelligent business analyst. Instead of spending hours reading reports, simply ask Pulse AI.
            </p>
          </div>

          {/* Interactive Chat Window */}
          <div className="glass-card border-white/8 p-5 md:p-6 w-full h-[400px] flex flex-col justify-between shadow-[0_30px_80px_rgba(0,0,0,0.65)] relative glow-card">
            
            {/* Top Toolbar */}
            <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-4 select-none">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#6C7CFF]" />
                <span className="text-xs font-semibold text-white tracking-wider">Pulse AI session</span>
              </div>
              <button
                onClick={() => setSimTrigger(p => p + 1)}
                className="text-neutral-500 hover:text-white transition-colors flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Re-simulate
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-grow overflow-y-auto flex flex-col gap-4 pr-2 select-text whitespace-pre-line font-sans text-sm">
              {messages.map((msg, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className={`flex gap-3 max-w-[85%] ${msg.sender === 'user' ? 'self-end flex-row-reverse' : 'self-start'}`}
                >
                  {/* User / Bot avatar */}
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center border text-xs font-semibold select-none flex-shrink-0 ${
                    msg.sender === 'user'
                      ? 'bg-white/5 border-white/10 text-white'
                      : 'bg-[#6C7CFF]/10 border-[#6C7CFF]/20 text-[#6C7CFF]'
                  }`}>
                    {msg.sender === 'user' ? 'U' : <Sparkles className="w-4 h-4 text-[#6C7CFF]" />}
                  </div>

                  {/* Message bubble */}
                  <div className={`p-4 rounded-2xl leading-relaxed text-xs md:text-sm font-light ${
                    msg.sender === 'user'
                      ? 'bg-[#6C7CFF] text-white rounded-tr-none'
                      : 'bg-white/5 border border-white/5 text-slate-300 rounded-tl-none relative'
                  }`}>
                    {msg.text}
                    {msg.isStreaming && (
                      <span className="w-1.5 h-3.5 bg-[#6C7CFF] inline-block animate-blink ml-1 align-middle" />
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="self-start flex gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#6C7CFF]/10 border border-[#6C7CFF]/20 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-[#6C7CFF] animate-pulse" />
                  </div>
                  <div className="bg-white/5 border border-white/5 p-4 rounded-2xl rounded-tl-none flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
            </div>

            {/* Real Interactive Input Bar */}
            <form onSubmit={handleChatSubmit} className="flex gap-2 border-t border-white/5 pt-4 mt-4 select-none w-full">
              <input
                type="text"
                placeholder="Ask Pulse AI anything..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-grow bg-white/3 border border-white/5 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none placeholder:text-neutral-600 font-sans"
              />
              <button type="submit" className="px-3.5 py-2.5 bg-[#6C7CFF]/15 border border-[#6C7CFF]/30 rounded-xl text-white cursor-pointer hover:bg-[#6C7CFF]/25 transition-colors">
                <Send className="w-3.5 h-3.5 text-[#6C7CFF]" />
              </button>
            </form>

          </div>

        </div>

        {/* Right Side: Floating widgets (lg:col-span-5) */}
        <div className="lg:col-span-5 flex flex-col gap-6 w-full select-none">
          
          {/* Confidence Indicator Gauge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-panel border-white/5 p-5 rounded-3xl flex justify-between items-center"
          >
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">AI Confidence</span>
              <span className="text-white font-semibold text-sm">Deep Learning Model</span>
              <span className="text-[10px] text-neutral-400">Verifying historical logs</span>
            </div>
            
            {/* Ring progress */}
            <div className="relative w-16 h-16 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="16" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="3" />
                <circle
                  cx="18"
                  cy="18"
                  r="16"
                  fill="none"
                  stroke="url(#confGrad)"
                  strokeWidth="3"
                  strokeDasharray={`${confidence} 100`}
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="confGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#6C7CFF" />
                    <stop offset="100%" stopColor="#30D158" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="absolute text-xs font-bold text-white font-mono">{confidence}%</span>
            </div>
          </motion.div>

          {/* Revenue Risk Warning widget */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="glass-panel border-[#FF5A5F]/20 bg-[#FF5A5F]/5 p-5 rounded-3xl flex gap-4 items-start"
          >
            <div className="w-9 h-9 rounded-xl bg-[#FF5A5F]/15 border border-[#FF5A5F]/35 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-5 h-5 text-[#FF5A5F]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold text-[#FF5A5F] uppercase tracking-widest">Active Risk Alert</span>
              <span className="text-white font-semibold text-sm">EU Conversion Drop</span>
              <p className="text-xs text-neutral-400 leading-normal">
                European sales conversion dropped 0.9% below standard monthly average.
              </p>
            </div>
          </motion.div>

          {/* Forecasted recovery widget */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="glass-panel border-[#30D158]/20 bg-[#30D158]/5 p-5 rounded-3xl flex gap-4 items-start"
          >
            <div className="w-9 h-9 rounded-xl bg-[#30D158]/15 border border-[#30D158]/35 flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-5 h-5 text-[#30D158]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold text-[#30D158] uppercase tracking-widest">Growth Recommendation</span>
              <span className="text-white font-semibold text-sm">Expected Recovery +12%</span>
              <p className="text-xs text-neutral-400 leading-normal">
                Re-allocating remarketing budget yields a high probability of restoring metrics.
              </p>
            </div>
          </motion.div>

        </div>

      </div>

    </section>
  );
}
