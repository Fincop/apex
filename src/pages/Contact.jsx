import { motion } from 'framer-motion';
import ContactForm from '@/components/ContactForm';

export default function Contact() {
  return (
    <>
      {/* Page Hero */}
      <section className="py-20 lg:py-28 border-b border-border" aria-labelledby="contact-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <p className="font-mono text-[10px] tracking-[0.3em] text-primary uppercase mb-4">
              /// COMMS CHANNEL
            </p>
            <h1 id="contact-heading" className="font-heading text-5xl sm:text-6xl lg:text-7xl font-black uppercase tracking-[0.05em] text-foreground leading-[0.95] mb-6">
              CONTACT<br />MISSION CONTROL
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              Ready to book or have questions? Send a transmission and we&apos;ll respond at racing speed.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 lg:py-28" aria-label="Contact form">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactForm />
        </div>
      </section>
    </>
  );
}