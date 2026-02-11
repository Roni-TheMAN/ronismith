import React from 'react';
import { SKILLS, CERTIFICATIONS } from '../constants';
import { CheckCircle2, Award } from 'lucide-react';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 bg-white/50">
      <div className="container mx-auto px-6">
        <h2 className="font-display text-4xl font-bold mb-16 text-center">
          Technical <span className="text-orange">Expertise</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {SKILLS.map((category, idx) => (
            <div key={idx} className="bg-cream rounded-2xl p-8 border border-sand shadow-sm hover:shadow-md transition-shadow">
              <h3 className="font-display text-2xl font-bold mb-6 flex items-center gap-3">
                <div className="w-2 h-8 bg-orange rounded-full"></div>
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, sIdx) => (
                  <span 
                    key={sIdx}
                    className="bg-sand/40 px-4 py-2 rounded-lg text-dark font-medium flex items-center gap-2 border border-sand"
                  >
                    <CheckCircle2 size={16} className="text-orange" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}

          <div className="md:col-span-2 bg-dark text-cream rounded-2xl p-8 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
            
            <h3 className="font-display text-2xl font-bold mb-6 flex items-center gap-3 relative z-10">
              <Award className="text-orange" size={28} />
              Certifications
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6 relative z-10">
              {CERTIFICATIONS.map((cert, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-white/5 p-4 rounded-lg hover:bg-white/10 transition-colors">
                  <div className="mt-1 w-2 h-2 rounded-full bg-orange flex-shrink-0"></div>
                  <span className="font-medium text-lg">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;