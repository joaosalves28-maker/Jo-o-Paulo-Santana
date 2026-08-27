import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronUp, Menu, MessageCircle, X, Home, Briefcase, Layers, QrCode, Phone } from 'lucide-react';

interface FloatingNavProps {
  onOpenWhatsApp: () => void;
}

export const FloatingNav: React.FC<FloatingNavProps> = ({ onOpenWhatsApp }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 280) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
        setIsExpanded(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsExpanded(false);
    if (id === 'primeira-tela') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed bottom-5 inset-x-0 z-40 flex flex-col items-center justify-center pointer-events-none px-4">
          <div className="w-full max-w-xs pointer-events-auto flex flex-col items-center gap-2">
            {/* Expanded Quick Navigation Menu */}
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 15, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="w-full p-3 rounded-2xl bg-[#0f172a]/95 backdrop-blur-xl border border-white/10 shadow-2xl text-slate-100 flex flex-col gap-1.5"
                >
                  <div className="flex items-center justify-between px-2 pb-2 border-b border-white/10 text-xs font-bold text-cyan-400">
                    <span>Navegação Rápida</span>
                    <button
                      onClick={() => setIsExpanded(false)}
                      className="text-slate-400 hover:text-white"
                      aria-label="Fechar menu rápido"
                    >
                      <X size={14} />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 pt-1 text-xs">
                    <button
                      onClick={() => scrollToSection('primeira-tela')}
                      className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/10 text-left text-slate-200 hover:text-cyan-300 transition-colors"
                    >
                      <Home size={13} className="text-cyan-400 shrink-0" />
                      <span className="truncate">Início / Topo</span>
                    </button>

                    <button
                      onClick={() => scrollToSection('conecte-se')}
                      className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/10 text-left text-slate-200 hover:text-cyan-300 transition-colors"
                    >
                      <Phone size={13} className="text-cyan-400 shrink-0" />
                      <span className="truncate">Contatos</span>
                    </button>

                    <button
                      onClick={() => scrollToSection('servicos')}
                      className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/10 text-left text-slate-200 hover:text-cyan-300 transition-colors"
                    >
                      <Briefcase size={13} className="text-cyan-400 shrink-0" />
                      <span className="truncate">Serviços</span>
                    </button>

                    <button
                      onClick={() => scrollToSection('portfolio')}
                      className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/10 text-left text-slate-200 hover:text-cyan-300 transition-colors"
                    >
                      <Layers size={13} className="text-cyan-400 shrink-0" />
                      <span className="truncate">Portfólio</span>
                    </button>

                    <button
                      onClick={() => scrollToSection('secao-qrcode')}
                      className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/10 text-left text-slate-200 hover:text-cyan-300 transition-colors col-span-2"
                    >
                      <QrCode size={13} className="text-cyan-400 shrink-0" />
                      <span className="truncate">QR Code do Cartão</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Floating Navigation Pill */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-1.5 p-1.5 rounded-full bg-[#0f172a]/90 backdrop-blur-xl border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.7)] text-slate-200"
            >
              {/* Back to Menu / Top Button */}
              <button
                id="floating-back-to-menu-btn"
                onClick={() => scrollToSection('primeira-tela')}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all shadow-md cursor-pointer"
                title="Voltar para a Página Principal"
              >
                <Home size={14} className="text-slate-950" />
                <span>Página Principal</span>
                <ChevronUp size={14} className="text-slate-950 stroke-[3]" />
              </button>

              {/* Toggle Section Drawer */}
              <button
                id="floating-nav-drawer-toggle"
                onClick={() => setIsExpanded(!isExpanded)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  isExpanded
                    ? 'bg-white/20 text-white'
                    : 'bg-white/5 hover:bg-white/10 text-slate-200'
                }`}
                title="Abrir seções"
              >
                <Menu size={14} className="text-cyan-400" />
                <span className="hidden sm:inline">Seções</span>
              </button>

              {/* Direct WhatsApp trigger */}
              <button
                id="floating-nav-whatsapp"
                onClick={onOpenWhatsApp}
                className="w-8 h-8 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/30 flex items-center justify-center transition-all cursor-pointer"
                title="Falar no WhatsApp"
              >
                <MessageCircle size={15} />
              </button>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
