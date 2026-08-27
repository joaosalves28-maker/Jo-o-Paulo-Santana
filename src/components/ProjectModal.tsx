import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, MessageCircle, ExternalLink, Sparkles, Home } from 'lucide-react';
import { PortfolioProject, ProfileData } from '../types';

interface ProjectModalProps {
  project: PortfolioProject | null;
  profile: ProfileData;
  onClose: () => void;
  onOpenWhatsApp: (customMsg?: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  profile,
  onClose,
  onOpenWhatsApp
}) => {
  if (!project) return null;

  const handleWhatsAppInterest = () => {
    const msg = `Olá ${profile.personal.firstName}! Vi o projeto "${project.title}" no seu cartão digital da AJ Soluções Digitais e gostaria de saber mais sobre uma solução similar para o meu negócio.`;
    onOpenWhatsApp(msg);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-lg rounded-[32px] bg-[#0f172a] border border-white/10 overflow-hidden shadow-2xl text-slate-100 my-8"
        >
          {/* Header Image */}
          <div className="relative h-52 w-full overflow-hidden bg-slate-950">
            <img
              src={project.imageUrl}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/40 to-transparent" />
            
            {/* Close Button */}
            <button
              id="btn-close-project-modal"
              onClick={onClose}
              className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-slate-950/80 hover:bg-slate-900 border border-white/10 text-slate-300 hover:text-white flex items-center justify-center transition-colors shadow-md z-10 cursor-pointer"
              aria-label="Fechar modal"
            >
              <X size={18} />
            </button>

            {/* Category tag */}
            <div className="absolute bottom-3 left-4 px-3 py-1 rounded-full bg-slate-950/90 border border-white/10 backdrop-blur-md flex items-center gap-1.5 shadow-md">
              <Sparkles size={12} className="text-cyan-400" />
              <span className="text-xs font-semibold text-cyan-300">
                {project.category}
              </span>
            </div>
          </div>

          {/* Body Content */}
          <div className="p-5 sm:p-6 flex flex-col gap-4">
            <div>
              <h3 className="text-xl font-bold text-white font-heading">
                {project.title}
              </h3>
              {project.clientName && (
                <p className="text-xs font-medium text-cyan-400 mt-0.5">
                  Cliente: {project.clientName}
                </p>
              )}
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              {project.fullDesc}
            </p>

            {/* Metrics Grid */}
            {project.metrics && project.metrics.length > 0 && (
              <div className="grid grid-cols-3 gap-2.5 pt-2">
                {project.metrics.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-black/40 border border-white/5 text-center"
                  >
                    <span className="block text-sm sm:text-base font-extrabold text-cyan-400">
                      {m.value}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Deliverable Highlights */}
            {project.deliverableHighlights && (
              <div className="p-3.5 rounded-2xl bg-black/30 border border-white/5">
                <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-2 font-heading">
                  Destaques da Implementação
                </h4>
                <div className="flex flex-col gap-2">
                  {project.deliverableHighlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle2 size={15} className="text-cyan-400 shrink-0 mt-0.5" />
                      <span className="text-xs text-slate-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tech Stack Tags */}
            <div>
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Tecnologias Utilizadas
              </span>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-white/5 text-xs font-medium text-slate-300 border border-white/10"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Action CTA */}
            <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
              <button
                id="btn-modal-project-whatsapp"
                onClick={handleWhatsAppInterest}
                className="w-full py-3.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2.5 shadow-[0_4px_15px_rgba(6,182,212,0.4)] transition-all cursor-pointer"
              >
                <MessageCircle size={17} className="text-slate-950 fill-slate-950/20" />
                <span>QUERO UMA SOLUÇÃO COMO ESTA</span>
              </button>

              <button
                id="btn-modal-project-back-to-home"
                onClick={() => {
                  onClose();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/10 text-slate-300 hover:text-cyan-300 text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Home size={14} className="text-cyan-400" />
                <span>Voltar para a Página Principal</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
