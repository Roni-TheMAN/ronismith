import React from 'react';
import { PROJECTS } from '../constants';
import { ArrowUpRight, Github } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-sand/20">
      <div className="container mx-auto px-6">
        <h2 className="font-display text-4xl font-bold mb-16 text-center">
          Featured <span className="text-orange">Projects</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {PROJECTS.map((project, idx) => (
            <div key={idx} className="group bg-cream rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-sand">
              <div className="h-48 bg-dark/5 overflow-hidden relative">
                 {/* Placeholder for project image since none provided, using abstract pattern */}
                 <div className="absolute inset-0 bg-[#222222] opacity-5"></div>
                 <div className="absolute inset-0 flex items-center justify-center text-dark/20 font-display text-4xl font-bold rotate-[-10deg]">
                    {project.title.split(' ')[0]}
                 </div>
                 <div className="absolute bottom-4 right-4 bg-white/90 p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight className="text-orange" size={24} />
                 </div>
              </div>
              
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-dark group-hover:text-orange transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm font-medium text-dark/50">{project.subtitle} | {project.year}</p>
                  </div>
                </div>

                <p className="text-dark/70 mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tIdx) => (
                    <span 
                      key={tIdx} 
                      className="px-3 py-1 bg-white border border-sand rounded-md text-xs font-semibold text-dark/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;