import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Layers, Sparkles } from 'lucide-react';
import { PortfolioProject } from '../types';
import { BackToMenuButton } from './BackToMenuButton';

interface PortfolioSectionProps {
  projects: PortfolioProject[];
  onSelectProject: (project: PortfolioProject) => void;
  onOpenAllProjects?: () => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ 
  projects, 
  onSelectProject,
  onOpenAllProjects 
}) => {
  return (
    <section id="portfolio" className="py-6 px-4 max-w-md mx-auto w-full">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xs font-black text-cyan-400 uppercase tracking-[0.2em] font-heading">
          Portfólio em Destaque
        </h2>
        <div className="flex items-center gap-2">
          <BackToMenuButton variant="subtle" id="portfolio-btn-menu-header" label="Menu" />
          <div className="h-[1px] w-12 bg-white/10" />
        </div>
      </div>

      {/* Projects List */}
      <div className="flex flex-col gap-4">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group rounded-2xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 hover:border-cyan-500/40 backdrop-blur-md overflow-hidden transition-all shadow-md flex flex-col"
          >
            {/* Card Image & Category Badge */}
            <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-slate-950">
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-95 group-hover:brightness-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              
              {/* Category pill */}
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/90 border border-white/10 backdrop-blur-md flex items-center gap-1.5 shadow-md">
                <Sparkles size={11} className="text-cyan-400" />
                <span className="text-[10px] font-semibold text-slate-200 tracking-wide">
                  {project.category}
                </span>
              </div>
            </div>

            {/* Card Content */}
            <div className="p-4 flex flex-col flex-1 justify-between -mt-3 relative z-10">
              <div>
                <h3 className="text-sm font-bold text-white font-heading group-hover:text-cyan-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  {project.shortDesc}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {project.tags.slice(0, 3).map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-medium text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="px-1.5 py-0.5 rounded-md bg-white/5 text-[10px] font-medium text-slate-500">
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>
              </div>

              {/* Action Button: VER PROJETO */}
              <div className="mt-4 pt-3 border-t border-white/10">
                <button
                  id={`btn-view-project-${project.id}`}
                  onClick={() => onSelectProject(project)}
                  className="w-full py-2.5 px-4 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 hover:border-cyan-400 text-cyan-300 hover:text-white font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
                >
                  <span>VER PROJETO</span>
                  <ExternalLink size={13} className="text-cyan-400" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Button EXPLORAR PORTFÓLIO */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-4"
      >
        <button
          id="btn-ver-mais-projetos"
          onClick={onOpenAllProjects}
          className="w-full py-3 px-4 rounded-xl border border-white/10 hover:bg-white/5 text-slate-300 hover:text-white font-bold text-[10px] tracking-widest uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <Layers size={13} className="text-cyan-400" />
          <span>EXPLORAR PORTFÓLIO</span>
        </button>
      </motion.div>

      {/* Back to main page button */}
      <BackToMenuButton id="portfolio-section-bottom-btn" label="Voltar para a Página Principal" variant="banner" />
    </section>
  );
};
