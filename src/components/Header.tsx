import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, ShieldCheck, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'About', href: '/about' },
    { name: 'Knowledge Hub', href: '/knowledge-hub' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-brand-navy text-white/80 py-2 px-4 text-xs font-medium border-b border-white/10 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex gap-6">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-red" />
              VAT Registered: 4520318678
            </span>
            <span className="flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-brand-red" />
              Qualified Plumbers
            </span>
          </div>
          <div>
            Emergency: <a href="tel:+27123456789" className="text-white font-bold hover:text-brand-red transition-colors">+27 12 345 6789</a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header 
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          isScrolled ? "glass-nav py-2 shadow-md" : "bg-white py-3"
        )}
      >
        <nav className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <Link to="/" className="flex items-center group">
            <img 
              src="https://res.cloudinary.com/dm7sxhaeb/image/upload/v1775806338/516614186_3128774060603881_4489100701140181236_nnn_jpvbry.png" 
              alt="Go2Plumbing Logo" 
              className="h-9 md:h-11 w-auto object-contain rounded-lg"
              referrerPolicy="no-referrer"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "text-sm font-semibold transition-colors hover:text-brand-red",
                  location.pathname === link.href ? "text-brand-red" : "text-brand-navy"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/emergency" className="btn-red !py-2 !px-4 flex items-center gap-2 text-sm">
              Request Emergency Service
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-brand-navy"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="px-4 py-6 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "text-lg font-semibold py-2 border-b border-gray-50",
                      location.pathname === link.href ? "text-brand-red" : "text-brand-navy"
                    )}
                  >
                    {link.name}
                  </Link>
                ))}
                <Link 
                  to="/emergency" 
                  onClick={() => setIsOpen(false)}
                  className="btn-red text-center mt-4"
                >
                  Request Emergency Service
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
