import { motion as m } from 'framer-motion';
import { Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    company: 'Spotify',
    logo: 'M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.586 14.424c-.18.295-.565.387-.86.207-2.377-1.454-5.37-1.783-8.894-.982-.336.076-.67-.135-.746-.472-.076-.336.135-.67.472-.746 3.855-.88 7.15-.51 9.82.128.297.18.388.567.208.865zm1.224-2.724c-.226.367-.707.487-1.074.26-2.72-1.672-6.87-2.157-10.08-1.182-.413.125-.847-.11-1.01-.52-.125-.41.11-.847.52-1.01 3.67-1.114 8.24-.57 11.385 1.36.368.226.488.708.26 1.075zm.106-2.833C14.392 8.71 8.442 8.513 5 9.557c-.53.16-1.09-.14-1.25-.67-.16-.53.14-1.09.67-1.25C8.4 6.39 15 6.616 19.16 9.09c.477.28.63.9.35 1.378-.28.477-.9.63-1.377.35z',
    name: 'Marcus Vance',
    role: 'Lead Data Architect',
    review: "PulseAnalytics' real-time dashboards transformed how we track global audio streams. We analyze millions of events instantly with zero lag.",
    img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80',
  },
  {
    company: 'Notion',
    logo: 'M4 3h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm2.5 4a.5.5 0 0 0-.5.5v9a.5.5 0 0 0 .5.5h1.75a.5.5 0 0 0 .5-.5V8.8l4 5.2h1.5l4-5.2v7.2a.5.5 0 0 0 .5.5h1.75a.5.5 0 0 0 .5-.5v-9a.5.5 0 0 0-.5-.5h-2l-4.5 5.85L7.5 7h-1z',
    name: 'Elena Rostova',
    role: 'VP of Product',
    review: 'The absolute ease of use and gorgeous visual hierarchy makes reporting key metrics simple. Onboarding our analytics team took under an hour.',
    img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80',
  },
  {
    company: 'Airbnb',
    logo: 'M12 21.96c-.3 0-.58-.1-.83-.3L5.43 17.1a8.55 8.55 0 0 1-3.15-6.63 7.82 7.82 0 0 1 1.76-4.99 7.37 7.37 0 0 1 5.6-2.57c1.78 0 3.4.63 4.6 1.8A7.2 7.2 0 0 1 18.66 3a7.37 7.37 0 0 1 5.6 2.57 7.82 7.82 0 0 1 1.76 4.99c0 2.57-1.12 5-3.15 6.63l-5.74 4.56c-.25.2-.53.3-.83.3zM12 4.93a5.37 5.37 0 0 0-4.06 1.86c-1 1.14-1.5 2.57-1.5 4.09 0 1.84.85 3.5 2.41 4.7l3.15-2.5c-1.17-.9-1.92-2.3-1.92-3.88a4 4 0 1 1 8 0c0 1.58-.75 2.98-1.92 3.88l3.15 2.5c1.56-1.2 2.41-2.86 2.41-4.7 0-1.52-.5-2.95-1.5-4.09A5.37 5.37 0 0 0 12 4.93z',
    name: 'Soren Kierk',
    role: 'Principal Engineer',
    review: "Handling our high-traffic booking triggers was a challenge. PulseAnalytics' performance metrics and lightning queries solved it instantly.",
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80',
  },
  {
    company: 'Shopify',
    logo: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15.5h-2v-2h2v2zm0-4h-2V7h2v6.5z', // fallback icon
    name: 'Clara Oswald',
    role: 'Director of Growth',
    review: 'Our merchant analytics rely heavily on seasonality. The predictive AI insights forecast our trend peaks with 98% accuracy.',
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&h=100&q=80',
  },
  {
    company: 'Canva',
    logo: 'M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z', // circle icon
    name: 'Devon Ken',
    role: 'Creative Lead',
    review: 'Every single micro-interaction, chart animation, and visual feedback transition feels premium and organic. Pure joy to work with.',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80',
  },
  {
    company: 'Slack',
    logo: 'M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523 2.528 2.528 0 0 1-2.522-2.523 2.528 2.528 0 0 1 2.522-2.52h2.52v2.52zm1.261 0a2.528 2.528 0 0 1 2.52-2.52h5.043a2.528 2.528 0 0 1 2.522 2.52v5.042a2.528 2.528 0 0 1-2.522 2.52H8.823a2.528 2.528 0 0 1-2.52-2.52v-5.042zM8.823 5.043a2.528 2.528 0 0 1 2.52-2.52 2.528 2.528 0 0 1 2.522 2.52v2.52h-2.522a2.528 2.528 0 0 1-2.52-2.52zm0 1.26a2.528 2.528 0 0 1 2.52 2.52v5.043a2.528 2.528 0 0 1-2.52 2.522H3.78a2.528 2.528 0 0 1-2.52-2.522V8.823a2.528 2.528 0 0 1 2.52-2.52h5.043zm10.135 3.781a2.528 2.528 0 0 1 2.52-2.522 2.528 2.528 0 0 1 2.522 2.522 2.528 2.528 0 0 1-2.522 2.52h-2.52v-2.52zm-1.262 0a2.528 2.528 0 0 1-2.52 2.52h-5.043a2.528 2.528 0 0 1-2.522-2.52V5.043a2.528 2.528 0 0 1 2.522-2.52h5.043a2.528 2.528 0 0 1 2.52 2.52v5.043zm-3.781 10.135a2.528 2.528 0 0 1-2.52 2.522 2.528 2.528 0 0 1-2.522-2.522v-2.52h2.522a2.528 2.528 0 0 1 2.52 2.52zm0-1.261a2.528 2.528 0 0 1-2.52-2.52v-5.043a2.528 2.528 0 0 1 2.52-2.522h5.043a2.528 2.528 0 0 1 2.52 2.522v5.043a2.528 2.528 0 0 1-2.52 2.52h-5.043z',
    name: 'Sarah Jenkins',
    role: 'VP of Data Ops',
    review: "Integrating with Slack channels allows our teams to query key databases instantly via simple conversational messages. It redefined workflow speeds.",
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80',
  },
];

export default function TrustedLeaders() {
  return (
    <section id="customers" className="relative w-full py-24 md:py-32 px-4 md:px-8 bg-[#05070B] overflow-hidden z-10">
      {/* Background glow overlay */}
      <div className="absolute top-[30%] left-[10%] w-[600px] h-[500px] bg-glow-primary pointer-events-none opacity-20" />

      <div className="max-w-7xl mx-auto flex flex-col gap-16 items-center">
        {/* Headings */}
        <div className="text-center flex flex-col items-center gap-4 max-w-2xl">
          <span className="text-xs font-semibold tracking-[0.25em] text-[#6C7CFF]/90 uppercase">
            Customers
          </span>
          <h2 className="font-instrument text-4xl sm:text-5xl md:text-6xl font-normal text-white leading-tight">
            Trusted by <br />fast-growing companies.
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed max-w-xl">
            From startups to global enterprises, PulseAnalytics helps organizations make data-driven decisions with confidence.
          </p>
        </div>

        {/* Testimonials 6 Card Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((test, index) => (
            <m.div
              key={test.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="glass-card border-white/8 p-6 md:p-8 flex flex-col justify-between gap-6 relative overflow-hidden group cursor-pointer hover:shadow-[0_0_30px_rgba(108,124,255,0.15)]"
            >
              {/* Star Rating & Logo */}
              <div className="flex justify-between items-center select-none">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#F7B500] stroke-[#F7B500]" />
                  ))}
                </div>
                
                {/* Company Logo representation */}
                <div className="flex items-center gap-1.5 text-neutral-400 opacity-60 group-hover:opacity-100 transition-opacity">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d={test.logo} />
                  </svg>
                  <span className="text-[10px] font-bold uppercase tracking-wider">{test.company}</span>
                </div>
              </div>

              {/* Review Text */}
              <p className="text-xs sm:text-sm font-light text-slate-300 leading-relaxed italic select-text">
                "{test.review}"
              </p>

              {/* Profile details */}
              <div className="flex items-center gap-3 border-t border-white/5 pt-4 mt-2 select-none">
                <img
                  src={test.img}
                  alt={test.name}
                  className="w-10 h-10 rounded-full object-cover border border-white/10"
                />
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-white leading-tight">{test.name}</span>
                  <span className="text-[10px] text-neutral-500 font-medium">{test.role}</span>
                </div>
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
