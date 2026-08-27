import React from 'react';
import { motion } from 'motion/react';
import { ChevronUp } from 'lucide-react';
import { ProfileData } from '../types';

interface FooterProps {
  profile: ProfileData;
}

export const Footer: React.FC<FooterProps> = ({ profile }) => {
  const { brand } = profile;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="pt-8 pb-14 px-4 max-w-md mx-auto w-full text-center relative">
      {/* Background divider */}
      <div className="w-full h-[1px] bg-white/10 mb-6" />

      {/* Brand Logo */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col items-center mb-3"
      >
        <div className="w-10 h-10 bg-cyan-500 rounded-xl flex items-center justify-center font-bold text-xl text-slate-950 font-brand shadow-[0_0_15px_rgba(6,182,212,0.4)] mb-1">
          {brand.logoInitials}
        </div>
        <span className="text-[9px] font-bold tracking-[0.25em] text-slate-400 uppercase">
          {brand.logoSubtext}
        </span>
      </motion.div>

      {/* Tagline pill */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 text-[10px] font-semibold tracking-wider text-slate-400 uppercase mb-2">
        <span className="text-slate-300">TECNOLOGIA</span>
        <span className="text-cyan-400">•</span>
        <span className="text-slate-300">IA</span>
        <span className="text-cyan-400">•</span>
        <span className="text-slate-300">AUTOMAÇÃO</span>
        <span className="text-cyan-400">•</span>
        <span className="text-slate-300">DESIGN</span>
      </div>

      <p className="text-xs text-slate-500 font-light mb-4">
        {brand.slogan}
      </p>

      {/* Copyright */}
      <p className="text-[10px] text-slate-600 mb-6">
        {brand.copyrightText}
      </p>

      {/* Back to menu / top buttons */}
      <div className="flex flex-col items-center justify-center gap-2.5">
        <motion.button
          id="footer-back-to-menu-btn"
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToTop}
          className="w-full max-w-xs py-3.5 px-6 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2.5 transition-all shadow-[0_4px_20px_rgba(6,182,212,0.4)] cursor-pointer tracking-wider uppercase"
        >
          <ChevronUp size={18} className="text-slate-950 stroke-[3]" />
          <span>Voltar para a Página Principal</span>
        </motion.button>
      </div>
    </footer>
  );
};
