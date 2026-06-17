import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Shield, Zap, Award } from 'lucide-react';

export default function About() {
  return (
    <>
      {/* Page Hero */}
      <section className="py-20 lg:py-28 border-b border-border" aria-labelledby="about-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <p className="font-mono text-[10px] tracking-[0.3em] text-primary uppercase mb-4">
              /// 01_MISSION_LOG
            </p>
            <h1 id="about-heading" className="font-heading text-5xl sm:text-6xl lg:text-7xl font-black uppercase tracking-[0.05em] text-foreground leading-[0.95] mb-6">
              ABOUT<br />APEX
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              We don&apos;t just bring simulators &mdash; we bring the full adrenaline of motorsport to your doorstep.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 lg:py-28" aria-labelledby="mission-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="font-mono text-[10px] tracking-[0.3em] text-primary uppercase mb-4">
                /// 02_ORIGIN
              </p>
              <h2 id="mission-heading" className="font-heading text-4xl sm:text-5xl font-black uppercase tracking-[0.05em] text-foreground leading-[1.05] mb-6">
                OUR MISSION
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4 text-base">
                Apex Mobile Racing was born from a simple idea: bring the thrill of professional motorsport simulation to anyone, anywhere. We take the complexity out of event entertainment and deliver a turnkey racing experience.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8 text-base">
                From corporate team-builders to birthday celebrations, we&apos;ve engineered a mobile platform that transforms any space into a competitive racing arena &mdash; complete with live leaderboards, professional-grade hardware, and an atmosphere that feels like race day.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 px-6 py-3 bg-primary text-primary-foreground font-heading font-bold uppercase tracking-[0.15em] text-sm hover:bg-primary/90 transition-all rounded-sm min-h-[48px]"
              >
                GET IN TOUCH <ArrowRight className="w-4 h-4" />
              </Link>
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
                  src="https://media.base44.com/images/public/6a326f3b60d4c20956bd06da/e345b0af9_acc_055.webp"
                  decoding="async"
                  alt="Apex Mobile Racing event setup with simulator rigs and participants at a live event"
                  className="w-full h-auto clip-notch hud-image"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 font-mono text-[9px] text-primary/50 uppercase tracking-[0.2em]" aria-hidden="true">
                &larr; FANATEC DD PRO WHEEL
              </div>
              <div className="absolute -top-4 -right-4 font-mono text-[9px] text-primary/50 uppercase tracking-[0.2em] text-right" aria-hidden="true">
                LIVE LEADERBOARD &rarr;
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="py-20 bg-card border-t border-border" aria-labelledby="different-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="font-mono text-[10px] tracking-[0.3em] text-primary uppercase mb-4">
              /// 03_DIFFERENTIATOR
            </p>
            <h2 id="different-heading" className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-[0.05em] text-foreground">
              WHAT SETS US APART
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'PROFESSIONAL GRADE',
                desc: 'Fanatec direct-drive wheels, load-cell pedals, and high-refresh displays &mdash; the same hardware pros use.',
              },
              {
                icon: Zap,
                title: 'FULLY MOBILE',
                desc: 'Self-powered, no external power or internet needed. We arrive, set up in 20 minutes, and you race.',
              },
              {
                icon: Award,
                title: 'COMPETITION FORMAT',
                desc: 'Live leaderboards, timed sessions, and tournament brackets turn your event into a true race day.',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.15 }}
                className="corner-brackets p-6 bg-background"
              >
                <item.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="font-heading text-lg font-bold uppercase tracking-[0.1em] text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 border-t border-border" aria-label="Final call to action">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl sm:text-4xl font-black uppercase tracking-[0.05em] text-foreground mb-4">
              READY TO EXPERIENCE APEX?
            </h2>
            <p className="text-muted-foreground mb-8">
              Let&apos;s bring the track to your next event.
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