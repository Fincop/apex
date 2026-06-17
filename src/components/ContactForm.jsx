import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Phone, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { base44 } from '@/api/base44Client';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [focused, setFocused] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const nextErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) nextErrors.name = 'Full name is required.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!formData.message.trim()) nextErrors.message = 'Message is required.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      setStatus('idle');
      return;
    }

    setStatus('submitting');
    await base44.entities.ContactSubmission.create({
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
    });
    setStatus('success');
    setFormData({ name: '', email: '', message: '' });
    setErrors({});
    setTimeout(() => setStatus('idle'), 5000);
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const isDisabled = status === 'submitting' || status === 'success';

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="max-w-xl mx-auto space-y-10"
      noValidate
    >
      {/* Name */}
      <div className="relative pt-5">
        <label
          htmlFor="name"
          className={`absolute left-0 transition-all duration-200 font-heading uppercase tracking-[0.15em] text-xs font-bold ${
            focused === 'name' || formData.name
              ? '-top-0 text-primary text-[10px]'
              : 'top-5 text-muted-foreground'
          }`}
        >
          FULL NAME
        </label>
        <input
          id="name"
          type="text"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          onFocus={() => setFocused('name')}
          onBlur={() => setFocused(null)}
          required
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
          className={`w-full bg-transparent border-b-2 py-3 text-foreground text-base placeholder-transparent focus:outline-none transition-colors ${
            errors.name ? 'border-destructive focus:border-destructive' : 'border-border focus:border-primary'
          }`}
          placeholder="Your full name"
        />
        {errors.name && (
          <p id="name-error" className="mt-2 text-xs text-destructive font-medium">
            {errors.name}
          </p>
        )}
      </div>

      {/* Email */}
      <div className="relative pt-5">
        <label
          htmlFor="email"
          className={`absolute left-0 transition-all duration-200 font-heading uppercase tracking-[0.15em] text-xs font-bold ${
            focused === 'email' || formData.email
              ? '-top-0 text-primary text-[10px]'
              : 'top-5 text-muted-foreground'
          }`}
        >
          EMAIL ADDRESS
        </label>
        <input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => handleChange('email', e.target.value)}
          onFocus={() => setFocused('email')}
          onBlur={() => setFocused(null)}
          required
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
          className={`w-full bg-transparent border-b-2 py-3 text-foreground text-base placeholder-transparent focus:outline-none transition-colors ${
            errors.email ? 'border-destructive focus:border-destructive' : 'border-border focus:border-primary'
          }`}
          placeholder="your@email.com"
        />
        {errors.email && (
          <p id="email-error" className="mt-2 text-xs text-destructive font-medium">
            {errors.email}
          </p>
        )}
      </div>

      {/* Message */}
      <div className="relative pt-5">
        <label
          htmlFor="message"
          className={`absolute left-0 transition-all duration-200 font-heading uppercase tracking-[0.15em] text-xs font-bold ${
            focused === 'message' || formData.message
              ? '-top-0 text-primary text-[10px]'
              : 'top-5 text-muted-foreground'
          }`}
        >
          YOUR MESSAGE
        </label>
        <textarea
          id="message"
          value={formData.message}
          onChange={(e) => handleChange('message', e.target.value)}
          onFocus={() => setFocused('message')}
          onBlur={() => setFocused(null)}
          required
          rows={4}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={`w-full bg-transparent border-b-2 py-3 text-foreground text-base placeholder-transparent focus:outline-none transition-colors resize-none ${
            errors.message ? 'border-destructive focus:border-destructive' : 'border-border focus:border-primary'
          }`}
          placeholder="Tell us about your event..."
        />
        {errors.message && (
          <p id="message-error" className="mt-2 text-xs text-destructive font-medium">
            {errors.message}
          </p>
        )}
      </div>

      {/* Submit Button */}
      <motion.button
        type="submit"
        disabled={isDisabled}
        className={`w-full py-4 font-heading font-black uppercase tracking-[0.2em] text-sm rounded-sm transition-all min-h-[48px] flex items-center justify-center gap-3 ${
          status === 'success'
            ? 'bg-green-600 text-white'
            : status === 'error'
            ? 'bg-destructive text-destructive-foreground'
            : 'bg-primary text-primary-foreground hover:bg-primary/90 hover:box-glow-red'
        }`}
        whileTap={!isDisabled ? { scale: 0.98 } : {}}
      >
        {status === 'idle' && (
          <>
            LAUNCH MESSAGE
            <Send className="w-3.5 h-3.5" />
          </>
        )}
        {status === 'submitting' && (
          <>
            TRANSMITTING
            <Loader2 className="w-4 h-4 animate-spin" />
          </>
        )}
        {status === 'success' && (
          <>
            TRANSMISSION SENT
            <CheckCircle className="w-4 h-4" />
          </>
        )}
        {status === 'error' && (
          <>
            TRANSMISSION FAILED
            <AlertCircle className="w-4 h-4" />
          </>
        )}
      </motion.button>

      {/* WhatsApp Alternative */}
      <div className="text-center pt-4">
        <p className="text-[10px] text-muted-foreground mb-3 font-mono uppercase tracking-[0.2em]">
          /// DIRECT CHANNEL
        </p>
        <a
          href="https://api.whatsapp.com/send?phone=27793054430"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
        >
          <Phone className="w-4 h-4" />
          WhatsApp: +27 79 305 4430
        </a>
      </div>
    </motion.form>
  );
}