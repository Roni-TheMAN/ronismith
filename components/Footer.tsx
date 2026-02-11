import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { Mail, Phone, MapPin, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="bg-dark text-cream pt-20 pb-10 relative overflow-hidden">
        {/* Abstract Background Shapes */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange to-sand"></div>
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="space-y-6">
            <h2 className="font-display text-4xl font-bold">
              Let's <span className="text-orange">Connect</span>.
            </h2>
            <p className="text-cream/60 max-w-xs leading-relaxed">
              Ready to collaborate on innovative software solutions. Feel free to reach out for opportunities or just to say hi.
            </p>
          </div>

          {/* Contact Col */}
          <div className="space-y-6">
            <h3 className="font-display text-xl font-bold mb-4">Contact Info</h3>
            <div className="space-y-4">
              <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center gap-4 text-cream/80 hover:text-orange transition-colors group">
                <span className="p-2 bg-white/10 rounded-lg group-hover:bg-orange group-hover:text-white transition-colors">
                  <Mail size={20} />
                </span>
                {PERSONAL_INFO.email}
              </a>
              <a href={`tel:${PERSONAL_INFO.phone}`} className="flex items-center gap-4 text-cream/80 hover:text-orange transition-colors group">
                <span className="p-2 bg-white/10 rounded-lg group-hover:bg-orange group-hover:text-white transition-colors">
                  <Phone size={20} />
                </span>
                {PERSONAL_INFO.phone}
              </a>
              <div className="flex items-center gap-4 text-cream/80">
                <span className="p-2 bg-white/10 rounded-lg text-cream">
                  <MapPin size={20} />
                </span>
                {PERSONAL_INFO.location}
              </div>
            </div>
          </div>

          {/* Links Col */}
          <div className="space-y-6">
             <h3 className="font-display text-xl font-bold mb-4">Socials</h3>
             <div className="flex gap-4">
                <a 
                  href={PERSONAL_INFO.linkedin} 
                  target="_blank" 
                  rel="noreferrer"
                  className="px-6 py-3 bg-white/10 rounded-xl hover:bg-orange hover:scale-105 transition-all font-medium"
                >
                  LinkedIn
                </a>
                <a 
                  href={PERSONAL_INFO.github} 
                  target="_blank" 
                  rel="noreferrer"
                  className="px-6 py-3 bg-white/10 rounded-xl hover:bg-orange hover:scale-105 transition-all font-medium"
                >
                  GitHub
                </a>
             </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-cream/40 text-sm">
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="p-3 bg-orange rounded-full text-white hover:bg-white hover:text-orange transition-all shadow-lg shadow-orange/20"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;