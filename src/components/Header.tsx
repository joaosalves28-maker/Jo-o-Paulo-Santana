import React from 'react';
import { motion } from 'motion/react';
import { Share2, Sparkles, Menu, X } from 'lucide-react';
import { ProfileData } from '../types';

interface HeaderProps {
  profile: ProfileData;
  onOpenShare: () => void;
  onOpenProfilePicker?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ profile, onOpenShare, onOpenProfilePicker }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#020617]/85 border-b border-white/10 transition-all">
      <div className="max-w-md mx-auto px-4 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 cursor-pointer select-none"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          id="header-brand-logo"
        >
          <div className="relative flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-cyan-500 flex items-center justify-center font-bold text-base text-slate-950 font-brand shadow-[0_0_12px_rgba(6,182,212,0.4)]">
              {profile.brand.logoInitials}
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xs font-bold text-white tracking-wide">
                {profile.brand.companyName}
              </span>
              <span className="text-[8px] font-bold tracking-[0.2em] text-slate-400 uppercase mt-0.5">
                {profile.brand.logoSubtext}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Quick Action buttons */}
        <div className="flex items-center gap-2">
          {onOpenProfilePicker && (
            <motion.button
              id="header-switch-profile-btn"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileTap={{ scale: 0.95 }}
              onClick={onOpenProfilePicker}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-medium bg-white/5 text-cyan-400 border border-white/10 hover:bg-white/10 hover:border-cyan-400/40 transition-all"
              title="Alternar demo de cliente comercial"
            >
              <Sparkles size={12} className="text-cyan-400 animate-pulse" />
              <span className="hidden sm:inline">Modelos</span>
            </motion.button>
          )}

          <motion.button
            id="header-share-btn"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileTap={{ scale: 0.92 }}
            onClick={onOpenShare}
            className="w-9 h-9 rounded-full bg-white/5 text-slate-300 hover:text-cyan-300 border border-white/10 hover:border-cyan-400/40 flex items-center justify-center transition-all shadow-sm"
            aria-label="Compartilhar Cartão"
          >
            <Share2 size={15} />
          </motion.button>

          <motion.button
            id="header-menu-btn"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-9 h-9 rounded-full bg-white/5 text-slate-300 hover:text-cyan-300 border border-white/10 hover:border-cyan-400/40 flex items-center justify-center transition-all shadow-sm"
            aria-label="Abrir Menu"
          >
            {mobileMenuOpen ? <X size={15} /> : <Menu size={15} />}
          </motion.button>
        </div>
      </div>

      {/* Dropdown Quick Navigation Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="max-w-md mx-auto px-4 pb-4 bg-[#020617]/95 border-b border-white/10 backdrop-blur-xl"
        >
          <div className="grid grid-cols-2 gap-2 pt-2 text-xs">
            <button
              id="menu-nav-home"
              onClick={() => scrollToSection('primeira-tela')}
              className="px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-left text-slate-200 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
              Início
            </button>
            <button
              id="menu-nav-contact"
              onClick={() => scrollToSection('conecte-se')}
              className="px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-left text-slate-200 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
              Contatos
            </button>
            <button
              id="menu-nav-about"
              onClick={() => scrollToSection('sobre-mim')}
              className="px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-left text-slate-200 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
              Sobre Mim
            </button>
            <button
              id="menu-nav-services"
              onClick={() => scrollToSection('servicos')}
              className="px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-left text-slate-200 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
              Serviços
            </button>
            <button
              id="menu-nav-portfolio"
              onClick={() => scrollToSection('portfolio')}
              className="px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-left text-slate-200 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
              Portfólio
            </button>
            <button
              id="menu-nav-video"
              onClick={() => scrollToSection('video-showcase')}
              className="px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-left text-slate-200 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
              Vídeo
            </button>
            <button
              id="menu-nav-qrcode"
              onClick={() => scrollToSection('secao-qrcode')}
              className="px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-left text-slate-200 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors flex items-center gap-2 col-span-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
              QR Code do Cartão
            </button>
          </div>
        </motion.div>
      )}
    </header>
  );
};
