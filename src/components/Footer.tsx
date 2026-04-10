import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Company Info */}
        <div className="space-y-6">
          <Link to="/" className="flex items-center mb-4">
            <img 
              src="https://res.cloudinary.com/dm7sxhaeb/image/upload/v1775805455/516614186_3128774060603881_4489100701140181236_n_nfyuwd.jpg" 
              alt="Go2Plumbing Logo" 
              className="h-16 md:h-20 w-auto object-contain rounded-xl"
              referrerPolicy="no-referrer"
            />
          </Link>
          <p className="text-white/60 text-sm leading-relaxed">
            Premium plumbing services across Gauteng. We pride ourselves on precision, reliability, and professional workmanship.
          </p>
          <div className="space-y-2 text-xs text-white/40">
            <p>Reg No: 2021/467329/07</p>
            <p>VAT No: 4520318678</p>
          </div>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-brand-red transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-brand-red transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-brand-red transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-display font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li><Link to="/" className="hover:text-brand-red transition-colors">Home</Link></li>
            <li><Link to="/services" className="hover:text-brand-red transition-colors">Our Services</Link></li>
            <li><Link to="/about" className="hover:text-brand-red transition-colors">About Us</Link></li>
            <li><Link to="/knowledge-hub" className="hover:text-brand-red transition-colors">Knowledge Hub</Link></li>
            <li><Link to="/contact" className="hover:text-brand-red transition-colors">Contact & Booking</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-lg font-display font-bold mb-6">Our Services</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li><Link to="/services/geysers" className="hover:text-brand-red transition-colors">Geyser Excellence</Link></li>
            <li><Link to="/services/water-management" className="hover:text-brand-red transition-colors">Water Management</Link></li>
            <li><Link to="/services/industrial" className="hover:text-brand-red transition-colors">Industrial Plumbing</Link></li>
            <li><Link to="/services/residential" className="hover:text-brand-red transition-colors">Residential Plumbing</Link></li>
            <li><Link to="/services/emergency" className="hover:text-brand-red transition-colors">Emergency Repairs</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-display font-bold mb-6">Get In Touch</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-brand-red shrink-0" />
              <span>Gauteng, South Africa<br /><span className="text-xs opacity-70">Serving Soweto, Johannesburg & Surrounds</span></span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-brand-red shrink-0" />
              <a href="tel:+27123456789" className="hover:text-brand-red transition-colors">+27 12 345 6789</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-brand-red shrink-0" />
              <a href="mailto:info@go2plumbing.co.za" className="hover:text-brand-red transition-colors">info@go2plumbing.co.za</a>
            </li>
          </ul>
          <div className="mt-8 p-4 bg-white/5 rounded-lg border border-white/10">
            <div className="flex items-center gap-2 text-brand-red mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Trust Signal</span>
            </div>
            <p className="text-xs text-white/50">Fully insured and PIRB registered plumbers.</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
        <p>© {currentYear} Go2Plumbing (Pty) Ltd. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}
