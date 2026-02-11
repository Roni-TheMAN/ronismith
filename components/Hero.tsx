import React from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute top-20 right-[-10%] w-96 h-96 bg-sand rounded-full blur-3xl opacity-50 z-0"></div>
      <div className="absolute bottom-20 left-[-10%] w-72 h-72 bg-orange/20 rounded-full blur-3xl opacity-50 z-0"></div>

      <div className="container mx-auto px-6 z-10 grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1 space-y-6">
          <div className="inline-block px-3 py-1 bg-orange/10 text-orange rounded-full text-sm font-semibold mb-2">
            Software Engineer
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-bold text-dark leading-tight">
            Hello, I'm <br />
            <span className="text-orange">{PERSONAL_INFO.name}</span>
          </h1>
          
          <p className="text-xl text-dark/70 max-w-lg leading-relaxed italic border-l-4 border-sand pl-4">
            {PERSONAL_INFO.quote}
          </p>

          <p className="text-dark/80 max-w-lg leading-relaxed">
            {PERSONAL_INFO.summary}
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <a 
              href="#contact" 
              className="bg-orange text-white px-8 py-3 rounded-lg font-medium hover:bg-orange/90 transition-all flex items-center gap-2 shadow-lg shadow-orange/30"
            >
              Contact Me <ArrowRight size={18} />
            </a>
            <div className="flex items-center gap-3 ml-2">
              <a 
                href={PERSONAL_INFO.github} 
                target="_blank" 
                rel="noreferrer"
                className="p-3 bg-sand/50 rounded-full hover:bg-orange hover:text-white transition-all text-dark"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a 
                href={PERSONAL_INFO.linkedin} 
                target="_blank" 
                rel="noreferrer"
                className="p-3 bg-sand/50 rounded-full hover:bg-orange hover:text-white transition-all text-dark"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a 
                href={`mailto:${PERSONAL_INFO.email}`}
                className="p-3 bg-sand/50 rounded-full hover:bg-orange hover:text-white transition-all text-dark"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="order-1 md:order-2 flex justify-center md:justify-end">
           <div className="relative w-72 h-72 md:w-96 md:h-96">
              <div className="absolute inset-0 bg-sand rounded-tr-[80px] rounded-bl-[80px] rotate-6"></div>
              <div className="absolute inset-0 bg-dark/5 rounded-tr-[80px] rounded-bl-[80px] -rotate-3 z-0"></div>
              <img 
                src="https://picsum.photos/800/800" 
                alt="Roni Smith" 
                className="absolute inset-0 w-full h-full object-cover rounded-tr-[80px] rounded-bl-[80px] shadow-2xl z-10 grayscale hover:grayscale-0 transition-all duration-500"
              />
           </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;