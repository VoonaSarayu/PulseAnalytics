import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface PricingProps {
  onSelectPlan: (plan: string) => void;
}

const PLANS = [
  {
    name: 'Starter',
    price: '$19',
    period: '/month',
    desc: 'Small businesses and growing startups.',
    features: [
      'Unlimited dashboards',
      'Basic AI insights',
      '5 team members',
      'Email support',
    ],
    cta: 'Get Started',
    popular: false,
    glow: 'group-hover:shadow-[0_0_30px_rgba(255,255,255,0.06)]',
  },
  {
    name: 'Pro',
    price: '$49',
    period: '/month',
    desc: 'Most popular option for scaling teams.',
    features: [
      'Everything in Starter',
      'Unlimited users',
      'Advanced AI recommendations',
      'Custom PDF/CSV reports',
      'Priority support (Slack & Email)',
      'Growth forecasting models',
      'Full developer API Access',
    ],
    cta: 'Start Free Trial',
    popular: true,
    glow: 'shadow-[0_0_50px_rgba(108,124,255,0.15)] group-hover:shadow-[0_0_60px_rgba(108,124,255,0.3)]',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    desc: 'Bespoke features for complex operations.',
    features: [
      'Everything in Pro',
      'Dedicated success manager',
      'SAML SSO integration',
      'Full audit logging parameters',
      'Unlimited developer API calls',
      'Bank-grade enterprise security',
      '24/7 Dedicated phone support',
    ],
    cta: 'Contact Sales',
    popular: false,
    glow: 'group-hover:shadow-[0_0_30px_rgba(69,199,255,0.06)]',
  },
];

export default function Pricing({ onSelectPlan }: PricingProps) {
  return (
    <section id="pricing" className="relative w-full py-24 md:py-32 px-4 md:px-8 bg-[#05070B] overflow-hidden z-10">
      
      {/* Background Glow */}
      <div className="absolute top-[40%] right-[10%] w-[600px] h-[400px] bg-glow-secondary pointer-events-none opacity-20" />

      <div className="max-w-7xl mx-auto flex flex-col gap-16 items-center">
        
        {/* Headings */}
        <div className="text-center flex flex-col items-center gap-4 max-w-2xl select-none">
          <span className="text-xs font-semibold tracking-[0.25em] text-[#45C7FF] uppercase">
            Pricing
          </span>
          <h2 className="font-instrument text-4xl sm:text-5xl md:text-6xl font-normal text-white leading-tight">
            Simple pricing <br />that scales with you.
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed max-w-xl">
            Choose a plan that fits your business. All plans include a 14-day free trial.
          </p>
        </div>

        {/* 3 Columns Cards Layout */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PLANS.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8 }}
              className={`glass-card p-8 md:p-10 flex flex-col justify-between relative group overflow-hidden ${
                plan.popular ? 'border-[#6C7CFF]/50 border-2' : 'border-white/8'
              } ${plan.glow}`}
            >
              {/* Pulsing Pro Highlights */}
              {plan.popular && (
                <>
                  <div className="absolute top-4 right-4 select-none">
                    <motion.span
                      animate={{ scale: [1, 1.05, 1], opacity: [0.8, 1, 0.8] }}
                      transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                      className="px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider bg-gradient-to-r from-[#6C7CFF] to-[#45C7FF] text-white shadow-lg"
                    >
                      Most Popular
                    </motion.span>
                  </div>
                  {/* Glowing background sweep */}
                  <div className="absolute -inset-[500px] bg-gradient-to-r from-transparent via-[#6C7CFF]/5 to-transparent rotate-45 pointer-events-none group-hover:translate-x-[200px] transition-transform duration-1000" />
                </>
              )}

              {/* Title & Price */}
              <div className="flex flex-col gap-4 select-none">
                <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">
                  {plan.name}
                </span>
                
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl md:text-5xl font-light font-sans text-white">
                    {plan.price}
                  </span>
                  <span className="text-neutral-500 text-xs font-semibold">
                    {plan.period}
                  </span>
                </div>
                
                <p className="text-neutral-400 text-xs font-light leading-relaxed">
                  {plan.desc}
                </p>
              </div>

              {/* Divider */}
              <div className="h-[1px] bg-white/5 my-6" />

              {/* Features List */}
              <ul className="flex flex-col gap-4 flex-grow text-xs text-neutral-300 font-light mb-8">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-3">
                    <div className="w-4 h-4 rounded-full bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 mt-0.5 select-none">
                      <Check className="w-2.5 h-2.5 text-[#30D158]" />
                    </div>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              {/* Action CTA Button */}
              <button
                onClick={() => onSelectPlan(plan.name)}
                className={`w-full py-4 rounded-xl font-semibold text-xs tracking-wider uppercase transition-all duration-300 hover:scale-[1.02] active:scale-95 cursor-pointer ${
                  plan.popular
                    ? 'bg-gradient-to-r from-[#6C7CFF] to-[#45C7FF] text-white shadow-[0_0_20px_rgba(108,124,255,0.35)]'
                    : 'bg-white/5 border border-white/8 text-slate-200 hover:bg-white/10 hover:border-white/20'
                }`}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>

      </div>

    </section>
  );
}
