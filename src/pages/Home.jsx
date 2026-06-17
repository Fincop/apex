import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Check, Trophy, Star, Award, Shield, Users, Clock } from 'lucide-react';
import Hero from '@/components/Hero';

const racingImages = [
  'https://media.base44.com/images/public/6a326f3b60d4c20956bd06da/e345b0af9_acc_055.webp',
  'https://media.base44.com/images/public/6a326f3b60d4c20956bd06da/a8e0b7294_assetto-corsa-competizione-cover-image.webp',
  'https://media.base44.com/images/public/6a326f3b60d4c20956bd06da/1f27e8370_timthumb.webp',
  'https://media.base44.com/images/public/6a326f3b60d4c20956bd06da/89c60350c_wallpapersdencom_assetto-corsa-competizione-hd-gaming-new_3840x2160.webp',
];

const eventTypes = [
  { icon: Users, label: 'Corporate Events & Team Building', image: racingImages[0] },
  { icon: Star, label: 'Birthday Parties', image: racingImages[1] },
  { icon: Shield, label: 'School Functions', image: racingImages[2] },
  { icon: Trophy, label: 'Festivals & Markets', image: racingImages[3] },
  { icon: Clock, label: 'Car Meets & Activations', image: racingImages[0] },
];

const reasons = [
  { text: 'Professional branded setup', image: racingImages[1] },
  { text: 'Competitive race formats', image: racingImages[3] },
  { text: 'Fully mobile and self-powered', image: racingImages[2] },
  { text: 'Easy setup at any location', image: racingImages[0] },
  { text: 'Unique entertainment that stands out', image: racingImages[1] },
];

const latestUpdates = [
  {
    tag: 'RACING NEWS',
    title: 'Leaderboard Challenge Now Open',
    text: 'Guests can compete for the fastest lap at selected Apex events, with top times featured on event-day leaderboards.',
    image: racingImages[3],
  },
  {
    tag: 'APEX UPDATE',
    title: 'Mobile Sim Setup Ready For More Venues',
    text: 'Our self-powered racing simulator setup is built for schools, corporate activations, markets, and private events.',
    image: racingImages[0],
  },
  {
    tag: 'FEATURED CONTENT',
    title: 'Pro-Style Racing For Every Driver',
    text: 'Realistic steering, timed sessions, and race formats help beginners and enthusiasts feel the pressure of the final lap.',
    image: racingImages[1],
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* Racing News & Updates */}
      <section className="py-20 bg-card border-y border-border" aria-labelledby="updates-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="font-mono text-[10px] tracking-[0.3em] text-primary uppercase mb-4">
              /// LIVE_FEED
            </p>
            <h2 id="updates-heading" className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-[0.05em] text-foreground mb-4">
              CURRENT RACING NEWS &amp; UPDATES
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Browse the latest Apex Mobile Racing updates, featured racing content, and event highlights from the track.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {latestUpdates.map((item, i) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="corner-brackets bg-background p-4 overflow-hidden"
              >
                <img
                  src={item.image}
                  alt={`${item.title} featured racing update`}
                  className="w-full h-40 object-cover clip-notch hud-image opacity-85 mb-5"
                  loading="lazy"
                  decoding="async"
                />
                <p className="font-mono text-[10px] tracking-[0.25em] text-primary uppercase mb-3">
                  {item.tag}
                </p>
                <h3 className="font-heading text-2xl font-black uppercase tracking-[0.06em] text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.text}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Bringing the Track to You */}
      <section className="py-20 lg:py-28" aria-labelledby="track-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="font-mono text-[10px] tracking-[0.3em] text-primary uppercase mb-4">
                /// 01_MISSION
              </p>
              <h2 id="track-heading" className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-[0.05em] text-foreground leading-[1.05] mb-4">
                BRINGING THE<br />TRACK TO YOU
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6 text-base font-medium">
                We bring a high-energy racing simulator experience directly to your event. Perfect for corporate functions, birthdays, schools, and festivals.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6 text-base">
                Apex Mobile Racing delivers a fully mobile racing simulator experience with multiple rigs, realistic steering, and competitive race formats. Whether you&apos;re racing friends or competing for the fastest lap, we create an exciting, interactive experience for all ages.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Realistic racing simulators',
                  'Live leaderboard competitions',
                  'Race your friends in real time',
                  'Fun for beginners and enthusiasts',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="https://api.whatsapp.com/send?phone=27793054430"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 bg-primary text-primary-foreground font-heading font-bold uppercase tracking-[0.15em] text-sm hover:bg-primary/90 transition-all rounded-sm min-h-[48px]"
              >
                BOOK YOUR EVENT <Phone className="w-4 h-4" />
              </a>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="corner-brackets p-1">
                <img
                  src="https://media.base44.com/images/public/6a326f3b60d4c20956bd06da/1f27e8370_timthumb.webp"
                  decoding="async"
                  alt="Close-up of Apex Mobile Racing simulator cockpit with professional steering wheel and display"
                  className="w-full h-auto clip-notch hud-image"
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Event Types */}
      <section className="py-20 bg-card" aria-labelledby="events-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="font-mono text-[10px] tracking-[0.3em] text-primary uppercase mb-4">
              /// 02_DEPLOYMENT
            </p>
            <h2 id="events-heading" className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-[0.05em] text-foreground mb-4">
              WE CATER FOR ALL EVENTS
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              We bring everything needed and set up at your location &mdash; no power, no internet, no hassle.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {eventTypes.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="corner-brackets p-4 bg-background flex flex-col items-center text-center gap-3 hover:border-primary/30 transition-all group overflow-hidden"
              >
                <img
                  src={item.image}
                  alt="Racing simulator visual"
                  className="w-full h-24 object-cover clip-notch hud-image opacity-80 group-hover:opacity-100 transition-opacity"
                  loading="lazy"
                  decoding="async"
                />
                <item.icon className="w-7 h-7 text-primary/60 group-hover:text-primary transition-colors" />
                <span className="text-sm font-heading font-semibold uppercase tracking-[0.08em] text-foreground leading-tight">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Competition */}
      <section className="py-20 lg:py-28" aria-labelledby="competition-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <div className="corner-brackets p-1">
                <img
                  src="https://media.base44.com/images/public/6a326f3b60d4c20956bd06da/e345b0af9_acc_055.webp"
                  decoding="async"
                  alt="Competitors racing on Apex Mobile Racing simulators at a live event with leaderboard display"
                  className="w-full h-auto clip-notch hud-image"
                  loading="lazy"
                />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <p className="font-mono text-[10px] tracking-[0.3em] text-primary uppercase mb-4">
                /// 03_COMPETITION
              </p>
              <h2 id="competition-heading" className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-[0.05em] text-foreground leading-[1.05] mb-6">
                MORE THAN<br />JUST RACING
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6 text-base">
                Take part in our leaderboard challenges and compete for the fastest lap. Can you become the Apex Champion?
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                {[
                  { icon: Trophy, text: 'Race against friends' },
                  { icon: Star, text: 'Compete for top times' },
                  { icon: Award, text: 'Qualify for finals events' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 px-4 py-2 border border-border rounded-sm">
                    <item.icon className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-sm font-heading font-semibold uppercase tracking-[0.08em] text-foreground">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
              <a
                href="https://api.whatsapp.com/send?phone=27793054430"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 bg-primary text-primary-foreground font-heading font-bold uppercase tracking-[0.15em] text-sm hover:bg-primary/90 transition-all rounded-sm min-h-[48px]"
              >
                BOOK YOUR EVENT <Phone className="w-4 h-4" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Apex */}
      <section className="py-20 bg-card" aria-labelledby="why-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="font-mono text-[10px] tracking-[0.3em] text-primary uppercase mb-4">
              /// 04_ADVANTAGE
            </p>
            <h2 id="why-heading" className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-[0.05em] text-foreground mb-4">
              WHY APEX MOBILE RACING
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {reasons.map((reason, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="p-4 bg-background corner-brackets overflow-hidden"
              >
                <img
                  src={reason.image}
                  alt="Racing feature visual"
                  className="w-full h-24 object-cover clip-notch hud-image opacity-80 mb-4"
                  loading="lazy"
                  decoding="async"
                />
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm text-muted-foreground">{reason.text}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="py-20 lg:py-28 border-t border-border" aria-labelledby="pricing-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-mono text-[10px] tracking-[0.3em] text-primary uppercase mb-4">
              /// 05_PRICING
            </p>
            <h2 id="pricing-heading" className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-[0.05em] text-foreground mb-10">
              PACKAGES &amp; PRICING
            </h2>
          </motion.div>
          <div className="mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-heading font-bold uppercase tracking-[0.15em] text-sm hover:bg-primary/90 transition-all rounded-sm min-h-[48px]"
            >
              VIEW FULL PACKAGES <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-card border-t border-border" aria-label="Final call to action">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl sm:text-4xl font-black uppercase tracking-[0.05em] text-foreground mb-4">
              READY TO RACE?
            </h2>
            <p className="text-muted-foreground mb-8">
              Book your event now and bring the thrill of the track to your next gathering.
            </p>
            <a
              href="https://api.whatsapp.com/send?phone=27793054430"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-heading font-bold uppercase tracking-[0.15em] text-sm hover:bg-primary/90 transition-all hover:box-glow-red rounded-sm min-h-[48px]"
            >
              BOOK YOUR EVENT <Phone className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}