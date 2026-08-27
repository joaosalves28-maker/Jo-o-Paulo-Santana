import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, MessageCircle, Sparkles, Brain, Cog, Layout, BarChart3, Bot, Users, Home } from 'lucide-react';
import { ServiceItem, ProfileData } from '../types';

interface ServiceModalProps {
  service: ServiceItem | null;
  profile: ProfileData;
  onClose: () => void;
  onOpenWhatsApp: (customMsg?: string) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({
  service,
  profile,
  onClose,
  onOpenWhatsApp
}) => {
  if (!service) return null;

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Brain':
        return <Brain size={24} className="text-cyan-400" />;
      case 'Cog':
        return <Cog size={24} className="text-sky-400" />;
      case 'Layout':
        return <Layout size={24} className="text-blue-400" />;
      case 'BarChart3':
        return <BarChart3 size={24} className="text-teal-400" />;
      case 'Bot':
        return <Bot size={24} className="text-cyan-300" />;
      case 'Users':
        return <Users size={24} className="text-indigo-400" />;
      default:
        return <Brain size={24} className="text-cyan-400" />;
    }
  };

  const handleRequestService = () => {
    const msg = `Olá ${profile.personal.firstName}! Gostaria de solicitar uma proposta sobre o serviço de "${service.title}" para a minha empresa.`;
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
          className="relative w-full max-w-lg rounded-[32px] bg-[#0f172a] border border-white/10 overflow-hidden shadow-2xl text-slate-100 my-8 p-5 sm:p-6"
        >
          {/* Close Button */}
          <button
            id="btn-close-service-modal"
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white flex items-center justify-center transition-colors shadow-md z-10 cursor-pointer"
            aria-label="Fechar modal"
          >
            <X size={18} />
          </button>

          {/* Header with Icon */}
          <div className="flex items-center gap-3.5 mb-4">
            <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.2)]">
              {getServiceIcon(service.iconName)}
            </div>
            <div>
              <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest block">
                SERVIÇO ESPECIALIZADO
              </span>
              <h3 className="text-xl font-bold text-white font-heading">
                {service.title}
              </h3>
            </div>
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal mb-4">
            {service.fullDesc}
          </p>

          {/* Features / Capabilities */}
          <div className="p-4 rounded-2xl bg-black/40 border border-white/5 mb-4">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-2.5 font-heading flex items-center gap-1.5">
              <Sparkles size={13} className="text-cyan-400" />
              <span>O que inclui este serviço</span>
            </h4>
            <div className="flex flex-col gap-2">
              {service.features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 size={15} className="text-cyan-400 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-300">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Deliverables */}
          {service.deliverables && (
            <div className="mb-5">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Entregáveis Principais
              </span>
              <div className="grid grid-cols-2 gap-2">
                {service.deliverables.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-[11px] font-medium text-slate-300 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* WhatsApp CTA */}
          <div className="flex flex-col gap-2">
            <button
              id="btn-modal-service-whatsapp"
              onClick={handleRequestService}
              className="w-full py-3.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2.5 shadow-[0_4px_15px_rgba(6,182,212,0.4)] transition-all cursor-pointer"
            >
              <MessageCircle size={17} className="text-slate-950 fill-slate-950/20" />
              <span>SOLICITAR PROPOSTA NO WHATSAPP</span>
            </button>

            <button
              id="btn-modal-service-back-to-home"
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
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
