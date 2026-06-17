import { motion } from 'framer-motion';
import ServiceCard from '@/components/ServiceCard';
import { Check } from 'lucide-react';

const packages = [
  {
    name: 'BASIC',
    tag: 'ENTRY LEVEL',
    price: 'From R3,500',
    unit: '2 Hours',
    image: 'https://media.base44.com/images/public/6a326f3b60d4c20956bd06da/a8e0b7294_assetto-corsa-competizione-cover-image.webp',
    features: [
      'Mobile racing setup',
      'Multiple simulators',
      'Casual racing sessions',
      'Setup & Breakdown',
    ],
    highlight: false,
  },
  {
    name: 'STANDARD',
    tag: 'MOST POPULAR',
    price: 'From R4,500',
    unit: '2 Hours',
    image: 'https://media.base44.com/images/public/6a326f3b60d4c20956bd06da/1f27e8370_timthumb.webp',
    features: [
      'Everything in Basic',
      'Live leaderboard mode',
      'Event host included',
      'Dedicated Event Host',
    ],
    highlight: true,
  },
  {
    name: 'PREMIUM',
    tag: 'RACE EVENT',
    price: 'From R5,500',
    unit: 'Full Day',
    image: 'https://media.base44.com/images/public/6a326f3b60d4c20956bd06da/e345b0af9_acc_055.webp',
    features: [
      'Full race format',
      'Practice + Qualifying + Race',
      'Competitive event experience',
      'Hosted racing sessions',
      'Branded Canopy & Flags',
      'Live Streaming Setup',
    ],
    highlight: false,
  },
];

const includesItems = [
  'Professional setup & breakdown',
  'All racing hardware and software',
  'Live leaderboard system',
  'Event host / marshal',
  'Custom track selection',
  'Self-powered &mdash; no external power needed',
];

export default function Services() {
  return (
    <>
      {/* Page Hero */}
      <section className="py-20 lg:py-28 border-b border-border" aria-labelledby="services-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <p className="font-mono text-[10px] tracking-[0.3em] text-primary uppercase mb-4">
              /// PERFORMANCE TIERS
            </p>
            <h1 id="services-heading" className="font-heading text-5xl sm:text-6xl lg:text-7xl font-black uppercase tracking-[0.05em] text-foreground leading-[0.95] mb-6">
              OUR<br />PACKAGES
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              Choose your performance tier. Every package includes full setup, breakdown, and a dedicated event experience.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Package Cards */}
      <section className="py-20 lg:py-28" aria-label="Service packages">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
            {packages.map((pkg, i) => (
              <ServiceCard key={pkg.name} pkg={pkg} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 bg-card border-t border-border" aria-labelledby="includes-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="font-mono text-[10px] tracking-[0.3em] text-primary uppercase mb-4">
              /// ALL PACKAGES INCLUDE
            </p>
            <h2 id="includes-heading" className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-[0.05em] text-foreground">
              EVERY PACKAGE COMES WITH
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-3xl mx-auto">
            {includesItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.08 }}
                className="flex items-center gap-3 p-4 corner-brackets bg-background"
              >
                <Check className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm text-muted-foreground">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}