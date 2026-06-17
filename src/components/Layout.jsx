import { useEffect, useRef, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, Send } from 'lucide-react';

const navLinks = [
  { label: 'HOME', path: '/' },
  { label: 'SERVICES', path: '/services' },
  { label: 'ABOUT US', path: '/about' },
  { label: 'CONTACT', path: '/contact' },
];

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const location = useLocation();
  const lastScrollY = useRef(0);
  const hideTimer = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const isScrollingUp = currentY < lastScrollY.current;

      if (hideTimer.current) clearTimeout(hideTimer.current);

      if (currentY <= 10) {
        setNavVisible(true);
      } else if (isScrollingUp) {
        setNavVisible(true);
        hideTimer.current = setTimeout(() => setNavVisible(false), 900);
      } else {
        setNavVisible(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Navbar */}
      <header className={`sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border transition-transform duration-300 ease-out ${navVisible || menuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between" aria-label="Main navigation">
          {/* Logo */}
          <Link to="/" className="block h-12 sm:h-14 w-32 sm:w-40" aria-label="Apex Mobile Racing Home">
            <img
              src="https://media.base44.com/images/public/6a326f3b60d4c20956bd06da/b0e1dfa4d_apex_logo-removebg-preview.png"
              alt="Apex Mobile Racing logo"
              className="w-full h-full object-contain"
              loading="eager"
              decoding="async"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-xs tracking-[0.15em] font-heading font-semibold uppercase transition-colors duration-200 hover:text-primary ${
                  location.pathname === link.path ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://api.whatsapp.com/send?phone=27793054430"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-xs font-heading font-bold uppercase tracking-[0.15em] hover:bg-primary/90 transition-all hover:box-glow-red rounded-sm min-h-[48px] min-w-[48px]"
              aria-label="Book your event via WhatsApp"
            >
              BOOK NOW
              <Phone className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-foreground hover:text-primary transition-colors min-h-[48px] min-w-[48px] flex items-center justify-center"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-background border-b border-border">
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={`block text-sm tracking-[0.15em] font-heading font-semibold uppercase transition-colors hover:text-primary py-3 ${
                    location.pathname === link.path ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="https://api.whatsapp.com/send?phone=27793054430"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 bg-primary text-primary-foreground text-sm font-heading font-bold uppercase tracking-[0.15em] w-full justify-center rounded-sm mt-2 min-h-[48px]"
              >
                BOOK NOW <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-background border-t border-border" role="contentinfo">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
            {/* Left — Brand + Contact */}
            <div>
              <div className="w-52 h-20 mb-6">
                <img
                  src="https://media.base44.com/images/public/6a326f3b60d4c20956bd06da/b0e1dfa4d_apex_logo-removebg-preview.png"
                  alt="Apex Mobile Racing logo"
                  className="w-full h-full object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="space-y-1.5 text-sm text-muted-foreground">
                <p className="text-foreground font-medium">PIET VAN WYK</p>
                <a href="mailto:APEXMOBILERACING@OUTLOOK.COM" className="hover:text-primary transition-colors duration-200 block">
                  APEXMOBILERACING@OUTLOOK.COM
                </a>
                <a
                  href="https://api.whatsapp.com/send?phone=27793054430"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors duration-200"
                >
                  0793054430
                </a>
              </div>
            </div>

            {/* Center — Copyright */}
            <div className="flex items-center">
              <p className="text-xs text-muted-foreground">
                &copy; {new Date().getFullYear()} APEX MOBILE RACING. ALL RIGHTS RESERVED.
              </p>
            </div>

            {/* Right — Links + Social */}
            <div className="flex flex-col gap-4">
              <div className="space-y-3">
                <a href="#" className="block text-xs text-primary hover:text-primary/80 transition-colors duration-200 font-heading uppercase tracking-[0.1em]">
                  PRIVACY POLICY
                </a>
                <a href="#" className="block text-xs text-primary hover:text-primary/80 transition-colors duration-200 font-heading uppercase tracking-[0.1em]">
                  TERMS OF SERVICE
                </a>
              </div>
              <div className="flex items-center gap-3 mt-1">
                <a href="#" className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-sm text-muted-foreground hover:text-primary hover:border-primary transition-colors" aria-label="Facebook">
                  <span className="font-bold">f</span>
                </a>
                <a href="https://api.whatsapp.com/send?phone=27793054430" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors" aria-label="WhatsApp">
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a href="#" className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors" aria-label="Telegram">
                  <Send className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}