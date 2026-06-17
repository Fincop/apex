import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, Gauge } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const rpmValue = 800 + Math.round(scrollProgress * 8200);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden" aria-label="Hero">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://media.base44.com/images/public/6a326f3b60d4c20956bd06da/89c60350c_wallpapersdencom_assetto-corsa-competizione-hd-gaming-new_3840x2160.webp"
          fetchpriority="high"
          alt="Apex Mobile Racing simulator rigs at a live event with drivers in cockpit seats under red stage lighting"
          className="w-full h-full object-cover opacity-45 hud-image"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.04)_2px,rgba(0,0,0,0.04)_4px)] pointer-events-none" aria-hidden="true" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 lg:py-36">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {/* System label */}
          <p className="font-mono text-[10px] tracking-[0.3em] text-primary uppercase mb-6">
            /// SYSTEM ONLINE
          </p>

          {/* H1 with speed-line */}
          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-[0.05em] text-foreground leading-[0.9] speed-line">
            APEX MOBILE<br />RACING
          </h1>

          {/* Tagline */}
          <p className="mt-8 text-lg sm:text-xl md:text-2xl text-muted-foreground font-heading uppercase tracking-[0.2em] font-light">
            FEEL THE FINISH LINE
          </p>

          {/* CTAs */}
          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            <a
              href="https://api.whatsapp.com/send?phone=27793054430"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-heading font-bold uppercase tracking-[0.15em] text-sm hover:bg-primary/90 transition-all hover:box-glow-red rounded-sm min-h-[48px] group"
            >
              BOOK YOUR EVENT
              <Phone className="w-4 h-4 group-hover:scale-110 transition-transform" />
            </a>
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 border border-border text-foreground font-heading font-bold uppercase tracking-[0.15em] text-sm hover:border-primary hover:text-primary transition-all rounded-sm min-h-[48px] group"
            >
              SEE PACKAGES
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </div>

      {/* RPM Gauge (fixed, desktop only) */}
      <div className="fixed bottom-6 right-6 z-40 hidden lg:flex flex-col items-center gap-1" aria-hidden="true">
        <Gauge className="w-4 h-4 text-primary/50" />
        <div className="relative w-14 h-14">
          <svg viewBox="0 0 100 100" className="w-full h-full -rotate-[130deg]">
            <circle
              cx="50" cy="50" r="42"
              fill="none"
              stroke="rgba(42,42,42,0.6)"
              strokeWidth="5"
              strokeDasharray="180 260"
              strokeLinecap="round"
            />
            <circle
              cx="50" cy="50" r="42"
              fill="none"
              stroke="hsl(358, 100%, 56%)"
              strokeWidth="5"
              strokeDasharray={`${scrollProgress * 180} 260`}
              strokeLinecap="round"
              className="transition-all duration-100"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-mono text-[10px] text-primary font-bold leading-none">{rpmValue}</span>
            <span className="font-mono text-[6px] text-muted-foreground uppercase tracking-wider mt-0.5">RPM</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2" aria-hidden="true">
        <span className="font-mono text-[9px] text-muted-foreground uppercase tracking-[0.3em]">SCROLL</span>
        <div className="w-[1px] h-8 bg-primary/20">
          <motion.div
            className="w-full bg-primary"
            animate={{ height: ['0%', '100%', '0%'], opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </div>
    </section>
  );
}