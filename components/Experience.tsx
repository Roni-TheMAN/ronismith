import React from 'react';
import { EXPERIENCE } from '../constants';
import { Briefcase } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-6">
        <h2 className="font-display text-4xl font-bold mb-16 text-center">
          Work <span className="text-orange">Experience</span>
        </h2>

        <div className="max-w-4xl mx-auto space-y-8">
          {EXPERIENCE.map((exp, idx) => (
            <div key={idx} className="relative pl-8 md:pl-0">
              {/* Timeline Line (Desktop) */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-sand -translate-x-1/2"></div>
              
              <div className={`md:flex items-center justify-between gap-12 ${idx % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
                
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-orange rounded-full border-4 border-cream md:-translate-x-1/2 mt-1.5 md:mt-0 z-10"></div>

                {/* Date Side */}
                <div className={`mb-2 md:mb-0 md:w-1/2 ${idx % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <span className="inline-block px-4 py-1 bg-sand/50 rounded-full text-sm font-semibold text-dark/70">
                    {exp.period}
                  </span>
                </div>

                {/* Content Side */}
                <div className="md:w-1/2">
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-sand/50 hover:border-orange/30 transition-colors">
                    <h3 className="font-display text-xl font-bold text-dark">{exp.role}</h3>
                    <div className="flex items-center gap-2 text-orange font-medium mb-3">
                      <Briefcase size={16} />
                      {exp.company}
                    </div>
                    <ul className="space-y-2">
                      {exp.description.map((desc, dIdx) => (
                        <li key={dIdx} className="text-dark/70 text-sm leading-relaxed flex items-start gap-2">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sand flex-shrink-0"></span>
                          {desc}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;