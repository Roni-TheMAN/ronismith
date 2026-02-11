import React from 'react';
import { EDUCATION } from '../constants';
import { GraduationCap } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="bg-sand/30 rounded-3xl p-8 md:p-12 max-w-4xl mx-auto">
          <h2 className="font-display text-3xl font-bold mb-10 flex items-center gap-4">
            <span className="p-3 bg-orange text-white rounded-xl shadow-lg shadow-orange/20">
              <GraduationCap size={32} />
            </span>
            Education
          </h2>

          <div className="space-y-8">
            {EDUCATION.map((edu, idx) => (
              <div key={idx} className="group flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-white rounded-xl border border-sand hover:border-orange transition-colors shadow-sm">
                <div>
                  <h3 className="font-display text-xl font-bold text-dark">{edu.school}</h3>
                  <p className="text-orange font-medium mt-1">{edu.degree}</p>
                </div>
                <div className="text-dark/60 font-semibold bg-cream px-4 py-2 rounded-lg self-start md:self-center whitespace-nowrap">
                  {edu.year}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;