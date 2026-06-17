import { motion } from 'framer-motion';
import { Check, Zap, Flame, ArrowRight } from 'lucide-react';

export default function ServiceCard({ pkg, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className={`relative clip-parallelogram p-[1px] group ${
        pkg.highlight ? 'bg-primary/30' : 'bg-border'
      }`}
    >
      <div className={`clip-parallelogram p-6 sm:p-8 h-full transition-all duration-300 ${
        pkg.highlight
          ? 'bg-card border border-primary/20 hover:box-glow-red'
          : 'bg-card hover:bg-card/80'
      }`}>
        {/* Tag */}
        <div className="flex items-center gap-2 mb-6">
          {pkg.highlight ? (
            <Flame className="w-4 h-4 text-primary" />
          ) : pkg.name === 'ELITE' ? (
            <Zap className="w-4 h-4 text-primary" />
          ) : null}
          <span className={`font-mono text-[10px] uppercase tracking-[0.2em] ${
            pkg.highlight ? 'text-primary' : 'text-muted-foreground'
          }`}>
            {pkg.tag}
          </span>
        </div>

        {pkg.image && (
          <img
            src={pkg.image}
            alt={`${pkg.name} racing package visual`}
            className="w-full h-36 object-cover clip-notch hud-image opacity-85 mb-6"
            loading="lazy"
            decoding="async"
          />
        )}

        {/* Name */}
        <h3 className="font-heading text-3xl sm:text-4xl font-black uppercase tracking-[0.1em] text-foreground mb-2">
          {pkg.name}
        </h3>

        {/* Price */}
        <div className="flex items-baseline gap-1 mb-6">
          <span className="font-heading text-4xl sm:text-5xl font-black text-primary transition-all duration-300 group-hover:scale-105 origin-left">
            {pkg.price}
          </span>
          <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
            {pkg.unit}
          </span>
        </div>

        {/* Divider */}
        <div className="w-full h-[1px] bg-border mb-6" />

        {/* Features */}
        <ul className="space-y-3 mb-8">
          {pkg.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
              <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="https://api.whatsapp.com/send?phone=27793054430"
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center justify-center gap-2 w-full px-6 py-3 font-heading font-bold uppercase tracking-[0.15em] text-sm transition-all rounded-sm min-h-[48px] group/btn ${
            pkg.highlight
              ? 'bg-primary text-primary-foreground hover:bg-primary/90 hover:box-glow-red'
              : 'border border-border text-foreground hover:border-primary hover:text-primary'
          }`}
        >
          BOOK THIS PACKAGE
          <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
        </a>
      </div>
    </motion.article>
  );
}