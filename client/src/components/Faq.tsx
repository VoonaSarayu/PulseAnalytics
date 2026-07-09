import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    question: 'How secure is PulseAnalytics?',
    answer: 'PulseAnalytics protects your datasets using AES-256 bank-grade encryption at rest and TLS 1.3 parameters in transit. We support SAML SSO credentials, multi-factor authorization layers, isolated tenants, and are SOC2 Type II certified.',
  },
  {
    question: 'Can I connect my existing tools?',
    answer: 'Yes, absolutely. We support native database connections (Postgres, BigQuery, Snowflake) and direct SaaS API hookups (Stripe, Shopify, Salesforce, HubSpot, Zapier, Google Analytics) syncing in under five minutes.',
  },
  {
    question: 'Does PulseAnalytics support teams?',
    answer: 'Yes. PulseAnalytics is built for multi-user collaboration. You can create shared workspaces, set granular role permissions (Admin, Editor, Viewer), schedule automated custom reports for specific emails, and track changes in audit logs.',
  },
  {
    question: 'Can I export reports?',
    answer: 'Definitely. You can export any dashboard panel or chart rendering directly into high-fidelity PDF brochures, structured CSV datasets, or formatted Excel spreadsheets instantly, or configure daily automated mail deliveries.',
  },
  {
    question: 'Is there a free trial?',
    answer: 'Yes. All plans (Starter and Pro) come with a 14-day fully featured free trial. No credit card is required to sign up. You can cancel or upgrade your workspace package at any time directly from the settings panel.',
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="relative w-full py-24 md:py-32 px-4 md:px-8 bg-[#05070B] overflow-hidden z-10">
      
      {/* Background glow overlay */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-glow-primary pointer-events-none opacity-10" />

      <div className="max-w-4xl mx-auto flex flex-col gap-16">
        
        {/* Heading */}
        <div className="text-center flex flex-col items-center gap-4 select-none">
          <span className="text-xs font-semibold tracking-[0.25em] text-[#6C7CFF]/90 uppercase">
            Questions
          </span>
          <h2 className="font-instrument text-4xl sm:text-5xl md:text-6xl font-normal text-white leading-tight">
            Frequently asked questions.
          </h2>
        </div>

        {/* Accordion Layout list */}
        <div className="flex flex-col gap-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="glass-panel border-white/5 rounded-2xl overflow-hidden shadow-md"
              >
                {/* Accordion Header Trigger */}
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer group select-none"
                >
                  <span className="text-sm md:text-base font-semibold text-slate-200 group-hover:text-white transition-colors">
                    {faq.question}
                  </span>
                  
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 group-hover:text-white group-hover:bg-white/10 transition-colors flex-shrink-0"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </button>

                {/* Accordion Content Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-6 pb-6 pt-1 text-xs md:text-sm font-light leading-relaxed text-neutral-400 border-t border-white/3 select-text">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>

    </section>
  );
}
